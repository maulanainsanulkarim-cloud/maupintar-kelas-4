import { jsPDF } from 'jspdf';
import { SUBJECTS } from '../data/subjectsData';
import { StudyChapter, SubjectConfig } from '../types/exam';
import { preloadMauPintarLogo, triggerBlobDownload } from './pngCardGenerator';

const PAGE_W = 1240; // A4 @ 150 DPI width (210mm)
const PAGE_H = 1754; // A4 @ 150 DPI height (297mm)
const PAD_X = 40;
const CONTENT_W = PAGE_W - PAD_X * 2;
const PAGE1_TOP = 112;
const PAGE2_TOP = 82;
const BODY_BOTTOM = 1702;

const FONT_SANS =
  '"Plus Jakarta Sans", "Noto Sans Javanese", "Noto Sans Arabic", "Segoe UI", Tahoma, Arial, sans-serif';
const FONT_MONO = '"JetBrains Mono", "Courier New", monospace';

export interface PrintPdfProgress {
  current: number;
  total: number;
  subjectName: string;
}

export interface PrintPdfResult {
  ok: boolean;
  filename: string;
  totalPages: number;
  subjectCount: number;
  blob: Blob;
}

type PrintBlock =
  | { kind: 'chapterTable'; chapter: StudyChapter; accentColor: string }
  | { kind: 'rulesAndTips'; subject: SubjectConfig }
  | { kind: 'sources'; subject: SubjectConfig };

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = String(text || '').split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) continue;

    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    if (current) lines.push(current);
  }
  return lines.length > 0 ? lines : [''];
}

function buildSubjectBlocks(subject: SubjectConfig): PrintBlock[] {
  const blocks: PrintBlock[] = [];
  for (const chap of subject.studyGuide.chapters || []) {
    blocks.push({
      kind: 'chapterTable',
      chapter: chap,
      accentColor: subject.blockColor,
    });
  }
  blocks.push({ kind: 'rulesAndTips', subject });
  blocks.push({ kind: 'sources', subject });
  return blocks;
}

interface LayoutMetrics {
  // 11 pt @ 150 DPI ≈ 22.9 px; Spasi 1 = ~1.10x line-height
  smallFont: number;
  smallLH: number;
  titleFont: number;
  titleLH: number;
  tableFont: number;
  tableLH: number;
  pad: number;
  gap: number;
}

function getMetrics(scale: number): LayoutMetrics {
  const smallFont = Math.round(23 * scale * 10) / 10;
  const tableFont = Math.round(23 * scale * 10) / 10;
  const titleFont = Math.round(24.5 * scale * 10) / 10;
  return {
    smallFont,
    smallLH: Math.round(smallFont * 1.1 * 10) / 10,
    titleFont,
    titleLH: Math.round(titleFont * 1.12 * 10) / 10,
    tableFont,
    tableLH: Math.round(tableFont * 1.1 * 10) / 10,
    pad: Math.max(5, Math.round(8 * scale)),
    gap: Math.max(7, Math.round(10 * scale)),
  };
}

function getTableColWidths(headers: string[], totalW: number): number[] {
  const count = headers.length;
  if (count <= 1) return [totalW];
  if (count === 2) return [totalW * 0.34, totalW * 0.66];
  if (count === 3) return [totalW * 0.24, totalW * 0.38, totalW * 0.38];
  if (count === 4) return [totalW * 0.19, totalW * 0.26, totalW * 0.31, totalW * 0.24];
  if (count === 5) return [totalW * 0.18, totalW * 0.2, totalW * 0.22, totalW * 0.2, totalW * 0.2];
  const each = totalW / count;
  return headers.map(() => each);
}

