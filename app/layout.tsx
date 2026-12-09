import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const description = "Jejak Nilai, Etika, dan Kearifan Bali di Dunia Digital";

export const metadata: Metadata = {
  title: "Pancasila dalam Budaya",
  description,
  icons: { icon: "/logo-mark.png", shortcut: "/logo-mark.png", apple: "/logo-mark.png" },
  openGraph: { title: "Pancasila dalam Budaya", description, type: "website", locale: "id_ID" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${display.variable} ${body.variable}`}>
        <a className="sr-only focus:not-sr-only" href="#konten">Lewati ke konten</a>
        <Navbar />
        <div className="page-shell" id="konten">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
