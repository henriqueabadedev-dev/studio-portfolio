"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, CaseStudy, ProjectCategory } from "@/data/projects";

interface SelectedWorksProps {
  onSelectCase: (study: CaseStudy) => void;
}

const CATEGORIES: ProjectCategory[] = [
  "Todos",
  "Produto Digital",
  "E-commerce Flagship",
  "Espacial & Cultura",
];

export function SelectedWorks({ onSelectCase }: SelectedWorksProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Todos");
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === "Todos"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((project) => project.category === activeCategory);

  return (
    <section
      id="trabalhos"
      className="scroll-mt-24 py-24 sm:py-32 bg-white border-b border-[#DCE1E8]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Interactive Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#DCE1E8]">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] text-[#0E131B] leading-[1.1] text-balance">
              Obras selecionadas{" "}
              <span className="font-serif italic font-normal text-[#525E70]">
                (2025–2026)
              </span>
            </h2>
            <p className="mt-3 text-base text-[#525E70]">
              Cada projeto nasce de uma tese específica sobre o negócio do cliente — clique em qualquer obra para examinar o desafio, a arquitetura e os indicadores reais.
            </p>
          </div>

          {/* Segmented Filter Pills with shared layoutId indicator */}
          <div
            role="tablist"
            aria-label="Filtrar projetos por especialidade"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full bg-[#F6F7F9] p-1.5 border border-[#DCE1E8] self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] cursor-pointer ${
                    isActive ? "text-white" : "text-[#525E70] hover:text-[#0E131B]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeWorkCategory"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", duration: 0.4, bounce: 0.15 }
                      }
                      className="absolute inset-0 rounded-full bg-[#0E131B]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((study, index) => {
              // Alternate column spans when viewing all for architectural rhythm
              const isWide =
                filteredProjects.length > 2 && (index === 0 || index === 3);
              const colSpanClass = isWide
                ? "md:col-span-7"
                : filteredProjects.length === 1
                ? "md:col-span-10"
                : "md:col-span-5";

              return (
                <motion.article
                  layout={!shouldReduceMotion}
                  key={study.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.215, 0.61, 0.355, 1] }}
                  className={`${colSpanClass} group flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectCase(study)}
                    className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] focus-visible:ring-offset-4 rounded-2xl cursor-pointer"
                  >
                    {/* Image Frame */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCE1E8] bg-[#F6F7F9]">
                      <Image
                        src={study.image}
                        alt={`${study.title} — fotografia de apresentação do projeto para ${study.client}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1400px) 58vw, 800px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] will-change-transform"
                      />

                      {/* Subtle Top Badge */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="rounded-full bg-white/92 backdrop-blur-md px-3 py-1 text-xs font-medium text-[#0E131B] border border-[#DCE1E8]/80">
                          {study.category}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E131B] text-white opacity-90 transition-transform duration-200 group-hover:bg-[#1E40FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    {/* Meta & Title */}
                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0E131B] group-hover:text-[#1E40FF] transition-colors duration-150">
                        {study.title}
                      </h3>
                      <span className="text-xs font-mono text-[#525E70] tabular-nums shrink-0">
                        {study.year}
                      </span>
                    </div>

                    <p className="mt-2 text-sm sm:text-[15px] text-[#525E70] leading-relaxed line-clamp-2">
                      {study.headline}
                    </p>

                    {/* Key Metrics Row */}
                    <div className="mt-4 pt-4 border-t border-[#DCE1E8] flex flex-wrap items-center gap-x-6 gap-y-2">
                      {study.metrics.slice(0, 2).map((metric) => (
                        <div key={metric.label} className="flex items-baseline gap-2">
                          <span className="text-sm font-semibold text-[#0E131B] tabular-nums">
                            {metric.value}
                          </span>
                          <span className="text-xs text-[#525E70]">{metric.label}</span>
                        </div>
                      ))}
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
