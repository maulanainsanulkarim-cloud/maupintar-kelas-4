import React, { useRef, useState } from 'react';
import { BookOpen, Layers, Play, Printer, User, Volume2 } from 'lucide-react';
import { SUBJECTS } from '../data/subjectsData';
import { LocalExamRecord, SubjectConfig } from '../types/exam';
import { playBlockClick } from '../utils/soundEffects';
import { MinecraftHotbar, PixelSubjectIcon } from './MinecraftAssets';

interface StudentHomeProps {
  studentName: string;
  onStudentNameChange: (name: string) => void;
  onSelectSubjectForExam: (subject: SubjectConfig) => void;
  onSelectSubjectForStudy: (subject: SubjectConfig) => void;
  onPrintAllMaterials: () => void;
  isPrintingAll?: boolean;
  localHistory: LocalExamRecord[];
}

export const StudentHome: React.FC<StudentHomeProps> = ({
  studentName,
  onStudentNameChange,
  onSelectSubjectForExam,
  onSelectSubjectForStudy,
  onPrintAllMaterials,
  isPrintingAll = false,
  localHistory,
}) => {
  const [nameWarning, setNameWarning] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const normalizedName = studentName.trim().toLowerCase();

  const getStudentStatsForSubject = (subjectId: string) => {
    if (!normalizedName) return null;
    const matches = localHistory.filter(
      (r) =>
        r.subjectId === subjectId &&
        r.studentName.trim().toLowerCase() === normalizedName
    );
    if (matches.length === 0) return null;
    const bestScore = Math.max(...matches.map((m) => m.score));
    return {
      attempts: matches.length,
      bestScore,
      latestReadiness: matches[0].readinessStatus,
    };
  };

  const handleStartClick = (subject: SubjectConfig) => {
    playBlockClick();
    if (!studentName.trim()) {
      setNameWarning(true);
      inputRef.current?.focus();
      inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setNameWarning(false);
    onSelectSubjectForExam(subject);
  };

  const handleStudyClick = (e: React.MouseEvent, subject: SubjectConfig) => {
    e.stopPropagation();
    playBlockClick();
    onSelectSubjectForStudy(subject);
  };

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Hero Banner & Single Student Name Input */}
      <section className="pixel-panel overflow-hidden bg-white">
        <div className="bg-[#181a1f] px-6 py-3 border-b-2 border-[#2b2e36] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-pixel text-[#ffd84d]">
            MAUPINTAR BIMBINGAN BELAJAR · KURIKULUM MERDEKA
          </span>
          <span className="font-mono-num font-bold text-[#65d448]">
            KHUSUS KELAS 4 SD · SAS GANJIL
          </span>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#181a1f] leading-tight text-balance">
              Selamat Datang di Arena Belajar SAS Pintar!
            </h1>
            <p className="text-sm sm:text-base text-[#525763] max-w-2xl leading-relaxed">
              Pilih mata pelajaran di bawah, pelajari ringkasan Materi Inti (terbagi 3 Bab lengkap dengan tabel ilustrasi), lalu taklukkan soal ujian dengan jujur. Suara dubbing pembaca soal otomatis siap membantumu dan kartu bukti nilai (.PNG) akan langsung terunduh saat selesai.
            </p>

            {/* Single Name Input Only (Kelas automatically set to Kelas 4) */}
            <div className="pt-2 max-w-xl">
              <label
                htmlFor="student-full-name"
                className="block text-sm font-bold text-[#181a1f] mb-2"
              >
                Nama Lengkap Siswa{' '}
                <span className="text-[#525763] font-medium">(Otomatis diset: Kelas 4 SD)</span>
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <User className="w-5 h-5 text-[#525763] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={inputRef}
                    id="student-full-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      onStudentNameChange(e.target.value);
                      if (e.target.value.trim()) setNameWarning(false);
                    }}
                    placeholder="Ketik nama lengkapmu di sini..."
                    maxLength={80}
                    className={`w-full pl-11 pr-4 py-3 text-base font-semibold bg-[#f9f7f2] border-2 focus:outline-none ${
                      nameWarning
                        ? 'border-[#c83232] ring-2 ring-[#c83232]/25'
                        : 'border-[#2b2e36] focus:border-[#3b8526]'
                    }`}
                  />
                </div>
                <div className="px-4 py-3 bg-[#181a1f] text-[#ffd84d] border-2 border-[#2b2e36] font-pixel text-xs flex items-center justify-center whitespace-nowrap shrink-0">
                  KELAS 4 SD
                </div>
              </div>
              {nameWarning && (
                <p className="mt-2 text-sm font-bold text-[#c83232]" role="alert">
                  Isi dulu Nama Lengkap Siswa sebelum memilih mata pelajaran untuk ujian.
                </p>
              )}
              {!nameWarning && studentName.trim() && (
                <p className="mt-2 text-xs font-semibold text-[#3b8526]">
                  Nama tersimpan otomatis di perangkat ini saat berpindah mapel.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-center gap-5 bg-[#f9f7f2] border-2 border-[#2b2e36] p-5">
            <div className="w-28 h-28 sm:w-32 sm:h-32 bg-white border-2 border-[#2b2e36] p-2 shrink-0 flex items-center justify-center">
              <img
                src="/assets/aistudio/logo_maupintar_282e2273.png"
                alt="Logo MauPintar Bimbingan Belajar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-2 text-center sm:text-left lg:text-center">
              <div className="font-pixel text-sm text-[#181a1f]">
                {SUBJECTS.length} MAPEL · {SUBJECTS.length * 30} SOAL + DUBBING
              </div>
              <p className="text-xs sm:text-sm text-[#525763] leading-relaxed">
                Materi 3 Bab lengkap dengan tabel ilustrasi resmi, Auto-Dubbing suara, dan pengawas kejujuran otomatis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Minecraft Hotbar Inventory */}
      <section className="flex justify-center">
        <MinecraftHotbar
          onSelectSubject={(subjectId) => {
            const found = SUBJECTS.find((s) => s.id === subjectId);
            if (found) handleStartClick(found);
          }}
        />
      </section>

      {/* Subject Grid */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#181a1f]">
              Pilih Mata Pelajaran Kelas 4
            </h2>
            <p className="text-sm text-[#525763]">
              Klik kartu untuk mulai ujian, baca Materi Inti per Bab, atau unduh modul cetak PDF lengkap (maks. 2 halaman/mapel).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="text-xs font-semibold text-[#525763] font-mono-num">
              {SUBJECTS.length} Mapel · {SUBJECTS.length * 30} Soal
            </span>
            <button
              type="button"
              disabled={isPrintingAll}
              onClick={() => {
                playBlockClick();
                onPrintAllMaterials();
              }}
              className="btn-block-gold px-4 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50"
            >
              <Printer className="w-4 h-4" />
              <span>{isPrintingAll ? 'Menyiapkan PDF...' : 'Print Out Semua Materi (.PDF)'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SUBJECTS.map((subject) => {
            const stats = getStudentStatsForSubject(subject.id);
            const chapters = subject.studyGuide.chapters || [];
            return (
              <div
                key={subject.id}
                onClick={() => handleStartClick(subject)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleStartClick(subject);
                  }
                }}
                className="pixel-panel flex flex-col justify-between cursor-pointer hover:-translate-y-0.5 transition-transform text-left focus-visible:outline-2 focus-visible:outline-[#3b8526]"
              >
                <div>
                  {/* Top colored pixel header strip */}
                  <div
                    className="h-3 w-full border-b-2 border-[#2b2e36]"
                    style={{ backgroundColor: subject.blockColor }}
                  />
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="p-1.5 bg-[#f9f7f2] border-2 border-[#2b2e36] shrink-0">
                        <PixelSubjectIcon subjectId={subject.id} className="w-9 h-9" />
                      </div>
                      <div className="text-right text-xs font-semibold text-[#525763] space-y-0.5">
                        <div className="font-mono-num">30 Soal</div>
                        <div className="inline-flex items-center gap-1 text-[#3b8526]">
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{subject.speechLang === 'en-US' ? 'Dubbing EN' : 'Dubbing ID'}</span>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#181a1f] leading-snug">
                      {subject.name}
                    </h3>

                    {/* 3-Bab Tags */}
                    <div className="flex flex-wrap gap-1 text-[10px] font-semibold text-[#525763]">
                      <span className="inline-flex items-center gap-1 bg-[#f0ebe0] px-1.5 py-0.5 border border-[#d8d0bf]">
                        <Layers className="w-2.5 h-2.5 text-[#3b8526]" />
                        {chapters.length} Bab Materi
                      </span>
                      <span className="bg-[#f0ebe0] px-1.5 py-0.5 border border-[#d8d0bf]">
                        Tabel Ilustrasi
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#525763] leading-relaxed line-clamp-3">
                      {subject.description}
                    </p>

                    {stats && (
                      <div className="pt-2 border-t border-[#e5dfd0] text-xs font-semibold text-[#181a1f] flex items-center justify-between font-mono-num">
                        <span>Dicoba: {stats.attempts}x</span>
                        <span className="text-[#3b8526]">Tertinggi: {stats.bestScore}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={(e) => handleStudyClick(e, subject)}
                    className="btn-block-stone px-3 py-2.5 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Materi Inti</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStartClick(subject);
                    }}
                    className="btn-block-emerald flex-1 px-3 py-2.5 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Mulai Ujian</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
