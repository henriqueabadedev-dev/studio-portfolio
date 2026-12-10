"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowDownRight, Layers, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenInquiry: () => void;
  onOpenFeaturedCase: () => void;
}

const EASE_OUT_QUART = [0.165, 0.84, 0.44, 1] as const;

export function Hero({ onOpenInquiry, onOpenFeaturedCase }: HeroProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  return (
    <section
      ref={containerRef}
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 architectural-grid border-b border-[#DCE1E8]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Bar */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_QUART }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#DCE1E8]"
        >
          <p className="text-sm font-medium text-[#525E70]">
            Estúdio de Arquitetura Digital, Produto &amp; Flagships Comerciais
          </p>
          <p className="text-xs font-mono text-[#525E70] tabular-nums">
            23°33&apos;01&quot;S 46°38&apos;02&quot;W — Fundado em 2021
          </p>
        </motion.div>

        {/* Main Editorial Statement */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT_QUART }}
            className="lg:col-span-8"
          >
            <h1 className="text-[2.5rem] sm:text-[3.6rem] lg:text-[4.5rem] font-semibold tracking-[-0.035em] leading-[1.04] text-[#0E131B] text-balance">
              Projetamos interfaces, lojas flagship e produtos digitais com rigor arquitetônico.
            </h1>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_QUART }}
            className="lg:col-span-4 flex flex-col justify-between space-y-6"
          >
            <p className="text-base sm:text-[17px] leading-relaxed text-[#525E70] max-w-[44ch]">
              Unimos direção visual autoral e engenharia Next.js para marcas que recusam templates genéricos e exigem velocidade perceptível no primeiro toque.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#trabalhos"
                className="inline-flex items-center gap-2 rounded-full bg-[#0E131B] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#1E40FF] active:scale-[0.98] transition-[background-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] focus-visible:ring-offset-2"
              >
                <span>Explorar obras selecionadas</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE1E8] bg-white px-6 py-3.5 text-sm font-medium text-[#0E131B] hover:border-[#0E131B] active:scale-[0.98] transition-[border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] focus-visible:ring-offset-2 cursor-pointer"
              >
                <span>Solicitar proposta</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Centerpiece Architectural Frame */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: EASE_OUT_QUART }}
          style={shouldReduceMotion ? undefined : { scale: frameScale }}
          className="mt-12 sm:mt-16 will-change-transform"
        >
          <div className="relative overflow-hidden rounded-2xl border border-[#DCE1E8] bg-[#0E131B] shadow-[0_24px_60px_-20px_rgba(14,19,27,0.22)]">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: imageY }}
              className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/10] w-full will-change-transform"
            >
              <Image
                src="/images/hero-showreel.jpg"
                alt="Mesa de basalto do Atelier Vértice exibindo interface espacial minimalista em monitor de alumínio anodizado sob luz natural"
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1400px"
                className="object-cover opacity-95"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0E131B]/80 via-[#0E131B]/15 to-transparent"
                aria-hidden="true"
              />
            </motion.div>

            {/* Bottom Interactive Strip inside Hero Frame */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 p-5 sm:p-8 lg:p-10 -mt-20 sm:-mt-28">
              <div className="space-y-1.5 text-white">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/12 backdrop-blur-md border border-white/15 px-3 py-1 text-xs font-medium text-white/90">
                  <Sparkles className="w-3.5 h-3.5 text-[#7C9BFF]" aria-hidden="true" />
                  <span>Em destaque · Kora Acústica OS 2.4</span>
                </div>
                <p className="text-lg sm:text-2xl font-medium tracking-tight max-w-xl">
                  Interface embarcada a 120&nbsp;Hz e controle sonoro contínuo para hardware de precisão.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenFeaturedCase}
                className="self-start sm:self-auto inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#0E131B] hover:bg-[#1E40FF] hover:text-white active:scale-[0.98] transition-[background-color,color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer shrink-0"
              >
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Inspecionar estudo de caso</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Quiet Proof Bar */}
        <div className="mt-12 pt-8 border-t border-[#DCE1E8] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E131B] tabular-nums">
              38
            </p>
            <p className="mt-1 text-sm text-[#525E70]">
              Produtos e flagships entregues em produção
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E131B] tabular-nums">
              0,8&nbsp;s
            </p>
            <p className="mt-1 text-sm text-[#525E70]">
              Média de carregamento (LCP) nas lojas construídas
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E131B] tabular-nums">
              R$&nbsp;18&nbsp;bi+
            </p>
            <p className="mt-1 text-sm text-[#525E70]">
              Volume operado em interfaces desenhadas pelo estúdio
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E131B] tabular-nums">
              100%
            </p>
            <p className="mt-1 text-sm text-[#525E70]">
              Design e engenharia frontend pelo time sênior
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
