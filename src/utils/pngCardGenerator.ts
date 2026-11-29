import { ExamSubmission } from '../types/exam';

export const MAUPINTAR_LOGO_PATH = '/assets/aistudio/logo_maupintar_282e2273.png';

export type CardImageFormat = 'png' | 'jpeg';

export interface GeneratedScoreCard {
  dataUrl: string;
  blob: Blob;
  filename: string;
  format: CardImageFormat;
  securityCode: string;
  logoEmbedded: boolean;
}

let cachedLogoImage: HTMLImageElement | null = null;
let logoLoadPromise: Promise<HTMLImageElement | null> | null = null;

export function preloadMauPintarLogo(): Promise<HTMLImageElement | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (cachedLogoImage && cachedLogoImage.complete && cachedLogoImage.naturalWidth > 0) {
    return Promise.resolve(cachedLogoImage);
  }
  if (logoLoadPromise) return logoLoadPromise;

  logoLoadPromise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      cachedLogoImage = img;
      resolve(img);
    };
    img.onerror = () => {
      logoLoadPromise = null;
      resolve(null);
    };
    img.src = MAUPINTAR_LOGO_PATH;
  });

  return logoLoadPromise;
}

// Start preloading right away on client load
if (typeof window !== 'undefined') {
  void preloadMauPintarLogo();
}

function getReadyCachedLogo(): HTMLImageElement | null {
  if (cachedLogoImage && cachedLogoImage.complete && cachedLogoImage.naturalWidth > 0) {
    return cachedLogoImage;
  }
  return null;
}

function fnv1a32(input: string, seed = 0x811c9dc5): number {
  let hash = seed >>> 0;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

export function computeAntiTamperCode(submission: ExamSubmission): string {
  const payload = [
    'MP-SAS-KLS4-GUARD',
    submission.sessionId,
    submission.studentName.trim().toUpperCase(),
    submission.subjectId.toUpperCase(),
    submission.mode,
    submission.score,
    submission.correctCount,
    submission.wrongCount,
    submission.attemptNumber,
    submission.violationCount,
    submission.readinessStatus,
    submission.submittedAt,
  ].join('|');

  const h1 = fnv1a32(payload, 0x811c9dc5).toString(16).toUpperCase().padStart(8, '0');
  const h2 = fnv1a32(payload.split('').reverse().join(''), 0x9e3779b9)
    .toString(16)
    .toUpperCase()
    .padStart(8, '0');

  return `MP-${h1.slice(0, 4)}-${h2.slice(0, 4)}-${h1.slice(4, 8)}`;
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

function drawCurvedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  inward = false
) {
  const chars = text.split('');
  if (chars.length === 0) return;
  const totalAngle = endAngle - startAngle;
  const step = chars.length > 1 ? totalAngle / (chars.length - 1) : 0;

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < chars.length; i++) {
    const angle = startAngle + step * i;
    ctx.save();
    ctx.translate(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius);
    ctx.rotate(inward ? angle - Math.PI / 2 : angle + Math.PI / 2);
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function drawPixelVerificationMatrix(
  ctx: CanvasRenderingContext2D,
  seedStr: string,
  x: number,
  y: number,
  size: number
) {
  const grid = 13;
  const cell = Math.floor(size / grid);
  const actualSize = cell * grid;

  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 4, y - 4, actualSize + 8, actualSize + 8);
  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 4, y - 4, actualSize + 8, actualSize + 8);

  const drawFinder = (fx: number, fy: number) => {
    ctx.fillStyle = '#181a1f';
    ctx.fillRect(x + fx * cell, y + fy * cell, 3 * cell, 3 * cell);
    ctx.fillStyle = '#ffd84d';
    ctx.fillRect(x + (fx + 1) * cell, y + (fy + 1) * cell, cell, cell);
  };

  drawFinder(0, 0);
  drawFinder(grid - 3, 0);
  drawFinder(0, grid - 3);

  let state = fnv1a32(seedStr, 0x243f6a88);
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const inTopLeft = r < 4 && c < 4;
      const inTopRight = r < 4 && c >= grid - 4;
      const inBottomLeft = r >= grid - 4 && c < 4;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      const bit = (state >>> 28) & 1;
      if (bit === 1) {
        ctx.fillStyle = (r + c) % 5 === 0 ? '#3b8526' : '#181a1f';
        ctx.fillRect(x + c * cell, y + r * cell, cell, cell);
      }
    }
  }
  ctx.restore();
}

