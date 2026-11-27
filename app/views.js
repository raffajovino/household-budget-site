// DompetKita — tampilan tiap halaman.
// Setiap view mengembalikan HTML dan fungsi mount() yang mengikat kontrol
// dan menggambar grafik setelah HTML dipasang ke halaman.

import { BUDGET_PLAN, FAMILY, GOALS, HISTORY, MONTHS, formatRupiah, formatShort, spentByCategory, totalIncome, totalPlanned } from './data.js';
import { drawBarChart, drawDonut, drawLineChart } from './charts.js';

function monthRow(month) {
  return HISTORY.find((row) => row.month === month) || HISTORY[HISTORY.length - 1];
}

function statCard(label, value, sub) {
  return '<div class="stat"><span class="stat-label">' + label + '</span><strong class="stat-value">' + value + '</strong><span class="stat-sub">' + sub + '</span></div>';
}

function navLink(href, label, current) {
  return '<a href="' + href + '"' + (current ? ' aria-current="page"' : '') + '>' + label + '</a>';
}

export function nav(current) {
  return '<nav class="tabs">'
    + navLink('#/', 'Dashboard', current === 'home')
    + navLink('#/anggaran', 'Anggaran', current === 'anggaran')
    + navLink('#/pengeluaran', 'Pengeluaran', current === 'pengeluaran')
    + navLink('#/tabungan', 'Tabungan', current === 'tabungan')
    + navLink('#/laporan', 'Laporan', current === 'laporan')
    + '</nav>';
}

// ---------------- Dashboard ----------------

export function dashboardView(state) {
  const row = monthRow(state.month);
  const saved = row.income - row.spent;
  const rate = Math.round((saved / row.income) * 100);
  const html = nav('home')
    + '<section class="hero"><h1>Anggaran ' + FAMILY.name + '</h1>'
    + '<p>' + FAMILY.city + ' · ' + FAMILY.members + ' · ' + FAMILY.note + '</p></section>'
    + '<section class="card"><label class="field-label" for="month-select">Bulan yang ditampilkan</label>'
    + '<select id="month-select">' + MONTHS.map((m) => '<option' + (m === state.month ? ' selected' : '') + '>' + m + '</option>').join('') + '</select></section>'
    + '<section class="stats">'
    + statCard('Pemasukan ' + state.month, formatRupiah(row.income), 'Gaji Budi + Gaji Sari')
    + statCard('Pengeluaran ' + state.month, formatRupiah(row.spent), 'Total yang sudah dicatat')
    + statCard('Sisa untuk ditabung', formatRupiah(saved), rate + '% dari pemasukan')
    + '</section>'
    + '<section class="card"><h2>Pemasukan vs Pengeluaran — 6 bulan terakhir</h2>'
    + '<canvas id="chart-bars" role="img" aria-label="Grafik batang pemasukan dan pengeluaran enam bulan terakhir"></canvas>'
    + '<p class="hint">Pemasukan stabil Rp 15 jt/bulan. November baru 26 hari tercatat (Rp 8,93 jt); bulan penuh bergerak Rp 10,85–11,45 jt. Sisa tiap bulan masuk tabungan.</p></section>'
    + '<section class="card"><h2>Ke mana uang pergi (' + state.month + ')</h2>'
    + '<canvas id="chart-donut" role="img" aria-label="Grafik donat pengeluaran per kategori"></canvas>'
    + '<ul class="legend">' + BUDGET_PLAN.map((plan) => {
      const spent = spentByCategory(state.expenses, plan.category);
      return '<li><span class="dot" style="background:' + plan.color + '"></span>' + plan.category + ' — <strong>' + formatRupiah(spent) + '</strong></li>';
    }).join('') + '</ul></section>'
    + '<section class="card"><h2>Tujuan tabungan</h2>'
    + state.goals.map((goal) => {
      const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100));
      return '<div class="goal-row"><div class="goal-head"><span>' + goal.name + '</span><span>' + formatShort(goal.saved) + ' / ' + formatShort(goal.target) + ' (' + pct + '%)</span></div>'
        + '<div class="bar"><span style="width:' + pct + '%"></span></div></div>';
    }).join('')
    + '<p><a class="btn" href="#/tabungan">Atur tabungan →</a></p></section>';
  return {
    html,
    mount() {
      document.getElementById('month-select').addEventListener('change', (event) => {
        state.month = event.target.value;
        window.dispatchEvent(new Event('hashchange'));
      });
      drawBarChart(document.getElementById('chart-bars'), HISTORY);
      const slices = BUDGET_PLAN.map((plan) => ({ label: plan.category, value: spentByCategory(state.expenses, plan.category), color: plan.color }));
      drawDonut(document.getElementById('chart-donut'), slices);
    },
  };
}

