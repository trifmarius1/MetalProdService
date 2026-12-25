import { useState } from "react";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { UI, type Locale } from "../data/content";

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  isLight: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ locale, onLocaleChange, isLight, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const t = UI[locale].nav;

  const links = [
    { href: "#studio-3d", label: t.studio },
    { href: "#despre", label: t.family },
    { href: "#servicii", label: t.services },
    { href: "#catalog", label: t.catalogue },
    { href: "#proces", label: t.process },
    { href: "#contact", label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#E0823D]/40 bg-[#E0823D]/12 text-[#E0823D] transition group-hover:scale-105">
            <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
              <path
                d="M16 3.5l2.1 2.9 3.5-.6.8 3.5 3.3 1.3-1 3.4 2.3 2.7-2.3 2.7 1 3.4-3.3 1.3-.8 3.5-3.5-.6L16 28.5l-2.1-2.9-3.5.6-.8-3.5-3.3-1.3 1-3.4L5 15.3l2.3-2.7-1-3.4 3.3-1.3.8-3.5 3.5.6L16 3.5z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="16" cy="16" r="4.5" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-primary sm:text-base">
              METAL PROD <span className="text-copper">SERVICE</span>
            </span>
            <span className="font-mono-tech mt-0.5 text-[10px] uppercase tracking-widest text-muted">
              CNC • STRUNG • SATU MARE
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-secondary transition hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* RO / EN switcher */}
          <div className="flex items-center rounded-full border border-hairline bg-surface p-0.5 text-xs font-medium">
            <button
              type="button"
              onClick={() => onLocaleChange("ro")}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                locale === "ro"
                  ? "bg-[#E0823D] text-slate-950 font-semibold"
                  : "text-secondary hover:text-primary"
              }`}
            >
              RO
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange("en")}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                locale === "en"
                  ? "bg-[#E0823D] text-slate-950 font-semibold"
                  : "text-secondary hover:text-primary"
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isLight ? "Dark mode" : "Light mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-secondary transition hover:border-strong hover:text-primary cursor-pointer"
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          {/* Primary CTA */}
          <a
            href="#oferta"
            className="hidden items-center gap-1.5 rounded-full bg-[#E0823D] px-4 py-2 text-xs font-semibold text-slate-950 shadow-sm transition hover:bg-[#F59E0B] sm:inline-flex"
          >
            <span>{t.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-primary lg:hidden cursor-pointer"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-hairline bg-surface px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-secondary transition hover:bg-elevated hover:text-primary"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#oferta"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#E0823D] px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              <span>{t.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
