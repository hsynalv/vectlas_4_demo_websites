import { imgs } from "../../../lib/images.js";

const team = [
  { name: "Av. Can Atlas", role: "Kurucu · Ticaret", photo: imgs.team3 },
  { name: "Av. Ece Yıldırım", role: "İş ve ceza", photo: imgs.team1 },
  { name: "Av. Burak Demir", role: "Gayrimenkul", photo: imgs.team2 },
];

export default function LawyerEkip() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-['Newsreader',serif] text-4xl">Avukat kadrosu</h1>
      <p className="mt-3 text-[#94a3b8]">Samsun Barosu&apos;na kayıtlı. Dosyalar avukat bazında dağıtılır.</p>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {team.map((m) => (
          <article key={m.name} className="overflow-hidden rounded-2xl bg-[#1e293b] ring-1 ring-[#334155]">
            <img src={m.photo} alt={m.name} className="h-56 w-full object-cover object-top" loading="lazy" />
            <div className="p-5">
              <h2 className="text-lg font-semibold">{m.name}</h2>
              <p className="text-sm text-[#94a3b8]">{m.role}</p>
            </div>
          </article>
        ))}
      </div>
      <img src={imgs.lawyerOffice} alt="Toplantı odası" className="mt-10 h-64 w-full rounded-2xl object-cover" />
    </main>
  );
}
