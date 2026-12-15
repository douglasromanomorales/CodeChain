import type { Metadata } from "next";
import { whatsappLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "Mapa dos 10 processos repetitivos que sua empresa pode automatizar",
  description:
    "Guia gratuito da CodeChain: os 10 processos que mais consomem tempo nas empresas, como reconhecer cada um e o que dá para automatizar primeiro.",
};

const processos = [
  {
    titulo: "Copia e cola entre planilha e sistema",
    sinal: "O mesmo dado é digitado na planilha e depois de novo no sistema. Se uma pessoa falta, a informação para junto.",
    automatizar: "Integração entre planilha, sistema e ERP, para o dado entrar uma vez e chegar onde precisa sozinho.",
    ganho: "Menos retrabalho, menos erro de digitação e informação atualizada para todo mundo ao mesmo tempo.",
  },
  {
    titulo: "Respostas repetidas no WhatsApp",
    sinal: "A equipe responde todo dia as mesmas perguntas: preço, horário, prazo, endereço, status do pedido.",
    automatizar: "Atendimento com IA e respostas automáticas para o repetitivo, com a equipe entrando só onde precisa de gente.",
    ganho: "Cliente respondido na hora, equipe livre para vender e resolver o que é exceção, não rotina.",
  },
  {
    titulo: "Digitação de nota fiscal e documentos",
    sinal: "Alguém abre PDF, nota ou boleto e digita campo por campo no sistema.",
    automatizar: "Leitura inteligente de documentos (OCR) que extrai os dados e lança no sistema, com conferência humana só no que foge do padrão.",
    ganho: "Lançamento muito mais rápido e com menos erro, sem depender de digitação manual.",
  },
  {
    titulo: "Relatório manual",
    sinal: "Toda segunda alguém junta dado de vários lugares, monta a planilha e manda o relatório.",
    automatizar: "Coleta automática dos dados e dashboard que se atualiza sozinho.",
    ganho: "Relatório pronto sem esforço semanal e decisão com número fresco, não com dado da semana passada.",
  },
  {
    titulo: "Cobrança",
    sinal: "Cobrança depende de alguém lembrar, olhar a lista e mandar mensagem uma por uma.",
    automatizar: "Lembretes automáticos de vencimento e atraso, com registro de quem pagou e quem precisa de contato humano.",
    ganho: "Menos esquecimento, cobrança no tempo certo e menos constrangimento para a equipe.",
  },
  {
    titulo: "Cadastro duplicado",
    sinal: "O mesmo cliente ou produto está cadastrado duas ou três vezes, cada um com um dado diferente.",
    automatizar: "Cadastro único integrado entre sistemas, com conferência automática na entrada do dado.",
    ganho: "Informação confiável, menos confusão no atendimento e menos erro em pedido e cobrança.",
  },
  {
    titulo: "Admissão de RH",
    sinal: "Cada contratação nova vira pilha de papel, documento pedido um por um e dado digitado em vários lugares.",
    automatizar: "Coleta e organização automática dos documentos, preenchimento dos sistemas a partir de uma única entrada e checklist do processo.",
    ganho: "Admissão mais rápida, menos documento perdido e RH livre para cuidar de gente.",
  },
  {
    titulo: "Agendamento",
    sinal: "Agendar depende de troca de mensagem, conferência de agenda na mão e lembrete que alguém precisa mandar.",
    automatizar: "Agendamento integrado com a agenda, confirmação e lembrete automáticos para o cliente.",
    ganho: "Menos falta, menos horário vago e menos tempo da equipe só marcando e remarcando.",
  },
  {
    titulo: "Conferência de pedido e pagamento",
    sinal: "Alguém confere pedido por pedido se o pagamento caiu e se o dado bate com o sistema.",
    automatizar: "Conferência automática entre pedido, pagamento e sistema, com alerta só quando algo não bate.",
    ganho: "Pedido liberado mais rápido e erro encontrado na hora, não depois que o cliente reclama.",
  },
  {
    titulo: "Fechamento financeiro",
    sinal: "Fim do mês vira maratona: juntar extrato, nota, planilha e sistema para fechar as contas.",
    automatizar: "Integração entre banco, notas e sistema financeiro, com categorização e conferência automáticas ao longo do mês.",
    ganho: "Fechamento sem correria, número confiável e visão clara do caixa para decidir.",
  },
];

export default function Mapa10ProcessosPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-emerald-500">
        CodeChain · Tecnologia &amp; Inovação
      </p>
      <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
        Mapa dos 10 processos repetitivos que sua empresa pode automatizar
      </h1>
      <p className="mt-6 text-lg leading-relaxed opacity-80">
        Se a sua equipe passa o dia copiando dado, respondendo a mesma pergunta
        e montando relatório na mão, o problema não é a equipe. É o processo
        manual. Marca os que acontecem aí toda semana: o que se repete é o que
        mais vale automatizar primeiro.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="/mapa-10-processos.pdf"
          className="rounded-full bg-emerald-500 px-6 py-3 font-semibold text-black"
        >
          Baixar o guia em PDF
        </a>
        <a
          href={whatsappLink()}
          className="rounded-full border border-current px-6 py-3 font-semibold"
        >
          Pedir diagnóstico no WhatsApp
        </a>
      </div>

      <ol className="mt-14 space-y-10">
        {processos.map((p, i) => (
          <li key={p.titulo}>
            <h2 className="text-2xl font-bold">
              {i + 1}. {p.titulo}
            </h2>
            <p className="mt-3 leading-relaxed">
              <strong>Sinal de que está manual:</strong> {p.sinal}
            </p>
            <p className="mt-2 leading-relaxed">
              <strong>O que automatizar:</strong> {p.automatizar}
            </p>
            <p className="mt-2 leading-relaxed">
              <strong>Ganho esperado:</strong> {p.ganho}
            </p>
          </li>
        ))}
      </ol>

      <section className="mt-16">
        <h2 className="text-3xl font-bold">Por onde começar?</h2>
        <p className="mt-4 leading-relaxed opacity-90">
          Não precisa automatizar tudo de uma vez. Escolhe o processo que mais
          se repete, mapeia como ele funciona hoje, automatiza esse primeiro,
          mede o ganho e só depois parte para o próximo.
        </p>
        <p className="mt-4 leading-relaxed opacity-90">
          A CodeChain trabalha com automação de processos, IA, integrações,
          RPA, OCR inteligente, dashboards e sistemas sob medida, e já atende
          clientes como Cornerstone e EPSON.
        </p>
        <a
          href={whatsappLink()}
          className="mt-8 inline-block rounded-full bg-emerald-500 px-6 py-3 font-semibold text-black"
        >
          Pedir diagnóstico no WhatsApp
        </a>
        <p className="mt-4 text-sm opacity-70">
          Conta qual processo mais consome o tempo da sua equipe hoje. A gente
          te mostra o que dá para automatizar primeiro, sem compromisso.
        </p>
      </section>
    </main>
  );
}
