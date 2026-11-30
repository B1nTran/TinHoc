/**
 * Google Apps Script - Bảng Xếp Hạng Online cho Web Ôn Tập Tin Học 12 (HK1 2026-2027)
 * Hướng dẫn:
 * 1. Tạo 1 Google Sheet mới -> Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Dán toàn bộ code này vào, bấm Lưu (Ctrl+S).
 * 3. Triển khai (Deploy) -> Triển khai mới (New deployment) -> Loại: Ứng dụng web (Web app).
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 4. Copy URL Web App dán vào `LEADERBOARD_API_URL` trong file `config.js`.
 */

const SHEET_NAME = "Leaderboard";

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["Name", "Class", "Score10", "Correct", "Total", "TimeMs", "CreatedAt"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const sheet = getOrCreateSheet();
    const values = sheet.getDataRange().getValues();
    if (values.length <= 1) {
      return jsonResponse({ ok: true, entries: [] });
    }

    const rows = values.slice(1).map((r) => ({
      name: String(r[0] || "").trim(),
      className: String(r[1] || "").trim(),
      score10: Number(r[2]) || 0,
      correct: Number(r[3]) || 0,
      total: Number(r[4]) || 91,
      timeMs: Number(r[5]) || 999999999,
      createdAt: String(r[6] || "")
    })).filter((x) => x.name.length > 0);

    rows.sort((a, b) => {
      if (b.correct !== a.correct) return b.correct - a.correct;
      return a.timeMs - b.timeMs;
    });

    return jsonResponse({
      ok: true,
      entries: rows.slice(0, 100)
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const name = String(data.name || "").trim().slice(0, 50);
    const className = String(data.className || "").trim().slice(0, 20);
    const correct = Math.max(0, Math.min(91, Number(data.correct) || 0));
    const total = Math.max(1, Number(data.total) || 91);
    const score10 = Number(((correct / total) * 10).toFixed(2));
    const timeMs = Math.max(1000, Number(data.timeMs) || 0);
    const createdAt = new Date().toISOString();

    if (!name) {
      return jsonResponse({ ok: false, error: "Missing player name" });
    }

    const sheet = getOrCreateSheet();
    sheet.appendRow([name, className, score10, correct, total, timeMs, createdAt]);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}
