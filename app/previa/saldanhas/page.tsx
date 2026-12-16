import type { Metadata } from "next";
import { Oswald, Playfair_Display } from "next/font/google";
import {
  ArrowRight,
  Bike,
  ChefHat,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Pizza,
  Sparkles,
} from "lucide-react";

const display = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saldanha's Pizzaria Delivery — Peruíbe",
  description:
    "Saldanha's Pizzaria Delivery em Peruíbe. Cardápio completo com promoções a partir de R$ 23,00. Peça pelo WhatsApp: (13) 99722-5046.",
  robots: { index: false, follow: false },
};

const WA_NUMBER = "5513997225046";
const wa = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

const CTA_PEDIR = wa(
  "Olá, Saldanha's! Vi o site e quero fazer um pedido de pizza."
);
const CTA_CARDAPIO = wa(
  "Olá, Saldanha's! Vi o cardápio no site e quero pedir uma pizza. Pode me ajudar a escolher o sabor?"
);

type Sabor = { nome: string; ingredientes: string };
type Modulo = {
  id: string;
  titulo: string;
  broto: string;
  grande: string;
  destaque?: boolean;
  sabores: Sabor[];
};

const modulos: Modulo[] = [
  {
    id: "promocao-1",
    titulo: "Promoção 1",
    broto: "23,00",
    grande: "40,00",
    destaque: true,
    sabores: [
      { nome: "Alho", ingredientes: "Mussarela e alho frito" },
      { nome: "Atum", ingredientes: "Atum temperado e cebola" },
      { nome: "Baianinha", ingredientes: "Calabresa moída, ovos, pimenta calabresa e cebola" },
      { nome: "Calabresa", ingredientes: "Calabresa e cebola" },
      { nome: "Escarola", ingredientes: "Escarola, mussarela, tomate e bacon" },
      { nome: "Milho", ingredientes: "Mussarela e milho" },
      { nome: "Mussarela", ingredientes: "Mussarela e tomate" },
      { nome: "Quatro Estações", ingredientes: "Berinjela, pimentão e mussarela" },
      { nome: "Vegana", ingredientes: "Palmito, milho, ervilha e cebola" },
    ],
  },
  {
    id: "promocao-2",
    titulo: "Promoção 2",
    broto: "31,00",
    grande: "54,00",
    destaque: true,
    sabores: [
      { nome: "Bauru", ingredientes: "Mussarela, presunto, tomate picado e bacon" },
      { nome: "Brócolis", ingredientes: "Brócolis ao alho, mussarela e bacon" },
      { nome: "Carioca", ingredientes: "Atum temperado, cebola e mussarela" },
      { nome: "Dois Queijos", ingredientes: "Mussarela e gorgonzola" },
      { nome: "Frangopiry", ingredientes: "Mussarela, frango desfiado e requeijão" },
      { nome: "Margherita", ingredientes: "Mussarela, tomate picado, parmesão e manjericão" },
      { nome: "Namorada", ingredientes: "Mussarela, milho, palmito e requeijão" },
      { nome: "Três Queijos", ingredientes: "Mussarela, requeijão e parmesão" },
      { nome: "Tradicional", ingredientes: "Calabresa e mussarela" },
    ],
  },
  {
    id: "modulo-3",
    titulo: "Módulo 3",
    broto: "39,10",
    grande: "68,00",
    sabores: [
      { nome: "Catubresa", ingredientes: "Mussarela, calabresa, cebola e requeijão" },
      { nome: "Di Napoli", ingredientes: "Mussarela, bacon, rúcula e tomate seco" },
      { nome: "Lombo à Itália", ingredientes: "Lombo, mussarela, pimentão, cebola e requeijão" },
      { nome: "Nordestina", ingredientes: "Carne seca, mussarela, cebola e parmesão" },
      { nome: "Peruana", ingredientes: "Atum temperado, ervilha, palmito, cebola e mussarela" },
      { nome: "Portuguesa", ingredientes: "Presunto, ervilha, palmito, ovos, cebola e mussarela" },
      { nome: "Rainha", ingredientes: "Frango desfiado, mussarela, milho e requeijão" },
      { nome: "Siciliana", ingredientes: "Calabresa, palmito, champignon e mussarela" },
      { nome: "Spartacu's", ingredientes: "Mussarela, provolone, aliche importado e tomate" },
    ],
  },
  {
    id: "modulo-4",
    titulo: "Módulo 4",
    broto: "43,12",
    grande: "75,00",
    sabores: [
      { nome: "A Moda do Sal", ingredientes: "Mussarela, brócolis, requeijão, alho poró e parmesão" },
      { nome: "Aliche", ingredientes: "Mussarela, tomate picado, aliche importado, parmesão e rúcula" },
      { nome: "Alemã", ingredientes: "Calabresa, bacon, cebola, ovos e mussarela" },
      { nome: "Bolonhesa", ingredientes: "Molho bolonhesa, mussarela, presunto e parmesão" },
      { nome: "Carne Seca", ingredientes: "Mussarela, carne seca, requeijão, bacon e cebola" },
      { nome: "Frango aos 4 Queijos", ingredientes: "Frango desfiado, mussarela, requeijão, provolone e parmesão" },
      { nome: "Gorgonzola", ingredientes: "Mussarela, requeijão, parmesão, alho e gorgonzola" },
      { nome: "Saldanha's", ingredientes: "Frango, milho, mussarela, requeijão, bacon e batata palha" },
      { nome: "Troiana", ingredientes: "Lombo, mussarela, requeijão, bacon e parmesão" },
    ],
  },
];

