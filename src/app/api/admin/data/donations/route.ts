import { NextResponse } from "next/server";

import { filterDonations, parseDonationFilters } from "@/lib/admin-filters";
import { isDatabaseConfigured } from "@/lib/form-submissions";
import { listDonationIntents } from "@/lib/google-sheets";

export async function GET(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Google Sheets database is not configured." }, { status: 503 });
  }

  const params = new URL(request.url).searchParams;
  const { filter, pagination } = parseDonationFilters(params);

  try {
    const allRows = await listDonationIntents();
    const filtered = filterDonations(allRows, filter);
    const total = filtered.length;
    const rows = filtered.slice(pagination.skip, pagination.skip + pagination.take);

    return NextResponse.json({ total, page: pagination.page, pageSize: pagination.pageSize, rows });
  } catch (error) {
    console.error("admin/data/donations failed", error);
    return NextResponse.json({ error: "Failed to load donations." }, { status: 500 });
  }
}
