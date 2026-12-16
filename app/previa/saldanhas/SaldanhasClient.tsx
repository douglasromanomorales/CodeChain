"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Oswald, Playfair_Display } from "next/font/google";
import {
  ArrowRight,
  Banknote,
  Bike,
  ChefHat,
  CreditCard,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Pizza,
  Plus,
  QrCode,
  Search,
  Sparkles,
  Store,
  User,
  X,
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

const WA_NUMBER = "5513997225046";
const wa = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

const CTA_PEDIR = wa("Olá, Saldanha's! Vi o site e quero fazer um pedido de pizza.");

type Sabor = { nome: string; ingredientes: string };
type Modulo = {
  id: string;
  titulo: string;
  broto: number;
  grande: number;
  destaque?: boolean;
  sabores: Sabor[];
};

/* Cardápio real da Saldanha's, transcrito do material enviado pela pizzaria. */
const modulos: Modulo[] = [
  {
    id: "promocao-1",
    titulo: "Promoção 1",
    broto: 23.0,
    grande: 40.0,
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
    broto: 31.0,
    grande: 54.0,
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
    broto: 39.1,
    grande: 68.0,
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
    broto: 43.12,
    grande: 75.0,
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
  {
    id: "doces",
    titulo: "Pizzas Doces",
    broto: 32.2,
    grande: 56.0,
    sabores: [
      { nome: "Caribe", ingredientes: "Banana, mussarela, chocolate ao leite e leite condensado" },
      { nome: "Confete", ingredientes: "Chocolate ao leite e M&M" },
      { nome: "Romeú & Julieta", ingredientes: "Mussarela e goiabada" },
      { nome: "Sensação", ingredientes: "Chocolate ao leite, morango e leite condensado" },
    ],
  },
];

type ItemCardapio = Sabor & { modulo: Modulo };
const todosSabores: ItemCardapio[] = modulos.flatMap((m) =>
  m.sabores.map((s) => ({ ...s, modulo: m }))
);

const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const norm = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const MAPS_DIR =
  "https://www.google.com/maps/dir/?api=1&destination=Saldanha%27s+Pizzaria%2C+Av.+Padre+Anchieta%2C+1896%2C+loja+3%2C+Stella+Maris%2C+Peru%C3%ADbe";
const MAPS_EMBED =
  "https://www.google.com/maps?q=Av.%20Padre%20Anchieta%2C%201896%2C%20loja%203%2C%20Stella%20Maris%2C%20Peru%C3%ADbe&output=embed";

/* Vídeo da pizza 3D: publicado como texto base64 e decodificado no navegador. */
function PizzaVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let url: string | null = null;
    let cancelado = false;
    fetch("/previa-saldanhas/pizza-3d.b64.txt")
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error("sem video"))))
      .then((b64) => {
        if (cancelado) return;
        const bin = atob(b64.trim());
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        url = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
        setSrc(url);
      })
      .catch(() => {});
    return () => {
      cancelado = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  useEffect(() => {
    if (src && ref.current) {
      ref.current.play().catch(() => {});
    }
  }, [src]);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-full bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)] ring-1 ring-[#c9b98f]/35">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/previa-saldanhas/pizza-poster.svg"
        alt="Pizza de calabresa da Saldanha's vista de cima"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {src && (
        <video
          ref={ref}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          aria-label="Animação 3D de pizza de calabresa girando"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_60px_rgba(0,0,0,0.55)]"
      />
    </div>
  );
}

type Tamanho = "broto" | "grande";
type Entrega = "entrega" | "retirada";
type Pagamento = "pix" | "credito" | "dinheiro-entrega" | "cartao-entrega";

