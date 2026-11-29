export const APPS_SCRIPT_WEB_APP_CODE = `/**
 * SAS Pintar - MauPintar Bimbingan Belajar (Kelas 4 SD)
 * Google Apps Script Web App — Sinkronisasi 24 Jam (1 Folder -> Spreadsheet per Mapel)
 * Fitur:
 * - Otomatis membuat 1 folder utama: "SAS Pintar - MauPintar Kelas 4"
 * - Otomatis membuat 1 Google Spreadsheet per Mata Pelajaran di dalam folder tersebut
 * - Anti-duplikat berdasarkan kolom "ID Sesi"
 * - Otomatis terurut A-Z berdasarkan kolom "Nama Siswa"
 * - Mendukung doGet (?action=ping & ?action=list) dan doPost (action: submit)
 */

var FOLDER_NAME = "SAS Pintar - MauPintar Kelas 4";
var HEADERS = [
  "Nama Siswa",
  "Kelas",
  "Mata Pelajaran",
  "Mode",
  "Nilai Akhir",
  "Benar",
  "Salah",
  "Total Soal",
  "Percobaan Ke-",
  "Keterangan Kesiapan Ujian Besok",
  "Catatan Kejujuran",
  "Log Pelanggaran",
  "Waktu Selesai",
  "ID Sesi"
];

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateMainFolder() {
  var folders = DriveApp.getFoldersByName(FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(FOLDER_NAME);
}

function getOrCreateSubjectSheet(folder, subjectName) {
  var fileName = "Nilai SAS Kelas 4 - " + subjectName;
  var files = folder.getFilesByName(fileName);
  var ss;
  if (files.hasNext()) {
    ss = SpreadsheetApp.open(files.next());
  } else {
    ss = SpreadsheetApp.create(fileName);
    var file = DriveApp.getFileById(ss.getId());
    file.moveTo(folder);
  }
  var sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight("bold")
      .setBackground("#181a1f")
      .setFontColor("#ffd84d");
    sheet.setFrozenRows(1);
  }
  return { ss: ss, sheet: sheet };
}

function formatViolationLog(violations) {
  if (!violations || !violations.length) return "-";
  return violations.map(function (v) {
    return "[" + (v.time || "-") + "] " + (v.type || "Pelanggaran");
  }).join("; ");
}

function upsertSubmissionRow(item) {
  var folder = getOrCreateMainFolder();
  var subjectName = String(item.subjectName || "Umum").trim();
  var target = getOrCreateSubjectSheet(folder, subjectName);
  var sheet = target.sheet;
  var sessionId = String(item.sessionId || "").trim();
  if (!sessionId) throw new Error("sessionId wajib diisi");

  var rowValues = [
    String(item.studentName || ""),
    String(item.grade || "Kelas 4"),
    subjectName,
    item.mode === "simulasi" ? "Simulasi Penuh" : "Latihan Cepat",
    Number(item.score || 0),
    Number(item.correctCount || 0),
    Number(item.wrongCount || 0),
    Number(item.totalQuestions || 0),
    Number(item.attemptNumber || 1),
    String(item.readinessStatus || ""),
    String(item.honestySummary || "Jujur (0 Pelanggaran)"),
    formatViolationLog(item.violations),
    String(item.submittedAt || new Date().toISOString()),
    sessionId
  ];

  var lastRow = sheet.getLastRow();
  var existingRowIndex = -1;
  if (lastRow > 1) {
    var sessionIds = sheet.getRange(2, 14, lastRow - 1, 1).getValues();
    for (var i = 0; i < sessionIds.length; i++) {
      if (String(sessionIds[i][0]).trim() === sessionId) {
        existingRowIndex = i + 2;
        break;
      }
    }
  }

  if (existingRowIndex > 1) {
    sheet.getRange(existingRowIndex, 1, 1, HEADERS.length).setValues([rowValues]);
  } else {
    sheet.appendRow(rowValues);
  }

  // Urutkan A-Z berdasarkan Nama Siswa (kolom 1), lalu Percobaan Ke- (kolom 9)
  var newLastRow = sheet.getLastRow();
  if (newLastRow > 2) {
    sheet.getRange(2, 1, newLastRow - 1, HEADERS.length).sort([
      { column: 1, ascending: true },
      { column: 9, ascending: true }
    ]);
  }

  return {
    spreadsheetUrl: target.ss.getUrl(),
    spreadsheetName: target.ss.getName(),
    sessionId: sessionId
  };
}

function listAllSubmissions() {
  var folder = getOrCreateMainFolder();
  var files = folder.getFilesByType(MimeType.GOOGLE_SHEETS);
  var all = [];
  while (files.hasNext()) {
    var file = files.next();
    var ss = SpreadsheetApp.open(file);
    var sheet = ss.getSheets()[0];
    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) continue;
    var rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (!r[13]) continue;
      all.push({
        studentName: String(r[0] || ""),
        grade: "Kelas 4",
        subjectId: guessSubjectId(String(r[2] || "")),
        subjectName: String(r[2] || ""),
        mode: String(r[3]).indexOf("Simulasi") >= 0 ? "simulasi" : "latihan",
        score: Number(r[4] || 0),
        correctCount: Number(r[5] || 0),
        wrongCount: Number(r[6] || 0),
        totalQuestions: Number(r[7] || 0),
        attemptNumber: Number(r[8] || 1),
        readinessStatus: String(r[9] || ""),
        honestySummary: String(r[10] || ""),
        violationCount: String(r[10] || "").indexOf("Jujur") >= 0 ? 0 : parseInt(String(r[10]), 10) || 0,
        violations: r[11] && r[11] !== "-" ? [{ time: "-", type: String(r[11]), detail: "" }] : [],
        durationSeconds: 0,
        submittedAt: String(r[12] || new Date().toISOString()),
        sessionId: String(r[13] || "")
      });
    }
  }
  return all;
}

function guessSubjectId(name) {
  var lower = name.toLowerCase();
  if (lower.indexOf("inggris") >= 0) return "bing";
  if (lower.indexOf("btq") >= 0 || lower.indexOf("qur") >= 0) return "btq";
  if (lower.indexOf("ipas") >= 0) return "ipas";
  if (lower.indexOf("matematika") >= 0) return "mtk";
  if (lower.indexOf("pai") >= 0 || lower.indexOf("islam") >= 0) return "pai";
  if (lower.indexOf("pjok") >= 0) return "pjok";
  if (lower.indexOf("pancasila") >= 0 || lower.indexOf("pkn") >= 0) return "pkn";
  if (lower.indexOf("seni") >= 0) return "seni";
  return "mtk";
}

function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) ? String(e.parameter.action) : "ping";
    if (action === "ping") {
      var folder = getOrCreateMainFolder();
      return jsonResponse({
        ok: true,
        status: "connected",
        folderName: folder.getName(),
        folderUrl: folder.getUrl(),
        timestamp: new Date().toISOString()
      });
    }
    if (action === "list") {
      var submissions = listAllSubmissions();
      return jsonResponse({
        ok: true,
        count: submissions.length,
        submissions: submissions
      });
    }
    return jsonResponse({ ok: false, error: "Action tidak dikenal: " + action });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var body = JSON.parse(raw);
    var action = body.action || "submit";
    if (action === "ping") {
      var folder = getOrCreateMainFolder();
      return jsonResponse({ ok: true, status: "connected", folderName: folder.getName() });
    }
    if (action === "submit") {
      var payload = body.submission ? body.submission : body;
      var saved = upsertSubmissionRow(payload);
      return jsonResponse({ ok: true, saved: true, result: saved });
    }
    return jsonResponse({ ok: false, error: "Action POST tidak dikenal: " + action });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}
`;
