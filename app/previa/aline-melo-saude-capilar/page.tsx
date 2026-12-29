import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saúde Capilar em Praia Grande | Aline Melo",
  description:
    "Queda, coceira ou caspa? Avaliação capilar com tricoscopia, Método Raiz e Head Spa da Aline Melo no Boqueirão, Praia Grande. Agende pelo WhatsApp.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "https://www.codechaintechnology.tech/previa/aline-melo-saude-capilar",
  },
  openGraph: {
    title: "Aline Melo | Saúde Capilar e Bem-Estar",
    description:
      "Queda, coceira ou caspa? Cuidado que começa na raiz. Avaliação capilar, Método Raiz e Head Spa em Praia Grande.",
    type: "website",
    locale: "pt_BR",
    siteName: "Aline Melo Saúde Capilar e Bem-Estar",
    url: "https://www.codechaintechnology.tech/previa/aline-melo-saude-capilar",
    images: [
      {
        url: "https://www.codechaintechnology.tech/previa/aline-melo-saude-capilar/og-image",
        alt: "Aline Melo, terapeuta capilar em Praia Grande",
        type: "image/jpeg",
        width: 720,
        height: 943,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aline Melo | Saúde Capilar e Bem-Estar",
    description:
      "Queda, coceira ou caspa? Avaliação capilar, Método Raiz e Head Spa no Boqueirão, Praia Grande.",
    images: [
      "https://www.codechaintechnology.tech/previa/aline-melo-saude-capilar/og-image",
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
        src="/previa/aline-melo-saude-capilar/index.html?v=20261229-antes-depois-novos"
        title="Aline Melo Saúde Capilar e Bem-Estar"
        loading="eager"
        referrerPolicy="strict-origin-when-cross-origin"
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
