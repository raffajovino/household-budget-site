// DompetKita — data contoh keluarga Indonesia.
// Semua angka dalam Rupiah. Angka contoh dari sebuah keluarga di Jakarta
// (Budi & Sari, dua anak) dan bisa diubah lewat kontrol di tiap halaman.
// Sumber angka acuan: kisaran umum biaya hidup rumah tangga Jakarta 2026
// (gaji, sewa/KPR, belanja harian, transportasi, sekolah anak).

export const FAMILY = {
  name: 'Keluarga Budi & Sari',
  city: 'Jakarta',
  members: '2 dewasa + 2 anak',
  note: 'Angka contoh — ubah lewat kontrol di tiap halaman.',
};

export const INCOME = [
  { source: 'Gaji Budi (karyawan)', amount: 9000000 },
  { source: 'Gaji Sari (guru)', amount: 6000000 },
];

export const MONTHS = ['Jun 2026', 'Jul 2026', 'Agu 2026', 'Sep 2026', 'Okt 2026', 'Nov 2026'];

// Pemasukan dan pengeluaran aktual per bulan (enam bulan terakhir).
export const HISTORY = [
  { month: 'Jun 2026', income: 15000000, spent: 10850000 },
  { month: 'Jul 2026', income: 15000000, spent: 11200000 },
  { month: 'Agu 2026', income: 15000000, spent: 10950000 },
  { month: 'Sep 2026', income: 15000000, spent: 11450000 },
  { month: 'Okt 2026', income: 15000000, spent: 11100000 },
  { month: 'Nov 2026', income: 15000000, spent: 8925000 },
];

// Rencana anggaran bulanan per kategori (batas yang ditetapkan keluarga).
export const BUDGET_PLAN = [
  { category: 'Tempat Tinggal', planned: 3500000, color: '#1b5e3b' },
  { category: 'Belanja Harian', planned: 2500000, color: '#2e7d4f' },
  { category: 'Transportasi', planned: 1200000, color: '#c98a1b' },
  { category: 'Listrik, Air & Internet', planned: 800000, color: '#4a7fa5' },
  { category: 'Pendidikan Anak', planned: 1500000, color: '#7a4a8c' },
  { category: 'Kesehatan', planned: 500000, color: '#b0483e' },
  { category: 'Hiburan & Rekreasi', planned: 600000, color: '#5a6b3f' },
  { category: 'Lain-lain', planned: 400000, color: '#8a8a8a' },
];

// Pengeluaran aktual November 2026 (yang sudah dicatat keluarga).
export const EXPENSES = [
  { date: '2026-11-02', name: 'KPR bulanan', category: 'Tempat Tinggal', amount: 3500000 },
  { date: '2026-11-03', name: 'Beras 10 kg + minyak goreng', category: 'Belanja Harian', amount: 185000 },
  { date: '2026-11-04', name: 'Sayur & buah pasar', category: 'Belanja Harian', amount: 320000 },
  { date: '2026-11-05', name: 'Bensin motor (2x isi)', category: 'Transportasi', amount: 120000 },
  { date: '2026-11-06', name: 'Daging ayam & telur', category: 'Belanja Harian', amount: 275000 },
  { date: '2026-11-07', name: 'Listrik PLN', category: 'Listrik, Air & Internet', amount: 420000 },
  { date: '2026-11-08', name: 'SPP sekolah anak', category: 'Pendidikan Anak', amount: 900000 },
  { date: '2026-11-10', name: 'Ojek online (seminggu)', category: 'Transportasi', amount: 210000 },
  { date: '2026-11-11', name: 'Susu & popok anak', category: 'Belanja Harian', amount: 310000 },
  { date: '2026-11-12', name: 'Internet + TV kabel', category: 'Listrik, Air & Internet', amount: 350000 },
  { date: '2026-11-14', name: 'Les renang anak', category: 'Pendidikan Anak', amount: 400000 },
  { date: '2026-11-15', name: 'Bioskop keluarga', category: 'Hiburan & Rekreasi', amount: 280000 },
  { date: '2026-11-17', name: 'Beli obat & vitamin', category: 'Kesehatan', amount: 150000 },
  { date: '2026-11-19', name: 'Parkir & tol', category: 'Transportasi', amount: 180000 },
  { date: '2026-11-21', name: 'Belanja mingguan (pasar)', category: 'Belanja Harian', amount: 465000 },
  { date: '2026-11-23', name: 'Servis motor', category: 'Transportasi', amount: 320000 },
  { date: '2026-11-25', name: 'Buku & alat tulis anak', category: 'Pendidikan Anak', amount: 200000 },
  { date: '2026-11-26', name: 'Makan di luar (akhir pekan)', category: 'Hiburan & Rekreasi', amount: 340000 },
];

// Tujuan tabungan keluarga.
export const GOALS = [
  { name: 'Dana Darurat', target: 30000000, saved: 18000000, note: '6x pengeluaran bulanan' },
  { name: 'Liburan Keluarga', target: 8000000, saved: 3200000, note: 'Liburan ke Yogyakarta' },
  { name: 'Pendidikan Anak', target: 50000000, saved: 12500000, note: 'Biaya masuk SMP' },
  { name: 'DP Rumah', target: 100000000, saved: 25000000, note: 'Rumah kedua / pindah' },
];

export function totalIncome() {
  return INCOME.reduce((sum, item) => sum + item.amount, 0);
}

export function totalPlanned() {
  return BUDGET_PLAN.reduce((sum, item) => sum + item.planned, 0);
}

export function spentByCategory(expenses, category) {
  return expenses
    .filter((item) => item.category === category)
    .reduce((sum, item) => sum + item.amount, 0);
}

export function formatRupiah(amount) {
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.round(amount));
}

export function formatShort(amount) {
  if (amount >= 1000000) return 'Rp ' + (amount / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (amount >= 1000) return 'Rp ' + Math.round(amount / 1000) + ' rb';
  return 'Rp ' + amount;
}
