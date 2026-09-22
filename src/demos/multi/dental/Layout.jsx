import { Outlet } from "react-router-dom";
import MultiNav from "../../../components/multi/MultiNav.jsx";

const BASE = "/demo/dental-dark";

const theme = {
  header: "border-[#2a3140] bg-[#0e1117]/95 backdrop-blur-xl text-[#f3efe7]",
  brand: "font-['Sora',sans-serif] tracking-wide text-[#f3efe7]",
  navMobile: "border-[#2a3140] bg-[#0e1117]",
  link: "text-[#a8b0bd] hover:text-[#f3efe7]",
  linkActive: "text-[#d4b06a] font-semibold",
  cta: "rounded-lg bg-[#d4b06a] px-4 py-2 font-semibold text-[#1a1408]",
};

export default function DentalMultiLayout() {
  return (
    <div className="min-h-screen bg-[#0e1117] font-['Manrope',sans-serif] text-[#f3efe7]">
      <MultiNav
        brand={
          <>
            Nova<span className="text-[#d4b06a]">Dent</span>
          </>
        }
        basePath={BASE}
        theme={theme}
        links={[
          { to: BASE, label: "Ana Sayfa", end: true },
          { to: `${BASE}/tedaviler`, label: "Tedaviler" },
          { to: `${BASE}/klinik`, label: "Klinik" },
          { to: `${BASE}/randevu`, label: "Randevu" },
        ]}
        cta={{ to: `${BASE}/randevu`, label: "Ara" }}
      />
      <Outlet />
      <footer className="border-t border-[#2a3140] px-5 py-8 text-center text-sm text-[#7a8494]">
        © 2026 NovaDent · Atakum · Çok sayfalı demo
      </footer>
    </div>
  );
}
