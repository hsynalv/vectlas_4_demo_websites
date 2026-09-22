import MapBlock from "../../../components/MapBlock.jsx";

export default function DentalRandevu() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-['Sora',sans-serif] text-4xl font-semibold">Randevu</h1>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#2a3140] p-6">
          <p className="text-sm text-[#a8b0bd]">Telefon</p>
          <a href="tel:+903620000000" className="mt-2 block text-3xl font-bold text-[#d4b06a] no-underline">
            0362 000 00 00
          </a>
          <p className="mt-6 text-sm leading-relaxed text-[#a8b0bd]">
            Hafta içi 09:00–19:00, Cumartesi 10:00–16:00. Acil ağrı için gün içi kontenjan açılır.
          </p>
          <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input
              placeholder="Ad Soyad"
              className="w-full rounded-lg border border-[#2a3140] bg-[#121822] px-4 py-3 text-sm outline-none focus:border-[#d4b06a]"
            />
            <input
              placeholder="Telefon"
              className="w-full rounded-lg border border-[#2a3140] bg-[#121822] px-4 py-3 text-sm outline-none focus:border-[#d4b06a]"
            />
            <button type="submit" className="w-full rounded-lg bg-[#d4b06a] py-3 font-semibold text-[#1a1408]">
              Geri arama iste (demo)
            </button>
          </form>
        </div>
        <MapBlock dark address="Güzelyalı Mah. 3021. Sk. No:1, Atakum / Samsun" />
      </div>
    </main>
  );
}
