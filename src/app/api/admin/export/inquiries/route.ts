import { NextResponse } from "next/server";

import { INQUIRY_COLUMNS, filterInquiries, parseInquiryFilters } from "@/lib/admin-filters";
import { buildWorkbookBuffer, exportFilename } from "@/lib/excel-export";
import { isDatabaseConfigured } from "@/lib/form-submissions";
import { listEngagementInquiries } from "@/lib/google-sheets";

export const dynamic = "force-dynamic";

const MAX_ROWS = 50000;

export async function GET(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Google Sheets database is not configured." }, { status: 503 });
  }

  const params = new URL(request.url).searchParams;
  const { filter } = parseInquiryFilters(params);

  try {
    const allRows = await listEngagementInquiries();
    const rows = filterInquiries(allRows, filter).slice(0, MAX_ROWS);

    const buffer = await buildWorkbookBuffer({
      sheetName: "Engagement Inquiries",
      columns: INQUIRY_COLUMNS,
      rows,
    });

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${exportFilename("inquiries")}"`,
        "Cache-Control": "no-store",
        "X-Row-Count": String(rows.length),
        "X-Row-Limit": String(MAX_ROWS),
      },
    });
  } catch (error) {
    console.error("admin/export/inquiries failed", error);
    return NextResponse.json({ error: "Failed to export inquiries." }, { status: 500 });
  }
}
