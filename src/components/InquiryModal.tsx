"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { X, Check, Loader2 } from "lucide-react";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultScope?: string;
}

const SCOPE_OPTIONS = [
  "Produto Digital / Web App",
  "E-commerce Flagship",
  "Site Institucional Autoral",
  "Design System & Frontend",
];

const BUDGET_OPTIONS = [
  "R$ 25 mil – R$ 45 mil",
  "R$ 45 mil – R$ 90 mil",
  "Acima de R$ 90 mil",
];

export function InquiryModal({
  isOpen,
  onClose,
  defaultScope,
}: InquiryModalProps) {
  const [selectedScope, setSelectedScope] = useState<string>(
    defaultScope || SCOPE_OPTIONS[0]
  );
  const [selectedBudget, setSelectedBudget] = useState<string>(BUDGET_OPTIONS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErrorMessage("Preencha seu nome e e-mail corporativo para enviarmos o retorno.");
      return;
    }
    setErrorMessage("");
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMessage("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-[#0E131B]/65 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={{ duration: 0.22, ease: [0.165, 0.84, 0.44, 1] }}
            className="relative z-10 w-full max-w-xl rounded-2xl bg-white border border-[#DCE1E8] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto overscroll-contain"
          >
            <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#DCE1E8]">
              <div>
                <h2
                  id="inquiry-dialog-title"
                  className="text-xl font-semibold tracking-tight text-[#0E131B]"
                >
                  Iniciar um novo projeto
                </h2>
                <p className="text-xs text-[#525E70] mt-0.5">
                  Respondemos com disponibilidade e estimativa preliminar em até 24h úteis.
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Fechar janela de contato"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE1E8] bg-[#F6F7F9] text-[#0E131B] hover:bg-[#0E131B] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div
                aria-live="polite"
                className="p-8 sm:p-10 text-center space-y-4"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1E40FF] text-white">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-[#0E131B]">
                  Briefing recebido, {name.split(" ")[0]}
                </h3>
                <p className="text-sm text-[#525E70] max-w-md mx-auto leading-relaxed">
                  Registramos seu interesse em <strong>{selectedScope}</strong>. Um dos sócios do Atelier Vértice enviará opções de horário para{" "}
                  <span className="text-[#0E131B] font-medium">{email}</span>.
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="inline-flex items-center justify-center rounded-full bg-[#0E131B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1E40FF] transition-colors cursor-pointer"
                  >
                    Voltar ao portfólio
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5" noValidate>
                {/* Scope Selector */}
                <fieldset>
                  <legend className="text-xs font-medium text-[#0E131B] mb-2">
                    Qual frente descreve melhor sua necessidade?
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {SCOPE_OPTIONS.map((option) => {
                      const active = selectedScope === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedScope(option)}
                          aria-pressed={active}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] ${
                            active
                              ? "bg-[#0E131B] text-white border-[#0E131B]"
                              : "bg-[#F6F7F9] text-[#525E70] border-[#DCE1E8] hover:text-[#0E131B]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Budget Range */}
                <fieldset>
                  <legend className="text-xs font-medium text-[#0E131B] mb-2">
                    Faixa de investimento prevista
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {BUDGET_OPTIONS.map((budget) => {
                      const active = selectedBudget === budget;
                      return (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => setSelectedBudget(budget)}
                          aria-pressed={active}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] ${
                            active
                              ? "bg-[#1E40FF] text-white border-[#1E40FF]"
                              : "bg-[#F6F7F9] text-[#525E70] border-[#DCE1E8] hover:text-[#0E131B]"
                          }`}
                        >
                          {budget}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-medium text-[#0E131B] mb-1.5"
                    >
                      Seu nome
                    </label>
                    <input
                      id="client-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: Mariana Costa…"
                      className="w-full rounded-xl border border-[#DCE1E8] bg-[#F6F7F9] px-3.5 py-2.5 text-sm text-[#0E131B] placeholder:text-[#525E70]/60 focus:bg-white focus:border-[#1E40FF] focus:outline-none focus:ring-2 focus:ring-[#1E40FF]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="client-email"
                      className="block text-xs font-medium text-[#0E131B] mb-1.5"
                    >
                      E-mail profissional
                    </label>
                    <input
                      id="client-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      spellCheck={false}
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="voce@empresa.com.br…"
                      className="w-full rounded-xl border border-[#DCE1E8] bg-[#F6F7F9] px-3.5 py-2.5 text-sm text-[#0E131B] placeholder:text-[#525E70]/60 focus:bg-white focus:border-[#1E40FF] focus:outline-none focus:ring-2 focus:ring-[#1E40FF]/20"
                    />
                  </div>
                </div>

                {/* Project Context */}
                <div>
                  <label
                    htmlFor="client-notes"
                    className="block text-xs font-medium text-[#0E131B] mb-1.5"
                  >
                    Contexto e prazo desejado
                  </label>
                  <textarea
                    id="client-notes"
                    name="notes"
                    rows={3}
                    autoComplete="off"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Conte brevemente sobre o produto, objetivos e data ideal de lançamento…"
                    className="w-full rounded-xl border border-[#DCE1E8] bg-[#F6F7F9] px-3.5 py-2.5 text-sm text-[#0E131B] placeholder:text-[#525E70]/60 focus:bg-white focus:border-[#1E40FF] focus:outline-none focus:ring-2 focus:ring-[#1E40FF]/20 resize-none"
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    aria-live="polite"
                    className="text-xs font-medium text-red-600"
                  >
                    {errorMessage}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="rounded-full px-4 py-2.5 text-sm font-medium text-[#525E70] hover:text-[#0E131B] transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0E131B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1E40FF] disabled:opacity-60 active:scale-[0.98] transition-[background-color,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Enviando briefing…</span>
                      </>
                    ) : (
                      <span>Enviar solicitação de proposta</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
