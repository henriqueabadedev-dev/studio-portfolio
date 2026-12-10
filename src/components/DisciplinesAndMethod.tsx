"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Plus, Minus, Clock } from "lucide-react";
import { DISCIPLINES } from "@/data/projects";

const PROCESS_STEPS = [
  {
    step: "1",
    title: "Diagnóstico & Tese Visual",
    duration: "Semana 1",
    detail:
      "Imersão no modelo de negócio, auditoria de conversão e definição de uma direção estética única — sem moodboards genéricos.",
  },
  {
    step: "2",
    title: "Arquitetura & Prototipagem Viva",
    duration: "Semanas 2–4",
    detail:
      "Desenhamos fluxos reais, tipografia, grid responsivo e microinterações diretamente testáveis no navegador antes do código final.",
  },
  {
    step: "3",
    title: "Engenharia Frontend & Motion",
    duration: "Semanas 4–7",
    detail:
      "Construção em Next.js, TypeScript e Motion com foco obsessivo em acessibilidade, SEO técnico e Core Web Vitals abaixo de 1 segundo.",
  },
  {
    step: "4",
    title: "Lançamento & Evolução Contínua",
    duration: "Semana 8+",
    detail:
      "Deploy assistido na infraestrutura global, instrumentação de métricas reais e entrega completa do Design System documentado.",
  },
];

export function DisciplinesAndMethod() {
  const [openId, setOpenId] = useState<string>(DISCIPLINES[0].id);
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Disciplines Interactive Accordion */}
      <section
        id="disciplinas"
        className="scroll-mt-24 py-24 sm:py-32 bg-[#F6F7F9] border-b border-[#DCE1E8]"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0E131B] leading-[1.1] text-balance">
                Frentes de atuação{" "}
                <span className="font-serif italic font-normal text-[#525E70]">
                  sob medida
                </span>
              </h2>
              <p className="mt-4 text-base text-[#525E70] leading-relaxed max-w-[42ch]">
                Assumimos poucos projetos por trimestre para atuar do conceito inicial ao código em produção, sem repassar entregas para equipes juniores.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#DCE1E8] border-y border-[#DCE1E8]">
              {DISCIPLINES.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-6">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`panel-${item.id}`}
                      className="w-full flex items-start justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] rounded-lg py-1 cursor-pointer"
                    >
                      <div>
                        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0E131B] group-hover:text-[#1E40FF] transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#525E70]">
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCE1E8] bg-white text-[#0E131B] group-hover:border-[#0E131B] transition-colors">
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`panel-${item.id}`}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -6 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -4 }
                          }
                          transition={{
                            duration: 0.2,
                            ease: [0.215, 0.61, 0.355, 1],
                          }}
                          className="pt-5 space-y-5"
                        >
                          <p className="text-sm sm:text-base text-[#525E70] leading-relaxed max-w-2xl">
                            {item.description}
                          </p>

                          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                            <div className="flex flex-wrap gap-2">
                              {item.artifacts.map((artifact) => (
                                <span
                                  key={artifact}
                                  className="rounded-full bg-white border border-[#DCE1E8] px-3 py-1 text-xs font-medium text-[#0E131B]"
                                >
                                  {artifact}
                                </span>
                              ))}
                            </div>

                            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#525E70]">
                              <Clock className="w-3.5 h-3.5 text-[#1E40FF]" aria-hidden="true" />
                              Ciclo médio: {item.timeline}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Sequential Method Section (true chronological sequence 1 -> 4) */}
      <section
        id="metodo"
        className="scroll-mt-24 py-24 sm:py-32 bg-[#0E131B] text-white"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
              Um processo transparente, da primeira conversa ao deploy.
            </h2>
            <p className="mt-4 text-base text-white/70 leading-relaxed">
              Sem camadas burocráticas de atendimento: você conversa diretamente com quem projeta a interface e escreve o código de produção.
            </p>
          </div>

          <ol className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {PROCESS_STEPS.map((phase) => (
              <li
                key={phase.step}
                className="rounded-2xl border border-white/12 bg-white/[0.03] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1E40FF] text-xs font-mono font-semibold text-white tabular-nums">
                      {phase.step}
                    </span>
                    <span className="text-xs font-mono text-white/60">
                      {phase.duration}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/70 leading-relaxed">
                    {phase.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
