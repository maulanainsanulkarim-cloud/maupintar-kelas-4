import { ExamSubmission } from '../types/exam';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[i] + ' ';
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currY);
    currY += lineHeight;
  }
  return currY;
}

export async function generateScoreCardPng(submission: ExamSubmission): Promise<string> {
  const width = 1080;
  const height = 1320;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Parchment background
  ctx.fillStyle = '#f4f1ea';
  ctx.fillRect(0, 0, width, height);

  // Subtle pixel grid texture
  ctx.fillStyle = 'rgba(43, 46, 54, 0.035)';
  for (let x = 0; x < width; x += 24) {
    ctx.fillRect(x, 0, 1, height);
  }
  for (let y = 0; y < height; y += 24) {
    ctx.fillRect(0, y, width, 1);
  }

  // Outer dark block frame
  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 12;
  ctx.strokeRect(24, 24, width - 48, height - 48);

  // Inner gold accent frame
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 4;
  ctx.strokeRect(38, 38, width - 76, height - 76);

  // Dark Header Banner
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(42, 42, width - 84, 200);

  // Minecraft Grass & Dirt pixel strip under header
  for (let gx = 42; gx < width - 42; gx += 24) {
    const segW = Math.min(24, width - 42 - gx);
    ctx.fillStyle = ((gx / 24) % 2 === 0) ? '#3b8526' : '#52a435';
    ctx.fillRect(gx, 242, segW, 12);
    ctx.fillStyle = ((gx / 24) % 2 === 0) ? '#79553a' : '#5c3e28';
    ctx.fillRect(gx, 254, segW, 10);
  }

  // Logo
  const logo = await loadImage('/assets/aistudio/logo_maupintar_282e2273.png');
  if (logo) {
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(74, 72, 138, 138);
    ctx.strokeStyle = '#ffd84d';
    ctx.lineWidth = 4;
    ctx.strokeRect(74, 72, 138, 138);
    ctx.drawImage(logo, 80, 78, 126, 126);
    ctx.restore();
  }

  // Header Title
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 42px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('UJIAN MAU PINTAR', 238, 125);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('KARTU BUKTI HASIL SAS GANJIL', 238, 168);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Kurikulum Merdeka · Khusus Kelas 4 SD', 238, 206);

  // Student Info Block
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(68, 290, width - 136, 205);
  ctx.strokeStyle = '#2b2e36';
  ctx.lineWidth = 4;
  ctx.strokeRect(68, 290, width - 136, 205);

  ctx.fillStyle = '#525763';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('NAMA LENGKAP SISWA', 98, 336);
  ctx.fillStyle = '#181a1f';
  ctx.font = '800 34px "Plus Jakarta Sans", sans-serif';
  drawWrappedText(ctx, `${submission.studentName} (${submission.grade})`, 98, 380, width - 210, 40);

  ctx.fillStyle = '#525763';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('MATA PELAJARAN & MODE', 98, 438);
  ctx.fillStyle = '#3b8526';
  ctx.font = '800 26px "Plus Jakarta Sans", sans-serif';
  const modeLabel = submission.mode === 'simulasi' ? 'Simulasi Penuh' : 'Latihan Cepat';
  ctx.fillText(`${submission.subjectName}  ·  ${modeLabel} (${submission.totalQuestions} Soal)`, 98, 474);

  // Big Score Box + Attempt Box
  const scoreCardY = 524;
  ctx.fillStyle = submission.score >= 75 ? '#3b8526' : submission.score >= 65 ? '#b45309' : '#c83232';
  ctx.fillRect(68, scoreCardY, 450, 250);
  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 4;
  ctx.strokeRect(68, scoreCardY, 450, 250);

  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('NILAI AKHIR UJIAN', 100, scoreCardY + 48);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 112px "JetBrains Mono", monospace';
  ctx.fillText(String(submission.score), 100, scoreCardY + 168);

  ctx.fillStyle = '#f4f1ea';
  ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Benar: ${submission.correctCount}   |   Salah: ${submission.wrongCount}`, 100, scoreCardY + 220);

  // Right stats box: Attempt & Honesty
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(544, scoreCardY, width - 612, 250);
  ctx.strokeStyle = '#2b2e36';
  ctx.lineWidth = 4;
  ctx.strokeRect(544, scoreCardY, width - 612, 250);

  ctx.fillStyle = '#525763';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PERCOBAAN KE-BERAPA', 574, scoreCardY + 48);

  ctx.fillStyle = '#181a1f';
  ctx.font = '800 44px "JetBrains Mono", monospace';
  ctx.fillText(`Percobaan ke-${submission.attemptNumber}`, 574, scoreCardY + 102);

  ctx.fillStyle = '#525763';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CATATAN KEJUJURAN', 574, scoreCardY + 158);

  ctx.fillStyle = submission.violationCount === 0 ? '#3b8526' : '#c83232';
  ctx.font = '800 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    submission.violationCount === 0
      ? 'JUJUR (0 Pelanggaran)'
      : `${submission.violationCount} Pelanggaran Tercatat`,
    574,
    scoreCardY + 198
  );

  // Readiness Banner
  const readyY = 804;
  const isReady = submission.readinessStatus === 'Sudah Siap Ujian Besok';
  const isAlmost = submission.readinessStatus === 'Nilai Cukup, Jaga Kejujuran Besok';
  ctx.fillStyle = isReady ? '#e8f5e3' : isAlmost ? '#fef3c7' : '#fee2e2';
  ctx.fillRect(68, readyY, width - 136, 170);
  ctx.strokeStyle = isReady ? '#3b8526' : isAlmost ? '#b45309' : '#c83232';
  ctx.lineWidth = 4;
  ctx.strokeRect(68, readyY, width - 136, 170);

  ctx.fillStyle = '#525763';
  ctx.font = 'bold 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('KETERANGAN KESIAPAN UJIAN BESOK', 98, readyY + 44);

  ctx.fillStyle = isReady ? '#1e4d12' : isAlmost ? '#92400e' : '#991b1b';
  ctx.font = '800 34px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(submission.readinessStatus, 98, readyY + 96);

  ctx.fillStyle = '#334155';
  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
  const advice = isReady
    ? 'Pertahankan semangat belajar dan kejujuranmu saat ujian sekolah besok!'
    : isAlmost
      ? 'Nilaimu sudah cukup baik. Jaga fokus dan kejujuran penuh tanpa keluar layar besok.'
      : 'Pelajari kembali Materi Inti dan ulangi latihan soal agar siap menghadapi ujian besok.';
  drawWrappedText(ctx, advice, 98, readyY + 136, width - 196, 26);

  // Violation Detail / Backup Notice Box
  ctx.fillStyle = '#f9f7f2';
  ctx.fillRect(68, 1002, width - 136, 175);
  ctx.strokeStyle = '#2b2e36';
  ctx.lineWidth = 3;
  ctx.strokeRect(68, 1002, width - 136, 175);

  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('BUKTI CADANGAN RESMI SISWA (SIMPAN GAMBAR INI)', 98, 1044);

  ctx.fillStyle = '#475569';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  const detailText =
    submission.violationCount === 0
      ? 'Pengawasan Kejujuran: Siswa mengerjakan ujian dengan tertib tanpa berpindah tab, tanpa membuka aplikasi lain, dan tanpa menyalin soal.'
      : `Log Pengawasan: ${submission.violations
          .slice(0, 3)
          .map((v) => `[${v.time}] ${v.type}`)
          .join(' | ')}`;
  drawWrappedText(ctx, detailText, 98, 1084, width - 196, 27);

  // Footer Metadata
  const formattedTime = new Date(submission.submittedAt).toLocaleString('id-ID', {
    dateStyle: 'full',
    timeStyle: 'short',
  });
  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 17px "JetBrains Mono", monospace';
  ctx.fillText(`ID Sesi: ${submission.sessionId}`, 68, 1236);
  ctx.fillText(`Selesai: ${formattedTime}`, 68, 1268);

  ctx.fillStyle = '#3b8526';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('MauPintar Bimbingan Belajar · SAS Pintar Kelas 4 SD', width - 68, 1268);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}

export function triggerPngDownload(dataUrl: string, submission: ExamSubmission) {
  if (!dataUrl) return;
  const safeName = submission.studentName.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
  const safeMapel = submission.subjectId.toUpperCase();
  const filename = `UJIAN_MAUPINTAR_${safeName || 'Siswa'}_Kls4_${safeMapel}_Ke${submission.attemptNumber}.png`;
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
