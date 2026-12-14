import type { Metadata } from "next";
import { Stethoscope } from "lucide-react";
import ModeloSite from "@/components/modelos/ModeloSite";

export const metadata: Metadata = {
  title: "Modelo de site para clínica",
  description:
    "Modelo demonstrativo da CodeChain: site de clínica com tratamentos, agendamento de avaliação pelo WhatsApp e integração com CRM e automação.",
};

export default function ModeloClinicaPage() {
  return (
    <ModeloSite
      data={{
        nicheLabel: "clínica",
        brand: "Clínica Sorriso Prime",
        brandMark: "S",
        eyebrow: "Odontologia e estética · Avaliação sem compromisso",
        headline: "Seu sorriso merece",
        headlineHighlight: "cuidado de verdade.",
        subheadline:
          "Tratamentos modernos, equipe especializada e agendamento de avaliação direto pelo WhatsApp, sem fila e sem burocracia.",
        ctaLabel: "Agendar avaliação",
        secondaryLabel: "Ver tratamentos",
        heroIcon: Stethoscope,
        heroCards: [
          { title: "Avaliação pelo WhatsApp", text: "Agende em menos de um minuto, sem ligar." },
          { title: "Confiança antes da visita", text: "Tratamentos e equipe apresentados com clareza." },
          { title: "Aparece no Google", text: "Quem pesquisa tratamento na região encontra você." },
        ],
        highlights: [
          {
            title: "Tecnologia e conforto",
            text: "Equipamentos modernos e atendimento humanizado do primeiro contato ao retorno.",
          },
          {
            title: "Plano transparente",
            text: "Você entende cada etapa do tratamento antes de começar, sem surpresa.",
          },
          {
            title: "Horários flexíveis",
            text: "Agendamento pensado para quem trabalha: manhã, tarde e início da noite.",
          },
        ],
        menuTitle: "Tratamentos",
        menuSubtitle:
          "As especialidades da clínica apresentadas de forma simples. No seu site, entram os seus tratamentos, sua equipe e suas fotos.",
        items: [
          {
            name: "Implantes dentários",
            description: "Reposição de dentes com planejamento digital e recuperação acompanhada.",
            tag: "Especialidade",
          },
          {
            name: "Ortodontia",
            description: "Aparelhos estéticos e alinhadores para corrigir o sorriso com discrição.",
          },
          {
            name: "Clareamento dental",
            description: "Clareamento supervisionado para um sorriso mais branco com segurança.",
          },
          {
            name: "Harmonização facial",
            description: "Procedimentos estéticos com avaliação individual e resultado natural.",
            tag: "Estética",
          },
          {
            name: "Limpeza e prevenção",
            description: "Profilaxia completa e orientação para manter a saúde bucal em dia.",
          },
          {
            name: "Próteses e reabilitação",
            description: "Reabilitação oral completa para voltar a mastigar e sorrir sem medo.",
          },
        ],
        stepsTitle: "Começar é fácil",
        steps: [
          { title: "Toque no botão", text: "A conversa abre direto no WhatsApp da clínica." },
          { title: "Agende a avaliação", text: "Escolha o melhor horário com a equipe de atendimento." },
          { title: "Receba seu plano", text: "Avaliação completa e plano de tratamento transparente." },
        ],
        integrationText:
          "A CodeChain integra o site ao atendimento da clínica: CRM para organizar pacientes e retornos, automação no WhatsApp para confirmar consultas e lembrar horários, reduzindo faltas sem ocupar a recepção.",
        finalTitle: "Sua clínica merece um site assim.",
        theme: {
          bg: "#F4FAF9",
          surface: "#FFFFFF",
          text: "#0C2B2E",
          muted: "#4E6E72",
          accent: "#0E9594",
          accent2: "#2563EB",
          onAccent: "#FFFFFF",
          border: "#D8EAE8",
        },
      }}
    />
  );
}
