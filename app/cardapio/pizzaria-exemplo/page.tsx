import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pizzaria Exemplo: cardápio digital demonstrativo",
  description:
    "Cardápio digital demonstrativo da CodeChain para pizzarias, com montagem de pedido, meio a meio, borda recheada, entrega ou retirada e mensagem pronta para o WhatsApp.",
  robots: { index: false, follow: false },
};

export default function PizzariaExemploCardapioPage() {
  return (
    <main style={{ height: "100dvh", margin: 0, padding: 0 }}>
      <iframe
        src="/cardapio/pizzaria-exemplo/index.html"
        title="Pizzaria Exemplo: cardápio digital demonstrativo"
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
