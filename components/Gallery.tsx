"use client";
import { useState, useEffect } from "react";
import { BsEye, BsX, BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { galleryImages } from "@/lib/data";

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  const openLb = (i: number) => {
    setLightboxIdx(i);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };
  const closeLb = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  };
  const nextLb = () => setLightboxIdx((p) => (p + 1) % galleryImages.length);
  const prevLb = () =>
    setLightboxIdx(
      (p) => (p - 1 + galleryImages.length) % galleryImages.length,
    );

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowRight") nextLb();
      if (e.key === "ArrowLeft") prevLb();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [lightboxOpen]);

  return (
    <>
      <section id="galeria" className="py-32 md:py-40 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-8">
            <div>
              <div data-r className="flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-[#B89432]" />
                <span className="text-[#B89432] text-[10px] tracking-[.6em] uppercase font-semibold">
                  Portfolio
                </span>
              </div>
              <h2
                data-r
                style={{ "--d": "50ms" } as React.CSSProperties}
                className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-medium tracking-tight leading-[0.95] text-[#1A1A1A]"
              >
                Nasze
                <br />
                realizacje
              </h2>
            </div>
          </div>

          <div className="columns-2 md:columns-3 lg:columns-4 gap-1.5">
            {galleryImages.map((img, i) => (
              <button
                key={i}
                onClick={() => openLb(i)}
                data-r
                style={{ "--d": `${(i % 4) * 50}ms` } as React.CSSProperties}
                className="relative overflow-hidden group w-full mb-1.5"
              >
                <div
                  className={
                    img.h === "tall" ? "aspect-[3/4]" : "aspect-square"
                  }
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 border border-white/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <BsEye size={16} className="text-white" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center"
          onClick={closeLb}
        >
          <button
            onClick={closeLb}
            className="absolute top-6 right-6 w-12 h-12 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors"
            aria-label="Zamknij"
          >
            <BsX size={20} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevLb();
            }}
            className="absolute left-5 md:left-10 w-12 h-12 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors"
            aria-label="Poprzednie"
          >
            <BsArrowLeft size={16} />
          </button>
          <div
            className="max-w-[90vw] max-h-[85vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[lightboxIdx].src.replace("w=800", "w=1600")}
              alt={galleryImages[lightboxIdx].alt}
              className="max-w-full max-h-[85vh] object-contain"
            />
            <div className="flex items-center justify-between mt-6">
              <p className="text-white/40 text-[13px]">
                {galleryImages[lightboxIdx].alt}
              </p>
              <p className="text-white/20 text-[11px] tracking-[.3em]">
                {lightboxIdx + 1} / {galleryImages.length}
              </p>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextLb();
            }}
            className="absolute right-5 md:right-10 w-12 h-12 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors"
            aria-label="Następne"
          >
            <BsArrowRight size={16} />
          </button>
        </div>
      )}
    </>
  );
}
