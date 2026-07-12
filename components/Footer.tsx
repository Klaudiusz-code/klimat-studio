import {
  BsTelephone,
  BsEnvelope,
  BsInstagram,
  BsFacebook,
} from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa";
import { menuLinks } from "@/lib/data";

export default function Footer({
  onNavigate,
}: {
  onNavigate: (id: string) => void;
}) {
  return (
    <footer className="bg-[#111] border-t border-white/[.04]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <img
              src="/logo-klimat.jpeg"
              alt="Klimat Studio"
              className="h-9 w-auto brightness-0 invert opacity-60 mb-6"
            />
            <p className="text-white/20 text-[13px] leading-[1.9] max-w-xs mb-8">
              Nowoczesne strefy zdjęciowe LED i dekoracje premium na wesela,
              studniówki, półmetki oraz eventy firmowe.
            </p>
            <div className="flex gap-3">
              {[
                { I: BsInstagram, h: "https://instagram.com/klimatstudio" },
                { I: BsFacebook, h: "https://facebook.com/klimatstudio" },
                { I: FaWhatsapp, h: "https://wa.me/48887060094", g: true },
              ].map(({ I, h, g }, i) => (
                <a
                  key={i}
                  href={h}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-11 h-11 border border-white/[.06] flex items-center justify-center text-white/25 hover:text-white hover:border-white/20 transition-colors duration-300 ${g ? "hover:!text-[#25D366] hover:!border-[#25D366]/30" : ""}`}
                >
                  <I size={15} />
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="text-[9px] tracking-[.4em] uppercase text-white/15 mb-7 font-bold">
              Nawigacja
            </p>
            <ul className="space-y-4">
              {menuLinks.map(({ id, label }) => (
                <li key={id}>
                  <button
                    onClick={() => onNavigate(id)}
                    className="text-white/20 hover:text-[#B89432] transition-colors duration-300 text-[13px]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="text-[9px] tracking-[.4em] uppercase text-white/15 mb-7 font-bold">
              Kontakt
            </p>
            <ul className="space-y-5">
              <li>
                <a
                  href="tel:+48887060094"
                  className="text-white/30 hover:text-[#B89432] transition-colors duration-300 text-[14px] inline-flex items-center gap-4"
                >
                  <div className="w-9 h-9 border border-white/[.06] flex items-center justify-center">
                    <BsTelephone size={11} className="text-[#B89432]/60" />
                  </div>
                  +48 887 060 094
                </a>
              </li>
              <li>
                <a
                  href="mailto:kontakt@klimatstudio.pl"
                  className="text-white/30 hover:text-[#B89432] transition-colors duration-300 text-[14px] inline-flex items-center gap-4"
                >
                  <div className="w-9 h-9 border border-white/[.06] flex items-center justify-center">
                    <BsEnvelope size={11} className="text-[#B89432]/60" />
                  </div>
                  kontakt@klimatstudio.pl
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/[.04] mt-20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/[.08] text-[10px] tracking-wider">
            © {new Date().getFullYear()} Klimat Studio. Wszelkie prawa
            zastrzeżone.
          </p>
          <p className="text-white/[.08] text-[10px] tracking-wider">
            Realizacja:{" "}
            <a
              href="https://klaudiuszdev.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/15 hover:text-[#B89432] transition-colors duration-300"
            >
              klaudiuszdev.pl
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
