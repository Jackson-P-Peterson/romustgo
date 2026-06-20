/**
 * Ro Must Go — Petition Webhook
 *
 * Deploy from the Google Sheet (Extensions → Apps Script):
 * 1. Paste this entire file
 * 2. Deploy → New deployment → Web app
 * 3. Execute as: Me
 * 4. Who has access: Anyone
 * 5. Copy the deployment URL into GOOGLE_APPS_SCRIPT_URL (Vercel + .env.local)
 */
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();

    if (!name || !phone || !email) {
      return jsonResponse({ success: false, error: "Name, phone, and email are required." });
    }

    const sheet =
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sheet1") ||
      SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    sheet.appendRow([name, phone, email]);

    return jsonResponse({ success: true });
  } catch (err) {
    return jsonResponse({ success: false, error: String(err) });
  }
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
