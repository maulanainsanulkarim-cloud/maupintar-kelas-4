import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  Maximize2,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CheatViolation,
  ExamMode,
  ShuffledQuestion,
  SubjectConfig,
} from '../types/exam';
import {
  playBlockClick,
  playFinishFanfare,
  playOptionSelect,
  playWarningSound,
  speakQuestionText,
  stopSpeech,
  unlockSpeechSynthesis,
} from '../utils/soundEffects';
import { MinecraftHearts } from './MinecraftAssets';
import { preloadMauPintarLogo } from '../utils/pngCardGenerator';

interface ExamArenaProps {
  subject: SubjectConfig;
  studentName: string;
  mode: ExamMode;
  questions: ShuffledQuestion[];
  attemptNumber: number;
  startInFullscreen: boolean;
  initialAutoDubbing: boolean;
  onFinishExam: (result: {
    answers: Record<string, number>;
    violations: CheatViolation[];
    durationSeconds: number;
  }) => void;
}

export const ExamArena: React.FC<ExamArenaProps> = ({
  subject,
  studentName,
  mode,
  questions,
  attemptNumber,
  startInFullscreen,
  initialAutoDubbing,
  onFinishExam,
}) => {
  const totalSeconds = mode === 'simulasi' ? 45 * 60 : 15 * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [violations, setViolations] = useState<CheatViolation[]>([]);
  const [violationBanner, setViolationBanner] = useState<string | null>(null);
  const [autoDubbing, setAutoDubbing] = useState(initialAutoDubbing);
  const [speechRate, setSpeechRate] = useState<number>(subject.speechLang === 'en-US' ? 0.9 : 0.98);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showConfirmFinish, setShowConfirmFinish] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const violationsRef = useRef(violations);
  violationsRef.current = violations;
  const secondsLeftRef = useRef(secondsLeft);
  secondsLeftRef.current = secondsLeft;
  const finishedRef = useRef(false);
  const lastViolationTsRef = useRef(0);
  const enteredFullscreenRef = useRef(false);
  const initialViewportRef = useRef({
    w: typeof window !== 'undefined' ? window.innerWidth : 1200,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  const currentQuestion = questions[currentIndex];
  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
  const xpPercent = Math.round((answeredCount / Math.max(1, questions.length)) * 100);

  const recordViolation = useCallback(
    (type: string, detail: string) => {
      if (finishedRef.current) return;
      const now = Date.now();
      if (now - lastViolationTsRef.current < 1200) return;
      lastViolationTsRef.current = now;

      const timeStr = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      const entry: CheatViolation = { time: timeStr, type, detail };
      setViolations((prev) => [...prev, entry]);
      setViolationBanner(`Pengawas Kejujuran mencatat: ${type} (${timeStr})`);
      if (soundEnabled) playWarningSound();
    },
    [soundEnabled]
  );

  const submitFinal = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    stopSpeech();
    if (soundEnabled) playFinishFanfare();
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    const elapsed = Math.max(1, totalSeconds - secondsLeftRef.current);
    onFinishExam({
      answers: answersRef.current,
      violations: violationsRef.current,
      durationSeconds: elapsed,
    });
  }, [onFinishExam, soundEnabled, totalSeconds]);

  // Preload MauPintar logo & enter fullscreen if requested
  useEffect(() => {
    void preloadMauPintarLogo();
    if (startInFullscreen && document.documentElement.requestFullscreen) {
      document.documentElement
        .requestFullscreen()
        .then(() => {
          enteredFullscreenRef.current = true;
          setIsFullscreen(true);
        })
        .catch(() => {
          setIsFullscreen(false);
        });
    }
    return () => {
      stopSpeech();
    };
  }, [startInFullscreen]);

  // Timer countdown
  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          submitFinal();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [submitFinal]);

  // Anti-cheat listeners
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) {
        recordViolation('Keluar Tab / Aplikasi', 'Siswa meninggalkan tab atau jendela ujian');
      }
    };

    const onBlur = () => {
      recordViolation('Berpindah Jendela / Aplikasi', 'Fokus browser berpindah ke aplikasi lain');
    };

    const onFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      if (enteredFullscreenRef.current && !active && !finishedRef.current) {
        recordViolation('Keluar Layar Penuh', 'Mode layar penuh ditutup sebelum ujian selesai');
      }
      if (active) enteredFullscreenRef.current = true;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const init = initialViewportRef.current;
      if (
        !document.fullscreenElement &&
        init.w >= 768 &&
        (w < init.w * 0.65 || h < init.h * 0.6)
      ) {
        recordViolation('Split-Screen / Ubah Ukuran Layar', 'Ukuran jendela menyusut drastis saat ujian');
      }
    };

    const blockClipboard = (e: ClipboardEvent) => {
      e.preventDefault();
      recordViolation('Percobaan Salin / Tempel', 'Mencoba menyalin atau menempel teks ujian');
    };

    const blockContext = (e: MouseEvent) => {
      e.preventDefault();
      recordViolation('Klik Kanan Diblokir', 'Mencoba membuka menu klik kanan saat ujian');
    };

    const blockKeys = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (
        e.key === 'F12' ||
        e.key === 'PrintScreen' ||
        ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x', 'a', 'u', 's', 'p'].includes(key))
      ) {
        e.preventDefault();
        recordViolation(
          'Pintasan Keyboard Terlarang',
          `Menekan kombinasi tombol terlarang (${e.key})`
        );
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onResize);
    document.addEventListener('copy', blockClipboard);
    document.addEventListener('cut', blockClipboard);
    document.addEventListener('paste', blockClipboard);
    document.addEventListener('contextmenu', blockContext);
    window.addEventListener('keydown', blockKeys);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('copy', blockClipboard);
      document.removeEventListener('cut', blockClipboard);
      document.removeEventListener('paste', blockClipboard);
      document.removeEventListener('contextmenu', blockContext);
      window.removeEventListener('keydown', blockKeys);
    };
  }, [recordViolation]);

  const readCurrentQuestion = useCallback(() => {
    if (!currentQuestion) return;
    const optionLetters = ['A', 'B', 'C', 'D'];
    const spokenOptions = currentQuestion.options
      .map((opt, idx) => `${optionLetters[idx]}. ${opt}`)
      .join('. ');
    const spokenTable = currentQuestion.table
      ? ` ${currentQuestion.table.caption || 'Data tabel'}: ${currentQuestion.table.rows
          .map((row) =>
            row
              .map((cell, cIdx) => `${currentQuestion.table?.headers[cIdx] || ''} ${cell}`)
              .join(', ')
          )
          .join('. ')}.`
      : '';
    const fullText =
      subject.speechLang === 'en-US'
        ? `Question ${currentIndex + 1}. ${currentQuestion.question}.${spokenTable} ${spokenOptions}`
        : `Soal nomor ${currentIndex + 1}. ${currentQuestion.question}.${spokenTable} Pilihan jawaban: ${spokenOptions}`;

    speakQuestionText(
      fullText,
      subject.speechLang,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false),
      speechRate
    );
  }, [currentIndex, currentQuestion, speechRate, subject.speechLang]);

  const readSingleOption = (e: React.MouseEvent, optLetter: string, optText: string) => {
    e.stopPropagation();
    unlockSpeechSynthesis();
    const spoken =
      subject.speechLang === 'en-US'
        ? `Option ${optLetter}. ${optText}`
        : `Pilihan ${optLetter}. ${optText}`;
    speakQuestionText(
      spoken,
      subject.speechLang,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false),
      speechRate
    );
  };

  // Auto-Dubbing trigger when switching questions
  useEffect(() => {
    if (autoDubbing) {
      readCurrentQuestion();
    } else {
      stopSpeech();
      setIsSpeaking(false);
    }
  }, [autoDubbing, currentIndex, readCurrentQuestion]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSelectOption = (optIndex: number) => {
    if (soundEnabled) playOptionSelect();
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optIndex,
    }));
  };

  const handleToggleFlag = () => {
    if (soundEnabled) playBlockClick();
    setFlagged((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const handleRequestFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (document.documentElement.requestFullscreen) {
      document.documentElement
        .requestFullscreen()
        .then(() => {
          enteredFullscreenRef.current = true;
          setIsFullscreen(true);
        })
        .catch(() => {});
    }
  };

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5 select-none">
      {/* Exam Header Status Strip */}
      <div className="pixel-panel bg-[#181a1f] text-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#ffd84d]">
                {studentName} · Kelas 4 · Percobaan ke-{attemptNumber}
              </span>
              <MinecraftHearts violationsCount={violations.length} />
            </div>
            <h1 className="text-base sm:text-lg font-extrabold">
              {subject.name} ({mode === 'simulasi' ? 'Simulasi 30 Soal' : 'Latihan 10 Soal'})
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`px-3.5 py-2 border-2 font-mono-num text-base font-extrabold ${
                secondsLeft <= 180
                  ? 'bg-[#c83232] border-white text-white'
                  : 'bg-[#252932] border-[#ffd84d] text-[#ffd84d]'
              }`}
            >
              {formatTimer(secondsLeft)}
            </div>

            <button
              type="button"
              onClick={() => {
                unlockSpeechSynthesis();
                if (isSpeaking) {
                  stopSpeech();
                  setIsSpeaking(false);
                } else {
                  readCurrentQuestion();
                }
              }}
              className="btn-block-gold px-3 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4" />
              <span>{isSpeaking ? 'Hentikan Dubbing' : 'Bacakan Soal'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                unlockSpeechSynthesis();
                setAutoDubbing((v) => !v);
              }}
              className={`px-3 py-2 text-xs font-bold border-2 whitespace-nowrap ${
                autoDubbing
                  ? 'bg-[#3b8526] text-white border-[#ffd84d]'
                  : 'bg-[#252932] text-slate-200 border-slate-600'
              }`}
            >
              Auto-Dubbing: {autoDubbing ? 'ON' : 'OFF'}
            </button>

            <select
              aria-label="Kecepatan Dubbing"
              value={speechRate}
              onChange={(e) => setSpeechRate(Number(e.target.value))}
              className="px-2 py-2 text-xs font-bold bg-[#252932] text-[#ffd84d] border-2 border-slate-600"
            >
              <option value={0.82}>Pelan</option>
              <option value={0.95}>Normal</option>
              <option value={1.12}>Cepat</option>
            </select>

            <button
              type="button"
              onClick={() => setSoundEnabled((v) => !v)}
              aria-label="Atur efek suara"
              className="px-2.5 py-2 bg-[#252932] border-2 border-slate-600 text-slate-200 hover:text-white"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={handleRequestFullscreen}
              aria-label="Layar Penuh"
              className="px-2.5 py-2 bg-[#252932] border-2 border-slate-600 text-slate-200 hover:text-white"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Minecraft XP Progress Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs font-mono-num">
            <span className="text-slate-300">
              {isSpeaking ? 'Sedang Membacakan Soal (Dubbing Aktif)...' : 'Progres Pengerjaan XP'}
            </span>
            <span className="text-[#80ff5c] font-bold">
              {answeredCount}/{questions.length} Soal ({xpPercent}%)
            </span>
          </div>
          <div className="h-3 w-full bg-[#0e1013] border-2 border-[#3a3f4b] overflow-hidden">
            <div
              className="h-full bg-[#52c42f] transition-all duration-200"
              style={{
                width: `${xpPercent}%`,
                backgroundImage:
                  'repeating-linear-gradient(90deg, transparent 0px, transparent 14px, rgba(0,0,0,0.22) 14px, rgba(0,0,0,0.22) 16px)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Violation Warning Banner */}
      {violationBanner && (
        <div
          className="bg-[#fee2e2] border-2 border-[#c83232] p-3.5 flex items-center justify-between gap-3 text-sm font-bold text-[#991b1b]"
          role="alert"
        >
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>{violationBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setViolationBanner(null)}
            className="text-xs underline shrink-0"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Main Two-Zone Exam Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Question Card */}
        <div className="lg:col-span-8 pixel-panel bg-white p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b-2 border-[#e5dfd0]">
            <div className="font-mono-num text-sm font-extrabold text-[#3b8526]">
              Soal {currentIndex + 1} dari {questions.length}
            </div>
            <button
              type="button"
              onClick={handleToggleFlag}
              className={`px-3 py-1.5 text-xs font-bold border-2 inline-flex items-center gap-1.5 ${
                flagged[currentQuestion.id]
                  ? 'bg-[#ffd84d] border-[#9e7408] text-[#181a1f]'
                  : 'bg-[#f9f7f2] border-[#2b2e36] text-[#525763]'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{flagged[currentQuestion.id] ? 'Ditandai Ragu' : 'Tandai Ragu'}</span>
            </button>
          </div>

          <div className="text-base sm:text-lg font-semibold text-[#181a1f] leading-relaxed whitespace-pre-line">
            {currentQuestion.question}
          </div>

          {currentQuestion.table && (
            <div className="border-2 border-[#2b2e36] bg-[#fcfbf9] overflow-hidden">
              {currentQuestion.table.caption && (
                <div className="bg-[#181a1f] text-[#ffd84d] px-3.5 py-2 text-xs font-extrabold tracking-wide border-b-2 border-[#2b2e36]">
                  {currentQuestion.table.caption}
                </div>
              )}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#2a2d36] text-white border-b-2 border-[#181a1f]">
                      {currentQuestion.table.headers.map((header, hIdx) => (
                        <th
                          key={hIdx}
                          className="px-3 py-2 font-extrabold border-r border-[#3a3e4a] last:border-r-0"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2dac9]">
                    {currentQuestion.table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#f7f2e7]'}
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-3 py-2 border-r border-[#e2dac9] last:border-r-0 align-top ${
                              cIdx === 0 ? 'font-bold text-[#181a1f]' : 'text-[#1c1e24]'
                            }`}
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

          <div className="space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx];
              const isSelected = answers[currentQuestion.id] === idx;
              return (
                <div
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectOption(idx);
                    }
                  }}
                  className={`w-full text-left p-4 border-2 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#eef7eb] border-[#3b8526] ring-2 ring-[#3b8526]/20'
                      : 'bg-[#f9f7f2] border-[#2b2e36] hover:bg-[#efeadd]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-8 h-8 flex items-center justify-center font-mono-num text-sm font-extrabold border-2 shrink-0 ${
                        isSelected
                          ? 'bg-[#3b8526] text-white border-[#1e4d12]'
                          : 'bg-white text-[#181a1f] border-[#2b2e36]'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#1c1e24] pt-0.5 leading-snug">
                      {opt}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label={`Bacakan pilihan ${letter}`}
                    onClick={(e) => readSingleOption(e, letter, opt)}
                    className="p-2 bg-white border border-[#2b2e36] text-[#525763] hover:text-[#3b8526] shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Bottom Question Navigation */}
          <div className="pt-4 border-t-2 border-[#e5dfd0] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => {
                if (soundEnabled) playBlockClick();
                setCurrentIndex((i) => Math.max(0, i - 1));
              }}
              className="btn-block-stone px-4 py-2.5 text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <div className="flex items-center gap-3">
              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) playBlockClick();
                    setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
                  }}
                  className="btn-block-emerald px-5 py-2.5 text-sm font-bold inline-flex items-center gap-1.5"
                >
                  <span>Selanjutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) playBlockClick();
                    setShowConfirmFinish(true);
                  }}
                  className="btn-block-gold px-5 py-2.5 text-sm font-extrabold inline-flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Selesai &amp; Kumpulkan</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Question Navigator & Integrity Monitor */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="pixel-panel bg-white p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#181a1f]">Navigasi Nomor Soal</h2>
              <span className="text-xs font-mono-num font-bold text-[#3b8526]">
                {answeredCount}/{questions.length} Terjawab
              </span>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = answers[q.id] !== undefined;
                const isFlag = flagged[q.id];

                let cls = 'bg-[#f9f7f2] text-[#1c1e24] border-[#2b2e36]';
                if (isFlag) {
                  cls = 'bg-[#ffd84d] text-[#181a1f] border-[#9e7408]';
                } else if (isAnswered) {
                  cls = 'bg-[#3b8526] text-white border-[#1e4d12]';
                }
                if (isCurrent) {
                  cls += ' ring-2 ring-[#181a1f] ring-offset-1';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) playBlockClick();
                      setCurrentIndex(idx);
                    }}
                    className={`h-10 border-2 font-mono-num text-xs font-extrabold transition-transform ${cls}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[#e5dfd0] text-xs text-[#525763] flex flex-wrap gap-3">
              <span>Hijau: Terjawab</span>
              <span>·</span>
              <span>Kuning: Ragu</span>
              <span>·</span>
              <span>Putih: Belum</span>
            </div>

            <button
              type="button"
              onClick={() => {
                if (soundEnabled) playBlockClick();
                setShowConfirmFinish(true);
              }}
              className="btn-block-emerald w-full py-3 text-sm font-extrabold"
            >
              Kumpulkan Jawaban Sekarang
            </button>
          </div>

          {/* Anti-Cheat Monitor Summary */}
          <div className="pixel-panel-parchment p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#181a1f]">
                <ShieldAlert className="w-4 h-4 text-[#3b8526]" />
                <span>Pengawas Kejujuran Aktif</span>
              </div>
              <span
                className={`text-xs font-mono-num font-extrabold ${
                  violations.length === 0 ? 'text-[#3b8526]' : 'text-[#c83232]'
                }`}
              >
                {violations.length} Pelanggaran
              </span>
            </div>
            <p className="text-xs text-[#525763] leading-relaxed">
              Keluar tab, keluar layar penuh ({isFullscreen ? 'Aktif' : 'Standar'}), klik kanan, atau salin teks tercatat otomatis.
            </p>
            {violations.length > 0 && (
              <div className="max-h-32 overflow-y-auto bg-white border border-[#2b2e36] p-2.5 space-y-1 text-xs">
                {violations.map((v, i) => (
                  <div key={i} className="text-[#991b1b] font-mono-num">
                    [{v.time}] {v.type}
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Confirm Submit Modal */}
      {showConfirmFinish && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="pixel-panel bg-white max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-[#181a1f]">
              Kumpulkan Ujian Sekarang?
            </h3>
            <p className="text-sm text-[#525763]">
              Kamu sudah menjawab{' '}
              <strong className="text-[#181a1f] font-mono-num">
                {answeredCount} dari {questions.length} soal
              </strong>
              . Setelah dikumpulkan, nilai dan kartu bukti PNG akan langsung keluar.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmFinish(false)}
                className="btn-block-stone px-4 py-2.5 text-sm font-bold"
              >
                Cek Lagi
              </button>
              <button
                type="button"
                onClick={submitFinal}
                className="btn-block-emerald px-5 py-2.5 text-sm font-extrabold"
              >
                Ya, Kumpulkan!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
