import type { Metadata } from "next";
import { UtensilsCrossed } from "lucide-react";
import ModeloSite from "@/components/modelos/ModeloSite";

export const metadata: Metadata = {
  title: "Modelo de site para restaurante",
  description:
    "Modelo demonstrativo da CodeChain: site de restaurante com cardápio, reserva e pedido pelo WhatsApp e integração com CRM e automação.",
};

export default function ModeloRestaurantePage() {
  return (
    <ModeloSite
      data={{
        nicheLabel: "restaurante",
        brand: "Bistrô Sabor da Casa",
        brandMark: "S",
        eyebrow: "Restaurante · Almoço, jantar e delivery",
        headline: "Comida boa merece",
        headlineHighlight: "ser encontrada.",
        subheadline:
          "Cardápio na tela, reserva em um toque e pedido direto pelo WhatsApp, sem depender só do Instagram para encher a casa.",
        ctaLabel: "Reservar pelo WhatsApp",
        secondaryLabel: "Ver o cardápio",
        heroIcon: UtensilsCrossed,
        heroCards: [
          { title: "Reserva em 1 toque", text: "Botão direto para o WhatsApp do restaurante." },
          { title: "Cardápio sempre atual", text: "Pratos e preços que você edita quando quiser." },
          { title: "Aparece no Google", text: "Quem busca onde comer na região encontra você." },
        ],
        highlights: [
          {
            title: "Prato do dia",
            text: "O especial da casa em destaque, atualizado sem precisar refazer arte toda semana.",
          },
          {
            title: "Delivery próprio",
            text: "Pedido confirmado na hora, sem pagar taxa de aplicativo em cada venda.",
          },
          {
            title: "Eventos e reservas",
            text: "Aniversário, confraternização e mesa para a família reservados pela conversa.",
          },
        ],
        menuTitle: "Cardápio da casa",
        menuSubtitle:
          "Os pratos mais pedidos, com preço na tela. No seu site, entra o seu cardápio completo, com fotos reais dos seus pratos.",
        items: [
          { name: "Filé ao molho madeira", description: "Filé mignon, arroz soltinho e fritas crocantes.", price: "R$ 68", tag: "Mais pedido" },
          { name: "Risoto de camarão", description: "Arroz arbóreo, camarões salteados e parmesão.", price: "R$ 74" },
          { name: "Frango grelhado da casa", description: "Peito grelhado, legumes na manteiga e purê.", price: "R$ 46" },
          { name: "Massa artesanal ao sugo", description: "Massa fresca, molho de tomate da casa e manjericão.", price: "R$ 52" },
          { name: "Salada completa", description: "Folhas frescas, frango desfiado, ovos e molho da casa.", price: "R$ 38" },
          { name: "Petit gâteau", description: "Bolinho quente de chocolate com sorvete de creme.", price: "R$ 28", tag: "Sobremesa" },
        ],
        stepsTitle: "Reservar é simples assim",
        steps: [
          { title: "Veja o cardápio", text: "Pratos com preço, sem precisar chamar no direct." },
          { title: "Toque no botão", text: "A conversa abre direto no WhatsApp do restaurante." },
          { title: "Mesa garantida", text: "Confirmação da reserva na mesma conversa." },
        ],
        integrationText:
          "A CodeChain integra o site ao seu atendimento: CRM para organizar reservas e clientes, automação no WhatsApp para responder cardápio, horário e endereço, e tudo conectado sem copia e cola no horário de pico.",
        finalTitle: "Seu restaurante merece um site assim.",
        theme: {
          bg: "#120D08",
          surface: "#1E160E",
          text: "#FFF8EE",
          muted: "#D9C4A8",
          accent: "#E8A33D",
          accent2: "#B85C2B",
          onAccent: "#1A1206",
          border: "#35261A",
        },
      }}
    />
  );
}
