import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saúde Capilar em Praia Grande | Aline Melo",
  description:
    "Terapia capilar, tricoscopia e head spa em Praia Grande. Conheça os cuidados da Aline Melo e agende pelo WhatsApp no Boqueirão.",
  robots: { index: false, follow: false },
};

export default function AlineMeloSaudeCapilarPreviewPage() {
  return (
    <main
      style={{
        backgroundColor: "#22301f",
        height: "100dvh",
        margin: 0,
        padding: 0,
      }}
    >
      <iframe
        src="/previa/aline-melo-saude-capilar/index.html"
        title="Aline Melo Saúde Capilar e Bem-Estar"
        style={{
          backgroundColor: "#22301f",
          border: 0,
          display: "block",
          height: "100%",
          width: "100%",
        }}
      />
    </main>
  );
}
