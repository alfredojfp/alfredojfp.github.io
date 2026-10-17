"use client";

import React, { useState } from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolioData";
import { softwareTools } from "@/data/softwareStack";
import {
  Briefcase,
  Award,
  Mail,
  ExternalLink,
  FileText,
  ChevronRight,
  ChevronDown,
  Star,
  Sparkles,
  CheckCircle2,
  X,
  GraduationCap,
  Eye,
  Play,
  Pause,
  Cpu,
  Scale,
  Phone,
  Globe,
  ArrowUpRight,
} from "lucide-react";

interface Props {
  isHybrid: boolean;
}

export function ProposalFullOriginal({ isHybrid }: Props) {
  const {
    personal,
    experience,
    freelanceTestimonials,
    linkedinRecommendations = [],
    education,
    certifications,
  } = portfolioData;

  const [selectedExpId, setSelectedExpId] = useState<string>(experience[0].id);
  const [expandedAiExpIds, setExpandedAiExpIds] = useState<Record<string, boolean>>({});
  const [testimonialTab, setTestimonialTab] = useState<"all" | "linkedin" | "upwork">("all");
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const [activeCertModal, setActiveCertModal] = useState<any | null>(null);

  const toggleAiExp = (id: string) => {
    setExpandedAiExpIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const linkedInCards = (linkedinRecommendations || []).map((rec: any) => ({
    id: rec.id,
    type: "linkedin",
    author: rec.author,
    initials: rec.initials,
    role: rec.role,
    relationship: rec.relationship,
    date: rec.date,
    quote: rec.quote,
    tags: rec.tags,
  }));

  const upworkCards = (freelanceTestimonials || []).map((t: any) => {
    const initials = t.clientName
      ? t.clientName
          .split(" ")
          .map((w: string) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()
      : "CL";

    return {
      id: t.id,
      type: "upwork",
      author: t.clientName,
      initials,
      role: t.clientRole,
      relationship: "Upwork Verified Project",
      date: t.date,
      title: t.projectTitle,
      quote: t.comment,
      tags: t.tags,
    };
  });

  const currentCards =
    testimonialTab === "linkedin"
      ? linkedInCards
      : testimonialTab === "upwork"
      ? upworkCards
      : [...linkedInCards, ...upworkCards];

  const marqueeList =
    currentCards.length < 5
      ? [...currentCards, ...currentCards, ...currentCards, ...currentCards]
      : [...currentCards, ...currentCards];

  return (
    <div className={`transition-colors duration-300 ${isHybrid ? "bg-[#FFFFFF] text-neutral-800" : "bg-[#0E1013] text-neutral-200"}`}>
      
      {/* Mini-badge explicativo de la propuesta */}
      <div className={`py-2 px-4 text-center text-xs font-mono border-b ${isHybrid ? "bg-emerald-50 text-emerald-900 border-emerald-200" : "bg-neutral-900 text-emerald-400 border-neutral-800"}`}>
        <span>Propuesta 2 (Diseño de Hoy): 100% de la arquitectura original preservada (Timeline vertical alternado, Marquesina continua de testimonios y Formación dual completa).</span>
      </div>

      {/* ======================================================== */}
      {/* 1. HERO SECTION                                          */}
      {/* ======================================================== */}
      <section id="hero" className="relative w-full bg-[#0D0F12] text-white overflow-hidden border-b border-neutral-800">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#C59B6D]/12 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-neutral-900/60 rounded-full blur-[140px] pointer-events-none" />

        <header className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-8 pb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl font-extrabold tracking-widest text-white border-2 border-[#C59B6D] px-2.5 py-0.5 rounded">
              AF
            </span>
            <div>
              <div className="text-xs font-bold tracking-[0.2em] text-white uppercase leading-none">
                ALFREDO FERRER
              </div>
              <div className="text-[10px] tracking-wider text-[#C59B6D] uppercase font-mono mt-1">
                CPA & Legal Specialist
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wider uppercase text-neutral-300">
            <a href="#specialties" className="hover:text-[#C59B6D] transition-colors">Especialidades</a>
            <a href="#about" className="hover:text-[#C59B6D] transition-colors">Sobre Mí</a>
            <a href="#certifications" className="hover:text-[#C59B6D] transition-colors">Credenciales</a>
            <a href="#experience" className="hover:text-[#C59B6D] transition-colors">Experiencia</a>
            <a href="#freelance" className="hover:text-[#C59B6D] transition-colors">Testimonios</a>
            <a href="#tech-stack" className="hover:text-[#C59B6D] transition-colors">Sistemas</a>
          </nav>

          <a
            href={personal.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase py-2 px-4 rounded border border-[#C59B6D]/60 text-[#C59B6D] hover:bg-[#C59B6D] hover:text-[#0D0F12] transition-all"
          >
            <span>Contacto Directo</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </header>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-10 pb-20 sm:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900/90 border border-[#C59B6D]/40 text-[11px] font-mono text-[#C59B6D] uppercase mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C59B6D] animate-pulse" />
                <span>Bilingual CPA & Legal Intelligence Specialist</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-none uppercase">
                ALFREDO FERRER
              </h1>

              <div className="mt-4 text-lg sm:text-xl font-medium text-[#C59B6D] tracking-wide">
                Tech-Driven Accountant & Remote Finance Specialist
              </div>

              <div className="w-16 h-[2.5px] bg-[#C59B6D] my-6" />

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl font-light">
                {personal.headline}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 font-mono text-xs">
                <div className="px-3 py-1.5 rounded bg-neutral-900/80 border border-neutral-800 text-neutral-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C59B6D]" />
                  <span>9+ Años de Experiencia</span>
                </div>
                <div className="px-3 py-1.5 rounded bg-neutral-900/80 border border-neutral-800 text-neutral-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>US GAAP & QuickBooks Online</span>
                </div>
                <div className="px-3 py-1.5 rounded bg-neutral-900/80 border border-neutral-800 text-neutral-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>Upwork 5.0★ Top Rated</span>
                </div>
                <div className="px-3 py-1.5 rounded bg-neutral-900/80 border border-neutral-800 text-neutral-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  <span>C1 Advanced English</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#about"
                  className="px-7 py-3.5 bg-[#C59B6D] hover:bg-[#B88E5D] text-[#0D0F12] font-bold text-xs sm:text-sm tracking-widest uppercase rounded shadow-lg shadow-black/40 transition-all flex items-center gap-2 group"
                >
                  <span>MÁS SOBRE MÍ</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a
                  href="/docs/CV-Alfredo-Ferrer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 border border-white/30 hover:border-[#C59B6D] text-white hover:text-[#C59B6D] font-semibold text-xs sm:text-sm tracking-widest uppercase rounded transition-all flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  <span>VER RESUME (PDF)</span>
                </a>

                <a
                  href={personal.contact.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 bg-neutral-900/90 border border-neutral-800 hover:border-amber-400 text-xs font-mono text-amber-300 rounded flex items-center gap-1.5 transition-all"
                >
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>Perfil Upwork</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md aspect-[4/5] rounded-xl overflow-hidden border border-neutral-800 shadow-2xl bg-gradient-to-b from-neutral-800/60 to-neutral-950 group">
                <Image
                  src="/ai-hero-desk-banner.jpg"
                  alt="Alfredo Ferrer Workspace"
                  fill
                  priority
                  className="object-cover object-center opacity-85 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F12] via-transparent to-transparent" />
                
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-lg bg-[#0D0F12]/92 backdrop-blur-md border border-[#C59B6D]/30 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white tracking-wider uppercase">
                      DUAL DEGREE: CPA + LLB
                    </div>
                    <div className="text-[11px] text-[#C59B6D] font-mono">
                      Finanzas Corporativas & Derecho
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#C59B6D]/20 border border-[#C59B6D] flex items-center justify-center text-[#C59B6D]">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. ÁREAS DE ESPECIALIDAD                                 */}
      {/* ======================================================== */}
      <section id="specialties" className={`py-16 border-b ${isHybrid ? "bg-[#FFFFFF] border-neutral-200" : "bg-[#13151A] border-neutral-800"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className={`text-xs font-bold tracking-[0.25em] uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
              ÁREAS DE ESPECIALIDAD
            </h2>
            <div className="w-12 h-0.5 bg-[#C59B6D] mx-auto mt-2 mb-3" />
            <p className={`text-xs sm:text-sm font-light ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
              Servicios contables, fiscales y automatización con IA diseñados para operaciones de alto estándar.
            </p>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x ${isHybrid ? "divide-neutral-200" : "divide-neutral-800"}`}>
            <div className="py-6 md:py-0 px-6 text-center group hover:-translate-y-1 transition-transform duration-200">
              <div className={`w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center transition-all ${isHybrid ? "bg-neutral-50 border border-neutral-200 text-[#C59B6D] group-hover:bg-[#C59B6D] group-hover:text-white" : "bg-[#1A1C23] border border-neutral-800 text-[#C59B6D] group-hover:bg-[#C59B6D] group-hover:text-[#0D0F12]"}`}>
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className={`text-xs sm:text-sm font-bold tracking-wider uppercase mb-2 ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                FULL-CYCLE ACCOUNTING
              </h3>
              <p className={`text-xs leading-relaxed ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
                US GAAP, conciliaciones bancarias, cuentas por pagar/cobrar (AP/AR), control de nómina y cierres mensuales.
              </p>
            </div>

            <div className="py-6 md:py-0 px-6 text-center group hover:-translate-y-1 transition-transform duration-200">
              <div className={`w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center transition-all ${isHybrid ? "bg-neutral-50 border border-neutral-200 text-[#C59B6D] group-hover:bg-[#C59B6D] group-hover:text-white" : "bg-[#1A1C23] border border-neutral-800 text-[#C59B6D] group-hover:bg-[#C59B6D] group-hover:text-[#0D0F12]"}`}>
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className={`text-xs sm:text-sm font-bold tracking-wider uppercase mb-2 ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                QUICKBOOKS & AI OPS
              </h3>
              <p className={`text-xs leading-relaxed ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
                Parametrización avanzada de QuickBooks Online, automatización de flujos con Python, n8n y copilotos de IA.
              </p>
            </div>

            <div className="py-6 md:py-0 px-6 text-center group hover:-translate-y-1 transition-transform duration-200">
              <div className={`w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center transition-all ${isHybrid ? "bg-neutral-50 border border-neutral-200 text-[#C59B6D] group-hover:bg-[#C59B6D] group-hover:text-white" : "bg-[#1A1C23] border border-neutral-800 text-[#C59B6D] group-hover:bg-[#C59B6D] group-hover:text-[#0D0F12]"}`}>
                <Scale className="w-6 h-6" />
              </div>
              <h3 className={`text-xs sm:text-sm font-bold tracking-wider uppercase mb-2 ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                LEGAL & COMPLIANCE
              </h3>
              <p className={`text-xs leading-relaxed ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
                Visión jurídica mercantil, contratos de servicios, auditorías internas y cumplimiento normativo corporativo.
              </p>
            </div>

            <div className="py-6 md:py-0 px-6 text-center group hover:-translate-y-1 transition-transform duration-200">
              <div className={`w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center transition-all ${isHybrid ? "bg-neutral-50 border border-neutral-200 text-[#C59B6D] group-hover:bg-[#C59B6D] group-hover:text-white" : "bg-[#1A1C23] border border-neutral-800 text-[#C59B6D] group-hover:bg-[#C59B6D] group-hover:text-[#0D0F12]"}`}>
                <Award className="w-6 h-6" />
              </div>
              <h3 className={`text-xs sm:text-sm font-bold tracking-wider uppercase mb-2 ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                MULTI-ENTITY FINANCE
              </h3>
              <p className={`text-xs leading-relaxed ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
                Job Costing detallado, balances consolidados y reportería gerencial ejecutiva para toma de decisiones ágil.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. SECTION: ABOUT & ACADEMIC QUALIFICATIONS              */}
      {/* ======================================================== */}
      <section id="about" className={`py-20 border-b ${isHybrid ? "bg-[#F9F9FB] border-neutral-200" : "bg-[#0E1013] border-neutral-800"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <h2 className={`text-xs font-bold tracking-[0.25em] uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                SOBRE MÍ
              </h2>
              <div className="w-12 h-0.5 bg-[#C59B6D] mt-2 mb-4" />

              <p className={`text-sm font-semibold tracking-wide ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                Tech-Driven Accountant & Finance Specialist
              </p>
              <p className="text-xs font-mono text-[#C59B6D] mt-1">
                Bilingual CPA & Attorney at Law
              </p>

              <div className={`mt-6 pt-5 border-t space-y-2.5 font-mono text-xs ${isHybrid ? "border-neutral-200 text-neutral-600" : "border-neutral-800 text-neutral-400"}`}>
                <p className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C59B6D] shrink-0" />
                  <span>9+ Años de Experiencia Profesional</span>
                </p>
                <p className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>Full-Cycle US GAAP & QuickBooks Online</span>
                </p>
                <p className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                  <span>Automatización con IA & Flujos n8n/Python</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className={`text-sm sm:text-base leading-relaxed sm:leading-loose text-justify font-light ${isHybrid ? "text-neutral-700" : "text-neutral-300"}`}>
                {personal.about.summary}
              </p>
            </div>
          </div>

          {/* Dual Academic Qualifications (3 Cards) */}
          <div className={`mt-16 pt-12 border-t ${isHybrid ? "border-neutral-200" : "border-neutral-800"}`}>
            <div className="mb-6">
              <h3 className={`text-base sm:text-lg font-bold flex items-center gap-2.5 ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                <GraduationCap className="w-5 h-5 text-[#C59B6D]" />
                <span>Formación Académica Dual & Finanzas Corporativas</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-xl border-l-4 border-l-[#C59B6D] transition-all flex flex-col justify-between shadow-sm ${
                    isHybrid ? "bg-white border border-neutral-200" : "bg-[#14161C] border border-neutral-800"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className={`text-xs sm:text-sm font-bold leading-snug ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                        {edu.degree}
                      </h4>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded shrink-0 ${isHybrid ? "bg-neutral-100 text-neutral-700 border border-neutral-200" : "bg-neutral-800 text-[#C59B6D] border border-neutral-700"}`}>
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[#C59B6D]">
                      {edu.institution} • {edu.location}
                    </p>
                    <p className={`text-xs mt-3 leading-relaxed font-light ${isHybrid ? "text-neutral-600" : "text-neutral-400"}`}>
                      {edu.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className={`mt-5 p-4 rounded-xl border flex items-center gap-3.5 shadow-sm ${isHybrid ? "bg-white border-neutral-200" : "bg-[#14161C] border-neutral-800"}`}>
              <div className="w-10 h-10 rounded-lg bg-[#C59B6D] text-[#0D0F12] flex items-center justify-center font-mono font-bold text-xs shrink-0 shadow-sm">
                C1
              </div>
              <div>
                <p className={`text-xs font-bold ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                  Bilingual Executive Communication (C1 Advanced)
                </p>
                <p className={`text-[11px] font-mono ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
                  Inglés (C1 Advanced - Verificado por EF SET) & Español (Nativo)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. SECTION: CERTIFICATIONS & CREDENTIALS                 */}
      {/* ======================================================== */}
      <section id="certifications" className={`py-20 border-b ${isHybrid ? "bg-[#FFFFFF] border-neutral-200" : "bg-[#111317] border-neutral-800"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[11px] font-mono text-[#C59B6D] mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>Documentación Oficial & Licencias Verificables</span>
            </div>
            <h2 className={`text-xl sm:text-3xl font-extrabold uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
              LICENCIAS & CERTIFICACIONES PROFESIONALES
            </h2>
            <div className="w-12 h-0.5 bg-[#C59B6D] mx-auto mt-2.5 mb-3" />
            <p className={`text-xs sm:text-sm font-light ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
              Haz clic en cualquier credencial para visualizar su registro oficial y documento PDF.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                onClick={() => setActiveCertModal(cert)}
                className={`p-5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between group shadow-sm hover:-translate-y-1 ${
                  isHybrid
                    ? "bg-[#FAFAFB] border-neutral-200 hover:border-[#C59B6D] hover:shadow-md"
                    : "bg-[#16181E] border-neutral-800 hover:border-[#C59B6D] hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded ${isHybrid ? "bg-neutral-100 text-neutral-800 border border-neutral-200" : "bg-neutral-800 text-neutral-300 border border-neutral-700"}`}>
                      {cert.badge}
                    </span>
                    <Eye className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#C59B6D] transition-colors" />
                  </div>

                  <h3 className={`text-xs sm:text-sm font-bold group-hover:text-[#C59B6D] transition-colors leading-snug ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                    {cert.name}
                  </h3>
                  <p className={`text-xs mt-1 ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
                    {cert.issuer}
                  </p>

                  {cert.credentialId && (
                    <p className="text-[10px] font-mono text-neutral-400 mt-2">
                      ID: <span className={isHybrid ? "text-neutral-700" : "text-neutral-300"}>{cert.credentialId}</span>
                    </p>
                  )}
                </div>

                <div className={`mt-4 pt-3 border-t text-[10px] font-mono text-[#C59B6D] flex items-center justify-between ${isHybrid ? "border-neutral-200" : "border-neutral-800"}`}>
                  <span>Ver Documento</span>
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. SECTION: WORK EXPERIENCE (Vertical Timeline)          */}
      {/* ======================================================== */}
      <section id="experience" className={`py-20 border-b ${isHybrid ? "bg-[#F9F9FB] border-neutral-200" : "bg-[#0E1013] border-neutral-800"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-200/80 dark:bg-neutral-800 text-[11px] font-mono text-[#C59B6D] mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Trayectoria Profesional Verificada</span>
            </div>
            <h2 className={`text-xl sm:text-3xl font-extrabold uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
              EXPERIENCIA LABORAL & LÍNEA DE TIEMPO
            </h2>
            <div className="w-12 h-0.5 bg-[#C59B6D] mx-auto mt-2.5 mb-3" />
            <p className={`text-xs sm:text-sm font-light ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
              Interactúa con cada hito para explorar responsabilidades, métricas y automatizaciones aplicadas.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className={`absolute left-4 sm:left-1/2 top-0 bottom-0 w-[2px] sm:-translate-x-1/2 ${isHybrid ? "bg-gradient-to-b from-[#C59B6D] via-neutral-300 to-transparent" : "bg-gradient-to-b from-[#C59B6D] via-neutral-700 to-transparent"}`} />

            <div className="space-y-12">
              {experience.map((exp, idx) => {
                const isEven = idx % 2 === 0;
                const isSelected = selectedExpId === exp.id;
                const aiInnovations = (exp as any).aiInnovations as string[] | undefined;

                return (
                  <div
                    key={exp.id}
                    className={`relative flex flex-col sm:flex-row items-start sm:justify-between ${
                      isEven ? "sm:flex-row-reverse" : ""
                    } group`}
                  >
                    <div
                      className={`absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 w-7 h-7 rounded-full z-20 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform ${
                        isSelected
                          ? "bg-[#C59B6D] border-2 border-white ring-4 ring-[#C59B6D]/30"
                          : isHybrid
                          ? "bg-white border-2 border-[#C59B6D]"
                          : "bg-[#121316] border-2 border-[#C59B6D]"
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full ${isSelected ? "bg-[#0D0F12]" : "bg-[#C59B6D]"}`} />
                    </div>

                    <div className="w-full sm:w-[calc(50%-36px)] pl-12 sm:pl-0 relative">
                      <div className={`hidden sm:block absolute top-[38px] w-[36px] h-[1.5px] z-10 pointer-events-none ${isHybrid ? "bg-neutral-300" : "bg-neutral-700"} ${isEven ? "left-[-36px]" : "right-[-36px]"}`} />

                      <div
                        onClick={() => setSelectedExpId(exp.id)}
                        className={`p-6 sm:p-7 rounded-xl cursor-pointer transition-all text-left shadow-sm hover:shadow-md ${
                          isSelected
                            ? isHybrid
                              ? "bg-white border-2 border-[#C59B6D] ring-2 ring-[#C59B6D]/15"
                              : "bg-[#14161C] border-2 border-[#C59B6D] ring-2 ring-[#C59B6D]/15"
                            : isHybrid
                            ? "bg-white border border-neutral-200 hover:border-[#C59B6D]/60"
                            : "bg-[#14161C] border border-neutral-800 hover:border-[#C59B6D]/60"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-mono font-bold text-[#C59B6D]">
                            {exp.period}
                          </span>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${isHybrid ? "bg-neutral-100 text-neutral-600 border border-neutral-200" : "bg-neutral-800 text-neutral-300 border border-neutral-700"}`}>
                            {exp.type}
                          </span>
                        </div>

                        <h3 className={`text-base font-bold ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                          {exp.role}
                        </h3>

                        <p className="text-xs font-mono text-[#C59B6D] mt-0.5 mb-3">
                          {exp.company} • {exp.location}
                        </p>

                        <p className={`text-xs leading-relaxed font-light ${isHybrid ? "text-neutral-600" : "text-neutral-300"}`}>
                          {(exp as any).description}
                        </p>

                        {isSelected && (
                          <div className={`mt-5 pt-4 border-t space-y-4 ${isHybrid ? "border-neutral-200" : "border-neutral-800"}`}>
                            {exp.achievements && exp.achievements.length > 0 && (
                              <div>
                                <h4 className={`text-xs font-bold tracking-wider uppercase mb-2 ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                                  Logros y Responsabilidades:
                                </h4>
                                <ul className="space-y-1.5 text-xs">
                                  {exp.achievements.map((item: string, i: number) => (
                                    <li key={i} className={`flex items-start gap-2 ${isHybrid ? "text-neutral-600" : "text-neutral-400"}`}>
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#C59B6D] mt-1.5 shrink-0" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {aiInnovations && aiInnovations.length > 0 && (
                              <div className={`p-3.5 rounded-lg border ${isHybrid ? "bg-neutral-50 border-neutral-200" : "bg-neutral-900 border-neutral-800"}`}>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleAiExp(exp.id);
                                  }}
                                  className="w-full flex items-center justify-between text-xs font-bold text-[#C59B6D] cursor-pointer"
                                >
                                  <div className="flex items-center gap-1.5">
                                    <Sparkles className="w-3.5 h-3.5 text-[#C59B6D]" />
                                    <span>Innovaciones con IA ({aiInnovations.length})</span>
                                  </div>
                                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expandedAiExpIds[exp.id] ? "rotate-180" : ""}`} />
                                </button>

                                {expandedAiExpIds[exp.id] && (
                                  <ul className="mt-3 space-y-2 text-xs border-t pt-2 border-neutral-200 dark:border-neutral-800">
                                    {aiInnovations.map((ai: any, i: number) => (
                                      <li key={i} className={isHybrid ? "text-neutral-600" : "text-neutral-400"}>
                                        <div className="font-semibold text-neutral-900 dark:text-white">
                                          {typeof ai === "string" ? ai : ai.title}
                                        </div>
                                        {ai.summary && (
                                          <div className="text-[11px] font-light mt-0.5">
                                            {ai.summary}
                                          </div>
                                        )}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            )}

                            {exp.tags && exp.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {exp.tags.map((tag: string, i: number) => (
                                  <span
                                    key={i}
                                    className={`text-[10px] font-mono px-2 py-0.5 rounded border ${isHybrid ? "bg-neutral-100 text-neutral-700 border-neutral-200" : "bg-neutral-900 text-neutral-300 border-neutral-800"}`}
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. SECTION: FREELANCE & SOCIAL PROOF (Marquee)           */}
      {/* ======================================================== */}
      <section id="freelance" className={`py-20 border-b ${isHybrid ? "bg-[#FFFFFF] border-neutral-200" : "bg-[#111317] border-neutral-800"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[11px] font-mono text-[#C59B6D] mb-3">
                <Star className="w-3.5 h-3.5 fill-[#C59B6D] text-[#C59B6D]" />
                <span>Testimonios & Evaluaciones de Clientes</span>
              </div>
              <h2 className={`text-xl sm:text-3xl font-extrabold uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                REPUTACIÓN VERIFICADA (UPWORK & LINKEDIN)
              </h2>
              <div className="w-12 h-0.5 bg-[#C59B6D] mt-2 mb-2" />
              <p className={`text-xs sm:text-sm font-light ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
                Reseñas auténticas de directores, abogados corporativos y fundadores en EE. UU.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
              <a
                href={personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono transition-all border ${isHybrid ? "bg-[#FAFAFB] text-neutral-800 border-neutral-300 hover:border-[#C59B6D]" : "bg-[#181A22] text-white border-neutral-700 hover:border-[#C59B6D]"}`}
              >
                <Globe className="w-3.5 h-3.5 text-[#0A66C2]" />
                <span>Perfil LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-neutral-400" />
              </a>

              <a
                href={personal.contact.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono transition-all border ${isHybrid ? "bg-[#FAFAFB] text-neutral-800 border-neutral-300 hover:border-[#C59B6D]" : "bg-[#181A22] text-white border-neutral-700 hover:border-[#C59B6D]"}`}
              >
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>Upwork 5.0★</span>
                <ExternalLink className="w-3 h-3 text-neutral-400" />
              </a>
            </div>
          </div>

          <div className={`flex flex-wrap items-center gap-2 mb-6 border-b pb-4 ${isHybrid ? "border-neutral-200" : "border-neutral-800"}`}>
            <button
              onClick={() => setTestimonialTab("all")}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                testimonialTab === "all"
                  ? "bg-[#C59B6D] text-[#0D0F12] font-bold shadow"
                  : isHybrid
                  ? "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
              }`}
            >
              <span>Todos</span>
              <span className="px-1.5 py-0.2 rounded-full bg-black/20 text-[10px]">
                {(freelanceTestimonials?.length || 0) + (linkedinRecommendations?.length || 0)}
              </span>
            </button>

            <button
              onClick={() => setTestimonialTab("upwork")}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                testimonialTab === "upwork"
                  ? "bg-[#C59B6D] text-[#0D0F12] font-bold shadow"
                  : isHybrid
                  ? "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
              }`}
            >
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>Upwork</span>
              <span className="px-1.5 py-0.2 rounded-full bg-black/20 text-[10px]">
                {freelanceTestimonials?.length || 0}
              </span>
            </button>

            <button
              onClick={() => setTestimonialTab("linkedin")}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                testimonialTab === "linkedin"
                  ? "bg-[#C59B6D] text-[#0D0F12] font-bold shadow"
                  : isHybrid
                  ? "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
              }`}
            >
              <span>LinkedIn</span>
              <span className="px-1.5 py-0.2 rounded-full bg-black/20 text-[10px]">
                {linkedinRecommendations?.length || 0}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Desplazamiento continuo • Coloca el cursor sobre una tarjeta para pausar</span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setIsMarqueePaused(!isMarqueePaused)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-mono transition-all cursor-pointer ${
                  isHybrid
                    ? "bg-white border-neutral-200 text-neutral-700 hover:border-[#C59B6D]"
                    : "bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-[#C59B6D]"
                }`}
                title={isMarqueePaused ? "Reanudar" : "Pausar"}
              >
                {isMarqueePaused ? (
                  <>
                    <Play className="w-2.5 h-2.5 fill-emerald-500 text-emerald-500" />
                    <span>Reanudar</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                    <span>Pausar</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Infinite Marquee Track with Edge Fades */}
          <div className="relative w-full overflow-hidden py-4 -mx-6 sm:-mx-10 lg:-mx-16 px-6 sm:px-10 lg:px-16">
            <div className={`absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-20 pointer-events-none ${isHybrid ? "bg-gradient-to-r from-white via-white/80 to-transparent" : "bg-gradient-to-r from-[#111317] via-[#111317]/80 to-transparent"}`} />
            <div className={`absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-20 pointer-events-none ${isHybrid ? "bg-gradient-to-l from-white via-white/80 to-transparent" : "bg-gradient-to-l from-[#111317] via-[#111317]/80 to-transparent"}`} />

            <div
              key={testimonialTab}
              style={{ animationPlayState: isMarqueePaused ? "paused" : undefined }}
              className="animate-marquee-slow flex items-stretch gap-5"
            >
              {marqueeList.map((item: any, idx: number) => (
                <div
                  key={`${item.id}-${idx}`}
                  className={`w-[320px] sm:w-[400px] shrink-0 p-6 rounded-xl flex flex-col justify-between border transition-all text-left select-none shadow-sm hover:shadow-md ${
                    isHybrid ? "bg-[#FAFAFB] border-neutral-200 hover:border-[#C59B6D]" : "bg-[#16181E] border-neutral-800 hover:border-[#C59B6D]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#0D0F12] text-[#C59B6D] font-bold text-xs flex items-center justify-center font-mono border border-[#C59B6D]/30">
                          {item.initials}
                        </div>
                        <div>
                          <div className={`text-xs font-bold ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                            {item.author}
                          </div>
                          <div className="text-[10px] text-neutral-400 font-mono">
                            {item.role}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1">
                        <Star className="w-2.5 h-2.5 fill-current" />
                        <span>5.0</span>
                      </span>
                    </div>

                    <p className={`text-xs italic leading-relaxed font-light ${isHybrid ? "text-neutral-600" : "text-neutral-300"}`}>
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className={`mt-5 pt-3 border-t flex justify-between items-center text-[10px] font-mono text-neutral-400 ${isHybrid ? "border-neutral-200" : "border-neutral-800"}`}>
                    <span>{item.relationship}</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. SECTION: SOFTWARE ECOSYSTEM                           */}
      {/* ======================================================== */}
      <section id="tech-stack" className={`py-20 border-b ${isHybrid ? "bg-[#F9F9FB] border-neutral-200" : "bg-[#0E1013] border-neutral-800"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-200/80 dark:bg-neutral-800 text-[11px] font-mono text-[#C59B6D] mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>Stack Operativo & Automatizaciones</span>
            </div>
            <h2 className={`text-xl sm:text-3xl font-extrabold uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
              ECOSISTEMA DE SOFTWARE & HERRAMIENTAS
            </h2>
            <div className="w-12 h-0.5 bg-[#C59B6D] mx-auto mt-2.5 mb-3" />
            <p className={`text-xs sm:text-sm font-light ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
              Sistemas contables enterprise, copilotos de código con IA, pipelines de automatización y plataformas cloud.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {softwareTools.map((tool) => (
              <div
                key={tool.id}
                className={`p-4 sm:p-5 rounded-xl border flex flex-col justify-between transition-all group shadow-sm hover:-translate-y-1 ${
                  isHybrid ? "bg-white border-neutral-200 hover:border-[#C59B6D] hover:shadow-md" : "bg-[#14161C] border-neutral-800 hover:border-[#C59B6D] hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-all ${isHybrid ? "bg-neutral-50 border-neutral-200" : "bg-neutral-900 border-neutral-800"}`}>
                      {tool.icon}
                    </div>
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${isHybrid ? "bg-neutral-100 text-neutral-700 border-neutral-200" : "bg-neutral-800 text-neutral-300 border-neutral-700"}`}>
                      {tool.badge}
                    </span>
                  </div>

                  <h3 className={`text-xs sm:text-sm font-bold group-hover:text-[#C59B6D] transition-colors leading-tight ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                    {tool.name}
                  </h3>
                  <p className="text-[10px] font-mono text-[#C59B6D] mt-0.5">
                    {tool.category}
                  </p>
                  <p className={`text-[11px] mt-2 leading-relaxed line-clamp-2 font-light ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
                    {tool.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 8. FOOTER                                                */}
      {/* ======================================================== */}
      <footer id="contact" className="bg-[#0C0D10] text-white py-16 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center justify-between border-b border-neutral-800 pb-12">
            
            <div className="lg:col-span-5">
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-wider text-white uppercase leading-tight">
                ¿CONSTRUIMOS JUNTOS TU OPERACIÓN FINANCIERA?
              </h3>
              <div className="w-12 h-0.5 bg-[#C59B6D] my-3" />
              <p className="text-xs text-neutral-400 font-light max-w-md leading-relaxed">
                Disponible para contratos remotos corporativos en EE. UU., despliegue de automatizaciones y consultoría de QuickBooks Online.
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-wrap items-center justify-start lg:justify-end gap-6 sm:gap-8 text-xs font-mono">
              <a href={`mailto:${personal.contact.email}`} className="flex items-center gap-3 text-neutral-300 hover:text-[#C59B6D] transition-colors group">
                <div className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#C59B6D] group-hover:border-[#C59B6D] transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">E-Mail</div>
                  <span className="text-white group-hover:text-[#C59B6D] transition-colors">{personal.contact.email}</span>
                </div>
              </a>

              <a href={personal.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-neutral-300 hover:text-[#C59B6D] transition-colors group">
                <div className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#C59B6D] group-hover:border-[#C59B6D] transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Teléfono / WhatsApp</div>
                  <span className="text-white group-hover:text-[#C59B6D] transition-colors">{personal.contact.phoneFormatted}</span>
                </div>
              </a>

              <a href={personal.contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-neutral-300 hover:text-[#C59B6D] transition-colors group">
                <div className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#C59B6D] group-hover:border-[#C59B6D] transition-colors">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">LinkedIn</div>
                  <span className="text-white group-hover:text-[#C59B6D] transition-colors">/in/alfredojferrer</span>
                </div>
              </a>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 font-mono gap-4">
            <div>
              © {new Date().getFullYear()} Alfredo Ferrer. Propuesta de Hoy (Arquitectura original completa).
            </div>
            <div className="flex gap-6">
              <a href="#hero" className="hover:text-white transition-colors">Volver Arriba ↑</a>
              <a href="/" className="hover:text-[#C59B6D] transition-colors underline">Ver Página Original</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {activeCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="max-w-lg w-full p-6 sm:p-7 rounded-xl bg-white text-neutral-900 border border-neutral-200 shadow-2xl relative">
            <button
              onClick={() => setActiveCertModal(null)}
              className="absolute top-4 right-4 w-7 h-7 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-[#C59B6D]" />
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#C59B6D]">
                Documento de Acreditación Oficial
              </span>
            </div>

            <h3 className="text-lg font-bold text-neutral-900 leading-snug">
              {activeCertModal.name}
            </h3>
            <p className="text-xs text-neutral-500 mt-0.5">{activeCertModal.issuer}</p>

            <div className="mt-4 p-3.5 rounded-lg bg-neutral-50 border border-neutral-200 space-y-2 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-500">Estado:</span>
                <span className="font-semibold text-emerald-700">{activeCertModal.badge}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Fecha de Emisión:</span>
                <span className="text-neutral-800">{activeCertModal.issued}</span>
              </div>
              {activeCertModal.credentialId && (
                <div className="flex justify-between">
                  <span className="text-neutral-500">ID Licencia:</span>
                  <span className="text-neutral-800">{activeCertModal.credentialId}</span>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={activeCertModal.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 rounded bg-[#C59B6D] hover:bg-[#B88E5D] text-xs font-mono font-bold uppercase tracking-wider text-[#0D0F12] text-center flex items-center justify-center gap-2 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Abrir PDF Oficial</span>
              </a>
              <button
                onClick={() => setActiveCertModal(null)}
                className="px-4 py-2.5 rounded bg-neutral-100 hover:bg-neutral-200 text-xs font-mono text-neutral-700"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
