import type { Metadata } from "next";
import SaldanhasClient from "./SaldanhasClient";

export const metadata: Metadata = {
  title: "Saldanha's Pizzaria Delivery — Peruíbe",
  description:
    "Saldanha's Pizzaria Delivery em Peruíbe. Cardápio completo com promoções a partir de R$ 23,00. Monte sua pizza, meio a meio se quiser, e peça pelo WhatsApp: (13) 99722-5046.",
  robots: { index: false, follow: false },
};

export default function PreviaSaldanhasPage() {
  return <SaldanhasClient />;
}
