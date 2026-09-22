import { imgs } from "../../lib/images.js";
import LawScaleVisual from "./LawScaleVisual.jsx";

/** Çok sayfalı hukuk demosu — hero sağ paneli (3D yok). */
export default function LawHeroPanel() {
  return (
    <div className="relative flex h-full min-h-[280px] items-center justify-center overflow-hidden bg-[#0c1220]">
      <img
        src={imgs.courthouse}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-[0.12] mix-blend-luminosity"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_35%,rgba(251,191,36,0.14),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0f172a]/90 via-[#0f172a]/40 to-transparent" />
      <LawScaleVisual className="relative z-10 h-[min(420px,78%)] w-auto drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]" />
    </div>
  );
}
