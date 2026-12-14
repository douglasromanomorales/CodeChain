"use client";

import { motion } from "framer-motion";
import { journey } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Journey() {
  return (
    <section id="como-funciona" className="section-pad py-32 sm:py-40">
      <SectionHeader
        eyebrow="Por que a CodeChain"
        title="Do diagnóstico ao suporte. Sem atalho."
        description="Sem fórmulas genéricas. Cada elo dessa cadeia existe para reduzir risco antes de acelerar."
      />

      <div className="relative mx-auto mt-20 max-w-4xl">

        <div className="flex flex-col">
          {journey.map((j, i) => (
            <motion.div
              key={j.step}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative flex items-start gap-6 border-t border-line-soft py-8 first:border-t-0 sm:gap-10 sm:py-10"
            >
              <div className="relative z-10 shrink-0 bg-gradient-to-br from-chain-blue via-chain-cyan to-chain-violet bg-clip-text font-display text-3xl font-semibold text-transparent sm:text-4xl">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="pt-0.5">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {j.step}
                </h3>
                <p className="mt-2 max-w-xl font-body text-base leading-relaxed text-muted">
                  {j.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
