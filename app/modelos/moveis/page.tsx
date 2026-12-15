import type { Metadata } from "next";
import { Sofa } from "lucide-react";
import ModeloSite from "@/components/modelos/ModeloSite";

export const metadata: Metadata = {
  title: "Modelo de site para loja de móveis",
  description:
    "Modelo demonstrativo da CodeChain: site de loja de móveis e colchões com catálogo, orçamento pelo WhatsApp e integração com CRM e automação.",
};

export default function ModeloMoveisPage() {
  return (
    <ModeloSite
      data={{
        nicheLabel: "loja de móveis",
        brand: "Casa Bela Móveis",
        brandMark: "C",
        eyebrow: "Móveis e colchões · Loja física e catálogo online",
        headline: "Sua casa nova",
        headlineHighlight: "começa aqui.",
        subheadline:
          "Catálogo com preço na tela e orçamento direto pelo WhatsApp, para o cliente chegar na loja já sabendo o que quer.",
        ctaLabel: "Pedir orçamento",
        secondaryLabel: "Ver o catálogo",
        heroIcon: Sofa,
        heroCards: [
          { title: "Orçamento em 1 toque", text: "Botão direto para o WhatsApp da loja." },
          { title: "Catálogo sempre atual", text: "Produtos e preços que você edita quando quiser." },
          { title: "Aparece no Google", text: "Quem busca móveis na região encontra você." },
        ],
        highlights: [
          {
            title: "Entrega e montagem",
            text: "Prazo e condições claros na página, sem o cliente precisar perguntar tudo no direct.",
          },
          {
            title: "Parcelamento facilitado",
            text: "Condições de pagamento em destaque para fechar a venda de ticket alto.",
          },
          {
            title: "Duas lojas, um catálogo",
            text: "O cliente vê o que tem em cada unidade e escolhe onde retirar.",
          },
        ],
        menuTitle: "Catálogo em destaque",
        menuSubtitle:
          "Os itens mais procurados, com preço na tela. No seu site, entra o seu catálogo completo, com fotos reais dos seus produtos.",
        items: [
          { name: "Sofá retrátil 3 lugares", description: "Tecido linho, assento retrátil e encosto reclinável.", price: "R$ 2.499", tag: "Mais vendido" },
          { name: "Colchão queen molas ensacadas", description: "Conforto firme, tecido antialérgico e garantia estendida.", price: "R$ 1.899" },
          { name: "Guarda-roupa 6 portas", description: "Espelho central, gavetas corrediças e amplo espaço interno.", price: "R$ 1.799" },
          { name: "Mesa de jantar 6 cadeiras", description: "Tampo de madeira maciça e cadeiras estofadas.", price: "R$ 1.599" },
          { name: "Cama box casal", description: "Base reforçada com baú organizador.", price: "R$ 1.299" },
          { name: "Painel para TV até 65\"", description: "Suporte incluso e nichos para aparelhos.", price: "R$ 699", tag: "Oferta" },
        ],
        stepsTitle: "Comprar é simples assim",
        steps: [
          { title: "Escolha no catálogo", text: "Veja produtos com preço antes de sair de casa." },
          { title: "Toque no botão", text: "A conversa abre direto no WhatsApp da loja." },
          { title: "Receba em casa", text: "Entrega e montagem combinadas na mesma conversa." },
        ],
        integrationText:
          "A CodeChain integra o site ao seu atendimento: CRM para organizar orçamentos e acompanhar quem pediu preço, automação no WhatsApp para responder dúvidas repetidas e tudo conectado sem perder cliente no direct.",
        finalTitle: "Sua loja merece um site assim.",
        theme: {
          bg: "#0E1210",
          surface: "#17201B",
          text: "#F4F7F2",
          muted: "#B9C6B4",
          accent: "#7FB069",
          accent2: "#386641",
          onAccent: "#0E1A10",
          border: "#26332A",
        },
      }}
    />
  );
}
