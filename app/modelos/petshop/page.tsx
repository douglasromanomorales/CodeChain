import type { Metadata } from "next";
import { PawPrint } from "lucide-react";
import ModeloSite from "@/components/modelos/ModeloSite";

export const metadata: Metadata = {
  title: "Modelo de site para pet shop",
  description:
    "Modelo demonstrativo da CodeChain: site de pet shop com banho, tosa e clínica, agendamento pelo WhatsApp e integração com CRM e automação.",
};

export default function ModeloPetShopPage() {
  return (
    <ModeloSite
      data={{
        nicheLabel: "pet shop",
        brand: "Pet Shop Amigo Fiel",
        brandMark: "F",
        eyebrow: "Banho, tosa e clínica · Agendamento pelo WhatsApp",
        headline: "Seu pet cuidado",
        headlineHighlight: "como família.",
        subheadline:
          "Banho, tosa, clínica veterinária e lojinha completa em um só lugar, com agendamento direto pelo WhatsApp.",
        ctaLabel: "Agendar pelo WhatsApp",
        secondaryLabel: "Ver serviços",
        heroIcon: PawPrint,
        heroCards: [
          { title: "Agendamento rápido", text: "Horário de banho marcado pelo WhatsApp." },
          { title: "Aviso quando ficar pronto", text: "Você sabe a hora exata de buscar seu pet." },
          { title: "Aparece no Google", text: "Quem busca pet shop na região encontra você." },
        ],
        highlights: [
          {
            title: "Equipe que ama pet",
            text: "Profissionais treinados para lidar com cães e gatos de todos os temperamentos.",
          },
          {
            title: "Produtos de qualidade",
            text: "Shampoos e cuidados adequados para cada tipo de pelagem e pele.",
          },
          {
            title: "Tudo em um lugar só",
            text: "Banho, tosa, veterinária e ração sem precisar rodar a cidade.",
          },
        ],
        menuTitle: "Serviços",
        menuSubtitle:
          "Os cuidados que seu pet recebe aqui. No seu site, entram seus serviços, seus pacotes e suas fotos.",
        items: [
          {
            name: "Banho completo",
            description: "Banho com shampoo adequado, secagem, escovação e perfume.",
            price: "a partir de R$ 45",
            tag: "Mais pedido",
          },
          {
            name: "Tosa higiênica e na máquina",
            description: "Tosa no padrão da raça ou do jeito que você preferir.",
            price: "a partir de R$ 70",
          },
          {
            name: "Pacote mensal de banhos",
            description: "Banhos semanais com desconto para pet sempre cheiroso.",
            price: "R$ 149/mês",
            tag: "Economia",
          },
          {
            name: "Clínica veterinária",
            description: "Consultas, vacinas e exames com veterinário de confiança.",
          },
          {
            name: "Táxi pet",
            description: "Buscamos e levamos seu pet com segurança e conforto.",
          },
          {
            name: "Lojinha completa",
            description: "Rações, brinquedos, acessórios e medicamentos das melhores marcas.",
          },
        ],
        stepsTitle: "Agendar é simples",
        steps: [
          { title: "Toque no botão", text: "A conversa abre direto no WhatsApp do pet shop." },
          { title: "Escolha o horário", text: "Banho, tosa ou consulta no melhor dia para você." },
          { title: "Busque cheirosinho", text: "Aviso pelo WhatsApp quando seu pet estiver pronto." },
        ],
        integrationText:
          "A CodeChain integra o site à rotina do pet shop: agenda organizada, CRM com histórico de cada pet e automação no WhatsApp para confirmar horário, avisar quando ficar pronto e lembrar a próxima vacina.",
        finalTitle: "Seu pet shop merece um site assim.",
        theme: {
          bg: "#FFF8F0",
          surface: "#FFFFFF",
          text: "#33241A",
          muted: "#7A6252",
          accent: "#F0653A",
          accent2: "#0E9594",
          onAccent: "#FFFFFF",
          border: "#F0DFCE",
        },
      }}
    />
  );
}
