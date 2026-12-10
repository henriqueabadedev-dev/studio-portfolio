"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";

interface StudioFooterProps {
  onOpenInquiry: () => void;
}

export function StudioFooter({ onOpenInquiry }: StudioFooterProps) {
  const [copied, setCopied] = useState(false);
  const studioEmail = "contato@ateliervertice.com.br";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(studioEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="estudio"
      className="scroll-mt-24 bg-[#F6F7F9] pt-24 pb-12 border-t border-[#DCE1E8]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* StudioEthos + CTA Card */}
        <div className="rounded-3xl bg-white border border-[#DCE1E8] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-mono text-[#1E40FF]">
              Disponibilidade Q1 · São Paulo &amp; Global
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#0E131B] leading-[1.08] text-balance">
              Pronto para substituir interfaces genéricas por uma presença inconfundível?
            </h2>
            <p className="text-base text-[#525E70] max-w-2xl leading-relaxed">
              Trabalhamos em parceria direta com fundadores, diretores de produto e marcas em momento de expansão ou reposicionamento.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0E131B] px-7 py-4 text-sm font-medium text-white hover:bg-[#1E40FF] active:scale-[0.98] transition-[background-color,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] cursor-pointer"
            >
              <span>Agendar conversa inicial</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DCE1E8] bg-[#F6F7F9] px-5 py-3 text-xs font-mono text-[#0E131B] hover:border-[#0E131B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1E40FF]" aria-hidden="true" />
                  <span>E-mail copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#525E70]" aria-hidden="true" />
                  <span>{studioEmail}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Architectural Colophon */}
        <div className="mt-16 pt-8 border-t border-[#DCE1E8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[#525E70]">
          <div className="space-y-1">
            <p className="font-semibold text-[#0E131B]" translate="no">
              Atelier Vértice — Arquitetura Digital Ltda.
            </p>
            <p>Rua dos Pinheiros, 870 · Conjunto 42 · São Paulo, SP</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#trabalhos"
              className="hover:text-[#0E131B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] rounded-xs"
            >
              Obras
            </a>
            <a
              href="#disciplinas"
              className="hover:text-[#0E131B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] rounded-xs"
            >
              Disciplinas
            </a>
            <a
              href="#metodo"
              className="hover:text-[#0E131B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] rounded-xs"
            >
              Método
            </a>
            <span className="font-mono tabular-nums">
              © 2026 Catálogo Showcase #01
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
