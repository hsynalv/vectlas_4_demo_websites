import { imgs } from "../../../lib/images.js";

const areas = [
  { title: "Şirketler hukuku", img: imgs.handshake, text: "Ortaklık pay devri, genel kurul iptali, yönetici sorumluluğu." },
  { title: "Ceza hukuku", img: imgs.courthouse, text: "Soruşturma aşamasında müdafaa, duruşma takibi." },
  { title: "Gayrimenkul", img: imgs.lawyerOffice, text: "Tapu iptali, kira tespiti, tahliye davaları." },
  { title: "İş hukuku", img: imgs.lawyerDesk, text: "Fesih, tazminat ve iş kazası tazminatı." },
];

export default function LawyerAlanlar() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-['Newsreader',serif] text-4xl">Uzmanlık alanları</h1>
      <p className="mt-3 max-w-2xl text-[#94a3b8]">
        Her alan için ayrı vekalet ücret tarifesi uygulanır. İlk görüşmede dosya kapsamı netleştirilir.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {areas.map((a) => (
          <article key={a.title} className="overflow-hidden rounded-2xl ring-1 ring-[#334155]">
            <img src={a.img} alt={a.title} className="h-44 w-full object-cover" loading="lazy" />
            <div className="p-5">
              <h2 className="text-xl font-semibold">{a.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">{a.text}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