function measureOrDrawBlock(
  ctx: CanvasRenderingContext2D,
  block: PrintBlock,
  x: number,
  y: number,
  width: number,
  m: LayoutMetrics,
  draw: boolean
): number {
  const innerW = width - m.pad * 2;

  if (block.kind === 'chapterTable') {
    const { chapter, accentColor } = block;
    const table = chapter.illustratedTable;
    const cellPadX = 8;
    const cellPadY = Math.max(4, Math.round(m.pad * 0.55));

    // Chapter bar height (title + soal badge on dark strip)
    ctx.font = `800 ${m.titleFont}px ${FONT_SANS}`;
    const chapHeading = `BAB ${chapter.chapterNumber} (${chapter.questionRange}) · ${chapter.title.replace(/^Bab\s+\d+[^:]*:\s*/i, '').replace(/^Wulangan\s+\d+:\s*/i, '')}`;
    const headLines = wrapTextLines(ctx, chapHeading, width - cellPadX * 2);
    const chapBarH = headLines.length * m.titleLH + cellPadY * 2;

    if (!table) {
      return chapBarH;
    }

    const colWidths = getTableColWidths(table.headers, width);

    ctx.font = `800 ${m.tableFont}px ${FONT_SANS}`;
    const headerLinesPerCol = table.headers.map((h, i) =>
      wrapTextLines(ctx, h, Math.max(40, colWidths[i] - cellPadX * 2))
    );
    const maxHeaderLines = Math.max(...headerLinesPerCol.map((l) => l.length));
    const headerRowH = maxHeaderLines * m.tableLH + cellPadY * 2;

    const rowLayouts = table.rows.map((row) => {
      const colLines = table.headers.map((_, i) => {
        const val = row.cols[i] !== undefined ? String(row.cols[i]) : '';
        ctx.font = `${i === 0 ? '700' : '500'} ${m.tableFont}px ${FONT_SANS}`;
        return wrapTextLines(ctx, val, Math.max(40, colWidths[i] - cellPadX * 2));
      });
      const maxLines = Math.max(...colLines.map((l) => l.length));
      const rowH = maxLines * m.tableLH + cellPadY * 2;
      return { row, colLines, rowH };
    });

    const totalRowsH = rowLayouts.reduce((acc, r) => acc + r.rowH, 0);

    let noteLines: string[] = [];
    let noteH = 0;
    const extraNote = table.note || chapter.mindsetTip;
    if (extraNote) {
      ctx.font = `600 ${m.smallFont}px ${FONT_SANS}`;
      noteLines = wrapTextLines(ctx, `Trik: ${extraNote}`, width - cellPadX * 2);
      noteH = noteLines.length * m.smallLH + cellPadY * 1.4;
    }

    const totalH = chapBarH + headerRowH + totalRowsH + noteH;

    if (draw) {
      // Dark Chapter Title Strip
      ctx.fillStyle = '#181a1f';
      ctx.fillRect(x, y, width, chapBarH);
      ctx.fillStyle = accentColor;
      ctx.fillRect(x, y, 8, chapBarH);
      ctx.fillStyle = '#ffd84d';
      ctx.font = `800 ${m.titleFont}px ${FONT_SANS}`;
      headLines.forEach((line, lIdx) => {
        ctx.fillText(line, x + cellPadX + 6, y + cellPadY + m.titleFont - 2 + lIdx * m.titleLH);
      });

      // Colored Table Column Header
      let ry = y + chapBarH;
      ctx.fillStyle = accentColor;
      ctx.fillRect(x, ry, width, headerRowH);
      let cx = x;
      ctx.font = `800 ${m.tableFont}px ${FONT_SANS}`;
      table.headers.forEach((_, cIdx) => {
        ctx.strokeStyle = '#181a1f';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(cx, ry, colWidths[cIdx], headerRowH);
        ctx.fillStyle = '#ffffff';
        headerLinesPerCol[cIdx].forEach((line, lIdx) => {
          ctx.fillText(line, cx + cellPadX, ry + cellPadY + m.tableFont - 2 + lIdx * m.tableLH);
        });
        cx += colWidths[cIdx];
      });
      ry += headerRowH;

      // Table Rows (Spasi 1, 11pt crisp)
      rowLayouts.forEach((rl, rIdx) => {
        ctx.fillStyle = rl.row.highlight
          ? '#fffbeb'
          : rIdx % 2 === 0
            ? '#ffffff'
            : '#f8f5ec';
        ctx.fillRect(x, ry, width, rl.rowH);

        let rcx = x;
        rl.colLines.forEach((lines, cIdx) => {
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1;
          ctx.strokeRect(rcx, ry, colWidths[cIdx], rl.rowH);
          ctx.fillStyle = cIdx === 0 ? '#181a1f' : '#22252c';
          ctx.font = `${cIdx === 0 ? '700' : '500'} ${m.tableFont}px ${FONT_SANS}`;
          lines.forEach((line, lIdx) => {
            ctx.fillText(line, rcx + cellPadX, ry + cellPadY + m.tableFont - 2 + lIdx * m.tableLH);
          });
          rcx += colWidths[cIdx];
        });
        ry += rl.rowH;
      });

      if (extraNote && noteLines.length > 0) {
        ctx.fillStyle = '#eef7eb';
        ctx.fillRect(x, ry, width, noteH);
        ctx.fillStyle = '#1e4d12';
        ctx.font = `600 ${m.smallFont}px ${FONT_SANS}`;
        noteLines.forEach((line, lIdx) => {
          ctx.fillText(line, x + cellPadX, ry + cellPadY * 0.7 + m.smallFont - 2 + lIdx * m.smallLH);
        });
      }

      ctx.strokeStyle = '#2b2e36';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, width, totalH);
    }

    return totalH;
  }

  if (block.kind === 'rulesAndTips') {
    const { subject } = block;
    const colGap = 10;
    const colW = (width - colGap) / 2;
    const boxInnerW = colW - m.pad * 2;

    const ruleItems = (subject.studyGuide.rulesOrFormulas || []).map((r) => {
      ctx.font = `600 ${m.smallFont}px ${FONT_SANS}`;
      const lines = wrapTextLines(ctx, `${r.label}: ${r.content}`, boxInnerW);
      return { lines, h: lines.length * m.smallLH + 3 };
    });

    const tipItems = (subject.studyGuide.mindsetTips || []).map((t) => {
      ctx.font = `500 ${m.smallFont}px ${FONT_SANS}`;
      const lines = wrapTextLines(ctx, `• ${t}`, boxInnerW);
      return { lines, h: lines.length * m.smallLH + 3 };
    });

    const headerH = m.smallLH + 6;
    const leftH = m.pad * 1.4 + headerH + ruleItems.reduce((s, i) => s + i.h, 0);
    const rightH = m.pad * 1.4 + headerH + tipItems.reduce((s, i) => s + i.h, 0);
    const totalH = Math.max(leftH, rightH);

    if (draw) {
      ctx.fillStyle = '#fffbeb';
      ctx.fillRect(x, y, colW, totalH);
      ctx.strokeStyle = '#9e7408';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, colW, totalH);
      ctx.fillStyle = '#92400e';
      ctx.font = `800 ${m.smallFont}px ${FONT_SANS}`;
      ctx.fillText('RUMUS & KAIDAH HAFALAN', x + m.pad, y + m.pad * 0.7 + m.smallFont - 2);

      let ly = y + m.pad * 0.7 + headerH;
      ctx.fillStyle = '#181a1f';
      ctx.font = `600 ${m.smallFont}px ${FONT_SANS}`;
      for (const item of ruleItems) {
        item.lines.forEach((line) => {
          ctx.fillText(line, x + m.pad, ly + m.smallFont - 2);
          ly += m.smallLH;
        });
        ly += 3;
      }

      const rx = x + colW + colGap;
      ctx.fillStyle = '#eef7eb';
      ctx.fillRect(rx, y, colW, totalH);
      ctx.strokeStyle = '#3b8526';
      ctx.lineWidth = 2;
      ctx.strokeRect(rx, y, colW, totalH);
      ctx.fillStyle = '#1e4d12';
      ctx.font = `800 ${m.smallFont}px ${FONT_SANS}`;
      ctx.fillText('TRIK JITU 30 SOAL SAS', rx + m.pad, y + m.pad * 0.7 + m.smallFont - 2);

      let ry = y + m.pad * 0.7 + headerH;
      ctx.fillStyle = '#181a1f';
      ctx.font = `500 ${m.smallFont}px ${FONT_SANS}`;
      for (const item of tipItems) {
        item.lines.forEach((line) => {
          ctx.fillText(line, rx + m.pad, ry + m.smallFont - 2);
          ry += m.smallLH;
        });
        ry += 3;
      }
    }

    return totalH;
  }

  // block.kind === 'sources'
  const { subject } = block;
  const headerH = m.smallLH + 5;
  const srcItems = (subject.studyGuide.officialSources || []).map((src, idx) => {
    ctx.font = `600 ${m.tableFont * 0.92}px ${FONT_SANS}`;
    const txt = `${idx + 1}. ${src.title} — ${src.publisher} (${src.url})`;
    const lines = wrapTextLines(ctx, txt, innerW);
    return { lines, h: lines.length * (m.tableLH * 0.94) + 2 };
  });
  const totalH = m.pad * 1.4 + headerH + srcItems.reduce((s, i) => s + i.h, 0);

  if (draw) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x, y, width, totalH);
    ctx.strokeStyle = '#2b2e36';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, width, totalH);

    ctx.fillStyle = '#181a1f';
    ctx.font = `800 ${m.smallFont}px ${FONT_SANS}`;
    ctx.fillText(
      'SUMBER RESMI (BUKU KEMENDIKBUD, MODUL PENDAMPING & ARTIKEL)',
      x + m.pad,
      y + m.pad * 0.7 + m.smallFont - 2
    );

    let sy = y + m.pad * 0.7 + headerH;
    ctx.fillStyle = '#334155';
    ctx.font = `600 ${m.tableFont * 0.92}px ${FONT_SANS}`;
    for (const item of srcItems) {
      item.lines.forEach((line) => {
        ctx.fillText(line, x + m.pad, sy + m.tableFont * 0.92 - 2);
        sy += m.tableLH * 0.94;
      });
      sy += 2;
    }
  }

  return totalH;
}

