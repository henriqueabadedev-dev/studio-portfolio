"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { X, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CaseStudy } from "@/data/projects";

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  onClose: () => void;
  onStartProjectLikeThis: (study: CaseStudy) => void;
}

export function CaseStudyDrawer({
  study,
  onClose,
  onStartProjectLikeThis,
}: CaseStudyDrawerProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Paired Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.215, 0.61, 0.355, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E131B]/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.28, ease: [0.165, 0.84, 0.44, 1] }}
            className="relative z-10 w-full max-w-2xl bg-white h-full overflow-y-auto overscroll-contain shadow-2xl border-l border-[#DCE1E8] flex flex-col will-change-transform"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-white/95 backdrop-blur-md px-6 sm:px-8 py-4 border-b border-[#DCE1E8]">
              <div className="min-w-0">
                <p className="text-xs font-mono text-[#525E70] truncate">
                  {study.client} · {study.location} · {study.year}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar estudo de caso"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE1E8] bg-[#F6F7F9] text-[#0E131B] hover:bg-[#0E131B] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-8 flex-1">
              <div>
                <span className="inline-block rounded-full bg-[#F6F7F9] border border-[#DCE1E8] px-3 py-1 text-xs font-medium text-[#0E131B]">
                  {study.category}
                </span>
                <h2
                  id="case-modal-title"
                  className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E131B] text-balance"
                >
                  {study.title}
                </h2>
                <p className="mt-3 text-base text-[#525E70] leading-relaxed">
                  {study.summary}
                </p>
              </div>

              {/* Hero Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DCE1E8] bg-[#F6F7F9]">
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              </div>

              {/* Impact Metrics */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 rounded-xl bg-[#F6F7F9] p-4 sm:p-5 border border-[#DCE1E8]">
                {study.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-xl sm:text-2xl font-semibold text-[#0E131B] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-[#525E70] leading-snug">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Challenge & Architectural Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-[#0E131B]">
                    O Contexto &amp; Desafio
                  </h3>
                  <p className="text-sm text-[#525E70] leading-relaxed">
                    {study.challenge}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-[#0E131B]">
                    Nossa Solução
                  </h3>
                  <p className="text-sm text-[#525E70] leading-relaxed">
                    {study.solution}
                  </p>
                </div>
              </div>

              {/* Deliverables */}
              <div className="pt-4 border-t border-[#DCE1E8]">
                <h3 className="text-sm font-semibold text-[#0E131B] mb-3">
                  Escopo entregue
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {study.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-[#525E70]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#1E40FF] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-xs font-mono text-[#525E70] bg-[#F6F7F9] rounded-lg px-3.5 py-2.5 border border-[#DCE1E8]">
                  Nota técnica: {study.livePreviewNote}
                </p>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="sticky bottom-0 bg-white border-t border-[#DCE1E8] px-6 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-[#525E70]">
                Busca um resultado semelhante para sua marca?
              </p>
              <button
                type="button"
                onClick={() => onStartProjectLikeThis(study)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0E131B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E40FF] active:scale-[0.98] transition-[background-color,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] cursor-pointer"
              >
                <span>Cotar projeto neste formato</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