function MontarPedido({
  item,
  onFechar,
}: {
  item: ItemCardapio;
  onFechar: () => void;
}) {
  const [tamanho, setTamanho] = useState<Tamanho>("grande");
  const [meioAMeio, setMeioAMeio] = useState(false);
  const [segundo, setSegundo] = useState<ItemCardapio | null>(null);
  const [buscaSegundo, setBuscaSegundo] = useState("");
  const [borda, setBorda] = useState(false);
  const [qtd, setQtd] = useState(1);
  const [obs, setObs] = useState("");
  const [nome, setNome] = useState("");
  const [entrega, setEntrega] = useState<Entrega>("entrega");
  const [endereco, setEndereco] = useState("");
  const [referencia, setReferencia] = useState("");
  const [pagamento, setPagamento] = useState<Pagamento | null>(null);
  const [trocoPara, setTrocoPara] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onFechar();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onFechar]);

  const precoBase = item.modulo[tamanho];
  const precoSegundo = segundo ? segundo.modulo[tamanho] : 0;
  const precoUnit = meioAMeio && segundo ? Math.max(precoBase, precoSegundo) : precoBase;
  const total = precoUnit * qtd;
  const trocoValor = parseFloat(trocoPara.replace(/\./g, "").replace(",", "."));
  const falta =
    meioAMeio && !segundo
      ? "Escolha o segundo sabor"
      : !nome.trim()
        ? "Informe seu nome"
        : entrega === "entrega" && !endereco.trim()
          ? "Informe o endereço de entrega"
          : !pagamento
            ? "Escolha a forma de pagamento"
            : null;
  const podePedir = !falta;

  const opcoesSegundo = useMemo(() => {
    const q = norm(buscaSegundo.trim());
    return todosSabores.filter(
      (s) =>
        s.nome !== item.nome &&
        (!q || norm(`${s.nome} ${s.ingredientes}`).includes(q))
    );
  }, [buscaSegundo, item.nome]);

  const pagamentoTexto =
    pagamento === "pix"
      ? "Pix"
      : pagamento === "credito"
        ? "Cartão de crédito"
        : pagamento === "cartao-entrega"
          ? entrega === "entrega"
            ? "Cartão na entrega"
            : "Cartão na retirada"
          : pagamento === "dinheiro-entrega"
            ? Number.isFinite(trocoValor) && trocoValor > 0
              ? `${entrega === "entrega" ? "Dinheiro na entrega" : "Dinheiro na retirada"} (troco para ${brl(trocoValor)})`
              : `${entrega === "entrega" ? "Dinheiro na entrega" : "Dinheiro na retirada"} (sem troco)`
            : "";

  const mensagem = [
    "Olá, Saldanha's! Quero fazer um pedido pelo site:",
    "",
    nome.trim() ? `👤 Nome: ${nome.trim()}` : null,
    meioAMeio && segundo
      ? `🍕 ${qtd}x Pizza ${tamanho === "broto" ? "Broto (4 pedaços)" : "Grande (8 pedaços)"} meio a meio: ½ ${item.nome} + ½ ${segundo.nome}`
      : `🍕 ${qtd}x Pizza ${tamanho === "broto" ? "Broto (4 pedaços)" : "Grande (8 pedaços)"} de ${item.nome}`,
    borda ? "🧀 Com borda recheada (confirmar valor, por favor)" : null,
    obs.trim() ? `📝 Obs.: ${obs.trim()}` : null,
    "",
    entrega === "entrega"
      ? `🚚 Entrega: ${endereco.trim()}${referencia.trim() ? ` (ref.: ${referencia.trim()})` : ""}`
      : "🏪 Retirada no local: Av. Padre Anchieta, 1.896, loja 3, Stella Maris",
    pagamentoTexto ? `💳 Pagamento: ${pagamentoTexto}` : null,
    "",
    `Total estimado: ${brl(total)}${borda ? " + borda recheada a confirmar" : ""}${entrega === "entrega" ? " + taxa de entrega a confirmar" : ""}`,
    entrega === "entrega"
      ? "Pode me confirmar o pedido, a taxa e o tempo de entrega?"
      : "Pode me confirmar o pedido e o tempo para retirada?",
  ]
    .filter(Boolean)
    .join("\n");

  const opcaoBtn = (ativo: boolean) =>
    `flex-1 border px-4 py-3 text-left transition ${
      ativo
        ? "border-[#8c1d18] bg-[#8c1d18] text-[#f7efe0]"
        : "border-[#12291c]/25 bg-white/60 text-[#1c2a20] hover:border-[#8c1d18]"
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Montar pedido: pizza ${item.nome}`}
      onClick={onFechar}
    >
      <div
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto bg-[#fbf6ea] text-[#1c2a20] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#12291c]/10 bg-[#fbf6ea] px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8c1d18]">
              {item.modulo.titulo} · Montar pedido
            </p>
            <h3 className={`${display.className} mt-1 text-3xl font-semibold uppercase leading-none`}>
              {item.nome}
            </h3>
            <p className="mt-1.5 text-sm text-[#5a665c]">{item.ingredientes}</p>
          </div>
          <button
            onClick={onFechar}
            aria-label="Fechar"
            className="shrink-0 border border-[#12291c]/25 p-2 transition hover:bg-[#12291c] hover:text-[#f7efe0]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-7 px-6 py-6">
          <section>
            <h4 className={`${display.className} text-lg font-semibold uppercase tracking-wide`}>
              Tamanho
            </h4>
            <div className="mt-3 flex gap-3">
              <button className={opcaoBtn(tamanho === "broto")} onClick={() => setTamanho("broto")}>
                <span className={`${display.className} block text-xl font-semibold uppercase`}>Broto</span>
                <span className="text-sm opacity-80">4 pedaços · {brl(item.modulo.broto)}</span>
              </button>
              <button className={opcaoBtn(tamanho === "grande")} onClick={() => setTamanho("grande")}>
                <span className={`${display.className} block text-xl font-semibold uppercase`}>Grande</span>
                <span className="text-sm opacity-80">8 pedaços · {brl(item.modulo.grande)}</span>
              </button>
            </div>
          </section>

          <section>
            <h4 className={`${display.className} text-lg font-semibold uppercase tracking-wide`}>
              Inteira ou meio a meio?
            </h4>
            <div className="mt-3 flex gap-3">
              <button
                className={opcaoBtn(!meioAMeio)}
                onClick={() => {
                  setMeioAMeio(false);
                  setSegundo(null);
                }}
              >
                <span className={`${display.className} block text-xl font-semibold uppercase`}>Inteira</span>
                <span className="text-sm opacity-80">Só {item.nome}</span>
              </button>
              <button className={opcaoBtn(meioAMeio)} onClick={() => setMeioAMeio(true)}>
                <span className={`${display.className} block text-xl font-semibold uppercase`}>Meio a meio</span>
                <span className="text-sm opacity-80">Dois sabores, pelo maior valor</span>
              </button>
            </div>

            {meioAMeio && (
              <div className="mt-4 border border-[#12291c]/15 bg-white/70 p-4">
                <p className="text-sm font-semibold">
                  Segundo sabor {segundo && <span className="text-[#8c1d18]">— ½ {segundo.nome}</span>}
                </p>
                <label className="mt-3 flex items-center gap-2 border border-[#12291c]/20 bg-white px-3 py-2.5">
                  <Search className="h-4 w-4 shrink-0 text-[#5a665c]" />
                  <input
                    value={buscaSegundo}
                    onChange={(e) => setBuscaSegundo(e.target.value)}
                    placeholder="Buscar sabor ou ingrediente…"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[#8a968c]"
                  />
                </label>
                <ul className="mt-3 max-h-52 divide-y divide-[#12291c]/10 overflow-y-auto">
                  {opcoesSegundo.map((s) => (
                    <li key={`${s.modulo.id}-${s.nome}`}>
                      <button
                        onClick={() => setSegundo(s)}
                        className={`flex w-full items-center justify-between gap-3 px-2 py-2.5 text-left transition hover:bg-[#f3ead9] ${
                          segundo?.nome === s.nome ? "bg-[#f3ead9]" : ""
                        }`}
                      >
                        <span>
                          <span className={`${display.className} block font-medium uppercase tracking-wide`}>
                            {s.nome}
                          </span>
                          <span className="block text-xs text-[#5a665c]">
                            {s.modulo.titulo} · {s.ingredientes}
                          </span>
                        </span>
                        <span className="shrink-0 text-sm font-semibold text-[#8c1d18]">
                          {brl(s.modulo[tamanho])}
                        </span>
                      </button>
                    </li>
                  ))}
                  {opcoesSegundo.length === 0 && (
                    <li className="px-2 py-4 text-sm text-[#5a665c]">
                      Nenhum sabor encontrado para essa busca.
                    </li>
                  )}
                </ul>
              </div>
            )}
          </section>

          <section>
            <label className="flex cursor-pointer items-start gap-3 border border-[#12291c]/20 bg-white/60 px-4 py-3.5">
              <input
                type="checkbox"
                checked={borda}
                onChange={(e) => setBorda(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#8c1d18]"
              />
              <span>
                <span className={`${display.className} block text-lg font-semibold uppercase tracking-wide`}>
                  Borda recheada
                </span>
                <span className="text-sm text-[#5a665c]">
                  Valor a consultar no WhatsApp — a gente confirma com você antes de fechar.
                </span>
              </span>
            </label>
          </section>

          <section className="flex items-center justify-between gap-4">
            <h4 className={`${display.className} text-lg font-semibold uppercase tracking-wide`}>
              Quantidade
            </h4>
            <div className="flex items-center border border-[#12291c]/25">
              <button
                aria-label="Diminuir quantidade"
                onClick={() => setQtd(Math.max(1, qtd - 1))}
                className="p-3 transition hover:bg-[#f3ead9]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className={`${display.className} w-10 text-center text-xl font-semibold`}>{qtd}</span>
              <button
                aria-label="Aumentar quantidade"
                onClick={() => setQtd(Math.min(20, qtd + 1))}
                className="p-3 transition hover:bg-[#f3ead9]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </section>

          <section>
            <h4 className={`${display.className} text-lg font-semibold uppercase tracking-wide`}>
              Seus dados
            </h4>
            <label className="mt-3 flex items-center gap-2 border border-[#12291c]/20 bg-white px-3 py-2.5">
              <User className="h-4 w-4 shrink-0 text-[#5a665c]" />
              <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome"
                autoComplete="name"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#8a968c]"
              />
            </label>
            <div className="mt-3 flex gap-3">
              <button className={opcaoBtn(entrega === "entrega")} onClick={() => setEntrega("entrega")}>
                <span className={`${display.className} flex items-center gap-2 text-xl font-semibold uppercase`}>
                  <Bike className="h-5 w-5" /> Entrega
                </span>
                <span className="text-sm opacity-80">Receber em casa</span>
              </button>
              <button className={opcaoBtn(entrega === "retirada")} onClick={() => setEntrega("retirada")}>
                <span className={`${display.className} flex items-center gap-2 text-xl font-semibold uppercase`}>
                  <Store className="h-5 w-5" /> Retirada
                </span>
                <span className="text-sm opacity-80">Buscar na pizzaria</span>
              </button>
            </div>
            {entrega === "entrega" ? (
              <div className="mt-3 space-y-3">
                <label className="flex items-center gap-2 border border-[#12291c]/20 bg-white px-3 py-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#5a665c]" />
                  <input
                    value={endereco}
                    onChange={(e) => setEndereco(e.target.value)}
                    placeholder="Endereço de entrega: rua, número e bairro"
                    autoComplete="street-address"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[#8a968c]"
                  />
                </label>
                <input
                  value={referencia}
                  onChange={(e) => setReferencia(e.target.value)}
                  placeholder="Ponto de referência (opcional)"
                  className="w-full border border-[#12291c]/20 bg-white px-3 py-2.5 text-sm outline-none placeholder:text-[#8a968c] focus:border-[#8c1d18]"
                />
                <p className="text-xs text-[#5a665c]">
                  Taxa de entrega confirmada no WhatsApp.
                </p>
              </div>
            ) : (
              <p className="mt-3 flex items-center gap-2 text-sm text-[#5a665c]">
                <MapPin className="h-4 w-4 shrink-0" />
                Av. Padre Anchieta, 1.896, loja 3 — Stella Maris, Peruíbe
              </p>
            )}
          </section>

          <section>
            <h4 className={`${display.className} text-lg font-semibold uppercase tracking-wide`}>
              Forma de pagamento
            </h4>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button className={opcaoBtn(pagamento === "pix")} onClick={() => setPagamento("pix")}>
                <span className={`${display.className} flex items-center gap-2 text-xl font-semibold uppercase`}>
                  <QrCode className="h-5 w-5" /> Pix
                </span>
                <span className="text-sm opacity-80">Chave no WhatsApp</span>
              </button>
              <button className={opcaoBtn(pagamento === "credito")} onClick={() => setPagamento("credito")}>
                <span className={`${display.className} flex items-center gap-2 text-xl font-semibold uppercase`}>
                  <CreditCard className="h-5 w-5" /> Crédito
                </span>
                <span className="text-sm opacity-80">Cartão de crédito</span>
              </button>
              <button
                className={opcaoBtn(pagamento === "dinheiro-entrega")}
                onClick={() => setPagamento("dinheiro-entrega")}
              >
                <span className={`${display.className} flex items-center gap-2 text-xl font-semibold uppercase`}>
                  <Banknote className="h-5 w-5" /> Dinheiro
                </span>
                <span className="text-sm opacity-80">
                  {entrega === "entrega" ? "Na entrega, com troco" : "Na retirada, com troco"}
                </span>
              </button>
              <button
                className={opcaoBtn(pagamento === "cartao-entrega")}
                onClick={() => setPagamento("cartao-entrega")}
              >
                <span className={`${display.className} flex items-center gap-2 text-xl font-semibold uppercase`}>
                  <CreditCard className="h-5 w-5" /> Cartão
                </span>
                <span className="text-sm opacity-80">
                  {entrega === "entrega" ? "Na entrega" : "Na retirada"}
                </span>
              </button>
            </div>
            {pagamento === "dinheiro-entrega" && (
              <label className="mt-3 flex items-center gap-2 border border-[#12291c]/20 bg-white px-3 py-2.5">
                <Banknote className="h-4 w-4 shrink-0 text-[#5a665c]" />
                <input
                  value={trocoPara}
                  onChange={(e) => setTrocoPara(e.target.value)}
                  placeholder="Troco para quanto? Ex.: 100 (deixe vazio se não precisar)"
                  inputMode="decimal"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-[#8a968c]"
                />
              </label>
            )}
          </section>

          <section>
            <h4 className={`${display.className} text-lg font-semibold uppercase tracking-wide`}>
              Observação <span className="text-sm normal-case text-[#5a665c]">(opcional)</span>
            </h4>
            <textarea
              value={obs}
              onChange={(e) => setObs(e.target.value)}
              rows={2}
              placeholder="Ex.: sem cebola, ponto da massa…"
              className="mt-3 w-full border border-[#12291c]/20 bg-white px-3 py-2.5 text-sm outline-none placeholder:text-[#8a968c] focus:border-[#8c1d18]"
            />
          </section>
        </div>

        <div className="sticky bottom-0 border-t border-[#12291c]/10 bg-[#fbf6ea] px-6 py-5">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#5a665c]">
              Total estimado
            </span>
            <span className={`${display.className} text-3xl font-semibold text-[#8c1d18]`}>
              {brl(total)}
            </span>
          </div>
          {(borda || entrega === "entrega") && (
            <p className="mt-1 text-right text-xs text-[#5a665c]">
              {[
                borda ? "borda recheada" : null,
                entrega === "entrega" ? "taxa de entrega" : null,
              ]
                .filter(Boolean)
                .join(" e ")}{" "}
              a confirmar no WhatsApp
            </p>
          )}
          <a
            href={podePedir ? wa(mensagem) : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!podePedir}
            onClick={(e) => {
              if (!podePedir) e.preventDefault();
            }}
            className={`mt-4 flex items-center justify-center gap-2 px-6 py-4 font-semibold text-[#f7efe0] transition ${
              podePedir ? "bg-[#8c1d18] hover:bg-[#a3241d]" : "cursor-not-allowed bg-[#8c1d18]/40"
            }`}
          >
            <MessageCircle className="h-5 w-5" />
            {podePedir ? "Pedir pelo WhatsApp" : falta}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function SaldanhasClient() {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState<string>("todas");
  const [selecionado, setSelecionado] = useState<ItemCardapio | null>(null);

  const modulosFiltrados = useMemo(() => {
    const q = norm(busca.trim());
    return modulos
      .filter((m) => categoria === "todas" || m.id === categoria)
      .map((m) => ({
        modulo: m,
        sabores: m.sabores.filter(
          (s) => !q || norm(`${s.nome} ${s.ingredientes} ${m.titulo}`).includes(q)
        ),
      }))
      .filter((g) => g.sabores.length > 0);
  }, [busca, categoria]);

  const totalResultados = modulosFiltrados.reduce((n, g) => n + g.sabores.length, 0);

  return (
    <main className="min-h-screen bg-[#070d09] text-[#f3ead9] antialiased selection:bg-[#8c1d18] selection:text-[#f7efe0]">
      <div className="border-b border-white/10 bg-black px-5 py-2 text-center text-[11px] tracking-wide text-[#9db3a4]">
        Prévia demonstrativa criada pela CodeChain para a Saldanha&apos;s Pizzaria
        — cardápio e preços do material enviado pela pizzaria.
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070d09]/92 backdrop-blur-md">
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
            <a href="#cardapio" className="transition hover:text-white">Cardápio</a>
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

      {/* ABERTURA */}
      <section id="inicio" className="relative overflow-hidden bg-black">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 72% 42%, rgba(140,29,24,0.28), transparent 70%), radial-gradient(ellipse 55% 45% at 18% 85%, rgba(18,41,28,0.9), transparent 70%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-2 lg:pb-28 lg:pt-20">
          <div className="order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 border border-[#c9b98f]/45 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#e8dcc0]">
                <MapPin className="h-3.5 w-3.5" /> Delivery em Peruíbe
              </span>
              <span className="flex items-center gap-2 border border-white/25 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f3ead9]">
                <Sparkles className="h-3.5 w-3.5 text-[#e8dcc0]" /> Promoções a partir de R$ 23,00
              </span>
            </div>

            <p className={`${serif.className} mt-10 text-3xl italic text-[#e8dcc0] sm:text-4xl`}>
              Saldanha&apos;s
            </p>
            <h1 className={`${display.className} mt-2 font-semibold uppercase leading-[0.92] tracking-tight`}>
              <span className="block text-6xl text-[#f7efe0] sm:text-7xl lg:text-8xl">Puxou,</span>
              <span
                className="block text-6xl text-transparent sm:text-7xl lg:text-8xl"
                style={{ WebkitTextStroke: "2px rgba(201,185,143,0.95)" }}
              >
                esticou.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#e6dcc4]">
              Escolha um sabor, ou dois, meio a meio. São 40 sabores do
              cardápio da casa, todos com molho de tomate, azeitonas e
              orégano — monte do seu jeito e peça direto pelo WhatsApp.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={CTA_PEDIR}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 bg-[#8c1d18] px-8 py-4 font-semibold text-[#f7efe0] transition hover:bg-[#a3241d]"
              >
                <MessageCircle className="h-5 w-5" />
                Pedir agora
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#cardapio"
                className="border border-[#f3ead9]/45 bg-white/5 px-8 py-4 font-semibold text-[#f7efe0] transition hover:border-[#f3ead9] hover:bg-white/10"
              >
                Ver cardápio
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

          <div className="order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:max-w-[520px]">
            <PizzaVideo />
            <p className="mt-4 text-center text-xs uppercase tracking-[0.3em] text-[#9db3a4]">
              Calabresa da casa · imagem ilustrativa
            </p>
          </div>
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
          <span className="hidden sm:inline">Meio a meio pelo maior valor</span>
        </div>
      </section>

      {/* CARDÁPIO */}
      <section id="cardapio" className="scroll-mt-24 bg-[#f3ead9] text-[#1c2a20]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-[#8c1d18]">
            <ChefHat className="h-4 w-4" /> Cardápio completo
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${display.className} max-w-2xl text-5xl font-semibold uppercase leading-[1.02] sm:text-7xl`}>
              Escolha, monte, <span className="text-[#8c1d18]">peça.</span>
            </h2>
            <p className="max-w-sm leading-relaxed text-[#45534a]">
              Toque em um sabor para montar o pedido: tamanho, meio a meio,
              borda recheada e total calculado antes de chamar no WhatsApp.
            </p>
          </div>

          <div className="sticky top-[76px] z-30 mt-12 border border-[#12291c]/15 bg-[#fbf6ea]/95 p-4 shadow-[0_18px_50px_-30px_rgba(18,41,28,0.5)] backdrop-blur-md">
            <label className="flex items-center gap-3 border border-[#12291c]/20 bg-white px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-[#8c1d18]" />
              <input
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar sabor ou ingrediente… ex.: calabresa, bacon, chocolate"
                className="w-full bg-transparent outline-none placeholder:text-[#8a968c]"
                aria-label="Buscar sabor ou ingrediente"
              />
              {busca && (
                <button
                  onClick={() => setBusca("")}
                  aria-label="Limpar busca"
                  className="shrink-0 text-[#5a665c] transition hover:text-[#8c1d18]"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </label>
            <div className="mt-3 flex flex-wrap gap-2">
              {[{ id: "todas", titulo: "Todas" }, ...modulos].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategoria(c.id)}
                  className={`border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    categoria === c.id
                      ? "border-[#12291c] bg-[#12291c] text-[#f7efe0]"
                      : "border-[#12291c]/25 bg-white/60 text-[#1c2a20] hover:border-[#12291c]"
                  }`}
                >
                  {c.titulo}
                </button>
              ))}
            </div>
          </div>

          {(busca || categoria !== "todas") && (
            <p className="mt-6 text-sm text-[#5a665c]" aria-live="polite">
              {totalResultados}{" "}
              {totalResultados === 1 ? "sabor encontrado" : "sabores encontrados"}
              {busca && (
                <>
                  {" "}
                  para <strong className="text-[#1c2a20]">“{busca}”</strong>
                </>
              )}
              .
            </p>
          )}

          <div className="mt-10 space-y-14">
            {modulosFiltrados.map(({ modulo, sabores }) => (
              <article key={modulo.id} id={modulo.id} className="scroll-mt-48">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#12291c] pb-4">
                  <h3 className={`${display.className} text-4xl font-semibold uppercase tracking-wide sm:text-5xl`}>
                    {modulo.titulo}
                    {modulo.destaque && (
                      <span className="ml-3 align-middle text-sm font-semibold uppercase tracking-[0.25em] text-[#8c1d18]">
                        ★ promoção
                      </span>
                    )}
                  </h3>
                  <div className="flex gap-2">
                    <span className="bg-[#8c1d18] px-3 py-1.5 text-[#f7efe0]">
                      <span className="mr-2 text-[10px] font-semibold uppercase tracking-[0.22em] opacity-80">
                        Broto
                      </span>
                      <span className={`${display.className} text-lg font-semibold`}>{brl(modulo.broto)}</span>
                    </span>
                    <span className="bg-[#12291c] px-3 py-1.5 text-[#f7efe0]">
                      <span className="mr-2 text-[10px] font-semibold uppercase tracking-[0.22em] opacity-80">
                        Grande
                      </span>
                      <span className={`${display.className} text-lg font-semibold`}>{brl(modulo.grande)}</span>
                    </span>
                  </div>
                </div>

                <ul className="mt-2 grid gap-x-10 md:grid-cols-2">
                  {sabores.map((s) => (
                    <li key={s.nome} className="border-b border-[#12291c]/10">
                      <button
                        onClick={() => setSelecionado({ ...s, modulo })}
                        className="group flex w-full items-center justify-between gap-4 py-4 text-left"
                        aria-label={`Montar pedido da pizza ${s.nome}`}
                      >
                        <span className="min-w-0">
                          <span className={`${display.className} block text-xl font-medium uppercase tracking-wide transition group-hover:text-[#8c1d18]`}>
                            <span className="mr-2 text-[#b3392f]">★</span>
                            {s.nome}
                          </span>
                          <span className="mt-0.5 block text-sm leading-relaxed text-[#5a665c]">
                            {s.ingredientes}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5 border border-[#12291c]/30 px-3 py-2 text-xs font-semibold uppercase tracking-wider transition group-hover:border-[#8c1d18] group-hover:bg-[#8c1d18] group-hover:text-[#f7efe0]">
                          <Plus className="h-3.5 w-3.5" /> Montar
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            {modulosFiltrados.length === 0 && (
              <div className="border border-dashed border-[#12291c]/30 bg-[#fbf6ea] px-6 py-14 text-center">
                <p className={`${display.className} text-3xl font-semibold uppercase`}>
                  Nenhum sabor por aqui
                </p>
                <p className="mx-auto mt-3 max-w-md text-[#5a665c]">
                  Não achamos “{busca}” no cardápio. Tente outro ingrediente ou
                  limpe a busca para ver os 40 sabores.
                </p>
                <button
                  onClick={() => {
                    setBusca("");
                    setCategoria("todas");
                  }}
                  className="mt-6 bg-[#12291c] px-6 py-3 font-semibold text-[#f7efe0] transition hover:bg-[#8c1d18]"
                >
                  Ver cardápio completo
                </button>
              </div>
            )}
          </div>

          <p className={`${serif.className} mt-14 text-center text-2xl italic text-[#45534a]`}>
            Todas as pizzas acompanham molho de tomate, azeitonas e orégano.
          </p>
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
              titulo: "Escolha e monte",
              texto:
                "Busque pelo sabor ou ingrediente, toque no sabor e monte: broto ou grande, inteira ou meio a meio, com ou sem borda recheada.",
            },
            {
              n: "02",
              titulo: "Confira o total",
              texto:
                "O valor é calculado na hora — meio a meio vale pelo sabor de maior preço. A borda recheada é confirmada no WhatsApp.",
            },
            {
              n: "03",
              titulo: "Confirme no WhatsApp",
              texto:
                "Preencha nome, endereço de entrega e forma de pagamento na montagem: o pedido abre pronto na conversa, com sabor, total e pagamento.",
            },
          ].map((p) => (
            <article key={p.n} className="bg-[#070d09] p-8 sm:p-10">
              <p
                className={`${display.className} text-5xl font-semibold text-transparent`}
                style={{ WebkitTextStroke: "1.5px rgba(201,185,143,0.85)" }}
              >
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
            href="#cardapio"
            className="group flex items-center gap-3 bg-[#f3ead9] px-8 py-4 font-semibold text-[#12291c] transition hover:bg-white"
          >
            <Bike className="h-5 w-5" />
            Montar meu pedido
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="text-sm text-[#9db3a4]">
            WhatsApp (13) 99722-5046 · também (13) 99660-0097
          </p>
        </div>
      </section>

      {/* LOCALIZAÇÃO */}
      <section id="localizacao" className="scroll-mt-24 border-t border-white/10 bg-black">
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
      <section className="relative overflow-hidden border-t border-white/10 bg-black">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 115%, rgba(140,29,24,0.35), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-24 text-center sm:px-8 sm:py-32">
          <p className={`${serif.className} text-2xl italic text-[#e8dcc0]`}>Bateu a fome?</p>
          <h2 className={`${display.className} mx-auto mt-3 max-w-3xl text-5xl font-semibold uppercase leading-[1.02] sm:text-7xl`}>
            Puxou, esticou, <span className="text-[#8fae99]">pediu.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#cfe0d4]">
            Promoções a partir de R$ 23,00 no broto e R$ 40,00 na grande.
            Monte a sua e chama no WhatsApp.
          </p>
          <a
            href="#cardapio"
            className="group mt-10 inline-flex items-center gap-3 bg-[#8c1d18] px-10 py-4 text-base font-semibold text-[#f7efe0] transition hover:bg-[#a3241d]"
          >
            <MessageCircle className="h-5 w-5" />
            Ver cardápio e pedir
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-5 text-sm text-[#9db3a4]">
            (13) 99722-5046 · (13) 99660-0097 — atendimento em Peruíbe
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black">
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
            Av. Padre Anchieta, 1.896, loja 3 — Stella Maris, Peruíbe/SP ·
            WhatsApp (13) 99722-5046 e (13) 99660-0097
          </p>
        </div>
        <div className="border-t border-white/5 px-5 py-4 text-center text-[11px] tracking-wide text-[#6f8577]">
          Prévia demonstrativa criada pela CodeChain para a Saldanha&apos;s
          Pizzaria. Horários, taxa de entrega e demais informações serão
          confirmados com a pizzaria no site final.
        </div>
      </footer>

      {!selecionado && (
        <>
          <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#070d09]/95 p-3 backdrop-blur-md sm:hidden">
            <a
              href="#cardapio"
              className="flex items-center justify-center gap-2 bg-[#8c1d18] py-3.5 font-semibold text-[#f7efe0]"
            >
              <MessageCircle className="h-5 w-5" /> Ver cardápio e pedir
            </a>
          </div>
          <div className="h-[68px] sm:hidden" aria-hidden />
        </>
      )}

      {selecionado && (
        <MontarPedido item={selecionado} onFechar={() => setSelecionado(null)} />
      )}
    </main>
  );
}
