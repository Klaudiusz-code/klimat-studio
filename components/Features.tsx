import { features } from "@/lib/data";

export default function Features() {
  return (
    <section className="py-32 md:py-40 bg-[#FAFAF8]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-8">
          <div>
            <div data-r className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-[#B89432]" />
              <span className="text-[#B89432] text-[10px] tracking-[.6em] uppercase font-semibold">
                Dlaczego my
              </span>
            </div>
            <h2
              data-r
              style={{ "--d": "50ms" } as React.CSSProperties}
              className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-medium tracking-tight leading-[0.95] text-[#1A1A1A]"
            >
              Dlaczego
              <br />
              Klimat Studio<span className="text-[#B89432]">?</span>
            </h2>
          </div>
          <p
            data-r
            style={{ "--d": "100ms" } as React.CSSProperties}
            className="text-[#AAA] text-[15px] max-w-sm leading-[1.9]"
          >
            Łączymy technologię LED z elegancją, tworząc instalacje, które
            definiują charakter każdego wydarzenia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              data-r
              style={{ "--d": `${i * 50}ms` } as React.CSSProperties}
              className="bg-white border border-black/[.05] p-8 md:p-10 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-14 h-14 border border-[#B89432]/20 flex items-center justify-center mb-8">
                <f.icon className="text-[#B89432]" size={20} />
              </div>
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-medium mb-4 text-[#1A1A1A]">
                {f.title}
              </h3>
              <p className="text-[#AAA] text-[14px] leading-[1.85]">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
