import express, { NextFunction, Request, Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export interface CheatViolation {
  time: string;
  type: string;
  detail: string;
}

export interface ExamSubmissionRecord {
  sessionId: string;
  studentName: string;
  grade: string;
  subjectId: string;
  subjectName: string;
  mode: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  attemptNumber: number;
  readinessStatus: string;
  violationCount: number;
  violations: CheatViolation[];
  honestySummary: string;
  durationSeconds: number;
  submittedAt: string;
}

interface StoredTeacherAuth {
  salt: string;
  hash: string;
  claimedAt: string;
}

const VALID_SUBJECTS = new Set([
  'bindo',
  'bing',
  'bjawa',
  'btq',
  'ipas',
  'mtk',
  'pai',
  'pjok',
  'pkn',
  'seni',
]);
const DRIVE_FOLDER_NAME = 'SAS Pintar - MauPintar Kelas 4';
const SHEET_HEADERS = [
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
  'Log Pelanggaran',
  'Waktu Selesai',
  'ID Sesi',
];

// Ephemeral fallback secret in memory if SESSION_SECRET env var is unset
const EPHEMERAL_SESSION_SECRET = crypto.randomBytes(32).toString('hex');

function getSessionSecret(): string {
  const envSecret = process.env.SESSION_SECRET?.trim();
  return envSecret && envSecret.length >= 16 ? envSecret : EPHEMERAL_SESSION_SECRET;
}

function getDataDir(): string {
  const candidates = [
    path.resolve(process.cwd(), 'data'),
    path.resolve('/var/task/data'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(dir)) return dir;
  }
  return candidates[0];
}

function getSubmissionsFilePath(): string {
  return path.resolve(getDataDir(), 'submissions.json');
}

function getTeacherAuthFilePath(): string {
  return path.resolve(getDataDir(), 'teacher-auth.json');
}

let memorySubmissionsCache: ExamSubmissionRecord[] | null = null;
let memoryTeacherAuth: StoredTeacherAuth | null = null;

function loadSubmissionsFromDisk(): ExamSubmissionRecord[] {
  if (memorySubmissionsCache) {
    return [...memorySubmissionsCache];
  }
  const filePath = getSubmissionsFilePath();
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        memorySubmissionsCache = parsed;
        return [...parsed];
      }
    }
  } catch {
    // Fallback to empty in-memory array
  }
  memorySubmissionsCache = [];
  return [];
}

function saveSubmissionRecord(record: ExamSubmissionRecord): { savedToDisk: boolean; list: ExamSubmissionRecord[] } {
  const existing = loadSubmissionsFromDisk();
  const idx = existing.findIndex((item) => item.sessionId === record.sessionId);
  if (idx >= 0) {
    existing[idx] = record;
  } else {
    existing.unshift(record);
  }
  memorySubmissionsCache = existing;

  let savedToDisk = false;
  try {
    const dir = getDataDir();
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(getSubmissionsFilePath(), JSON.stringify(existing, null, 2), 'utf8');
    savedToDisk = true;
  } catch {
    // Read-only filesystem in Vercel/Netlify serverless is expected; in-memory cache + Drive persists
    savedToDisk = false;
  }
  return { savedToDisk, list: existing };
}

function mergeSubmissions(base: ExamSubmissionRecord[], incoming: ExamSubmissionRecord[]): ExamSubmissionRecord[] {
  const map = new Map<string, ExamSubmissionRecord>();
  for (const item of base) {
    if (item && item.sessionId) map.set(item.sessionId, item);
  }
  for (const item of incoming) {
    if (item && item.sessionId) map.set(item.sessionId, item);
  }
  return Array.from(map.values()).sort(
    (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  );
}

function readClaimedTeacherAuth(): StoredTeacherAuth | null {
  if (memoryTeacherAuth) return memoryTeacherAuth;
  try {
    const authPath = getTeacherAuthFilePath();
    if (fs.existsSync(authPath)) {
      const parsed = JSON.parse(fs.readFileSync(authPath, 'utf8'));
      if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
        memoryTeacherAuth = parsed;
        return parsed;
      }
    }
  } catch {
    // Ignore read error
  }
  return null;
}

