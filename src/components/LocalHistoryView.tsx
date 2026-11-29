import React from 'react';
import { ArrowLeft, Download, Eye, History } from 'lucide-react';
import { LocalExamRecord } from '../types/exam';
import { generateScoreCardPng, triggerPngDownload } from '../utils/pngCardGenerator';
import { playBlockClick } from '../utils/soundEffects';

interface LocalHistoryViewProps {
  history: LocalExamRecord[];
  onBackHome: () => void;
  onInspectRecord: (record: LocalExamRecord) => void;
}

export const LocalHistoryView: React.FC<LocalHistoryViewProps> = ({
  history,
  onBackHome,
  onInspectRecord,
}) => {
  const handleDownloadCard = async (rec: LocalExamRecord) => {
    playBlockClick();
    const url = await generateScoreCardPng(rec);
    if (url) triggerPngDownload(url, rec);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            playBlockClick();
            onBackHome();
          }}
          className="btn-block-stone px-4 py-2.5 text-sm font-bold inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="text-xs font-mono-num font-bold text-[#525763]">
          Cadangan Tersimpan di Perangkat: {history.length} Sesi
        </div>
      </div>

      <section className="pixel-panel bg-white p-6 space-y-5">
        <div className="flex items-center gap-2.5 border-b-2 border-[#e5dfd0] pb-3">
          <History className="w-5 h-5 text-[#3b8526]" />
          <h1 className="text-xl font-extrabold text-[#181a1f]">
            Riwayat Ujian Tersimpan (Cadangan Lokal)
          </h1>
        </div>

        {history.length === 0 ? (
          <div className="py-10 text-center space-y-2 text-[#525763]">
            <p className="text-base font-bold text-[#181a1f]">
              Belum ada riwayat ujian di perangkat ini.
            </p>
            <p className="text-sm">
              Kerjakan salah satu mata pelajaran dari Beranda, maka hasil dan kartu PNG akan muncul di sini.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((rec) => (
              <div
                key={rec.sessionId}
                className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#525763] font-mono-num">
                    {new Date(rec.submittedAt).toLocaleString('id-ID')} · Percobaan ke-{rec.attemptNumber}
                  </div>
                  <div className="text-base font-extrabold text-[#181a1f]">
                    {rec.studentName} — {rec.subjectName}
                  </div>
                  <div className="text-xs font-bold flex flex-wrap items-center gap-2">
                    <span className="text-[#3b8526] font-mono-num">
                      Nilai: {rec.score} ({rec.correctCount}/{rec.totalQuestions})
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{rec.readinessStatus}</span>
                    <span aria-hidden="true">·</span>
                    <span className={rec.violationCount === 0 ? 'text-[#3b8526]' : 'text-[#c83232]'}>
                      {rec.honestySummary}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      playBlockClick();
                      onInspectRecord(rec);
                    }}
                    className="btn-block-stone px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Pembahasan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadCard(rec)}
                    className="btn-block-emerald px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh PNG</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
