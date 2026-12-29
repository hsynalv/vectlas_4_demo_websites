import { demoNotice } from "./DemoNotice.jsx";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

export function Arrow({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h15m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Brand({ kind }) {
  if (kind === "form")
    return <span className="brand brand-form">form dental</span>;
  if (kind === "monogram")
    return <span className="brand brand-monogram">MONOGRAM</span>;
  if (kind === "mola")
    return <span className="brand brand-mola">mola dental</span>;
  if (kind === "deniz")
    return <span className="brand brand-deniz">Deniz Soyer</span>;
  if (kind === "liva")
    return (
      <span className="brand brand-liva">
        liva<span className="liva-spark">✳</span>
        <small>DENTAL</small>
      </span>
    );
  if (kind === "nova")
    return (
      <span className="brand brand-nova">
        nova<span>dent</span>
        <small>AĞIZ VE DİŞ SAĞLIĞI</small>
      </span>
    );
  if (kind === "arven")
    return (
      <span className="brand brand-arven">
        ARVEN<small>HUKUK & DANIŞMANLIK</small>
      </span>
    );
  if (kind === "kadran")
    return <span className="brand brand-kadran">KADRAN</span>;
  if (kind === "pati")
    return <span className="brand brand-pati">pati köşesi</span>;
  return (
    <span className="brand brand-atlas">
      <span className="atlas-mark" aria-hidden="true">
        Λ
      </span>{" "}
      ATLAS<span className="atlas-legal">LEGAL</span>
    </span>
  );
}

export function Header({
  kind,
  base,
  links,
  action = "Randevu oluştur",
  contact,
}) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to={base} aria-label="Ana sayfa" onClick={close}>
          <Brand kind={kind} />
        </Link>
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls={`${kind}-menu`}
          onClick={() => setOpen(!open)}
        >
          {open ? "Kapat −" : "Menü +"}
        </button>
        <nav
          id={`${kind}-menu`}
          aria-label="Ana menü"
          className={`site-menu ${open ? "is-open" : ""}`}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              close();
              menuButton.current?.focus();
            }
          }}
        >
          {links.map(([label, href]) =>
            href.startsWith("#") ? (
              <a key={href} href={href} onClick={close}>
                {label}
              </a>
            ) : (
              <NavLink key={href} to={href} end onClick={close}>
                {label}
              </NavLink>
            ),
          )}
          {contact.startsWith("#") ? (
            <a className="nav-action" href={contact} onClick={close}>
              {action}
              <Arrow />
            </a>
          ) : (
            <Link className="nav-action" to={contact} onClick={close}>
              {action}
              <Arrow />
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export function DemoDock() {
  return (
    <Link
      className="demo-dock"
      to="/"
      aria-label="Vectlas örnek site koleksiyonuna dön"
    >
      <span>v.</span> Diğer tasarımlar <Arrow />
    </Link>
  );
}

const footerNames = {
  liva: "Liva Dental",
  nova: "NovaDent",
  arven: "Arven Hukuk",
  atlas: "Atlas Legal",
  kadran: "Kadran Berber",
  pati: "Pati Köşesi",
};
const footerLines = {
  liva: "Size zaman ayıran diş hekimliği.",
  nova: "Size zaman ayıran diş hekimliği.",
  arven: "Dikkatle dinler. Özenle takip eder.",
  atlas: "Dikkatle dinler. Özenle takip eder.",
  kadran: "Vaktinde koltuk. Yerinde kesim.",
  pati: "Evdeki dostunuz için.",
};

export function Footer({ kind, base, links = [] }) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link to={base} aria-label="Ana sayfa">
          <Brand kind={kind} />
        </Link>
        <p>
          Atakum, Samsun
          <br />
          <span>
            {footerLines[kind]}
          </span>
        </p>
        <div className="footer-links">
          {links.map(([label, to]) => (
            <Link key={to} to={to}>
              {label}
              <Arrow diagonal />
            </Link>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} ·{" "}
          {footerNames[kind]}
        </span>
        <span>{demoNotice}</span>
        <Link to="/">Vectlas Studio ↗</Link>
      </div>
    </footer>
  );
}

export function Photo({ src, alt, className = "", eager = false }) {
  return (
    <img
      className={`photo ${className}`}
      src={`/images/${src}.jpg`}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      width="1600"
      height="1100"
    />
  );
}

export function Faq({ items }) {
  return (
    <div className="faq-list">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>
            {question}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

const localForms = {
  berber: {
    team: "berbere",
    label: "Hangi hizmet?",
    options: ["Saç kesimi", "Sakal tasarımı", "Saç ve sakal", "Çocuk tıraşı"],
    button: "Sıra talebini önizle",
  },
  petshop: {
    team: "mağaza ekibine",
    label: "Kimin için?",
    options: ["Kedi", "Köpek", "Kuş", "Balık"],
    button: "Ürün talebini önizle",
  },
};

export function RequestForm({ legal = false, sector }) {
  const local = localForms[sector];
  const { search } = useLocation();
  const requestedSubject = new URLSearchParams(search).get("konu") || "";
  const [complete, setComplete] = useState(false);
  const result = useRef(null);
  useEffect(() => {
    if (complete) result.current?.focus();
  }, [complete]);
  if (complete)
    return (
      <div className="form-result" ref={result} tabIndex={-1} role="status">
        <span className="result-mark">✓</span>
        <h3>Örnek talep hazır.</h3>
        <p>
          Bu bir tanıtım sitesi olduğu için bilgileriniz gönderilmedi veya
          kaydedilmedi. Gerçek sitede talebiniz{" "}
          {local?.team || (legal ? "büro ekibine" : "klinik ekibine")}{" "}
          iletilir.
        </p>
        <button
          type="button"
          className="button"
          onClick={() => setComplete(false)}
        >
          Forma geri dön <Arrow />
        </button>
      </div>
    );
  return (
    <form
      className="request-form"
      onSubmit={(e) => {
        e.preventDefault();
        setComplete(true);
      }}
    >
      <div className="form-row">
        <label>
          Adınız ve soyadınız
          <input
            name="name"
            autoComplete="name"
            placeholder="Ad Soyad"
            required
            maxLength={100}
          />
        </label>
        <label>
          Telefonunuz
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="05xx xxx xx xx"
            pattern="[+0-9 ()-]{10,20}"
            title="Geçerli bir telefon numarası yazın."
            required
          />
        </label>
      </div>
      <label>
        {local?.label ||
          (legal ? "Görüşme konusu" : "Size nasıl yardımcı olabiliriz?")}
        <select
          key={requestedSubject}
          name="subject"
          defaultValue={requestedSubject}
          required
        >
          <option value="" disabled>
            Bir konu seçin
          </option>
          {(local
            ? local.options
            : legal
            ? [
                "Şirketler ve sözleşmeler",
                "İş ilişkileri",
                "Gayrimenkul",
                "Aile hukuku",
                "Diğer",
              ]
            : [
                "İlk muayene",
                "Gülüş estetiği",
                "İmplant değerlendirmesi",
                "Şeffaf plak",
                "Rutin kontrol",
              ]
          ).map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label>
        Tercih ettiğiniz zaman
        <select name="time" defaultValue="Öğleden önce">
          <option>Öğleden önce</option>
          <option>Öğleden sonra</option>
          <option>Fark etmez</option>
        </select>
      </label>
      <p className="form-note">
        Örnek formdur; bilgileriniz gönderilmez veya saklanmaz.
      </p>
      <button type="submit" className="button">
        {local?.button ||
          (legal ? "Görüşme talebini önizle" : "Randevu talebini önizle")}
        <Arrow />
      </button>
    </form>
  );
}

export function RouteReset() {
  const { pathname, hash, search } = useLocation();
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
    } else window.scrollTo({ top: 0, behavior: "instant" });
    const titles = {
      "dental-signature": "Form Dental · Daha çok siz",
      "lawyer-signature": "Monogram Legal · Daha yakından",
      "dental-boutique": "Mola Dental · Gül biraz.",
      "lawyer-personal": "Av. Deniz Soyer · Önce sizi dinleyelim",
      "dental-light": "Liva Dental · Kendiniz gibi gülümseyin",
      "dental-dark": "NovaDent · Size özgü diş hekimliği",
      "lawyer-classic": "Arven Hukuk · Hukukun insan tarafı",
      "lawyer-modern": "Atlas Legal · Net bir hukuki bakış",
      "barber-kadran": "Kadran Berber · Vaktinde koltuk",
      "pet-pati": "Pati Köşesi · Evdeki dost için",
    };
    document.title =
      titles[pathname.split("/")[2]] ||
      "Vectlas Studio · Seçili web tasarımları";
  }, [pathname, hash, search]);
  return null;
}

export function MissingPage({ base }) {
  return (
    <main className="section missing-page">
      <p className="eyebrow">404 · SAYFA BULUNAMADI</p>
      <h1>Burada bir sayfa yok.</h1>
      <Link className="button" to={base}>
        Ana sayfaya dön <Arrow />
      </Link>
    </main>
  );
}
