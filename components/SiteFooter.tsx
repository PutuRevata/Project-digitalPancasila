"use client";

import { motion, useReducedMotion } from "framer-motion";
import { revealOnView } from "@/components/revealMotion";

export default function SiteFooter() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.footer className="site-footer" {...revealOnView(reduceMotion)}>
      Pancasila dalam Budaya · Nilai, etika, dan kearifan Bali di ruang digital
    </motion.footer>
  );
}
