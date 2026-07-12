"use client";

import { useState, useEffect } from "react";
import { Playfair_Display, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import MobileMenu from "@/components/MobileMenu";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll listener dla nawigacji
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Blokada scrollu przy otwartym menu
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Obserwator elementów do animacji pojawiania się
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("r");
        }),
      { threshold: 0.1 },
    );
    document.querySelectorAll("[data-r]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const onNavigate = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <style>{`
        html { scroll-behavior: smooth; }
        [data-r] {
          opacity: 0;
          transform: translateY(15px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
          transition-delay: var(--d, 0ms);
        }
        [data-r].r {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes mq { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      `}</style>

      <div
        className={`${playfair.variable} ${inter.variable} font-[family-name:var(--font-inter)] bg-[#FAFAF8] text-[#1A1A1A]`}
      >
        <MobileMenu
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          onNavigate={onNavigate}
        />
        <Navbar
          scrolled={scrolled}
          setMenuOpen={setMenuOpen}
          onNavigate={onNavigate}
        />

        <Hero onNavigate={onNavigate} />
        <Stats />
        <Features />
        <Services />
        <Gallery />
        <Process />
        <About />
        <Testimonials />
        <Faq />
        <Cta />
        <Footer onNavigate={onNavigate} />

        <FloatingWhatsapp />
      </div>
    </>
  );
}
