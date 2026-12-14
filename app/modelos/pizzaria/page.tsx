import type { Metadata } from "next";
import { Pizza } from "lucide-react";
import ModeloSite from "@/components/modelos/ModeloSite";

export const metadata: Metadata = {
  title: "Modelo de site para pizzaria",
  description:
    "Modelo demonstrativo da CodeChain: site de pizzaria com cardápio, botão de pedido no WhatsApp e integração com CRM e automação.",
};

export default function ModeloPizzariaPage() {
  return (
    <ModeloSite
      data={{
        nicheLabel: "pizzaria",
        brand: "Pizzaria Bella Massa",
        brandMark: "B",
        eyebrow: "Pizzaria artesanal · Delivery e salão",
        headline: "Pizza de verdade,",
        headlineHighlight: "pedida em segundos.",
        subheadline:
          "Massa de fermentação lenta, ingredientes selecionados e pedido direto pelo WhatsApp, sem aplicativo e sem taxa escondida.",
        ctaLabel: "Pedir pelo WhatsApp",
        secondaryLabel: "Ver o cardápio",
        heroIcon: Pizza,
        heroCards: [
          { title: "Pedido em 1 toque", text: "Botão direto para o WhatsApp da pizzaria." },
          { title: "Cardápio sempre atual", text: "Sabores e preços que você edita quando quiser." },
          { title: "Aparece no Google", text: "Quem busca pizza na região encontra você." },
        ],
        highlights: [
          {
            title: "Forno a lenha",
            text: "Borda crocante, molho de tomate fresco e aquele cheiro que chama o bairro inteiro.",
          },
          {
            title: "Delivery rápido",
            text: "Pedido confirmado na hora, com previsão de entrega direto na conversa.",
          },
          {
            title: "Salão para a família",
            text: "Ambiente aconchegante para aniversário, encontro e pizza de domingo.",
          },
        ],
        menuTitle: "Cardápio da casa",
        menuSubtitle:
          "Os sabores mais pedidos, com preço na tela. No seu site, entra o seu cardápio completo, com fotos reais das suas pizzas.",
        items: [
          {
            name: "Margherita",
            description: "Molho de tomate, muçarela de búfala, manjericão fresco e azeite.",
            price: "R$ 54",
            tag: "Clássica",
          },
          {
            name: "Calabresa artesanal",
            description: "Calabresa fatiada, cebola roxa, muçarela e orégano.",
            price: "R$ 58",
            tag: "Mais pedida",
          },
          {
            name: "Quatro queijos",
            description: "Muçarela, gorgonzola, parmesão e catupiry original.",
            price: "R$ 64",
          },
          {
            name: "Portuguesa",
            description: "Presunto, ovo, cebola, ervilha, azeitona e muçarela.",
            price: "R$ 59",
          },
          {
            name: "Frango com catupiry",
            description: "Frango desfiado temperado, catupiry e milho verde.",
            price: "R$ 57",
          },
          {
            name: "Chocolate com morango",
            description: "Pizza doce de chocolate meio amargo com morangos frescos.",
            price: "R$ 49",
            tag: "Sobremesa",
          },
        ],
        stepsTitle: "Pedir é simples assim",
        steps: [
          { title: "Escolha o sabor", text: "Veja o cardápio com preço e monte seu pedido." },
          { title: "Toque no botão", text: "A conversa abre direto no WhatsApp da pizzaria." },
          { title: "Receba em casa", text: "Confirmação e previsão de entrega na mesma conversa." },
        ],
        integrationText:
          "A CodeChain integra o site ao seu fluxo de pedidos: CRM para organizar os clientes, automação no WhatsApp para responder dúvidas repetidas e confirmar pedidos, e tudo conectado sem copia e cola no horário de pico.",
        finalTitle: "Sua pizzaria merece um site assim.",
        theme: {
          bg: "#170B06",
          surface: "#241209",
          text: "#FFF6EC",
          muted: "#D8BBA6",
          accent: "#FF7A29",
          accent2: "#E63B2E",
          onAccent: "#FFF6EC",
          border: "#3D2010",
        },
      }}
    />
  );
}