// ---------------- Anggaran ----------------

export function budgetView(state) {
  const income = state.income;
  const planned = state.budgetPlan.reduce((sum, item) => sum + item.planned, 0);
  const remaining = income - planned;
  const rate = income > 0 ? Math.round((remaining / income) * 100) : 0;
  const html = nav('anggaran')
    + '<section class="hero"><h1>Anggaran Bulanan</h1>'
    + '<p>Atur batas tiap kategori. Sisa pemasukan otomatis jadi tabungan. Angka contoh keluarga Budi &amp; Sari — ubah sesukamu.</p></section>'
    + '<section class="card"><label class="field-label" for="income-input">Pemasukan bulanan (Rp)</label>'
    + '<input id="income-input" type="number" min="0" step="50000" value="' + income + '">'
    + '<div class="stats">'
    + statCard('Total rencana belanja', formatRupiah(planned), 'Jumlah semua kategori')
    + statCard('Sisa untuk ditabung', formatRupiah(remaining), rate + '% dari pemasukan')
    + '</div>'
    + '<p><button class="btn" id="reset-budget" type="button">Kembalikan ke angka contoh</button></p></section>'
    + '<section class="card"><h2>Batas per kategori</h2>'
    + state.budgetPlan.map((plan, i) => {
      const spent = spentByCategory(state.expenses, plan.category);
      const pct = plan.planned > 0 ? Math.min(100, Math.round((spent / plan.planned) * 100)) : 0;
      const over = spent > plan.planned;
      return '<div class="budget-row"><div class="budget-head"><label for="plan-' + i + '">' + plan.category + '</label>'
        + '<span>' + formatRupiah(spent) + ' terpakai dari <input id="plan-' + i + '" data-index="' + i + '" type="number" min="0" step="50000" value="' + plan.planned + '" aria-label="Batas ' + plan.category + '"></span></div>'
        + '<div class="bar' + (over ? ' over' : '') + '"><span style="width:' + pct + '%"></span></div>'
        + '<p class="hint">' + pct + '% dari batas' + (over ? ' — melewati batas!' : '') + '</p></div>';
    }).join('') + '</section>';
  return {
    html,
    mount() {
      document.getElementById('income-input').addEventListener('input', (event) => {
        state.income = Math.max(0, Number(event.target.value) || 0);
        window.dispatchEvent(new Event('hashchange'));
      });
      document.getElementById('reset-budget').addEventListener('click', () => {
        state.income = totalIncome();
        state.budgetPlan = BUDGET_PLAN.map((plan) => ({ ...plan }));
        window.dispatchEvent(new Event('hashchange'));
      });
      state.budgetPlan.forEach((plan, i) => {
        document.getElementById('plan-' + i).addEventListener('input', (event) => {
          plan.planned = Math.max(0, Number(event.target.value) || 0);
          window.dispatchEvent(new Event('hashchange'));
        });
      });
    },
  };
}

// ---------------- Pengeluaran (tracker) ----------------

