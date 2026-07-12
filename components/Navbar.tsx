"use client";
import { BsTelephone, BsList } from "react-icons/bs";
import { menuLinks } from "@/lib/data";

export default function Navbar({
  scrolled,
  setMenuOpen,
  onNavigate,
}: {
  scrolled: boolean;
  setMenuOpen: (v: boolean) => void;
  onNavigate: (id: string) => void;
}) {
  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#FAFAF8]/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.05)] py-4" : "bg-transparent py-7"}`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between">
        <button onClick={() => onNavigate("hero")}>
          <img
            src="/logo-klimat.jpeg"
            alt="Klimat Studio"
            className="h-10 w-auto"
          />
        </button>
        <div className="hidden lg:flex items-center gap-10">
          {menuLinks.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className="relative text-[11px] text-[#888] hover:text-[#1A1A1A] tracking-[.18em] uppercase transition-colors duration-300 group font-medium"
            >
              {label}
              <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-[#B89432] group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a
            href="tel:+48887060094"
            className="hidden md:inline-flex items-center gap-2.5 bg-[#1A1A1A] text-white px-7 py-3 text-[10px] font-bold tracking-[.22em] uppercase hover:bg-[#B89432] transition-colors duration-300"
          >
            <BsTelephone size={10} /> Zapytaj o termin
          </a>
          <button
            onClick={() => setMenuOpen(true)}
            className="lg:hidden w-11 h-11 border border-black/10 flex items-center justify-center text-[#1A1A1A]"
          >
            <BsList size={22} />
          </button>
        </div>
      </div>
    </nav>
  );
}
