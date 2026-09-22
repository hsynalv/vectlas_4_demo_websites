import { Link } from "react-router-dom";
import { lazy, Suspense } from "react";
import { imgs } from "../../../lib/images.js";

const HeroCanvas = lazy(() => import("../../../components/three/HeroCanvas.jsx"));
const DentalSmileArc = lazy(() => import("../../../components/three/DentalSmileArc.jsx"));

export default function DentalHome() {
  return (
    <main>
      <section className="relative min-h-[560px] lg:min-h-[680px]">
        <div className="absolute inset-0 grid lg:grid-cols-2">
          <img
            src={imgs.dentalChair}
            alt="NovaDent klinik içi"
            className="h-full w-full object-cover"
          />
          <div className="relative hidden min-h-[280px] bg-[#121822] lg:block">
            <Suspense fallback={<img src={imgs.tools} alt="" className="h-full w-full object-cover" />}>
              <HeroCanvas fallbackSrc={imgs.tools}>
                <DentalSmileArc />
              </HeroCanvas>
            </Suspense>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e1117]/95 via-[#0e1117]/75 to-transparent lg:via-[#0e1117]/50" />
        <div className="relative z-10 mx-auto flex min-h-[560px] max-w-6xl flex-col justify-end px-5 pb-14 pt-24 lg:min-h-[680px] lg:max-w-xl lg:justify-center lg:pb-0 lg:pt-0">
          <p className="text-xs uppercase tracking-[0.2em] text-[#d4b06a]">Güzelyalı · Atakum</p>
          <h1 className="mt-4 font-['Sora',sans-serif] text-4xl font-semibold leading-tight text-[#f3efe7] md:text-5xl">
            Estetik diş hekimliği kliniği
          </h1>
          <p className="mt-5 leading-relaxed text-[#c5cdd8]">
            Gülüş tasarımı, zirkonyum ve implant. Dijital ölçü ve tomografi kliniğimizde.
          </p>
          <Link
            to="/demo/dental-dark/randevu"
            className="mt-8 inline-block w-fit rounded-lg bg-[#d4b06a] px-5 py-3 font-semibold text-[#1a1408] no-underline"
          >
            Randevu al
          </Link>
        </div>
      </section>

      <section className="border-y border-[#2a3140] bg-[#121822] py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3">
          {[
            [imgs.whitening, "Gülüş tasarımı", "/demo/dental-dark/tedaviler"],
            [imgs.tools, "Zirkonyum", "/demo/dental-dark/tedaviler"],
            [imgs.smile, "Klinik turu", "/demo/dental-dark/klinik"],
          ].map(([img, t, to]) => (
            <Link key={t} to={to} className="group overflow-hidden rounded-xl no-underline ring-1 ring-[#2a3140]">
              <img src={img} alt={t} className="h-40 w-full object-cover transition group-hover:scale-[1.03]" />
              <p className="p-4 font-medium text-[#f3efe7]">{t} →</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
