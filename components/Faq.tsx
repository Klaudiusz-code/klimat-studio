"use client";
import { useState } from "react";
import {
  BsChevronDown,
  BsArrowUpRight,
  BsTelephone,
  BsEnvelope,
} from "react-icons/bs";
import { faqItems } from "@/lib/data";

export default function Faq() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 sm:py-32 md:py-40 bg-[#F5F4F1]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div data-r className="mb-8">
              <span className="text-[#B89432] text-[10px] tracking-[.5em] uppercase font-semibold">
                FAQ
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-medium tracking-tight leading-[1] text-[#1A1A1A] mb-6">
              Najczęściej zadawane pytania
            </h2>
            <p
              data-r
              style={{ "--d": "100ms" } as React.CSSProperties}
              className="text-[#888] text-[15px] leading-[1.8] mb-10"
            >
              Nie znalazłeś odpowiedzi na swoje pytanie? Zachęcamy do
              bezpośredniego kontaktu — chętnie wszystko wyjaśnimy.
            </p>

            <div className="bg-white p-6 border border-black/[.05]">
              <p className="text-[#1A1A1A] text-[13px] font-semibold mb-4">
                Masz inne pytania?
              </p>
              <div className="space-y-3">
                <a
                  href="tel:+48887060094"
                  className="flex items-center gap-3 text-[#B89432] text-[13px] font-medium group/tel hover:gap-4 transition-all duration-300"
                >
                  <div className="w-8 h-8 border border-[#B89432]/20 flex items-center justify-center">
                    <BsTelephone size={12} />
                  </div>
                  +48 887 060 094
                </a>
                <a
                  href="mailto:kontakt@klimatstudio.pl"
                  className="flex items-center gap-3 text-[#888] text-[13px] hover:text-[#1A1A1A] transition-colors duration-300"
                >
                  <div className="w-8 h-8 border border-black/[.06] flex items-center justify-center">
                    <BsEnvelope size={12} />
                  </div>
                  kontakt@klimatstudio.pl
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-3">
              {faqItems.map((item, i) => {
                const open = openFaq === i;
                return (
                  <div
                    key={i}
                    className={`bg-white border transition-colors duration-300 ${open ? "border-[#B89432]/25 shadow-sm" : "border-black/[.05]"}`}
                  >
                    <button
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="w-full flex items-center justify-between px-6 sm:px-8 py-5 sm:py-6 text-left"
                    >
                      <span className="font-medium text-[14px] sm:text-[15px] pr-6 text-[#1A1A1A]">
                        {item.q}
                      </span>
                      <div
                        className="w-8 h-8 sm:w-9 sm:h-9 border border-black/[.08] flex items-center justify-center shrink-0 transition-all duration-300"
                        style={
                          open
                            ? {
                                borderColor: "rgba(184,148,50,0.4)",
                                background: "rgba(184,148,50,0.08)",
                                transform: "rotate(180deg)",
                              }
                            : {}
                        }
                      >
                        <BsChevronDown size={11} className="text-[#B89432]" />
                      </div>
                    </button>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateRows: open ? "1fr" : "0fr",
                        transition: "grid-template-rows 0.4s ease-out",
                      }}
                    >
                      <div style={{ overflow: "hidden" }}>
                        <p className="px-6 sm:px-8 pb-6 sm:pb-7 text-[#999] text-[13px] sm:text-[14px] leading-[1.85]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
