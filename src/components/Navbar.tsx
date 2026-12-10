"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { label: "Trabalhos", href: "#trabalhos" },
  { label: "Disciplinas", href: "#disciplinas" },
  { label: "Método", href: "#metodo" },
  { label: "Estúdio", href: "#estudio" },
];

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [spTime, setSpTime] = useState<string>("");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const formatter = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit",
      });
      setSpTime(formatter.format(new Date()));
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "bg-[#F6F7F9]/90 backdrop-blur-md border-b border-[#DCE1E8]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <a
          href="#"
          translate="no"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] focus-visible:ring-offset-4 rounded-sm"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#0E131B] text-white transition-transform duration-200 group-hover:scale-95">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 2.5L7 11.5L12 2.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="square"
              />
              <circle cx="7" cy="3" r="1.4" fill="#1E40FF" />
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold tracking-tight text-[#0E131B] leading-none">
              Atelier Vértice
            </span>
            <span className="text-[11px] text-[#525E70] font-mono mt-0.5">
              São Paulo {spTime ? `· ${spTime} BRT` : ""}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#525E70] hover:text-[#0E131B] transition-colors duration-150 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 rounded-full border border-[#DCE1E8] bg-white px-3.5 py-1.5 text-xs text-[#525E70]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#1E40FF]" />
            </span>
            <span>Agenda Q1 aberta (2 vagas)</span>
          </div>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="inline-flex items-center gap-2 rounded-full bg-[#0E131B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E40FF] active:scale-[0.98] transition-[background-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF] focus-visible:ring-offset-2 cursor-pointer"
          >
            <span>Iniciar conversa</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="menu-mobile"
          aria-label={mobileMenuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE1E8] bg-white text-[#0E131B] active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40FF]"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="menu-mobile"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
            className="md:hidden border-b border-[#DCE1E8] bg-white px-5 pt-4 pb-6 shadow-xl"
          >
            <nav aria-label="Navegação mobile" className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-[#0E131B] hover:bg-[#F6F7F9] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 pt-5 border-t border-[#DCE1E8] flex flex-col gap-3">
              <div className="flex items-center gap-2 text-xs text-[#525E70] px-3">
                <span className="h-2 w-2 rounded-full bg-[#1E40FF]" aria-hidden="true" />
                <span>Agenda Q1 aberta para novos projetos</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0E131B] px-5 py-3.5 text-sm font-medium text-white hover:bg-[#1E40FF] active:scale-[0.98] transition-[background-color,transform]"
              >
                <span>Iniciar conversa</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
