import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  CloudCheck,
  Download,
  Eye,
  Home,
  Share2,
  ShieldAlert,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import { LocalExamRecord } from '../types/exam';
import {
  canShareFilesOnDevice,
  GeneratedScoreCard,
  generateScoreCardBundle,
  shareScoreCardToDevice,
  triggerBlobDownload,
} from '../utils/pngCardGenerator';
import { playBlockClick } from '../utils/soundEffects';

interface ExamResultViewProps {
  record: LocalExamRecord;
  initialCard?: GeneratedScoreCard | null;
  alreadyAutoDownloaded?: boolean;
  autoDownloadOnMount?: boolean;
  onFinishToHome: () => void;
}

export const ExamResultView: React.FC<ExamResultViewProps> = ({
  record,
  initialCard = null,
  alreadyAutoDownloaded = false,
  autoDownloadOnMount = false,
  onFinishToHome,
}) => {
  const [cardBundle, setCardBundle] = useState<GeneratedScoreCard | null>(
    initialCard && initialCard.logoEmbedded ? initialCard : null
  );
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [autoDownloadDone, setAutoDownloadDone] = useState(alreadyAutoDownloaded);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);
  const [isExportingJpg, setIsExportingJpg] = useState(false);
  const autoDownloadedSessionRef = useRef<string | null>(
    alreadyAutoDownloaded ? record.sessionId : null
  );
  const canShareFiles = canShareFilesOnDevice();

  useEffect(() => {
    let active = true;

    if (initialCard && initialCard.logoEmbedded) {
      setCardBundle(initialCard);
      if (
        autoDownloadOnMount &&
        autoDownloadedSessionRef.current !== record.sessionId
      ) {
        autoDownloadedSessionRef.current = record.sessionId;
        const ok = triggerBlobDownload(initialCard.blob, initialCard.filename);
        setAutoDownloadDone(ok);
      }
      return () => {
        active = false;
      };
    }

    generateScoreCardBundle(record, 'png').then((bundle) => {
      if (!active || !bundle) return;
      setCardBundle(bundle);
      if (
        autoDownloadOnMount &&
        autoDownloadedSessionRef.current !== record.sessionId
      ) {
        autoDownloadedSessionRef.current = record.sessionId;
        const ok = triggerBlobDownload(bundle.blob, bundle.filename);
        setAutoDownloadDone(ok);
      }
    });

    return () => {
      active = false;
    };
    // Keyed strictly by sessionId so Drive status updates do not regenerate or re-download
  }, [record.sessionId, initialCard, autoDownloadOnMount]);

  const handleDownloadPng = () => {
    if (!cardBundle) return;
    playBlockClick();
    const ok = triggerBlobDownload(cardBundle.blob, cardBundle.filename);
    setDownloadNotice(
      ok
        ? `File ${cardBundle.filename} (.PNG) mulai diunduh.`
        : 'Gagal memulai unduhan PNG. Coba tombol Simpan HP atau Pratinjau.'
    );
  };

  const handleDownloadJpg = async () => {
    playBlockClick();
    setIsExportingJpg(true);
    try {
      const jpgBundle = await generateScoreCardBundle(record, 'jpeg');
      if (jpgBundle) {
        const ok = triggerBlobDownload(jpgBundle.blob, jpgBundle.filename);
        setDownloadNotice(
          ok
            ? `File ${jpgBundle.filename} (.JPG) mulai diunduh.`
            : 'Gagal memulai unduhan JPG. Coba tombol Simpan HP.'
        );
      }
    } finally {
      setIsExportingJpg(false);
    }
  };

  const handleShareToDevice = async () => {
    if (!cardBundle) return;
    playBlockClick();
    const status = await shareScoreCardToDevice(cardBundle, record);
    if (status === 'shared') {
      setDownloadNotice('Kartu bukti berstempel berhasil dikirim/disimpan ke HP.');
    } else if (status === 'fallback_downloaded') {
      setDownloadNotice(`File ${cardBundle.filename} mulai diunduh ke perangkat.`);
    }
  };

  const isReady = record.readinessStatus === 'Sudah Siap Ujian Besok';
  const isAlmost = record.readinessStatus === 'Nilai Cukup, Jaga Kejujuran Besok';

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Score & Readiness Summary */}
      <section className="pixel-panel bg-white overflow-hidden">
        <div className="bg-[#181a1f] text-white p-6 sm:p-8 border-b-4 border-[#3b8526] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-pixel text-xs text-[#ffd84d]">
              MISI SELESAI · UJIAN MAU PINTAR
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              {record.studentName} ({record.grade})
            </h1>
            <p className="text-sm text-slate-300">
              {record.subjectName} · {record.mode === 'simulasi' ? 'Simulasi Penuh' : 'Latihan Cepat'} ·{' '}
              <span className="text-[#ffd84d] font-bold">Percobaan ke-{record.attemptNumber}</span>
            </p>
          </div>

          <div
            className={`px-6 py-4 border-2 text-center shrink-0 ${
              record.score >= 75
                ? 'bg-[#3b8526] border-[#ffd84d]'
                : record.score >= 65
                  ? 'bg-[#b45309] border-[#ffd84d]'
                  : 'bg-[#c83232] border-white'
            }`}
          >
            <div className="text-xs font-bold uppercase text-[#ffd84d]">Nilai Akhir</div>
            <div className="font-mono-num text-5xl font-extrabold text-white">
              {record.score}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* 4-column summary strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4">
              <div className="text-xs font-bold text-[#525763]">Jawaban Benar</div>
              <div className="font-mono-num text-2xl font-extrabold text-[#3b8526] mt-1">
                {record.correctCount} / {record.totalQuestions}
              </div>
            </div>
            <div className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4">
              <div className="text-xs font-bold text-[#525763]">Jawaban Salah</div>
              <div className="font-mono-num text-2xl font-extrabold text-[#c83232] mt-1">
                {record.wrongCount}
              </div>
            </div>
            <div className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4">
              <div className="text-xs font-bold text-[#525763]">Percobaan Ke-</div>
              <div className="font-mono-num text-2xl font-extrabold text-[#181a1f] mt-1">
                Ke-{record.attemptNumber}
              </div>
            </div>
            <div className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4">
              <div className="text-xs font-bold text-[#525763]">Kejujuran</div>
              <div
                className={`text-sm sm:text-base font-extrabold mt-1.5 ${
                  record.violationCount === 0 ? 'text-[#3b8526]' : 'text-[#c83232]'
                }`}
              >
                {record.honestySummary}
              </div>
            </div>
          </div>

          {/* Keterangan Kesiapan Ujian Besok */}
          <div
            className={`p-5 border-2 ${
              isReady
                ? 'bg-[#eef7eb] border-[#3b8526]'
                : isAlmost
                  ? 'bg-[#fffbeb] border-[#b45309]'
                  : 'bg-[#fee2e2] border-[#c83232]'
            }`}
          >
            <div className="text-xs font-extrabold uppercase tracking-wide text-[#525763]">
              Keterangan Kesiapan Ujian Besok
            </div>
            <div
              className={`text-xl font-extrabold mt-1 ${
                isReady ? 'text-[#1e4d12]' : isAlmost ? 'text-[#92400e]' : 'text-[#991b1b]'
              }`}
            >
              {record.readinessStatus}
            </div>
            <p className="text-sm text-[#1c1e24] mt-1">
              {isReady
                ? 'Hebat! Nilaimu memenuhi target dan kamu mengerjakan ujian dengan jujur.'
                : isAlmost
                  ? 'Nilaimu sudah cukup baik. Jaga fokus dan kejujuran penuh tanpa berpindah layar saat ujian besok.'
                  : 'Ayo baca kembali Materi Inti dan ulangi latihan agar semakin siap menghadapi ujian sekolah besok!'}
            </p>
          </div>

          {/* Stamped PNG/JPG Auto-Download & Live Thumbnail Preview */}
          <div className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {cardBundle?.dataUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      playBlockClick();
                      setShowPreviewModal(true);
                    }}
                    className="w-16 h-20 border-2 border-[#2b2e36] bg-white overflow-hidden shrink-0 hover:opacity-90"
                  >
                    <img
                      src={cardBundle.dataUrl}
                      alt="Pratinjau kecil kartu nilai berstempel MauPintar"
                      className="w-full h-full object-cover"
                    />
                  </button>
                )}
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-sm font-extrabold text-[#181a1f]">
                    <CloudCheck className="w-4 h-4 text-[#3b8526]" />
                    <span>
                      Kartu Bukti Nilai Berstempel MauPintar{' '}
                      {autoDownloadDone
                        ? '· Otomatis Terunduh (.PNG)'
                        : cardBundle
                          ? '· Siap Diunduh (.PNG / .JPG)'
                          : '· Sedang Disiapkan'}
                    </span>
                  </div>
                  {cardBundle && (
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono-num font-bold text-[#1e4d12] bg-[#eef7eb] border border-[#3b8526] px-2 py-0.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#3b8526]" />
                      <span>
                        Stempel Logo Resmi &amp; Kode Anti-Edit: {cardBundle.securityCode}
                      </span>
                    </div>
                  )}
                  <p className="text-xs text-[#525763]">
                    {record.driveMessage ||
                      'Hasil ujian tersimpan di cadangan perangkat dan siap dikirim ke Guru.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={!cardBundle}
                  onClick={() => {
                    playBlockClick();
                    setShowPreviewModal(true);
                  }}
                  className="btn-block-stone px-3.5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50"
                >
                  <Eye className="w-4 h-4" />
                  <span>Pratinjau Kartu</span>
                </button>

                <button
                  type="button"
                  disabled={!cardBundle}
                  onClick={handleDownloadPng}
                  className="btn-block-gold px-3.5 py-2.5 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh .PNG</span>
                </button>

                <button
                  type="button"
                  disabled={!cardBundle || isExportingJpg}
                  onClick={handleDownloadJpg}
                  className="btn-block-stone px-3.5 py-2.5 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  <span>{isExportingJpg ? 'Menyiapkan...' : 'Unduh .JPG'}</span>
                </button>

                {canShareFiles && (
                  <button
                    type="button"
                    disabled={!cardBundle}
                    onClick={handleShareToDevice}
                    className="btn-block-emerald px-3.5 py-2.5 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Simpan / Kirim HP</span>
                  </button>
                )}
              </div>
            </div>

            {downloadNotice ? (
              <div className="text-xs font-bold text-[#1e4d12] bg-[#eef7eb] border border-[#3b8526] px-3 py-2">
                {downloadNotice}
              </div>
            ) : (
              <p className="text-[11px] text-[#525763]">
                Tips HP/iPhone: Jika browser menahan unduhan otomatis, ketuk tombol{' '}
                <strong>Unduh .PNG</strong> / <strong>Unduh .JPG</strong>,{' '}
                <strong>Simpan / Kirim HP</strong>, atau buka <strong>Pratinjau Kartu</strong> lalu tekan-tahan gambar untuk menyimpan ke galeri.
              </p>
            )}
          </div>

          {/* Honesty Violation Log Details */}
          {record.violations.length > 0 && (
            <div className="bg-[#fff5f5] border-2 border-[#c83232] p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#991b1b]">
                <ShieldAlert className="w-4 h-4" />
                <span>Log Catatan Pengawas Kejujuran</span>
              </div>
              <ul className="space-y-1 text-xs font-mono-num text-[#7f1d1d]">
                {record.violations.map((v, i) => (
                  <li key={i}>
                    [{v.time}] {v.type} — {v.detail}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Primary Action: Selesai / Ganti Mapel */}
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => {
                playBlockClick();
                onFinishToHome();
              }}
              className="btn-block-emerald px-6 py-3.5 text-sm sm:text-base font-extrabold inline-flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              <span>Selesai / Ganti Mapel</span>
            </button>
          </div>
        </div>
      </section>

      {/* Complete Discussion per Question */}
      <section className="pixel-panel bg-white p-6 sm:p-8 space-y-5">
        <div className="border-b-2 border-[#e5dfd0] pb-3 flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#181a1f]">
            Pembahasan Lengkap Per Soal
          </h2>
          <span className="text-xs font-mono-num font-bold text-[#525763]">
            {record.questionsSnapshot.length} Soal
          </span>
        </div>

        <div className="space-y-4">
          {record.questionsSnapshot.map((q, idx) => {
            const studentAnsIdx = record.answers[q.id];
            const isCorrect = studentAnsIdx === q.correctIndex;
            const letters = ['A', 'B', 'C', 'D'];
            return (
              <div
                key={q.id}
                className={`p-5 border-2 space-y-3 ${
                  isCorrect
                    ? 'bg-[#f6fbf4] border-[#3b8526]'
                    : 'bg-[#fff8f8] border-[#c83232]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xs font-mono-num font-extrabold text-[#525763]">
                    Soal #{idx + 1} (Bank Soal No. {q.originalNumber})
                  </div>
                  <div
                    className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                      isCorrect ? 'text-[#3b8526]' : 'text-[#c83232]'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Benar</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Salah</span>
                      </>
                    )}
                  </div>
                </div>

                <p className="text-sm sm:text-base font-semibold text-[#181a1f] whitespace-pre-line">
                  {q.question}
                </p>

                {q.table && (
                  <div className="border-2 border-[#2b2e36] bg-white overflow-hidden">
                    {q.table.caption && (
                      <div className="bg-[#181a1f] text-[#ffd84d] px-3 py-1.5 text-xs font-extrabold">
                        {q.table.caption}
                      </div>
                    )}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-[#2a2d36] text-white">
                            {q.table.headers.map((h, hIdx) => (
                              <th
                                key={hIdx}
                                className="px-2.5 py-1.5 font-extrabold border-r border-[#3a3e4a] last:border-r-0"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e2dac9]">
                          {q.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#f7f2e7]'}>
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className="px-2.5 py-1.5 border-r border-[#e2dac9] last:border-r-0"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  <div className="p-2.5 bg-white border border-[#2b2e36]">
                    <span className="font-bold text-[#525763]">Jawaban Kamu: </span>
                    <span className={`font-bold ${isCorrect ? 'text-[#3b8526]' : 'text-[#c83232]'}`}>
                      {studentAnsIdx !== undefined
                        ? `${letters[studentAnsIdx]}. ${q.options[studentAnsIdx]}`
                        : 'Tidak dijawab'}
                    </span>
                  </div>
                  <div className="p-2.5 bg-white border border-[#3b8526]">
                    <span className="font-bold text-[#525763]">Kunci Jawaban: </span>
                    <span className="font-bold text-[#1e4d12]">
                      {letters[q.correctIndex]}. {q.options[q.correctIndex]}
                    </span>
                  </div>
                </div>

                <div className="text-xs sm:text-sm text-[#2b2e36] bg-white/80 p-3 border border-[#dcd5c5]">
                  <strong className="text-[#181a1f]">Pembahasan: </strong>
                  {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stamped Score Card Preview Modal */}
      {showPreviewModal && cardBundle?.dataUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="pixel-panel bg-white max-w-xl w-full p-4 space-y-4 my-auto">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-[#181a1f]">
                  Pratinjau Kartu Nilai Berstempel Resmi
                </h3>
                <p className="text-[11px] font-mono-num text-[#3b8526] font-bold">
                  Kode Keaslian: {cardBundle.securityCode} (Tekan &amp; tahan gambar di HP untuk simpan ke Galeri)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="p-1 text-[#525763] hover:text-[#181a1f]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="border-2 border-[#2b2e36] bg-[#f4f1ea]">
              <img
                src={cardBundle.dataUrl}
                alt="Kartu Bukti Nilai Ujian Mau Pintar Berstempel Resmi"
                className="w-full h-auto block"
              />
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="btn-block-stone px-4 py-2 text-xs font-bold"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={handleDownloadJpg}
                disabled={isExportingJpg}
                className="btn-block-stone px-4 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>{isExportingJpg ? 'Menyiapkan...' : 'Unduh .JPG'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="btn-block-emerald px-4 py-2 text-xs font-extrabold inline-flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Unduh .PNG</span>
              </button>
              {canShareFiles && (
                <button
                  type="button"
                  onClick={handleShareToDevice}
                  className="btn-block-gold px-4 py-2 text-xs font-extrabold inline-flex items-center gap-1.5"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Simpan / Kirim HP</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
