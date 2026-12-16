import type { LucideIcon } from "lucide-react";
import { ArrowRight, Check, MessageCircle, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/config";

export interface ModeloTheme {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accent2: string;
  onAccent: string;
  border: string;
}

export interface ModeloItem {
  name: string;
  description: string;
  price?: string;
  tag?: string;
}

export interface ModeloData {
  /** Rótulo do nicho usado na mensagem do WhatsApp, ex.: "pizzaria" */
  nicheLabel: string;
  brand: string;
  brandMark: string;
  eyebrow: string;
  headline: string;
  headlineHighlight: string;
  subheadline: string;
  ctaLabel: string;
  secondaryLabel: string;
  heroIcon: LucideIcon;
  heroCards: { title: string; text: string }[];
  highlights: { title: string; text: string }[];
  menuTitle: string;
  menuSubtitle: string;
  items: ModeloItem[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  integrationText: string;
  finalTitle: string;
  /** Prévia personalizada: número de WhatsApp do próprio comércio (com DDI/DDD). */
  whatsappNumber?: string;
  whatsappMessage?: string;
  bannerText?: string;
  footerText?: string;
  theme: ModeloTheme;
}

function modeloWhatsappLink(data: ModeloData) {
  const number = data.whatsappNumber ?? siteConfig.contact.whatsappNumber;
  const message =
    data.whatsappMessage ??
    `Olá! Vi o modelo de site para ${data.nicheLabel} e quero um assim para meu comércio.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default function ModeloSite({ data }: { data: ModeloData }) {
  const t = data.theme;
  const link = modeloWhatsappLink(data);
  const HeroIcon = data.heroIcon;

  return (
    <main
      className="min-h-screen font-body antialiased"
      style={{ backgroundColor: t.bg, color: t.text }}
    >
      {/* Faixa de modelo demonstrativo */}
      <div
        className="px-4 py-2 text-center text-[11px] font-medium leading-snug sm:text-xs"
        style={{
          background: `linear-gradient(90deg, ${t.accent}, ${t.accent2})`,
          color: t.onAccent,
        }}
      >
        {data.bannerText ??
          "Modelo demonstrativo da CodeChain — o seu site fica com sua marca, fotos e cardápio."}
      </div>

      {/* Nav */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-2xl text-base font-bold"
            style={{
              background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})`,
              color: t.onAccent,
            }}
            aria-hidden
          >
            {data.brandMark}
          </span>
          <span className="font-display text-[15px] font-bold leading-tight tracking-tight sm:text-lg">
            {data.brand}
          </span>
        </div>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-transform hover:scale-[1.03] sm:px-4 sm:text-sm"
          style={{ backgroundColor: t.text, color: t.bg }}
        >
          {data.ctaLabel}
        </a>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background: `radial-gradient(closest-side, ${t.accent}, transparent)`,
          }}
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-10 text-center sm:px-8 sm:pb-24 sm:pt-16">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.3em]"
            style={{ color: t.accent }}
          >
            {data.eyebrow}
          </p>
          <h1 className="mx-auto mt-5 max-w-3xl font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
            {data.headline}{" "}
            <span
              style={{
                background: `linear-gradient(90deg, ${t.accent}, ${t.accent2})`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {data.headlineHighlight}
            </span>
          </h1>
          <p
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ color: t.muted }}
          >
            {data.subheadline}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-semibold shadow-lg transition-transform hover:scale-[1.03] sm:w-auto"
              style={{
                background: `linear-gradient(90deg, ${t.accent}, ${t.accent2})`,
                color: t.onAccent,
              }}
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              {data.ctaLabel}
            </a>
            <a
              href="#servicos"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-semibold sm:w-auto"
              style={{ border: `1px solid ${t.border}`, color: t.text }}
            >
              {data.secondaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>

          {/* Visual do hero */}
          <div className="relative mx-auto mt-14 max-w-3xl">
            <div
              className="flex items-center justify-center rounded-[2rem] px-6 py-14 sm:py-20"
              style={{
                background: `linear-gradient(140deg, ${t.accent}26, ${t.surface} 55%, ${t.accent2}26)`,
                border: `1px solid ${t.border}`,
              }}
            >
              <span
                className="flex h-28 w-28 items-center justify-center rounded-[2rem] shadow-2xl sm:h-36 sm:w-36"
                style={{
                  background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})`,
                  color: t.onAccent,
                }}
              >
                <HeroIcon className="h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem]" aria-hidden />
              </span>
            </div>
            <div className="mt-4 grid gap-3 text-left sm:absolute sm:-bottom-8 sm:left-1/2 sm:mt-0 sm:w-[92%] sm:-translate-x-1/2 sm:grid-cols-3">
              {data.heroCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl px-4 py-3 shadow-lg"
                  style={{
                    backgroundColor: t.surface,
                    border: `1px solid ${t.border}`,
                  }}
                >
                  <p className="flex items-center gap-1.5 text-sm font-semibold">
                    <Check
                      className="h-4 w-4 shrink-0"
                      style={{ color: t.accent }}
                      aria-hidden
                    />
                    {card.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: t.muted }}>
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Destaques */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-4 pt-6 sm:px-8 sm:pt-20">
        <div className="grid gap-4 sm:grid-cols-3">
          {data.highlights.map((h) => (
            <article
              key={h.title}
              className="rounded-[1.75rem] p-6"
              style={{ backgroundColor: t.surface, border: `1px solid ${t.border}` }}
            >
              <h2 className="font-display text-xl font-bold tracking-tight">{h.title}</h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: t.muted }}>
                {h.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Cardápio / serviços */}
      <section id="servicos" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {data.menuTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed" style={{ color: t.muted }}>
            {data.menuSubtitle}
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {data.items.map((item) => (
            <article
              key={item.name}
              className="flex items-start justify-between gap-4 rounded-[1.75rem] p-6"
              style={{ backgroundColor: t.surface, border: `1px solid ${t.border}` }}
            >
              <div>
                <h3 className="flex flex-wrap items-center gap-2 font-display text-lg font-bold tracking-tight">
                  {item.name}
                  {item.tag ? (
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                      style={{ backgroundColor: `${t.accent}22`, color: t.accent }}
                    >
                      {item.tag}
                    </span>
                  ) : null}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: t.muted }}>
                  {item.description}
                </p>
              </div>
              {item.price ? (
                <p
                  className="shrink-0 font-display text-lg font-bold"
                  style={{ color: t.accent }}
                >
                  {item.price}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {/* Como funciona */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
        <h2 className="max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {data.stepsTitle}
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {data.steps.map((step, i) => (
            <div key={step.title}>
              <p
                className="font-display text-6xl font-bold leading-none"
                style={{
                  background: `linear-gradient(180deg, ${t.accent}, ${t.accent2})`,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
                aria-hidden
              >
                {i + 1}
              </p>
              <h3 className="mt-4 font-display text-xl font-bold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: t.muted }}>
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sistemas integrados */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
        <div
          className="rounded-[2rem] p-8 sm:p-12"
          style={{
            background: `linear-gradient(140deg, ${t.accent}1f, ${t.surface} 60%)`,
            border: `1px solid ${t.border}`,
          }}
        >
          <p
            className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em]"
            style={{ color: t.accent }}
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            Além do site
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Site, CRM e automação trabalhando juntos.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed" style={{ color: t.muted }}>
            {data.integrationText}
          </p>
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-28 text-center sm:px-8 sm:pb-32">
        <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
          {data.finalTitle}
        </h2>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold shadow-lg transition-transform hover:scale-[1.03]"
          style={{
            background: `linear-gradient(90deg, ${t.accent}, ${t.accent2})`,
            color: t.onAccent,
          }}
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          {data.ctaLabel}
        </a>
      </section>

      {/* Rodapé do modelo */}
      <footer
        className="px-5 py-8 text-center text-xs leading-relaxed sm:px-8"
        style={{ borderTop: `1px solid ${t.border}`, color: t.muted }}
      >
        {data.footerText ? (
          <p>{data.footerText}</p>
        ) : (
          <>
            <p>
              {data.brand} é uma marca fictícia. Este é um modelo demonstrativo criado
              pela CodeChain para mostrar como ficaria o site do seu comércio — com sua
              marca, suas fotos e seus serviços.
            </p>
            <p className="mt-2">
              Preços e condições exibidos são apenas ilustrativos. Quer um site assim?
              Toque em qualquer botão desta página e fale com a CodeChain no WhatsApp.
            </p>
          </>
        )}
      </footer>

      {/* CTA fixo no mobile */}
      <div
        className="fixed inset-x-0 bottom-0 z-10 px-4 pb-4 pt-2 sm:hidden"
        style={{
          background: `linear-gradient(180deg, transparent, ${t.bg} 35%)`,
        }}
      >
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-semibold shadow-2xl"
          style={{
            background: `linear-gradient(90deg, ${t.accent}, ${t.accent2})`,
            color: t.onAccent,
          }}
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          {data.ctaLabel}
        </a>
      </div>
    </main>
  );
}
