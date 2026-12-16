import type { Metadata } from "next";
import { Dumbbell } from "lucide-react";
import ModeloSite from "@/components/modelos/ModeloSite";

export const metadata: Metadata = {
  title: "Impacto Fitness Academia — Peruíbe",
  description:
    "Prévia demonstrativa da CodeChain: como ficaria o site da Impacto Fitness Academia, em Peruíbe, com modalidades, planos ilustrativos e aula experimental pelo WhatsApp.",
  robots: { index: false, follow: false },
};

export default function PreviaImpactoFitnessPage() {
  return (
    <ModeloSite
      data={{
        nicheLabel: "academia",
        brand: "Impacto Fitness Academia",
        brandMark: "IF",
        eyebrow: "Peruíbe · Jardim Peruibe · Aula experimental",
        headline: "Treine com impacto,",
        headlineHighlight: "perto de você.",
        subheadline:
          "A Impacto Fitness Academia, no Jardim Peruibe, em Peruíbe, com estrutura completa, acompanhamento de perto e aula experimental para você conhecer sem compromisso.",
        ctaLabel: "Agendar aula experimental",
        secondaryLabel: "Ver modalidades e planos",
        heroIcon: Dumbbell,
        whatsappNumber: "5513997205327",
        whatsappMessage:
          "Olá! Vi o site da Impacto Fitness Academia e quero agendar uma aula experimental.",
        bannerText:
          "Prévia demonstrativa feita pela CodeChain para a Impacto Fitness Academia — valores ilustrativos, a confirmar.",
        footerText:
          "Prévia demonstrativa criada pela CodeChain para a Impacto Fitness Academia (Peruíbe). Modalidades, horários e preços exibidos são ilustrativos e serão ajustados com as informações reais da academia. No site final, os botões chamam direto no WhatsApp da Impacto Fitness.",
        heroCards: [
          { title: "Aula experimental", text: "Agende pelo WhatsApp e conheça a academia." },
          { title: "Planos claros", text: "Opções na tela, sem surpresa na matrícula." },
          { title: "Perto de você", text: "No Jardim Peruibe, em Peruíbe." },
        ],
        highlights: [
          {
            title: "Acompanhamento real",
            text: "Treino montado para o seu objetivo e ajustado conforme sua evolução.",
          },
          {
            title: "Horário que cabe na rotina",
            text: "Atendimento de segunda a sábado para você treinar no seu ritmo.",
          },
          {
            title: "Ambiente que motiva",
            text: "Comunidade que treina junto e puxa você nos dias difíceis.",
          },
        ],
        menuTitle: "Modalidades e planos",
        menuSubtitle:
          "Exemplo de como os planos da Impacto Fitness apareceriam no site, com preço na tela. Valores ilustrativos — no site final entram os planos, horários e fotos reais da academia.",
        items: [
          {
            name: "Musculação",
            description: "Área completa de pesos livres e máquinas, com treino personalizado.",
            price: "R$ 99/mês*",
            tag: "Mais procurada",
          },
          {
            name: "Treino funcional",
            description: "Aulas em grupo para condicionamento, força e queima calórica.",
            price: "R$ 109/mês*",
          },
          {
            name: "Plano anual",
            description: "Todas as modalidades com o melhor preço mensal do ano.",
            price: "R$ 79/mês*",
            tag: "Melhor custo",
          },
          {
            name: "Personal trainer",
            description: "Acompanhamento individual para resultado acelerado e seguro.",
            price: "Sob consulta",
          },
          {
            name: "Aula experimental",
            description: "Conheça a estrutura e treine uma vez sem compromisso.",
            price: "Grátis",
            tag: "Comece aqui",
          },
        ],
        stepsTitle: "Começar leva um minuto",
        steps: [
          { title: "Toque no botão", text: "A conversa abre direto no WhatsApp da Impacto Fitness." },
          { title: "Agende a aula experimental", text: "Escolha o horário que cabe na sua rotina." },
          { title: "Treine e decida", text: "Sem pressão: gostou, a gente monta seu plano." },
        ],
        integrationText:
          "Além do site, a CodeChain pode integrar a gestão da academia: CRM para acompanhar alunos e renovações, automação no WhatsApp para agendar aula experimental e lembrar vencimentos, sem perder aluno por esquecimento.",
        finalTitle: "Pronto para treinar na Impacto Fitness?",
        theme: {
          bg: "#0B0F07",
          surface: "#161D0E",
          text: "#F4FBEA",
          muted: "#A9BC93",
          accent: "#A3E635",
          accent2: "#22C55E",
          onAccent: "#131A05",
          border: "#2A3A18",
        },
      }}
    />
  );
}
