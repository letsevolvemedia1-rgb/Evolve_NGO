import "server-only";

import type { ExportColumn } from "@/lib/excel-export";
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

export const MAX_PAGE_SIZE = 200;
export const DEFAULT_PAGE_SIZE = 25;

function parseDate(value: string | null): Date | null {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function parseInt32(value: string | null, fallback: number): number {
  if (!value) return fallback;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

function parseSearchString(value: string | null): string {
  return (value ?? "").trim();
}

function dateBounds(from: Date | null, to: Date | null) {
  const startMs = from ? from.getTime() : null;
  let endMs: number | null = null;
  if (to) {
    const end = new Date(to);
    end.setHours(23, 59, 59, 999);
    endMs = end.getTime();
  }
  return { startMs, endMs };
}

function matchesDate(createdAt: Date, startMs: number | null, endMs: number | null): boolean {
  const ts = createdAt.getTime();
  if (startMs !== null && ts < startMs) return false;
  if (endMs !== null && ts > endMs) return false;
  return true;
}

function matchesQuery(q: string, fields: (string | null | undefined)[]): boolean {
  if (!q) return true;
  const needle = q.toLowerCase();
  return fields.some((field) => (field ?? "").toLowerCase().includes(needle));
}

function parseDonationStatus(value: string | null): DonationStatus | null {
  if (!value) return null;
  const upper = value.toUpperCase();
  return (DONATION_STATUS_VALUES as readonly string[]).includes(upper)
    ? (upper as DonationStatus)
    : null;
}

function parseSubmissionStatus(value: string | null): SubmissionStatus | null {
  if (!value) return null;
  const upper = value.toUpperCase();
  return (SUBMISSION_STATUS_VALUES as readonly string[]).includes(upper)
    ? (upper as SubmissionStatus)
    : null;
}

function parseInquiryType(value: string | null): InquiryType | null {
  if (!value) return null;
  const upper = value.toUpperCase();
  return (INQUIRY_TYPE_VALUES as readonly string[]).includes(upper)
    ? (upper as InquiryType)
    : null;
}

export type Pagination = { page: number; pageSize: number; skip: number; take: number };

function readPagination(params: URLSearchParams): Pagination {
  const page = parseInt32(params.get("page"), 1);
  const pageSizeRaw = parseInt32(params.get("pageSize"), DEFAULT_PAGE_SIZE);
  const pageSize = Math.min(Math.max(pageSizeRaw, 1), MAX_PAGE_SIZE);
  return { page, pageSize, skip: (page - 1) * pageSize, take: pageSize };
}

export type DonationFilterSpec = {
  startMs: number | null;
  endMs: number | null;
  status: DonationStatus | null;
  causeCode: string | null;
  q: string;
};

export type ContactFilterSpec = {
  startMs: number | null;
  endMs: number | null;
  status: SubmissionStatus | null;
  q: string;
};

export type InquiryFilterSpec = {
  startMs: number | null;
  endMs: number | null;
  status: SubmissionStatus | null;
  type: InquiryType | null;
  q: string;
};

export function parseDonationFilters(params: URLSearchParams) {
  const from = parseDate(params.get("from"));
  const to = parseDate(params.get("to"));
  const { startMs, endMs } = dateBounds(from, to);
  const filter: DonationFilterSpec = {
    startMs,
    endMs,
    status: parseDonationStatus(params.get("status")),
    causeCode: parseSearchString(params.get("causeCode")) || null,
    q: parseSearchString(params.get("q")),
  };
  return { filter, pagination: readPagination(params) };
}

export function filterDonations(rows: DonationRow[], filter: DonationFilterSpec): DonationRow[] {
  return rows.filter((r) => {
    if (!matchesDate(r.createdAt, filter.startMs, filter.endMs)) return false;
    if (filter.status && r.status !== filter.status) return false;
    if (filter.causeCode && r.campaign?.causeCode !== filter.causeCode) return false;
    if (!matchesQuery(filter.q, [r.donorName, r.email, r.phone])) return false;
    return true;
  });
}

export function parseContactFilters(params: URLSearchParams) {
  const from = parseDate(params.get("from"));
  const to = parseDate(params.get("to"));
  const { startMs, endMs } = dateBounds(from, to);
  const filter: ContactFilterSpec = {
    startMs,
    endMs,
    status: parseSubmissionStatus(params.get("status")),
    q: parseSearchString(params.get("q")),
  };
  return { filter, pagination: readPagination(params) };
}

export function filterContacts(rows: ContactRow[], filter: ContactFilterSpec): ContactRow[] {
  return rows.filter((r) => {
    if (!matchesDate(r.createdAt, filter.startMs, filter.endMs)) return false;
    if (filter.status && r.status !== filter.status) return false;
    if (!matchesQuery(filter.q, [r.name, r.email, r.phone])) return false;
    return true;
  });
}

export function parseInquiryFilters(params: URLSearchParams) {
  const from = parseDate(params.get("from"));
  const to = parseDate(params.get("to"));
  const { startMs, endMs } = dateBounds(from, to);
  const filter: InquiryFilterSpec = {
    startMs,
    endMs,
    status: parseSubmissionStatus(params.get("status")),
    type: parseInquiryType(params.get("type")),
    q: parseSearchString(params.get("q")),
  };
  return { filter, pagination: readPagination(params) };
}

export function filterInquiries(rows: InquiryRow[], filter: InquiryFilterSpec): InquiryRow[] {
  return rows.filter((r) => {
    if (!matchesDate(r.createdAt, filter.startMs, filter.endMs)) return false;
    if (filter.status && r.status !== filter.status) return false;
    if (filter.type && r.type !== filter.type) return false;
    if (!matchesQuery(filter.q, [r.name, r.email, r.phone])) return false;
    return true;
  });
}

export const DONATION_STATUSES = [...DONATION_STATUS_VALUES];
export const SUBMISSION_STATUSES = [...SUBMISSION_STATUS_VALUES];
export const INQUIRY_TYPES = [...INQUIRY_TYPE_VALUES];

export type { ContactRow, DonationRow, InquiryRow };

export const DONATION_COLUMNS: ExportColumn<DonationRow>[] = [
  { header: "Created", key: "createdAt", width: 20, numFmt: "yyyy-mm-dd hh:mm", value: (r) => r.createdAt },
  { header: "Donor Name", key: "donorName", width: 24, value: (r) => r.donorName },
  { header: "Email", key: "email", width: 28, value: (r) => r.email },
  { header: "Phone", key: "phone", width: 18, value: (r) => r.phone },
  { header: "Amount (INR)", key: "amountInr", width: 14, numFmt: "#,##0", value: (r) => r.amountInr },
  { header: "Campaign", key: "campaignLabel", width: 22, value: (r) => r.campaign?.title ?? r.campaignLabel ?? "" },
  { header: "Cause Code", key: "causeCode", width: 16, value: (r) => r.campaign?.causeCode ?? "" },
  { header: "Status", key: "status", width: 16, value: (r) => r.status },
  { header: "PAN", key: "panNumber", width: 14, value: (r) => r.panNumber ?? "" },
  { header: "Date of Birth", key: "dateOfBirth", width: 14, numFmt: "yyyy-mm-dd", value: (r) => r.dateOfBirth ?? "" },
  { header: "Country", key: "country", width: 14, value: (r) => r.country },
  { header: "State", key: "state", width: 16, value: (r) => r.state ?? "" },
  { header: "City", key: "city", width: 16, value: (r) => r.city ?? "" },
  { header: "Address", key: "address", width: 32, value: (r) => r.address ?? "" },
  { header: "Pincode", key: "pincode", width: 10, value: (r) => r.pincode ?? "" },
  { header: "Consent to Contact", key: "consentToContact", width: 12, value: (r) => (r.consentToContact ? "Yes" : "No") },
  { header: "Source Page", key: "sourcePage", width: 22, value: (r) => r.sourcePage },
  { header: "Notes", key: "notes", width: 30, value: (r) => r.notes ?? "" },
];

export const CONTACT_COLUMNS: ExportColumn<ContactRow>[] = [
  { header: "Created", key: "createdAt", width: 20, numFmt: "yyyy-mm-dd hh:mm", value: (r) => r.createdAt },
  { header: "Name", key: "name", width: 24, value: (r) => r.name },
  { header: "Email", key: "email", width: 28, value: (r) => r.email },
  { header: "Phone", key: "phone", width: 18, value: (r) => r.phone },
  { header: "Message", key: "message", width: 50, value: (r) => r.message },
  { header: "Status", key: "status", width: 14, value: (r) => r.status },
  { header: "Source Page", key: "sourcePage", width: 22, value: (r) => r.sourcePage },
];

export const INQUIRY_COLUMNS: ExportColumn<InquiryRow>[] = [
  { header: "Created", key: "createdAt", width: 20, numFmt: "yyyy-mm-dd hh:mm", value: (r) => r.createdAt },
  { header: "Type", key: "type", width: 14, value: (r) => r.type },
  { header: "Name", key: "name", width: 24, value: (r) => r.name },
  { header: "Email", key: "email", width: 28, value: (r) => r.email },
  { header: "Phone", key: "phone", width: 18, value: (r) => r.phone },
  { header: "Message", key: "message", width: 50, value: (r) => r.message ?? "" },
  { header: "Status", key: "status", width: 14, value: (r) => r.status },
  { header: "Source Page", key: "sourcePage", width: 22, value: (r) => r.sourcePage },
];