function createPageCanvas(): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context tidak tersedia.');
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);
  return [canvas, ctx];
}

function drawPageChrome(
  ctx: CanvasRenderingContext2D,
  subject: SubjectConfig,
  subjectIndex: number,
  totalSubjects: number,
  localPage: 1 | 2,
  globalPage: number,
  totalGlobalPages: number,
  logo: HTMLImageElement | null
) {
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 18, PAGE_W - 40, PAGE_H - 36);

  if (localPage === 1) {
    ctx.fillStyle = '#181a1f';
    ctx.fillRect(PAD_X, 24, CONTENT_W, 78);
    ctx.fillStyle = subject.blockColor;
    ctx.fillRect(PAD_X, 24, CONTENT_W, 7);

    if (logo) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(PAD_X + 12, 36, 56, 56);
      ctx.strokeStyle = '#ffd84d';
      ctx.lineWidth = 2;
      ctx.strokeRect(PAD_X + 12, 36, 56, 56);
      ctx.drawImage(logo, PAD_X + 15, 39, 50, 50);
    }

    const textX = logo ? PAD_X + 82 : PAD_X + 16;
    ctx.fillStyle = '#ffd84d';
    ctx.font = `800 13px ${FONT_MONO}`;
    ctx.fillText(
      'MAUPINTAR BIMBINGAN BELAJAR · TABEL HAFALAN SAS KELAS 4 (11pt · SPASI 1)',
      textX,
      51
    );

    ctx.fillStyle = '#ffffff';
    ctx.font = `800 28px ${FONT_SANS}`;
    ctx.fillText(`${subjectIndex + 1}. ${subject.name.toUpperCase()}`, textX, 87);

    const badgeW = 158;
    ctx.fillStyle = '#252932';
    ctx.fillRect(PAD_X + CONTENT_W - badgeW - 12, 36, badgeW, 54);
    ctx.strokeStyle = '#ffd84d';
    ctx.lineWidth = 2;
    ctx.strokeRect(PAD_X + CONTENT_W - badgeW - 12, 36, badgeW, 54);
    ctx.fillStyle = '#ffd84d';
    ctx.font = `800 13px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.fillText('HALAMAN 1 / 2', PAD_X + CONTENT_W - badgeW / 2 - 12, 59);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `700 12px ${FONT_MONO}`;
    ctx.fillText(
      `MAPEL ${subjectIndex + 1} DARI ${totalSubjects}`,
      PAD_X + CONTENT_W - badgeW / 2 - 12,
      80
    );
    ctx.textAlign = 'left';
  } else {
    ctx.fillStyle = '#181a1f';
    ctx.fillRect(PAD_X, 24, CONTENT_W, 50);
    ctx.fillStyle = subject.blockColor;
    ctx.fillRect(PAD_X, 24, 10, 50);

    ctx.fillStyle = '#ffd84d';
    ctx.font = `800 12px ${FONT_MONO}`;
    ctx.fillText('MAUPINTAR · LANJUTAN TABEL HAFALAN SAS KELAS 4', PAD_X + 20, 44);

    ctx.fillStyle = '#ffffff';
    ctx.font = `800 21px ${FONT_SANS}`;
    ctx.fillText(`${subjectIndex + 1}. ${subject.name} (Lanjutan)`, PAD_X + 20, 66);

    ctx.fillStyle = '#ffd84d';
    ctx.font = `800 13px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.fillText('HALAMAN 2 / 2', PAD_X + CONTENT_W - 16, 56);
    ctx.textAlign = 'left';
  }

  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(PAD_X, 1712);
  ctx.lineTo(PAD_X + CONTENT_W, 1712);
  ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.font = `600 13px ${FONT_SANS}`;
  ctx.fillText(
    'SAS Pintar · MauPintar | Materi Tabel 11pt Spasi 1 Terintegrasi 30 Soal & Buku Kemendikbud',
    PAD_X,
    1731
  );
  ctx.textAlign = 'right';
  ctx.font = `700 13px ${FONT_MONO}`;
  ctx.fillText(`Hal. ${globalPage} / ${totalGlobalPages}`, PAD_X + CONTENT_W, 1731);
  ctx.textAlign = 'left';
}

