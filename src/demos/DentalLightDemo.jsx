import SiteNav from "../components/SiteNav.jsx";
import ServiceImageCard from "../components/ServiceImageCard.jsx";
import TeamStrip from "../components/TeamStrip.jsx";
import MapBlock from "../components/MapBlock.jsx";
import { imgs } from "../lib/images.js";

const team = [
  { name: "Dt. Elif Yılmaz", role: "Estetik Diş Hekimi", photo: imgs.team2 },
  { name: "Dt. Kerem Aktaş", role: "İmplant Uzmanı", photo: imgs.team1 },
  { name: "Dt. Selin Koç", role: "Çocuk Diş Hekimi", photo: imgs.team3 },
];

export default function DentalLightDemo() {
  return (
    <div className="bg-[#f8fcfb] text-[#13313a]">
      <SiteNav
        headerClass="sticky top-0 z-20 border-b border-[#13313a]/8 bg-white/90 backdrop-blur-xl"
        navClass="bg-white md:bg-transparent"
        linkClass="text-sm font-medium text-[#39575e]"
        ctaClass="rounded-full bg-[#0d9488] px-5 py-2.5 text-sm font-semibold text-white shadow-md"
        brand={
          <span className="flex items-center gap-3 font-bold">
            <img src={imgs.clinicReception} alt="" className="h-10 w-10 rounded-xl object-cover" />
            Liva Dental
          </span>
        }
        links={[
          { href: "#hizmetler", label: "Tedaviler" },
          { href: "#ekip", label: "Ekibimiz" },
          { href: "#iletisim", label: "İletişim" },
        ]}
        cta={{ href: "#iletisim", label: "Randevu Al" }}
      />

      <main>
        {/* Hero — tam genişlik görsel */}
        <section className="relative min-h-[520px] md:min-h-[620px]">
          <img
            src={imgs.dentalChair}
            alt="Liva Dental kliniği"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#13313a]/92 via-[#13313a]/55 to-transparent" />
          <div className="relative mx-auto flex min-h-[520px] max-w-6xl flex-col justify-center px-6 py-20 md:min-h-[620px] lg:px-8">
            <p className="inline-flex w-fit rounded-full bg-white/15 px-4 py-1.5 text-sm text-white backdrop-blur">
              Atakum · Samsun
            </p>
            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight text-white md:text-6xl">
              Diş tedavisinde güvenilir adresiniz
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#d1fae5]">
              İmplant, gülüş estetiği, çocuk diş hekimliği ve kanal tedavisi. Randevu
              almak için aramanız yeterli.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:+903620000000"
                className="rounded-xl bg-white px-6 py-3.5 font-bold text-[#13313a] no-underline shadow-lg"
              >
                0362 000 00 00
              </a>
              <a
                href="https://wa.me/903620000000"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-[#25D366] px-6 py-3.5 font-bold text-white no-underline"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Hızlı bilgi şeridi */}
        <section className="border-y border-[#d7eeea] bg-white">
          <div className="mx-auto grid max-w-6xl divide-y md:grid-cols-4 md:divide-x md:divide-y-0">
            {[
              ["Pzt–Cmt", "09:00 – 19:00"],
              ["Acil", "Aynı gün randevu"],
              ["Ücretsiz", "İlk muayene"],
              ["Otopark", "Klinik önü"],
            ].map(([a, b]) => (
              <div key={a} className="px-6 py-5 text-center">
                <p className="text-xs uppercase tracking-wider text-[#0d9488]">{a}</p>
                <p className="mt-1 font-semibold">{b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Hizmetler — görselli kartlar */}
        <section id="hizmetler" className="px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold md:text-4xl">Tedavilerimiz</h2>
            <p className="mt-3 max-w-2xl text-[#64748b]">
              Her tedavi öncesi röntgen çekilir, size seçenekler anlatılır. Zorla işlem
              yapılmaz.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <ServiceImageCard
                image={imgs.implant}
                title="İmplant"
                text="Eksik dişlerde titanyum vida ve porselen kaplama. Tek dişten tüm ağıza."
              />
              <ServiceImageCard
                image={imgs.whitening}
                title="Gülüş Estetiği"
                text="Beyazlatma, lamina ve diş taşı temizliği. Fotoğrafla planlama yapılır."
              />
              <ServiceImageCard
                image={imgs.childDental}
                title="Çocuk Diş Hekimliği"
                text="Sedasyon olmadan sakin ortamda çocuk muayenesi ve dolgu işlemleri."
              />
            </div>
          </div>
        </section>

        {/* Klinik görselleri */}
        <section className="bg-[#effaf8] px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-4 md:grid-cols-3">
              <img
                src={imgs.dentistWorking}
                alt="Muayene odası"
                className="h-64 w-full rounded-2xl object-cover md:col-span-2 md:h-80"
              />
              <img
                src={imgs.smile}
                alt="Gülüş sonucu"
                className="h-64 w-full rounded-2xl object-cover md:h-80"
              />
            </div>
            <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-bold">Neden Liva Dental?</h2>
                <ul className="mt-5 space-y-3 text-[#475569]">
                  <li className="flex gap-3">
                    <span className="text-[#0d9488]">✓</span> Dijital panoramik röntgen
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#0d9488]">✓</span> Taksitli ödeme imkânı
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#0d9488]">✓</span> Hijyen sertifikalı sterilizasyon
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#0d9488]">✓</span> Atakum merkez, kolay ulaşım
                  </li>
                </ul>
              </div>
              <img
                src={imgs.tools}
                alt="Klinik ekipman"
                className="h-72 w-full rounded-2xl object-cover shadow-xl"
              />
            </div>
          </div>
        </section>

        {/* Ekip */}
        <section id="ekip" className="px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="text-3xl font-bold">Hekimlerimiz</h2>
            <p className="mx-auto mt-3 max-w-lg text-[#64748b]">
              Deneyimli kadromuzla Atakum&apos;da hizmet veriyoruz.
            </p>
            <div className="mt-10">
              <TeamStrip members={team} />
            </div>
          </div>
        </section>

        {/* Yorumlar */}
        <section className="bg-white px-6 py-16 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
            {[
              ["Ayşe K.", "İmplant tedavim çok konforlu geçti. Fiyatı baştan söylediler, sürpriz olmadı."],
              ["Mehmet T.", "Çocuğum korkmadan muayene oldu. Doktorlar çok ilgili."],
              ["Zeynep A.", "Diş beyazlatma sonucundan çok memnunum. Randevu almak kolay."],
            ].map(([name, text]) => (
              <div key={name} className="rounded-2xl border border-[#d7eeea] bg-[#f8fcfb] p-6">
                <div className="mb-3 text-[#fbbf24]">★★★★★</div>
                <p className="text-sm leading-relaxed text-[#475569]">&ldquo;{text}&rdquo;</p>
                <p className="mt-4 text-sm font-semibold">{name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* İletişim */}
        <section id="iletisim" className="px-6 py-20 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            <div className="rounded-3xl bg-gradient-to-br from-[#13313a] to-[#0d9488] p-10 text-white">
              <h2 className="text-3xl font-bold">Randevu alın</h2>
              <p className="mt-4 text-[#d1fae5]">
                Telefon veya WhatsApp ile ulaşın. Aynı gün boş randevu varsa yönlendiririz.
              </p>
              <a
                href="tel:+903620000000"
                className="mt-8 inline-block text-4xl font-bold tracking-tight"
              >
                0362 000 00 00
              </a>
              <p className="mt-4 text-sm text-[#a7f3d0]">info@livadental.com</p>
            </div>
            <MapBlock address="Mimarsinan Mah. 178. Sk. No:12, 55200 Atakum / Samsun" />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#d7eeea] px-6 py-8 text-sm text-[#64748b]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4">
          <span>© 2026 Liva Dental · Atakum</span>
          <span>Örnek demo sitesi</span>
        </div>
      </footer>
    </div>
  );
}
