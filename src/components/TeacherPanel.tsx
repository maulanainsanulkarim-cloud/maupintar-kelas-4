import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CloudUpload,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Server,
  Settings,
  ShieldCheck,
  Table2,
  X,
} from 'lucide-react';
import { APPS_SCRIPT_WEB_APP_CODE } from '../data/appsScriptCode';
import { SUBJECTS } from '../data/subjectsData';
import { EnvDiagnosticStatus, ExamSubmission } from '../types/exam';
import {
  DriveSyncSummary,
  getInMemoryAccessToken,
  initGoogleWorkspaceAuth,
  signInWithGoogleWorkspace,
  signOutGoogleWorkspace,
  syncSubmissionsViaTeacherOAuth,
} from '../utils/googleDriveOAuth';
import { playBlockClick } from '../utils/soundEffects';

interface TeacherPanelProps {
  onBackHome: () => void;
}

type TeacherTab = 'rekap' | 'oauth' | 'settings';

export const TeacherPanel: React.FC<TeacherPanelProps> = ({ onBackHome }) => {
  // Teacher session token kept strictly in React memory (never localStorage)
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<'loading' | 'login' | 'setup-required'>('loading');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<TeacherTab>('rekap');
  const [submissions, setSubmissions] = useState<ExamSubmission[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [diagnostics, setDiagnostics] = useState<EnvDiagnosticStatus | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [readinessFilter, setReadinessFilter] = useState('all');
  const [inspectViolationSub, setInspectViolationSub] = useState<ExamSubmission | null>(null);

  // Google Workspace OAuth (token strictly in JS memory)
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [googleAccessToken, setGoogleAccessToken] = useState<string | null>(null);
  const [googleSigningIn, setGoogleSigningIn] = useState(false);
  const [googleError, setGoogleError] = useState<string | null>(null);
  const [showDriveConfirmModal, setShowDriveConfirmModal] = useState(false);
  const [driveSyncing, setDriveSyncing] = useState(false);
  const [driveSyncResult, setDriveSyncResult] = useState<DriveSyncSummary | null>(null);

  // Settings / 24h Diagnostics & Tests
  const [customScriptUrl, setCustomScriptUrl] = useState('');
  const [testLoading, setTestLoading] = useState(false);
  const [testOutput, setTestOutput] = useState<string | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);

  // Check teacher auth configuration status
  useEffect(() => {
    let active = true;
    fetch('/api/teacher/status')
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setAuthMode(data?.mode === 'setup-required' ? 'setup-required' : 'login');
      })
      .catch(() => {
        if (active) setAuthMode('login');
      });
    return () => {
      active = false;
    };
  }, []);

  // Init Firebase OAuth listener
  useEffect(() => {
    const unsub = initGoogleWorkspaceAuth(
      (user, token) => {
        setGoogleUser(user);
        setGoogleAccessToken(token);
      },
      () => {
        setGoogleUser(null);
        setGoogleAccessToken(null);
      }
    );
    return () => unsub();
  }, []);

  const fetchTeacherData = useCallback(async (token: string) => {
    setLoadingData(true);
    setDataError(null);
    try {
      const [subRes, diagRes] = await Promise.all([
        fetch('/api/submissions', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('/api/teacher/diagnostics', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (subRes.status === 401 || diagRes.status === 401) {
        setTeacherToken(null);
        setAuthError('Sesi guru berakhir. Silakan masukkan sandi kembali.');
        return;
      }

      const subData = await subRes.json();
      const diagData = await diagRes.json();
      if (subData?.ok && Array.isArray(subData.submissions)) {
        setSubmissions(subData.submissions);
      }
      if (diagData?.ok && diagData.diagnostics) {
        setDiagnostics(diagData.diagnostics);
      }
    } catch {
      setDataError('Gagal memuat data nilai dari server.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (teacherToken) {
      fetchTeacherData(teacherToken);
    }
  }, [teacherToken, fetchTeacherData]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/teacher/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = await res.json();
      if (!res.ok || !data?.token) {
        setAuthError(data?.error || 'Sandi guru salah.');
        return;
      }
      setPasscodeInput('');
      setTeacherToken(data.token);
    } catch {
      setAuthError('Gagal menghubungi server autentikasi.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passcodeInput.trim().length < 6) {
      setAuthError('Sandi guru minimal 6 karakter.');
      return;
    }
    if (passcodeInput !== confirmPasscodeInput) {
      setAuthError('Konfirmasi sandi tidak cocok.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/teacher/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = await res.json();
      if (!res.ok || !data?.token) {
        setAuthError(data?.error || 'Gagal menyimpan sandi awal guru.');
        return;
      }
      setPasscodeInput('');
      setConfirmPasscodeInput('');
      setAuthMode('login');
      setTeacherToken(data.token);
    } catch {
      setAuthError('Gagal menghubungi server.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((s) => {
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        if (!s.studentName.toLowerCase().includes(q)) return false;
      }
      if (subjectFilter !== 'all' && s.subjectId !== subjectFilter) return false;
      if (readinessFilter !== 'all' && s.readinessStatus !== readinessFilter) return false;
      if (dateFilter) {
        const subDate = new Date(s.submittedAt).toISOString().slice(0, 10);
        if (subDate !== dateFilter) return false;
      }
      return true;
    });
  }, [submissions, searchQuery, subjectFilter, dateFilter, readinessFilter]);

  const kpis = useMemo(() => {
    const total = filteredSubmissions.length;
    const avg =
      total > 0
        ? Math.round(
            filteredSubmissions.reduce((acc, item) => acc + item.score, 0) / total
          )
        : 0;
    const readyCount = filteredSubmissions.filter(
      (s) => s.readinessStatus === 'Sudah Siap Ujian Besok'
    ).length;
    const totalViolations = filteredSubmissions.reduce(
      (acc, item) => acc + item.violationCount,
      0
    );
    return { total, avg, readyCount, totalViolations };
  }, [filteredSubmissions]);

  // Subject averages for SVG Bar Chart
  const subjectAverages = useMemo(() => {
    return SUBJECTS.map((subj) => {
      const rows = filteredSubmissions.filter((s) => s.subjectId === subj.id);
      const avg =
        rows.length > 0
          ? Math.round(rows.reduce((a, b) => a + b.score, 0) / rows.length)
          : 0;
      return {
        id: subj.id,
        label: subj.shortName,
        avg,
        count: rows.length,
        color: subj.blockColor,
      };
    });
  }, [filteredSubmissions]);

  // Chronological trend points (up to last 12 submissions)
  const trendPoints = useMemo(() => {
    const chrono = [...filteredSubmissions]
      .sort((a, b) => new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime())
      .slice(-12);
    return chrono;
  }, [filteredSubmissions]);

  const handleExportCsv = () => {
    playBlockClick();
    const headers = [
      'Nama Siswa',
      'Kelas',
      'Mata Pelajaran',
      'Mode',
      'Nilai Akhir',
      'Benar',
      'Salah',
      'Total Soal',
      'Percobaan Ke-',
      'Keterangan Kesiapan Ujian Besok',
      'Catatan Kejujuran',
      'Detail Pelanggaran',
      'Waktu Selesai',
      'ID Sesi',
    ];
    const escapeCsv = (val: string | number) => {
      const s = String(val ?? '').replace(/"/g, '""');
      return `"${s}"`;
    };
    const rows = filteredSubmissions.map((s) =>
      [
        s.studentName,
        s.grade,
        s.subjectName,
        s.mode === 'simulasi' ? 'Simulasi Penuh' : 'Latihan Cepat',
        s.score,
        s.correctCount,
        s.wrongCount,
        s.totalQuestions,
        s.attemptNumber,
        s.readinessStatus,
        s.honestySummary,
        s.violations.length === 0
          ? '-'
          : s.violations.map((v) => `[${v.time}] ${v.type}`).join('; '),
        new Date(s.submittedAt).toLocaleString('id-ID'),
        s.sessionId,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csvContent = '\uFEFF' + [headers.map(escapeCsv).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Rekap_SAS_Kelas4_MauPintar_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleGoogleLogin = async () => {
    setGoogleError(null);
    setGoogleSigningIn(true);
    try {
      const { user, accessToken } = await signInWithGoogleWorkspace();
      setGoogleUser(user);
      setGoogleAccessToken(accessToken);
    } catch (err) {
      setGoogleError(err instanceof Error ? err.message : 'Gagal masuk dengan Google.');
    } finally {
      setGoogleSigningIn(false);
    }
  };

  const handleConfirmOAuthSync = async () => {
    const token = googleAccessToken || getInMemoryAccessToken();
    if (!token) {
      setGoogleError('Sesi Google Drive tidak ditemukan. Silakan Sign in with Google ulang.');
      setShowDriveConfirmModal(false);
      return;
    }
    setDriveSyncing(true);
    setGoogleError(null);
    try {
      const summary = await syncSubmissionsViaTeacherOAuth(token, submissions);
      setDriveSyncResult(summary);
      setShowDriveConfirmModal(false);
    } catch (err) {
      setGoogleError(
        err instanceof Error ? err.message : 'Gagal menyinkronkan folder ke Google Drive.'
      );
      setShowDriveConfirmModal(false);
    } finally {
      setDriveSyncing(false);
    }
  };

  const handleRunTest = async (endpoint: 'test-connection' | 'test-write') => {
    if (!teacherToken) return;
    setTestLoading(true);
    setTestOutput(null);
    try {
      const res = await fetch(`/api/teacher/drive/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${teacherToken}`,
        },
        body: JSON.stringify({
          customUrl: customScriptUrl.trim() || undefined,
        }),
      });
      const data = await res.json();
      setTestOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setTestOutput(
        JSON.stringify(
          { ok: false, error: err instanceof Error ? err.message : 'Gagal terhubung ke server.' },
          null,
          2
        )
      );
    } finally {
      setTestLoading(false);
    }
  };

  const handleCopyAppsScript = async () => {
    try {
      await navigator.clipboard.writeText(APPS_SCRIPT_WEB_APP_CODE);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  // Grouping preview for confirmation modal
  const groupedPreview = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of submissions) {
      counts.set(s.subjectName, (counts.get(s.subjectName) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [submissions]);

  // Auth Gate Screen
  if (!teacherToken) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 space-y-6">
        <button
          type="button"
          onClick={onBackHome}
          className="btn-block-stone px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda Siswa</span>
        </button>

        <section className="pixel-panel bg-white overflow-hidden">
          <div className="bg-[#181a1f] text-white p-6 border-b-4 border-[#ffd84d] flex items-center gap-3">
            <Lock className="w-6 h-6 text-[#ffd84d] shrink-0" />
            <div>
              <h1 className="text-lg font-extrabold">Panel Guru MauPintar</h1>
              <p className="text-xs text-slate-300">
                Area khusus pengajar untuk rekap nilai, kejujuran, dan sinkronisasi Drive.
              </p>
            </div>
          </div>

          <div className="p-6">
            {authMode === 'loading' ? (
              <p className="text-sm text-[#525763]">Memeriksa status autentikasi server...</p>
            ) : authMode === 'setup-required' ? (
              <form onSubmit={handleSetupSubmit} className="space-y-4">
                <div className="bg-[#fffbeb] border-2 border-[#9e7408] p-3.5 text-xs text-[#78350f] leading-relaxed">
                  Buat sandi guru terlebih dahulu untuk mengamankan akses Panel Guru.
                </div>

                <div>
                  <label htmlFor="setup-pass" className="block text-sm font-bold mb-1.5">
                    Buat Sandi Guru Baru
                  </label>
                  <input
                    id="setup-pass"
                    type="password"
                    required
                    minLength={6}
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="Minimal 6 karakter..."
                    className="w-full px-3.5 py-2.5 bg-[#f9f7f2] border-2 border-[#2b2e36] text-sm font-semibold focus:outline-none focus:border-[#3b8526]"
                  />
                </div>

                <div>
                  <label htmlFor="setup-confirm" className="block text-sm font-bold mb-1.5">
                    Ulangi Sandi Guru
                  </label>
                  <input
                    id="setup-confirm"
                    type="password"
                    required
                    minLength={6}
                    value={confirmPasscodeInput}
                    onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                    placeholder="Ketik ulang sandi..."
                    className="w-full px-3.5 py-2.5 bg-[#f9f7f2] border-2 border-[#2b2e36] text-sm font-semibold focus:outline-none focus:border-[#3b8526]"
                  />
                </div>

                {authError && (
                  <p className="text-xs font-bold text-[#c83232]" role="alert">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="btn-block-emerald w-full py-3 text-sm font-extrabold"
                >
                  {authSubmitting ? 'Menyimpan...' : 'Simpan Sandi & Masuk Panel Guru'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label htmlFor="teacher-pass" className="block text-sm font-bold mb-1.5">
                    Sandi Rahasia Guru
                  </label>
                  <input
                    id="teacher-pass"
                    type="password"
                    required
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="Masukkan sandi guru..."
                    className="w-full px-3.5 py-2.5 bg-[#f9f7f2] border-2 border-[#2b2e36] text-sm font-semibold focus:outline-none focus:border-[#3b8526]"
                  />
                </div>

                {authError && (
                  <p className="text-xs font-bold text-[#c83232]" role="alert">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="btn-block-emerald w-full py-3 text-sm font-extrabold"
                >
                  {authSubmitting ? 'Memverifikasi...' : 'Buka Panel Guru'}
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Bar Panel Guru */}
      <div className="pixel-panel bg-[#181a1f] text-white p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-[#ffd84d] shrink-0" />
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold">
              Panel Guru — SAS Pintar Kelas 4 SD
            </h1>
            <p className="text-xs text-slate-300">
              Pantau nilai siswa, jumlah percobaan, kesiapan ujian besok, catatan kejujuran, &amp; sinkronisasi Drive.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => fetchTeacherData(teacherToken)}
            className="btn-block-stone px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
            <span>Muat Ulang</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTeacherToken(null);
              onBackHome();
            }}
            className="btn-block-danger px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Kunci &amp; Keluar</span>
          </button>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            playBlockClick();
            setActiveTab('rekap');
          }}
          className={`px-4 py-2.5 text-xs sm:text-sm font-extrabold border-2 inline-flex items-center gap-2 ${
            activeTab === 'rekap'
              ? 'bg-[#3b8526] text-white border-[#1e4d12]'
              : 'bg-white text-[#1c1e24] border-[#2b2e36] hover:bg-[#e7e2d5]'
          }`}
        >
          <Table2 className="w-4 h-4" />
          <span>Rekap Nilai &amp; Kejujuran</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playBlockClick();
            setActiveTab('oauth');
          }}
          className={`px-4 py-2.5 text-xs sm:text-sm font-extrabold border-2 inline-flex items-center gap-2 ${
            activeTab === 'oauth'
              ? 'bg-[#3b8526] text-white border-[#1e4d12]'
              : 'bg-white text-[#1c1e24] border-[#2b2e36] hover:bg-[#e7e2d5]'
          }`}
        >
          <CloudUpload className="w-4 h-4" />
          <span>Sinkronisasi Drive (OAuth Guru)</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playBlockClick();
            setActiveTab('settings');
          }}
          className={`px-4 py-2.5 text-xs sm:text-sm font-extrabold border-2 inline-flex items-center gap-2 ${
            activeTab === 'settings'
              ? 'bg-[#3b8526] text-white border-[#1e4d12]'
              : 'bg-white text-[#1c1e24] border-[#2b2e36] hover:bg-[#e7e2d5]'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Pengaturan 24 Jam &amp; Diagnostik</span>
        </button>
      </div>

      {dataError && (
        <div className="bg-[#fee2e2] border-2 border-[#c83232] p-4 text-sm font-bold text-[#991b1b]">
          {dataError}
        </div>
      )}

      {/* TAB 1: REKAP NILAI & KEJUJURAN */}
      {activeTab === 'rekap' && (
        <div className="space-y-6">
          {/* KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="pixel-panel bg-white p-4">
              <div className="text-xs font-bold text-[#525763]">Total Sesi Ujian</div>
              <div className="font-mono-num text-3xl font-extrabold text-[#181a1f] mt-1">
                {kpis.total}
              </div>
            </div>
            <div className="pixel-panel bg-white p-4">
              <div className="text-xs font-bold text-[#525763]">Rata-Rata Nilai</div>
              <div className="font-mono-num text-3xl font-extrabold text-[#3b8526] mt-1">
                {kpis.avg}
              </div>
            </div>
            <div className="pixel-panel bg-white p-4">
              <div className="text-xs font-bold text-[#525763]">Siap Ujian Besok</div>
              <div className="font-mono-num text-3xl font-extrabold text-[#181a1f] mt-1">
                {kpis.readyCount}
              </div>
            </div>
            <div className="pixel-panel bg-white p-4">
              <div className="text-xs font-bold text-[#525763]">Catatan Kecurangan</div>
              <div
                className={`font-mono-num text-3xl font-extrabold mt-1 ${
                  kpis.totalViolations > 0 ? 'text-[#c83232]' : 'text-[#3b8526]'
                }`}
              >
                {kpis.totalViolations}
              </div>
            </div>
          </div>

          {/* Charts: Subject Averages Bar Chart & Score Trend Line Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bar Chart: Rata-Rata Mapel */}
            <div className="pixel-panel bg-white p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-extrabold text-[#181a1f]">
                  Grafik Rata-Rata Nilai per Mapel
                </h2>
                <span className="text-xs font-mono-num text-[#525763]">Skala 0–100</span>
              </div>
              <div className="w-full overflow-x-auto">
                <svg viewBox="0 0 560 220" className="w-full h-52" role="img" aria-label="Grafik Rata-rata Nilai per Mapel">
                  {/* Horizontal Grid Lines */}
                  {[0, 25, 50, 75, 100].map((tick) => {
                    const y = 175 - (tick / 100) * 145;
                    return (
                      <g key={tick}>
                        <line x1="36" y1={y} x2="545" y2={y} stroke="#e5dfd0" strokeWidth="1" />
                        <text
                          x="28"
                          y={y + 4}
                          textAnchor="end"
                          fontSize="10"
                          fill="#525763"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {tick}
                        </text>
                      </g>
                    );
                  })}

                  {subjectAverages.map((item, idx) => {
                    const count = Math.max(1, subjectAverages.length);
                    const chartSpan = 496;
                    const step = chartSpan / count;
                    const barW = Math.min(40, Math.floor(step * 0.68));
                    const x = 44 + idx * step + (step - barW) / 2;
                    const barH = Math.max(2, (item.avg / 100) * 145);
                    const y = 175 - barH;
                    return (
                      <g key={item.id}>
                        <rect
                          x={x}
                          y={item.count > 0 ? y : 173}
                          width={barW}
                          height={item.count > 0 ? barH : 2}
                          fill={item.count > 0 ? item.color : '#cbd5e1'}
                          stroke="#181a1f"
                          strokeWidth="1.5"
                        />
                        {item.count > 0 && (
                          <text
                            x={x + barW / 2}
                            y={y - 6}
                            textAnchor="middle"
                            fontSize="10"
                            fontWeight="bold"
                            fill="#181a1f"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {item.avg}
                          </text>
                        )}
                        <text
                          x={x + barW / 2}
                          y="196"
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="bold"
                          fill="#1c1e24"
                        >
                          {item.label.slice(0, 6)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Line Chart: Tren Nilai */}
            <div className="pixel-panel bg-white p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-extrabold text-[#181a1f]">
                  Tren Nilai Sesi Terbaru
                </h2>
                <span className="text-xs font-mono-num text-[#525763]">
                  {trendPoints.length} Sesi Terakhir
                </span>
              </div>
              {trendPoints.length === 0 ? (
                <div className="h-52 flex items-center justify-center text-sm text-[#525763]">
                  Belum ada data tren untuk filter ini.
                </div>
              ) : (
                <svg viewBox="0 0 560 220" className="w-full h-52" role="img" aria-label="Tren Nilai Ujian Siswa">
                  {[0, 25, 50, 75, 100].map((tick) => {
                    const y = 175 - (tick / 100) * 145;
                    return (
                      <g key={tick}>
                        <line x1="36" y1={y} x2="545" y2={y} stroke="#e5dfd0" strokeWidth="1" />
                        <text
                          x="28"
                          y={y + 4}
                          textAnchor="end"
                          fontSize="10"
                          fill="#525763"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {tick}
                        </text>
                      </g>
                    );
                  })}
                  {trendPoints.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#3b8526"
                      strokeWidth="3"
                      points={trendPoints
                        .map((pt, idx) => {
                          const x =
                            55 + (idx / Math.max(1, trendPoints.length - 1)) * 475;
                          const y = 175 - (pt.score / 100) * 145;
                          return `${x},${y}`;
                        })
                        .join(' ')}
                    />
                  )}
                  {trendPoints.map((pt, idx) => {
                    const x =
                      trendPoints.length === 1
                        ? 280
                        : 55 + (idx / (trendPoints.length - 1)) * 475;
                    const y = 175 - (pt.score / 100) * 145;
                    return (
                      <g key={pt.sessionId}>
                        <rect
                          x={x - 5}
                          y={y - 5}
                          width="10"
                          height="10"
                          fill={pt.violationCount > 0 ? '#c83232' : '#ffd84d'}
                          stroke="#181a1f"
                          strokeWidth="2"
                        />
                        <text
                          x={x}
                          y={y - 10}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="bold"
                          fill="#181a1f"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {pt.score}
                        </text>
                        <text
                          x={x}
                          y="196"
                          textAnchor="middle"
                          fontSize="9"
                          fill="#525763"
                        >
                          {pt.studentName.split(' ')[0].slice(0, 7)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>
          </div>

          {/* Filter & Export Toolbar */}
          <div className="pixel-panel bg-white p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div>
              <label className="block text-xs font-bold text-[#525763] mb-1">
                Cari Nama Siswa
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#525763] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Nama siswa..."
                  className="w-full pl-9 pr-3 py-2 text-xs font-semibold bg-[#f9f7f2] border-2 border-[#2b2e36]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#525763] mb-1">
                Filter Mapel
              </label>
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold bg-[#f9f7f2] border-2 border-[#2b2e36]"
              >
                <option value="all">Semua Mapel</option>
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#525763] mb-1">
                Filter Tanggal
              </label>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold bg-[#f9f7f2] border-2 border-[#2b2e36]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#525763] mb-1">
                Kesiapan Ujian Besok
              </label>
              <select
                value={readinessFilter}
                onChange={(e) => setReadinessFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold bg-[#f9f7f2] border-2 border-[#2b2e36]"
              >
                <option value="all">Semua Status</option>
                <option value="Sudah Siap Ujian Besok">Sudah Siap Ujian Besok</option>
                <option value="Nilai Cukup, Jaga Kejujuran Besok">
                  Nilai Cukup, Jaga Kejujuran Besok
                </option>
                <option value="Harus Belajar Lagi">Harus Belajar Lagi</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="btn-block-emerald py-2.5 px-4 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor CSV</span>
            </button>
          </div>

          {/* Data Table */}
          <div className="pixel-panel bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#181a1f] text-[#ffd84d] border-b-2 border-[#2b2e36]">
                    <th className="p-3.5 font-extrabold">Nama Siswa (Kelas 4)</th>
                    <th className="p-3.5 font-extrabold">Mapel</th>
                    <th className="p-3.5 font-extrabold">Nilai</th>
                    <th className="p-3.5 font-extrabold">Percobaan</th>
                    <th className="p-3.5 font-extrabold">Keterangan Kesiapan Besok</th>
                    <th className="p-3.5 font-extrabold">Catatan Kejujuran</th>
                    <th className="p-3.5 font-extrabold">Waktu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5dfd0]">
                  {filteredSubmissions.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-[#525763] font-semibold">
                        Tidak ada data ujian yang cocok dengan filter saat ini.
                      </td>
                    </tr>
                  ) : (
                    filteredSubmissions.map((s) => (
                      <tr key={s.sessionId} className="hover:bg-[#f9f7f2]">
                        <td className="p-3.5 font-bold text-[#181a1f]">
                          <div>{s.studentName}</div>
                          <div className="text-xs font-mono-num text-[#525763]">{s.grade}</div>
                        </td>
                        <td className="p-3.5 font-semibold text-[#1c1e24]">
                          <div>{s.subjectName}</div>
                          <div className="text-xs text-[#525763]">
                            {s.mode === 'simulasi' ? 'Simulasi 30' : 'Latihan 10'}
                          </div>
                        </td>
                        <td className="p-3.5 font-mono-num">
                          <span
                            className={`font-extrabold text-base ${
                              s.score >= 75
                                ? 'text-[#3b8526]'
                                : s.score >= 65
                                  ? 'text-[#b45309]'
                                  : 'text-[#c83232]'
                            }`}
                          >
                            {s.score}
                          </span>
                          <div className="text-xs text-[#525763]">
                            {s.correctCount}/{s.totalQuestions} benar
                          </div>
                        </td>
                        <td className="p-3.5 font-mono-num font-bold text-[#181a1f]">
                          Ke-{s.attemptNumber}
                        </td>
                        <td className="p-3.5 font-bold text-xs">
                          <span
                            className={
                              s.readinessStatus === 'Sudah Siap Ujian Besok'
                                ? 'text-[#1e4d12]'
                                : s.readinessStatus === 'Nilai Cukup, Jaga Kejujuran Besok'
                                  ? 'text-[#92400e]'
                                  : 'text-[#991b1b]'
                            }
                          >
                            {s.readinessStatus}
                          </span>
                        </td>
                        <td className="p-3.5 text-xs">
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-bold ${
                                s.violationCount === 0 ? 'text-[#3b8526]' : 'text-[#c83232]'
                              }`}
                            >
                              {s.honestySummary}
                            </span>
                            {s.violations.length > 0 && (
                              <button
                                type="button"
                                onClick={() => setInspectViolationSub(s)}
                                className="px-2 py-1 bg-[#fee2e2] border border-[#c83232] text-[#991b1b] font-bold inline-flex items-center gap-1"
                              >
                                <Eye className="w-3 h-3" />
                                <span>Log</span>
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="p-3.5 font-mono-num text-xs text-[#525763]">
                          {new Date(s.submittedAt).toLocaleString('id-ID', {
                            dateStyle: 'short',
                            timeStyle: 'short',
                          })}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: OAUTH GURU DRIVE SYNC */}
      {activeTab === 'oauth' && (
        <div className="pixel-panel bg-white p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b-2 border-[#e5dfd0] pb-4">
            <h2 className="text-xl font-extrabold text-[#181a1f]">
              Sinkronisasi Google Drive via Login Guru (1 Folder → Spreadsheet per Mapel)
            </h2>
            <p className="text-sm text-[#525763] leading-relaxed">
              Mode ini membuat folder <strong>SAS Pintar - MauPintar Kelas 4</strong> di Google Drive Anda dan menuliskan 1 Google Spreadsheet untuk setiap mata pelajaran, otomatis terurut A–Z berdasarkan Nama Siswa dan anti-duplikat berdasarkan ID Sesi. Token akses hanya disimpan di memori peramban sementara.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 bg-[#f9f7f2] border-2 border-[#2b2e36] p-5">
            {!googleUser || !googleAccessToken ? (
              <div className="space-y-2">
                <div className="text-sm font-bold text-[#181a1f]">
                  Belum terhubung dengan akun Google Drive Guru
                </div>
                <button
                  type="button"
                  disabled={googleSigningIn}
                  onClick={handleGoogleLogin}
                  className="gsi-material-button"
                >
                  <div className="gsi-material-button-content-wrapper">
                    <div className="gsi-material-button-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                      </svg>
                    </div>
                    <span>{googleSigningIn ? 'Menghubungkan...' : 'Sign in with Google'}</span>
                  </div>
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#3b8526]">Terhubung ke Google Drive</div>
                  <div className="text-sm font-extrabold text-[#181a1f]">
                    {googleUser.displayName || 'Akun Guru'} ({googleUser.email})
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowDriveConfirmModal(true)}
                    disabled={submissions.length === 0 || driveSyncing}
                    className="btn-block-emerald px-5 py-2.5 text-sm font-extrabold inline-flex items-center gap-2"
                  >
                    <CloudUpload className="w-4 h-4" />
                    <span>Sinkronkan {submissions.length} Data ke Drive</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => signOutGoogleWorkspace()}
                    className="btn-block-stone px-4 py-2.5 text-xs font-bold"
                  >
                    Putuskan Google
                  </button>
                </div>
              </>
            )}
          </div>

          {googleError && (
            <div className="bg-[#fee2e2] border-2 border-[#c83232] p-4 text-sm font-bold text-[#991b1b]">
              {googleError}
            </div>
          )}

          {driveSyncResult && (
            <div className="bg-[#eef7eb] border-2 border-[#3b8526] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-[#1e4d12]">
                  Sinkronisasi Berhasil ke Folder: {driveSyncResult.folderName}
                </h3>
                <a
                  href={`https://drive.google.com/drive/folders/${driveSyncResult.folderId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-extrabold text-[#3b8526] underline inline-flex items-center gap-1"
                >
                  <span>Buka Folder Drive</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {driveSyncResult.spreadsheetsUpdated.map((f) => (
                  <a
                    key={f.fileId}
                    href={`https://docs.google.com/spreadsheets/d/${f.fileId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white border-2 border-[#2b2e36] p-3 flex items-center justify-between gap-2 hover:bg-[#f9f7f2]"
                  >
                    <div>
                      <div className="text-xs font-extrabold text-[#181a1f]">{f.fileName}</div>
                      <div className="text-xs text-[#525763] font-mono-num">
                        {f.rowCount} baris (urut A–Z)
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#3b8526] shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PENGATURAN 24 JAM & DIAGNOSTIK ENV */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          {/* Diagnostics Grid */}
          <section className="pixel-panel bg-white p-6 space-y-4">
            <div className="flex items-center gap-2 border-b-2 border-[#e5dfd0] pb-3">
              <Server className="w-5 h-5 text-[#3b8526]" />
              <h2 className="text-lg font-extrabold text-[#181a1f]">
                Diagnostik Environment Variables (Vercel / Netlify / Node)
              </h2>
            </div>

            {diagnostics ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4 space-y-1">
                  <div className="font-bold text-[#525763]">Runtime Aktif</div>
                  <div className="font-mono-num text-sm font-extrabold text-[#181a1f]">
                    {diagnostics.runtime}
                  </div>
                </div>
                <div className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4 space-y-1">
                  <div className="font-bold text-[#525763]">TEACHER_PASSCODE</div>
                  <div
                    className={`font-mono-num text-sm font-extrabold ${
                      diagnostics.teacherPasscodeConfigured || diagnostics.teacherClaimedLocal
                        ? 'text-[#3b8526]'
                        : 'text-[#c83232]'
                    }`}
                  >
                    {diagnostics.teacherPasscodeConfigured
                      ? 'Aktif (Environment Variable)'
                      : diagnostics.teacherClaimedLocal
                        ? 'Aktif (Klaim Lokal)'
                        : 'Belum Diatur'}
                  </div>
                </div>
                <div className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4 space-y-1">
                  <div className="font-bold text-[#525763]">APPS_SCRIPT_URL (Mode 24 Jam)</div>
                  <div
                    className={`font-mono-num text-sm font-extrabold ${
                      diagnostics.appsScriptConfigured ? 'text-[#3b8526]' : 'text-[#b45309]'
                    }`}
                  >
                    {diagnostics.appsScriptConfigured
                      ? `Aktif (${diagnostics.appsScriptHost})`
                      : 'Belum Diatur'}
                  </div>
                </div>
                <div className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4 space-y-1">
                  <div className="font-bold text-[#525763]">GOOGLE_SERVICE_ACCOUNT_JSON</div>
                  <div
                    className={`font-mono-num text-sm font-extrabold ${
                      diagnostics.serviceAccountConfigured ? 'text-[#3b8526]' : 'text-[#525763]'
                    }`}
                  >
                    {diagnostics.serviceAccountConfigured ? 'Terpasang' : 'Opsional (Kosong)'}
                  </div>
                </div>
                <div className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4 space-y-1">
                  <div className="font-bold text-[#525763]">GOOGLE_DRIVE_FOLDER_ID</div>
                  <div
                    className={`font-mono-num text-sm font-extrabold ${
                      diagnostics.driveFolderConfigured ? 'text-[#3b8526]' : 'text-[#525763]'
                    }`}
                  >
                    {diagnostics.driveFolderConfigured ? 'Terpasang' : 'Opsional (Kosong)'}
                  </div>
                </div>
                <div className="bg-[#f9f7f2] border-2 border-[#2b2e36] p-4 space-y-1">
                  <div className="font-bold text-[#525763]">Data Tersimpan di Server</div>
                  <div className="font-mono-num text-sm font-extrabold text-[#181a1f]">
                    {diagnostics.submissionCount} Sesi
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[#525763]">Memuat diagnostik...</p>
            )}

            {/* Connection & Write Test Controls */}
            <div className="pt-4 border-t-2 border-[#e5dfd0] space-y-3">
              <div className="text-sm font-extrabold text-[#181a1f]">
                Uji Koneksi Mode 24 Jam ke Google Apps Script / Service Account
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="url"
                  value={customScriptUrl}
                  onChange={(e) => setCustomScriptUrl(e.target.value)}
                  placeholder="Opsional: tempel URL https://script.google.com/macros/s/.../exec untuk uji sebelum pasang di Env"
                  className="flex-1 px-3.5 py-2.5 text-xs font-mono-num bg-[#f9f7f2] border-2 border-[#2b2e36]"
                />
                <button
                  type="button"
                  disabled={testLoading}
                  onClick={() => handleRunTest('test-connection')}
                  className="btn-block-stone px-4 py-2.5 text-xs font-extrabold whitespace-nowrap"
                >
                  Uji Koneksi (Cek JSON)
                </button>
                <button
                  type="button"
                  disabled={testLoading}
                  onClick={() => handleRunTest('test-write')}
                  className="btn-block-emerald px-4 py-2.5 text-xs font-extrabold whitespace-nowrap"
                >
                  Kirim Tes Tulis ke Drive
                </button>
              </div>
              {testOutput && (
                <pre className="bg-[#181a1f] text-[#ffd84d] p-4 text-xs font-mono-num overflow-x-auto border-2 border-[#2b2e36]">
                  {testOutput}
                </pre>
              )}
            </div>
          </section>

          {/* Copy-Ready Google Apps Script Code */}
          <section className="pixel-panel bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-[#181a1f]">
                  Kode Google Apps Script Web App Terbaru (Siap Salin)
                </h2>
                <p className="text-xs text-[#525763]">
                  Deploy sebagai Web App (Execute as: Me, Who has access: Anyone), lalu masukkan URL-nya ke Environment Variable <code className="font-mono-num font-bold">APPS_SCRIPT_URL</code>.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyAppsScript}
                className="btn-block-gold px-4 py-2.5 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                {copiedScript ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedScript ? 'Tersalin!' : 'Salin Kode Apps Script'}</span>
              </button>
            </div>

            <pre className="bg-[#181a1f] text-slate-100 p-4 text-xs font-mono-num overflow-x-auto max-h-96 border-2 border-[#2b2e36]">
              {APPS_SCRIPT_WEB_APP_CODE}
            </pre>
          </section>
        </div>
      )}

      {/* Modal: Detail Log Pelanggaran Kejujuran */}
      {inspectViolationSub && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="pixel-panel bg-white max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b-2 border-[#e5dfd0] pb-3">
              <div className="flex items-center gap-2 text-[#991b1b] font-extrabold">
                <AlertTriangle className="w-5 h-5" />
                <span>Detail Catatan Kejujuran</span>
              </div>
              <button
                type="button"
                onClick={() => setInspectViolationSub(null)}
                className="text-[#525763] hover:text-[#181a1f]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-sm font-bold text-[#181a1f]">
              {inspectViolationSub.studentName} — {inspectViolationSub.subjectName}
            </div>
            <ul className="space-y-2 max-h-64 overflow-y-auto text-xs font-mono-num">
              {inspectViolationSub.violations.map((v, idx) => (
                <li key={idx} className="p-2.5 bg-[#fff5f5] border border-[#c83232] text-[#7f1d1d]">
                  <strong>[{v.time}] {v.type}</strong>
                  {v.detail ? <div className="mt-0.5 text-[#525763]">{v.detail}</div> : null}
                </li>
              ))}
            </ul>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setInspectViolationSub(null)}
                className="btn-block-stone px-4 py-2 text-xs font-bold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Confirmation Modal before Creating/Writing Drive Folder & Spreadsheets */}
      {showDriveConfirmModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="pixel-panel bg-white max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b-2 border-[#e5dfd0] pb-3">
              <h3 className="text-base font-extrabold text-[#181a1f]">
                Konfirmasi Penulisan ke Google Drive
              </h3>
              <button
                type="button"
                onClick={() => setShowDriveConfirmModal(false)}
                className="text-[#525763] hover:text-[#181a1f]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#1c1e24] leading-relaxed">
              Aplikasi akan membuat atau memperbarui folder{' '}
              <strong>&quot;SAS Pintar - MauPintar Kelas 4&quot;</strong> di Google Drive Anda beserta Spreadsheet berikut (urut A–Z berdasarkan Nama Siswa &amp; anti-duplikat ID Sesi):
            </p>
            <ul className="max-h-48 overflow-y-auto bg-[#f9f7f2] border-2 border-[#2b2e36] p-3 space-y-1.5 text-xs">
              {groupedPreview.map(([subjName, count]) => (
                <li key={subjName} className="flex items-center justify-between font-semibold">
                  <span>Nilai SAS Kelas 4 - {subjName}</span>
                  <span className="font-mono-num text-[#3b8526]">{count} siswa/sesi</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={driveSyncing}
                onClick={() => setShowDriveConfirmModal(false)}
                className="btn-block-stone px-4 py-2.5 text-xs font-bold"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={driveSyncing}
                onClick={handleConfirmOAuthSync}
                className="btn-block-emerald px-5 py-2.5 text-xs font-extrabold"
              >
                {driveSyncing ? 'Menyinkronkan...' : 'Konfirmasi & Tulis ke Drive'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
