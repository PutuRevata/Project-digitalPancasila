"use client";

import HeroVisual from "@/components/HeroVisual";
import CultureCarousel from "@/components/CultureCarousel";
import FactCheckSection from "@/components/FactCheckSection";
import CommitmentSection from "@/components/CommitmentSection";
import ClosingSection from "@/components/ClosingSection";
import { revealOnLoad, revealOnView } from "@/components/revealMotion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

const issues = [
  {
    number: "01",
    title: "Kabar yang Terlalu Cepat Dipercaya",
    description: "Informasi keliru sering menyebar lebih cepat daripada klarifikasinya, apalagi bila dikemas dengan judul yang memancing emosi. Satu hal sederhana bisa memutus rantainya: periksa sumber sebelum menekan bagikan.",
    data: "Ditemukan 1.890 konten hoaks sepanjang 20 Okt 2024 - 6 Des 2025 (Komdigi).",
    source: "Koran Jakarta, 8 Des 2025",
    sourceUrl: "https://koran-jakarta.com/2025-12-08/menkomdigi-ada-1890-konten-hoaks-dalam-setahun-terakhir",
    sila: "Sila 4",
    silaText: "Berpikir jernih sebelum bersikap.",
  },
  {
    number: "02",
    title: "Kata yang Memecah",
    description: "Komentar yang merendahkan seseorang atau kelompok bisa diketik dalam hitungan detik, tetapi dampaknya pada rasa kebersamaan bisa bertahan lama.",
    data: "Ujaran kebencian menjadi risiko kedua dalam penilaian kesopanan warganet Indonesia: 27% (Microsoft Digital Civility Index, survei 2020).",
    source: "Metro TV",
    sourceUrl: "https://metrotvnews.com/read/bw6Co3jQ-ini-alasan-warganet-ri-dapat-julukan-netizen-paling-tak-sopan",
    sila: "Sila 3",
    silaText: "Perbedaan untuk merekatkan, bukan memisahkan.",
  },
  {
    number: "03",
    title: "Data yang Terlanjur Tersebar",
    description: "Foto, alamat, atau percakapan pribadi orang lain kerap dibagikan tanpa izin, seolah milik bersama. Di balik layar, ada manusia yang berhak dihormati.",
    data: "56 kasus dugaan pelanggaran perlindungan data pribadi tercatat Okt 2024 - Nov 2025 (Komdigi).",
    source: "detikInet, 28 Des 2025",
    sourceUrl: "https://inet.detik.com/law-and-policy/d-8281251/komdigi-terima-ratusan-aduan-soal-perlindungan-data-pribadi",
    sila: "Sila 2",
    silaText: "Martabat manusia di atas rasa penasaran.",
  },
] as const;

