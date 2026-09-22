import SiteNav from "../components/SiteNav.jsx";
import ServiceImageCard from "../components/ServiceImageCard.jsx";
import MapBlock from "../components/MapBlock.jsx";
import { imgs } from "../lib/images.js";

export default function DentalDarkDemo() {
  return (
    <div className="bg-[#0c1116] text-[#f4efe6]">
      <SiteNav
        headerClass="absolute inset-x-0 top-0 z-20 border-b border-white/10 bg-[#0c1116]/70 backdrop-blur-md"
        navClass="border-white/10 bg-[#10161c] md:border-0 md:bg-transparent"
        linkClass="text-xs font-semibold uppercase tracking-widest text-[#d2b173]"
        ctaClass="border border-[#d2b173] bg-[#d2b173]/10 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-[#d2b173]"
        menuClass="text-2xl text-white md:hidden"
        brand={
          <span className="text-xl font-bold tracking-[0.2em]">
            NOVA<span className="text-[#d2b173]">DENT</span>
          </span>
        }
        links={[
          { href: "#tedaviler", label: "Tedaviler" },
          { href: "#galeri", label: "Galeri" },
          { href: "#iletisim", label: "İletişim" },
        ]}
        cta={{ href: "#iletisim", label: "Randevu" }}
      />

      <main>
        <section className="relative min-h-[85vh]">
          <img
            src={imgs.dentalChair}
            alt="NovaDent kliniği"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1116] via-[#0c1116]/60 to-[#0c1116]/20" />
          <div className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-end px-7 pb-20 pt-36">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d2b173]">
              Atakum · Güzelyalı
            </p>
            <h1 className="mt-4 max-w-3xl text-5xl font-medium leading-tight md:text-7xl">
              Premium diş kliniği
            </h1>
            <p className="mt-5 max-w-xl text-lg text-[#cad1d6]">
              Gülüş tasarımı, zirkonyum kaplama ve All-on-4 implant. Atakum&apos;un en
              merkezi noktasında.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:+903620000000"
                className="bg-[#d2b173] px-6 py-3.5 font-bold text-[#10151a] no-underline"
              >
                Hemen Ara
              </a>
              <a
                href="#tedaviler"
                className="border border-white/30 px-6 py-3.5 no-underline text-white"
              >
                Tedavilere Bak
              </a>
            </div>
          </div>
        </section>

        <section id="tedaviler" className="bg-[#131a21] px-7 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-4xl font-medium">Popüler tedaviler</h2>
            <p className="mt-3 text-[#9ca8b2]">Fiyat bilgisi için muayene randevusu alın.</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <ServiceImageCard
                dark
                image={imgs.whitening}
                title="Hollywood Gülüşü"
                text="8–10 lamina veya zirkonyum kaplama. 3D gülüş simülasyonu ile planlama."
              />
              <ServiceImageCard
                dark
                image={imgs.implant}
                title="All-on-4 İmplant"
                text="Aynı gün geçici protez. Tam dişsiz çeneler için sabit çözüm."
              />
              <ServiceImageCard
                dark
                image={imgs.tools}
                title="Zirkonyum Kaplama"
                text="Metal içermez, doğal diş görünümü. 5 yıl garanti."
              />
              <ServiceImageCard
                dark
                image={imgs.smile}
                title="Diş Beyazlatma"
                text="Ofis tipi beyazlatma. Tek seansta 2–3 ton açılma."
              />
            </div>
          </div>
        </section>

        <section id="galeri" className="px-7 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 text-3xl font-medium">Kliniğimizden</h2>
            <div className="grid gap-3 md:grid-cols-4 md:grid-rows-2">
              <img
                src={imgs.dentistWorking}
                alt="Muayene"
                className="h-56 w-full rounded-lg object-cover md:col-span-2 md:row-span-2 md:h-full"
              />
              <img src={imgs.tools} alt="Ekipman" className="h-44 w-full rounded-lg object-cover" />
              <img src={imgs.clinicReception} alt="Resepsiyon" className="h-44 w-full rounded-lg object-cover" />
              <img src={imgs.smile} alt="Sonuç" className="h-44 w-full rounded-lg object-cover md:col-span-2" />
            </div>
          </div>
        </section>

        <section className="border-y border-[#26303a] bg-[#131a21] px-7 py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <img
              src={imgs.childDental}
              alt="Hasta memnuniyeti"
              className="h-80 w-full rounded-xl object-cover"
            />
            <div>
              <h2 className="text-3xl font-medium">Atakum&apos;da 8 yıldır</h2>
              <p className="mt-4 leading-relaxed text-[#9ca8b2]">
                3 muayene odası, dijital tomografi ve kendi laboratuvarımız var. Tedavi
                sürecini baştan sona burada tamamlıyorsunuz.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                {[
                  ["3.200+", "Mutlu hasta"],
                  ["8", "Yıl tecrübe"],
                  ["4.8", "Google puanı"],
                ].map(([n, l]) => (
                  <div key={l} className="rounded-lg border border-[#26303a] p-4">
                    <p className="text-2xl font-bold text-[#d2b173]">{n}</p>
                    <p className="mt-1 text-xs text-[#9ca8b2]">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="iletisim" className="px-7 py-20">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-medium">Randevu & iletişim</h2>
              <p className="mt-4 text-[#9ca8b2]">
                Güzelyalı, 3021. Sk. No:1 · Atakum / Samsun
              </p>
              <a href="tel:+903620000000" className="mt-6 block text-4xl text-[#d2b173]">
                0362 000 00 00
              </a>
              <p className="mt-4 text-sm text-[#9ca8b2]">Pzt–Cmt 09:00–19:00</p>
            </div>
            <MapBlock
              dark
              address="Güzelyalı Mah. 3021. Sk. No:1, 55270 Atakum / Samsun"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#26303a] px-7 py-8 text-sm text-[#7f8b95]">
        <div className="mx-auto max-w-6xl">© 2026 NovaDent Clinic · Atakum</div>
      </footer>
    </div>
  );
}
