import { Link } from "react-router-dom";
import { imgs } from "../../lib/images.js";

export default function LawyerSingleLanding() {
  return (
    <div className="bg-[#ece8e1] font-['Manrope',sans-serif] text-[#24201c]">
      <header className="border-b border-[#24201c]/10 bg-[#ece8e1]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <span className="font-['Newsreader',serif] text-2xl">Arven Hukuk</span>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#alan" className="no-underline text-[#5c534c]">Alanlar</a>
            <a href="#surec" className="no-underline text-[#5c534c]">Süreç</a>
            <a href="#iletisim" className="border border-[#6b3a42] bg-[#6b3a42] px-4 py-2 text-white no-underline">
              Görüşme
            </a>
          </nav>
        </div>
      </header>

      <section className="relative min-h-[500px] md:min-h-[580px]">
        <img
          src={imgs.lawyerOffice}
          alt="Arven Hukuk ofisi"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#24201c]/90 via-[#24201c]/50 to-[#24201c]/30" />
        <div className="relative mx-auto flex min-h-[500px] max-w-6xl flex-col justify-end px-5 pb-14 md:min-h-[580px] md:pb-16">
          <p className="text-xs uppercase tracking-[0.16em] text-[#e8c4c4]">Atakum · Avukatlık bürosu</p>
          <h1 className="mt-4 max-w-2xl font-['Newsreader',serif] text-4xl leading-tight text-white md:text-5xl">
            Boşanma, iş hukuku ve icra takibi
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-[#e7e0d8]">
            İlk görüşme 20 dakika. Dosya incelenir, vekalet ücreti yazılı iletilir.
          </p>
          <Link to="/" className="mt-6 inline-block text-sm text-[#f5d0d0] underline-offset-4 hover:underline">
            ← Demo platformu
          </Link>
        </div>
      </section>

      <section id="alan" className="border-y border-[#24201c]/10 bg-[#f7f4ef] py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-['Newsreader',serif] text-3xl">Çalışma alanları</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              ["Aile hukuku", "Boşanma, velayet, nafaka.", imgs.handshake],
              ["İş hukuku", "İşe iade ve tazminat.", imgs.lawyerDesk],
              ["İcra & alacak", "Senet takibi, itirazın kaldırılması.", imgs.courthouse],
            ].map(([t, d, img]) => (
              <article key={t} className="overflow-hidden rounded-xl bg-white ring-1 ring-[#24201c]/10">
                <img src={img} alt={t} className="h-36 w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <h3 className="font-['Newsreader',serif] text-xl">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c534c]">{d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="surec" className="py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-['Newsreader',serif] text-3xl">Dosya süreci</h2>
          <ol className="mt-6 max-w-2xl space-y-4 text-[#5c534c]">
            <li>1. Randevu — belgelerinizi getirin veya PDF gönderin.</li>
            <li>2. Vekalet — masraf avansı ve vekaletname imzalanır.</li>
            <li>3. Takip — duruşma tarihleri SMS ile bildirilir.</li>
          </ol>
        </div>
      </section>

      <section id="iletisim" className="bg-[#24201c] px-5 py-14 text-[#f7f4ef]">
        <div className="mx-auto max-w-6xl md:flex md:items-end md:justify-between">
          <div>
            <h2 className="font-['Newsreader',serif] text-3xl">Ofis</h2>
            <p className="mt-2 text-[#c8c0b8]">Mimarsinan Mah. 144. Sk. · Atakum</p>
          </div>
          <a href="tel:+903620000000" className="mt-6 block text-3xl font-semibold text-white no-underline md:mt-0">
            0362 000 00 00
          </a>
        </div>
      </section>
    </div>
  );
}
