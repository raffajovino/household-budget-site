// DompetKita — grafik kanvas murni (Canvas 2D, tanpa library).
// Semua grafik digambar dari data yang dikirim pemanggil; tidak ada
// network request dan tidak ada dependensi eksternal.

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, width, height };
}

function niceMax(value) {
  if (value <= 0) return 1;
  const power = Math.pow(10, Math.floor(Math.log10(value)));
  const scaled = value / power;
  const nice = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 5 ? 5 : 10;
  return nice * power;
}

function axisLabels(ctx, max, top, bottom, left, width) {
  ctx.fillStyle = '#6b7280';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i += 1) {
    const value = (max * i) / 4;
    const y = bottom - ((bottom - top) * i) / 4;
    const label = value >= 1000000 ? (value / 1000000).toFixed(0) + ' jt' : Math.round(value / 1000) + ' rb';
    ctx.fillText(label, left - 8, y + 4);
    ctx.strokeStyle = '#e5e0d5';
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(left + width, y);
    ctx.stroke();
  }
}

// Grafik batang berkelompok: pemasukan vs pengeluaran per bulan.
export function drawBarChart(canvas, rows) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const left = 56;
  const right = 16;
  const top = 16;
  const bottom = height - 30;
  const plotWidth = width - left - right;
  const max = niceMax(Math.max(...rows.map((r) => Math.max(r.income, r.spent))) * 1.05);
  axisLabels(ctx, max, top, bottom, left, plotWidth);
  const groupWidth = plotWidth / rows.length;
  const barWidth = Math.min(26, (groupWidth - 16) / 2);
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  rows.forEach((row, i) => {
    const cx = left + groupWidth * i + groupWidth / 2;
    const incomeH = ((bottom - top) * row.income) / max;
    const spentH = ((bottom - top) * row.spent) / max;
    ctx.fillStyle = '#1b5e3b';
    ctx.fillRect(cx - barWidth - 2, bottom - incomeH, barWidth, incomeH);
    ctx.fillStyle = '#c98a1b';
    ctx.fillRect(cx + 2, bottom - spentH, barWidth, spentH);
    ctx.fillStyle = '#374151';
    ctx.fillText(row.month.replace(' 2026', ''), cx, height - 10);
  });
  // Legenda
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1b5e3b';
  ctx.fillRect(left, 0, 12, 12);
  ctx.fillStyle = '#374151';
  ctx.fillText('Pemasukan', left + 18, 10);
  ctx.fillStyle = '#c98a1b';
  ctx.fillRect(left + 110, 0, 12, 12);
  ctx.fillStyle = '#374151';
  ctx.fillText('Pengeluaran', left + 128, 10);
}

// Grafik garis: sisa tabungan per bulan (pemasukan - pengeluaran).
export function drawLineChart(canvas, rows) {
  const { ctx, width, height } = setupCanvas(canvas, 240);
  const left = 56;
  const right = 16;
  const top = 16;
  const bottom = height - 30;
  const plotWidth = width - left - right;
  const values = rows.map((r) => r.income - r.spent);
  const max = niceMax(Math.max(...values) * 1.15);
  const min = 0;
  axisLabels(ctx, max, top, bottom, left, plotWidth);
  const step = plotWidth / (rows.length - 1);
  const points = values.map((value, i) => ({
    x: left + step * i,
    y: bottom - ((bottom - top) * (value - min)) / (max - min),
  }));
  ctx.strokeStyle = '#1b5e3b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  points.forEach((point, i) => {
    if (i === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.stroke();
  ctx.fillStyle = '#1b5e3b';
  points.forEach((point) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#374151';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  rows.forEach((row, i) => {
    ctx.fillText(row.month.replace(' 2026', ''), left + step * i, height - 10);
  });
}

// Grafik donat: pengeluaran per kategori.
export function drawDonut(canvas, slices) {
  const { ctx, width, height } = setupCanvas(canvas, 240);
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) / 2 - 12;
  const total = slices.reduce((sum, slice) => sum + slice.value, 0) || 1;
  let angle = -Math.PI / 2;
  slices.forEach((slice) => {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = slice.color;
    ctx.fill();
    angle += sweep;
  });
  // Lubang tengah
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.55, 0, Math.PI * 2);
  ctx.fillStyle = '#faf6ef';
  ctx.fill();
  ctx.fillStyle = '#111827';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Total', cx, cy - 4);
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#6b7280';
  const totalLabel = total >= 1000000 ? 'Rp ' + (total / 1000000).toFixed(1).replace('.', ',') + ' jt' : 'Rp ' + Math.round(total / 1000) + ' rb';
  ctx.fillText(totalLabel, cx, cy + 14);
}