function drawMauPintarOfficialStamp(
  ctx: CanvasRenderingContext2D,
  logo: HTMLImageElement | null,
  submission: ExamSubmission,
  securityCode: string,
  cx: number,
  cy: number
) {
  const outerR = 114;
  const midR = 100;
  const innerR = 66;
  const shortDate = new Date(submission.submittedAt).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.24); // ~ -13.7 degrees authentic notary seal angle

  // Subtle translucent parchment backing inside seal so underlying border stays faintly visible
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, outerR, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(244, 241, 234, 0.72)';
  ctx.fill();
  ctx.restore();

  // Serrated / gear outer security seal edge
  ctx.save();
  ctx.strokeStyle = 'rgba(153, 27, 27, 0.88)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  const teeth = 48;
  for (let i = 0; i <= teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR + 3 : outerR - 3;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // Double concentric security rings (crimson + emerald)
  ctx.strokeStyle = 'rgba(153, 27, 27, 0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, midR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(30, 77, 18, 0.88)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.arc(0, 0, innerR + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Curved Stamp Text (Top & Bottom arcs)
  ctx.fillStyle = 'rgba(153, 27, 27, 0.94)';
  ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
  drawCurvedText(
    ctx,
    '★ STEMPEL RESMI MAUPINTAR ★',
    0,
    0,
    84,
    -Math.PI * 0.86,
    -Math.PI * 0.14,
    false
  );

  ctx.fillStyle = 'rgba(30, 77, 18, 0.94)';
  ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
  drawCurvedText(
    ctx,
    'VERIFIKASI SAH · ANTI-EDIT',
    0,
    0,
    85,
    Math.PI * 0.86,
    Math.PI * 0.14,
    true
  );

  // Inner Center Badge with MauPintar Logo
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, innerR - 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.fill();
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.clip();

  if (logo) {
    ctx.globalAlpha = 0.95;
    ctx.drawImage(logo, -42, -52, 84, 84);
    ctx.globalAlpha = 1;
  } else {
    ctx.fillStyle = '#3b8526';
    ctx.font = '800 16px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MAUPINTAR', 0, -10);
  }
  ctx.restore();

  // Official Stamp Ribbon Bar overlapping bottom of logo
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(-74, 24, 148, 26);
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-74, 24, 148, 26);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 11px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`SAH · ${shortDate} · NILAI ${submission.score}`, 0, 37);

  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
  ctx.fillText(securityCode, 0, 58);

  ctx.restore();
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header.match(/data:([^;]+);base64/);
  const mimeType = mimeMatch ? mimeMatch[1] : 'image/png';
  const binary = atob(base64 || '');
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export function buildCardFilename(
  submission: ExamSubmission,
  format: CardImageFormat = 'png'
): string {
  const safeName = submission.studentName
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  const safeMapel = submission.subjectId.toUpperCase();
  const ext = format === 'jpeg' ? 'jpg' : 'png';
  return `UJIAN_MAUPINTAR_${safeName || 'Siswa'}_Kls4_${safeMapel}_Ke${submission.attemptNumber}.${ext}`;
}

