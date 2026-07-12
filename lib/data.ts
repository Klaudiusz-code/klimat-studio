import { IconType } from "react-icons";

export const menuLinks = [
  { id: "uslugi", label: "Usługi", sub: "Wesela, studniówki, eventy" },
  { id: "galeria", label: "Galeria", sub: "Nasze realizacje" },
  { id: "proces", label: "Współpraca", sub: "Jak działamy" },
  { id: "opinie", label: "Opinie", sub: "Co mówią klienci" },
  { id: "faq", label: "FAQ", sub: "Najczęstsze pytania" },
];

export const features: { icon: IconType; title: string; desc: string }[] = [
  { icon: require("react-icons/bs").BsDiamond, title: "Premium Design", desc: "Minimalistyczne i eleganckie instalacje tworzone zgodnie z aktualnymi trendami." },
  { icon: require("react-icons/bs").BsLightning, title: "Efekt WOW", desc: "Realizacje, które przyciągają wzrok i stają się miejscem, przy którym goście robią zdjęcia." },
  { icon: require("react-icons/bs").BsPerson, title: "Indywidualne podejście", desc: "Każda dekoracja dopasowana do charakteru wydarzenia i Twojej wizji." },
  { icon: require("react-icons/bs").BsGear, title: "Kompleksowa obsługa", desc: "Transport, montaż oraz demontaż po naszej stronie — Ty niczym się nie martwisz." },
];

export const services = [
  { title: "Wesela", subtitle: "Miłość w świetle", desc: "Eleganckie strefy LED i dekoracje premium, które tworzą niepowtarzalną atmosferę najważniejszego dnia.", image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=800&fit=crop&q=80" },
  { title: "Studniówki", subtitle: "Bal najwyższej klasy", desc: "Nowoczesne tła do zdjęć oraz efektowne instalacje, o których marzy każda klasa.", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=800&fit=crop&q=80" },
  { title: "Półmetki", subtitle: "Stylowe celebracje", desc: "Dekoracje dopasowane do motywu wydarzenia — od klasycznego po nowoczesny.", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&h=800&fit=crop&q=80" },
  { title: "Eventy firmowe", subtitle: "Prestiż marki", desc: "Profesjonalne realizacje podkreślające prestiż marki i wizerunek firmy.", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=800&fit=crop&q=80" },
];

export const galleryImages = [
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", alt: "Dekoracja weselna", h: "tall" },
  { src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80", alt: "Strefa LED", h: "short" },
  { src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80", alt: "Oświetlenie eventowe", h: "short" },
  { src: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800&q=80", alt: "Efekty świetlne", h: "tall" },
  { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80", alt: "Sala weselna", h: "tall" },
  { src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80", alt: "Ceremonia plenerowa", h: "short" },
  { src: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80", alt: "Dekoracja stołów", h: "short" },
  { src: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=800&q=80", alt: "Oświetlenie bankietowe", h: "tall" },
  { src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80", alt: "Celebracja świetlna", h: "short" },
  { src: "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=800&q=80", alt: "Dekoracja kwiatowa LED", h: "tall" },
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80", alt: "Strefa zdjęciowa", h: "short" },
  { src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80", alt: "Event firmowy", h: "tall" },
];

export const steps = [
  { num: "01", title: "Kontaktujesz się", desc: "Zadzwoń lub napisz — odpowiadamy w ciągu kilku godzin." },
  { num: "02", title: "Poznajemy wydarzenie", desc: "Omawiamy styl, przestrzeń i Twoje oczekiwania." },
  { num: "03", title: "Projekt i szczegóły", desc: "Przygotowujemy wizualizację do Twojej akceptacji." },
  { num: "04", title: "Montaż i gotowe", desc: "Dostarczamy, montujemy i demontujemy." },
];

export const testimonials = [
  { text: "Dekoracja LED na naszym weselu była absolutnie niesamowita. Goście nie mogli przestać robić zdjęć! Profesjonalna obsługa od A do Z.", author: "Anna & Marcin", event: "Wesele, Lipiec 2024", stars: 5 },
  { text: "Klimat Studio stworzył strefę zdjęciową na studniówkę, o której marzyliśmy. Efekt przeszedł nasze najśmielsze oczekiwania.", author: "Julia", event: "Studniówka, Styczeń 2025", stars: 5 },
  { text: "Współpraca była czystą przyjemnością. Zespół słuchał naszych potrzeb i zaproponował rozwiązania, których nawet nie braliśmy pod uwagę.", author: "Piotr K.", event: "Event firmowy, Maj 2025", stars: 5 },
];

export const faqItems = [
  { q: "Na jakim terenie działacie?", a: "Działamy na terenie całej Polski. Najczęściej obsługujemy województwo mazowieckie, małopolskie, śląskie i wielkopolskie, ale dojeżdżamy wszędzie — skontaktuj się, a potwierdzimy dostępność." },
  { q: "Ile wcześniej zarezerwować termin?", a: "Zalecamy rezerwację z minimum 2-3 miesiącowym wyprzedzeniem, szczególnie w sezonie ślubnym (maj–wrzesień). Im wcześniej, tym większa szansa na dostępność." },
  { q: "Czy montaż jest w cenie?", a: "Tak, kompleksowa obsługa obejmuje transport, profesjonalny montaż przed wydarzeniem oraz demontaż po jego zakończeniu. Nie pobieramy dodatkowych opłat." },
  { q: "Czy przygotowujecie indywidualne projekty?", a: "Oczywiście. Każda realizacja jest projektowana indywidualnie pod charakter wydarzenia, przestrzeń i wizję klienta. Przedstawiamy wizualizację do akceptacji." },
  { q: "Jaki jest minimalny czas wynajmu?", a: "Standardowy wynajem obejmuje cały dzień wydarzenia — od montażu do demontażu. Nie ograniczamy czasu trwania samego eventu." },
];

export const marqueeText = "WESLA  ✦  STUDNIÓWKI  ✦  PÓŁMETKI  ✦  EVENTY FIRMOWE  ✦  DEKORACJE LED  ✦  STREFY ZDJĘCIOWE  ✦  ";