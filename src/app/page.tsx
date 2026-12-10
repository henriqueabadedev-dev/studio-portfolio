"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SelectedWorks } from "@/components/SelectedWorks";
import { DisciplinesAndMethod } from "@/components/DisciplinesAndMethod";
import { StudioFooter } from "@/components/StudioFooter";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { InquiryModal } from "@/components/InquiryModal";
import { CASE_STUDIES, CaseStudy } from "@/data/projects";

export default function HomePage() {
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryScope, setInquiryScope] = useState<string | undefined>(undefined);

  const handleOpenInquiry = (scope?: string) => {
    setInquiryScope(scope);
    setInquiryOpen(true);
  };

  const handleStartFromCase = (study: CaseStudy) => {
    setActiveCase(null);
    const mappedScope =
      study.category === "E-commerce Flagship"
        ? "E-commerce Flagship"
        : "Produto Digital / Web App";
    handleOpenInquiry(mappedScope);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenInquiry={() => handleOpenInquiry()} />

      <main id="conteudo-principal" className="flex-1">
        <Hero
          onOpenInquiry={() => handleOpenInquiry()}
          onOpenFeaturedCase={() => setActiveCase(CASE_STUDIES[0])}
        />

        <SelectedWorks onSelectCase={(study) => setActiveCase(study)} />

        <DisciplinesAndMethod />
      </main>

      <StudioFooter onOpenInquiry={() => handleOpenInquiry()} />

      <CaseStudyDrawer
        study={activeCase}
        onClose={() => setActiveCase(null)}
        onStartProjectLikeThis={handleStartFromCase}
      />

      <InquiryModal
        key={inquiryScope ?? "default"}
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        defaultScope={inquiryScope}
      />
    </div>
  );
}