export function renderScoreCardCanvas(
  submission: ExamSubmission,
  logo: HTMLImageElement | null,
  format: CardImageFormat = 'png'
): GeneratedScoreCard | null {
  if (typeof document === 'undefined') return null;

  const width = 1080;
  const height = 1400;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const securityCode = computeAntiTamperCode(submission);
  const modeLabel = submission.mode === 'simulasi' ? 'Simulasi Penuh' : 'Latihan Cepat';

  // 1. Parchment Background
  ctx.fillStyle = '#f4f1ea';
  ctx.fillRect(0, 0, width, height);

  // Subtle Minecraft pixel grid texture
  ctx.fillStyle = 'rgba(43, 46, 54, 0.035)';
  for (let x = 0; x < width; x += 24) {
    ctx.fillRect(x, 0, 1, height);
  }
  for (let y = 0; y < height; y += 24) {
    ctx.fillRect(0, y, width, 1);
  }

  // 2. Full-Canvas Anti-AI Diagonal Security Watermark Pattern (Layer 1)
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-0.46); // ~ -26.5 deg
  ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(24, 26, 31, 0.05)';
  for (let wy = -1000; wy <= 1000; wy += 120) {
    for (let wx = -1050; wx <= 1050; wx += 420) {
      const offsetX = ((wy / 120) % 2) * 180;
      ctx.fillText(
        `MAUPINTAR RESMI · NILAI ${submission.score} · ${securityCode}`,
        wx + offsetX,
        wy
      );
      if (logo) {
        ctx.save();
        ctx.globalAlpha = 0.055;
        ctx.drawImage(logo, wx + offsetX - 44, wy - 28, 36, 36);
        ctx.restore();
      }
    }
  }
  ctx.restore();

  // Outer dark block frame + Inner gold accent frame
  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 12;
  ctx.strokeRect(24, 24, width - 48, height - 48);

  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 4;
  ctx.strokeRect(38, 38, width - 76, height - 76);

  // Dark Header Banner
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(42, 42, width - 84, 198);

  // Minecraft Grass & Dirt pixel strip under header
  for (let gx = 42; gx < width - 42; gx += 24) {
    const segW = Math.min(24, width - 42 - gx);
    ctx.fillStyle = (gx / 24) % 2 === 0 ? '#3b8526' : '#52a435';
    ctx.fillRect(gx, 240, segW, 12);
    ctx.fillStyle = (gx / 24) % 2 === 0 ? '#79553a' : '#5c3e28';
    ctx.fillRect(gx, 252, segW, 10);
  }

  // Header Logo Badge
  if (logo) {
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(74, 70, 138, 138);
    ctx.strokeStyle = '#ffd84d';
    ctx.lineWidth = 4;
    ctx.strokeRect(74, 70, 138, 138);
    ctx.drawImage(logo, 80, 76, 126, 126);
    ctx.restore();
  }

  // Header Title
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 42px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('UJIAN MAU PINTAR', 238, 120);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 25px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('KARTU BUKTI HASIL SAS GANJIL', 238, 162);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Kurikulum Merdeka · Khusus Kelas 4 SD · Berstempel Anti-Edit', 238, 200);

  // Micro-text anti-AI security border strip right below grass strip
  const microLine = `MAUPINTAR-GUARD | ${submission.studentName.toUpperCase()} | ${submission.subjectId.toUpperCase()} | SKOR:${submission.score} | B:${submission.correctCount}/S:${submission.wrongCount} | KE-${submission.attemptNumber} | PLG:${submission.violationCount} | ${securityCode}`;
  ctx.fillStyle = '#3b8526';
  ctx.font = '700 10.5px "JetBrains Mono", monospace';
  ctx.fillText(microLine.slice(0, 132), 68, 279);

  // Student Info Block
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.fillRect(68, 294, width - 136, 202);
  ctx.strokeStyle = '#2b2e36';
  ctx.lineWidth = 4;
  ctx.strokeRect(68, 294, width - 136, 202);

  // Subtle MauPintar Logo watermark inside Student Info right side
  if (logo) {
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.drawImage(logo, width - 255, 314, 162, 162);
    ctx.restore();
  }

  ctx.fillStyle = '#525763';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('NAMA LENGKAP SISWA', 98, 338);
  ctx.fillStyle = '#181a1f';
  ctx.font = '800 34px "Plus Jakarta Sans", sans-serif';
  drawWrappedText(ctx, `${submission.studentName} (${submission.grade})`, 98, 382, width - 260, 40);

  ctx.fillStyle = '#525763';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('MATA PELAJARAN & MODE', 98, 438);
  ctx.fillStyle = '#3b8526';
  ctx.font = '800 25px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `${submission.subjectName}  ·  ${modeLabel} (${submission.totalQuestions} Soal)`,
    98,
    474
  );

  // Big Score Box + Attempt Box
  const scoreCardY = 524;
  ctx.fillStyle =
    submission.score >= 75 ? '#3b8526' : submission.score >= 65 ? '#b45309' : '#c83232';
  ctx.fillRect(68, scoreCardY, 450, 250);
  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 4;
  ctx.strokeRect(68, scoreCardY, 450, 250);

  // Anti-tamper security pattern + translucent logo overlay inside Score Box (Layer 3)
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  for (let lx = 68; lx <= 518; lx += 28) {
    ctx.beginPath();
    ctx.moveTo(lx, scoreCardY);
    ctx.lineTo(lx - 45, scoreCardY + 250);
    ctx.stroke();
  }
  if (logo) {
    ctx.globalAlpha = 0.14;
    ctx.drawImage(logo, 325, scoreCardY + 34, 175, 175);
  }
  ctx.restore();

  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('NILAI AKHIR UJIAN', 100, scoreCardY + 48);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 112px "JetBrains Mono", monospace';
  ctx.fillText(String(submission.score), 100, scoreCardY + 168);

  ctx.fillStyle = '#f4f1ea';
  ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `Benar: ${submission.correctCount}   |   Salah: ${submission.wrongCount}`,
    100,
    scoreCardY + 220
  );

  // Right stats box: Attempt & Honesty
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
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
  ctx.font = '800 25px "Plus Jakarta Sans", sans-serif';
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
  ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(submission.readinessStatus, 98, readyY + 96);

  ctx.fillStyle = '#334155';
  ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
  const advice = isReady
    ? 'Pertahankan semangat belajar dan kejujuranmu saat ujian sekolah besok!'
    : isAlmost
      ? 'Nilaimu sudah cukup baik. Jaga fokus dan kejujuran penuh tanpa keluar layar besok.'
      : 'Pelajari kembali Materi Inti dan ulangi latihan soal agar siap menghadapi ujian besok.';
  drawWrappedText(ctx, advice, 98, readyY + 136, width - 350, 25);

  // Layer 4: Official MauPintar Security Stamp WITH Logo overlapping card boundaries!
  // Bridging across right side of Stats Box & Readiness Banner so AI cannot seamlessly swap numbers
  drawMauPintarOfficialStamp(ctx, logo, submission, securityCode, 908, 790);

  // Violation Detail / Backup Notice + Pixel Matrix Security Box
  const noticeY = 1002;
  ctx.fillStyle = '#f9f7f2';
  ctx.fillRect(68, noticeY, width - 136, 224);
  ctx.strokeStyle = '#2b2e36';
  ctx.lineWidth = 3;
  ctx.strokeRect(68, noticeY, width - 136, 224);

  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('BUKTI CADANGAN RESMI & PENGAMAN ANTI-EDIT AI', 98, noticeY + 42);

  ctx.fillStyle = '#475569';
  ctx.font = '500 17.5px "Plus Jakarta Sans", sans-serif';
  const detailText =
    submission.violationCount === 0
      ? 'Pengawasan Kejujuran: Siswa mengerjakan ujian dengan tertib tanpa berpindah tab, tanpa membuka aplikasi lain, dan tanpa menyalin soal.'
      : `Log Pengawasan: ${submission.violations
          .slice(0, 3)
          .map((v) => `[${v.time}] ${v.type}`)
          .join(' | ')}`;
  drawWrappedText(ctx, detailText, 98, noticeY + 78, width - 360, 26);

  // Verification lock string inside security box
  ctx.fillStyle = '#991b1b';
  ctx.font = '800 16px "JetBrains Mono", monospace';
  ctx.fillText(`KODE KEASLIAN : ${securityCode}`, 98, noticeY + 168);

  ctx.fillStyle = '#1e4d12';
  ctx.font = '700 14.5px "JetBrains Mono", monospace';
  ctx.fillText(
    `DATA TERKUNCI : SKOR=${submission.score} | BENAR=${submission.correctCount}/${submission.totalQuestions} | KE-${submission.attemptNumber} | PLG=${submission.violationCount}`,
    98,
    noticeY + 198
  );

  // Deterministic 13x13 Pixel Security Matrix (QR-like fingerprint seal)
  drawPixelVerificationMatrix(ctx, securityCode + submission.sessionId, width - 226, noticeY + 44, 130);

  // Footer Metadata + Bottom Micro Security Strip
  const formattedTime = new Date(submission.submittedAt).toLocaleString('id-ID', {
    dateStyle: 'full',
    timeStyle: 'short',
  });
  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 17px "JetBrains Mono", monospace';
  ctx.fillText(`ID Sesi: ${submission.sessionId}`, 68, 1272);
  ctx.fillText(`Selesai: ${formattedTime}`, 68, 1304);

  ctx.fillStyle = '#3b8526';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('MauPintar Bimbingan Belajar · SAS Pintar Kelas 4 SD', width - 68, 1304);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#525763';
  ctx.font = '700 10.5px "JetBrains Mono", monospace';
  ctx.fillText(
    `STEMPEL DIGITAL MAUPINTAR ANTI-REKAYASA · ${securityCode} · ${submission.studentName.toUpperCase()} (${submission.score})`,
    68,
    1338
  );

  const mime = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const quality = format === 'jpeg' ? 0.94 : undefined;
  const dataUrl = canvas.toDataURL(mime, quality);
  const blob = dataUrlToBlob(dataUrl);
  const filename = buildCardFilename(submission, format);

  return {
    dataUrl,
    blob,
    filename,
    format,
    securityCode,
    logoEmbedded: Boolean(logo),
  };
}

