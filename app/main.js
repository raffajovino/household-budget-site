// DompetKita — router dan state.
// Satu halaman shell (index.html) dengan lima rute hash. State hidup di
// memori dan pengeluaran + tabungan tersimpan di localStorage browser.

import { BUDGET_PLAN, EXPENSES, GOALS, totalIncome } from './data.js';
import { budgetView, dashboardView, expensesView, nav, reportView, savingsView } from './views.js';

const STORE_KEY = 'dompetkita-v1';

function loadStored() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.expenses) || !Array.isArray(parsed.goals)) return null;
    return parsed;
  } catch {
    return null;
  }
}

const stored = loadStored();

const state = {
  month: 'Nov 2026',
  income: totalIncome(),
  budgetPlan: BUDGET_PLAN.map((plan) => ({ ...plan })),
  expenses: stored ? stored.expenses : EXPENSES.map((item) => ({ ...item })),
  goals: stored ? stored.goals : GOALS.map((goal) => ({ ...goal })),
  filter: 'Semua',
  save() {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify({ expenses: this.expenses, goals: this.goals }));
    } catch {
      // Penyimpanan penuh atau diblokir — site tetap jalan dari memori.
    }
  },
};

const app = document.getElementById('app');

function route() {
  const hash = window.location.hash || '#/';
  let view;
  if (hash.startsWith('#/anggaran')) view = budgetView(state);
  else if (hash.startsWith('#/pengeluaran')) view = expensesView(state);
  else if (hash.startsWith('#/tabungan')) view = savingsView(state);
  else if (hash.startsWith('#/laporan')) view = reportView(state);
  else view = dashboardView(state);
  app.innerHTML = view.html;
  view.mount();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
