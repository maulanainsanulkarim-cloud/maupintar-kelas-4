import { useCallback, useEffect, useState } from 'react';
import { ExamArena } from './components/ExamArena';
import { ExamResultView } from './components/ExamResultView';
import { HonestyModal } from './components/HonestyModal';
import { LocalHistoryView } from './components/LocalHistoryView';
import { PixelCloudsBackground } from './components/MinecraftAssets';
import { AppView, Navbar } from './components/Navbar';
import { StudentHome } from './components/StudentHome';
import { StudyGuideView } from './components/StudyGuideView';
import { TeacherPanel } from './components/TeacherPanel';
import { getSubjectQuestions, SUBJECTS } from './data/subjectsData';
import {
  CheatViolation,
  ExamMode,
  LocalExamRecord,
  ReadinessStatus,
  ShuffledQuestion,
  SubjectConfig,
} from './types/exam';
import {
  GeneratedScoreCard,
  generateScoreCardSync,
  triggerBlobDownload,
} from './utils/pngCardGenerator';
import {
  downloadAllSubjectsStudyPdf,
  PrintPdfResult,
} from './utils/studyGuidePdfGenerator';

const STORAGE_NAME_KEY = 'maupintar_kls4_student_name';
const STORAGE_HISTORY_KEY = 'maupintar_kls4_exam_history';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildRandomizedExamQuestions(
  subject: SubjectConfig,
  mode: ExamMode
): ShuffledQuestion[] {
  const rawList = getSubjectQuestions(subject.id);
  const picked = shuffleArray(rawList).slice(0, mode === 'latihan' ? 10 : rawList.length);
  return picked.map((q) => {
    const indexedOpts = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffledOpts = shuffleArray(indexedOpts);
    return {
      id: q.id,
      originalNumber: q.number,
      question: q.question,
      table: q.table,
      options: shuffledOpts.map((o) => o.text),
      correctIndex: shuffledOpts.findIndex((o) => o.isCorrect),
      explanation: q.explanation,
    };
  });
}

