import { BsArrowUpRight } from "react-icons/bs";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="uslugi" className="bg-[#F5F4F1]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-32 md:py-40">
        <div className="mb-24">
          <div data-r className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#B89432]" />
            <span className="text-[#B89432] text-[10px] tracking-[.6em] uppercase font-semibold">
              Oferta
            </span>
          </div>
          <h2
            data-r
            style={{ "--d": "50ms" } as React.CSSProperties}
            className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-medium tracking-tight leading-[0.95] text-[#1A1A1A]"
          >
            Co tworzymy<span className="text-[#B89432]">?</span>
          </h2>
        </div>

        <div className="space-y-0">
          {services.map((s, i) => {
            const rev = i % 2 !== 0;
            return (
              <div
                key={i}
                data-r
                style={{ "--d": `${i * 50}ms` } as React.CSSProperties}
                className="grid grid-cols-1 lg:grid-cols-2 border-t border-black/[.06] first:border-t-0"
              >
                <div
                  className={`relative h-[280px] md:h-[480px] overflow-hidden ${rev ? "lg:order-2" : ""}`}
                >
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-[#F5F4F1] via-[#F5F4F1]/60 to-transparent ${rev ? "lg:bg-gradient-to-l" : ""}`}
                  />
                </div>
                <div
                  className={`flex flex-col justify-center p-10 md:p-16 lg:p-24 ${rev ? "lg:order-1" : ""}`}
                >
                  <span className="text-[#B89432] text-[9px] tracking-[.6em] uppercase font-bold mb-5">
                    {s.subtitle}
                  </span>
                  <h3 className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl font-medium mb-7 leading-[1.05] text-[#1A1A1A]">
                    {s.title}
                  </h3>
                  <p className="text-[#AAA] text-[15px] leading-[1.9] max-w-md mb-10">
                    {s.desc}
                  </p>
                  <a
                    href="tel:+48887060094"
                    className="inline-flex items-center gap-3 text-[#B89432] text-[11px] font-bold tracking-[.2em] uppercase border-b border-[#B89432]/20 pb-2 w-fit hover:border-[#B89432]/50 transition-colors duration-300"
                  >
                    Zapytaj o szczegóły <BsArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