const doces: Modulo = {
  id: "doces",
  titulo: "Pizzas Doces",
  broto: "32,20",
  grande: "56,00",
  sabores: [
    { nome: "Caribe", ingredientes: "Banana, mussarela, chocolate ao leite e leite condensado" },
    { nome: "Confete", ingredientes: "Chocolate ao leite e M&M" },
    { nome: "Romeú & Julieta", ingredientes: "Mussarela e goiabada" },
    { nome: "Sensação", ingredientes: "Chocolate ao leite, morango e leite condensado" },
  ],
};

const MAPS_DIR =
  "https://www.google.com/maps/dir/?api=1&destination=Saldanha%27s+Pizzaria%2C+Av.+Padre+Anchieta%2C+1896%2C+loja+3%2C+Stella+Maris%2C+Peru%C3%ADbe";
const MAPS_EMBED =
  "https://www.google.com/maps?q=Av.%20Padre%20Anchieta%2C%201896%2C%20loja%203%2C%20Stella%20Maris%2C%20Peru%C3%ADbe&output=embed";

function PrecoTag({ rotulo, valor, invertido = false }: { rotulo: string; valor: string; invertido?: boolean }) {
  return (
    <span
      className={`inline-flex items-baseline gap-2 px-3 py-1.5 ${
        invertido ? "bg-[#f3ead9] text-[#12291c]" : "bg-[#8c1d18] text-[#f7efe0]"
      }`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] opacity-80">{rotulo}</span>
      <span className={`${display.className} text-lg font-semibold leading-none`}>R$ {valor}</span>
    </span>
  );
}

