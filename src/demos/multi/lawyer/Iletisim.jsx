import MapBlock from "../../../components/MapBlock.jsx";

export default function LawyerIletisim() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-['Newsreader',serif] text-4xl">İletişim</h1>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#334155] p-6">
          <p className="text-sm text-[#94a3b8]">Telefon</p>
          <a href="tel:+903620000000" className="mt-2 block text-3xl font-bold text-[#fbbf24] no-underline">
            0362 000 00 00
          </a>
          <p className="mt-4 text-sm text-[#94a3b8]">info@atlaslegal.com</p>
          <p className="mt-2 text-sm text-[#94a3b8]">Pzt–Cuma 09:00–18:00</p>
        </div>
        <MapBlock dark address="Kılıçdede Mah. Cumhuriyet Cd. No:165, Atakum / Samsun" />
      </div>
    </main>
  );
}
