"use client";
import { useState } from "react";
import { BsStarFill } from "react-icons/bs";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [testIdx, setTestIdx] = useState(0);
  return (
    <section id="opinie" className="py-32 md:py-40 bg-[#FAFAF8]">
      <div className="max-w-[900px] mx-auto px-6 md:px-10">
        <div className="text-center mb-24">
          <div data-r className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#B89432]" />
            <span className="text-[#B89432] text-[10px] tracking-[.6em] uppercase font-semibold">
              Opinie
            </span>
            <div className="w-12 h-px bg-[#B89432]" />
          </div>
          <h2
            data-r
            style={{ "--d": "50ms" } as React.CSSProperties}
            className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-medium tracking-tight leading-[0.95] text-[#1A1A1A]"
          >
            Klienci
          </h2>
        </div>

        <div
          data-r
          style={{ "--d": "100ms" } as React.CSSProperties}
          className="text-center"
        >
          <div className="text-[#B89432]/10 text-[6rem] font-[family-name:var(--font-playfair)] leading-none mb-4 select-none">
            &ldquo;
          </div>
          <p className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl lg:text-[1.7rem] leading-[1.7] text-[#666] italic max-w-[600px] mx-auto mb-8 min-h-[120px] transition-opacity duration-300">
            {testimonials[testIdx].text}
          </p>
          <div className="flex justify-center gap-2 mb-5">
            {Array.from({ length: testimonials[testIdx].stars }).map((_, j) => (
              <BsStarFill key={j} className="text-[#B89432]" size={13} />
            ))}
          </div>
          <p className="font-medium text-[15px] text-[#1A1A1A]">
            {testimonials[testIdx].author}
          </p>
          <p className="text-[#CCC] text-[11px] mt-2 tracking-wider">
            {testimonials[testIdx].event}
          </p>

          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setTestIdx(i)}
                className={`transition-all duration-300 rounded-full ${i === testIdx ? "w-8 h-2 bg-[#B89432]" : "w-2 h-2 bg-black/10 hover:bg-black/20"}`}
                aria-label={`Opinia ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
