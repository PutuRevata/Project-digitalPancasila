"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import CommitmentSection from "@/components/CommitmentSection";
import { revealOnView } from "@/components/revealMotion";

const sharingSteps = [
  { number: "01", title: "Unduh kartumu", description: "Simpan gambarnya ke ponsel atau laptop." },
  { number: "02", title: "Buka Instagram atau TikTok", description: "Pilih Story atau unggahan baru, lalu tambahkan kartumu." },
  { number: "03", title: "Ajak temanmu", description: "Tulis ajakan singkat dan sertakan #PancasilaDalamBudaya." },
] as const;

const projectParts = [
  { number: "01", title: "Pancasila", description: "Lima sila sebagai pegangan di dunia maya." },
  { number: "02", title: "Etika informasi", description: "Saring sebelum share, hormati orang di balik layar, hargai karya." },
  { number: "03", title: "Budaya Bali", description: "Lawar, Tari Kecak, gamelan, dan ukiran sebagai teladan." },
] as const;

export default function KomitmenPageContent() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <main className="komitmen-page">
      <section className="budaya-page-hero komitmen-page-hero" aria-labelledby="komitmen-page-title">
        <Image alt="" className="budaya-page-image" fill priority sizes="(max-width: 1023px) calc(100vw - 36px), 1440px" src="/images/mainBackground2.jpg" />
        <div className="budaya-page-shade" aria-hidden="true" />
        <motion.div className="budaya-page-copy" {...revealOnView(reduceMotion)}>
          <p className="budaya-page-kicker">Tulis janjimu, ajak temanmu</p>
          <h1 id="komitmen-page-title">Satu Janji Kecil</h1>
          <p className="budaya-page-description">Setelah tahu caranya, saatnya mencoba. Pilih satu kebiasaan baik, buat kartunya, lalu ajak teman-temanmu melakukan hal yang sama.</p>
          <Link className="button-gold" href="#buat-kartumu">Buat Kartu Saya</Link>
        </motion.div>
      </section>

      <CommitmentSection page />

      <section className="komitmen-content-section komitmen-sharing" aria-labelledby="komitmen-sharing-title">
        <div className="komitmen-section-heading">
          <motion.p className="eyebrow" {...revealOnView(reduceMotion)}>Sebarkan kebaikan</motion.p>
          <motion.h2 id="komitmen-sharing-title" {...revealOnView(reduceMotion, 0.06)}>Tiga Langkah Berbagi di Media Sosial</motion.h2>
        </div>
        <div className="komitmen-steps-grid">
          {sharingSteps.map((step, index) => (
            <motion.article key={`share-step-${step.number}`} className="komitmen-step-card" {...revealOnView(reduceMotion, index * 0.06)}>
              <p className="komitmen-card-number">{step.number}</p>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.article>
          ))}
        </div>
        <motion.p className="komitmen-sharing-note" {...revealOnView(reduceMotion, 0.2)}>Website ini tidak mengunggah apa pun ke akunmu. Kamu yang memilih kapan dan di mana membagikannya.</motion.p>
      </section>

      <section className="komitmen-content-section komitmen-about" aria-labelledby="komitmen-about-title">
        <div className="komitmen-section-heading">
          <motion.p className="eyebrow" {...revealOnView(reduceMotion)}>Tentang proyek</motion.p>
          <motion.h2 id="komitmen-about-title" {...revealOnView(reduceMotion, 0.06)}>Tiga Hal yang Kami Satukan</motion.h2>
          <motion.p {...revealOnView(reduceMotion, 0.12)}>Proyek ini merangkai nilai Pancasila, etika mengelola informasi, dan budaya Bali ke dalam satu karya digital.</motion.p>
        </div>
        <div className="komitmen-about-grid">
          {projectParts.map((part, index) => (
            <motion.article key={`project-part-${part.number}`} className="komitmen-about-card" {...revealOnView(reduceMotion, index * 0.06)}>
              <p className="komitmen-card-number">{part.number}</p>
              <h3>{part.title}</h3>
              <p>{part.description}</p>
            </motion.article>
          ))}
        </div>
        <motion.p className="komitmen-about-note" {...revealOnView(reduceMotion, 0.2)}>Isu yang diangkat: hoaks, ujaran kebencian, dan pelanggaran privasi.</motion.p>
      </section>

      <section className="budaya-page-hero budaya-closing-hero komitmen-closing-hero" aria-labelledby="komitmen-closing-title">
        <Image alt="" className="budaya-page-image" fill sizes="(max-width: 1023px) calc(100vw - 36px), 1440px" src="/images/mainBackground3.jpg" />
        <div className="budaya-page-shade" aria-hidden="true" />
        <motion.div className="budaya-page-copy budaya-closing-copy" {...revealOnView(reduceMotion)}>
          <h2 id="komitmen-closing-title">Sampai Jumpa di Linimasa</h2>
          <p className="budaya-page-description">Menjaga budaya dan menjaga informasi sama-sama dimulai dari satu jeda kecil. Terima kasih sudah menjelajah.</p>
          <Link className="button-gold" href="/">Kembali ke Beranda</Link>
        </motion.div>
      </section>
    </main>
  );
}
