import { getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { ExamSubmission } from '../types/exam';

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/drive.file');
provider.addScope('https://www.googleapis.com/auth/spreadsheets');

let isSigningIn = false;
let cachedAccessToken: string | null = null;

export function initGoogleWorkspaceAuth(
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthCleared?: () => void
) {
  return onAuthStateChanged(auth, (user) => {
    if (user && cachedAccessToken) {
      onAuthSuccess?.(user, cachedAccessToken);
    } else if (!isSigningIn) {
      cachedAccessToken = null;
      onAuthCleared?.();
    }
  });
}

export async function signInWithGoogleWorkspace(): Promise<{
  user: User;
  accessToken: string;
}> {
  isSigningIn = true;
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Token akses Google Drive tidak diterima. Silakan coba login ulang.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export async function signOutGoogleWorkspace(): Promise<void> {
  cachedAccessToken = null;
  await auth.signOut();
}

export function getInMemoryAccessToken(): string | null {
  return cachedAccessToken;
}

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

async function driveFetch(url: string, accessToken: string, init?: RequestInit) {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || `Google API error (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

async function findOrCreateFolder(accessToken: string): Promise<{ id: string; name: string }> {
  const query = encodeURIComponent(
    `name = '${DRIVE_FOLDER_NAME.replace(/'/g, "\\'")}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`
  );
  const search = await driveFetch(
    `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)`,
    accessToken
  );
  if (Array.isArray(search.files) && search.files.length > 0) {
    return search.files[0];
  }
  const created = await driveFetch('https://www.googleapis.com/drive/v3/files', accessToken, {
    method: 'POST',
    body: JSON.stringify({
      name: DRIVE_FOLDER_NAME,
      mimeType: 'application/vnd.google-apps.folder',
    }),
  });
  return { id: created.id, name: created.name || DRIVE_FOLDER_NAME };
}

async function findOrCreateSubjectSpreadsheet(
  accessToken: string,
  folderId: string,
  subjectName: string
): Promise<{ id: string; name: string }> {
  const sheetTitle = `Nilai SAS Kelas 4 - ${subjectName}`;
  const query = encodeURIComponent(
    `name = '${sheetTitle.replace(/'/g, "\\'")}' and '${folderId}' in parents and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false`
  );
  const search = await driveFetch(
    `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)`,
    accessToken
  );
  if (Array.isArray(search.files) && search.files.length > 0) {
    return search.files[0];
  }
  const created = await driveFetch('https://www.googleapis.com/drive/v3/files', accessToken, {
    method: 'POST',
    body: JSON.stringify({
      name: sheetTitle,
      mimeType: 'application/vnd.google-apps.spreadsheet',
      parents: [folderId],
    }),
  });
  return { id: created.id, name: created.name || sheetTitle };
}

function submissionToRow(sub: ExamSubmission): (string | number)[] {
  const violationLog =
    sub.violations.length === 0
      ? '-'
      : sub.violations.map((v) => `[${v.time}] ${v.type}`).join('; ');
  return [
    sub.studentName,
    sub.grade,
    sub.subjectName,
    sub.mode === 'simulasi' ? 'Simulasi Penuh' : 'Latihan Cepat',
    sub.score,
    sub.correctCount,
    sub.wrongCount,
    sub.totalQuestions,
    sub.attemptNumber,
    sub.readinessStatus,
    sub.honestySummary,
    violationLog,
    new Date(sub.submittedAt).toLocaleString('id-ID'),
    sub.sessionId,
  ];
}

export interface DriveSyncSummary {
  folderId: string;
  folderName: string;
  spreadsheetsUpdated: { subjectName: string; fileId: string; fileName: string; rowCount: number }[];
}

export async function syncSubmissionsViaTeacherOAuth(
  accessToken: string,
  submissions: ExamSubmission[]
): Promise<DriveSyncSummary> {
  const folder = await findOrCreateFolder(accessToken);

  const grouped = new Map<string, ExamSubmission[]>();
  for (const sub of submissions) {
    const list = grouped.get(sub.subjectName) || [];
    list.push(sub);
    grouped.set(sub.subjectName, list);
  }

  const spreadsheetsUpdated: DriveSyncSummary['spreadsheetsUpdated'] = [];

  for (const [subjectName, subjectSubs] of grouped.entries()) {
    const file = await findOrCreateSubjectSpreadsheet(accessToken, folder.id, subjectName);

    // Fetch dynamic first sheet tab name per Sheets API best practices
    const meta = await driveFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${file.id}?fields=sheets.properties.title`,
      accessToken
    );
    const tabName: string = meta?.sheets?.[0]?.properties?.title || 'Sheet1';
    const escapedTab = `'${tabName.replace(/'/g, "''")}'`;

    // Read existing rows
    const existingRes = await driveFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${file.id}/values/${encodeURIComponent(
        `${escapedTab}!A1:N2000`
      )}`,
      accessToken
    );
    const existingValues: string[][] = Array.isArray(existingRes.values) ? existingRes.values : [];

    // Deduplicate by ID Sesi (column index 13)
    const rowBySession = new Map<string, (string | number)[]>();
    if (existingValues.length > 1) {
      for (let i = 1; i < existingValues.length; i++) {
        const row = existingValues[i];
        const sid = String(row[13] || '').trim();
        if (sid) {
          rowBySession.set(sid, row);
        }
      }
    }

    for (const sub of subjectSubs) {
      rowBySession.set(sub.sessionId, submissionToRow(sub));
    }

    // Sort A-Z by Nama Siswa (index 0), then by Percobaan Ke- (index 8)
    const sortedRows = Array.from(rowBySession.values()).sort((a, b) => {
      const nameCompare = String(a[0] || '').localeCompare(String(b[0] || ''), 'id', {
        sensitivity: 'base',
      });
      if (nameCompare !== 0) return nameCompare;
      return Number(a[8] || 0) - Number(b[8] || 0);
    });

    const finalValues = [SHEET_HEADERS, ...sortedRows];

    // Clear and write full sorted sheet
    await driveFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${file.id}/values/${encodeURIComponent(
        `${escapedTab}!A1:N2000`
      )}:clear`,
      accessToken,
      { method: 'POST', body: JSON.stringify({}) }
    );

    await driveFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${file.id}/values/${encodeURIComponent(
        `${escapedTab}!A1`
      )}?valueInputOption=USER_ENTERED`,
      accessToken,
      {
        method: 'PUT',
        body: JSON.stringify({
          range: `${escapedTab}!A1`,
          majorDimension: 'ROWS',
          values: finalValues,
        }),
      }
    );

    spreadsheetsUpdated.push({
      subjectName,
      fileId: file.id,
      fileName: file.name,
      rowCount: sortedRows.length,
    });
  }

  return {
    folderId: folder.id,
    folderName: folder.name,
    spreadsheetsUpdated,
  };
}
