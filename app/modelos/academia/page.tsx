import type { Metadata } from "next";
import { Dumbbell } from "lucide-react";
import ModeloSite from "@/components/modelos/ModeloSite";

export const metadata: Metadata = {
  title: "Modelo de site para academia",
  description:
    "Modelo demonstrativo da CodeChain: site de academia com modalidades, planos ilustrativos, aula experimental pelo WhatsApp e integração com CRM e automação.",
};

export default function ModeloAcademiaPage() {
  return (
    <ModeloSite
      data={{
        nicheLabel: "academia",
        brand: "Academia Corpo Livre",
        brandMark: "C",
        eyebrow: "Musculação e lutas · Primeira aula grátis",
        headline: "O corpo que você quer",
        headlineHighlight: "começa hoje.",
        subheadline:
          "Estrutura completa, professores que acompanham de perto e aula experimental gratuita para você conhecer sem compromisso.",
        ctaLabel: "Agendar aula grátis",
        secondaryLabel: "Ver modalidades",
        heroIcon: Dumbbell,
        heroCards: [
          { title: "Aula experimental", text: "Agende pelo WhatsApp e treine sem pagar nada." },
          { title: "Planos claros", text: "Preços na tela, sem taxa escondida." },
          { title: "Aparece no Google", text: "Quem busca academia na região encontra você." },
        ],
        highlights: [
          {
            title: "Acompanhamento real",
            text: "Treino montado para o seu objetivo e ajustado conforme sua evolução.",
          },
          {
            title: "Horário estendido",
            text: "Aberta cedo e até tarde para caber na sua rotina, não o contrário.",
          },
          {
            title: "Ambiente que motiva",
            text: "Comunidade que treina junto e puxa você nos dias difíceis.",
          },
        ],
        menuTitle: "Modalidades e planos",
        menuSubtitle:
          "Tudo que a academia oferece, com preço na tela. No seu site, entram suas modalidades, seus horários e suas fotos.",
        items: [
          {
            name: "Musculação",
            description: "Área completa de pesos livres e máquinas, com treino personalizado.",
            price: "R$ 99/mês",
            tag: "Mais procurada",
          },
          {
            name: "Boxe",
            description: "Aulas de boxe para condicionamento, técnica e defesa pessoal.",
            price: "R$ 129/mês",
          },
          {
            name: "Funcional",
            description: "Treino em grupo de alta intensidade para queimar e fortalecer.",
            price: "R$ 109/mês",
          },
          {
            name: "Plano anual",
            description: "Todas as modalidades com o melhor preço mensal do ano.",
            price: "R$ 79/mês",
            tag: "Melhor custo",
          },
          {
            name: "Personal trainer",
            description: "Acompanhamento individual para resultado acelerado e seguro.",
            price: "Sob consulta",
          },
          {
            name: "Aula experimental",
            description: "Conheça a estrutura e treine uma vez sem pagar nada.",
            price: "Grátis",
            tag: "Comece aqui",
          },
        ],
        stepsTitle: "Começar leva um minuto",
        steps: [
          { title: "Toque no botão", text: "A conversa abre direto no WhatsApp da academia." },
          { title: "Agende a aula grátis", text: "Escolha o horário que cabe na sua rotina." },
          { title: "Treine e decida", text: "Sem pressão: gostou, a gente monta seu plano." },
        ],
        integrationText:
          "A CodeChain integra o site à gestão da academia: CRM para acompanhar alunos e renovações, automação no WhatsApp para agendar aula experimental e lembrar vencimentos, sem perder aluno por esquecimento.",
        finalTitle: "Sua academia merece um site assim.",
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
