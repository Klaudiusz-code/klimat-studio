import { BsTelephone, BsArrowUpRight } from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa";

export default function Cta() {
  return (
    <section className="relative py-28 sm:py-36 md:py-44 overflow-hidden bg-[#1A1A1A]">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1920&h=1000&fit=crop&q=80"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/90 to-[#1A1A1A]/80" />
      </div>

      <div className="relative z-10 text-center max-w-[800px] mx-auto px-6 sm:px-8">
        <div className="w-12 h-px bg-[#B89432]/40 mx-auto mb-10" />

        <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6 sm:mb-8 leading-[1.1] text-white">
          Stwórzmy razem
          <br />
          <span className="text-[#B89432] italic">wyjątkowy</span> klimat
        </h2>

        <p className="text-white/40 text-[15px] sm:text-[16px] mb-10 sm:mb-14 leading-relaxed max-w-md mx-auto">
          Skontaktuj się i sprawdź dostępne terminy. Przygotujemy ofertę
          dopasowaną do Twoich potrzeb.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/48887060094?text=Hej%2C%20jestem%20zainteresowany%20ofert%C4%85%20Klimat%20Studio."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-8 sm:px-10 py-4 sm:py-5 text-[10px] sm:text-[11px] font-bold tracking-[.2em] uppercase hover:bg-white hover:text-black transition-colors duration-300 inline-flex items-center justify-center gap-3"
          >
            <FaWhatsapp size={16} /> Napisz na WhatsApp
          </a>
          <a
            href="tel:+48887060094"
            className="group border border-white/20 text-white px-8 sm:px-10 py-4 sm:py-5 text-[10px] sm:text-[11px] font-bold tracking-[.2em] uppercase hover:border-[#B89432]/60 transition-colors duration-300 inline-flex items-center justify-center gap-3"
          >
            <BsTelephone size={11} /> Zadzwoń
            <BsArrowUpRight
              size={11}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform hidden sm:block"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
