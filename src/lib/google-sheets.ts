import { google } from "googleapis";
import { GOOGLE_SHEET_ID, type PetitionSubmission } from "@/lib/constants";

const SHEET_RANGE = "Sheet1!A:C";

function parsePrivateKey(key: string) {
  return key.replace(/\\n/g, "\n");
}

async function appendViaServiceAccount(data: PetitionSubmission) {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!clientEmail || !privateKey) {
    return false;
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: parsePrivateKey(privateKey),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: GOOGLE_SHEET_ID,
    range: SHEET_RANGE,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [[data.name, data.phone, data.email]],
    },
  });

  return true;
}

async function appendViaAppsScript(data: PetitionSubmission) {
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  if (!scriptUrl) {
    return false;
  }

  const response = await fetch(scriptUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    redirect: "follow",
  });

  const text = await response.text();
  let payload: { success?: boolean; error?: string } = {};

  try {
    payload = JSON.parse(text);
  } catch {
    if (!response.ok) {
      throw new Error("Spreadsheet webhook failed.");
    }
    payload = { success: true };
  }

  if (!response.ok || !payload.success) {
    throw new Error(payload.error || "Spreadsheet webhook failed.");
  }

  return true;
}

export async function appendPetitionRow(data: PetitionSubmission) {
  if (await appendViaAppsScript(data)) {
    return;
  }

  if (await appendViaServiceAccount(data)) {
    return;
  }

  throw new Error(
    "Petition storage is not configured. Set GOOGLE_APPS_SCRIPT_URL or Google service account credentials."
  );
}

export function validatePetitionSubmission(body: unknown): PetitionSubmission | null {
  if (!body || typeof body !== "object") return null;

  const { name, phone, email } = body as Record<string, unknown>;

  if (typeof name !== "string" || typeof phone !== "string" || typeof email !== "string") {
    return null;
  }

  const trimmedName = name.trim();
  const trimmedPhone = phone.trim();
  const trimmedEmail = email.trim();

  if (!trimmedName || trimmedName.length > 200) return null;
  if (!trimmedPhone || trimmedPhone.length > 30) return null;
  if (!trimmedEmail || trimmedEmail.length > 254) return null;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) return null;

  const phoneDigits = trimmedPhone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) return null;

  return {
    name: trimmedName,
    phone: trimmedPhone,
    email: trimmedEmail,
  };
}
