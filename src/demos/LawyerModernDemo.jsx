import SiteNav from "../components/SiteNav.jsx";
import MapBlock from "../components/MapBlock.jsx";
import { imgs } from "../lib/images.js";

const areas = [
  { title: "Şirketler Hukuku", img: imgs.handshake, desc: "Ortaklık, birleşme, sözleşme ve tahsilat." },
  { title: "Ceza Hukuku", img: imgs.courthouse, desc: "Soruşturma ve kovuşturma aşamasında müdafaa." },
  { title: "Gayrimenkul", img: imgs.lawyerOffice, desc: "Tapu iptali, kira ve kamulaştırma davaları." },
  { title: "İş Hukuku", img: imgs.lawyerDesk, desc: "Tazminat, işe iade ve iş sözleşmesi." },
];

export default function LawyerModernDemo() {
  return (
    <div className="bg-[#111214] text-[#f2f0eb]">
      <SiteNav
        headerClass="sticky top-0 z-20 border-b border-[#2b2d31] bg-[#111214]/90 backdrop-blur-xl"
        navClass="border-[#2b2d31] bg-[#141518] md:border-0 md:bg-transparent"
        linkClass="text-sm text-[#c5c7ca]"
        ctaClass="rounded bg-[#c48058] px-4 py-2.5 text-sm font-semibold text-[#111214]"
        menuClass="text-2xl text-white md:hidden"
        brand={
          <span className="text-lg font-extrabold tracking-wide">
            ATLAS <span className="text-[#c48058]">LEGAL</span>
          </span>
        }
        links={[
          { href: "#alanlar", label: "Alanlar" },
          { href: "#ofis", label: "Ofis" },
          { href: "#iletisim", label: "İletişim" },
        ]}
        cta={{ href: "#iletisim", label: "Görüşme Al" }}
      />

      <main>
        <section className="relative min-h-[560px] md:min-h-[640px]">
          <img
            src={imgs.lawyerDesk}
            alt="Atlas Legal ofis"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111214]/95 via-[#111214]/70 to-[#111214]/30" />
          <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col justify-center px-7 md:min-h-[640px]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c48058]">
              Atakum · Samsun
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
              Ticari davalar ve şirket danışmanlığı
            </h1>
            <p className="mt-5 max-w-xl text-lg text-[#9b9c9e]">
              Atlas Legal; KOBİ&apos;lerden bireylere kadar geniş yelpazede dava takibi
              ve hukuki danışmanlık sunar.
            </p>
            <a
              href="tel:+903620000000"
              className="mt-8 inline-flex w-fit rounded-lg bg-[#c48058] px-6 py-3.5 font-bold text-[#111214] no-underline"
            >
              0362 000 00 00
            </a>
          </div>
        </section>

        <section id="alanlar" className="border-t border-[#2b2d31] px-7 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold md:text-4xl">Çalışma alanları</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {areas.map((a) => (
                <article
                  key={a.title}
                  className="group overflow-hidden rounded-xl border border-[#2b2d31] bg-[#191b1e]"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={a.img}
                      alt={a.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#191b1e] to-transparent" />
                    <h3 className="absolute bottom-4 left-4 text-xl font-bold">{a.title}</h3>
                  </div>
                  <p className="p-5 text-sm leading-relaxed text-[#9b9c9e]">{a.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ofis" className="bg-[#191b1e] px-7 py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <div className="grid grid-cols-2 gap-3">
              <img
                src={imgs.lawyerOffice}
                alt="Toplantı odası"
                className="col-span-2 h-52 w-full rounded-xl object-cover"
              />
              <img
                src={imgs.team3}
                alt="Avukat"
                className="h-40 w-full rounded-xl object-cover"
              />
              <img
                src={imgs.courthouse}
                alt="Adliye"
                className="h-40 w-full rounded-xl object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Ofisimiz</h2>
              <p className="mt-4 leading-relaxed text-[#9b9c9e]">
                Atakum merkezde, toplu taşımaya yakın konumda. Görüşmeler randevu ile
                yapılır. Dosyanızı getirdiğinizde aynı gün ön değerlendirme yapılır.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-[#c5c7ca]">
                <li>✓ Ücretsiz 30 dk ön görüşme</li>
                <li>✓ Taksitli vekalet ücreti seçeneği</li>
                <li>✓ Online dosya takibi</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="border-y border-[#2b2d31] px-7 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-2xl font-bold">Müvekkil yorumları</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                ["Emre B.", "Alacak davasını 4 ayda kazandık. Süreç boyunca bilgilendirildim."],
                ["Fatma S.", "Boşanma davamda çok destek oldular. Profesyonel ekip."],
                ["Can T.", "Şirket sözleşmemi hazırladılar. Hızlı ve detaylı çalıştılar."],
              ].map(([name, text]) => (
                <div key={name} className="rounded-xl border border-[#2b2d31] bg-[#191b1e] p-6">
                  <div className="text-[#c48058]">★★★★★</div>
                  <p className="mt-3 text-sm leading-relaxed text-[#9b9c9e]">&ldquo;{text}&rdquo;</p>
                  <p className="mt-4 text-sm font-semibold">{name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="iletisim" className="px-7 py-20">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            <div className="rounded-2xl bg-[#c48058] p-10 text-[#111214]">
              <h2 className="text-3xl font-bold">Randevu alın</h2>
              <p className="mt-3">
                Telefon veya e-posta ile ulaşın. Acil durumlarda aynı gün görüşme ayarlanır.
              </p>
              <a href="tel:+903620000000" className="mt-6 block text-4xl font-bold">
                0362 000 00 00
              </a>
              <p className="mt-3 text-sm">info@atlaslegal.com</p>
            </div>
            <MapBlock dark address="Kılıçdede Mah. Cumhuriyet Cd. No:165, Atakum / Samsun" />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#2b2d31] px-7 py-8 text-sm text-[#777]">
        <div className="mx-auto max-w-6xl">© 2026 Atlas Legal · Atakum · Örnek site</div>
      </footer>
    </div>
  );
}