function writeClaimedTeacherAuth(auth: StoredTeacherAuth): boolean {
  memoryTeacherAuth = auth;
  try {
    const dir = getDataDir();
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(getTeacherAuthFilePath(), JSON.stringify(auth, null, 2), 'utf8');
    return true;
  } catch {
    return false;
  }
}

function constantTimeCompareStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function verifyPasscodeAgainstServer(passcode: string): boolean {
  const envPass = process.env.TEACHER_PASSCODE?.trim();
  if (envPass) {
    return constantTimeCompareStrings(passcode, envPass);
  }
  const claimed = readClaimedTeacherAuth();
  if (!claimed) return false;
  try {
    const derived = crypto.scryptSync(passcode, claimed.salt, 64);
    const stored = Buffer.from(claimed.hash, 'hex');
    if (derived.length !== stored.length) return false;
    return crypto.timingSafeEqual(derived, stored);
  } catch {
    return false;
  }
}

function issueTeacherToken(): { token: string; expiresIn: number } {
  const expiresIn = 60 * 60 * 12; // 12 hours
  const payload = {
    role: 'teacher',
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + expiresIn,
    jti: crypto.randomBytes(12).toString('hex'),
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
  return { token: `${encodedPayload}.${sig}`, expiresIn };
}

function verifyTeacherToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encodedPayload, sig] = parts;
  if (!encodedPayload || !sig) return false;
  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    if (decoded.role !== 'teacher') return false;
    if (typeof decoded.exp !== 'number' || decoded.exp < Math.floor(Date.now() / 1000)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function requireTeacherAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ ok: false, error: 'Akses ditolak. Masuk sebagai guru terlebih dahulu.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!token || !verifyTeacherToken(token)) {
    res.status(401).json({ ok: false, error: 'Sesi guru tidak valid atau sudah kedaluwarsa.' });
    return;
  }
  next();
}

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '::1' ||
    lower === '0.0.0.0' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  if (/^127\./.test(lower)) return true;
  if (/^10\./.test(lower)) return true;
  if (/^192\.168\./.test(lower)) return true;
  if (/^169\.254\./.test(lower)) return true;
  const m172 = lower.match(/^172\.(\d+)\./);
  if (m172 && Number(m172[1]) >= 16 && Number(m172[1]) <= 31) return true;
  return false;
}

export function validateAppsScriptUrl(rawUrl: string): { valid: boolean; url?: URL; reason?: string } {
  try {
    const trimmed = rawUrl.trim();
    if (!trimmed) return { valid: false, reason: 'URL Apps Script kosong.' };
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return { valid: false, reason: 'URL Apps Script harus menggunakan protokol HTTPS publik.' };
    }
    if (isPrivateOrLoopbackHost(parsed.hostname)) {
      return { valid: false, reason: 'Host privat/lokal tidak diperbolehkan.' };
    }
    const allowedHosts = new Set(['script.google.com', 'script.googleusercontent.com']);
    if (!allowedHosts.has(parsed.hostname.toLowerCase())) {
      return {
        valid: false,
        reason: 'Host harus berasal dari domain resmi Google Apps Script (script.google.com).',
      };
    }
    return { valid: true, url: parsed };
  } catch {
    return { valid: false, reason: 'Format URL tidak valid.' };
  }
}

async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 20000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...options,
      redirect: 'follow',
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function parseJsonOrHtmlError(response: globalThis.Response): Promise<{ ok: boolean; data?: Record<string, unknown>; error?: string }> {
  const text = await response.text();
  const trimmed = text.trim();
  if (trimmed.startsWith('<')) {
    return {
      ok: false,
      error:
        'Google Apps Script mengembalikan halaman HTML/login alih-alih JSON. Pastikan Web App di-deploy dengan akses "Anyone" (Siapa saja).',
    };
  }
  try {
    const parsed = JSON.parse(trimmed);
    return { ok: response.ok, data: parsed };
  } catch {
    return {
      ok: false,
      error: `Respons bukan JSON valid (HTTP ${response.status}).`,
    };
  }
}

