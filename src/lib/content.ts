import "server-only";
import fs from "fs";
import path from "path";

import {
  isGoogleSheetsConfigured,
  readAllSiteContentFromSheet,
  readPageVisibilityFromSheet,
  updatePageVisibilityInSheet,
  updateSiteContentInSheet,
} from "@/lib/google-sheets";

export type ContentType = "TEXT" | "IMAGE" | "NUMBER";

export interface ContentEntry {
  key: string;
  label: string;
  type: ContentType;
  value: string;
  page: string;
  section: string;
}

export type PageVisibilityMap = Record<string, { label: string; enabled: boolean }>;

const CONTENT_FILE = path.join(process.cwd(), "src", "data", "site-content.json");
const PAGES_FILE = path.join(process.cwd(), "public", "page-visibility.json");

function readLocalContent(): ContentEntry[] {
  try {
    const raw = fs.readFileSync(CONTENT_FILE, "utf-8");
    return JSON.parse(raw) as ContentEntry[];
  } catch {
    return [];
  }
}

function readLocalPageVisibility(): PageVisibilityMap {
  try {
    const raw = fs.readFileSync(PAGES_FILE, "utf-8");
    return JSON.parse(raw) as PageVisibilityMap;
  } catch {
    return {};
  }
}

export async function readAllContent(): Promise<ContentEntry[]> {
  if (isGoogleSheetsConfigured()) {
    try {
      return await readAllSiteContentFromSheet();
    } catch (err) {
      console.error("Failed to read SiteContent from Google Sheets, falling back to JSON:", err);
    }
  }
  return readLocalContent();
}

export async function readContentByKey(key: string): Promise<ContentEntry | undefined> {
  const all = await readAllContent();
  return all.find((e) => e.key === key);
}

export async function readContentByPage(page: string): Promise<ContentEntry[]> {
  const all = await readAllContent();
  return all.filter((e) => e.page === page);
}

export async function writeContent(key: string, value: string): Promise<boolean> {
  if (isGoogleSheetsConfigured()) {
    return await updateSiteContentInSheet(key, value);
  }
  try {
    const all = readLocalContent();
    const idx = all.findIndex((e) => e.key === key);
    if (idx === -1) return false;
    all[idx].value = value;
    fs.writeFileSync(CONTENT_FILE, JSON.stringify(all, null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}

export async function readPageVisibility(): Promise<PageVisibilityMap> {
  if (isGoogleSheetsConfigured()) {
    try {
      return await readPageVisibilityFromSheet();
    } catch (err) {
      console.error("Failed to read PageVisibility from Google Sheets, falling back to JSON:", err);
    }
  }
  return readLocalPageVisibility();
}

export async function writePageVisibility(pageKey: string, enabled: boolean): Promise<boolean> {
  if (isGoogleSheetsConfigured()) {
    return await updatePageVisibilityInSheet(pageKey, enabled);
  }
  try {
    const all = readLocalPageVisibility();
    if (!all[pageKey]) return false;
    all[pageKey].enabled = enabled;
    fs.writeFileSync(PAGES_FILE, JSON.stringify(all, null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}
