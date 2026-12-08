"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { revealOnView } from "@/components/revealMotion";

export default function ClosingSection() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="budaya-page-hero home-closing-hero" aria-labelledby="closing-title">
      <Image
        alt=""
        className="budaya-page-image"
        fill
        sizes="(max-width: 1023px) calc(100vw - 36px), 1440px"
        src="/images/mainBackground3.jpg"
      />
      <div className="budaya-page-shade" aria-hidden="true" />
      <motion.div className="budaya-page-copy home-closing-copy" {...revealOnView(reduceMotion)}>
        <motion.h2 id="closing-title" {...revealOnView(reduceMotion)}>Mulai dari Satu Jeda Kecil</motion.h2>
        <motion.p className="budaya-page-description" {...revealOnView(reduceMotion, 0.08)}>Menjaga budaya dan menjaga informasi sama-sama dimulai dari hal sederhana: berhenti sejenak sebelum membagikan. Telusuri halaman-halamannya, lalu bawa pulang satu komitmen untuk dibagikan.</motion.p>
        <motion.div className="closing-cta-wrap" {...revealOnView(reduceMotion, 0.14)}>
          <Link className="button-gold" href="/budaya">
            Mulai Menjelajah
            <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </motion.div>
        <motion.p className="closing-share" {...revealOnView(reduceMotion, 0.2)}>Bagikan di Instagram, TikTok, dan YouTube dengan <span>#PancasilaDalamBudaya</span></motion.p>
      </motion.div>
    </section>
  );
}
