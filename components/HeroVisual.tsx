"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const slides = [
  { src: "/images/mainBackground1.jpg", alt: "Penari Bali mengenakan busana tradisional" },
  { src: "/images/mainBackground2.jpg", alt: "Pura Bali saat matahari terbit" },
  { src: "/images/mainBackground3.jpg", alt: "Ukiran Barong emas khas Bali" },
];

const slideDuration = 7.2;

export default function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const nextSlide = slides[(activeSlide + 1) % slides.length];
    const preloadTimer = window.setTimeout(() => {
      const image = new window.Image();
      image.src = nextSlide.src;
    }, 1800);
    return () => window.clearTimeout(preloadTimer);
  }, [activeSlide]);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, slideDuration * 1000);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div className="hero-visual">
      <div className="hero-photo" aria-label={slides[activeSlide].alt} role="img">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide}
            className="hero-image-motion"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: reduceMotion ? 0.01 : 0.85, ease: "easeInOut" },
            }}
            transition={{ opacity: { duration: reduceMotion ? 0.01 : 0.85, ease: "easeOut" } }}
          >
            <motion.div
              className="hero-image-kenburn"
              initial={{ scale: 1 }}
              animate={{ scale: reduceMotion ? 1 : 1.08 }}
              transition={{ duration: reduceMotion ? 0.01 : slideDuration, ease: "linear" }}
            >
              <Image
                src={slides[activeSlide].src}
                alt=""
                fill
                priority={activeSlide === 0}
                unoptimized
                sizes="(max-width: 1023px) 100vw, 100vw"
                className="hero-photo-image"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="hero-photo-shade" aria-hidden="true" />
    </div>
  );
}
