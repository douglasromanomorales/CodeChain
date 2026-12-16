import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Clock,
  CreditCard,
  Dumbbell,
  Flame,
  HeartPulse,
  MapPin,
  MessageCircle,
  Navigation,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

const display = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Impacto Fitness Academia — Peruíbe",
  description:
    "Impacto Fitness Academia, no Jardim Peruibe, em Peruíbe. Musculação, treino funcional e aula experimental. Agende pelo WhatsApp.",
  robots: { index: false, follow: false },
};

const WA_NUMBER = "5513997205327";
const wa = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

const CTA_EXPERIMENTAL = wa(
  "Olá! Vi o site da Impacto Fitness Academia e quero agendar uma aula experimental."
);

const modalidades = [
  {
    icon: Dumbbell,
    name: "Musculação",
    text: "Área completa de pesos livres e máquinas, com treino montado para o seu objetivo e ajustado conforme a sua evolução.",
    tag: "A mais procurada",
  },
  {
    icon: Flame,
    name: "Treino funcional",
    text: "Aulas em grupo para condicionamento, força e queima calórica. Intensidade para todos os níveis.",
    tag: null,
  },
  {
    icon: HeartPulse,
    name: "Cardio e condicionamento",
    text: "Esteiras, bikes e circuito para cuidar do coração, do fôlego e da disposição do dia a dia.",
    tag: null,
  },
  {
    icon: Users,
    name: "Personal trainer",
    text: "Acompanhamento individual, de perto, para quem quer resultado acelerado e com segurança.",
    tag: null,
  },
];

const planos = [
  {
    name: "Mensal",
    price: "99",
    period: "/mês",
    note: "Para começar sem compromisso longo.",
    features: ["Musculação liberada", "Treino personalizado", "Avaliação inicial"],
    featured: false,
  },
  {
    name: "Anual",
    price: "79",
    period: "/mês",
    note: "O melhor preço para quem treina o ano todo.",
    features: [
      "Todas as modalidades",
      "Treino personalizado",
      "Avaliação e reavaliações",
      "Prioridade em horários de pico",
    ],
    featured: true,
  },
  {
    name: "Aula experimental",
    price: "0",
    period: "",
    note: "Conheça a estrutura e treine uma vez, sem compromisso.",
    features: [
      "Um treino completo",
      "Conheça os professores",
      "Sem taxa de matrícula na visita",
    ],
    featured: false,
  },
];

const faqs = [
  {
    q: "Como funciona a aula experimental?",
    a: "Você chama no WhatsApp, escolhe o melhor horário e vem treinar uma vez para conhecer a estrutura e os professores, sem compromisso.",
  },
  {
    q: "Nunca treinei. Consigo acompanhar?",
    a: "Consegue. O treino é montado para o seu nível e o seu objetivo, e os professores acompanham a execução de perto desde o primeiro dia.",
  },
  {
    q: "Quais são os horários de atendimento?",
    a: "Nosso atendimento no WhatsApp funciona de segunda a sexta, das 9h30 às 21h, e aos sábados, das 10h às 14h.",
  },
  {
    q: "Onde fica a academia?",
    a: "Na Av. Luciano de Bona, 1935, no Jardim Peruibe, em Peruíbe. Fácil de chegar e de estacionar na região.",
  },
];

function Stars() {
  return (
    <span className="flex items-center gap-0.5" aria-label="Nota 4,85 de 5 no Google">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-zinc-100 text-zinc-100" />
      ))}
    </span>
  );
}

export default function PreviaImpactoFitnessPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0b] text-zinc-100 antialiased selection:bg-zinc-100 selection:text-zinc-950">
      <div className="border-b border-white/10 bg-zinc-950 px-5 py-2 text-center text-[11px] tracking-wide text-zinc-500">
        Prévia demonstrativa criada pela CodeChain para a Impacto Fitness
        Academia — valores ilustrativos, a confirmar.
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a0b]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#inicio" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center border border-white/25">
              <Zap className="h-5 w-5 text-zinc-100" />
            </span>
            <span className={`${display.className} leading-none`}>
              <span className="block text-lg font-semibold uppercase tracking-[0.18em]">
                Impacto
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.42em] text-zinc-400">
                Fitness Academia
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            <a href="#modalidades" className="transition hover:text-white">Modalidades</a>
            <a href="#planos" className="transition hover:text-white">Planos</a>
            <a href="#horarios" className="transition hover:text-white">Horários</a>
            <a href="#localizacao" className="transition hover:text-white">Localização</a>
            <a href="#faq" className="transition hover:text-white">Dúvidas</a>
          </nav>
          <a
            href={CTA_EXPERIMENTAL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-white"
          >
            <MessageCircle className="h-4 w-4" />
            Aula experimental
          </a>
        </div>
      </header>

      <section id="inicio" className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(255,255,255,0.09), transparent 65%), radial-gradient(ellipse 60% 40% at 85% 110%, rgba(255,255,255,0.05), transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "radial-gradient(ellipse 90% 80% at 50% 20%, black, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 50% 20%, black, transparent 75%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 border border-white/20 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-300">
              <MapPin className="h-3.5 w-3.5" /> Peruíbe · Jardim Peruibe
            </span>
            <span className="flex items-center gap-2 border border-white/20 px-3 py-1.5 text-xs font-medium text-zinc-300">
              <Stars /> <strong className="font-semibold text-white">4,85</strong> no Google
            </span>
          </div>

          <h1 className={`${display.className} mt-10 font-semibold uppercase leading-[0.92] tracking-tight`}>
            <span className="block text-[17vw] sm:text-8xl lg:text-[9rem]">Impacto</span>
            <span
              className="block text-[17vw] text-transparent sm:text-8xl lg:text-[9rem]"
              style={{ WebkitTextStroke: "2px rgba(244,244,245,0.85)" }}
            >
              Fitness
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
            A academia do Jardim Peruibe para quem quer treinar sério, com
            acompanhamento de perto e estrutura completa. Comece com uma aula
            experimental, sem compromisso.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={CTA_EXPERIMENTAL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 bg-zinc-100 px-8 py-4 text-base font-semibold text-zinc-950 transition hover:bg-white"
            >
              <CalendarCheck className="h-5 w-5" />
              Agendar aula experimental
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#planos"
              className="flex items-center justify-center gap-2 border border-white/25 px-8 py-4 text-base font-medium text-zinc-100 transition hover:border-white/60 hover:bg-white/5"
            >
              Ver planos
            </a>
          </div>

          <dl className="mt-16 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 sm:max-w-2xl">
            <div>
              <dd className={`${display.className} text-3xl font-semibold sm:text-4xl`}>4,85</dd>
              <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">Nota no Google</dd>
            </div>
            <div>
              <dd className={`${display.className} text-3xl font-semibold sm:text-4xl`}>4</dd>
              <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">Modalidades</dd>
            </div>
            <div>
              <dd className={`${display.className} text-3xl font-semibold sm:text-4xl`}>Grátis</dd>
              <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">1ª aula experimental</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/10 bg-zinc-950 py-4">
        <div className={`${display.className} flex w-max items-center gap-10 whitespace-nowrap text-sm font-medium uppercase tracking-[0.3em] text-zinc-500`}>
          {Array.from({ length: 2 }).map((_, dup) => (
            <span key={dup} className="flex items-center gap-10" aria-hidden={dup === 1}>
              {["Musculação", "Treino funcional", "Personal trainer", "Aula experimental", "Jardim Peruibe", "Peruíbe"].map((item) => (
                <span key={item} className="flex items-center gap-10">
                  {item} <span className="h-1.5 w-1.5 rotate-45 bg-zinc-600" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section id="modalidades" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">Modalidades</p>
        <h2 className={`${display.className} mt-4 max-w-2xl text-4xl font-semibold uppercase leading-tight sm:text-6xl`}>
          Treine do seu jeito. <span className="text-zinc-500">Evolua no seu ritmo.</span>
        </h2>
        <div className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
          {modalidades.map((m, i) => (
            <article key={m.name} className="bg-[#0a0a0b] p-8 transition hover:bg-zinc-900/70 sm:p-10">
              <div className="flex items-start justify-between">
                <m.icon className="h-8 w-8 text-zinc-200" strokeWidth={1.5} />
                <span className={`${display.className} text-sm font-medium text-zinc-600`}>0{i + 1}</span>
              </div>
              <h3 className={`${display.className} mt-8 text-2xl font-semibold uppercase tracking-wide`}>{m.name}</h3>
              {m.tag && (
                <span className="mt-3 inline-block border border-white/25 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-300">
                  {m.tag}
                </span>
              )}
              <p className="mt-4 leading-relaxed text-zinc-400">{m.text}</p>
              <a
                href={wa(`Olá! Quero saber mais sobre ${m.name.toLowerCase()} na Impacto Fitness Academia.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 underline-offset-4 transition hover:text-white hover:underline"
              >
                Perguntar no WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-zinc-950">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[auto_1fr_auto]">
          <div className="flex items-center gap-5">
            <span className={`${display.className} text-7xl font-semibold leading-none sm:text-8xl`}>4,85</span>
            <span>
              <Stars />
              <span className="mt-2 block text-sm text-zinc-400">
                Avaliação dos alunos
                <br />
                no Google
              </span>
            </span>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-zinc-400">
            Quem treina aqui avalia bem. Estrutura, atendimento e acompanhamento
            que fazem a diferença na constância — e constância é o que traz resultado.
          </p>
          <a
            href={CTA_EXPERIMENTAL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border border-white/25 px-6 py-3.5 font-medium transition hover:border-white/60 hover:bg-white/5"
          >
            <Trophy className="h-4 w-4" /> Venha conhecer
          </a>
        </div>
      </section>

      <section id="planos" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">Planos</p>
        <h2 className={`${display.className} mt-4 max-w-2xl text-4xl font-semibold uppercase leading-tight sm:text-6xl`}>
          Preço na tela. <span className="text-zinc-500">Sem surpresa.</span>
        </h2>
        <p className="mt-5 max-w-xl leading-relaxed text-zinc-400">
          Valores ilustrativos desta prévia — no site final entram os planos e
          preços reais da academia.
        </p>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {planos.map((p) => (
            <article
              key={p.name}
              className={
                p.featured
                  ? "relative bg-zinc-100 p-8 text-zinc-950 sm:p-10"
                  : "relative border border-white/15 p-8 sm:p-10"
              }
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 flex items-center gap-1.5 bg-zinc-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-100">
                  <Sparkles className="h-3.5 w-3.5" /> Mais escolhido
                </span>
              )}
              <h3 className={`${display.className} text-xl font-semibold uppercase tracking-wide`}>{p.name}</h3>
              <p className="mt-6 flex items-baseline gap-1">
                <span className={p.featured ? "text-zinc-600" : "text-zinc-500"}>R$</span>
                <span className={`${display.className} text-6xl font-semibold leading-none`}>{p.price}</span>
                <span className={p.featured ? "text-zinc-600" : "text-zinc-500"}>{p.period}*</span>
              </p>
              <p className={`mt-4 leading-relaxed ${p.featured ? "text-zinc-700" : "text-zinc-400"}`}>{p.note}</p>
              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className={`mt-2 h-1.5 w-1.5 shrink-0 rotate-45 ${p.featured ? "bg-zinc-950" : "bg-zinc-400"}`} />
                    <span className={p.featured ? "text-zinc-800" : "text-zinc-300"}>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={wa(`Olá! Quero assinar o plano ${p.name} da Impacto Fitness Academia.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  p.featured
                    ? "mt-10 flex items-center justify-center gap-2 bg-zinc-950 px-6 py-4 font-semibold text-zinc-100 transition hover:bg-zinc-800"
                    : "mt-10 flex items-center justify-center gap-2 border border-white/25 px-6 py-4 font-medium transition hover:border-white/60 hover:bg-white/5"
                }
              >
                <MessageCircle className="h-4 w-4" /> Assinar pelo WhatsApp
              </a>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-zinc-500">* Valores ilustrativos da prévia, a confirmar com a academia.</p>

        <div className="mt-14 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
          <div className="bg-[#0a0a0b] p-8 sm:p-10 md:col-span-1">
            <CreditCard className="h-8 w-8 text-zinc-200" strokeWidth={1.5} />
            <h3 className={`${display.className} mt-6 text-2xl font-semibold uppercase tracking-wide`}>
              Assinatura no cartão
            </h3>
            <p className="mt-3 leading-relaxed text-zinc-400">
              Pague a mensalidade com cobrança recorrente no cartão de crédito,
              direto pelo site. Sem boleto, sem fila na recepção, sem esquecer
              o vencimento.
            </p>
          </div>
          {[
            {
              icon: RefreshCw,
              title: "Não ocupa seu limite",
              text: "A cobrança é mês a mês: só a mensalidade do mês entra na fatura, sem comprometer o limite do cartão com o plano inteiro.",
            },
            {
              icon: ShieldCheck,
              title: "Cancele quando quiser",
              text: "Sem multa e sem fidelidade forçada na assinatura recorrente. Você controla pelo WhatsApp, sem burocracia.",
            },
          ].map((b) => (
            <div key={b.title} className="bg-[#0a0a0b] p-8 sm:p-10">
              <b.icon className="h-8 w-8 text-zinc-200" strokeWidth={1.5} />
              <h3 className={`${display.className} mt-6 text-2xl font-semibold uppercase tracking-wide`}>{b.title}</h3>
              <p className="mt-3 leading-relaxed text-zinc-400">{b.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-500">
          <span className="flex items-center gap-2"><CreditCard className="h-4 w-4" /> Cartão de crédito</span>
          <span className="flex items-center gap-2"><RefreshCw className="h-4 w-4" /> Cobrança automática mensal</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Pagamento seguro</span>
        </p>
      </section>

      <section id="horarios" className="border-t border-white/10 bg-zinc-950">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-2">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
              <Clock className="h-4 w-4" /> Atendimento no WhatsApp
            </p>
            <h2 className={`${display.className} mt-4 text-4xl font-semibold uppercase leading-tight sm:text-5xl`}>
              Chama que a gente responde
            </h2>
            <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
              <div className="flex items-center justify-between py-5">
                <dt className="text-zinc-400">Segunda a sexta</dt>
                <dd className={`${display.className} text-xl font-medium tracking-wide`}>9h30 — 21h</dd>
              </div>
              <div className="flex items-center justify-between py-5">
                <dt className="text-zinc-400">Sábado</dt>
                <dd className={`${display.className} text-xl font-medium tracking-wide`}>10h — 14h</dd>
              </div>
            </dl>
            <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-zinc-500">
              <Timer className="mt-0.5 h-4 w-4 shrink-0" />
              Fora desses horários, deixe sua mensagem que respondemos no
              próximo período de atendimento.
            </p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
              <MapPin className="h-4 w-4" /> Onde estamos
            </p>
            <h2 className={`${display.className} mt-4 text-4xl font-semibold uppercase leading-tight sm:text-5xl`}>
              Jardim Peruibe
            </h2>
            <address className="mt-10 border-y border-white/10 py-6 text-lg not-italic leading-relaxed text-zinc-300">
              Av. Luciano de Bona, 1935
              <br />
              Jardim Peruibe — Peruíbe/SP
            </address>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Impacto+Fitness+Academia%2C+Av.+Luciano+de+Bona%2C+1935%2C+Jardim+Peruibe%2C+Peru%C3%ADbe"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-zinc-100 px-6 py-3.5 font-semibold text-zinc-950 transition hover:bg-white"
            >
              <Navigation className="h-4 w-4" /> Como chegar
            </a>
          </div>
        </div>
      </section>

      <section id="localizacao" className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
            <MapPin className="h-4 w-4" /> Localização
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${display.className} max-w-xl text-4xl font-semibold uppercase leading-tight sm:text-6xl`}>
              Perto de você, <span className="text-zinc-500">em Peruíbe.</span>
            </h2>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Impacto+Fitness+Academia%2C+Av.+Luciano+de+Bona%2C+1935%2C+Jardim+Peruibe%2C+Peru%C3%ADbe"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-white/25 px-6 py-3.5 font-medium transition hover:border-white/60 hover:bg-white/5"
            >
              <Navigation className="h-4 w-4" /> Como chegar
            </a>
          </div>
          <div className="mt-12 overflow-hidden border border-white/15">
            <iframe
              title="Mapa da Impacto Fitness Academia — Av. Luciano de Bona, 1935, Jardim Peruibe, Peruíbe"
              src="https://www.google.com/maps?q=Impacto%20Fitness%20Academia%2C%20Av.%20Luciano%20de%20Bona%2C%201935%2C%20Jardim%20Peruibe%2C%20Peru%C3%ADbe&output=embed"
              className="h-[380px] w-full grayscale invert-[0.92] contrast-[0.9] sm:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-zinc-400">
            <MapPin className="h-4 w-4 text-zinc-500" />
            Av. Luciano de Bona, 1935 — Jardim Peruibe, Peruíbe/SP
          </p>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">Dúvidas frequentes</p>
        <h2 className={`${display.className} mt-4 text-4xl font-semibold uppercase leading-tight sm:text-6xl`}>
          Antes de começar
        </h2>
        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-2xl font-light text-zinc-500 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-zinc-400">{f.a}</p>
            </details>
          ))}
          <details className="group py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium marker:hidden [&::-webkit-details-marker]:hidden">
              Posso pagar a mensalidade no cartão?
              <span className="text-2xl font-light text-zinc-500 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-4 max-w-2xl leading-relaxed text-zinc-400">
              Pode. Na assinatura recorrente, a mensalidade é cobrada
              automaticamente no cartão todo mês, sem ocupar o limite com o
              plano inteiro e sem boleto para lembrar. E você cancela quando
              quiser, pelo WhatsApp.
            </p>
          </details>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 115%, rgba(255,255,255,0.1), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-24 text-center sm:px-8 sm:py-32">
          <h2 className={`${display.className} mx-auto max-w-3xl text-5xl font-semibold uppercase leading-[1.02] sm:text-7xl`}>
            Seu primeiro treino é <span className="text-zinc-500">por nossa conta.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
            Agende a aula experimental pelo WhatsApp e venha conhecer a Impacto
            Fitness Academia, no Jardim Peruibe.
          </p>
          <a
            href={CTA_EXPERIMENTAL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-3 bg-zinc-100 px-10 py-4 text-base font-semibold text-zinc-950 transition hover:bg-white"
          >
            <MessageCircle className="h-5 w-5" />
            Agendar pelo WhatsApp
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-5 text-sm text-zinc-500">(13) 99720-5327</p>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-zinc-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-white/25">
              <Zap className="h-4 w-4" />
            </span>
            <span className={`${display.className} leading-none`}>
              <span className="block font-semibold uppercase tracking-[0.18em]">Impacto</span>
              <span className="block text-[9px] font-medium uppercase tracking-[0.42em] text-zinc-500">
                Fitness Academia
              </span>
            </span>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-500">
            Av. Luciano de Bona, 1935 — Jardim Peruibe, Peruíbe/SP · WhatsApp
            (13) 99720-5327
          </p>
        </div>
        <div className="border-t border-white/5 px-5 py-4 text-center text-[11px] tracking-wide text-zinc-600">
          Prévia demonstrativa criada pela CodeChain para a Impacto Fitness
          Academia. Modalidades, horários de atendimento e valores serão
          ajustados com as informações reais da academia no site final.
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0a0a0b]/95 p-3 backdrop-blur-md sm:hidden">
        <a
          href={CTA_EXPERIMENTAL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-zinc-100 py-3.5 font-semibold text-zinc-950"
        >
          <MessageCircle className="h-5 w-5" /> Agendar aula experimental
        </a>
      </div>
      <div className="h-[68px] sm:hidden" aria-hidden />
    </main>
  );
}
