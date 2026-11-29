import React, { useState } from 'react';
import { BookOpen, CheckSquare, Maximize2, ShieldAlert, Square, Volume2, X } from 'lucide-react';
import { ExamMode, SubjectConfig } from '../types/exam';
import {
  playBlockClick,
  playStartExamSound,
  unlockSpeechSynthesis,
} from '../utils/soundEffects';

interface HonestyModalProps {
  subject: SubjectConfig;
  studentName: string;
  onClose: () => void;
  onReadStudyGuide: () => void;
  onConfirmStart: (mode: ExamMode, useFullscreen: boolean, autoDubbing: boolean) => void;
}

const PLEDGES = [
  'Saya berjanji mengerjakan seluruh soal secara mandiri tanpa melihat buku catatan, LKS, atau mencari jawaban di internet.',
  'Saya berjanji tidak keluar dari tab/aplikasi ujian, tidak membuka layar belah (split-screen), dan tidak menyalin teks soal.',
  'Saya siap menerima nilai akhir dan catatan pengawasan kejujuran apa adanya untuk persiapan ujian besok.',
];

export const HonestyModal: React.FC<HonestyModalProps> = ({
  subject,
  studentName,
  onClose,
  onReadStudyGuide,
  onConfirmStart,
}) => {
  const [checked, setChecked] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [mode, setMode] = useState<ExamMode>('simulasi');
  const [useFullscreen, setUseFullscreen] = useState(true);
  const [autoDubbing, setAutoDubbing] = useState(true);

  const allChecked = checked[0] && checked[1] && checked[2];

  const togglePledge = (index: 0 | 1 | 2) => {
    playBlockClick();
    setChecked((prev) => {
      const next: [boolean, boolean, boolean] = [...prev] as [boolean, boolean, boolean];
      next[index] = !next[index];
      return next;
    });
  };

  const handleStart = () => {
    if (!allChecked) return;
    unlockSpeechSynthesis();
    playStartExamSound();
    onConfirmStart(mode, useFullscreen, autoDubbing);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="honesty-modal-title"
    >
      <div className="pixel-panel bg-white w-full max-w-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-[#181a1f] text-white px-6 py-4 border-b-4 border-[#ffd84d] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-6 h-6 text-[#ffd84d] shrink-0" />
            <div>
              <h2 id="honesty-modal-title" className="text-base sm:text-lg font-extrabold">
                Aturan &amp; Ikrar Kejujuran Ujian
              </h2>
              <p className="text-xs text-slate-300">
                {studentName} (Kelas 4) · {subject.name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela"
            className="text-slate-300 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* 3 Mandatory Pledges */}
          <div className="space-y-2">
            <div className="text-sm font-extrabold text-[#181a1f]">
              Centang 3 Ikrar Kejujuran Wajib Sebelum Mulai:
            </div>
            {PLEDGES.map((text, idx) => {
              const isChecked = checked[idx as 0 | 1 | 2];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => togglePledge(idx as 0 | 1 | 2)}
                  className={`w-full text-left p-3 border-2 flex items-start gap-3 transition-colors ${
                    isChecked
                      ? 'bg-[#eef7eb] border-[#3b8526]'
                      : 'bg-[#f9f7f2] border-[#2b2e36] hover:bg-[#efeadd]'
                  }`}
                >
                  {isChecked ? (
                    <CheckSquare className="w-5 h-5 text-[#3b8526] shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-[#525763] shrink-0 mt-0.5" />
                  )}
                  <span className="text-xs sm:text-sm font-medium text-[#1c1e24] leading-snug">
                    {text}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mode Selection */}
          <div className="space-y-2">
            <div className="text-sm font-extrabold text-[#181a1f]">
              Pilih Mode Pengerjaan:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  setMode('simulasi');
                }}
                className={`p-3 border-2 text-left transition-colors ${
                  mode === 'simulasi'
                    ? 'bg-[#181a1f] text-white border-[#181a1f]'
                    : 'bg-[#f9f7f2] text-[#1c1e24] border-[#2b2e36]'
                }`}
              >
                <div className="text-sm font-extrabold">Simulasi Penuh (30 Soal)</div>
                <div className={`text-xs mt-1 ${mode === 'simulasi' ? 'text-[#ffd84d]' : 'text-[#525763]'}`}>
                  Seluruh soal diacak · Waktu 45 Menit
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  setMode('latihan');
                }}
                className={`p-3 border-2 text-left transition-colors ${
                  mode === 'latihan'
                    ? 'bg-[#181a1f] text-white border-[#181a1f]'
                    : 'bg-[#f9f7f2] text-[#1c1e24] border-[#2b2e36]'
                }`}
              >
                <div className="text-sm font-extrabold">Latihan Cepat (10 Soal)</div>
                <div className={`text-xs mt-1 ${mode === 'latihan' ? 'text-[#ffd84d]' : 'text-[#525763]'}`}>
                  10 soal acak · Waktu 15 Menit
                </div>
              </button>
            </div>
          </div>

          {/* Toggles: Auto-Dubbing & Fullscreen */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                playBlockClick();
                setAutoDubbing((v) => !v);
              }}
              className="p-3 bg-[#eef7eb] border-2 border-[#3b8526] flex items-center justify-between gap-2 text-left"
            >
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#3b8526] shrink-0" />
                <span className="text-xs font-bold text-[#181a1f]">
                  Auto-Dubbing Suara ({subject.speechLang === 'en-US' ? 'EN' : 'ID'})
                </span>
              </div>
              <span className="text-xs font-extrabold px-2 py-0.5 bg-white border border-[#3b8526] text-[#1e4d12]">
                {autoDubbing ? 'AKTIF' : 'MATI'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playBlockClick();
                setUseFullscreen((v) => !v);
              }}
              className="p-3 bg-[#fffbeb] border-2 border-[#9e7408] flex items-center justify-between gap-2 text-left"
            >
              <div className="flex items-center gap-2">
                <Maximize2 className="w-4 h-4 text-[#92400e] shrink-0" />
                <span className="text-xs font-bold text-[#181a1f]">
                  Layar Penuh Otomatis
                </span>
              </div>
              <span className="text-xs font-extrabold px-2 py-0.5 bg-white border border-[#9e7408] text-[#92400e]">
                {useFullscreen ? 'AKTIF' : 'MATI'}
              </span>
            </button>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                playBlockClick();
                onReadStudyGuide();
              }}
              className="btn-block-stone px-4 py-3 text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              <span>Baca Materi Inti Dulu</span>
            </button>

            <button
              type="button"
              disabled={!allChecked}
              onClick={handleStart}
              className="btn-block-emerald px-6 py-3 text-sm font-extrabold whitespace-nowrap"
            >
              Siap, Mulai Ujian!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
