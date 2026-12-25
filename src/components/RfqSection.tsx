import { useEffect, useState, type FormEvent } from "react";
import { Check, Clock, Copy, ExternalLink, Mail, MapPin, ShieldCheck, Building2 } from "lucide-react";
import { COMPANY, UI, type Locale } from "../data/content";

interface RfqSectionProps {
  locale: Locale;
  prefillNote: string;
}

export function RfqSection({ locale, prefillNote }: RfqSectionProps) {
  const t = UI[locale].rfq;
  const c = UI[locale].contact;

  const [operation, setOperation] = useState<string>(t.operations[0].label);
  const [material, setMaterial] = useState<string>(t.materials[0]);
  const [heat, setHeat] = useState<string>(t.heats[0]);
  const [qty, setQty] = useState("");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<{ type: "idle" | "error" | "ok"; text: string }>({
    type: "idle",
    text: "",
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOperation(t.operations[0].label);
    setMaterial(t.materials[0]);
    setHeat(t.heats[0]);
  }, [locale]);

  useEffect(() => {
    if (prefillNote) {
      setNotes(prefillNote);
    }
  }, [prefillNote]);

  const buildSummary = () => {
    const lines = [
      `=== CERERE OFERTĂ / RFQ — ${COMPANY.legalName} ===`,
      `Tip prelucrare: ${operation}`,
      `Material: ${material}`,
      `Tratament termic: ${heat}`,
      `Cantitate estimată: ${qty || "-"}`,
      `Companie / CUI: ${company || "-"}`,
      `Persoană contact: ${name || "-"}`,
      `Email: ${email || "-"}`,
      `Telefon: ${phone || "-"}`,
      `Observații / Toleranțe:`,
      notes || "(fără observații suplimentare)",
    ];
    return lines.join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !validEmail) {
      setStatus({ type: "error", text: t.validationErr });
      return;
    }

    const subject = `RFQ Metal Prod Service — ${company.trim() || name.trim()} (${operation})`;
    const body = buildSummary();
    const mailtoUrl = `mailto:${COMPANY.ownerDeliveryEmail}?cc=${encodeURIComponent(
      COMPANY.rfqEmail
    )}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus({ type: "ok", text: t.openedMsg });
    window.location.href = mailtoUrl;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setStatus({ type: "ok", text: buildSummary() });
    }
  };

  return (
    <section id="oferta" className="relative border-t border-hairline py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: RFQ Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-hairline bg-surface p-6 shadow-xl sm:p-8">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-copper">
                {t.kicker}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-primary sm:text-3xl">
                {t.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-secondary">{t.lead}</p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {/* Operation selector pills */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-secondary">
                    {t.operationLabel}
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {t.operations.map((op) => {
                      const active = operation === op.label;
                      return (
                        <button
                          key={op.id}
                          type="button"
                          onClick={() => setOperation(op.label)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition cursor-pointer ${
                            active
                              ? "border-[#E0823D] bg-[#E0823D]/15 text-primary"
                              : "border-hairline bg-elevated/50 text-secondary hover:border-strong hover:text-primary"
                          }`}
                        >
                          {op.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Material & Heat Treatment */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rfq-material" className="block text-xs font-medium text-secondary">
                      {t.materialLabel}
                    </label>
                    <select
                      id="rfq-material"
                      value={material}
                      onChange={(e) => setMaterial(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 text-sm text-primary focus:border-[#E0823D] focus:outline-none"
                    >
                      {t.materials.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="rfq-heat" className="block text-xs font-medium text-secondary">
                      {t.heatLabel}
                    </label>
                    <select
                      id="rfq-heat"
                      value={heat}
                      onChange={(e) => setHeat(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 text-sm text-primary focus:border-[#E0823D] focus:outline-none"
                    >
                      {t.heats.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Qty & Company */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rfq-qty" className="block text-xs font-medium text-secondary">
                      {t.qtyLabel}
                    </label>
                    <input
                      id="rfq-qty"
                      type="text"
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                      placeholder={t.qtyPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-[#E0823D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-company" className="block text-xs font-medium text-secondary">
                      {t.companyLabel}
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t.companyPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-[#E0823D] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Name, Email, Phone */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="rfq-name" className="block text-xs font-medium text-secondary">
                      {t.nameLabel}
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-[#E0823D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-email" className="block text-xs font-medium text-secondary">
                      {t.emailLabel}
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-[#E0823D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-phone" className="block text-xs font-medium text-secondary">
                      {t.phoneLabel}
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.phonePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-[#E0823D] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label htmlFor="rfq-notes" className="block text-xs font-medium text-secondary">
                    {t.notesLabel}
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-[#E0823D] focus:outline-none"
                  />
                </div>

                {status.type !== "idle" && (
                  <div
                    className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                      status.type === "error"
                        ? "border-rose-500/40 bg-rose-500/10 text-rose-400"
                        : "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                    }`}
                  >
                    {status.text}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E0823D] px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-[#E0823D]/20 transition hover:bg-[#F59E0B] cursor-pointer"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{t.sendEmail}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated px-5 py-3 text-sm font-medium text-primary transition hover:border-strong cursor-pointer"
                  >
                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? t.copied : t.copyBtn}</span>
                  </button>
                </div>

                <p className="flex items-center gap-2 text-xs text-muted">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-tech" />
                  <span>{t.hint}</span>
                </p>
              </form>
            </div>
          </div>

          {/* Right: Direct Factory Contact Card */}
          <div id="contact" className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-hairline bg-surface p-6 shadow-xl sm:p-8">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-cyan-tech">
                  {c.kicker}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-primary">{c.title}</h3>
                <p className="mt-2 text-sm text-secondary">{c.logistics}</p>

                <dl className="mt-7 space-y-5 text-sm">
                  <div className="flex gap-3.5">
                    <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                        {c.cuiLabel}
                      </dt>
                      <dd className="mt-0.5 font-medium text-primary">
                        {COMPANY.legalName} • <span className="font-mono-tech">CUI {COMPANY.cui}</span>
                      </dd>
                    </div>
                  </div>

                  <div className="flex gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                        {c.addressLabel}
                      </dt>
                      <dd className="mt-0.5 font-medium text-primary">
                        {locale === "ro" ? COMPANY.address : COMPANY.addressEn}
                      </dd>
                      <dd className="font-mono-tech mt-0.5 text-xs text-muted">
                        GPS: {COMPANY.geo.lat.toFixed(6)}, {COMPANY.geo.lon.toFixed(6)}
                      </dd>
                    </div>
                  </div>

                  <div className="flex gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                        {c.emailLabel}
                      </dt>
                      <dd className="mt-0.5 flex flex-col gap-1">
                        <a
                          href={`mailto:${COMPANY.rfqEmail}`}
                          className="font-mono-tech font-medium text-primary underline decoration-[#E0823D]/50 underline-offset-4 transition hover:text-copper"
                        >
                          {COMPANY.rfqEmail}
                        </a>
                        <a
                          href={`mailto:${COMPANY.contactEmail}`}
                          className="font-mono-tech text-xs text-secondary transition hover:text-primary"
                        >
                          {COMPANY.contactEmail}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                        {c.hoursLabel}
                      </dt>
                      <dd className="mt-0.5 font-medium text-primary">{c.hoursWeek}</dd>
                      <dd className="text-xs text-secondary">{c.hoursSat}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-hairline pt-6">
                <a
                  href={COMPANY.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-hairline bg-elevated px-4 py-3 text-sm font-medium text-primary transition hover:border-[#E0823D] hover:text-copper"
                >
                  <MapPin className="h-4 w-4 text-copper" />
                  <span>{c.mapCta}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