export function expensesView(state) {
  const categories = BUDGET_PLAN.map((plan) => plan.category);
  const total = state.expenses.reduce((sum, item) => sum + item.amount, 0);
  const filtered = state.filter === 'Semua' ? state.expenses : state.expenses.filter((item) => item.category === state.filter);
  const filteredTotal = filtered.reduce((sum, item) => sum + item.amount, 0);
  const html = nav('pengeluaran')
    + '<section class="hero"><h1>Tracker Pengeluaran</h1>'
    + '<p>Catat setiap pengeluaran. Total terhitung otomatis dan tersimpan di browser ini.</p></section>'
    + '<section class="stats">'
    + statCard('Total tercatat (Nov 2026)', formatRupiah(total), state.expenses.length + ' catatan')
    + statCard('Rata-rata per hari', formatRupiah(total / 26), '26 hari pertama November')
    + '</section>'
    + '<section class="card"><h2>Tambah pengeluaran</h2>'
    + '<form id="expense-form"><div class="form-grid">'
    + '<label>Nama<input id="exp-name" type="text" required maxlength="80" placeholder="cth. Belanja sayur"></label>'
    + '<label>Kategori<select id="exp-category">' + categories.map((c) => '<option>' + c + '</option>').join('') + '</select></label>'
    + '<label>Jumlah (Rp)<input id="exp-amount" type="number" min="1000" step="1000" required placeholder="50000"></label>'
    + '<label>Tanggal<input id="exp-date" type="date" value="2026-11-27" required></label>'
    + '</div><button class="btn" type="submit">+ Tambah</button></form></section>'
    + '<section class="card"><h2>Daftar pengeluaran</h2>'
    + '<label class="field-label" for="filter-select">Saring per kategori</label>'
    + '<select id="filter-select"><option' + (state.filter === 'Semua' ? ' selected' : '') + '>Semua</option>'
    + categories.map((c) => '<option' + (state.filter === c ? ' selected' : '') + '>' + c + '</option>').join('') + '</select>'
    + '<p class="hint">Menampilkan ' + filtered.length + ' catatan · total ' + formatRupiah(filteredTotal) + '</p>'
    + '<table><thead><tr><th>Tanggal</th><th>Nama</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>'
    + filtered.map((item, i) => {
      const index = state.expenses.indexOf(item);
      return '<tr><td>' + item.date.slice(5) + '</td><td>' + item.name + '</td><td>' + item.category + '</td><td class="num">' + formatRupiah(item.amount) + '</td>'
        + '<td><button class="del" type="button" data-index="' + index + '" aria-label="Hapus ' + item.name + '">Hapus</button></td></tr>';
    }).join('') + '</tbody></table></section>';
  return {
    html,
    mount() {
      document.getElementById('filter-select').addEventListener('change', (event) => {
        state.filter = event.target.value;
        window.dispatchEvent(new Event('hashchange'));
      });
      document.getElementById('expense-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const name = document.getElementById('exp-name').value.trim();
        const category = document.getElementById('exp-category').value;
        const amount = Number(document.getElementById('exp-amount').value);
        const date = document.getElementById('exp-date').value;
        if (!name || !amount || !date) return;
        state.expenses.push({ date, name, category, amount });
        state.save();
        window.dispatchEvent(new Event('hashchange'));
      });
      document.querySelectorAll('.del').forEach((button) => {
        button.addEventListener('click', () => {
          state.expenses.splice(Number(button.dataset.index), 1);
          state.save();
          window.dispatchEvent(new Event('hashchange'));
        });
      });
    },
  };
}

// ---------------- Tabungan ----------------

