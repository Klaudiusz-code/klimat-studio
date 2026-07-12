"use client";
import { BsX, BsArrowUpRight, BsInstagram, BsFacebook } from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa";
import { menuLinks } from "@/lib/data";

export default function MobileMenu({
  menuOpen,
  setMenuOpen,
  onNavigate,
}: {
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  onNavigate: (id: string) => void;
}) {
  return (
    <div
      className={`fixed inset-0 z-[55] bg-[#1A1A1A] transition-opacity duration-300 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
    >
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between px-6 sm:px-8 md:px-14 pt-6 sm:pt-8">
          <img
            src="/logo-klimat.jpeg"
            alt="Klimat Studio"
            className="h-7 sm:h-8 w-auto brightness-0 invert opacity-60"
          />
          <button
            onClick={() => setMenuOpen(false)}
            className="w-10 h-10 sm:w-12 sm:h-12 border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
          >
            <BsX size={18} />
          </button>
        </div>

        <nav className="flex-1 flex flex-col justify-center px-6 sm:px-8 md:px-14">
          {menuLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onNavigate(link.id);
                setMenuOpen(false);
              }}
              className="text-left w-full group py-3.5 sm:py-4 md:py-5 border-b border-white/[.06] last:border-0"
            >
              <div className="flex items-end justify-between">
                <span className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl md:text-5xl font-medium text-white/80 group-hover:text-[#D4AF37] transition-colors duration-300 leading-[1.1]">
                  {link.label}
                </span>
                <BsArrowUpRight
                  size={14}
                  className="text-white/20 group-hover:text-[#D4AF37] transition-colors duration-300 mb-1.5 sm:mb-2 md:mb-3 shrink-0 ml-3 sm:ml-4 hidden sm:block"
                />
              </div>
              <span className="text-white/20 text-[9px] sm:text-[10px] tracking-[.3em] uppercase mt-1.5 sm:mt-2 block">
                {link.sub}
              </span>
            </button>
          ))}
        </nav>

        <div className="px-6 sm:px-8 md:px-14 pb-8 sm:pb-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 sm:gap-8">
          <div>
            <p className="text-white/30 text-[9px] sm:text-[10px] tracking-[.3em] uppercase mb-2 sm:mb-3 font-semibold">
              Kontakt
            </p>
            <a
              href="tel:+48887060094"
              className="text-white/60 hover:text-[#D4AF37] transition-colors text-base sm:text-lg font-[family-name:var(--font-playfair)]"
            >
              +48 887 060 094
            </a>
            <p className="text-white/20 text-[11px] sm:text-[12px] mt-1">
              kontakt@klimatstudio.pl
            </p>
          </div>
          <div className="flex gap-2.5 sm:gap-3">
            {[
              { I: BsInstagram, h: "https://instagram.com/klimatstudio" },
              { I: BsFacebook, h: "https://facebook.com/klimatstudio" },
              { I: FaWhatsapp, h: "https://wa.me/48887060094" },
            ].map(({ I, h }, i) => (
              <a
                key={i}
                href={h}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 border border-white/10 flex items-center justify-center text-white/30 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-colors"
              >
                <I size={14} className="sm:w-[15px] sm:h-[15px]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
