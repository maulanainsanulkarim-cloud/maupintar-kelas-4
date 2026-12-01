export type SubjectId =
  | 'bindo'
  | 'bing'
  | 'bjawa'
  | 'btq'
  | 'ipas'
  | 'mtk'
  | 'pai'
  | 'pjok'
  | 'pkn'
  | 'seni';

export interface QuestionTable {
  caption?: string;
  headers: string[];
  rows: (string | number)[][];
}

export type ExamMode = 'simulasi' | 'latihan';

export type ReadinessStatus =
  | 'Sudah Siap Ujian Besok'
  | 'Nilai Cukup, Jaga Kejujuran Besok'
  | 'Harus Belajar Lagi';

export interface OfficialSource {
  title: string;
  publisher: string;
  url: string;
}

export interface IllustratedTableRow {
  cols: (string | number)[];
  highlight?: boolean;
  badge?: string;
  badgeColor?: string;
  icon?: string;
}

export interface IllustratedTable {
  caption: string;
  headers: string[];
  rows: IllustratedTableRow[];
  note?: string;
}

export interface StudyChapter {
  chapterNumber: number;
  title: string;
  subtitle: string;
  questionRange: string;
  summary: string;
  keyPoints: string[];
  rulesOrFormulas?: {
    label: string;
    content: string;
  }[];
  illustratedTable?: IllustratedTable;
  mindsetTip?: string;
}

export interface StudyGuide {
  summary: string;
  chapters: StudyChapter[];
  keyPoints: {
    title: string;
    points: string[];
  }[];
  rulesOrFormulas: {
    label: string;
    content: string;
  }[];
  mindsetTips: string[];
  officialSources: OfficialSource[];
}

export interface SubjectConfig {
  id: SubjectId;
  name: string;
  shortName: string;
  speechLang: 'id-ID' | 'en-US';
  blockColor: string;
  blockBorder: string;
  description: string;
  studyGuide: StudyGuide;
}

export interface ShuffledQuestion {
  id: string;
  originalNumber: number;
  question: string;
  table?: QuestionTable;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CheatViolation {
  time: string;
  type: string;
  detail: string;
}

export interface ExamSubmission {
  sessionId: string;
  studentName: string;
  grade: 'Kelas 4';
  subjectId: SubjectId;
  subjectName: string;
  mode: ExamMode;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  attemptNumber: number;
  readinessStatus: ReadinessStatus;
  violationCount: number;
  violations: CheatViolation[];
  honestySummary: string;
  durationSeconds: number;
  submittedAt: string;
}

export interface LocalExamRecord extends ExamSubmission {
  answers: Record<string, number>;
  questionsSnapshot: ShuffledQuestion[];
  driveSynced?: boolean;
  driveMessage?: string;
}

export interface EnvDiagnosticStatus {
  runtime: string;
  teacherPasscodeConfigured: boolean;
  teacherClaimedLocal: boolean;
  appsScriptConfigured: boolean;
  appsScriptHost: string | null;
  serviceAccountConfigured: boolean;
  driveFolderConfigured: boolean;
  submissionCount: number;
}
