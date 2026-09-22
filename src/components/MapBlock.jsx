import { imgs } from "../lib/images.js";

export default function MapBlock({ address, dark = false }) {
  return (
    <div className={`overflow-hidden rounded-2xl ${dark ? "ring-1 ring-white/10" : "shadow-lg"}`}>
      <img src={imgs.map} alt="Konum haritası" className="h-52 w-full object-cover" loading="lazy" />
      <div className={`p-5 ${dark ? "bg-[#131a21]" : "bg-white"}`}>
        <p className={`text-sm font-medium ${dark ? "text-white" : "text-[#13313a]"}`}>Adres</p>
        <p className={`mt-1 text-sm leading-relaxed ${dark ? "text-[#9ca8b2]" : "text-[#64748b]"}`}>
          {address}
        </p>
      </div>
    </div>
  );
}
