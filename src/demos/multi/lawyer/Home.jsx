import { Link } from "react-router-dom";
import { imgs } from "../../../lib/images.js";
import LawHeroPanel from "../../../components/law/LawHeroPanel.jsx";

export default function LawyerHome() {
  return (
    <main>
      <section className="relative min-h-[560px] lg:min-h-[680px]">
        <div className="absolute inset-0 grid lg:grid-cols-2">
          <img src={imgs.lawyerDesk} alt="Atlas Legal ofis" className="h-full w-full object-cover" />
          <div className="relative hidden min-h-[280px] lg:block">
            <LawHeroPanel />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/95 via-[#0f172a]/75 to-transparent lg:via-[#0f172a]/45" />
        <div className="relative z-10 mx-auto flex min-h-[560px] max-w-6xl flex-col justify-end px-5 pb-14 pt-24 lg:min-h-[680px] lg:max-w-xl lg:justify-center lg:pb-0">
          <p className="text-xs uppercase tracking-[0.18em] text-[#fbbf24]">Ticaret · Ceza · Gayrimenkul</p>
          <h1 className="mt-4 font-['Newsreader',serif] text-4xl leading-tight text-white md:text-5xl">
            Şirketler ve bireyler için dava takibi
          </h1>
          <p className="mt-5 leading-relaxed text-[#cbd5e1]">
            Atakum ve İlkadım&apos;da sözleşme, tahsilat ve dava süreçlerinde şirket ve birey
            müvekkillerine vekalet.
          </p>
          <Link
            to="/demo/lawyer-modern/iletisim"
            className="mt-8 inline-block w-fit rounded-lg bg-[#fbbf24] px-5 py-3 font-semibold text-[#0f172a] no-underline"
          >
            Görüşme talebi
          </Link>
        </div>
      </section>

      <section className="border-y border-[#334155] bg-[#1e293b] py-14">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-['Newsreader',serif] text-2xl text-[#f8fafc]">Son açılan dosya türleri</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              "Limited şirket ortaklık uyuşmazlığı",
              "Kira bedeli tahsilatı (icra)",
              "İşe iade davası",
            ].map((t) => (
              <div key={t} className="rounded-xl border border-[#334155] bg-[#0f172a] p-5 text-sm text-[#cbd5e1]">
                {t}
              </div>
            ))}
          </div>
          <Link to="/demo/lawyer-modern/alanlar" className="mt-6 inline-block text-sm text-[#fbbf24] no-underline">
            Tüm alanlar →
          </Link>
        </div>
      </section>
    </main>
  );
}