export function savingsView(state) {
  const monthlySave = totalIncome() - totalPlanned();
  const html = nav('tabungan')
    + '<section class="hero"><h1>Tabungan &amp; Tujuan</h1>'
    + '<p>Sisa anggaran bulan ini <strong>' + formatRupiah(monthlySave) + '</strong> — alokasikan ke tujuan di bawah.</p></section>'
    + '<section class="card"><h2>Perencana tabungan</h2>'
    + '<p>Mau menabung berapa? Masukkan target dan jangka waktu — iuran bulanannya langsung terhitung.</p>'
    + '<div class="form-grid"><label>Target (Rp)<input id="plan-target" type="number" min="0" step="100000" value="10000000"></label>'
    + '<label>Jangka waktu (bulan)<input id="plan-months" type="number" min="1" max="120" value="12"></label></div>'
    + '<p class="result" id="plan-result">Iuran: ' + formatRupiah(10000000 / 12) + ' / bulan</p></section>'
    + '<section class="card"><h2>Tujuan keluarga</h2>'
    + state.goals.map((goal, i) => {
      const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100));
      const left = Math.max(0, goal.target - goal.saved);
      return '<div class="goal-block"><div class="goal-head"><span><strong>' + goal.name + '</strong> — ' + goal.note + '</span>'
        + '<span>' + formatShort(goal.saved) + ' / ' + formatShort(goal.target) + ' (' + pct + '%)</span></div>'
        + '<div class="bar"><span style="width:' + pct + '%"></span></div>'
        + '<p class="hint">Kurang ' + formatRupiah(left) + ' lagi.</p>'
        + '<div class="form-grid"><label>Tambah tabungan (Rp)<input id="add-' + i + '" type="number" min="0" step="50000" value="500000"></label></div>'
        + '<button class="btn" type="button" data-goal="' + i + '">+ Tambah ke ' + goal.name + '</button></div>';
    }).join('') + '</section>';
  return {
    html,
    mount() {
      const updatePlan = () => {
        const target = Number(document.getElementById('plan-target').value) || 0;
        const months = Number(document.getElementById('plan-months').value) || 1;
        document.getElementById('plan-result').textContent = 'Iuran: ' + formatRupiah(target / months) + ' / bulan';
      };
      document.getElementById('plan-target').addEventListener('input', updatePlan);
      document.getElementById('plan-months').addEventListener('input', updatePlan);
      document.querySelectorAll('[data-goal]').forEach((button) => {
        button.addEventListener('click', () => {
          const i = Number(button.dataset.goal);
          const add = Number(document.getElementById('add-' + i).value) || 0;
          state.goals[i].saved = Math.min(state.goals[i].target, state.goals[i].saved + add);
          state.save();
          window.dispatchEvent(new Event('hashchange'));
        });
      });
    },
  };
}

// ---------------- Laporan ----------------

export function reportView(state) {
  const totalSaved = HISTORY.reduce((sum, row) => sum + (row.income - row.spent), 0);
  const avgSaved = Math.round(totalSaved / HISTORY.length);
  const bestMonth = HISTORY.reduce((best, row) => (row.income - row.spent > best.income - best.spent ? row : best), HISTORY[0]);
  const html = nav('laporan')
    + '<section class="hero"><h1>Laporan 6 Bulan</h1>'
    + '<p>Ringkasan Juni–November 2026: pemasukan stabil, pengeluaran terkendali, tabungan tumbuh tiap bulan.</p></section>'
    + '<section class="stats">'
    + statCard('Total ditabung (6 bln)', formatRupiah(totalSaved), 'Rata-rata ' + formatRupiah(avgSaved) + ' / bulan')
    + statCard('Tingkat tabungan rata-rata', Math.round((avgSaved / 15000000) * 100) + '%', 'dari pemasukan Rp 15 jt')
    + statCard('Bulan paling hemat', bestMonth.month, 'Sisa ' + formatRupiah(bestMonth.income - bestMonth.spent))
    + '</section>'
    + '<section class="card"><h2>Sisa tabungan per bulan</h2>'
    + '<canvas id="chart-line" role="img" aria-label="Grafik garis sisa tabungan enam bulan terakhir"></canvas>'
    + '<p class="hint">Sisa = pemasukan − pengeluaran. September paling tipis (Rp 3,55 jt) karena ada biaya sekolah tambahan.</p></section>'
    + '<section class="card"><h2>Rincian per kategori (Nov 2026)</h2>'
    + '<table><thead><tr><th>Kategori</th><th class="num">Rencana</th><th class="num">Terpakai</th><th class="num">Sisa batas</th></tr></thead><tbody>'
    + BUDGET_PLAN.map((plan) => {
      const spent = spentByCategory(state.expenses, plan.category);
      const left = plan.planned - spent;
      return '<tr><td>' + plan.category + '</td><td class="num">' + formatRupiah(plan.planned) + '</td><td class="num">' + formatRupiah(spent) + '</td><td class="num">' + formatRupiah(left) + '</td></tr>';
    }).join('') + '</tbody></table>'
    + '<p class="hint">Total rencana Rp 11 jt; total tercatat ' + formatRupiah(state.expenses.reduce((s, i) => s + i.amount, 0)) + ' — masih dalam batas semua kategori.</p></section>';
  return {
    html,
    mount() {
      drawLineChart(document.getElementById('chart-line'), HISTORY);
    },
  };
}