interface ServiceAccountCreds {
  client_email: string;
  private_key: string;
  token_uri?: string;
}

function parseServiceAccountCreds(): ServiceAccountCreds | null {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.client_email && parsed?.private_key) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

async function mintServiceAccountAccessToken(creds: ServiceAccountCreds): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const claim = Buffer.from(
    JSON.stringify({
      iss: creds.client_email,
      scope: 'https://www.googleapis.com/auth/drive https://www.googleapis.com/auth/spreadsheets',
      aud: creds.token_uri || 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  ).toString('base64url');

  const sign = crypto.createSign('RSA-SHA256');
  sign.update(`${header}.${claim}`);
  sign.end();
  const signature = sign.sign(creds.private_key).toString('base64url');
  const assertion = `${header}.${claim}.${signature}`;

  const tokenRes = await fetchWithTimeout(creds.token_uri || 'https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }).toString(),
  });
  const tokenJson = (await tokenRes.json()) as { access_token?: string; error_description?: string };
  if (!tokenRes.ok || !tokenJson.access_token) {
    throw new Error(tokenJson.error_description || 'Gagal mendapatkan token Service Account.');
  }
  return tokenJson.access_token;
}

async function syncViaServiceAccount(record: ExamSubmissionRecord): Promise<{ ok: boolean; message: string }> {
  const creds = parseServiceAccountCreds();
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID?.trim();
  if (!creds || !folderId) {
    return { ok: false, message: 'Service Account atau Folder ID belum diatur.' };
  }

  const accessToken = await mintServiceAccountAccessToken(creds);
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  };

  const sheetTitle = `Nilai SAS Kelas 4 - ${record.subjectName}`;
  const query = encodeURIComponent(
    `name = '${sheetTitle.replace(/'/g, "\\'")}' and '${folderId.replace(/'/g, "\\'")}' in parents and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false`
  );
  const searchRes = await fetchWithTimeout(
    `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)`,
    { headers }
  );
  const searchData = (await searchRes.json()) as { files?: { id: string; name: string }[] };
  let fileId = searchData.files?.[0]?.id;

  if (!fileId) {
    const createRes = await fetchWithTimeout('https://www.googleapis.com/drive/v3/files', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        name: sheetTitle,
        mimeType: 'application/vnd.google-apps.spreadsheet',
        parents: [folderId],
      }),
    });
    const created = (await createRes.json()) as { id?: string; error?: { message?: string } };
    if (!createRes.ok || !created.id) {
      throw new Error(created.error?.message || 'Gagal membuat Spreadsheet mapel di Drive.');
    }
    fileId = created.id;
  }

  const metaRes = await fetchWithTimeout(
    `https://sheets.googleapis.com/v4/spreadsheets/${fileId}?fields=sheets.properties.title`,
    { headers }
  );
  const metaJson = (await metaRes.json()) as { sheets?: { properties?: { title?: string } }[] };
  const tabName = metaJson.sheets?.[0]?.properties?.title || 'Sheet1';
  const escapedTab = `'${tabName.replace(/'/g, "''")}'`;

  const existingRes = await fetchWithTimeout(
    `https://sheets.googleapis.com/v4/spreadsheets/${fileId}/values/${encodeURIComponent(`${escapedTab}!A1:N2000`)}`,
    { headers }
  );
  const existingJson = (await existingRes.json()) as { values?: string[][] };
  const existingValues = Array.isArray(existingJson.values) ? existingJson.values : [];

  const rowBySession = new Map<string, (string | number)[]>();
  for (let i = 1; i < existingValues.length; i++) {
    const row = existingValues[i];
    const sid = String(row[13] || '').trim();
    if (sid) rowBySession.set(sid, row);
  }

  const violationLog =
    record.violations.length === 0
      ? '-'
      : record.violations.map((v) => `[${v.time}] ${v.type}`).join('; ');

  rowBySession.set(record.sessionId, [
    record.studentName,
    record.grade,
    record.subjectName,
    record.mode === 'simulasi' ? 'Simulasi Penuh' : 'Latihan Cepat',
    record.score,
    record.correctCount,
    record.wrongCount,
    record.totalQuestions,
    record.attemptNumber,
    record.readinessStatus,
    record.honestySummary,
    violationLog,
    new Date(record.submittedAt).toLocaleString('id-ID'),
    record.sessionId,
  ]);

  const sortedRows = Array.from(rowBySession.values()).sort((a, b) => {
    const cmp = String(a[0] || '').localeCompare(String(b[0] || ''), 'id', { sensitivity: 'base' });
    if (cmp !== 0) return cmp;
    return Number(a[8] || 0) - Number(b[8] || 0);
  });

  await fetchWithTimeout(
    `https://sheets.googleapis.com/v4/spreadsheets/${fileId}/values/${encodeURIComponent(`${escapedTab}!A1:N2000`)}:clear`,
    { method: 'POST', headers, body: '{}' }
  );

  await fetchWithTimeout(
    `https://sheets.googleapis.com/v4/spreadsheets/${fileId}/values/${encodeURIComponent(`${escapedTab}!A1`)}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        range: `${escapedTab}!A1`,
        majorDimension: 'ROWS',
        values: [SHEET_HEADERS, ...sortedRows],
      }),
    }
  );

  return { ok: true, message: `Tersinkron ke Drive (${sheetTitle}).` };
}

async function fetchRemoteSubmissionsFromDrive(): Promise<ExamSubmissionRecord[]> {
  const appsScriptUrl = process.env.APPS_SCRIPT_URL?.trim();
  if (appsScriptUrl) {
    const check = validateAppsScriptUrl(appsScriptUrl);
    if (check.valid && check.url) {
      try {
        const listUrl = new URL(check.url.toString());
        listUrl.searchParams.set('action', 'list');
        const res = await fetchWithTimeout(listUrl.toString(), { method: 'GET' }, 20000);
        const parsed = await parseJsonOrHtmlError(res);
        if (parsed.ok && parsed.data && Array.isArray(parsed.data.submissions)) {
          return parsed.data.submissions as ExamSubmissionRecord[];
        }
      } catch {
        // Fallback silently to local records
      }
    }
  }
  return [];
}

function detectRuntimeEnvironment(): string {
  if (process.env.VERCEL) return 'Vercel Serverless';
  if (process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME) return 'Netlify Functions';
  return 'Node.js Express Server';
}

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const envPass = Boolean(process.env.TEACHER_PASSCODE?.trim());
    const claimed = Boolean(readClaimedTeacherAuth());
    const appsScript = Boolean(process.env.APPS_SCRIPT_URL?.trim());
    const sa = Boolean(parseServiceAccountCreds());
    const folder = Boolean(process.env.GOOGLE_DRIVE_FOLDER_ID?.trim());

    res.json({
      ok: true,
      service: 'SAS Pintar - MauPintar Bimbingan Belajar API',
      runtime: detectRuntimeEnvironment(),
      timestamp: new Date().toISOString(),
      envStatus: {
        teacherPasscodeConfigured: envPass || claimed,
        appsScriptConfigured: appsScript,
        serviceAccountConfigured: sa,
        driveFolderConfigured: folder,
      },
    });
  });

  app.get('/api/teacher/status', (_req: Request, res: Response) => {
    const envPass = Boolean(process.env.TEACHER_PASSCODE?.trim());
    if (envPass) {
      res.json({ configured: true, mode: 'env' });
      return;
    }
    const claimed = readClaimedTeacherAuth();
    if (claimed) {
      res.json({ configured: true, mode: 'claimed' });
      return;
    }
    res.json({ configured: false, mode: 'setup-required' });
  });

  app.post('/api/teacher/setup', (req: Request, res: Response) => {
    if (process.env.TEACHER_PASSCODE?.trim() || readClaimedTeacherAuth()) {
      res.status(409).json({ ok: false, error: 'Sandi guru sudah dikonfigurasi sebelumnya.' });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 6 || passcode.length > 64) {
      res.status(400).json({ ok: false, error: 'Sandi minimal 6 karakter dan maksimal 64 karakter.' });
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
    writeClaimedTeacherAuth({ salt, hash, claimedAt: new Date().toISOString() });
    const { token, expiresIn } = issueTeacherToken();
    res.status(201).json({ ok: true, token, expiresIn });
  });

  app.post('/api/teacher/login', (req: Request, res: Response) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode) {
      res.status(401).json({ ok: false, error: 'Sandi guru wajib diisi.' });
      return;
    }
    const envPass = process.env.TEACHER_PASSCODE?.trim();
    const claimed = readClaimedTeacherAuth();
    if (!envPass && !claimed) {
      res.status(409).json({ ok: false, error: 'Sandi guru belum diatur.' });
      return;
    }
    if (!verifyPasscodeAgainstServer(passcode)) {
      res.status(401).json({ ok: false, error: 'Sandi guru salah.' });
      return;
    }
    const { token, expiresIn } = issueTeacherToken();
    res.json({ ok: true, token, expiresIn });
  });

  app.post('/api/submit-exam', async (req: Request, res: Response) => {
    const body = req.body || {};
    const studentName = typeof body.studentName === 'string' ? body.studentName.trim().slice(0, 80) : '';
    const subjectId = typeof body.subjectId === 'string' ? body.subjectId.trim() : '';
    const subjectName = typeof body.subjectName === 'string' ? body.subjectName.trim().slice(0, 60) : '';
    const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim().slice(0, 64) : '';
    const mode = body.mode === 'latihan' ? 'latihan' : 'simulasi';

    if (!studentName || !VALID_SUBJECTS.has(subjectId) || !sessionId) {
      res.status(400).json({ ok: false, error: 'Data pengumpulan ujian tidak lengkap atau tidak valid.' });
      return;
    }

    const totalQuestions = Math.max(1, Math.min(100, Number(body.totalQuestions) || 10));
    const correctCount = Math.max(0, Math.min(totalQuestions, Number(body.correctCount) || 0));
    const wrongCount = Math.max(0, totalQuestions - correctCount);
    const score = Math.max(0, Math.min(100, Math.round(Number(body.score) || 0)));
    const attemptNumber = Math.max(1, Math.min(999, Math.round(Number(body.attemptNumber) || 1)));
    const violations: CheatViolation[] = Array.isArray(body.violations)
      ? body.violations.slice(0, 50).map((v: unknown) => {
          const item = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>;
          return {
            time: String(item.time || '-').slice(0, 20),
            type: String(item.type || 'Pelanggaran').slice(0, 80),
            detail: String(item.detail || '').slice(0, 140),
          };
        })
      : [];
    const violationCount = Math.max(violations.length, Number(body.violationCount) || 0);
    const readinessStatus =
      typeof body.readinessStatus === 'string' && body.readinessStatus.trim()
        ? body.readinessStatus.trim().slice(0, 80)
        : score >= 75 && violationCount === 0
          ? 'Sudah Siap Ujian Besok'
          : (score >= 65 && score < 75) || (score >= 75 && violationCount > 0)
            ? 'Nilai Cukup, Jaga Kejujuran Besok'
            : 'Harus Belajar Lagi';

    const record: ExamSubmissionRecord = {
      sessionId,
      studentName,
      grade: 'Kelas 4',
      subjectId,
      subjectName: subjectName || subjectId.toUpperCase(),
      mode,
      totalQuestions,
      correctCount,
      wrongCount,
      score,
      attemptNumber,
      readinessStatus,
      violationCount,
      violations,
      honestySummary:
        violationCount === 0 ? 'Jujur (0 Pelanggaran)' : `${violationCount} Pelanggaran Tercatat`,
      durationSeconds: Math.max(0, Number(body.durationSeconds) || 0),
      submittedAt:
        typeof body.submittedAt === 'string' && !Number.isNaN(Date.parse(body.submittedAt))
          ? body.submittedAt
          : new Date().toISOString(),
    };

    const { savedToDisk } = saveSubmissionRecord(record);

    // 24-hour teacher-less Google Drive sync
    const driveSync: { attempted: boolean; ok: boolean; mode: string; message: string } = {
      attempted: false,
      ok: false,
      mode: 'none',
      message: 'Mode 24 jam Drive belum dikonfigurasi; tersimpan aman di server & kartu PNG lokal.',
    };

    const appsScriptUrl = process.env.APPS_SCRIPT_URL?.trim();
    if (appsScriptUrl) {
      const check = validateAppsScriptUrl(appsScriptUrl);
      if (check.valid && check.url) {
        driveSync.attempted = true;
        driveSync.mode = 'apps_script';
        try {
          const response = await fetchWithTimeout(
            check.url.toString(),
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ action: 'submit', submission: record }),
            },
            20000
          );
          const parsed = await parseJsonOrHtmlError(response);
          if (parsed.ok && parsed.data?.ok) {
            driveSync.ok = true;
            driveSync.message = 'Otomatis tersinkron ke Google Drive Guru (24 Jam).';
          } else {
            driveSync.message = parsed.error || String(parsed.data?.error || 'Gagal menulis ke Apps Script.');
          }
        } catch (err) {
          driveSync.message = err instanceof Error ? err.message : 'Timeout koneksi ke Apps Script.';
        }
      } else {
        driveSync.attempted = true;
        driveSync.mode = 'apps_script';
        driveSync.message = check.reason || 'URL Apps Script tidak valid.';
      }
    } else if (parseServiceAccountCreds() && process.env.GOOGLE_DRIVE_FOLDER_ID?.trim()) {
      driveSync.attempted = true;
      driveSync.mode = 'service_account';
      try {
        const saResult = await syncViaServiceAccount(record);
        driveSync.ok = saResult.ok;
        driveSync.message = saResult.message;
      } catch (err) {
        driveSync.message = err instanceof Error ? err.message : 'Gagal sinkronisasi Service Account.';
      }
    }

    res.status(201).json({
      ok: true,
      savedLocally: savedToDisk,
      submission: record,
      driveSync,
    });
  });

  app.get('/api/submissions', requireTeacherAuth, async (_req: Request, res: Response) => {
    const localList = loadSubmissionsFromDisk();
    const remoteList = await fetchRemoteSubmissionsFromDrive();
    const merged = mergeSubmissions(localList, remoteList);
    memorySubmissionsCache = merged;

    res.json({
      ok: true,
      submissions: merged,
      sourceStats: {
        localCount: localList.length,
        remoteDriveCount: remoteList.length,
        totalMerged: merged.length,
      },
    });
  });

  app.get('/api/teacher/diagnostics', requireTeacherAuth, (_req: Request, res: Response) => {
    const appsUrl = process.env.APPS_SCRIPT_URL?.trim() || '';
    let appsScriptHost: string | null = null;
    if (appsUrl) {
      const check = validateAppsScriptUrl(appsUrl);
      appsScriptHost = check.valid && check.url ? check.url.hostname : 'URL tidak valid';
    }
    const subs = loadSubmissionsFromDisk();

    res.json({
      ok: true,
      diagnostics: {
        runtime: detectRuntimeEnvironment(),
        teacherPasscodeConfigured: Boolean(process.env.TEACHER_PASSCODE?.trim()),
        teacherClaimedLocal: Boolean(readClaimedTeacherAuth()),
        appsScriptConfigured: Boolean(appsUrl),
        appsScriptHost,
        serviceAccountConfigured: Boolean(parseServiceAccountCreds()),
        driveFolderConfigured: Boolean(process.env.GOOGLE_DRIVE_FOLDER_ID?.trim()),
        submissionCount: subs.length,
        targetFolderName: DRIVE_FOLDER_NAME,
      },
    });
  });

  app.post('/api/teacher/drive/test-connection', requireTeacherAuth, async (req: Request, res: Response) => {
    const customUrl = typeof req.body?.customUrl === 'string' ? req.body.customUrl.trim() : '';
    const targetUrl = customUrl || process.env.APPS_SCRIPT_URL?.trim() || '';

    if (targetUrl) {
      const check = validateAppsScriptUrl(targetUrl);
      if (!check.valid || !check.url) {
        res.status(400).json({ ok: false, error: check.reason });
        return;
      }
      try {
        const pingUrl = new URL(check.url.toString());
        pingUrl.searchParams.set('action', 'ping');
        const response = await fetchWithTimeout(pingUrl.toString(), { method: 'GET' }, 20000);
        const parsed = await parseJsonOrHtmlError(response);
        if (!parsed.ok) {
          res.status(502).json({ ok: false, error: parsed.error, rawStatus: response.status });
          return;
        }
        res.json({ ok: true, mode: 'apps_script', response: parsed.data });
        return;
      } catch (err) {
        res.status(504).json({
          ok: false,
          error: err instanceof Error ? err.message : 'Koneksi ke Apps Script timeout.',
        });
        return;
      }
    }

    const creds = parseServiceAccountCreds();
    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID?.trim();
    if (creds && folderId) {
      try {
        const accessToken = await mintServiceAccountAccessToken(creds);
        const folderRes = await fetchWithTimeout(
          `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(folderId)}?fields=id,name,mimeType`,
          { headers: { Authorization: `Bearer ${accessToken}` } },
          20000
        );
        const folderData = await folderRes.json();
        if (!folderRes.ok) {
          res.status(502).json({ ok: false, error: 'Gagal membaca folder Drive.', detail: folderData });
          return;
        }
        res.json({ ok: true, mode: 'service_account', response: folderData });
        return;
      } catch (err) {
        res.status(502).json({ ok: false, error: err instanceof Error ? err.message : 'Error Service Account.' });
        return;
      }
    }

    res.status(400).json({
      ok: false,
      error: 'APPS_SCRIPT_URL maupun GOOGLE_SERVICE_ACCOUNT_JSON belum dikonfigurasi di Environment Variables.',
    });
  });

  app.post('/api/teacher/drive/test-write', requireTeacherAuth, async (req: Request, res: Response) => {
    const customUrl = typeof req.body?.customUrl === 'string' ? req.body.customUrl.trim() : '';
    const targetUrl = customUrl || process.env.APPS_SCRIPT_URL?.trim() || '';

    const testRecord: ExamSubmissionRecord = {
      sessionId: `test-write-${Date.now()}`,
      studentName: '[TES KONEKSI GURU]',
      grade: 'Kelas 4',
      subjectId: 'mtk',
      subjectName: 'Matematika',
      mode: 'latihan',
      totalQuestions: 10,
      correctCount: 10,
      wrongCount: 0,
      score: 100,
      attemptNumber: 1,
      readinessStatus: 'Sudah Siap Ujian Besok',
      violationCount: 0,
      violations: [],
      honestySummary: 'Jujur (0 Pelanggaran)',
      durationSeconds: 120,
      submittedAt: new Date().toISOString(),
    };

    if (targetUrl) {
      const check = validateAppsScriptUrl(targetUrl);
      if (!check.valid || !check.url) {
        res.status(400).json({ ok: false, error: check.reason });
        return;
      }
      try {
        const response = await fetchWithTimeout(
          check.url.toString(),
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'submit', submission: testRecord }),
          },
          20000
        );
        const parsed = await parseJsonOrHtmlError(response);
        if (!parsed.ok) {
          res.status(502).json({ ok: false, error: parsed.error });
          return;
        }
        res.json({ ok: true, mode: 'apps_script', response: parsed.data, testRecord });
        return;
      } catch (err) {
        res.status(504).json({ ok: false, error: err instanceof Error ? err.message : 'Timeout tes tulis.' });
        return;
      }
    }

    if (parseServiceAccountCreds() && process.env.GOOGLE_DRIVE_FOLDER_ID?.trim()) {
      try {
        const result = await syncViaServiceAccount(testRecord);
        res.json({ ok: true, mode: 'service_account', response: result, testRecord });
        return;
      } catch (err) {
        res.status(502).json({ ok: false, error: err instanceof Error ? err.message : 'Gagal tes tulis.' });
        return;
      }
    }

    res.status(400).json({
      ok: false,
      error: 'APPS_SCRIPT_URL maupun GOOGLE_SERVICE_ACCOUNT_JSON belum dikonfigurasi.',
    });
  });

  return app;
}

export const app = createApp();
