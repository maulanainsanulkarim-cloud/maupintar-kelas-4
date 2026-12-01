import { jsPDF } from 'jspdf';
import { SUBJECTS } from '../data/subjectsData';
import { IllustratedTable, StudyChapter, SubjectConfig } from '../types/exam';
import { preloadMauPintarLogo, triggerBlobDownload } from './pngCardGenerator';

const PAGE_W = 1240; // A4 @ 150 DPI width
const PAGE_H = 1754; // A4 @ 150 DPI height (210:297 ratio)
const PAD_X = 52;
const CONTENT_W = PAGE_W - PAD_X * 2;
const PAGE1_TOP = 142;
const PAGE2_TOP = 108;
const BODY_BOTTOM = 1690;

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
  | { kind: 'summary'; text: string }
  | { kind: 'chapter'; chapter: StudyChapter; accentColor: string }
  | { kind: 'table'; table: IllustratedTable; chapterNumber: number; accentColor: string }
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
  const blocks: PrintBlock[] = [
    { kind: 'summary', text: subject.studyGuide.summary },
  ];

  for (const chap of subject.studyGuide.chapters || []) {
    blocks.push({
      kind: 'chapter',
      chapter: chap,
      accentColor: subject.blockColor,
    });
    if (chap.illustratedTable) {
      blocks.push({
        kind: 'table',
        table: chap.illustratedTable,
        chapterNumber: chap.chapterNumber,
        accentColor: subject.blockColor,
      });
    }
  }

  blocks.push({ kind: 'rulesAndTips', subject });
  blocks.push({ kind: 'sources', subject });
  return blocks;
}

interface LayoutMetrics {
  bodyFont: number;
  bodyLH: number;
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
  return {
    bodyFont: Math.round(16 * scale * 10) / 10,
    bodyLH: Math.round(22 * scale * 10) / 10,
    smallFont: Math.round(14 * scale * 10) / 10,
    smallLH: Math.round(19.5 * scale * 10) / 10,
    titleFont: Math.round(20 * scale * 10) / 10,
    titleLH: Math.round(26 * scale * 10) / 10,
    tableFont: Math.round(13.5 * scale * 10) / 10,
    tableLH: Math.round(18 * scale * 10) / 10,
    pad: Math.round(14 * scale),
    gap: Math.round(12 * scale),
  };
}

