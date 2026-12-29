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
  {
    id: "barber-kadran",
    kind: "kadran",
    name: "Kadran Berber",
    sector: "barber",
    category: "MAHALLE BERBERİ",
    format: "Tek sayfa",
    line: <>Vaktinde koltuk.</>,
    image: "kadran-berber",
    description:
      "Koyu yeşil ve pirinç. Sıra almayı öne çıkaran, net bir hizmet listesiyle mahalle berberi.",
  },
  {
    id: "pet-pati",
    kind: "pati",
    name: "Pati Köşesi",
    sector: "pet",
    category: "PETSHOP",
    format: "Tek sayfa",
    line: <>Doğru olanı bulalım.</>,
    image: "pati-kedi",
    description:
      "Güneş sarısı ve turkuaz. Dostunuzu seçerek ilerleyen, neşeli bir petshop.",
  },
];
const characters = {
  liva: "Ferah",
  nova: "Rafine",
  mola: "Samimi",
  form: "Minimal",
  arven: "İnsan odaklı",
  atlas: "Kurumsal",
  deniz: "Kişisel",
  monogram: "Prestijli",
  kadran: "Net",
  pati: "Neşeli",
};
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
              İşletmenizin dijitalde nasıl görünebileceğini keşfedin.
              <br />
              Dört sektör, on farklı kimlik. Size yakın olanı bulun.
            </p>
            <span>
              VECTLAS SEÇKİSİ
              <br />
              <strong>2026 — 01</strong>
            </span>
          </div>
        </section>
        <div className="studio-sector-entry" aria-label="Sektörünüzü seçin">
          <a href="#koleksiyon" onClick={() => setFilter("dental")}>
            <span>Diş klinikleri</span>
            <small>4 farklı konsept</small>
            <Arrow diagonal />
          </a>
          <a href="#koleksiyon" onClick={() => setFilter("lawyer")}>
            <span>Hukuk büroları</span>
            <small>4 farklı konsept</small>
            <Arrow diagonal />
          </a>
          <a href="#koleksiyon" onClick={() => setFilter("barber")}>
            <span>Berberler</span>
            <small>1 konsept</small>
            <Arrow diagonal />
          </a>
          <a href="#koleksiyon" onClick={() => setFilter("pet")}>
            <span>Petshoplar</span>
            <small>1 konsept</small>
            <Arrow diagonal />
          </a>
        </div>
        <section className="studio-collection" id="koleksiyon">
          <div className="collection-bar">
            <h2>
              Tasarımları keşfedin <sup>{projects.length}</sup>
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
                ["barber", "Berberler"],
                ["pet", "Petshoplar"],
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
                          {{
                            dental: "Önce tanışalım",
                            lawyer: "Birlikte değerlendirelim",
                            barber: "Sıra alın",
                            pet: "Ürün sorun",
                          }[p.sector]}{" "}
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
                      <span className="project-character">
                        {characters[p.kind]}
                      </span>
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
              Bir sonraki tasarım,
              <br />
              <span>sizin markanızı anlatsın.</span>
            </h2>
            <p>
              Burada gördükleriniz bir başlangıç. Görsel dili, metinleri ve
              ziyaretçinin izleyeceği yolu işletmenizin karakterine göre
              birlikte şekillendirelim.
            </p>
            <div className="studio-project-contact">
              <a
                href="https://wa.me/905070961896?text=Merhaba%2C%20Vectlas%20%C3%B6rneklerini%20inceledim.%20Web%20sitem%20i%C3%A7in%20g%C3%B6r%C3%BC%C5%9Fmek%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="studio-project-button"
              >
                Projenizi konuşalım <Arrow diagonal />
              </a>
              <a href="mailto:info@vectlas.com">info@vectlas.com</a>
            </div>
            <span className="studio-contact-number">
              WhatsApp · 0507 096 18 96
            </span>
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