export default function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const [openIssue, setOpenIssue] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    const left = leftRef.current;
    if (!wrapper || !stage || !left) return;

    const desktop = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    let frame = 0;
    let listening = false;
    let visible = false;

    const reset = () => {
      stage.style.removeProperty("--p");
      stage.style.removeProperty("--left-shift");
      left.removeAttribute("aria-hidden");
      left.inert = false;
      left.classList.remove("hero-left-hidden");
    };

    const update = () => {
      frame = 0;
      if (!visible || !desktop.matches || reducedMotion.matches) return;
      const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
      const range = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const rawProgress = Math.min(1, Math.max(0, (window.scrollY - wrapperTop) / range));
      const easedProgress = rawProgress < 0.5
        ? 4 * rawProgress * rawProgress * rawProgress
        : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2;

      stage.style.setProperty("--p", easedProgress.toFixed(4));
      const hidden = rawProgress > 0.9;
      if (left.classList.contains("hero-left-hidden") !== hidden) {
        left.classList.toggle("hero-left-hidden", hidden);
        if (hidden) {
          left.setAttribute("aria-hidden", "true");
          left.inert = true;
          if (left.contains(document.activeElement)) (document.activeElement as HTMLElement).blur();
        } else {
          left.removeAttribute("aria-hidden");
          left.inert = false;
        }
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const measureLeftShift = () => {
      const style = window.getComputedStyle(left);
      const rightPadding = Number.parseFloat(style.paddingRight) || 0;
      stage.style.setProperty("--left-shift", `${left.offsetWidth - rightPadding + 80}px`);
    };

    const onResize = () => {
      measureLeftShift();
      requestUpdate();
    };

    const startListening = () => {
      if (listening) return;
      listening = true;
      measureLeftShift();
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      requestUpdate();
    };

    const stopListening = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", onResize);
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const configure = () => {
      observer?.disconnect();
      stopListening();
      if (!desktop.matches || reducedMotion.matches) {
        visible = false;
        reset();
        return;
      }
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) startListening();
        else stopListening();
      });
      observer.observe(wrapper);
      const bounds = wrapper.getBoundingClientRect();
      if (bounds.bottom >= 0 && bounds.top <= window.innerHeight) {
        visible = true;
        startListening();
      }
    };

    configure();
    desktop.addEventListener("change", configure);
    reducedMotion.addEventListener("change", configure);
    return () => {
      desktop.removeEventListener("change", configure);
      reducedMotion.removeEventListener("change", configure);
      observer?.disconnect();
      stopListening();
      reset();
    };
  }, []);

  return (
    <>
      <div className="hero-scroll" ref={wrapperRef}>
        <section className="hero hero-stage" ref={stageRef} aria-labelledby="hero-title">
          <HeroVisual />
          <div className="hero-copy" ref={leftRef}>
            <motion.p className="hero-kicker" {...revealOnLoad(reduceMotion, 0.08)}>Jelajahi Nilai Luar Biasa</motion.p>
            <motion.h1 id="hero-title" {...revealOnLoad(reduceMotion, 0.18)}>
              <span className="hero-title-line">Nusantara Kita</span>
            </motion.h1>
            <motion.p className="hero-subtitle" {...revealOnLoad(reduceMotion, 0.28)}>Yuk Pelajari Nilai Pancasila, Etika Pengelolaan Informasi, dan Seni-Budaya Lokal Khususnya di Bali</motion.p>
            <motion.div className="hero-actions" {...revealOnLoad(reduceMotion, 0.38)}>
              <Link className="button-gold" href="/budaya">Mulai Menjelajah</Link>
              <a className="button-outline" href="#isu">Lihat Isu yang Kami Angkat</a>
            </motion.div>
          </div>
        </section>
      </div>
      <section className="issue-section" id="isu" aria-labelledby="issue-title">
        <div className="issue-heading">
          <motion.p className="eyebrow" {...revealOnView(reduceMotion)}>01 · ISU AKTUAL</motion.p>
          <motion.h2 id="issue-title" {...revealOnView(reduceMotion, 0.06)}>Setiap Informasi Punya Dampak</motion.h2>
          <motion.p {...revealOnView(reduceMotion, 0.12)}>Di tengah derasnya arus informasi, tidak semua yang kita baca mencerminkan kebenaran. Tiga isu berikut menjadi titik awal untuk memahami apa yang terjadi di baliknya.</motion.p>
        </div>
        <div className="issue-content">
          <div className="issue-list">
            {issues.map((issue) => (
              <motion.article key={`issue-${issue.number}`} {...revealOnView(reduceMotion, Number(issue.number) * 0.05)} className={`issue-item${openIssue === issue.number ? " is-open" : ""}`}>
              <button
                suppressHydrationWarning
                aria-expanded={openIssue === issue.number}
                aria-controls={`issue-data-${issue.number}`}
                className="issue-summary"
                id={`issue-trigger-${issue.number}`}
                onClick={() => setOpenIssue((current) => current === issue.number ? null : issue.number)}
                type="button"
              >
                <span className="issue-number" aria-hidden="true">{issue.number}</span>
                <span className="issue-item-copy">
                  <span className="issue-item-title">{issue.title}</span>
                  <span className="issue-description">{issue.description}</span>
                  <span className="issue-category-row">
                    <span className="issue-category">Data &amp; Sila</span>
                    <ChevronDown className="issue-chevron" size={16} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {openIssue === issue.number && (
                  <motion.div
                    animate={{ height: "auto", opacity: 1 }}
                    aria-labelledby={`issue-trigger-${issue.number}`}
                    className="issue-accordion-motion"
                    exit={{ height: 0, opacity: 0 }}
                    id={`issue-data-${issue.number}`}
                    initial={{ height: 0, opacity: 0 }}
                    role="region"
                    transition={{
                      height: { duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: reduceMotion ? 0 : 0.2 },
                    }}
                  >
                    <div className="issue-data-panel">
                      <p><strong>Data</strong> {issue.data}</p>
                      <p className="issue-source">Sumber: <a href={issue.sourceUrl} target="_blank" rel="noreferrer">{issue.source}</a></p>
                      <p><strong>{issue.sila}</strong> {issue.silaText}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              </motion.article>
            ))}
          </div>
          <p className="issue-data-note">Data diakses pada 23 November 2026. Angka dapat berubah mengikuti pembaruan sumber.</p>
        </div>
      </section>
      <section className="culture-banner-section" aria-labelledby="culture-title">
        <motion.div className="culture-banner" {...revealOnView(reduceMotion)}>
          <Image
            alt="Patung Garuda Wisnu Kencana di tengah lanskap Bali"
            className="culture-banner-image"
            fill
            sizes="(max-width: 800px) calc(100vw - 48px), 1280px"
            src="/images/gwk-banner.jpg"
          />
          <div className="culture-banner-shade" aria-hidden="true" />
          <motion.div className="culture-banner-copy" {...revealOnView(reduceMotion, 0.12)}>
            <h2 id="culture-title">Budaya Bali adalah bagian dari kekayaan Indonesia.</h2>
            <p>Pancasila dan Bhinneka Tunggal Ika menyatukan keberagaman, sekaligus mengingatkan kita bahwa menjaga budaya juga berarti menjaga sikap—termasuk di dunia maya.</p>
          </motion.div>
        </motion.div>
      </section>
      <section className="heritage-section" aria-labelledby="heritage-title">
        <div className="heritage-heading">
          <div>
            <motion.p className="eyebrow" {...revealOnView(reduceMotion)}>02 · BUDAYA</motion.p>
            <motion.h2 id="heritage-title" {...revealOnView(reduceMotion, 0.08)}>Warisan yang Mengajarkan Cara Hidup Bersama</motion.h2>
            <motion.p className="heritage-description" {...revealOnView(reduceMotion, 0.12)}>Di balik setiap tradisi Bali, tersimpan nilai tentang kebersamaan, keharmonisan, dan rasa saling menghargai. Dari kuliner hingga kesenian, mari mengenali bagaimana warisan budaya mengajarkan kita hidup berdampingan dalam keberagaman.</motion.p>
          </div>
          <motion.div className="heritage-intro" {...revealOnView(reduceMotion, 0.15)}>
            <Link className="text-link-button" href="/budaya">Jelajahi Budaya</Link>
          </motion.div>
        </div>
        <CultureCarousel />
      </section>
      <section className="ethics-section" id="etika" aria-labelledby="ethics-title">
        <div className="ethics-heading">
          <motion.p className="eyebrow" {...revealOnView(reduceMotion)}>03 · ETIKA</motion.p>
          <motion.h2 id="ethics-title" {...revealOnView(reduceMotion, 0.06)}>Bijak Mengelola Informasi</motion.h2>
          <motion.div className="ethics-intro" {...revealOnView(reduceMotion, 0.12)}>
            <p>Etika bermedia bukan aturan yang rumit. Ia dimulai dari tiga kebiasaan kecil yang bisa dilakukan hari ini.</p>
            <Link className="text-link-button ethics-more" href="/etika">Baca Selengkapnya</Link>
          </motion.div>
        </div>
        <div className="ethics-list">
          <motion.article className="ethics-card" {...revealOnView(reduceMotion, 0.04)}>
            <span className="ethics-number" aria-hidden="true">01</span>
            <div className="ethics-card-copy">
              <h3>Saring sebelum sharing</h3>
              <p>Periksa siapa yang menulis, kapan ditulis, dan apakah ada sumber lain yang mengatakan hal yang sama.</p>
            </div>
            <span className="ethics-sila">Sila 4</span>
          </motion.article>
          <motion.article className="ethics-card" {...revealOnView(reduceMotion, 0.11)}>
            <span className="ethics-number" aria-hidden="true">02</span>
            <div className="ethics-card-copy">
              <h3>Hormati orang di balik layar</h3>
              <p>Minta izin sebelum membagikan foto atau cerita orang lain, dan pikirkan bagaimana perasaanmu bila berada di posisinya.</p>
            </div>
            <span className="ethics-sila">Sila 2</span>
          </motion.article>
          <motion.article className="ethics-card" {...revealOnView(reduceMotion, 0.18)}>
            <span className="ethics-number" aria-hidden="true">03</span>
            <div className="ethics-card-copy">
              <h3>Hargai karya</h3>
              <p>Cantumkan sumber setiap foto, tulisan, atau video yang kamu pakai.</p>
            </div>
            <span className="ethics-sila">Sila 5</span>
          </motion.article>
        </div>
      </section>
      <FactCheckSection />
      <CommitmentSection />
      <ClosingSection />
    </>
  );
}
