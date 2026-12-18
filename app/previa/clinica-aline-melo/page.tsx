import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sistema da Clínica — prévia CodeChain",
  description:
    "Prévia demonstrativa do sistema de gestão da clínica: agenda, pacientes, anamnese, financeiro, WhatsApp por QR code, automações de e-mail e captação de parceiros.",
  robots: { index: false, follow: false },
};

export default function ClinicaAlineMeloPreviewPage() {
  return (
    <main style={{ height: "100dvh", margin: 0, padding: 0 }}>
      <iframe
        src="/previa/clinica-aline-melo/sistema.html"
        title="Sistema da Clínica — prévia CodeChain"
        style={{
          border: 0,
          display: "block",
          height: "100%",
          width: "100%",
        }}
      />
    </main>
  );
}
