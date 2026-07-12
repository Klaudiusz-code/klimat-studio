import { BsCheckCircleFill } from "react-icons/bs";

export default function About() {
  const checks = [
    "Nowoczesne technologie LED",
    "Elegancki i minimalistyczny design",
    "Dopasowanie do każdej przestrzeni",
    "Pełne wsparcie na każdym etapie",
  ];
  return (
    <section className="py-32 md:py-40 bg-[#1A1A1A] text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-28 items-center">
          <div data-r>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-[#B89432]" />
              <span className="text-[#B89432] text-[10px] tracking-[.6em] uppercase font-semibold">
                O nas
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-8 leading-[1]">
              Dekoracje,
              <br />
              które zostają
              <br />w pamięci
            </h2>
            <p className="text-white/35 text-[16px] leading-[1.9] mb-12 max-w-lg">
              Każda realizacja powstaje z myślą o stworzeniu wyjątkowej
              atmosfery. Łączymy nowoczesne oświetlenie LED z eleganckim
              designem.
            </p>
            <ul className="space-y-5">
              {checks.map((t, i) => (
                <li
                  key={i}
                  className="flex items-center gap-4 text-white/50 text-[15px]"
                >
                  <BsCheckCircleFill
                    className="text-[#B89432] shrink-0"
                    size={14}
                  />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div
            data-r
            style={{ "--d": "100ms" } as React.CSSProperties}
            className="relative flex justify-center"
          >
            <div className="relative w-[85%]">
              <div className="absolute -top-4 -left-4 w-full h-full border border-[#B89432]/15 -z-10" />
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=1100&fit=crop&q=80"
                  alt=""
                  className="w-full h-[500px] md:h-[650px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#B89432] text-black p-7">
                <p className="font-[family-name:var(--font-playfair)] text-4xl font-bold leading-none">
                  150+
                </p>
                <p className="text-[10px] uppercase tracking-[.3em] mt-2 font-bold">
                  Wydarzeń
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