/**
 * Synchronous score-card generator when the MauPintar logo is already cached in RAM.
 * Keeps button-click user activation alive on mobile browsers (Android Chrome / iOS Safari).
 */
export function generateScoreCardSync(
  submission: ExamSubmission,
  format: CardImageFormat = 'png'
): GeneratedScoreCard | null {
  return renderScoreCardCanvas(submission, getReadyCachedLogo(), format);
}

/**
 * Ensures the MauPintar logo is loaded first, then renders the stamped score card.
 */
export async function generateScoreCardBundle(
  submission: ExamSubmission,
  format: CardImageFormat = 'png'
): Promise<GeneratedScoreCard | null> {
  const logo = await preloadMauPintarLogo();
  return renderScoreCardCanvas(submission, logo, format);
}

export async function generateScoreCardPng(submission: ExamSubmission): Promise<string> {
  const bundle = await generateScoreCardBundle(submission, 'png');
  return bundle?.dataUrl || '';
}

export function triggerBlobDownload(blob: Blob, filename: string): boolean {
  if (typeof document === 'undefined' || !blob) return false;
  try {
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);

    link.click();

    window.setTimeout(() => {
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
    }, 250);

    // Delay revoking object URL so mobile download managers finish reading the stream
    window.setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
    }, 60_000);

    return true;
  } catch {
    return false;
  }
}

export function triggerPngDownload(dataUrl: string, submission: ExamSubmission): boolean {
  if (!dataUrl) return false;
  const blob = dataUrlToBlob(dataUrl);
  const filename = buildCardFilename(submission, 'png');
  return triggerBlobDownload(blob, filename);
}

export function canShareFilesOnDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return typeof navigator.share === 'function';
}

export async function shareScoreCardToDevice(
  bundle: GeneratedScoreCard,
  submission: ExamSubmission
): Promise<'shared' | 'fallback_downloaded' | 'cancelled'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = new File([bundle.blob], bundle.filename, {
        type: bundle.format === 'jpeg' ? 'image/jpeg' : 'image/png',
      });
      const canShareFiles =
        typeof navigator.canShare !== 'function' || navigator.canShare({ files: [file] });
      if (canShareFiles) {
        await navigator.share({
          files: [file],
          title: `Kartu Nilai MauPintar - ${submission.studentName}`,
          text: `Bukti Nilai SAS ${submission.subjectName} (${submission.grade}): ${submission.score} · ${submission.honestySummary} · Kode ${bundle.securityCode}`,
        });
        return 'shared';
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }

  triggerBlobDownload(bundle.blob, bundle.filename);
  return 'fallback_downloaded';
}
