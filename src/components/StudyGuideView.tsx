import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  Layers,
  Lightbulb,
  Play,
  Printer,
  ScrollText,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SUBJECTS } from '../data/subjectsData';
import { StudyChapter, SubjectConfig } from '../types/exam';
import {
  playBlockClick,
  speakQuestionText,
  stopSpeech,
  unlockSpeechSynthesis,
} from '../utils/soundEffects';
import { downloadSingleSubjectStudyPdf } from '../utils/studyGuidePdfGenerator';
import { MinecraftIllustratedTable, PixelSubjectIcon } from './MinecraftAssets';

interface StudyGuideViewProps {
  subject: SubjectConfig;
  onSelectSubject: (subject: SubjectConfig) => void;
  onBackHome: () => void;
  onStartExam: (subject: SubjectConfig) => void;
  onPrintAllMaterials: () => void;
  isPrintingAll?: boolean;
}

export const StudyGuideView: React.FC<StudyGuideViewProps> = ({
  subject,
  onSelectSubject,
  onBackHome,
  onStartExam,
  onPrintAllMaterials,
  isPrintingAll = false,
}) => {
  const { studyGuide } = subject;
  const chapters = studyGuide.chapters || [];
  const [selectedChapterNumber, setSelectedChapterNumber] = useState<number | 'all'>('all');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(subject.speechLang === 'en-US' ? 0.9 : 1.0);
  const [isPrintingSingle, setIsPrintingSingle] = useState(false);
  const [singlePrintMsg, setSinglePrintMsg] = useState<string | null>(null);

  useEffect(() => {
    stopSpeech();
    setIsSpeaking(false);
    setSelectedChapterNumber('all');
    return () => stopSpeech();
  }, [subject.id]);

  const handleToggleReadStudyGuide = (targetChapter?: StudyChapter) => {
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    unlockSpeechSynthesis();

    let textParts: string[] = [];
    if (targetChapter) {
      const tableText = targetChapter.illustratedTable
        ? targetChapter.illustratedTable.rows
            .map((r) => r.cols.slice(0, 3).join(', '))
            .join('. ')
        : '';
      textParts = [
        `Materi Inti ${subject.name} Kelas 4. ${targetChapter.title}.`,
        targetChapter.summary,
        tableText,
        ...targetChapter.keyPoints,
        ...(targetChapter.rulesOrFormulas || []).map((r) => `${r.label}: ${r.content}`),
        targetChapter.mindsetTip ? `Trik cepat: ${targetChapter.mindsetTip}` : '',
      ];
    } else {
      textParts = [
        `Materi Inti ${subject.name} Kelas 4 SD Kurikulum Merdeka.`,
        studyGuide.summary,
        ...chapters.flatMap((c) => [
          `${c.title}.`,
          c.summary,
          ...(c.illustratedTable
            ? c.illustratedTable.rows.map((r) => r.cols.slice(0, 3).join(', '))
            : []),
          ...(c.rulesOrFormulas || []).map((r) => `${r.label}: ${r.content}`),
        ]),
        `Trik cepat: ${studyGuide.mindsetTips.join(' ')}`,
      ];
    }

    speakQuestionText(
      textParts.filter(Boolean).join(' '),
      subject.speechLang,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false),
      speechRate
    );
  };

  const displayedChapters =
    selectedChapterNumber === 'all'
      ? chapters
      : chapters.filter((c) => c.chapterNumber === selectedChapterNumber);

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            playBlockClick();
            onBackHome();
          }}
          className="btn-block-stone px-4 py-2.5 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Audio Speed Selector */}
          <div className="flex items-center bg-[#181a1f] px-2 py-1 border-2 border-[#2b2e36] text-xs font-mono-num text-white">
            <span className="text-[#ffd84d] font-pixel text-[10px] mr-1.5">SPEED:</span>
            {[0.85, 1.0, 1.15].map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => {
                  setSpeechRate(rate);
                  if (isSpeaking) {
                    stopSpeech();
                    setIsSpeaking(false);
                  }
                }}
                className={`px-1.5 py-0.5 font-bold transition-colors ${
                  speechRate === rate
                    ? 'bg-[#ffd84d] text-[#181a1f]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              const target =
                selectedChapterNumber === 'all'
                  ? undefined
                  : chapters.find((c) => c.chapterNumber === selectedChapterNumber);
              handleToggleReadStudyGuide(target);
            }}
            className="btn-block-gold px-4 py-2.5 text-sm font-extrabold inline-flex items-center gap-2 whitespace-nowrap"
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>
              {isSpeaking
                ? 'Hentikan Dubbing'
                : selectedChapterNumber === 'all'
                ? 'Bacakan Semua Materi'
                : `Bacakan Bab ${selectedChapterNumber}`}
            </span>
          </button>

          <button
            type="button"
            disabled={isPrintingSingle || isPrintingAll}
            onClick={async () => {
              playBlockClick();
              setIsPrintingSingle(true);
              setSinglePrintMsg(null);
              try {
                const res = await downloadSingleSubjectStudyPdf(subject);
                setSinglePrintMsg(
                  `File ${res.filename} (${res.totalPages} halaman) berhasil diunduh.`
                );
              } finally {
                setIsPrintingSingle(false);
              }
            }}
            className="btn-block-stone px-3.5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50"
          >
            <Printer className="w-4 h-4 text-[#3b8526]" />
            <span>
              {isPrintingSingle ? 'Membuat PDF...' : `Print Out ${subject.shortName} (2 Hal)`}
            </span>
          </button>

          <button
            type="button"
            disabled={isPrintingAll || isPrintingSingle}
            onClick={() => {
              playBlockClick();
              onPrintAllMaterials();
            }}
            className="btn-block-stone px-3.5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50"
          >
            <Printer className="w-4 h-4 text-[#b45309]" />
            <span>{isPrintingAll ? 'Menyiapkan...' : `Print Out Semua ${SUBJECTS.length} Mapel`}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopSpeech();
              playBlockClick();
              onStartExam(subject);
            }}
            className="btn-block-emerald px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Play className="w-4 h-4" />
            <span>Mulai Ujian {subject.shortName}</span>
          </button>
        </div>
      </div>

      {singlePrintMsg && (
        <div className="bg-[#eef7eb] border-2 border-[#3b8526] px-4 py-2.5 text-xs font-bold text-[#1e4d12] flex items-center justify-between gap-2">
          <span>{singlePrintMsg}</span>
          <button
            type="button"
            onClick={() => setSinglePrintMsg(null)}
            className="underline shrink-0"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Quick Subject Switcher */}
      <div className="flex flex-wrap gap-2">
        {SUBJECTS.map((s) => {
          const active = s.id === subject.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                playBlockClick();
                onSelectSubject(s);
              }}
              className={`px-3 py-2 text-xs font-bold border-2 transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#181a1f] text-[#ffd84d] border-[#181a1f]'
                  : 'bg-white text-[#1c1e24] border-[#2b2e36] hover:bg-[#e7e2d5]'
              }`}
            >
              {s.shortName}
            </button>
          );
        })}
      </div>

      {/* Main Content Card */}
      <article className="pixel-panel bg-white overflow-hidden">
        {/* Dark Bedrock Header with Emerald / Block Border */}
        <div
          className="p-6 sm:p-8 text-white border-b-4 border-[#3b8526] flex flex-col sm:flex-row sm:items-center gap-5"
          style={{ backgroundColor: '#181a1f' }}
        >
          <div className="p-2 bg-white border-2 border-[#ffd84d] shrink-0 self-start">
            <PixelSubjectIcon subjectId={subject.id} className="w-12 h-12" />
          </div>
          <div>
            <div className="font-pixel text-xs text-[#ffd84d] mb-1.5">
              TABEL HAFALAN INTI KELAS 4 SD · {chapters.length} BAB SIAP SAS (1 TARIKAN NAPAS)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{subject.name}</h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
              {studyGuide.summary}
            </p>
          </div>
        </div>

        {/* Chapter Filter Tabs */}
        <div className="bg-[#f0ebe0] px-6 py-3 border-b-2 border-[#2b2e36] flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-[#181a1f] mr-2 inline-flex items-center gap-1.5 font-pixel">
            <Layers className="w-3.5 h-3.5 text-[#3b8526]" />
            PILIH BAB:
          </span>

          <button
            type="button"
            onClick={() => {
              playBlockClick();
              setSelectedChapterNumber('all');
            }}
            className={`px-3 py-1.5 text-xs font-extrabold border-2 transition-all whitespace-nowrap ${
              selectedChapterNumber === 'all'
                ? 'bg-[#181a1f] text-[#ffd84d] border-[#181a1f] shadow-xs'
                : 'bg-white text-[#181a1f] border-[#2b2e36] hover:bg-[#e4ddce]'
            }`}
          >
            Semua Bab (1–{chapters.length})
          </button>

          {chapters.map((chap) => {
            const isActive = selectedChapterNumber === chap.chapterNumber;
            return (
              <button
                key={chap.chapterNumber}
                type="button"
                onClick={() => {
                  playBlockClick();
                  setSelectedChapterNumber(chap.chapterNumber);
                }}
                className={`px-3 py-1.5 text-xs font-extrabold border-2 transition-all whitespace-nowrap inline-flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#181a1f] text-[#ffd84d] border-[#181a1f] shadow-xs'
                    : 'bg-white text-[#181a1f] border-[#2b2e36] hover:bg-[#e4ddce]'
                }`}
              >
                <span>Bab {chap.chapterNumber}</span>
                <span className="text-[10px] font-mono-num text-[#525763] font-normal">
                  ({chap.questionRange})
                </span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-10">
          {displayedChapters.map((chap) => (
            <section
              key={chap.chapterNumber}
              className="bg-[#fcfbf9] border-2 border-[#2b2e36] p-5 sm:p-6 space-y-5"
            >
              {/* Chapter Header */}
              <div className="border-b-2 border-[#2b2e36] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-[#181a1f] text-[#ffd84d] font-pixel text-xs border border-[#2b2e36]">
                      BAB {chap.chapterNumber}
                    </span>
                    <span className="text-xs font-mono-num font-bold text-[#3b8526] bg-[#eef7eb] px-2 py-0.5 border border-[#3b8526]">
                      {chap.questionRange}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#181a1f]">
                    {chap.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-[#525763]">
                    {chap.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleReadStudyGuide(chap)}
                  className="btn-block-stone px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 self-start shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#3b8526]" />
                  <span>Bacakan Bab Ini</span>
                </button>
              </div>

              {/* Crisp 1-Line Summary */}
              <div className="bg-[#f5f0e3] px-4 py-2.5 border border-[#e0d6be] text-sm text-[#1c1e24] leading-snug">
                <span className="font-bold text-[#181a1f] mr-1.5">Inti Bab:</span>
                {chap.summary}
              </div>

              {/* STRUCTURED TABLE FIRST FOR INSTANT FOCUS & MEMORIZATION */}
              {chap.illustratedTable && (
                <div className="space-y-2">
                  <MinecraftIllustratedTable
                    table={chap.illustratedTable}
                    blockColor={subject.blockColor}
                  />
                </div>
              )}

              {/* Concise 1-Breath Highlights */}
              {chap.keyPoints.length > 0 && (
                <div className="bg-white border border-[#dcd5c5] px-4 py-3 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#181a1f] uppercase tracking-wide">
                    <BookOpen className="w-3.5 h-3.5 text-[#3b8526]" />
                    <span>Hafalan Cepat 1 Tarikan Napas</span>
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm text-[#2b2e36] leading-snug list-none pl-0">
                    {chap.keyPoints.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 mt-1.5 bg-[#3b8526] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Rules / Formulas if present */}
              {chap.rulesOrFormulas && chap.rulesOrFormulas.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#181a1f]">
                    <ScrollText className="w-4 h-4 text-[#d97706]" />
                    <h3>Rumus / Kaidah Penting</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {chap.rulesOrFormulas.map((rule, idx) => (
                      <div
                        key={idx}
                        className="bg-[#fffbeb] border-2 border-[#9e7408] p-3.5 space-y-1"
                      >
                        <div className="text-xs font-extrabold uppercase tracking-wide text-[#92400e]">
                          {rule.label}
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-[#181a1f] leading-relaxed">
                          {rule.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Mindset / Quick Trick Tip */}
              {chap.mindsetTip && (
                <div className="bg-[#eef7eb] border-2 border-[#3b8526] p-4 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-[#3b8526] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-[#1e4d12] font-pixel">
                      POLA PIKIR &amp; TRIK CEPAT
                    </div>
                    <p className="text-xs sm:text-sm text-[#181a1f] font-medium leading-relaxed">
                      {chap.mindsetTip}
                    </p>
                  </div>
                </div>
              )}
            </section>
          ))}

          {/* Overall Rules & Formulas (if viewing all chapters) */}
          {selectedChapterNumber === 'all' && studyGuide.rulesOrFormulas.length > 0 && (
            <section className="space-y-4 pt-4 border-t-2 border-[#e5dfd0]">
              <div className="flex items-center gap-2 text-lg font-extrabold text-[#181a1f]">
                <ScrollText className="w-5 h-5 text-[#d97706]" />
                <h2>Ringkasan Rumus &amp; Aturan Lengkap</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {studyGuide.rulesOrFormulas.map((rule, idx) => (
                  <div
                    key={idx}
                    className="bg-[#fffbeb] border-2 border-[#9e7408] p-4 space-y-1.5"
                  >
                    <div className="text-xs font-extrabold uppercase tracking-wide text-[#92400e]">
                      {rule.label}
                    </div>
                    <p className="text-sm font-semibold text-[#181a1f] leading-relaxed">
                      {rule.content}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Pola Pikir & Trik (if viewing all chapters) */}
          {selectedChapterNumber === 'all' && studyGuide.mindsetTips.length > 0 && (
            <section className="space-y-3 bg-[#eef7eb] border-2 border-[#3b8526] p-5">
              <div className="flex items-center gap-2 text-base font-extrabold text-[#1e4d12]">
                <Lightbulb className="w-5 h-5 text-[#3b8526]" />
                <h2>Pola Pikir &amp; Trik Cepat Menjawab Soal (Umum)</h2>
              </div>
              <ul className="space-y-2 text-sm font-medium text-[#1c1e24] list-disc pl-5">
                {studyGuide.mindsetTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Official Sources */}
          <section className="space-y-3 pt-4 border-t-2 border-[#e5dfd0]">
            <div className="space-y-1">
              <h2 className="text-base font-extrabold text-[#181a1f]">
                Sumber Belajar Resmi (Buku Kemendikbudristek, Modul Pendamping &amp; Artikel)
              </h2>
              <p className="text-xs text-[#525763]">
                Seluruh materi disusun terintegrasi untuk membantu siswa menguasai 30 soal latihan dan siap menghadapi SAS di sekolah, bersumber dari Buku Kurikulum Merdeka SIBI Kemendikdasmen, modul pendamping materi, dan portal resmi pemerintah/edukasi.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {studyGuide.officialSources.map((src, idx) => (
                <a
                  key={idx}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4 hover:bg-[#efeadd] transition-colors flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-[#181a1f] leading-snug">
                      {src.title}
                    </div>
                    <div className="text-xs text-[#525763]">{src.publisher}</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#3b8526] shrink-0 mt-0.5" />
                </a>
              ))}
            </div>
          </section>
        </div>
      </article>
    </div>
  );
};

