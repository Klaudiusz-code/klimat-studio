import { steps } from "@/lib/data";

export default function Process() {
  return (
    <section id="proces" className="py-32 md:py-40 bg-[#F5F4F1]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="text-center mb-24">
          <div data-r className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#B89432]" />
            <span className="text-[#B89432] text-[10px] tracking-[.6em] uppercase font-semibold">
              Proces
            </span>
            <div className="w-12 h-px bg-[#B89432]" />
          </div>
          <h2
            data-r
            style={{ "--d": "50ms" } as React.CSSProperties}
            className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-medium tracking-tight leading-[0.95] text-[#1A1A1A]"
          >
            Współpraca
          </h2>
        </div>
        <div className="relative">
          <div className="absolute top-7 left-[12.5%] right-[12.5%] h-px bg-[#B89432]/15 hidden md:block" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-0">
            {steps.map((s, i) => (
              <div
                key={i}
                data-r
                style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
                className="relative text-center"
              >
                <div className="w-14 h-14 bg-[#F5F4F1] border-2 border-[#B89432]/30 rounded-full flex items-center justify-center mx-auto mb-8 relative z-10">
                  <span className="font-[family-name:var(--font-playfair)] text-[#B89432] text-[12px] font-bold">
                    {s.num}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-medium mb-3 text-[#1A1A1A]">
                  {s.title}
                </h3>
                <p className="text-[#BBB] text-[13px] leading-[1.8] max-w-[200px] mx-auto">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