function computeReadinessStatus(score: number, violationCount: number): ReadinessStatus {
  if (score >= 75 && violationCount === 0) return 'Sudah Siap Ujian Besok';
  if ((score >= 65 && score < 75) || (score >= 75 && violationCount > 0)) {
    return 'Nilai Cukup, Jaga Kejujuran Besok';
  }
  return 'Harus Belajar Lagi';
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_NAME_KEY) || '';
    } catch {
      return '';
    }
  });
  const [localHistory, setLocalHistory] = useState<LocalExamRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [selectedStudySubject, setSelectedStudySubject] = useState<SubjectConfig>(SUBJECTS[0]);
  const [honestyModalSubject, setHonestyModalSubject] = useState<SubjectConfig | null>(null);

  // Active Exam Session State
  const [activeExam, setActiveExam] = useState<{
    subject: SubjectConfig;
    mode: ExamMode;
    questions: ShuffledQuestion[];
    attemptNumber: number;
    useFullscreen: boolean;
    autoDubbing: boolean;
  } | null>(null);

  const [latestResult, setLatestResult] = useState<LocalExamRecord | null>(null);
  const [latestCardMeta, setLatestCardMeta] = useState<{
    sessionId: string;
    bundle: GeneratedScoreCard | null;
    autoDownloaded: boolean;
    autoDownloadEnabled: boolean;
  } | null>(null);
  const [printStatus, setPrintStatus] = useState<{
    isPrinting: boolean;
    progressText: string;
    result: PrintPdfResult | null;
    error: string | null;
  }>({
    isPrinting: false,
    progressText: '',
    result: null,
    error: null,
  });

  const handlePrintAllMaterials = useCallback(async () => {
    if (printStatus.isPrinting) return;
    setPrintStatus({
      isPrinting: true,
      progressText: `Menyiapkan modul cetak PDF lengkap (${SUBJECTS.length} mapel, maks. 2 halaman/mapel)...`,
      result: null,
      error: null,
    });
    try {
      const res = await downloadAllSubjectsStudyPdf((p) => {
        setPrintStatus((prev) => ({
          ...prev,
          progressText: `Menyusun halaman PDF Mapel ${p.current}/${p.total}: ${p.subjectName}...`,
        }));
      });
      setPrintStatus({
        isPrinting: false,
        progressText: '',
        result: res,
        error: null,
      });
    } catch {
      setPrintStatus({
        isPrinting: false,
        progressText: '',
        result: null,
        error: 'Gagal menyusun file PDF materi. Silakan coba klik Print Out Materi lagi.',
      });
    }
  }, [printStatus.isPrinting]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NAME_KEY, studentName);
    } catch {
      // Ignore storage quota errors
    }
  }, [studentName]);

  const persistHistory = useCallback((records: LocalExamRecord[]) => {
    setLocalHistory(records);
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(records.slice(0, 60)));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const getNextAttemptNumber = useCallback(
    (name: string, subjectId: string) => {
      const normalized = name.trim().toLowerCase();
      const count = localHistory.filter(
        (r) =>
          r.subjectId === subjectId &&
          r.studentName.trim().toLowerCase() === normalized
      ).length;
      return count + 1;
    },
    [localHistory]
  );

  const handleConfirmStartExam = (
    mode: ExamMode,
    useFullscreen: boolean,
    autoDubbing: boolean
  ) => {
    if (!honestyModalSubject) return;
    const cleanName = studentName.trim();
    if (!cleanName) return;

    const questions = buildRandomizedExamQuestions(honestyModalSubject, mode);
    const attemptNumber = getNextAttemptNumber(cleanName, honestyModalSubject.id);

    setActiveExam({
      subject: honestyModalSubject,
      mode,
      questions,
      attemptNumber,
      useFullscreen,
      autoDubbing,
    });
    setHonestyModalSubject(null);
    setView('exam');
  };

  const handleFinishExam = async (payload: {
    answers: Record<string, number>;
    violations: CheatViolation[];
    durationSeconds: number;
  }) => {
    if (!activeExam) return;
    const { subject, mode, questions, attemptNumber } = activeExam;
    const totalQuestions = questions.length;
    let correctCount = 0;
    for (const q of questions) {
      if (payload.answers[q.id] === q.correctIndex) {
        correctCount++;
      }
    }
    const wrongCount = totalQuestions - correctCount;
    const score = Math.round((correctCount / totalQuestions) * 100);
    const violationCount = payload.violations.length;
    const readinessStatus = computeReadinessStatus(score, violationCount);
    const sessionId = `mp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    const newRecord: LocalExamRecord = {
      sessionId,
      studentName: studentName.trim(),
      grade: 'Kelas 4',
      subjectId: subject.id,
      subjectName: subject.name,
      mode,
      totalQuestions,
      correctCount,
      wrongCount,
      score,
      attemptNumber,
      readinessStatus,
      violationCount,
      violations: payload.violations,
      honestySummary:
        violationCount === 0
          ? 'Jujur (0 Pelanggaran)'
          : `${violationCount} Pelanggaran Tercatat`,
      durationSeconds: payload.durationSeconds,
      submittedAt: new Date().toISOString(),
      answers: payload.answers,
      questionsSnapshot: questions,
      driveMessage: 'Mengirim hasil ke server & mengecek sinkronisasi Drive 24 jam...',
    };

    // Generate & auto-download stamped MauPintar card synchronously while click gesture is still active on mobile HP
    const syncCard = generateScoreCardSync(newRecord, 'png');
    const syncDownloaded =
      syncCard && syncCard.logoEmbedded
        ? triggerBlobDownload(syncCard.blob, syncCard.filename)
        : false;

    setLatestCardMeta({
      sessionId,
      bundle: syncCard,
      autoDownloaded: syncDownloaded,
      autoDownloadEnabled: true,
    });

    const updatedHistory = [newRecord, ...localHistory];
    persistHistory(updatedHistory);
    setLatestResult(newRecord);
    setActiveExam(null);
    setView('result');

    // Submit to backend (/api/submit-exam) for server persistence + 24h Drive sync
    try {
      const { answers: _a, questionsSnapshot: _q, ...serverPayload } = newRecord;
      const res = await fetch('/api/submit-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serverPayload),
      });
      const data = await res.json();
      if (res.ok && data?.ok) {
        const enriched: LocalExamRecord = {
          ...newRecord,
          driveSynced: Boolean(data?.driveSync?.ok),
          driveMessage: data?.driveSync?.message || 'Tersimpan di server.',
        };
        setLatestResult(enriched);
        persistHistory([enriched, ...localHistory]);
      }
    } catch {
      const offlineRecord: LocalExamRecord = {
        ...newRecord,
        driveSynced: false,
        driveMessage:
          'Koneksi server terganggu; hasil tetap aman di kartu PNG & cadangan perangkat.',
      };
      setLatestResult(offlineRecord);
      persistHistory([offlineRecord, ...localHistory]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-[#1c1e24] relative">
      <PixelCloudsBackground />

      <Navbar
        currentView={view}
        examActive={view === 'exam'}
        isPrintingAll={printStatus.isPrinting}
        onPrintAllMaterials={handlePrintAllMaterials}
        onNavigate={(nextView) => {
          if (view === 'exam') return;
          setView(nextView);
        }}
      />

      {(printStatus.isPrinting || printStatus.result || printStatus.error) && view !== 'exam' && (
        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 pt-4">
          <div
            className={`border-2 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-bold ${
              printStatus.error
                ? 'bg-[#fee2e2] border-[#c83232] text-[#991b1b]'
                : printStatus.isPrinting
                  ? 'bg-[#fffbeb] border-[#b45309] text-[#92400e]'
                  : 'bg-[#eef7eb] border-[#3b8526] text-[#1e4d12]'
            }`}
            role="status"
          >
            <div>
              {printStatus.isPrinting && <span>{printStatus.progressText}</span>}
              {printStatus.error && <span>{printStatus.error}</span>}
              {printStatus.result && (
                <span>
                  1 file PDF lengkap ({printStatus.result.subjectCount} mapel ·{' '}
                  {printStatus.result.totalPages} halaman, tepat 2 halaman/mapel) selesai dibuat:{' '}
                  <strong className="font-mono-num">{printStatus.result.filename}</strong>
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {printStatus.result && (
                <button
                  type="button"
                  onClick={() =>
                    printStatus.result &&
                    triggerBlobDownload(printStatus.result.blob, printStatus.result.filename)
                  }
                  className="btn-block-emerald px-3 py-1.5 text-xs font-extrabold whitespace-nowrap"
                >
                  Unduh Ulang PDF
                </button>
              )}
              {!printStatus.isPrinting && (
                <button
                  type="button"
                  onClick={() =>
                    setPrintStatus({ isPrinting: false, progressText: '', result: null, error: null })
                  }
                  className="underline text-xs px-1"
                >
                  Tutup
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 relative z-10">
        {view === 'home' && (
          <StudentHome
            studentName={studentName}
            onStudentNameChange={setStudentName}
            localHistory={localHistory}
            isPrintingAll={printStatus.isPrinting}
            onPrintAllMaterials={handlePrintAllMaterials}
            onSelectSubjectForExam={(subj) => setHonestyModalSubject(subj)}
            onSelectSubjectForStudy={(subj) => {
              setSelectedStudySubject(subj);
              setView('study');
            }}
          />
        )}

        {view === 'study' && (
          <StudyGuideView
            subject={selectedStudySubject}
            onSelectSubject={(subj) => setSelectedStudySubject(subj)}
            onBackHome={() => setView('home')}
            isPrintingAll={printStatus.isPrinting}
            onPrintAllMaterials={handlePrintAllMaterials}
            onStartExam={(subj) => {
              if (!studentName.trim()) {
                setView('home');
                return;
              }
              setHonestyModalSubject(subj);
            }}
          />
        )}

        {view === 'exam' && activeExam && (
          <ExamArena
            subject={activeExam.subject}
            studentName={studentName.trim()}
            mode={activeExam.mode}
            questions={activeExam.questions}
            attemptNumber={activeExam.attemptNumber}
            startInFullscreen={activeExam.useFullscreen}
            initialAutoDubbing={activeExam.autoDubbing}
            onFinishExam={handleFinishExam}
          />
        )}

        {view === 'result' && latestResult && (
          <ExamResultView
            record={latestResult}
            initialCard={
              latestCardMeta?.sessionId === latestResult.sessionId ? latestCardMeta.bundle : null
            }
            alreadyAutoDownloaded={
              latestCardMeta?.sessionId === latestResult.sessionId && latestCardMeta.autoDownloaded
            }
            autoDownloadOnMount={
              latestCardMeta?.sessionId === latestResult.sessionId
                ? latestCardMeta.autoDownloadEnabled
                : false
            }
            onFinishToHome={() => {
              setLatestResult(null);
              setLatestCardMeta(null);
              setView('home');
            }}
          />
        )}

        {view === 'history' && (
          <LocalHistoryView
            history={localHistory}
            onBackHome={() => setView('home')}
            onInspectRecord={(rec) => {
              setLatestCardMeta({
                sessionId: rec.sessionId,
                bundle: null,
                autoDownloaded: false,
                autoDownloadEnabled: false,
              });
              setLatestResult(rec);
              setView('result');
            }}
          />
        )}

        {view === 'teacher' && (
          <TeacherPanel onBackHome={() => setView('home')} />
        )}
      </main>

      <footer className="relative z-10 mc-dirt-footer text-amber-50 py-5 px-4 text-center text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-bold text-[#ffd84d]">
            SAS Pintar · MauPintar Bimbingan Belajar (Khusus Kelas 4 SD)
          </span>
          <span>Kurikulum Merdeka · Disajikan untuk persiapan SAS Ganjil yang jujur &amp; mandiri</span>
        </div>
      </footer>

      {honestyModalSubject && (
        <HonestyModal
          subject={honestyModalSubject}
          studentName={studentName.trim() || 'Siswa Kelas 4'}
          onClose={() => setHonestyModalSubject(null)}
          onReadStudyGuide={() => {
            setSelectedStudySubject(honestyModalSubject);
            setHonestyModalSubject(null);
            setView('study');
          }}
          onConfirmStart={handleConfirmStartExam}
        />
      )}
    </div>
  );
}
