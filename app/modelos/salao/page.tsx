import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import ModeloSite from "@/components/modelos/ModeloSite";

export const metadata: Metadata = {
  title: "Modelo de site para salão de beleza",
  description:
    "Modelo demonstrativo da CodeChain: site de salão de beleza com serviços, agendamento pelo WhatsApp e integração com CRM e automação.",
};

export default function ModeloSalaoPage() {
  return (
    <ModeloSite
      data={{
        nicheLabel: "salão de beleza",
        brand: "Studio Beleza Viva",
        brandMark: "B",
        eyebrow: "Salão de beleza · Cabelo, unhas e estética",
        headline: "Sua beleza merece",
        headlineHighlight: "ser encontrada.",
        subheadline:
          "Serviços com preço na tela, agendamento em um toque pelo WhatsApp e suas melhores avaliações trabalhando por você, sem depender só do Instagram.",
        ctaLabel: "Agendar pelo WhatsApp",
        secondaryLabel: "Ver serviços",
        heroIcon: Sparkles,
        heroCards: [
          { title: "Agendamento em 1 toque", text: "Botão direto para o WhatsApp do salão." },
          { title: "Preço na tela", text: "Serviços e valores claros antes de chamar." },
          { title: "Aparece no Google", text: "Quem busca salão na região encontra você." },
        ],
        highlights: [
          {
            title: "Cabelo do seu jeito",
            text: "Corte, cor e tratamento pensados para o seu fio, com avaliação antes de começar.",
          },
          {
            title: "Unhas impecáveis",
            text: "Manicure, pedicure e alongamento com horário marcado, sem esperar vaga.",
          },
          {
            title: "Cliente que volta",
            text: "Lembrete de retorno e pacotes para manter o cuidado sempre em dia.",
          },
        ],
        menuTitle: "Serviços do salão",
        menuSubtitle:
          "Os serviços mais pedidos, com preço na tela. No seu site, entram seus serviços, sua equipe e suas fotos reais.",
        items: [
          { name: "Corte feminino", description: "Lavagem, corte e finalização com escova.", price: "R$ 80", tag: "Mais pedido" },
          { name: "Coloração completa", description: "Cor uniforme com tratamento de proteção dos fios.", price: "R$ 180" },
          { name: "Mechas / luzes", description: "Iluminação sob medida, com teste de mecha incluso.", price: "R$ 260" },
          { name: "Escova modeladora", description: "Modelagem com proteção térmica e brilho.", price: "R$ 60" },
          { name: "Manicure + pedicure", description: "Cutilagem, esmaltação e hidratação.", price: "R$ 55" },
          { name: "Reconstrução capilar", description: "Tratamento profundo para fios danificados.", price: "R$ 120", tag: "Tratamento" },
        ],
        stepsTitle: "Agendar é simples assim",
        steps: [
          { title: "Escolha o serviço", text: "Veja preços e monte seu momento." },
          { title: "Toque no botão", text: "A conversa abre direto no WhatsApp do salão." },
          { title: "Horário confirmado", text: "Confirmação na mesma conversa, sem ligação." },
        ],
        integrationText:
          "A CodeChain integra o site à rotina do salão: agenda organizada, CRM para lembrar a cliente de voltar e automação no WhatsApp para confirmar horário e responder preço e endereço sem travar quem está atendendo.",
        finalTitle: "Seu salão merece um site assim.",
        theme: {
          bg: "#160D12",
          surface: "#24141D",
          text: "#FFF5F8",
          muted: "#D9B4C4",
          accent: "#E87AA1",
          accent2: "#B84A74",
          onAccent: "#1D0A12",
          border: "#3A2230",
        },
      }}
    />
  );
}
