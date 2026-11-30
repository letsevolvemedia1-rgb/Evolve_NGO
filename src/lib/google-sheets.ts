import "server-only";

import { createSign, randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

import {
  DONATION_STATUS_VALUES,
  INQUIRY_TYPE_VALUES,
  SUBMISSION_STATUS_VALUES,
  type ContactRow,
  type DonationRow,
  type DonationStatus,
  type InquiryRow,
  type InquiryType,
  type SubmissionStatus,
} from "@/lib/types";

export const SHEET_TABS = {
  CONTACTS: "Contacts",
  INQUIRIES: "Inquiries",
  DONATIONS: "Donations",
  HERITAGE_WALK: "Heritage Walk",
  SITE_CONTENT: "SiteContent",
  PAGE_VISIBILITY: "PageVisibility",
} as const;

const MANAGED_TAB_HEADERS: Record<string, string[]> = {
  [SHEET_TABS.CONTACTS]: [
    "ID",
    "Created At",
    "Updated At",
    "Name",
    "Phone",
    "Email",
    "Message",
    "Source Page",
    "Status",
  ],
  [SHEET_TABS.INQUIRIES]: [
    "ID",
    "Created At",
    "Updated At",
    "Type",
    "Name",
    "Email",
    "Phone",
    "Message",
    "Source Page",
    "Status",
  ],
  [SHEET_TABS.DONATIONS]: [
    "ID",
    "Created At",
    "Updated At",
    "Cause Code",
    "Campaign Title",
    "Donor Name",
    "Email",
    "Phone",
    "Amount (INR)",
    "Date of Birth",
    "PAN Number",
    "Country",
    "State",
    "City",
    "Address",
    "Pincode",
    "Consent To Contact",
    "Source Page",
    "Status",
    "Notes",
  ],
  [SHEET_TABS.SITE_CONTENT]: ["Key", "Label", "Type", "Value", "Page", "Section"],
  [SHEET_TABS.PAGE_VISIBILITY]: ["Page Key", "Label", "Enabled"],
};

const CAMPAIGN_SLUGS: Record<string, string> = {
  education: "siksha-na-ruke",
  food: "hunger-free-night",
  future: "tyari-kal-ki",
};

const SHEETS_API_BASE = "https://sheets.googleapis.com/v4/spreadsheets";
const OAUTH_TOKEN_URL = "https://oauth2.googleapis.com/token";
const SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const CACHE_TTL_MS = 30_000;

export type SheetContentEntry = {
  key: string;
  label: string;
  type: "TEXT" | "IMAGE" | "NUMBER";
  value: string;
  page: string;
  section: string;
};

export type SheetPageVisibilityMap = Record<string, { label: string; enabled: boolean }>;

type TokenCache = {
  accessToken: string;
  expiresAtMs: number;
};

type ValueCache<T> = {
  data: T;
  expiresAtMs: number;
};

const globalSheets = globalThis as typeof globalThis & {
  __sheetsTokenCache?: TokenCache;
  __sheetsEnsurePromise?: Promise<void>;
  __sheetsContentCache?: ValueCache<SheetContentEntry[]>;
  __sheetsPagesCache?: ValueCache<SheetPageVisibilityMap>;
};

function getConfig() {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim() ?? "";
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() ?? "";
  const privateKeyRaw = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim() ?? "";
  const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
  return { spreadsheetId, clientEmail, privateKey };
}

export function isGoogleSheetsConfigured(): boolean {
  const { spreadsheetId, clientEmail, privateKey } = getConfig();
  return Boolean(spreadsheetId && clientEmail && privateKey);
}

async function getAccessToken(): Promise<string> {
  const cached = globalSheets.__sheetsTokenCache;
  if (cached && Date.now() < cached.expiresAtMs - 60_000) {
    return cached.accessToken;
  }

  const { clientEmail, privateKey } = getConfig();
  if (!clientEmail || !privateKey) {
    throw new Error("Google Sheets service account credentials are not configured.");
  }

  const now = Math.floor(Date.now() / 1000);
  const encode = (obj: Record<string, unknown>) =>
    Buffer.from(JSON.stringify(obj)).toString("base64url");

  const header = encode({ alg: "RS256", typ: "JWT" });
  const claim = encode({
    iss: clientEmail,
    scope: SHEETS_SCOPE,
    aud: OAUTH_TOKEN_URL,
    exp: now + 3600,
    iat: now,
  });

  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claim}`);
  const signature = signer.sign(privateKey, "base64url");

  const res = await fetch(OAUTH_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claim}.${signature}`,
    }),
    cache: "no-store",
  });

  const payload = (await res.json()) as {
    access_token?: string;
    expires_in?: number;
    error_description?: string;
    error?: string;
  };

  if (!res.ok || !payload.access_token) {
    throw new Error(
      payload.error_description ?? payload.error ?? "Failed to obtain Google OAuth access token.",
    );
  }

  const expiresInSec = payload.expires_in ?? 3600;
  globalSheets.__sheetsTokenCache = {
    accessToken: payload.access_token,
    expiresAtMs: Date.now() + expiresInSec * 1000,
  };

  return payload.access_token;
}

