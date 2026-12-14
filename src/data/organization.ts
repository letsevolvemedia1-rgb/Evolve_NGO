export interface AuditReportItem {
  id: string;
  financialYear: string;
  title: string;
  summary: string;
  /** Place PDF files inside public/reports/ and set the path here (e.g. "/reports/audit-fy-2024-25.pdf"). */
  pdfPath: string | null;
}

/**
 * ============================================================================
 * ORGANIZATION IDENTITY, LEGAL & TRANSPARENCY CONFIGURATION
 * ============================================================================
 * Edit this single file to fill in your official registration numbers and
 * attach the 3-year audited financial report PDFs once placed in `public/reports/`.
 */
export const ORGANIZATION = {
  name: "Evolve Sangh Foundation",
  shortName: "EVOLVE",
  tagline: "Living · Loving · Learning",
  legalType: "Section 8 Non-Profit",
  /** Add your official MCA Section 8 Corporate Identity Number (e.g. "U85300UP2022NPL...") */
  cin: "",
  /** Add your official Income Tax 12A Registration Number */
  registration12A: "",
  /** Add your official NITI Aayog NGO DARPAN Unique ID (e.g. "UP/2023/...") */
  darpanId: "",
  /** Verified from existing donation declaration */
  pan: "AAGCE2085A",
  /** Verified from existing donation declaration */
  section80G: "AAGCE2085A24LK01",
  address: "13 Avantipuram, Kalyanpur, Kanpur - 208024, Uttar Pradesh",
  shortAddress: "13 Avantipuram, Kalyanpur, Kanpur - 208024",
  phones: ["+91 9151050780", "+91 9151050778"],
  email: "letsevolve.official@gmail.com",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100086502872495",
    twitter: "https://twitter.com/LetsEvolveOffi2",
    instagram:
      "https://www.instagram.com/evolve_sangh_foundation?igsh=MXQwamptOXN3b3ZyYg%3D%3D&utm_source=qr",
    linkedin:
      "https://www.linkedin.com/company/evolve-sangh-foundation/about/?viewAsMember=true",
    youtube: "https://www.youtube.com/c/Evolve_108",
  },
} as const;

export const AUDIT_REPORTS: AuditReportItem[] = [
  {
    id: "fy-2024-25",
    financialYear: "FY 2024–25",
    title: "Annual Audited Financial Statement (FY 2024–25)",
    summary:
      "Audited income & expenditure statement covering youth welfare centers, free meal drives, education kits, and Heritage Walk initiatives.",
    pdfPath: null,
  },
  {
    id: "fy-2023-24",
    financialYear: "FY 2023–24",
    title: "Annual Audited Financial Statement (FY 2023–24)",
    summary:
      "Audited financial report detailing program utilization across food distribution, educational outreach, and campus centers.",
    pdfPath: null,
  },
  {
    id: "fy-2022-23",
    financialYear: "FY 2022–23",
    title: "Annual Audited Financial Statement (FY 2022–23)",
    summary:
      "Audited annual accounts reflecting foundational grants, donor contributions, and community relief operations.",
    pdfPath: null,
  },
];
