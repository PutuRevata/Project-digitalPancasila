"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { revealOnView } from "@/components/revealMotion";

const slides = [
  {
    category: "Kuliner",
    title: "Lawar",
    description: "Dibuat dan dinikmati bersama, dari dapur banjar sampai meja upacara.",
    image: "/images/culture-lawar.jpeg",
    alt: "Hidangan khas Bali tersaji di atas meja",
    position: "center 46%",
    sila: "Sila 3",
    nilai: "Bagikan hal yang mempersatukan",
  },
  {
    category: "Tarian",
    title: "Tari Kecak",
    description: "Ratusan suara menyatu tanpa satu pun alat musik.",
    image: "/images/culture-kecak.jpeg",
    alt: "Pertunjukan Tari Kecak dengan penari dan suasana panggung dramatis",
    position: "center 47%",
    sila: "Sila 3",
    nilai: "Banyak suara, satu irama kebersamaan",
  },
  {
    category: "Musik",
    title: "Gamelan",
    description: "Tiap alat berbeda, tetapi harmoni lahir saat dimainkan bersama.",
    image: "/images/culture-gamelan.jpeg",
    alt: "Pemain gamelan Bali memainkan instrumen tradisional bersama",
    position: "center 43%",
    sila: "Sila 3",
    nilai: "Perbedaan bunyi membentuk harmoni bersama",
  },
  {
    category: "Kerajinan",
    title: "Ukiran",
    description: "Lahir dari ketelatenan dan penghargaan pada proses.",
    image: "/images/culture-carving.jpeg",
    alt: "Deretan topeng kayu berukir khas Bali di Ubud",
    position: "center 50%",
    sila: "Sila 5",
    nilai: "Hargai karya dan pembuatnya, cantumkan sumbernya",
  },
];

export default function CultureCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startScroll: number } | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const reduceMotion = useReducedMotion();

  const goTo = useCallback((index: number) => {
    const viewport = viewportRef.current;
    const slides = viewport?.querySelectorAll<HTMLElement>("[data-culture-slide]");
    if (!viewport || !slides?.[index]) return;
    viewport.scrollTo({ left: slides[index].offsetLeft - slides[0].offsetLeft, behavior: "smooth" });
    setActiveSlide(index);
  }, []);

  const updateActiveSlide = useCallback(() => {
    const viewport = viewportRef.current;
    const slides = viewport?.querySelectorAll<HTMLElement>("[data-culture-slide]");
    if (!viewport || !slides?.length) return;
    const current = Array.from(slides).reduce((nearest, slide, index) => {
      const nearestDistance = Math.abs(slides[nearest].offsetLeft - slides[0].offsetLeft - viewport.scrollLeft);
      const distance = Math.abs(slide.offsetLeft - slides[0].offsetLeft - viewport.scrollLeft);
      return distance < nearestDistance ? index : nearest;
    }, 0);
    setActiveSlide(current);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startScroll: event.currentTarget.scrollLeft };
    event.currentTarget.classList.add("is-dragging");
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    event.currentTarget.scrollLeft = drag.startScroll - (event.clientX - drag.startX);
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current = null;
    event.currentTarget.classList.remove("is-dragging");
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    updateActiveSlide();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(Math.min(activeSlide + 1, slides.length - 1));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(Math.max(activeSlide - 1, 0));
    }
  };

  return (
    <div className="culture-carousel" aria-label="Warisan budaya Bali" aria-roledescription="carousel">
      <motion.div className="culture-carousel-controls" {...revealOnView(Boolean(reduceMotion))}>
        <p className="culture-slide-count" aria-live="polite"><span>{String(activeSlide + 1).padStart(2, "0")}</span> / {String(slides.length).padStart(2, "0")}</p>
        <div className="culture-carousel-actions">
          <div className="culture-slide-indicators" aria-label="Pilih slide">
            {slides.map((slide, index) => (
              <button suppressHydrationWarning
                aria-current={activeSlide === index ? "true" : undefined}
                aria-label={`Tampilkan ${slide.title}`}
                className={`culture-indicator${activeSlide === index ? " is-active" : ""}`}
                key={slide.title}
                onClick={() => goTo(index)}
                type="button"
              />
            ))}
          </div>
          <button suppressHydrationWarning aria-label="Slide sebelumnya" className="culture-arrow" disabled={activeSlide === 0} onClick={() => goTo(activeSlide - 1)} type="button">
            <ChevronLeft size={19} strokeWidth={1.6} aria-hidden="true" />
          </button>
          <button suppressHydrationWarning aria-label="Slide berikutnya" className="culture-arrow" disabled={activeSlide === slides.length - 1} onClick={() => goTo(activeSlide + 1)} type="button">
            <ChevronRight size={19} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </motion.div>
      <div
        className="culture-carousel-viewport"
        onPointerCancel={finishDrag}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onScroll={updateActiveSlide}
        onKeyDown={handleKeyDown}
        ref={viewportRef}
        role="group"
        aria-label="Geser untuk menjelajahi empat warisan budaya Bali"
        tabIndex={0}
      >
        <div className="culture-carousel-track">
          {slides.map((slide, index) => (
            <motion.article key={`culture-slide-${slide.title}`} className={`culture-card${activeSlide === index ? " is-active" : ""}`} {...revealOnView(Boolean(reduceMotion), index * 0.06)} data-culture-slide aria-roledescription="slide" aria-label={`${index + 1} dari ${slides.length}`}>
              <div className="culture-card-image">
                <Image alt={slide.alt} className="culture-image" draggable={false} fill priority={index === 0} sizes="(max-width: 640px) 88vw, (max-width: 1023px) 78vw, 72vw" src={slide.image} style={{ objectPosition: slide.position }} />
                <aside className="culture-values-badge" aria-label={`${slide.sila}: ${slide.nilai}`}>
                  <span className="culture-values-label">{slide.sila}</span>
                  <p>{slide.nilai}</p>
                </aside>
                <div className="culture-card-copy">
                  <p className="culture-category">{slide.category}</p>
                  <h3>{slide.title}</h3>
                  <p className="culture-card-description">{slide.description}</p>
                </div>
                <span className="culture-image-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