function getTableColWidths(headers: string[], totalW: number): number[] {
  const count = headers.length;
  if (count <= 1) return [totalW];
  if (count === 2) return [totalW * 0.34, totalW * 0.66];
  if (count === 3) return [totalW * 0.24, totalW * 0.38, totalW * 0.38];
  if (count === 4) return [totalW * 0.22, totalW * 0.27, totalW * 0.28, totalW * 0.23];
  if (count === 5) return [totalW * 0.19, totalW * 0.2, totalW * 0.21, totalW * 0.2, totalW * 0.2];
  if (count === 6) return [totalW * 0.14, totalW * 0.15, totalW * 0.15, totalW * 0.15, totalW * 0.15, totalW * 0.26];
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

  if (block.kind === 'summary') {
    ctx.font = `600 ${m.smallFont}px ${FONT_SANS}`;
    const lines = wrapTextLines(ctx, block.text, innerW);
    const headerH = m.smallLH + 4;
    const h = m.pad * 2 + headerH + lines.length * m.smallLH;

    if (draw) {
      ctx.fillStyle = '#f4f1ea';
      ctx.fillRect(x, y, width, h);
      ctx.strokeStyle = '#2b2e36';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, width, h);

      ctx.fillStyle = '#1e4d12';
      ctx.font = `800 ${m.smallFont}px ${FONT_SANS}`;
      ctx.fillText('RINGKASAN CAKUPAN MATERI & TARGET SAS', x + m.pad, y + m.pad + m.smallFont);

      ctx.fillStyle = '#1c1e24';
      ctx.font = `500 ${m.smallFont}px ${FONT_SANS}`;
      lines.forEach((line, idx) => {
        ctx.fillText(line, x + m.pad, y + m.pad + headerH + m.smallFont + idx * m.smallLH);
      });
    }
    return h;
  }

  if (block.kind === 'chapter') {
    const { chapter, accentColor } = block;
    let curH = m.pad;

    const badgeH = m.smallLH + 8;
    curH += badgeH + 6;

    ctx.font = `800 ${m.titleFont}px ${FONT_SANS}`;
    const titleLines = wrapTextLines(ctx, chapter.title, innerW);
    curH += titleLines.length * m.titleLH;

    ctx.font = `600 ${m.smallFont}px ${FONT_SANS}`;
    const subLines = wrapTextLines(ctx, chapter.subtitle, innerW);
    curH += subLines.length * m.smallLH + 8;

    // Summary strip
    ctx.font = `500 ${m.smallFont}px ${FONT_SANS}`;
    const sumLines = wrapTextLines(ctx, `Ringkasan: ${chapter.summary}`, innerW - m.pad * 1.4);
    const sumBoxH = sumLines.length * m.smallLH + m.pad * 1.1;
    curH += sumBoxH + 8;

    // Key points
    const bulletTextW = innerW - 20;
    ctx.font = `500 ${m.smallFont}px ${FONT_SANS}`;
    const bulletBlocks = chapter.keyPoints.map((pt) => wrapTextLines(ctx, pt, bulletTextW));
    for (const bLines of bulletBlocks) {
      curH += bLines.length * m.smallLH + 3;
    }

    // Optional chapter formulas
    let formulaItems: { label: string; lines: string[]; boxH: number }[] = [];
    if (chapter.rulesOrFormulas && chapter.rulesOrFormulas.length > 0) {
      curH += 6;
      formulaItems = chapter.rulesOrFormulas.map((r) => {
        ctx.font = `600 ${m.smallFont}px ${FONT_SANS}`;
        const lines = wrapTextLines(ctx, `${r.label}: ${r.content}`, innerW - m.pad * 1.4);
        const boxH = lines.length * m.smallLH + m.pad * 0.9;
        curH += boxH + 4;
        return { label: r.label, lines, boxH };
      });
    }

    // Optional mindsetTip
    let tipLines: string[] = [];
    let tipBoxH = 0;
    if (chapter.mindsetTip) {
      curH += 6;
      ctx.font = `600 ${m.smallFont}px ${FONT_SANS}`;
      tipLines = wrapTextLines(ctx, `Trik SAS: ${chapter.mindsetTip}`, innerW - m.pad * 1.4);
      tipBoxH = tipLines.length * m.smallLH + m.pad * 0.9;
      curH += tipBoxH;
    }

    curH += m.pad;

    if (draw) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, y, width, curH);
      ctx.strokeStyle = '#2b2e36';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x, y, width, curH);

      // Top colored accent strip
      ctx.fillStyle = accentColor;
      ctx.fillRect(x, y, width, 6);

      let cy = y + m.pad + 4;

      // Chapter label + questionRange
      ctx.fillStyle = '#181a1f';
      const badgeTxt = `BAB ${chapter.chapterNumber}`;
      ctx.font = `800 ${m.smallFont * 0.9}px ${FONT_MONO}`;
      const bW = ctx.measureText(badgeTxt).width + 18;
      ctx.fillRect(x + m.pad, cy, bW, badgeH - 4);
      ctx.fillStyle = '#ffd84d';
      ctx.fillText(badgeTxt, x + m.pad + 9, cy + m.smallFont * 0.9 + 3);

      const qTxt = chapter.questionRange;
      const qW = ctx.measureText(qTxt).width + 18;
      ctx.fillStyle = '#eef7eb';
      ctx.fillRect(x + m.pad + bW + 8, cy, qW, badgeH - 4);
      ctx.strokeStyle = '#3b8526';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + m.pad + bW + 8, cy, qW, badgeH - 4);
      ctx.fillStyle = '#1e4d12';
      ctx.fillText(qTxt, x + m.pad + bW + 17, cy + m.smallFont * 0.9 + 3);

      cy += badgeH + 4;

      ctx.fillStyle = '#181a1f';
      ctx.font = `800 ${m.titleFont}px ${FONT_SANS}`;
      titleLines.forEach((line) => {
        ctx.fillText(line, x + m.pad, cy + m.titleFont);
        cy += m.titleLH;
      });

      ctx.fillStyle = '#525763';
      ctx.font = `600 ${m.smallFont}px ${FONT_SANS}`;
      subLines.forEach((line) => {
        ctx.fillText(line, x + m.pad, cy + m.smallFont);
        cy += m.smallLH;
      });
      cy += 8;

      // Summary inner box
      ctx.fillStyle = '#f9f7f2';
      ctx.fillRect(x + m.pad, cy, innerW, sumBoxH);
      ctx.strokeStyle = '#dcd5c5';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + m.pad, cy, innerW, sumBoxH);
      ctx.fillStyle = '#1c1e24';
      ctx.font = `500 ${m.smallFont}px ${FONT_SANS}`;
      sumLines.forEach((line, idx) => {
        ctx.fillText(
          line,
          x + m.pad + m.pad * 0.7,
          cy + m.pad * 0.5 + m.smallFont + idx * m.smallLH
        );
      });
      cy += sumBoxH + 8;

      // Key points
      ctx.font = `500 ${m.smallFont}px ${FONT_SANS}`;
      bulletBlocks.forEach((bLines) => {
        ctx.fillStyle = '#3b8526';
        ctx.fillRect(x + m.pad + 2, cy + m.smallFont * 0.45, 7, 7);
        ctx.fillStyle = '#181a1f';
        bLines.forEach((line, lIdx) => {
          ctx.fillText(line, x + m.pad + 18, cy + m.smallFont + lIdx * m.smallLH);
        });
        cy += bLines.length * m.smallLH + 3;
      });

      // Formulas
      if (formulaItems.length > 0) {
        cy += 6;
        for (const item of formulaItems) {
          ctx.fillStyle = '#fffbeb';
          ctx.fillRect(x + m.pad, cy, innerW, item.boxH);
          ctx.strokeStyle = '#b45309';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(x + m.pad, cy, innerW, item.boxH);
          ctx.fillStyle = '#78350f';
          ctx.font = `700 ${m.smallFont}px ${FONT_SANS}`;
          item.lines.forEach((line, lIdx) => {
            ctx.fillText(
              line,
              x + m.pad + m.pad * 0.7,
              cy + m.pad * 0.45 + m.smallFont + lIdx * m.smallLH
            );
          });
          cy += item.boxH + 4;
        }
      }

      // Tip
      if (chapter.mindsetTip) {
        cy += 6;
        ctx.fillStyle = '#eef7eb';
        ctx.fillRect(x + m.pad, cy, innerW, tipBoxH);
        ctx.strokeStyle = '#3b8526';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + m.pad, cy, innerW, tipBoxH);
        ctx.fillStyle = '#1e4d12';
        ctx.font = `700 ${m.smallFont}px ${FONT_SANS}`;
        tipLines.forEach((line, lIdx) => {
          ctx.fillText(
            line,
            x + m.pad + m.pad * 0.7,
            cy + m.pad * 0.45 + m.smallFont + lIdx * m.smallLH
          );
        });
      }
    }

    return curH;
  }

  if (block.kind === 'table') {
    const { table, accentColor } = block;
    const colWidths = getTableColWidths(table.headers, width);
    const cellPadX = 9;
    const cellPadY = Math.max(5, Math.round(m.pad * 0.45));

    const captionH = m.smallLH + 10;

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
    if (table.note) {
      ctx.font = `500 ${m.tableFont}px ${FONT_SANS}`;
      noteLines = wrapTextLines(ctx, `Catatan: ${table.note}`, width - cellPadX * 2);
      noteH = noteLines.length * m.tableLH + cellPadY * 1.6;
    }

    const totalH = captionH + headerRowH + totalRowsH + noteH;

    if (draw) {
      // Caption bar
      ctx.fillStyle = '#181a1f';
      ctx.fillRect(x, y, width, captionH);
      ctx.fillStyle = '#ffd84d';
      ctx.font = `800 ${m.smallFont}px ${FONT_SANS}`;
      ctx.fillText(table.caption, x + cellPadX, y + captionH - 8);

      // Header row
      let ry = y + captionH;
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
          ctx.fillText(line, cx + cellPadX, ry + cellPadY + m.tableFont + lIdx * m.tableLH);
        });
        cx += colWidths[cIdx];
      });
      ry += headerRowH;

      // Data rows
      rowLayouts.forEach((rl, rIdx) => {
        ctx.fillStyle = rl.row.highlight
          ? '#fffbeb'
          : rIdx % 2 === 0
            ? '#ffffff'
            : '#f9f7f2';
        ctx.fillRect(x, ry, width, rl.rowH);

        let rcx = x;
        rl.colLines.forEach((lines, cIdx) => {
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1;
          ctx.strokeRect(rcx, ry, colWidths[cIdx], rl.rowH);
          ctx.fillStyle = cIdx === 0 ? '#181a1f' : '#2b2e36';
          ctx.font = `${cIdx === 0 ? '700' : '500'} ${m.tableFont}px ${FONT_SANS}`;
          lines.forEach((line, lIdx) => {
            ctx.fillText(line, rcx + cellPadX, ry + cellPadY + m.tableFont + lIdx * m.tableLH);
          });
          rcx += colWidths[cIdx];
        });
        ry += rl.rowH;
      });

      if (table.note && noteLines.length > 0) {
        ctx.fillStyle = '#eef7eb';
        ctx.fillRect(x, ry, width, noteH);
        ctx.fillStyle = '#1e4d12';
        ctx.font = `600 ${m.tableFont}px ${FONT_SANS}`;
        noteLines.forEach((line, lIdx) => {
          ctx.fillText(line, x + cellPadX, ry + cellPadY * 0.8 + m.tableFont + lIdx * m.tableLH);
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
    const colGap = 14;
    const colW = (width - colGap) / 2;
    const boxInnerW = colW - m.pad * 1.6;

    const ruleItems = (subject.studyGuide.rulesOrFormulas || []).map((r) => {
      ctx.font = `600 ${m.smallFont}px ${FONT_SANS}`;
      const lines = wrapTextLines(ctx, `${r.label}: ${r.content}`, boxInnerW);
      return { lines, h: lines.length * m.smallLH + 4 };
    });

    const tipItems = (subject.studyGuide.mindsetTips || []).map((t) => {
      ctx.font = `500 ${m.smallFont}px ${FONT_SANS}`;
      const lines = wrapTextLines(ctx, `• ${t}`, boxInnerW);
      return { lines, h: lines.length * m.smallLH + 4 };
    });

    const headerH = m.smallLH + 10;
    const leftH = m.pad * 1.5 + headerH + ruleItems.reduce((s, i) => s + i.h, 0);
    const rightH = m.pad * 1.5 + headerH + tipItems.reduce((s, i) => s + i.h, 0);
    const totalH = Math.max(leftH, rightH);

    if (draw) {
      // Left box: Rumus & Aturan
      ctx.fillStyle = '#fffbeb';
      ctx.fillRect(x, y, colW, totalH);
      ctx.strokeStyle = '#9e7408';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, colW, totalH);
      ctx.fillStyle = '#92400e';
      ctx.font = `800 ${m.smallFont}px ${FONT_SANS}`;
      ctx.fillText('KAIDAH & RUMUS INTI SAS', x + m.pad * 0.8, y + m.pad * 0.8 + m.smallFont);

      let ly = y + m.pad * 0.8 + headerH;
      ctx.fillStyle = '#181a1f';
      ctx.font = `600 ${m.smallFont}px ${FONT_SANS}`;
      for (const item of ruleItems) {
        item.lines.forEach((line) => {
          ctx.fillText(line, x + m.pad * 0.8, ly + m.smallFont);
          ly += m.smallLH;
        });
        ly += 4;
      }

      // Right box: Trik Menjawab 30 Soal
      const rx = x + colW + colGap;
      ctx.fillStyle = '#eef7eb';
      ctx.fillRect(rx, y, colW, totalH);
      ctx.strokeStyle = '#3b8526';
      ctx.lineWidth = 2;
      ctx.strokeRect(rx, y, colW, totalH);
      ctx.fillStyle = '#1e4d12';
      ctx.font = `800 ${m.smallFont}px ${FONT_SANS}`;
      ctx.fillText('TRIK JITU MENJAWAB 30 SOAL SAS', rx + m.pad * 0.8, y + m.pad * 0.8 + m.smallFont);

      let ry = y + m.pad * 0.8 + headerH;
      ctx.fillStyle = '#181a1f';
      ctx.font = `500 ${m.smallFont}px ${FONT_SANS}`;
      for (const item of tipItems) {
        item.lines.forEach((line) => {
          ctx.fillText(line, rx + m.pad * 0.8, ry + m.smallFont);
          ry += m.smallLH;
        });
        ry += 4;
      }
    }

    return totalH;
  }

  // block.kind === 'sources'
  const { subject } = block;
  const headerH = m.smallLH + 8;
  const srcItems = (subject.studyGuide.officialSources || []).map((src, idx) => {
    ctx.font = `600 ${m.tableFont}px ${FONT_SANS}`;
    const txt = `${idx + 1}. ${src.title} — ${src.publisher} (${src.url})`;
    const lines = wrapTextLines(ctx, txt, innerW);
    return { lines, h: lines.length * m.tableLH + 3 };
  });
  const totalH = m.pad * 1.4 + headerH + srcItems.reduce((s, i) => s + i.h, 0);

  if (draw) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x, y, width, totalH);
    ctx.strokeStyle = '#2b2e36';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, width, totalH);

    ctx.fillStyle = '#181a1f';
    ctx.font = `800 ${m.smallFont}px ${FONT_SANS}`;
    ctx.fillText(
      'SUMBER RESMI (BUKU KEMENDIKBUDRISTEK, MODUL PENDAMPING & ARTIKEL)',
      x + m.pad,
      y + m.pad * 0.7 + m.smallFont
    );

    let sy = y + m.pad * 0.7 + headerH;
    ctx.fillStyle = '#334155';
    ctx.font = `600 ${m.tableFont}px ${FONT_SANS}`;
    for (const item of srcItems) {
      item.lines.forEach((line) => {
        ctx.fillText(line, x + m.pad, sy + m.tableFont);
        sy += m.tableLH;
      });
      sy += 3;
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
  // Subtle clean paper frame
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 20, PAGE_W - 48, PAGE_H - 40);

  if (localPage === 1) {
    // Full subject banner
    ctx.fillStyle = '#181a1f';
    ctx.fillRect(PAD_X, 28, CONTENT_W, 96);
    ctx.fillStyle = subject.blockColor;
    ctx.fillRect(PAD_X, 28, CONTENT_W, 8);

    if (logo) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(PAD_X + 16, 44, 68, 68);
      ctx.strokeStyle = '#ffd84d';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(PAD_X + 16, 44, 68, 68);
      ctx.drawImage(logo, PAD_X + 19, 47, 62, 62);
    }

    const textX = logo ? PAD_X + 100 : PAD_X + 20;
    ctx.fillStyle = '#ffd84d';
    ctx.font = `800 14px ${FONT_MONO}`;
    ctx.fillText(
      `MODUL PRINT OUT SAS GANJIL · KELAS 4 SD (KURIKULUM MERDEKA)`,
      textX,
      62
    );

    ctx.fillStyle = '#ffffff';
    ctx.font = `800 30px ${FONT_SANS}`;
    ctx.fillText(`${subjectIndex + 1}. ${subject.name.toUpperCase()}`, textX, 102);

    // Page indicator badge on right
    const badgeW = 166;
    ctx.fillStyle = '#252932';
    ctx.fillRect(PAD_X + CONTENT_W - badgeW - 14, 48, badgeW, 56);
    ctx.strokeStyle = '#ffd84d';
    ctx.lineWidth = 2;
    ctx.strokeRect(PAD_X + CONTENT_W - badgeW - 14, 48, badgeW, 56);
    ctx.fillStyle = '#ffd84d';
    ctx.font = `800 13px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.fillText('HALAMAN 1 / 2', PAD_X + CONTENT_W - badgeW / 2 - 14, 72);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `700 12px ${FONT_MONO}`;
    ctx.fillText(
      `MAPEL ${subjectIndex + 1} DARI ${totalSubjects}`,
      PAD_X + CONTENT_W - badgeW / 2 - 14,
      93
    );
    ctx.textAlign = 'left';
  } else {
    // Compact Page 2 Header
    ctx.fillStyle = '#181a1f';
    ctx.fillRect(PAD_X, 28, CONTENT_W, 64);
    ctx.fillStyle = subject.blockColor;
    ctx.fillRect(PAD_X, 28, 12, 64);

    ctx.fillStyle = '#ffd84d';
    ctx.font = `800 13px ${FONT_MONO}`;
    ctx.fillText('MAUPINTAR BIMBINGAN BELAJAR · LANJUTAN MATERI INTI', PAD_X + 26, 52);

    ctx.fillStyle = '#ffffff';
    ctx.font = `800 22px ${FONT_SANS}`;
    ctx.fillText(`${subjectIndex + 1}. ${subject.name} (Kelas 4 SD)`, PAD_X + 26, 80);

    ctx.fillStyle = '#ffd84d';
    ctx.font = `800 14px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.fillText('HALAMAN 2 / 2', PAD_X + CONTENT_W - 20, 66);
    ctx.textAlign = 'left';
  }

  // Footer
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(PAD_X, 1702);
  ctx.lineTo(PAD_X + CONTENT_W, 1702);
  ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.font = `600 13px ${FONT_SANS}`;
  ctx.fillText(
    'SAS Pintar · MauPintar Bimbingan Belajar | Terintegrasi 30 Soal Latihan & Buku Resmi Kemendikbudristek',
    PAD_X,
    1724
  );
  ctx.textAlign = 'right';
  ctx.font = `700 13px ${FONT_MONO}`;
  ctx.fillText(`Hal. ${globalPage} / ${totalGlobalPages}`, PAD_X + CONTENT_W, 1724);
  ctx.textAlign = 'left';
}

function layoutSubjectIntoTwoPages(
  measureCtx: CanvasRenderingContext2D,
  blocks: PrintBlock[]
): { page1Blocks: PrintBlock[]; page2Blocks: PrintBlock[]; metrics: LayoutMetrics } {
  const scales = [0.96, 0.91, 0.86, 0.81, 0.76, 0.72, 0.68, 0.64, 0.6, 0.56, 0.52];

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

    if (fits && p2.length > 0) {
      return { page1Blocks: p1, page2Blocks: p2, metrics: m };
    }
  }

  // Fallback at finest scale ensuring strictly <= 2 pages
  const m = getMetrics(0.58);
  const mid = Math.ceil(blocks.length * 0.52);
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

    // Yield briefly to UI thread so progress text paints smoothly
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

      const imgData = canvas.toDataURL('image/jpeg', 0.91);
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
