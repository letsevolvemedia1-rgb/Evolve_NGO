import { NextResponse } from "next/server";

import {
  DONATION_COLUMNS,
  filterDonations,
  parseDonationFilters,
  MAX_PAGE_SIZE,
} from "@/lib/admin-filters";
import { buildWorkbookBuffer, exportFilename } from "@/lib/excel-export";
import { isDatabaseConfigured } from "@/lib/form-submissions";
import { listDonationIntents } from "@/lib/google-sheets";

export const dynamic = "force-dynamic";

const MAX_ROWS = 50000;

export async function GET(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Google Sheets database is not configured." }, { status: 503 });
  }

  const params = new URL(request.url).searchParams;
  const { filter } = parseDonationFilters(params);

  try {
    const allRows = await listDonationIntents();
    const rows = filterDonations(allRows, filter).slice(0, MAX_ROWS);

    const buffer = await buildWorkbookBuffer({
      sheetName: "Donations",
      columns: DONATION_COLUMNS,
      rows,
    });

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${exportFilename("donations")}"`,
        "Cache-Control": "no-store",
        "X-Row-Count": String(rows.length),
        "X-Row-Limit": String(MAX_ROWS),
        "X-Page-Size-Limit": String(MAX_PAGE_SIZE),
      },
    });
  } catch (error) {
    console.error("admin/export/donations failed", error);
    return NextResponse.json({ error: "Failed to export donations." }, { status: 500 });
  }
}
