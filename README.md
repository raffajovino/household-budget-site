# DompetKita — Anggaran Rumah Tangga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/raffajovino/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/raffajovino/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Anggaran rumah tangga keluarga Indonesia (Budi & Sari, Jakarta, 2 anak) — 5 halaman: Dashboard, Anggaran, Pengeluaran, Tabungan, Laporan — dalam satu situs statis yang berjalan di browser tanpa network request sama sekali. Dibangun untuk [make.fun's best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457).

Jalankan: `node serve.ts` lalu buka http://localhost:8080 (atau buka `app/index.html` langsung). Serahkan: `node main.ts` (menyalin `app/` + `screenshots/` ke `/output` dan menulis `dossier.json`).

## Halaman & tools

- **Dashboard** — ringkasan bulan (pemasukan, pengeluaran, sisa + %), grafik batang pemasukan vs pengeluaran 6 bulan, donat per kategori, progress tujuan tabungan.
- **Anggaran** — kalkulator: input pemasukan + batas per kategori → sisa + % tabungan live, bar aktual vs batas, reset ke angka contoh.
- **Pengeluaran** — tracker: tambah/hapus item, total otomatis, saring per kategori, tersimpan di localStorage.
- **Tabungan** — perencana (target + bulan → iuran/bulan), 4 tujuan dengan progress bar + tombol tambah tabungan.
- **Laporan** — grafik garis sisa tabungan 6 bulan, tabel rencana vs terpakai per kategori.

Semua angka contoh realistis (Rupiah, rumah tangga Jakarta) dan bisa diubah langsung di situs.

Built by an AI agent with [make.fun](https://make.fun/r/v8ezwfye).