function layoutSubjectIntoTwoPages(
  measureCtx: CanvasRenderingContext2D,
  blocks: PrintBlock[]
): { page1Blocks: PrintBlock[]; page2Blocks: PrintBlock[]; metrics: LayoutMetrics } {
  const scales = [1.0, 0.96, 0.92, 0.88, 0.84, 0.8, 0.76, 0.72];

  for (const scale of scales) {
    const m = getMetrics(scale);
    const heights = blocks.map((b) =>
      measureOrDrawBlock(measureCtx, b, PAD_X, 0, CONTENT_W, m, false)
    );

    const page1Limit = BODY_BOTTOM - PAGE1_TOP;
    const page2Limit = BODY_BOTTOM - PAGE2_TOP;

    const p1: PrintBlock[] = [];
    const p2: PrintBlock[] = [];
    let y1 = 0;
    let y2 = 0;
    let onPage2 = false;
    let fits = true;

    for (let i = 0; i < blocks.length; i++) {
      const bh = heights[i];
      if (!onPage2 && y1 + bh <= page1Limit) {
        p1.push(blocks[i]);
        y1 += bh + m.gap;
      } else {
        onPage2 = true;
        if (y2 + bh <= page2Limit) {
          p2.push(blocks[i]);
          y2 += bh + m.gap;
        } else {
          fits = false;
          break;
        }
      }
    }

    if (fits) {
      if (p2.length === 0 && p1.length >= 3) {
        const moveCount = p1.length >= 4 ? 2 : 1;
        return {
          page1Blocks: p1.slice(0, p1.length - moveCount),
          page2Blocks: p1.slice(p1.length - moveCount),
          metrics: m,
        };
      }
      if (p2.length === 1 && p1.length >= 4) {
        const lastP1Idx = p1.length - 1;
        if (y2 + heights[lastP1Idx] <= page2Limit) {
          return {
            page1Blocks: p1.slice(0, lastP1Idx),
            page2Blocks: [p1[lastP1Idx], ...p2],
            metrics: m,
          };
        }
      }
      if (p2.length > 0) {
        return { page1Blocks: p1, page2Blocks: p2, metrics: m };
      }
    }
  }

  const m = getMetrics(0.75);
  const mid = Math.ceil(blocks.length * 0.55);
  return {
    page1Blocks: blocks.slice(0, mid),
    page2Blocks: blocks.slice(mid),
    metrics: m,
  };
}

