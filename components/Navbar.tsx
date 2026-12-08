"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { revealOnLoad } from "@/components/revealMotion";
import MenuDrawer from "@/components/MenuDrawer";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => menuTriggerRef.current?.focus());
  }, []);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 4);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const lockPageScroll = window.matchMedia("(max-width: 600px)").matches;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    if (lockPageScroll) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    }

    const closeOnOutsideClick = (event: PointerEvent) => {
      const target = event.target;
      if (headerRef.current?.contains(target as Node)) return;
      if (target instanceof Element && target.closest("#website-menu")) return;
      setMenuOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      if (lockPageScroll) {
        document.documentElement.style.overflow = previousHtmlOverflow;
        document.body.style.overflow = previousBodyOverflow;
      }
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${isScrolled ? " is-scrolled" : ""}`} ref={headerRef}>
      <motion.div className="nav-inner" {...revealOnLoad(reduceMotion, 0.04)}>
        <Link aria-label="Pancasila dalam Budaya, Beranda" className="brand-mark" href="/">
          <Image src="/images/site-logo.jpg" alt="Pancasila dalam Budaya" width={2172} height={450} priority />
        </Link>
        <div className="nav-actions">
          <Link className="button-cta" href="/budaya" onClick={() => setMenuOpen(false)}>
            Pelajari Budaya
          </Link>
          <button
            ref={menuTriggerRef}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-haspopup="true"
            aria-controls="website-menu"
            className="button-menu"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span className="menu-button-label">Website Menu</span>
            {menuOpen ? (
              <X className="mobile-menu-icon" size={24} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Image className="mobile-menu-icon" src="/iconMenu2.svg" alt="" width={30} height={26} aria-hidden="true" />
            )}
          </button>
          <MenuDrawer open={menuOpen} onClose={closeMenu} />
        </div>
      </motion.div>
    </header>
  );
}
