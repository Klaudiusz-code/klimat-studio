"use client";
import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsapp() {
  const [showFloat, setShowFloat] = useState(false);

  useEffect(() => {
    const fn = () => setShowFloat(window.scrollY > 600);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <a
      href="https://wa.me/48887060094?text=Hej%2C%20jestem%20zainteresowany%20ofert%C4%85%20Klimat%20Studio."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className={`fixed bottom-7 right-7 z-40 w-16 h-16 bg-[#25D366] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-[#25D366]/25 hover:scale-105 transition-transform duration-300 ${showFloat ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"}`}
    >
      <FaWhatsapp size={26} />
    </a>
  );
}