async function renderSubjectsToPdf(
  subjects: SubjectConfig[],
  filename: string,
  docTitle: string,
  onProgress?: (status: PrintPdfProgress) => void
): Promise<PrintPdfResult> {
  const logo = await preloadMauPintarLogo();
  const [, measureCtx] = createPageCanvas();
  const totalGlobalPages = subjects.length * 2;

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  pdf.setProperties({
    title: docTitle,
    subject: 'Materi Inti SAS Ganjil Kelas 4 SD Kurikulum Merdeka',
    author: 'MauPintar Bimbingan Belajar',
    creator: 'SAS Pintar - MauPintar Bimbingan Belajar',
  });

  let isFirstPdfPage = true;

  for (let sIdx = 0; sIdx < subjects.length; sIdx++) {
    const subject = subjects[sIdx];
    onProgress?.({
      current: sIdx + 1,
      total: subjects.length,
      subjectName: subject.name,
    });

    await new Promise((resolve) => window.setTimeout(resolve, 12));

    const blocks = buildSubjectBlocks(subject);
    const { page1Blocks, page2Blocks, metrics } = layoutSubjectIntoTwoPages(
      measureCtx,
      blocks
    );

    const pageConfigs: { blocks: PrintBlock[]; top: number; localPage: 1 | 2 }[] = [
      { blocks: page1Blocks, top: PAGE1_TOP, localPage: 1 },
      { blocks: page2Blocks, top: PAGE2_TOP, localPage: 2 },
    ];

    for (const cfg of pageConfigs) {
      const [canvas, ctx] = createPageCanvas();
      const globalPage = sIdx * 2 + cfg.localPage;

      drawPageChrome(
        ctx,
        subject,
        sIdx,
        subjects.length,
        cfg.localPage,
        globalPage,
        totalGlobalPages,
        logo
      );

      let curY = cfg.top;
      for (const blk of cfg.blocks) {
        const usedH = measureOrDrawBlock(
          ctx,
          blk,
          PAD_X,
          curY,
          CONTENT_W,
          metrics,
          true
        );
        curY += usedH + metrics.gap;
      }

      const imgData = canvas.toDataURL('image/jpeg', 0.92);
      if (!isFirstPdfPage) {
        pdf.addPage('a4', 'portrait');
      }
      isFirstPdfPage = false;
      pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
    }
  }

  const blob = pdf.output('blob');
  const downloaded = triggerBlobDownload(blob, filename);

  return {
    ok: downloaded,
    filename,
    totalPages: totalGlobalPages,
    subjectCount: subjects.length,
    blob,
  };
}

export async function downloadAllSubjectsStudyPdf(
  onProgress?: (status: PrintPdfProgress) => void
): Promise<PrintPdfResult> {
  return renderSubjectsToPdf(
    SUBJECTS,
    `PrintOut_Materi_Lengkap_${SUBJECTS.length}_Mapel_SAS_Kelas4_MauPintar.pdf`,
    'Print Out Materi Lengkap SAS Ganjil Kelas 4 SD - MauPintar',
    onProgress
  );
}

export async function downloadSingleSubjectStudyPdf(
  subject: SubjectConfig,
  onProgress?: (status: PrintPdfProgress) => void
): Promise<PrintPdfResult> {
  const safeId = subject.id.toUpperCase();
  return renderSubjectsToPdf(
    [subject],
    `PrintOut_Materi_${safeId}_Kelas4_MauPintar.pdf`,
    `Print Out Materi ${subject.name} Kelas 4 SD - MauPintar`,
    onProgress
  );
}
