import type { Metadata } from "next";
import { Scissors } from "lucide-react";
import ModeloSite from "@/components/modelos/ModeloSite";

export const metadata: Metadata = {
  title: "Modelo de site para barbearia",
  description:
    "Modelo demonstrativo da CodeChain: site de barbearia com serviços, preços ilustrativos, agendamento pelo WhatsApp e integração com CRM e automação.",
};

export default function ModeloBarbeariaPage() {
  return (
    <ModeloSite
      data={{
        nicheLabel: "barbearia",
        brand: "Barbearia Navalha de Ouro",
        brandMark: "N",
        eyebrow: "Barbearia premium · Com ou sem hora marcada",
        headline: "Estilo não é detalhe.",
        headlineHighlight: "É assinatura.",
        subheadline:
          "Corte, barba e ritual completo com barbeiros especialistas. Agende pelo WhatsApp e chegue sem esperar.",
        ctaLabel: "Agendar horário",
        secondaryLabel: "Ver serviços",
        heroIcon: Scissors,
        heroCards: [
          { title: "Agendamento rápido", text: "Horário marcado direto pelo WhatsApp." },
          { title: "Preço na tela", text: "Serviços e valores claros, sem surpresa." },
          { title: "Aparece no Google", text: "Quem busca barbearia na cidade encontra você." },
        ],
        highlights: [
          {
            title: "Barbeiros especialistas",
            text: "Degradê, clássico ou autoral: cada corte pensado para o seu rosto e seu estilo.",
          },
          {
            title: "Ritual da barba",
            text: "Toalha quente, navalha e finalização com produtos premium.",
          },
          {
            title: "Ambiente que vira ponto",
            text: "Cerveja gelada, sinuca e aquele clima que faz o cliente voltar toda semana.",
          },
        ],
        menuTitle: "Serviços",
        menuSubtitle:
          "Tabela clara para o cliente decidir antes de chamar. No seu site, entram seus serviços, sua equipe e suas fotos.",
        items: [
          {
            name: "Corte degradê",
            description: "Degradê na máquina e tesoura, finalizado com pomada modeladora.",
            price: "R$ 45",
            tag: "Mais pedido",
          },
          {
            name: "Barba completa",
            description: "Desenho na navalha, toalha quente e óleo finalizador.",
            price: "R$ 40",
          },
          {
            name: "Corte + barba",
            description: "O combo completo para sair renovado em uma visita só.",
            price: "R$ 75",
            tag: "Combo",
          },
          {
            name: "Pezinho e acabamento",
            description: "Manutenção rápida do contorno entre um corte e outro.",
            price: "R$ 20",
          },
          {
            name: "Sobrancelha na navalha",
            description: "Desenho discreto e alinhado ao formato do rosto.",
            price: "R$ 25",
          },
          {
            name: "Plano mensal",
            description: "Cortes ilimitados no mês para quem mantém o estilo sempre em dia.",
            price: "R$ 119/mês",
            tag: "Assinatura",
          },
        ],
        stepsTitle: "Agendar leva um minuto",
        steps: [
          { title: "Escolha o serviço", text: "Veja preços e monte seu ritual." },
          { title: "Toque no botão", text: "A conversa abre direto no WhatsApp da barbearia." },
          { title: "Chegue e sente", text: "Horário confirmado, sem fila e sem espera." },
        ],
        integrationText:
          "A CodeChain integra o site à rotina da barbearia: agenda organizada, CRM para lembrar o cliente de voltar e automação no WhatsApp para confirmar horário sem travar a recepção.",
        finalTitle: "Sua barbearia merece um site assim.",
        theme: {
          bg: "#0D0B08",
          surface: "#1A1610",
          text: "#F7EFE0",
          muted: "#B8A888",
          accent: "#D9A441",
          accent2: "#8C5A1D",
          onAccent: "#171106",
          border: "#322818",
        },
      }}
    />
  );
}
