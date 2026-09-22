import { imgs } from "../../../lib/images.js";

export default function DentalKlinik() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-['Sora',sans-serif] text-4xl font-semibold">Klinik</h1>
      <p className="mt-3 text-[#a8b0bd]">3021. Sokak üzerinde, zemin kat +1. Engelli rampası mevcut.</p>
      <div className="mt-10 grid gap-3 md:grid-cols-4 md:grid-rows-2">
        <img src={imgs.clinicReception} alt="Resepsiyon" className="h-56 rounded-xl object-cover md:col-span-2 md:row-span-2 md:h-full" />
        <img src={imgs.dentistWorking} alt="Ünite" className="h-44 rounded-xl object-cover" />
        <img src={imgs.tools} alt="Laboratuvar" className="h-44 rounded-xl object-cover" />
        <img src={imgs.smile} alt="Sonuç" className="h-44 rounded-xl object-cover md:col-span-2" />
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          ["Dijital tomografi", "Klinik içi 3D görüntüleme"],
          ["Sedasyon", "Kaygılı hastalar için anestezi hekimi eşliğinde"],
          ["Taksit", "Banka kredi kartına taksit imkânı"],
        ].map(([a, b]) => (
          <div key={a} className="rounded-xl border border-[#2a3140] p-5">
            <p className="font-semibold text-[#d4b06a]">{a}</p>
            <p className="mt-2 text-sm text-[#a8b0bd]">{b}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
