"use client";

import React, { useState } from "react";
import { ProposalYesterday } from "./ProposalYesterday";
import { ProposalFullOriginal } from "./ProposalFullOriginal";
import { ProposalComparisonBoceto } from "./ProposalComparisonBoceto";
import { Sun, Moon, LayoutGrid, Columns, GitCompare, Globe, Check } from "lucide-react";

export default function DraftPage() {
  // Active Proposal: defaults to "ayer" (the user's chosen proposal)
  const [activeProposal, setActiveProposal] = useState<"ayer" | "hoy" | "boceto">("ayer");

  // Language: defaults to "en" (English) as requested
  const [lang, setLang] = useState<"en" | "es">("en");

  // Aesthetic mode: "hybrid" (Dark Hero/Footer + Light Body) vs "dark" (100% Dark)
  const [themeMode, setThemeMode] = useState<"hybrid" | "dark">("hybrid");

  const isHybrid = themeMode === "hybrid";

  return (
    <div className="min-h-screen font-sans">
      
      {/* ======================================================== */}
      {/* TOP CONTROLLER & VIEW SWITCHER                           */}
      {/* ======================================================== */}
      <header className="sticky top-0 z-50 bg-[#0E1013] text-white border-b border-neutral-800 px-4 py-2.5 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Status & Version */}
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C59B6D] animate-ping" />
            <span className="font-mono font-bold tracking-wider text-[#C59B6D] text-xs">
              {lang === "en" ? "REDESIGN DRAFT" : "BORRADOR DE REDISEÑO"}
            </span>
            <span className="hidden sm:inline text-neutral-400 font-light text-xs">
              {lang === "en" ? "• Isolated preview on /draft" : "• Vista previa aislada en /draft"}
            </span>
          </div>

          {/* Central Proposal Tabs */}
          <div className="flex flex-wrap items-center bg-neutral-900 border border-neutral-700/80 rounded-xl p-1 text-xs font-mono">
            <button
              onClick={() => setActiveProposal("ayer")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeProposal === "ayer"
                  ? "bg-[#C59B6D] text-[#0E1013] font-bold shadow-md"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "Proposal 1 (Selected)" : "Propuesta 1 (Elegida)"}</span>
            </button>

            <button
              onClick={() => setActiveProposal("hoy")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeProposal === "hoy"
                  ? "bg-[#C59B6D] text-[#0E1013] font-bold shadow-md"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "Proposal 2 (Archived)" : "Propuesta 2 (Guardada)"}</span>
            </button>

            <button
              onClick={() => setActiveProposal("boceto")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeProposal === "boceto"
                  ? "bg-[#C59B6D] text-[#0E1013] font-bold shadow-md"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "Visual Sketch (A/B)" : "Boceto Visual (A/B)"}</span>
            </button>
          </div>

          {/* Right Controls: Language & Theme Switchers */}
          <div className="flex items-center gap-2.5">
            
            {/* Language Switcher (EN / ES) - Defaults to EN */}
            <div className="flex items-center bg-neutral-900 border border-neutral-700/80 rounded-xl p-0.5 font-mono text-xs">
              <button
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  lang === "en"
                    ? "bg-[#C59B6D] text-[#0E1013] font-bold shadow"
                    : "text-neutral-400 hover:text-white"
                }`}
                title="Switch to English (Default)"
              >
                <span>EN</span>
              </button>
              <button
                onClick={() => setLang("es")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  lang === "es"
                    ? "bg-[#C59B6D] text-[#0E1013] font-bold shadow"
                    : "text-neutral-400 hover:text-white"
                }`}
                title="Cambiar a Español"
              >
                <span>ES</span>
              </button>
            </div>

            {/* Theme Switcher: Hybrid (Photo ref) vs Dark Integral */}
            {activeProposal !== "boceto" && (
              <div className="flex items-center bg-neutral-900 border border-neutral-700/80 rounded-xl p-0.5 font-mono text-xs">
                <button
                  onClick={() => setThemeMode("hybrid")}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    isHybrid
                      ? "bg-[#C59B6D] text-[#0E1013] font-bold shadow"
                      : "text-neutral-400 hover:text-white"
                  }`}
                  title="Hero Oscuro + Cuerpo Claro (100% Fiel a modificacion.jpg)"
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{lang === "en" ? "Hybrid" : "Híbrido"}</span>
                </button>
                <button
                  onClick={() => setThemeMode("dark")}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    !isHybrid
                      ? "bg-[#C59B6D] text-[#0E1013] font-bold shadow"
                      : "text-neutral-400 hover:text-white"
                  }`}
                  title="Dark Mode Integral de Lujo con Bronce"
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Dark</span>
                </button>
              </div>
            )}

            {/* Link back to original untouched page */}
            <a
              href="/"
              className="px-3 py-1 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white hover:border-neutral-500 font-mono text-xs transition-colors"
            >
              Original &rarr;
            </a>
          </div>

        </div>
      </header>

      {/* Main View Selection */}
      <main>
        {activeProposal === "ayer" && (
          <ProposalYesterday isHybrid={isHybrid} lang={lang} />
        )}

        {activeProposal === "hoy" && (
          <ProposalFullOriginal isHybrid={isHybrid} />
        )}

        {activeProposal === "boceto" && (
          <ProposalComparisonBoceto />
        )}
      </main>

    </div>
  );
}
