import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CodeChain Delivery CRM: prévia para pizzarias",
  description:
    "Prévia demonstrativa do CodeChain Delivery CRM: cardápio digital, pedidos em tempo real, clientes, automações inteligentes, fidelidade, estoque, caixa e entregas.",
  robots: { index: false, follow: false },
};

export default function CodeChainDeliveryCrmPreviewPage() {
  return (
    <main style={{ height: "100dvh", margin: 0, padding: 0 }}>
      <iframe
        src="/previa/codechain-delivery-crm/sistema.html"
        title="CodeChain Delivery CRM: prévia para pizzarias"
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
