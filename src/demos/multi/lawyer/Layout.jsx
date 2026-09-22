import { Outlet } from "react-router-dom";
import MultiNav from "../../../components/multi/MultiNav.jsx";

const BASE = "/demo/lawyer-modern";

const theme = {
  header: "border-[#334155] bg-[#0f172a]/95 backdrop-blur-xl text-[#f8fafc]",
  brand: "font-['Sora',sans-serif] font-bold tracking-wide",
  navMobile: "border-[#334155] bg-[#0f172a]",
  link: "text-[#94a3b8] hover:text-[#f8fafc]",
  linkActive: "text-[#fbbf24] font-semibold",
  cta: "rounded-lg border border-[#fbbf24] px-4 py-2 text-[#fde68a]",
};

export default function LawyerMultiLayout() {
  return (
    <div className="min-h-screen bg-[#0f172a] font-['Manrope',sans-serif] text-[#f8fafc]">
      <MultiNav
        brand={
          <>
            ATLAS <span className="text-[#fbbf24]">LEGAL</span>
          </>
        }
        basePath={BASE}
        theme={theme}
        links={[
          { to: BASE, label: "Ana Sayfa", end: true },
          { to: `${BASE}/alanlar`, label: "Alanlar" },
          { to: `${BASE}/ekip`, label: "Ekip" },
          { to: `${BASE}/iletisim`, label: "İletişim" },
        ]}
        cta={{ to: `${BASE}/iletisim`, label: "Randevu" }}
      />
      <Outlet />
      <footer className="border-t border-[#334155] px-5 py-8 text-center text-sm text-[#64748b]">
        © 2026 Atlas Legal · Atakum · Çok sayfalı demo
      </footer>
    </div>
  );
}
