import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saúde Capilar em Praia Grande | Aline Melo",
  description:
    "Queda, coceira ou caspa? Avaliação capilar com tricoscopia, Método Raiz e head spa da Aline Melo no Boqueirão, Praia Grande. Agende pelo WhatsApp.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Aline Melo | Saúde Capilar e Bem-Estar",
    description:
      "Queda, coceira ou caspa? Cuidado que começa na raiz. Avaliação capilar, Método Raiz e head spa em Praia Grande.",
    type: "website",
    url: "https://www.codechaintechnology.tech/previa/aline-melo-saude-capilar",
    images: [
      {
        url: "https://www.codechaintechnology.tech/previa/aline-melo-saude-capilar/aline.jpg",
        alt: "Aline Melo, terapeuta capilar em Praia Grande",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aline Melo | Saúde Capilar e Bem-Estar",
    description:
      "Queda, coceira ou caspa? Avaliação capilar, Método Raiz e head spa no Boqueirão, Praia Grande.",
    images: [
      "https://www.codechaintechnology.tech/previa/aline-melo-saude-capilar/aline.jpg",
    ],
  },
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
