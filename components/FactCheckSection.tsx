"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { revealOnView } from "@/components/revealMotion";

type Answer = "hoaks" | "fakta";

const verificationSteps = [
  "Cek informasi gempa dan peringatan tsunami di kanal resmi BMKG, bukan dari video atau pesan berantai.",
  "Telusuri tanggal dan asal rekaman dengan pencarian gambar balik (misalnya Google Lens) untuk melihat apakah video itu pernah muncul sebelumnya.",
  "Cari apakah media tepercaya atau pemeriksa fakta sudah membahas klaim yang sama sebelum membagikannya.",
];

export default function FactCheckSection() {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section className="fact-section" id="cek-fakta" aria-labelledby="fact-title">
      <div className="fact-section-inner">
        <motion.div className="fact-intro" {...revealOnView(Boolean(reduceMotion))}>
          <p className="eyebrow">04 · CEK FAKTA</p>
          <h2 id="fact-title">Bisakah Kamu Membedakannya?</h2>
          <p>Coba satu contoh. Baca klaimnya, tebak, lalu lihat faktanya.</p>
        </motion.div>

        <motion.div className="fact-content" {...revealOnView(Boolean(reduceMotion), 0.12)}>
          <motion.div className="fact-card" {...revealOnView(Boolean(reduceMotion), 0.1)}>
            <div className="fact-claim">
              <p className="fact-card-label">Video lama</p>
              <blockquote>“Gempa besar dan tsunami baru saja melanda Bali pada 14 Juli 2026.”</blockquote>
              <p className="fact-question">Menurutmu, klaim ini...</p>
              <div className="fact-choices" aria-label="Pilih jawabanmu">
                <button suppressHydrationWarning aria-pressed={answer === "hoaks"} className="fact-choice" onClick={() => setAnswer("hoaks")} type="button">Hoaks</button>
                <button suppressHydrationWarning aria-pressed={answer === "fakta"} className="fact-choice" onClick={() => setAnswer("fakta")} type="button">Fakta</button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {answer && (
                <motion.div
                  animate={{ height: "auto", opacity: 1, y: 0 }}
                  className="fact-answer"
                  exit={{ height: 0, opacity: 0, y: reduceMotion ? 0 : -5 }}
                  initial={{ height: 0, opacity: 0, y: reduceMotion ? 0 : 5 }}
                  transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="fact-answer-heading">
                    <span className="fact-verdict">Hoaks</span>
                    <p>{answer === "hoaks" ? "Tebakanmu tepat." : "Tebakanmu keliru."}</p>
                  </div>
                  <h3>Faktanya</h3>
                  <p className="fact-explanation">BMKG Bali hanya mencatat dua gempa kecil pada 14 Juli 2026, yaitu di Kuta Selatan (magnitudo 2,5) dan Gianyar (magnitudo 2,1). Keduanya tidak memicu tsunami. Video yang beredar memakai rekaman lama dari kejadian di Medan (2025) dan Nusa Penida (2022).</p>
                  <h3>Cara memeriksanya</h3>
                  <ol>
                    {verificationSteps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                  <div className="fact-source-row">
                    <p>Sumber: <a className="fact-source-link" href="https://inp.polri.go.id/artikel/video-claims-of-earthquake-and-tsunami-in-bali-is-fake" target="_blank" rel="noopener noreferrer">INP Polri, 21 Juli 2026 (artikel berbahasa Inggris)</a></p>
                    <button suppressHydrationWarning className="fact-retry" onClick={() => setAnswer(null)} type="button">Coba lagi</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="fact-footer">
            <p>Masih ada kartu hoaks lain dan lima soal kuis menunggu di halaman Cek Fakta.</p>
            <Link className="text-link-button" href="/cek-fakta">Ikuti Kuis Lengkapnya</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
