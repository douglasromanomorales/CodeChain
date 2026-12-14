import type { Metadata } from "next";
import { Wrench } from "lucide-react";
import ModeloSite from "@/components/modelos/ModeloSite";

export const metadata: Metadata = {
  title: "Modelo de site para oficina mecânica",
  description:
    "Modelo demonstrativo da CodeChain: site de oficina mecânica com serviços, orçamento pelo WhatsApp e integração com CRM e automação.",
};

export default function ModeloOficinaPage() {
  return (
    <ModeloSite
      data={{
        nicheLabel: "oficina mecânica",
        brand: "Oficina AutoPrime",
        brandMark: "A",
        eyebrow: "Mecânica e elétrica · Orçamento sem compromisso",
        headline: "Seu carro pronto,",
        headlineHighlight: "sem enrolação.",
        subheadline:
          "Diagnóstico claro, orçamento antes de mexer e aviso pelo WhatsApp quando o carro estiver pronto. Simples assim.",
        ctaLabel: "Pedir orçamento",
        secondaryLabel: "Ver serviços",
        heroIcon: Wrench,
        heroCards: [
          { title: "Orçamento pelo WhatsApp", text: "Descreva o problema e receba a estimativa." },
          { title: "Transparência total", text: "Você aprova cada serviço antes da execução." },
          { title: "Aparece no Google", text: "Quem está com o carro quebrado encontra você." },
        ],
        highlights: [
          {
            title: "Diagnóstico eletrônico",
            text: "Scanner profissional para encontrar a causa do problema, não só o sintoma.",
          },
          {
            title: "Peças com garantia",
            text: "Peças de procedência e garantia registrada no serviço executado.",
          },
          {
            title: "Aviso em tempo real",
            text: "Você acompanha o andamento e é avisado assim que o carro fica pronto.",
          },
        ],
        menuTitle: "Serviços",
        menuSubtitle:
          "O que a oficina faz, explicado sem juridiquês. No seu site, entram seus serviços, suas especialidades e suas fotos.",
        items: [
          {
            name: "Revisão completa",
            description: "Checklist de itens de segurança, fluidos, freios e suspensão.",
            tag: "Preventiva",
          },
          {
            name: "Freios",
            description: "Pastilhas, discos e fluido de freio com teste de eficiência.",
          },
          {
            name: "Suspensão e direção",
            description: "Amortecedores, buchas e alinhamento para rodar macio e seguro.",
          },
          {
            name: "Motor e injeção",
            description: "Diagnóstico de falhas, limpeza de bicos e reparos de motor.",
            tag: "Especialidade",
          },
          {
            name: "Ar-condicionado",
            description: "Recarga de gás, higienização e reparo de vazamentos.",
          },
          {
            name: "Troca de óleo e filtros",
            description: "Óleo e filtros originais ou homologados, com registro da troca.",
          },
        ],
        stepsTitle: "Orçamento sem sair de casa",
        steps: [
          { title: "Conte o problema", text: "Toque no botão e descreva o que o carro apresenta." },
          { title: "Receba a estimativa", text: "Orçamento claro antes de qualquer serviço começar." },
          { title: "Aprove e acompanhe", text: "Aviso pelo WhatsApp quando o carro estiver pronto." },
        ],
        integrationText:
          "A CodeChain integra o site à operação da oficina: ordem de serviço organizada, CRM para avisar o cliente e lembrar revisões, e automação no WhatsApp para orçamento e agendamento sem planilha solta.",
        finalTitle: "Sua oficina merece um site assim.",
        theme: {
          bg: "#0A1018",
          surface: "#121C29",
          text: "#EDF3FA",
          muted: "#94A7BC",
          accent: "#2E8CFF",
          accent2: "#FF7A29",
          onAccent: "#FFFFFF",
          border: "#22344A",
        },
      }}
    />
  );
}
