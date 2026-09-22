import { useState } from "react";
import { Link } from "react-router-dom";
import { Arrow, Brand, Photo } from "../components/showcase/Shared.jsx";
const projects = [
  {
    id: "dental-signature",
    kind: "form",
    name: "Form Dental",
    sector: "dental",
    category: "PREMIUM DİŞ KLİNİĞİ",
    format: "Premium konsept",
    line: (
      <>
        Daha çok siz.
        <br />
        Daha az belirsizlik.
      </>
    ),
    image: "form-clinic",
    description:
      "Beyaz, gümüş ve gece mavisi. Mimari bir klinik kimliği, panoramik görseller ve yatay tedavi keşfi.",
  },
  {
    id: "lawyer-signature",
    kind: "monogram",
    name: "Monogram Legal",
    sector: "lawyer",
    category: "PREMIUM HUKUK BÜROSU",
    format: "Premium konsept",
    line: (
      <>
        Bazı kararlar,
        <br />
        <em>daha yakından.</em>
      </>
    ),
    image: "monogram-room",
    description:
      "Koyu kahve ve bakır. Özel danışmanlığa odaklanan, tipografisi güçlü ve sakin bir hukuk kimliği.",
  },
  {
    id: "dental-boutique",
    kind: "mola",
    name: "Mola Dental",
    sector: "dental",
    category: "BUTİK DİŞ KLİNİĞİ",
    format: "Butik konsept",
    line: <>Gül biraz.</>,
    image: "mola-smile",
    description:
      "Sıcak turuncu, özgür bir kompozisyon ve içten bir karşılama. Diş hekimliğine hayatın içinden bir bakış.",
  },
  {
    id: "lawyer-personal",
    kind: "deniz",
    name: "Av. Deniz Soyer",
    sector: "lawyer",
    category: "KİŞİSEL AVUKAT SİTESİ",
    format: "Kişisel konsept",
    line: <>Deniz Soyer</>,
    image: "deniz-portrait",
    description:
      "Portre odaklı, kişisel ve sakin. Bordo tonlarıyla, doğrudan avukatın sesinden bir tanışma.",
  },
  {
    id: "dental-light",
    kind: "liva",
    name: "Liva Dental",
    sector: "dental",
    category: "DİŞ KLİNİĞİ",
    format: "Tek sayfa",
    line: (
      <>
        Kendiniz gibi
        <br />
        <em>gülümseyin.</em>
      </>
    ),
    image: "portrait",
    description:
      "Samimi, ferah ve hayatın içinden. İlk ziyaretten önce güven kuran bir klinik deneyimi.",
  },
  {
    id: "lawyer-classic",
    kind: "arven",
    name: "Arven Hukuk",
    sector: "lawyer",
    category: "HUKUK BÜROSU",
    format: "Tek sayfa",
    line: (
      <>
        Her meselenin
        <br />
        <em>insani bir tarafı vardır.</em>
      </>
    ),
    image: "columns",
    description:
      "Ölçülü bir duruş, güçlü bir karakter. Hukukun insan tarafına odaklanan bir büro kimliği.",
  },
  {
    id: "dental-dark",
    kind: "nova",
    name: "NovaDent",
    sector: "dental",
    category: "DİŞ KLİNİĞİ",
    format: "Çok sayfa",
    line: (
      <>
        Gülüşünüz,
        <br />
        <em>kendi imzanız.</em>
      </>
    ),
    image: "nova-premium-hero",
    description:
      "Kişiye özel yaklaşımı öne çıkaran, rafine bir diş kliniği. Her sayfada aynı özen.",
  },
  {
    id: "lawyer-modern",
    kind: "atlas",
    name: "Atlas Legal",
    sector: "lawyer",
    category: "HUKUK BÜROSU",
    format: "Çok sayfa",
    line: (
      <>
        Geniş bir perspektif.
        <br />
        Net bir hukuki bakış.
      </>
    ),
    image: "atlas-premium-hero",
    description:
      "Çağdaş, net ve kendinden emin. İş dünyasının dilini konuşan kurumsal bir hukuk sitesi.",
  },
];
function StudioLogo() {
  return (
    <svg
      className="studio-logo-image"
      viewBox="1250 2170 6500 1670"
      role="img"
      aria-label="Vectlas"
    >
      <image href="/images/vectlas-logo.png" width="9000" height="6000" />
    </svg>
  );
}
export default function PanelPage() {
  const [filter, setFilter] = useState("all");
  return (
    <div className="studio">
      <header className="studio-header">
        <Link to="/" className="studio-logo">
          <StudioLogo />
        </Link>
        <span>DİJİTAL TASARIM STÜDYOSU</span>
        <a href="#koleksiyon">
          Seçili işler <Arrow diagonal />
        </a>
      </header>
      <main>
        <section className="studio-intro">
          <div className="studio-eyebrow">
            <span className="status-dot" /> SEKTÖREL WEB DENEYİMLERİ
          </div>
          <h1>
            İlk izlenim,
            <br />
            <span>iyi tasarlanır.</span>
          </h1>
          <div className="studio-intro-bottom">
            <p>
              İşletmenizin karakterini taşıyan web siteleri.
              <br />
              İki sektör, sekiz farklı bakış. İçeri girin, farkı hissedin.
            </p>
            <span>
              VECTLAS SEÇKİSİ
              <br />
              <strong>2026 — 01</strong>
            </span>
          </div>
        </section>
        <section className="studio-collection" id="koleksiyon">
          <div className="collection-bar">
            <h2>
              Tasarımları keşfedin <sup>08</sup>
            </h2>
            <div
              className="studio-filters"
              role="group"
              aria-label="Sektöre göre filtrele"
            >
              {[
                ["all", "Tümü"],
                ["dental", "Diş klinikleri"],
                ["lawyer", "Hukuk büroları"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="project-grid">
            {projects
              .filter((p) => filter === "all" || p.sector === filter)
              .map((p) => (
                <article className="project" key={p.id}>
                  <Link
                    to={`/demo/${p.id}`}
                    className={`project-preview preview-${p.kind}`}
                    aria-label={`${p.name} örnek sitesini incele`}
                  >
                    <div className="preview-chrome">
                      <Brand kind={p.kind} />
                      <span>
                        {p.category} <span aria-hidden="true">↗</span>
                      </span>
                    </div>
                    <div className="preview-body">
                      <div>
                        <h3>{p.line}</h3>
                        <span className="preview-cta">
                          {p.sector === "dental"
                            ? "Önce tanışalım"
                            : "Birlikte değerlendirelim"}{" "}
                          <Arrow />
                        </span>
                      </div>
                      <Photo
                        src={p.image}
                        alt={`${p.name} tasarımından fotoğraf`}
                        eager
                      />
                    </div>
                    <span className="preview-open">
                      Siteyi inceleyin <Arrow diagonal />
                    </span>
                  </Link>
                  <div className="project-meta">
                    <div>
                      <h3>
                        <Link to={`/demo/${p.id}`}>{p.name}</Link>
                      </h3>
                      <p>{p.description}</p>
                    </div>
                    <span>{p.format}</span>
                  </div>
                </article>
              ))}
          </div>
          <div className="studio-endnote">
            <span className="studio-end-mark" aria-hidden="true">
              v.
            </span>
            <h2>
              Birbirine benzeyen siteler değil,
              <br />
              <span>kendine benzeyen markalar.</span>
            </h2>
            <p>
              Bu seçkideki markalar, farklı tasarım yaklaşımlarını göstermek
              için oluşturuldu. Her tasarım; işletmenin adı, görselleri ve
              içeriğiyle yeniden şekillenir.
            </p>
            <a href="#koleksiyon" className="text-link">
              Size yakın olanı keşfedin <Arrow />
            </a>
          </div>
        </section>
      </main>
      <footer className="studio-footer">
        <Link to="/" className="studio-logo">
          <StudioLogo />
        </Link>
        <span>Tasarımda karakter. Her ayrıntıda özen.</span>
        <span>© 2026 Vectlas</span>
      </footer>
    </div>
  );
}
