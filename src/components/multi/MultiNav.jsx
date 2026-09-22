import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function MultiNav({ brand, basePath, links, cta, theme }) {
  const [open, setOpen] = useState(false);
  const t = theme;

  return (
    <header className={`sticky top-0 z-30 border-b ${t.header}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[72px]">
        <Link to={basePath} className={`font-semibold no-underline ${t.brand}`} onClick={() => setOpen(false)}>
          {brand}
        </Link>
        <button
          type="button"
          className={`text-2xl md:hidden ${t.brand}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menü"
        >
          {open ? "×" : "≡"}
        </button>
        <nav
          className={`${open ? "absolute left-0 right-0 top-full flex flex-col gap-3 border-b p-5" : "hidden"} md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:p-0 ${t.navMobile}`}
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm no-underline transition ${isActive ? t.linkActive : t.link}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          {cta && (
            <Link to={cta.to} className={`text-sm no-underline ${t.cta}`} onClick={() => setOpen(false)}>
              {cta.label}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
