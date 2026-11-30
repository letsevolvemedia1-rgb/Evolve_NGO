import type { SelectedStudent } from "@/data/heritage-walk-selected-students";

/**
 * Generates a valid, multi-page PDF 1.4 document in pure TypeScript (no external dependencies)
 * using built-in Helvetica / Helvetica-Bold fonts for the Selected Students directory.
 */

function toPdfAscii(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[^\x20-\x7E]/g, " ");
}

function escapePdfText(value: string): string {
  return toPdfAscii(value)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function truncateText(value: string, maxChars: number): string {
  const clean = toPdfAscii(value).trim();
  if (clean.length <= maxChars) return clean;
  return `${clean.slice(0, Math.max(0, maxChars - 3))}...`;
}

export function buildSelectedStudentsPdfBytes(
  students: SelectedStudent[],
  subtitle?: string,
): Uint8Array {
  const pageWidth = 595; // A4 portrait width in pt
  const pageHeight = 842; // A4 portrait height in pt
  const marginX = 44;
  const rowsPerPage = 26;
  const pages: SelectedStudent[][] = [];

  for (let i = 0; i < students.length; i += rowsPerPage) {
    pages.push(students.slice(i, i + rowsPerPage));
  }
  if (pages.length === 0) {
    pages.push([]);
  }

  const generatedDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const objects: string[] = [];
  const addObject = (body: string): number => {
    objects.push(body);
    return objects.length;
  };

  // Reserve 1: Catalog, 2: Pages, 3: Font Regular, 4: Font Bold
  const catalogId = addObject("");
  const pagesId = addObject("");
  const fontRegularId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const fontBoldId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

  const pageIds: number[] = [];

  pages.forEach((pageRows, pageIndex) => {
    const cmds: string[] = [];

    // Header band (#0067A5 -> rgb 0, 0.404, 0.647)
    cmds.push("0 0.404 0.647 rg");
    cmds.push(`0 ${pageHeight - 86} ${pageWidth} 86 re f`);

    // Orange accent strip (#FFA500 -> rgb 1, 0.647, 0)
    cmds.push("1 0.647 0 rg");
    cmds.push(`0 ${pageHeight - 90} ${pageWidth} 4 re f`);

    // Header text (white)
    cmds.push("1 1 1 rg");
    cmds.push("BT");
    cmds.push("/F2 15 Tf");
    cmds.push(`${marginX} ${pageHeight - 36} Td`);
    cmds.push(`(${escapePdfText("EVOLVE SANGH FOUNDATION")}) Tj`);
    cmds.push("0 -18 Td");
    cmds.push("/F1 11 Tf");
    cmds.push(
      `(${escapePdfText("Heritage Walk - South India Tour 2026 | Selected Candidates List")}) Tj`,
    );
    cmds.push("ET");

    // Summary line
    cmds.push("0.15 0.2 0.28 rg");
    cmds.push("BT");
    cmds.push("/F2 9.5 Tf");
    cmds.push(`${marginX} ${pageHeight - 114} Td`);
    const summaryText = subtitle
      ? `Total Listed: ${students.length} | ${subtitle} | Generated: ${generatedDate}`
      : `Total Selected Students: ${students.length} | Generated: ${generatedDate}`;
    cmds.push(`(${escapePdfText(summaryText)}) Tj`);
    cmds.push("ET");

    // Table header bar
    const tableTop = pageHeight - 134;
    const rowHeight = 23;
    const tableWidth = pageWidth - marginX * 2;
    const col1X = marginX + 10;
    const col2X = marginX + 68;
    const col3X = marginX + 278;

    cmds.push("0.0 0.188 0.337 rg"); // #003056
    cmds.push(`${marginX} ${tableTop - rowHeight} ${tableWidth} ${rowHeight} re f`);

    cmds.push("1 1 1 rg");
    cmds.push("BT");
    cmds.push("/F2 9.5 Tf");
    cmds.push(`${col1X} ${tableTop - 15} Td`);
    cmds.push("(S.No.) Tj");
    cmds.push(`${col2X - col1X} 0 Td`);
    cmds.push("(Student Name) Tj");
    cmds.push(`${col3X - col2X} 0 Td`);
    cmds.push("(College / Institution) Tj");
    cmds.push("ET");

    // Rows
    pageRows.forEach((student, rowIdx) => {
      const yTop = tableTop - rowHeight * (rowIdx + 1);
      const yBottom = yTop - rowHeight;

      if (rowIdx % 2 === 1) {
        cmds.push("0.945 0.965 0.985 rg");
        cmds.push(`${marginX} ${yBottom} ${tableWidth} ${rowHeight} re f`);
      }

      // Row bottom border
      cmds.push("0.85 0.88 0.92 RG");
      cmds.push("0.5 w");
      cmds.push(`${marginX} ${yBottom} m ${marginX + tableWidth} ${yBottom} l S`);

      cmds.push("0.1 0.14 0.2 rg");
      cmds.push("BT");
      cmds.push("/F1 9 Tf");
      cmds.push(`${col1X} ${yTop - 15} Td`);
      cmds.push(`(${escapePdfText(String(student.serialNumber))}) Tj`);
      cmds.push(`${col2X - col1X} 0 Td`);
      cmds.push(`(${escapePdfText(truncateText(student.name, 36))}) Tj`);
      cmds.push(`${col3X - col2X} 0 Td`);
      cmds.push(`(${escapePdfText(truncateText(student.institution, 42))}) Tj`);
      cmds.push("ET");
    });

    if (pageRows.length === 0) {
      cmds.push("0.4 0.45 0.5 rg");
      cmds.push("BT");
      cmds.push("/F1 10 Tf");
      cmds.push(`${col1X} ${tableTop - 44} Td`);
      cmds.push("(No candidates match the current filter.) Tj");
      cmds.push("ET");
    }

    // Footer
    cmds.push("0.42 0.47 0.54 rg");
    cmds.push("BT");
    cmds.push("/F1 8.5 Tf");
    cmds.push(`${marginX} 34 Td`);
    cmds.push(
      `(${escapePdfText(
        "Evolve Sangh Foundation | Queries: letsevolve.official@gmail.com",
      )}) Tj`,
    );
    cmds.push(`${tableWidth - 70} 0 Td`);
    cmds.push(`(${escapePdfText(`Page ${pageIndex + 1} of ${pages.length}`)}) Tj`);
    cmds.push("ET");

    const streamContent = cmds.join("\n");
    const streamId = addObject(
      `<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream`,
    );
    const pageId = addObject(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${streamId} 0 R >>`,
    );
    pageIds.push(pageId);
  });

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];

  objects.forEach((objBody, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${objBody}\nendobj\n`;
  });

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}

export function downloadSelectedStudentsPdf(
  students: SelectedStudent[],
  options?: { filename?: string; subtitle?: string },
): void {
  const bytes = buildSelectedStudentsPdfBytes(students, options?.subtitle);
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = options?.filename ?? "Heritage-Walk-2026-Selected-Students.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
