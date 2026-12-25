import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Cog,
  Cpu,
  Flame,
  Gauge,
  HeartHandshake,
  Layers,
  Ruler,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "./components/Navbar";
import { BrandLogo } from "./components/BrandLogo";
import { CncViewport3D } from "./components/CncViewport3D";
import { RfqSection } from "./components/RfqSection";
import { assetUrl, MACHINES, PRODUCTS, UI, type Locale, type ProductItem } from "./data/content";

type FilterKey = "all" | ProductItem["category"];

export function App() {
  const [locale, setLocale] = useState<Locale>("ro");
  const [isLight, setIsLight] = useState(false);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [prefillNote, setPrefillNote] = useState("");

  const t = UI[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle("light", isLight);
    document.documentElement.classList.toggle("dark", !isLight);
  }, [isLight]);

  const filteredProducts =
    filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  const handleQuoteProduct = (item: ProductItem) => {
    const note =
      locale === "ro"
        ? `Solicit ofertă pentru o piesă similară: ${item.name.ro} (${item.material.ro}, ${item.spec.ro}).`
        : `Requesting quote for a similar part: ${item.name.en} (${item.material.en}, ${item.spec.en}).`;
    setPrefillNote(note);
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
  };

  const serviceIcons = [Gauge, Cpu, Cog, Flame];

  return (
    <div id="top" className="min-h-screen bg-canvas text-primary">
      <Navbar
        locale={locale}
        onLocaleChange={setLocale}
        isLight={isLight}
        onToggleTheme={() => setIsLight((v) => !v)}
      />

      {/* HERO + INTERACTIVE 3D GEAR STUDIO */}
      <section className="relative overflow-hidden drafting-grid hero-radial-glow">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E0823D]/35 bg-[#E0823D]/10 px-3.5 py-1 text-xs font-medium text-copper">
                  <HeartHandshake className="h-3.5 w-3.5" />
                  <span>{t.hero.badge}</span>
                </span>
                <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 py-1 text-[11px] font-medium text-cyan-tech">
                  <Award className="h-3.5 w-3.5" />
                  <span>{t.hero.iso}</span>
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-primary sm:text-5xl lg:text-[3.4rem]">
                {t.hero.titleLine1}{" "}
                <span className="bg-gradient-to-r from-[#E0823D] via-[#F59E0B] to-[#38BDF8] bg-clip-text text-transparent">
                  {t.hero.titleAccent}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#oferta"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E0823D] px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-[#E0823D]/25 transition hover:bg-[#F59E0B]"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#servicii"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-6 py-3.5 text-sm font-medium text-primary transition hover:border-strong hover:bg-elevated"
                >
                  <span>{t.hero.ctaSecondary}</span>
                </a>
              </div>

              <p className="mt-4 flex items-center gap-2 text-xs text-muted">
                <CheckCircle2 className="h-3.5 w-3.5 text-cyan-tech" />
                <span>{t.hero.ctaNote}</span>
              </p>

              {/* Precision Metrics Strip */}
              <div className="mt-9 grid grid-cols-2 gap-3 border-t border-hairline pt-7 sm:grid-cols-4">
                {t.hero.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-hairline bg-surface/80 px-3.5 py-3"
                  >
                    <div className="font-mono-tech whitespace-nowrap text-base font-bold text-primary sm:text-lg">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-secondary">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive 3D Showpiece */}
            <div className="lg:col-span-6">
              <CncViewport3D locale={locale} isLight={isLight} />
            </div>
          </div>
        </div>
      </section>

      {/* FAMILY STORY & QUALITY STANDARD */}
      <section id="despre" className="border-t border-hairline py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-copper">
                {t.family.kicker}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-primary sm:text-4xl">
                {t.family.title}
              </h2>

              <blockquote className="mt-6 rounded-2xl border-l-2 border-[#E0823D] bg-surface px-5 py-4 text-sm italic leading-relaxed text-primary sm:text-base">
                {t.family.quote}
              </blockquote>

              <p className="mt-5 text-sm leading-relaxed text-secondary sm:text-base">
                {t.family.p1}
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-secondary sm:text-base">
                {t.family.p2}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {t.family.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-hairline bg-surface p-4"
                  >
                    <h3 className="font-display text-sm font-semibold text-primary">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-secondary">{pillar.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Authentic Workshop Photos */}
            <div className="grid gap-4 lg:col-span-6">
              <figure className="overflow-hidden rounded-3xl border border-hairline bg-surface">
                <img
                  src={assetUrl("images/Factory_Interior.JPG")}
                  alt={t.family.interiorCaption}
                  className="h-64 w-full object-cover sm:h-72"
                  loading="eager"
                />
                <figcaption className="border-t border-hairline px-5 py-3 text-xs text-secondary">
                  {t.family.interiorCaption}
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-3xl border border-hairline bg-surface">
                <img
                  src={assetUrl("images/FactoryPhoto.JPG")}
                  alt={t.family.exteriorCaption}
                  className="h-52 w-full object-cover sm:h-60"
                  loading="eager"
                />
                <figcaption className="border-t border-hairline px-5 py-3 text-xs text-secondary">
                  {t.family.exteriorCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES & CAPABILITIES BENTO + MATERIALS */}
      <section id="servicii" className="border-t border-hairline bg-surface/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-cyan-tech">
              {t.services.kicker}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary sm:text-4xl">
              {t.services.title}
            </h2>
            <p className="mt-3 text-base text-secondary">{t.services.lead}</p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {t.services.cards.map((card, idx) => {
              const Icon = serviceIcons[idx] ?? Cog;
              return (
                <article
                  key={card.tag}
                  className="group flex flex-col justify-between rounded-3xl border border-hairline bg-surface p-6 transition hover:border-[#E0823D]/50 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold tracking-wider text-copper">
                        {card.tag}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-elevated text-cyan-tech transition group-hover:border-[#E0823D]/40 group-hover:text-copper">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-primary">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-secondary">{card.body}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-4">
                    {card.specs.map((spec) => (
                      <span
                        key={spec}
                        className="font-mono-tech rounded-full border border-hairline bg-elevated px-3 py-1 text-[11px] text-primary"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Materials Strip */}
          <div className="mt-10 rounded-3xl border border-hairline bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-copper">
                  <Layers className="h-4 w-4" />
                  <h3 className="font-display text-lg font-bold text-primary">
                    {t.services.materialsTitle}
                  </h3>
                </div>
                <p className="mt-1 text-sm text-secondary">{t.services.materialsLead}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {t.services.materials.map((mat) => (
                <div
                  key={mat.group}
                  className="rounded-2xl border border-hairline bg-elevated/60 p-4"
                >
                  <div className="text-xs font-semibold text-primary">{mat.group}</div>
                  <div className="font-mono-tech mt-1.5 text-[11px] leading-relaxed text-secondary">
                    {mat.items}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REAL PARTS CATALOGUE & MACHINE PARK */}
      <section id="catalog" className="border-t border-hairline py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-copper">
                {t.catalogue.kicker}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-primary sm:text-4xl">
                {t.catalogue.title}
              </h2>
              <p className="mt-2.5 text-base text-secondary">{t.catalogue.lead}</p>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-hairline bg-surface p-1.5">
              {(["all", "shafts", "gears", "milling", "plastics"] as FilterKey[]).map((key) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      active
                        ? "bg-[#E0823D] text-slate-950 font-semibold"
                        : "text-secondary hover:text-primary"
                    }`}
                  >
                    {t.catalogue.filters[key]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-hairline bg-surface transition hover:border-[#E0823D]/45"
              >
                <div className="relative h-52 overflow-hidden bg-elevated">
                  <img
                    src={assetUrl(item.image)}
                    alt={item.name[locale]}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="eager"
                  />
                  <span className="font-mono-tech absolute bottom-3 left-3 rounded-full border border-white/15 bg-slate-950/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                    {item.spec[locale]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-base font-bold text-primary">
                      {item.name[locale]}
                    </h3>
                    <p className="font-mono-tech mt-2 text-xs text-cyan-tech">
                      {item.material[locale]}
                    </p>
                    <p className="mt-1.5 text-xs text-secondary">{item.application[locale]}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuoteProduct(item)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-copper transition hover:underline cursor-pointer"
                  >
                    <span>{t.catalogue.quoteSimilar}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Machine Park & Metrology */}
          <div className="mt-16">
            <div className="flex items-center gap-2 text-cyan-tech">
              <Ruler className="h-4 w-4" />
              <h3 className="font-display text-2xl font-bold text-primary">
                {t.catalogue.machinesTitle}
              </h3>
            </div>
            <p className="mt-1.5 text-sm text-secondary">{t.catalogue.machinesLead}</p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {MACHINES.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl border border-hairline bg-surface p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-primary">
                      {m.category[locale]}
                    </h4>
                    <span className="font-mono-tech rounded-full border border-hairline bg-elevated px-2.5 py-0.5 text-[10px] font-semibold text-copper">
                      {m.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-secondary">{m.model[locale]}</p>
                  <p className="font-mono-tech mt-3 rounded-xl border border-hairline bg-elevated/60 px-3 py-2 text-[11px] text-cyan-tech">
                    {m.params[locale]}
                  </p>
                  <p className="mt-2.5 text-xs text-secondary">{m.capability[locale]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-STEP PROCESS */}
      <section id="proces" className="border-t border-hairline bg-surface/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-cyan-tech">
              {t.process.kicker}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary sm:text-4xl">
              {t.process.title}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((step) => (
              <div
                key={step.num}
                className="relative rounded-3xl border border-hairline bg-surface p-6"
              >
                <span className="font-mono-tech text-3xl font-bold text-copper/80">
                  {step.num}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-secondary">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RFQ & CONTACT */}
      <RfqSection locale={locale} prefillNote={prefillNote} />

      {/* FAQ */}
      <section className="border-t border-hairline bg-surface/40 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-copper">
              {t.faq.kicker}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-primary sm:text-3xl">
              {t.faq.title}
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-hairline bg-surface"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-primary cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-copper transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-hairline px-5 py-4 text-sm leading-relaxed text-secondary">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-hairline py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandLogo idPrefix="footer-logo" size={48} className="shrink-0" />
            <div>
              <div className="font-display text-sm font-black tracking-tight text-primary">
                METAL PROD <span className="mps-wordmark-service">SERVICE</span> S.R.L.
              </div>
              <p className="mt-1 text-xs text-secondary">{t.footer.tagline}</p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-1 text-xs text-muted sm:items-end">
            <span className="inline-flex items-center gap-1.5 text-secondary">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-tech" />
              <span>{t.footer.iso}</span>
            </span>
            <span>{t.footer.rights}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
