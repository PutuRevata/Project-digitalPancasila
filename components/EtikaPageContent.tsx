"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { revealOnView } from "@/components/revealMotion";

const habits = [
  {
    number: "01",
    sila: "Sila 4",
    title: "Saring sebelum share",
    description: "Kabar bohong gampang menyebar karena kita buru-buru. Jeda sebentar bisa menghentikannya.",
    actions: ["Lihat siapa penulisnya dan kapan ditulis.", "Cari kabar yang sama di media tepercaya.", "Masih ragu? Jangan share dulu."],
  },
  {
    number: "02",
    sila: "Sila 2",
    title: "Hormati orang di balik layar",
    description: "Di balik setiap foto, chat, dan komentar ada orang sungguhan.",
    actions: ["Minta izin dulu sebelum membagikan foto atau tangkapan layar orang lain.", "Samarkan nama, wajah, nomor, atau alamat kalau perlu.", "Tulis komentar seolah kamu bicara langsung di depan orangnya."],
  },
  {
    number: "03",
    sila: "Sila 5",
    title: "Hargai karya",
    description: "Setiap foto, tulisan, atau video dibuat dengan usaha seseorang.",
    actions: ["Cantumkan sumber dan nama pembuatnya.", "Pakai karya berlisensi bebas, atau minta izin dulu.", "Kasih keterangan kalau gambarnya buatan AI."],
  },
];

const principles = [
  { number: "01", name: "Ketuhanan Yang Maha Esa", action: "Hormati keyakinan orang lain. Jangan mengejek agama atau upacara orang lain di komentar." },
  { number: "02", name: "Kemanusiaan yang Adil dan Beradab", action: "Jaga martabat sesama. Jangan menyebar rahasia atau data pribadi orang." },
  { number: "03", name: "Persatuan Indonesia", action: "Rawat kebersamaan. Bagikan yang mempersatukan, jangan yang memecah belah." },
  { number: "04", name: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan", action: "Berpikir jernih dan berdiskusi sehat. Dengarkan dulu pendapat yang berbeda sebelum menanggapi." },
  { number: "05", name: "Keadilan Sosial bagi Seluruh Rakyat Indonesia", action: "Bersikap adil. Beri kredit untuk pembuat karya, dan bagikan informasi yang berguna." },
];

export default function EtikaPageContent() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="etika-page">
      <section className="budaya-page-hero etika-page-hero" aria-labelledby="etika-title">
        <Image alt="" className="budaya-page-image" fill priority sizes="(max-width: 1023px) calc(100vw - 36px), 1440px" src="/images/mainBackground1.jpg" />
        <div className="budaya-page-shade" aria-hidden="true" />
        <motion.div className="budaya-page-copy etika-hero-copy" {...revealOnView(reduceMotion)}>
          <p className="budaya-page-kicker">Pikir dulu, baru posting</p>
          <h1 id="etika-title">Bijak Bermedia</h1>
          <p className="budaya-page-description">Dunia maya itu ruang bersama. Yuk, belajar tiga kebiasaan sederhana supaya kita bijak saat membaca, membagikan, dan berkomentar.</p>
          <a className="button-gold" href="#kebiasaan">Mulai Belajar <ArrowRight size={16} aria-hidden="true" /></a>
        </motion.div>
        <a className="etika-scroll" href="#kebiasaan" aria-label="Lanjut ke kebiasaan kecil"><ChevronDown size={22} aria-hidden="true" /></a>
      </section>

      <section className="etika-habits" id="kebiasaan" aria-labelledby="kebiasaan-title">
        <motion.header className="etika-section-heading" {...revealOnView(reduceMotion)}>
          <h2 id="kebiasaan-title">Tiga Kebiasaan, Dampaknya Besar</h2>
          <p>Tidak rumit. Mulai dari satu unggahan atau satu pesan hari ini.</p>
        </motion.header>
        <div className="etika-habit-grid">
          {habits.map((habit, index) => (
            <motion.article className="etika-habit-card" {...revealOnView(reduceMotion, index * 0.06)} key={habit.number}>
              <div className="etika-card-meta"><span className="etika-card-number">{habit.number}</span><span className="etika-sila-tag">{habit.sila}</span></div>
              <h3>{habit.title}</h3>
              <p className="etika-card-description">{habit.description}</p>
              <ul>{habit.actions.map((action) => <li key={action}>{action}</li>)}</ul>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="etika-principles" aria-labelledby="pancasila-title">
        <div className="etika-principles-inner">
          <motion.header className="etika-section-heading" {...revealOnView(reduceMotion)}>
            <h2 id="pancasila-title">Lima Sila, Lima Aksi di Dunia Maya</h2>
            <p>Pancasila bukan cuma hafalan. Ini cara menerapkannya setiap kali kita pegang ponsel.</p>
          </motion.header>
          <div className="etika-principles-grid">
            {principles.map((principle, index) => (
              <motion.article className="etika-principle-card" {...revealOnView(reduceMotion, index * 0.04)} key={principle.number}>
                <span className="etika-principle-number">{principle.number}</span>
                <div><p className="etika-principle-label">Sila {Number(principle.number)}</p><h3>{principle.name}</h3></div>
                <p className="etika-principle-action">{principle.action}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="budaya-page-hero budaya-closing-hero etika-closing-hero" aria-labelledby="etika-closing-title">
        <Image alt="" className="budaya-page-image" fill sizes="(max-width: 1023px) calc(100vw - 36px), 1440px" src="/images/mainBackground3.jpg" />
        <div className="budaya-page-shade" aria-hidden="true" />
        <motion.div className="budaya-page-copy budaya-closing-copy etika-closing-copy" {...revealOnView(reduceMotion)}>
          <h2 id="etika-closing-title">Sudah Paham? Saatnya Diuji.</h2>
          <p className="budaya-page-description">Coba terapkan lewat kartu hoaks dan kuis singkat.</p>
          <Link className="button-gold" href="/cek-fakta">Lanjut ke Cek Fakta <ArrowRight size={16} aria-hidden="true" /></Link>
        </motion.div>
      </section>
    </main>
  );
}
