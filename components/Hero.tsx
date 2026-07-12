"use client";
import { BsTelephone, BsArrowRight } from "react-icons/bs";

export default function Hero({
  onNavigate,
}: {
  onNavigate: (id: string) => void;
}) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-black overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&h=1080&fit=crop&q=80"
          alt="Dekoracja ślubna LED"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:hidden" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 py-32 md:py-0">
        <div className="max-w-2xl">
          <div className="mb-6">
            <span className="text-[#D4AF37] text-[11px] tracking-[.4em] uppercase font-semibold">
              Klimat Studio
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-playfair)] text-[clamp(2.5rem,6vw,6rem)] font-medium leading-[1.05] tracking-tight text-white mb-8">
            Nowoczesne strefy LED i dekoracje{" "}
            <span className="text-[#D4AF37] italic">premium</span>
          </h1>

          <p className="text-white/70 text-[16px] md:text-[18px] max-w-lg leading-[1.8] mb-12">
            Tworzymy wyjątkowe instalacje świetlne, które nadają każdemu
            wydarzeniu niepowtarzalny charakter. Od wesel po eventy firmowe.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button
              onClick={() => onNavigate("galeria")}
              className="group bg-white text-black px-10 py-4 text-[11px] font-bold tracking-[.2em] uppercase hover:bg-[#D4AF37] hover:text-white transition-colors duration-300 inline-flex items-center justify-center gap-3"
            >
              Zobacz realizacje{" "}
              <BsArrowRight
                size={12}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <a
              href="tel:+48887060094"
              className="border border-white/30 text-white px-10 py-4 text-[11px] font-bold tracking-[.2em] uppercase hover:border-white transition-colors duration-300 inline-flex items-center justify-center gap-3"
            >
              <BsTelephone size={12} /> Zadzwoń
            </a>
          </div>

          <div className="border-t border-white/10 pt-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {["Wesela", "Studniówki", "Półmetki", "Eventy firmowe"].map(
              (item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                  <span className="text-white/50 text-[13px] font-medium">
                    {item}
                  </span>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
