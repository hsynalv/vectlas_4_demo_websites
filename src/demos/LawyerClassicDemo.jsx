import SiteNav from "../components/SiteNav.jsx";
import ServiceImageCard from "../components/ServiceImageCard.jsx";
import TeamStrip from "../components/TeamStrip.jsx";
import MapBlock from "../components/MapBlock.jsx";
import { imgs } from "../lib/images.js";

const team = [
  { name: "Av. Mehmet Arven", role: "Kurucu Ortak", photo: imgs.team3 },
  { name: "Av. Deniz Kaya", role: "İş Hukuku", photo: imgs.team1 },
  { name: "Av. Seda Öztürk", role: "Aile Hukuku", photo: imgs.team2 },
];

export default function LawyerClassicDemo() {
  return (
    <div className="bg-[#f6f1e7] font-[Georgia,serif] text-[#1d2630]">
      <SiteNav
        headerClass="border-b border-[#d8d0c2] bg-[#f6f1e7]"
        navClass="border-[#d8d0c2] bg-[#f6f1e7] md:border-0 md:bg-transparent"
        linkClass="font-[Arial,sans-serif] text-[13px]"
        ctaClass="border border-[#743a3a] bg-[#743a3a] px-4 py-2.5 font-[Arial,sans-serif] text-sm text-white"
        menuClass="text-[25px] md:hidden"
        brand={
          <span className="text-2xl tracking-wide">
            Arven Hukuk
            <small className="mt-1 block font-[Arial,sans-serif] text-[10px] tracking-[0.2em] text-[#743a3a]">
              AVUKATLIK BÜROSU · ATAKUM
            </small>
          </span>
        }
        links={[
          { href: "#alanlar", label: "Uzmanlık" },
          { href: "#ekip", label: "Avukatlar" },
          { href: "#iletisim", label: "İletişim" },
        ]}
        cta={{ href: "#iletisim", label: "Randevu Al" }}
      />

      <main>
        <section className="relative">
          <div className="mx-auto grid max-w-6xl lg:grid-cols-2">
            <div className="flex flex-col justify-center px-7 py-16 lg:py-24">
              <p className="font-[Arial,sans-serif] text-xs uppercase tracking-[0.16em] text-[#743a3a]">
                Samsun · Atakum
              </p>
              <h1 className="mt-4 text-4xl leading-tight md:text-5xl lg:text-6xl">
                Boşanma, iş ve ticaret davalarında vekillik
              </h1>
              <p className="mt-5 font-[Arial,sans-serif] text-lg leading-relaxed text-[#52585d]">
                Arven Hukuk Bürosu; bireysel ve kurumsal müvekkillerine dava takibi ve
                hukuki danışmanlık hizmeti verir. İlk görüşme ücretsizdir.
              </p>
              <a
                href="tel:+903620000000"
                className="mt-8 inline-flex w-fit items-center gap-2 bg-[#1d2630] px-6 py-3.5 font-[Arial,sans-serif] text-sm font-semibold text-white no-underline"
              >
                0362 000 00 00 — Hemen Ara
              </a>
            </div>
            <div className="relative min-h-[400px] lg:min-h-[560px]">
              <img
                src={imgs.lawyerOffice}
                alt="Arven Hukuk ofisi"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[#1d2630]/15" />
            </div>
          </div>
        </section>

        <section id="alanlar" className="border-t border-[#d8d0c2] bg-white px-7 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-4xl">Uzmanlık alanlarımız</h2>
            <p className="mt-3 max-w-2xl font-[Arial,sans-serif] text-[#6d6c67]">
              Aşağıdaki alanlarda dava açma, savunma ve danışmanlık yapıyoruz.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <ServiceImageCard
                image={imgs.handshake}
                title="Boşanma & Velayet"
                text="Anlaşmalı ve çekişmeli boşanma, nafaka, velayet ve mal paylaşımı davaları."
              />
              <ServiceImageCard
                image={imgs.lawyerDesk}
                title="İş Hukuku"
                text="İşe iade, kıdem tazminatı, mobbing ve iş kazası davaları."
              />
              <ServiceImageCard
                image={imgs.courthouse}
                title="Ticaret & Alacak"
                text="Şirket uyuşmazlıkları, icra takibi, senet ve çek davaları."
              />
            </div>
          </div>
        </section>

        <section className="bg-[#1d2630] px-7 py-20 text-[#f5efe3]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <img
              src={imgs.courthouse}
              alt="Adliye"
              className="h-72 w-full rounded-lg object-cover"
            />
            <div>
              <h2 className="text-3xl">Nasıl çalışıyoruz?</h2>
              <ol className="mt-6 space-y-4 font-[Arial,sans-serif] text-[#c8d0d8]">
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#743a3a] text-sm font-bold">
                    1
                  </span>
                  Ücretsiz ön görüşme — dosyanızı dinliyoruz
                </li>
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#743a3a] text-sm font-bold">
                    2
                  </span>
                  Ücret teklifi — yazılı ve net fiyat
                </li>
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#743a3a] text-sm font-bold">
                    3
                  </span>
                  Vekalet sonrası dava takibi ve bilgilendirme
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="ekip" className="px-7 py-20">
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="text-4xl">Avukatlarımız</h2>
            <p className="mt-3 font-[Arial,sans-serif] text-[#6d6c67]">
              Samsun Barosu&apos;na kayıtlı deneyimli kadro.
            </p>
            <div className="mt-10">
              <TeamStrip members={team} />
            </div>
          </div>
        </section>

        <section id="iletisim" className="border-t border-[#d8d0c2] bg-white px-7 py-20">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#d8d0c2] p-8">
              <h2 className="text-3xl">Ofis bilgileri</h2>
              <div className="mt-6 space-y-4 font-[Arial,sans-serif] text-[#52585d]">
                <p>
                  <strong>Telefon:</strong>{" "}
                  <a href="tel:+903620000000" className="text-[#743a3a]">
                    0362 000 00 00
                  </a>
                </p>
                <p>
                  <strong>E-posta:</strong> info@arvenhukuk.com
                </p>
                <p>
                  <strong>Adres:</strong> Mimarsinan Mah. 144. Sk. No:8, Atakum / Samsun
                </p>
                <p>
                  <strong>Saatler:</strong> Pzt–Cuma 09:00–18:00
                </p>
              </div>
            </div>
            <MapBlock address="Mimarsinan Mah. 144. Sk. No:8, 55200 Atakum / Samsun" />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#d8d0c2] px-7 py-8 font-[Arial,sans-serif] text-[13px] text-[#777]">
        <div className="mx-auto max-w-6xl">© 2026 Arven Hukuk Bürosu · Atakum</div>
      </footer>
    </div>
  );
}
