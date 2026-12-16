import type { Metadata } from "next";
import { Inter, Oswald, Open_Sans, League_Gothic } from "next/font/google";
import { Chrome } from "@/components/layout/Chrome";
import { LenisProvider } from "@/components/providers/LenisProvider";
import "lenis/dist/lenis.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

const leagueGothic = League_Gothic({
  variable: "--font-league-gothic",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: {
    default: "Evolve Sangh Foundation | Living, Loving, Learning",
    template: "%s | Evolve Sangh Foundation",
  },
  description:
    "Evolve Sangh Foundation is a Section 8 nonprofit uplifting underprivileged youth across India through free meals, youth welfare centers, access to education, value education, and community outreach.",
  openGraph: {
    type: "website",
    siteName: "Evolve Sangh Foundation",
    title: "Evolve Sangh Foundation | Living, Loving, Learning",
    description:
      "Empowering underprivileged youth and communities across India through holistic education, nutrition, wellness, and youth welfare.",
  },
  icons: {
    icon: "/nav/EVOLVE_final_LOGO%201.png",
    shortcut: "/nav/EVOLVE_final_LOGO%201.png",
    apple: "/nav/EVOLVE_final_LOGO%201.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${oswald.variable} ${openSans.variable} ${leagueGothic.variable} antialiased font-sans`}
      >
        <LenisProvider>
          <Chrome>{children}</Chrome>
        </LenisProvider>
      </body>
    </html>
  );
}
