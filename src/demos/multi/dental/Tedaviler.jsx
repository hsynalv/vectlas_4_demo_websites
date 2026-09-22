import { imgs } from "../../../lib/images.js";

const items = [
  { title: "All-on-4 implant", img: imgs.implant, desc: "Tam dişsiz çene için sabit protez. Geçici diş aynı hafta takılabilir." },
  { title: "Lamina veneer", img: imgs.whitening, desc: "Ön dişlerde minimal aşındırma ile estetik kaplama." },
  { title: "Ortodonti", img: imgs.childDental, desc: "Şeffaf plak ve tel tedavisi için ortodonti hekimi yönlendirmesi." },
  { title: "Kanal tedavisi", img: imgs.dentistWorking, desc: "Mikroskop eşliğinde tek seansta tamamlanabilir." },
];

export default function DentalTedaviler() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-['Sora',sans-serif] text-4xl font-semibold">Tedaviler</h1>
      <p className="mt-3 max-w-2xl text-[#a8b0bd]">
        Aşağıdaki başlıklar kliniğimizde en sık uygulanan işlemlerdir. Detaylı fiyat için muayene gerekir.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} className="overflow-hidden rounded-2xl ring-1 ring-[#2a3140]">
            <img src={item.img} alt={item.title} className="h-48 w-full object-cover" loading="lazy" />
            <div className="p-5">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#a8b0bd]">{item.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
