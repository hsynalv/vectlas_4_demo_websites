import { useState } from "react";

export default function SiteNav({
  brand,
  links,
  cta,
  headerClass = "",
  navClass = "",
  linkClass = "",
  ctaClass = "",
  menuClass = "text-[26px] md:hidden",
}) {
  const [open, setOpen] = useState(false);

  const onAnchor = (href) => (e) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className={`relative ${headerClass}`}>
      <div className="mx-auto flex h-[78px] max-w-[1180px] items-center justify-between px-6 md:h-[78px] lg:px-7">
        <a href="#" onClick={(e) => e.preventDefault()} className="text-inherit no-underline">
          {brand}
        </a>
        <button
          type="button"
          className={`border-0 bg-transparent ${menuClass}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menü"
        >
          ☰
        </button>
        <nav
          className={`${navClass} ${
            open
              ? "absolute left-0 right-0 top-[78px] flex flex-col items-start gap-4 border-b p-5 md:static md:flex-row md:items-center md:gap-7 md:border-0 md:p-0"
              : "hidden md:flex md:items-center md:gap-7"
          }`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={onAnchor(l.href)}
              className={`text-inherit no-underline ${linkClass}`}
            >
              {l.label}
            </a>
          ))}
          {cta && (
            <a href={cta.href} onClick={onAnchor(cta.href)} className={`no-underline ${ctaClass}`}>
              {cta.label}
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
