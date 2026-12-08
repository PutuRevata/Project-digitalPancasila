"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

const links = [
  ["Beranda", "/"],
  ["Budaya", "/budaya"],
  ["Etika", "/etika"],
  ["Cek Fakta", "/cek-fakta"],
  ["Komitmen", "/komitmen"],
];

type MenuDrawerProps = { open: boolean; onClose: () => void };

export default function MenuDrawer({ open, onClose }: MenuDrawerProps) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.nav
          aria-label="Navigasi website"
          id="website-menu"
          className="menu-dropdown"
          initial={reduceMotion ? false : { opacity: 0, y: -7 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.18, ease: "easeOut" }}
        >
          <span className="dropdown-label">JELAJAHI HALAMAN</span>
          {links.map(([label, href]) => (
            <Link href={href} key={href} onClick={onClose}>
              <span>{label}</span>
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          ))}
        </motion.nav>
      )}
    </AnimatePresence>,
    document.body,
  );
}
