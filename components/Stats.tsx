export default function Stats() {
  const stats = [
    { v: "4+", l: "Lat doświadczenia" },
    { v: "80+", l: "Wydarzeń" },
    { v: "100%", l: "Zadowolonych" },
  ];

  return (
    <section className="py-16 md:py-20 bg-white border-y border-black/[.05]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-black/[.08]">
          {stats.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center text-center py-6 sm:py-0 sm:px-6 first:pt-0 last:pb-0"
            >
              <p className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-medium text-[#1A1A1A] tabular-nums leading-none">
                {item.v}
              </p>

              <p className="text-[#BBB] text-[9px] uppercase tracking-[.2em] mt-2 font-medium">
                {item.l}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