async function sheetsFetch<T>(urlPath: string, init: RequestInit = {}): Promise<T> {
  const { spreadsheetId } = getConfig();
  if (!spreadsheetId) {
    throw new Error("GOOGLE_SHEETS_SPREADSHEET_ID is not configured.");
  }

  const token = await getAccessToken();
  const res = await fetch(`${SHEETS_API_BASE}/${spreadsheetId}${urlPath}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });

  const text = await res.text();
  const data = text ? (JSON.parse(text) as T & { error?: { message?: string } }) : ({} as T);
  if (!res.ok) {
    const msg =
      (data as { error?: { message?: string } })?.error?.message ??
      `Google Sheets API error (${res.status})`;
    throw new Error(msg);
  }

  return data;
}

function sheetRange(tabName: string, cellRange?: string): string {
  const escaped = `'${tabName.replace(/'/g, "''")}'`;
  return encodeURIComponent(cellRange ? `${escaped}!${cellRange}` : escaped);
}

async function getValues(tabName: string, cellRange?: string): Promise<string[][]> {
  const data = await sheetsFetch<{ values?: string[][] }>(`/values/${sheetRange(tabName, cellRange)}`);
  return data.values ?? [];
}

async function appendRows(tabName: string, rows: (string | number | boolean)[][]): Promise<void> {
  const normalized = rows.map((row) => row.map((cell) => String(cell ?? "")));
  await sheetsFetch(
    `/values/${sheetRange(tabName, "A1")}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      body: JSON.stringify({ values: normalized }),
    },
  );
}

async function updateRange(
  tabName: string,
  cellRange: string,
  rows: (string | number | boolean)[][],
): Promise<void> {
  const normalized = rows.map((row) => row.map((cell) => String(cell ?? "")));
  await sheetsFetch(`/values/${sheetRange(tabName, cellRange)}?valueInputOption=RAW`, {
    method: "PUT",
    body: JSON.stringify({ values: normalized }),
  });
}

function readLocalJsonSeed<T>(filePath: string, fallback: T): T {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function ensureSheetTabs(): Promise<void> {
  if (!globalSheets.__sheetsEnsurePromise) {
    globalSheets.__sheetsEnsurePromise = (async () => {
      try {
        const meta = await sheetsFetch<{
          sheets?: { properties?: { title?: string } }[];
        }>("?fields=sheets.properties.title");

        const existingTitles = new Set(
          (meta.sheets ?? []).map((s) => s.properties?.title).filter((t): t is string => Boolean(t)),
        );

        const missingTabs = Object.keys(MANAGED_TAB_HEADERS).filter((t) => !existingTitles.has(t));

        if (missingTabs.length > 0) {
          await sheetsFetch(":batchUpdate", {
            method: "POST",
            body: JSON.stringify({
              requests: missingTabs.map((title) => ({
                addSheet: { properties: { title } },
              })),
            }),
          });
        }

        for (const [tab, headers] of Object.entries(MANAGED_TAB_HEADERS)) {
          const existingHeader = await getValues(tab, "1:1");
          if (existingHeader.length === 0 || existingHeader[0].length === 0) {
            await updateRange(tab, "A1", [headers]);
          }
        }

        // Seed SiteContent from local JSON if the tab only has the header row
        const contentRows = await getValues(SHEET_TABS.SITE_CONTENT, "A2:F");
        if (contentRows.length === 0) {
          const seedContent = readLocalJsonSeed<SheetContentEntry[]>(
            path.join(process.cwd(), "src", "data", "site-content.json"),
            [],
          );
          if (seedContent.length > 0) {
            await appendRows(
              SHEET_TABS.SITE_CONTENT,
              seedContent.map((e) => [e.key, e.label, e.type, e.value, e.page, e.section]),
            );
          }
        }

        // Seed PageVisibility from local JSON if the tab only has the header row
        const pageRows = await getValues(SHEET_TABS.PAGE_VISIBILITY, "A2:C");
        if (pageRows.length === 0) {
          const seedPages = readLocalJsonSeed<SheetPageVisibilityMap>(
            path.join(process.cwd(), "public", "page-visibility.json"),
            {},
          );
          const entries = Object.entries(seedPages);
          if (entries.length > 0) {
            await appendRows(
              SHEET_TABS.PAGE_VISIBILITY,
              entries.map(([key, val]) => [key, val.label, val.enabled ? "TRUE" : "FALSE"]),
            );
          }
        }
      } catch (err) {
        globalSheets.__sheetsEnsurePromise = undefined;
        throw err;
      }
    })();
  }

  return globalSheets.__sheetsEnsurePromise;
}

function parseDateOrNow(value: string | undefined): Date {
  if (!value) return new Date();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

function parseOptionalDate(value: string | undefined): Date | null {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function parseSubmissionStatus(value: string | undefined): SubmissionStatus {
  const upper = (value ?? "").trim().toUpperCase();
  return (SUBMISSION_STATUS_VALUES as readonly string[]).includes(upper)
    ? (upper as SubmissionStatus)
    : "NEW";
}

function parseDonationStatus(value: string | undefined): DonationStatus {
  const upper = (value ?? "").trim().toUpperCase();
  return (DONATION_STATUS_VALUES as readonly string[]).includes(upper)
    ? (upper as DonationStatus)
    : "INTENT";
}

function parseInquiryType(value: string | undefined): InquiryType {
  const upper = (value ?? "").trim().toUpperCase();
  return (INQUIRY_TYPE_VALUES as readonly string[]).includes(upper)
    ? (upper as InquiryType)
    : "OTHER";
}

function parseBool(value: string | undefined): boolean {
  const normalized = (value ?? "").trim().toLowerCase();
  return normalized === "true" || normalized === "yes" || normalized === "1";
}

// --- Contacts ---

export async function createContactSubmission(input: {
  name: string;
  phone: string;
  email: string;
  message: string;
  sourcePage?: string;
}): Promise<ContactRow> {
  await ensureSheetTabs();
  const now = new Date();
  const row: ContactRow = {
    id: `cnt_${randomUUID()}`,
    createdAt: now,
    updatedAt: now,
    name: input.name,
    phone: input.phone,
    email: input.email,
    message: input.message,
    sourcePage: input.sourcePage ?? "contact-us",
    status: "NEW",
  };

  await appendRows(SHEET_TABS.CONTACTS, [
    [
      row.id,
      row.createdAt.toISOString(),
      row.updatedAt.toISOString(),
      row.name,
      row.phone,
      row.email,
      row.message,
      row.sourcePage,
      row.status,
    ],
  ]);

  return row;
}

export async function listContactSubmissions(): Promise<ContactRow[]> {
  await ensureSheetTabs();
  const values = await getValues(SHEET_TABS.CONTACTS, "A2:I");
  return values
    .filter((r) => r.some((cell) => cell.trim() !== ""))
    .map((r) => ({
      id: r[0] ?? "",
      createdAt: parseDateOrNow(r[1]),
      updatedAt: parseDateOrNow(r[2] || r[1]),
      name: r[3] ?? "",
      phone: r[4] ?? "",
      email: r[5] ?? "",
      message: r[6] ?? "",
      sourcePage: r[7] || "contact-us",
      status: parseSubmissionStatus(r[8]),
    }))
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

// --- Engagement Inquiries ---

export async function createEngagementInquiry(input: {
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  message: string | null;
  sourcePage?: string;
}): Promise<InquiryRow> {
  await ensureSheetTabs();
  const now = new Date();
  const row: InquiryRow = {
    id: `inq_${randomUUID()}`,
    createdAt: now,
    updatedAt: now,
    type: input.type,
    name: input.name,
    email: input.email,
    phone: input.phone,
    message: input.message,
    sourcePage: input.sourcePage ?? "join-us",
    status: "NEW",
  };

  await appendRows(SHEET_TABS.INQUIRIES, [
    [
      row.id,
      row.createdAt.toISOString(),
      row.updatedAt.toISOString(),
      row.type,
      row.name,
      row.email,
      row.phone,
      row.message ?? "",
      row.sourcePage,
      row.status,
    ],
  ]);

  return row;
}

export async function listEngagementInquiries(): Promise<InquiryRow[]> {
  await ensureSheetTabs();
  const values = await getValues(SHEET_TABS.INQUIRIES, "A2:J");
  return values
    .filter((r) => r.some((cell) => cell.trim() !== ""))
    .map((r) => ({
      id: r[0] ?? "",
      createdAt: parseDateOrNow(r[1]),
      updatedAt: parseDateOrNow(r[2] || r[1]),
      type: parseInquiryType(r[3]),
      name: r[4] ?? "",
      email: r[5] ?? "",
      phone: r[6] ?? "",
      message: r[7] ? r[7] : null,
      sourcePage: r[8] || "join-us",
      status: parseSubmissionStatus(r[9]),
    }))
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

// --- Donations ---

export async function createDonationIntent(input: {
  causeCode: string | null;
  campaignTitle: string | null;
  donorName: string;
  email: string;
  phone: string;
  amountInr: number;
  dateOfBirth: Date | null;
  panNumber: string | null;
  country: string;
  state: string | null;
  city: string | null;
  address: string | null;
  pincode: string | null;
  consentToContact: boolean;
  sourcePage?: string;
  notes?: string | null;
}): Promise<DonationRow> {
  await ensureSheetTabs();
  const now = new Date();
  const row: DonationRow = {
    id: `don_${randomUUID()}`,
    createdAt: now,
    updatedAt: now,
    campaignId: input.causeCode,
    campaignLabel: input.campaignTitle,
    donorName: input.donorName,
    email: input.email,
    phone: input.phone,
    amountInr: input.amountInr,
    dateOfBirth: input.dateOfBirth,
    panNumber: input.panNumber,
    country: input.country,
    state: input.state,
    city: input.city,
    address: input.address,
    pincode: input.pincode,
    consentToContact: input.consentToContact,
    sourcePage: input.sourcePage ?? "support-a-cause",
    notes: input.notes ?? null,
    status: "INTENT",
    campaign:
      input.causeCode && input.campaignTitle
        ? {
            causeCode: input.causeCode,
            title: input.campaignTitle,
            slug: CAMPAIGN_SLUGS[input.causeCode] ?? input.causeCode,
          }
        : null,
  };

  await appendRows(SHEET_TABS.DONATIONS, [
    [
      row.id,
      row.createdAt.toISOString(),
      row.updatedAt.toISOString(),
      input.causeCode ?? "",
      input.campaignTitle ?? "",
      row.donorName,
      row.email,
      row.phone,
      row.amountInr,
      row.dateOfBirth ? row.dateOfBirth.toISOString().slice(0, 10) : "",
      row.panNumber ?? "",
      row.country,
      row.state ?? "",
      row.city ?? "",
      row.address ?? "",
      row.pincode ?? "",
      row.consentToContact ? "TRUE" : "FALSE",
      row.sourcePage,
      row.status,
      row.notes ?? "",
    ],
  ]);

  return row;
}

export async function updateDonationStatusById(
  donationIntentId: string,
  status: DonationStatus,
  notes: string,
): Promise<boolean> {
  await ensureSheetTabs();
  const values = await getValues(SHEET_TABS.DONATIONS, "A2:T");
  const idx = values.findIndex((r) => (r[0] ?? "").trim() === donationIntentId);
  if (idx === -1) return false;

  const rowNumber = idx + 2;
  const nowIso = new Date().toISOString();
  await updateRange(SHEET_TABS.DONATIONS, `C${rowNumber}`, [[nowIso]]);
  await updateRange(SHEET_TABS.DONATIONS, `S${rowNumber}:T${rowNumber}`, [[status, notes]]);
  return true;
}

export async function listDonationIntents(): Promise<DonationRow[]> {
  await ensureSheetTabs();
  const values = await getValues(SHEET_TABS.DONATIONS, "A2:T");
  return values
    .filter((r) => r.some((cell) => cell.trim() !== ""))
    .map((r) => {
      const causeCode = r[3] ? r[3].trim() : null;
      const campaignTitle = r[4] ? r[4].trim() : null;
      const amount = Number(r[8] ?? 0);
      return {
        id: r[0] ?? "",
        createdAt: parseDateOrNow(r[1]),
        updatedAt: parseDateOrNow(r[2] || r[1]),
        campaignId: causeCode,
        campaignLabel: campaignTitle,
        donorName: r[5] ?? "",
        email: r[6] ?? "",
        phone: r[7] ?? "",
        amountInr: Number.isFinite(amount) ? amount : 0,
        dateOfBirth: parseOptionalDate(r[9]),
        panNumber: r[10] ? r[10] : null,
        country: r[11] || "India",
        state: r[12] ? r[12] : null,
        city: r[13] ? r[13] : null,
        address: r[14] ? r[14] : null,
        pincode: r[15] ? r[15] : null,
        consentToContact: parseBool(r[16]),
        sourcePage: r[17] || "support-a-cause",
        status: parseDonationStatus(r[18]),
        notes: r[19] ? r[19] : null,
        campaign: causeCode
          ? {
              causeCode,
              title: campaignTitle ?? causeCode,
              slug: CAMPAIGN_SLUGS[causeCode] ?? causeCode,
            }
          : null,
      };
    })
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

// --- Heritage Walk (preserves existing tab & 11-column layout) ---

export async function appendHeritageWalkRegistration(input: {
  registrationId: string;
  registeredAt: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  courseYear: string;
  rollNumber: string;
  city: string;
  address: string;
  motivation: string;
}): Promise<void> {
  await appendRows(SHEET_TABS.HERITAGE_WALK, [
    [
      input.registrationId,
      input.registeredAt,
      input.fullName,
      input.email,
      input.phone,
      input.college,
      input.courseYear,
      input.rollNumber,
      input.city,
      input.address,
      input.motivation,
    ],
  ]);
}

// --- SiteContent & PageVisibility ---

export async function readAllSiteContentFromSheet(): Promise<SheetContentEntry[]> {
  const cached = globalSheets.__sheetsContentCache;
  if (cached && Date.now() < cached.expiresAtMs) {
    return cached.data;
  }

  await ensureSheetTabs();
  const values = await getValues(SHEET_TABS.SITE_CONTENT, "A2:F");
  const entries: SheetContentEntry[] = values
    .filter((r) => Boolean(r[0]?.trim()))
    .map((r) => {
      const rawType = (r[2] ?? "TEXT").trim().toUpperCase();
      const type: SheetContentEntry["type"] =
        rawType === "IMAGE" || rawType === "NUMBER" ? rawType : "TEXT";
      return {
        key: r[0].trim(),
        label: r[1] ?? "",
        type,
        value: r[3] ?? "",
        page: r[4] ?? "",
        section: r[5] ?? "",
      };
    });

  globalSheets.__sheetsContentCache = {
    data: entries,
    expiresAtMs: Date.now() + CACHE_TTL_MS,
  };

  return entries;
}

export async function updateSiteContentInSheet(key: string, value: string): Promise<boolean> {
  await ensureSheetTabs();
  const values = await getValues(SHEET_TABS.SITE_CONTENT, "A2:A");
  const idx = values.findIndex((r) => (r[0] ?? "").trim() === key);
  if (idx === -1) return false;

  const rowNumber = idx + 2;
  await updateRange(SHEET_TABS.SITE_CONTENT, `D${rowNumber}`, [[value]]);
  globalSheets.__sheetsContentCache = undefined;
  return true;
}

export async function readPageVisibilityFromSheet(): Promise<SheetPageVisibilityMap> {
  const cached = globalSheets.__sheetsPagesCache;
  if (cached && Date.now() < cached.expiresAtMs) {
    return cached.data;
  }

  await ensureSheetTabs();
  const values = await getValues(SHEET_TABS.PAGE_VISIBILITY, "A2:C");
  const map: SheetPageVisibilityMap = {};
  for (const r of values) {
    const key = r[0]?.trim();
    if (!key) continue;
    map[key] = {
      label: r[1] ?? key,
      enabled: parseBool(r[2] ?? "TRUE"),
    };
  }

  globalSheets.__sheetsPagesCache = {
    data: map,
    expiresAtMs: Date.now() + CACHE_TTL_MS,
  };

  return map;
}

export async function updatePageVisibilityInSheet(
  pageKey: string,
  enabled: boolean,
): Promise<boolean> {
  await ensureSheetTabs();
  const values = await getValues(SHEET_TABS.PAGE_VISIBILITY, "A2:A");
  const idx = values.findIndex((r) => (r[0] ?? "").trim() === pageKey);
  if (idx === -1) return false;

  const rowNumber = idx + 2;
  await updateRange(SHEET_TABS.PAGE_VISIBILITY, `C${rowNumber}`, [[enabled ? "TRUE" : "FALSE"]]);
  globalSheets.__sheetsPagesCache = undefined;
  return true;
}
