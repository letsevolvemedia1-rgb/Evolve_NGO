import { NextResponse } from "next/server";

import { filterContacts, parseContactFilters } from "@/lib/admin-filters";
import { isDatabaseConfigured } from "@/lib/form-submissions";
import { listContactSubmissions } from "@/lib/google-sheets";

export async function GET(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Google Sheets database is not configured." }, { status: 503 });
  }

  const params = new URL(request.url).searchParams;
  const { filter, pagination } = parseContactFilters(params);

  try {
    const allRows = await listContactSubmissions();
    const filtered = filterContacts(allRows, filter);
    const total = filtered.length;
    const rows = filtered.slice(pagination.skip, pagination.skip + pagination.take);

    return NextResponse.json({ total, page: pagination.page, pageSize: pagination.pageSize, rows });
  } catch (error) {
    console.error("admin/data/contacts failed", error);
    return NextResponse.json({ error: "Failed to load contacts." }, { status: 500 });
  }
}
