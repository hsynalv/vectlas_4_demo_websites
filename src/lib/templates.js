export const TEMPLATES = {
  "dental-light": {
    id: "dental-light",
    name: "Liva Dental",
    sector: "dental",
    sectorLabel: "Diş Kliniği",
    mode: "single",
    modeLabel: "Tek sayfa landing",
    description: "Randevu odaklı tek sayfa · 3D hero · Atakum kliniği",
    hero: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
  },
  "dental-dark": {
    id: "dental-dark",
    name: "NovaDent",
    sector: "dental",
    sectorLabel: "Diş Kliniği",
    mode: "multi",
    modeLabel: "Çok sayfalı site",
    description: "Ana sayfa + tedaviler + klinik + randevu",
    hero: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80",
  },
  "lawyer-classic": {
    id: "lawyer-classic",
    name: "Arven Hukuk",
    sector: "lawyer",
    sectorLabel: "Avukat Bürosu",
    mode: "single",
    modeLabel: "Tek sayfa landing",
    description: "Büro tanıtımı · vekillik alanları · tek scroll",
    hero: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
  },
  "lawyer-modern": {
    id: "lawyer-modern",
    name: "Atlas Legal",
    sector: "lawyer",
    sectorLabel: "Avukat Bürosu",
    mode: "multi",
    modeLabel: "Çok sayfalı site",
    description: "Ana sayfa + alanlar + ekip + iletişim",
    hero: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
  },
};

export const TEMPLATE_LIST = Object.values(TEMPLATES);

export function getTemplate(id) {
  return TEMPLATES[id];
}