function ModuloCard({ modulo, escuro = false }: { modulo: Modulo; escuro?: boolean }) {
  return (
    <article
      id={modulo.id}
      className={`scroll-mt-28 border p-6 sm:p-8 ${
        escuro
          ? "border-white/12 bg-[#0d2016] text-[#f3ead9]"
          : "border-[#12291c]/15 bg-[#fbf6ea] text-[#1c2a20] shadow-[0_18px_50px_-30px_rgba(18,41,28,0.45)]"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p
            className={`flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] ${
              escuro ? "text-[#c9b98f]" : "text-[#8c1d18]"
            }`}
          >
            <ChefHat className="h-4 w-4" /> Cardápio
          </p>
          <h3 className={`${display.className} mt-2 text-3xl font-semibold uppercase tracking-wide sm:text-4xl`}>
            {modulo.titulo}
          </h3>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <PrecoTag rotulo="Broto" valor={modulo.broto} />
          <PrecoTag rotulo="Grande" valor={modulo.grande} invertido={!escuro} />
        </div>
      </div>

      <ul className={`mt-7 divide-y ${escuro ? "divide-white/10" : "divide-[#12291c]/10"}`}>
        {modulo.sabores.map((s) => (
          <li key={s.nome} className="group flex items-center justify-between gap-4 py-3.5">
            <div className="min-w-0">
              <p className={`${display.className} text-lg font-medium uppercase tracking-wide`}>
                <span className="mr-2 text-[#b3392f]">★</span>
                {s.nome}
              </p>
              <p className={`mt-0.5 text-sm leading-relaxed ${escuro ? "text-[#d8cdb2]" : "text-[#5a665c]"}`}>
                {s.ingredientes}
              </p>
            </div>
            <a
              href={wa(
                `Olá, Saldanha's! Quero pedir uma pizza ${s.nome} (${modulo.titulo} — broto R$ ${modulo.broto} / grande R$ ${modulo.grande}). Pode me confirmar?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pedir pizza ${s.nome} pelo WhatsApp`}
              className={`flex shrink-0 items-center gap-1.5 border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                escuro
                  ? "border-white/25 text-[#f3ead9] hover:border-[#f3ead9] hover:bg-[#f3ead9] hover:text-[#12291c]"
                  : "border-[#12291c]/30 text-[#12291c] hover:border-[#8c1d18] hover:bg-[#8c1d18] hover:text-[#f7efe0]"
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" /> Pedir
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function PreviaSaldanhasPage() {
  return (
    <main className="min-h-screen bg-[#0a1a11] text-[#f3ead9] antialiased selection:bg-[#8c1d18] selection:text-[#f7efe0]">
      <div className="border-b border-white/10 bg-[#07130c] px-5 py-2 text-center text-[11px] tracking-wide text-[#9db3a4]">
        Prévia demonstrativa criada pela CodeChain para a Saldanha&apos;s Pizzaria
        — cardápio e preços do material enviado pela pizzaria.
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a1a11]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#inicio" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c9b98f]/50 bg-[#12291c]">
              <Pizza className="h-5 w-5 text-[#e8dcc0]" />
            </span>
            <span className="leading-none">
              <span className={`${serif.className} block text-2xl font-semibold italic tracking-tight text-[#f7efe0]`}>
                Saldanha&apos;s
              </span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.42em] text-[#c9b98f]">
                Pizzaria · Delivery
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-[#cfe0d4] md:flex">
            <a href="#promocoes" className="transition hover:text-white">Promoções</a>
            <a href="#cardapio" className="transition hover:text-white">Cardápio</a>
            <a href="#doces" className="transition hover:text-white">Doces</a>
            <a href="#como-pedir" className="transition hover:text-white">Como pedir</a>
            <a href="#localizacao" className="transition hover:text-white">Localização</a>
          </nav>
          <a
            href={CTA_PEDIR}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#8c1d18] px-4 py-2.5 text-sm font-semibold text-[#f7efe0] transition hover:bg-[#a3241d]"
          >
            <MessageCircle className="h-4 w-4" />
            Pedir agora
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/previa-saldanhas/hero-pizza.svg"
          alt="Pizza artesanal da Saldanha's com calabresa, tomate, manjericão e azeitonas sobre fundo verde escuro"
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[#07130c] via-[#07130c]/72 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0a1a11] to-transparent"
        />
        <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8 sm:pb-32 sm:pt-24">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 border border-[#c9b98f]/45 bg-black/30 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#e8dcc0]">
              <MapPin className="h-3.5 w-3.5" /> Delivery em Peruíbe
            </span>
            <span className="flex items-center gap-2 border border-white/25 bg-black/30 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f3ead9]">
              <Sparkles className="h-3.5 w-3.5 text-[#e8dcc0]" /> Promoções a partir de R$ 23,00
            </span>
          </div>

          <p className={`${serif.className} mt-12 text-2xl italic text-[#e8dcc0] sm:text-3xl`}>
            Pizzaria
          </p>
          <h1 className={`${display.className} mt-1 font-semibold uppercase leading-[0.9] tracking-tight`}>
            <span className="block text-[19vw] text-[#f7efe0] sm:text-8xl lg:text-[9.5rem]">
              Saldanha&apos;s
            </span>
            <span
              className="block text-[13vw] text-transparent sm:text-6xl lg:text-[6.5rem]"
              style={{ WebkitTextStroke: "2px rgba(201,185,143,0.9)" }}
            >
              Delivery
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#e6dcc4]">
            Quarenta sabores, do clássico ao especial da casa — todos com molho
            de tomate, azeitonas e orégano. Escolha no cardápio e peça direto
            pelo WhatsApp, sem complicação.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={CTA_PEDIR}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 bg-[#8c1d18] px-8 py-4 font-semibold text-[#f7efe0] transition hover:bg-[#a3241d]"
            >
              <MessageCircle className="h-5 w-5" />
              Pedir pelo WhatsApp
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#cardapio"
              className="border border-[#f3ead9]/45 bg-black/25 px-8 py-4 font-semibold text-[#f7efe0] transition hover:border-[#f3ead9] hover:bg-black/45"
            >
              Ver o cardápio
            </a>
          </div>
          <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[#d8cdb2]">
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> (13) 99722-5046
            </span>
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> (13) 99660-0097
            </span>
          </p>
        </div>
      </section>

      {/* FAIXA */}
      <section aria-hidden className="border-y border-[#c9b98f]/25 bg-[#12291c]">
        <div
          className={`${display.className} mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-2 px-5 py-4 text-center text-sm font-medium uppercase tracking-[0.28em] text-[#e8dcc0] sm:px-8`}
        >
          <span>Promoção 1 · grande R$ 40,00</span>
          <span className="text-[#b3392f]">★</span>
          <span>Promoção 2 · grande R$ 54,00</span>
          <span className="hidden text-[#b3392f] sm:inline">★</span>
          <span className="hidden sm:inline">Atendimento em Peruíbe</span>
        </div>
      </section>

      {/* PROMOÇÕES */}
      <section id="promocoes" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#c9b98f]">
          Para pedir sem pensar duas vezes
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${display.className} max-w-2xl text-5xl font-semibold uppercase leading-[1.02] sm:text-7xl`}>
            Promoções <span className="text-[#8fae99]">da casa</span>
          </h2>
          <p className="max-w-sm leading-relaxed text-[#cfe0d4]">
            Dezoito sabores em duas promoções, nos tamanhos broto e grande.
            Toque em <strong className="text-[#f7efe0]">Pedir</strong> ao lado
            do sabor e o pedido já abre pronto no WhatsApp.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {modulos.slice(0, 2).map((m) => (
            <ModuloCard key={m.id} modulo={m} />
          ))}
        </div>
      </section>

      {/* CARDÁPIO COMPLETO */}
      <section id="cardapio" className="scroll-mt-24 border-t border-white/10 bg-[#f3ead9] text-[#1c2a20]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#8c1d18]">
            Cardápio completo
          </p>
          <h2 className={`${display.className} mt-4 max-w-3xl text-5xl font-semibold uppercase leading-[1.02] sm:text-7xl`}>
            Sabores <span className="text-[#5a665c]">especiais</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#45534a]">
            Os módulos 3 e 4 reúnem as combinações mais caprichadas da casa —
            incluindo a <strong>Saldanha&apos;s</strong>, com frango, milho,
            mussarela, requeijão, bacon e batata palha.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {modulos.slice(2).map((m) => (
              <ModuloCard key={m.id} modulo={m} escuro />
            ))}
          </div>

          <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-5">
            <div className="relative min-h-[320px] overflow-hidden lg:col-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/previa-saldanhas/fatia-queijo.svg"
                alt="Fatia de pizza com mussarela derretida esticando"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-6 pt-16">
                <p className={`${serif.className} text-2xl italic text-[#f7efe0]`}>
                  Todas as pizzas acompanham molho de tomate, azeitonas e orégano.
                </p>
              </div>
            </div>
            <div className="lg:col-span-3">
              <ModuloCard modulo={doces} />
            </div>
          </div>
        </div>
      </section>

      {/* COMO PEDIR */}
      <section id="como-pedir" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#c9b98f]">
          Simples assim
        </p>
        <h2 className={`${display.className} mt-4 text-5xl font-semibold uppercase leading-[1.02] sm:text-7xl`}>
          Como <span className="text-[#8fae99]">pedir</span>
        </h2>
        <div className="mt-12 grid gap-px border border-white/12 bg-white/12 md:grid-cols-3">
          {[
            {
              n: "01",
              titulo: "Escolha o sabor",
              texto:
                "Navegue pelo cardápio, compare broto e grande e toque em Pedir ao lado do sabor que você quer.",
            },
            {
              n: "02",
              titulo: "Confirme no WhatsApp",
              texto:
                "A conversa abre com o pedido já escrito. É só confirmar tamanho, endereço de entrega e forma de pagamento com a pizzaria.",
            },
            {
              n: "03",
              titulo: "Receba em Peruíbe",
              texto:
                "O delivery atende Peruíbe. Combine o endereço e o melhor horário direto na conversa, sem cadastro e sem aplicativo.",
            },
          ].map((p) => (
            <article key={p.n} className="bg-[#0a1a11] p-8 sm:p-10">
              <p className={`${display.className} text-5xl font-semibold text-transparent`} style={{ WebkitTextStroke: "1.5px rgba(201,185,143,0.85)" }}>
                {p.n}
              </p>
              <h3 className={`${display.className} mt-6 text-2xl font-semibold uppercase tracking-wide`}>
                {p.titulo}
              </h3>
              <p className="mt-3 leading-relaxed text-[#cfe0d4]">{p.texto}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={CTA_CARDAPIO}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 bg-[#f3ead9] px-8 py-4 font-semibold text-[#12291c] transition hover:bg-white"
          >
            <Bike className="h-5 w-5" />
            Fazer meu pedido
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="text-sm text-[#9db3a4]">
            WhatsApp (13) 99722-5046 · também (13) 99660-0097
          </p>
        </div>
      </section>

      {/* LOCALIZAÇÃO */}
      <section id="localizacao" className="scroll-mt-24 border-t border-white/10 bg-[#07130c]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-[#c9b98f]">
            <MapPin className="h-4 w-4" /> Onde estamos
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${display.className} max-w-xl text-5xl font-semibold uppercase leading-[1.02] sm:text-6xl`}>
              Stella Maris, <span className="text-[#8fae99]">em Peruíbe.</span>
            </h2>
            <a
              href={MAPS_DIR}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-[#f3ead9]/40 px-6 py-3.5 font-semibold text-[#f7efe0] transition hover:border-[#f3ead9] hover:bg-white/5"
            >
              <Navigation className="h-4 w-4" /> Como chegar
            </a>
          </div>
          <div className="mt-12 overflow-hidden border border-white/15">
            <iframe
              title="Mapa da Saldanha's Pizzaria — Av. Padre Anchieta, 1.896, loja 3, Stella Maris, Peruíbe"
              src={MAPS_EMBED}
              className="h-[380px] w-full grayscale-[0.35] contrast-[0.95] sm:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[#cfe0d4]">
            <MapPin className="h-4 w-4 text-[#c9b98f]" />
            Av. Padre Anchieta, 1.896, loja 3 — Stella Maris, Peruíbe/SP
          </p>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative overflow-hidden border-t border-white/10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 115%, rgba(140,29,24,0.35), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-24 text-center sm:px-8 sm:py-32">
          <p className={`${serif.className} text-2xl italic text-[#e8dcc0]`}>
            Bateu a fome?
          </p>
          <h2 className={`${display.className} mx-auto mt-3 max-w-3xl text-5xl font-semibold uppercase leading-[1.02] sm:text-7xl`}>
            Sua pizza está a <span className="text-[#8fae99]">uma mensagem</span> de distância.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#cfe0d4]">
            Promoções a partir de R$ 23,00 no broto e R$ 40,00 na grande.
            Chama no WhatsApp e confirma o seu pedido.
          </p>
          <a
            href={CTA_PEDIR}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-3 bg-[#8c1d18] px-10 py-4 text-base font-semibold text-[#f7efe0] transition hover:bg-[#a3241d]"
          >
            <MessageCircle className="h-5 w-5" />
            Pedir pelo WhatsApp
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-5 text-sm text-[#9db3a4]">
            (13) 99722-5046 · (13) 99660-0097 — atendimento em Peruíbe
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#07130c]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9b98f]/50 bg-[#12291c]">
              <Pizza className="h-5 w-5 text-[#e8dcc0]" />
            </span>
            <span className="leading-none">
              <span className={`${serif.className} block text-xl font-semibold italic text-[#f7efe0]`}>
                Saldanha&apos;s
              </span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.42em] text-[#9db3a4]">
                Pizzaria · Delivery
              </span>
            </span>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9db3a4]">
            Av. Padre Anchieta, 1.896, loja 3 — Stella Maris, Peruíbe/SP · WhatsApp
            (13) 99722-5046 e (13) 99660-0097
          </p>
        </div>
        <div className="border-t border-white/5 px-5 py-4 text-center text-[11px] tracking-wide text-[#6f8577]">
          Prévia demonstrativa criada pela CodeChain para a Saldanha&apos;s
          Pizzaria. Horários, taxa de entrega e demais informações serão
          confirmados com a pizzaria no site final.
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0a1a11]/95 p-3 backdrop-blur-md sm:hidden">
        <a
          href={CTA_PEDIR}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#8c1d18] py-3.5 font-semibold text-[#f7efe0]"
        >
          <MessageCircle className="h-5 w-5" /> Pedir pelo WhatsApp
        </a>
      </div>
      <div className="h-[68px] sm:hidden" aria-hidden />
    </main>
  );
}
