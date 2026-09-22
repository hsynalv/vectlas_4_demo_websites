import { Link } from "react-router-dom";
import { imgs } from "../../lib/images.js";

const services = [
  {
    title: "İmplant tedavisi",
    text: "Eksik dişlerde sabit çözüm. Tomografi çekimi kliniğimizde yapılır.",
    img: imgs.implant,
  },
  {
    title: "Gülüş estetiği",
    text: "Lamina, zirkonyum ve beyazlatma. Önce dijital önizleme gösterilir.",
    img: imgs.whitening,
  },
  {
    title: "Çocuk diş hekimliği",
    text: "Pedodonti odası ayrıdır. İlk muayene sakin tempoda yapılır.",
    img: imgs.childDental,
  },
];

export default function DentalSingleLanding() {
  return (
    <div className="bg-[#f4fbf9] font-['Manrope',sans-serif] text-[#0c3533]">
      <header className="sticky top-0 z-20 border-b border-[#0c3533]/8 bg-[#f4fbf9]/90 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <span className="font-['Fraunces',serif] text-xl font-semibold">Liva Dental</span>
          <nav className="hidden items-center gap-7 text-sm md:flex">
            <a href="#hizmet" className="text-[#355e5c] no-underline hover:text-[#0c3533]">
              Hizmetler
            </a>
            <a href="#klinik" className="text-[#355e5c] no-underline hover:text-[#0c3533]">
              Klinik
            </a>
            <a href="#iletisim" className="rounded-full bg-[#0c3533] px-4 py-2 text-white no-underline">
              Randevu
            </a>
          </nav>
        </div>
      </header>

      <section className="relative min-h-[520px] md:min-h-[600px]">
        <img
          src={imgs.dentalChair}
          alt="Liva Dental muayene odası"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c3533]/92 via-[#0c3533]/55 to-[#0c3533]/25" />
        <div className="relative mx-auto flex min-h-[520px] max-w-6xl flex-col justify-end px-5 pb-14 pt-24 md:min-h-[600px] md:justify-center md:pb-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5eead4]">
            Atakum · Samsun
          </p>
          <h1 className="mt-4 max-w-xl font-['Fraunces',serif] text-4xl leading-[1.05] text-white md:text-5xl lg:text-6xl">
            Aile diş hekimliği ve implant kliniği
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#ccfbf1]/90">
            Randevu için telefon yeterli. İlk muayenede röntgen çekilir, tedavi planı yazılı verilir.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:+903620000000" className="rounded-xl bg-white px-5 py-3 font-semibold text-[#0c3533] no-underline">
              0362 000 00 00
            </a>
            <Link to="/" className="rounded-xl border border-white/30 px-5 py-3 text-sm text-white no-underline">
              Demo listesi
            </Link>
          </div>
        </div>
      </section>

      <section id="hizmet" className="border-y border-[#0c3533]/10 bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-['Fraunces',serif] text-3xl md:text-4xl">Tedavi başlıkları</h2>
          <p className="mt-3 max-w-2xl text-[#4b6361]">
            Fiyat listesi web sitesinde yoktur. Muayene sonrası kalemler tek tek yazılır.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className="overflow-hidden rounded-2xl ring-1 ring-[#0c3533]/10">
                <img src={s.img} alt={s.title} className="h-44 w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b6361]">{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="klinik" className="py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2">
          <img src={imgs.dentistWorking} alt="Muayene odası" className="h-80 w-full rounded-2xl object-cover" />
          <div>
            <h2 className="font-['Fraunces',serif] text-3xl">Kliniğimiz</h2>
            <ul className="mt-5 space-y-3 text-[#4b6361]">
              <li>3 muayene ünitesi, ayrı sterilizasyon odası</li>
              <li>Pzt–Cmt 09:00–19:00 (Pazar kapalı)</li>
              <li>Mimarsinan Mah. · Atakum</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="iletisim" className="bg-[#0c3533] px-5 py-16 text-[#ecfdf5]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-['Fraunces',serif] text-3xl">Randevu</h2>
            <p className="mt-3 text-[#a7f3d0]">WhatsApp veya telefon ile ulaşın.</p>
          </div>
          <a href="tel:+903620000000" className="text-4xl font-bold no-underline text-white">
            0362 000 00 00
          </a>
        </div>
      </section>
    </div>
  );
}
