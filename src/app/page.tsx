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
  Eye,
  Play,
  Pause,
  Cpu,
  MapPin,
  Calendar,
  Languages,
  Scale,
  Send,
  Phone,
  Globe,
  ArrowUpRight,
  Layers,
  Sun,
  Moon,
} from "lucide-react";

export default function PortfolioPage() {
  const [lang, setLang] = useState<"en" | "es">("en");
  const [themeMode, setThemeMode] = useState<"hybrid" | "dark">("hybrid");
  const isHybrid = themeMode === "hybrid";
  const {
    personal,
    experience,
    freelanceTestimonials,
    linkedinRecommendations = [],
    certifications,
  } = portfolioData;

  const [selectedExpId, setSelectedExpId] = useState<string>(experience[0]?.id || "");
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

  const t = {
    en: {
      nav: {
        specialties: "Specialties",
        experience: "Experience",
        about: "About Me",
        testimonials: "Testimonials",
        credentials: "Credentials",
        techStack: "Tech Stack",
        contact: "Direct Contact",
      },
      hero: {
        badge: "Bilingual CPA & Legal Intelligence Specialist",
        title: "ALFREDO FERRER",
        subtitle: "Tech-Driven Accountant | Lawyer",
        headline: "Bilingual CPA with 9+ years of experience delivering accurate, technology-driven financial operations, US GAAP compliance, and intelligent process automation for US and international businesses.",
        stats: {
          experience: "9+ Years Experience",
          gaap: "US GAAP & Accounting",
          upwork: "Upwork 5.0★ Top Rated Plus",
          english: "C1 Advanced English",
        },
        buttons: {
          github: "GITHUB PROFILE",
          resume: "VIEW RESUME (PDF)",
          upwork: "UPWORK PROFILE",
        },
        cardBadge: {
          title: "9+ YEARS OF EXPERIENCE",
          subtitle: "Dual Degree: CPA + Attorney at Law",
        },
      },
      aboutIntro: {
        tag: "ABOUT ME",
        title: "Hi, I'm Alfredo. I make financial operations calm, accurate, and automated.",
        body: "Over the past 9+ years as a bilingual CPA, I've worked remotely with US and international companies to take the headache out of financial operations. From day-to-day bookkeeping, reconciliations, and AP/AR to multi-entity reporting across construction, logistics, and services—I keep your books spotless. But I also build modern AI automations and workflows so your team spends less time copying data and more time growing.",
        pills: [
          "✨ 9+ Years Bilingual Remote CPA",
          "📊 Spotless Multi-Entity Books & Closes",
          "⚡ AI Workflows & Process Automations",
        ],
      },
      specialties: {
        tag: "AREAS OF EXPERTISE",
        title: "CORE SPECIALIZATIONS & VALUE DELIVERY",
        subtitle: "High-precision financial management, regulatory compliance, and intelligent automation designed for global businesses.",
        cards: [
          {
            title: "FULL-CYCLE ACCOUNTING",
            desc: "US GAAP compliance, multi-currency reconciliations, AP/AR workflows, job costing, and executive month-end close.",
          },
          {
            title: "PROCESS AUTOMATION",
            desc: "Workflow orchestration, custom Python tools, n8n pipelines, API integrations, and autonomous AI agents to eliminate manual administrative bottlenecks.",
          },
          {
            title: "LEGAL & COMPLIANCE",
            desc: "Corporate legal oversight, service agreements, internal audit readiness, cross-border entity structuring, and commercial compliance.",
          },
          {
            title: "MULTI-ENTITY FINANCE",
            desc: "Project-based job costing, consolidated balance sheets, and real-time executive financial modeling for rapid decision-making.",
          },
        ],
      },
      experience: {
        tag: "SELECTED WORK EXPERIENCE",
        title: "CAREER RECORD & KEY ENGAGEMENTS",
        subtitle: "Verified professional track record in corporate accounting management and remote finance for US firms.",
        achievementsTitle: "Key Achievements & Responsibilities:",
        aiTitle: "AI & Automation Deployments:",
        sidebar: {
          title: "ABOUT ME",
          locationLabel: "Location",
          locationVal: "Maracaibo, Venezuela (Global Remote)",
          expLabel: "Experience",
          expVal: "9+ Years in Finance & Auditing",
          dualLabel: "Dual Degree",
          dualVal: "Certified Public Accountant (CPA) + Attorney at Law (LLB)",
          langLabel: "Languages",
          langVal: "English (C1 Advanced) & Spanish (Native)",
          upworkLabel: "Upwork Reputation",
          upworkVal: "5.0 / 5.0 ★ Flawless Rating",
          availLabel: "Availability",
          availVal: "Immediate / Remote US Contracts",
          cta: "Send Direct Message",
        },
      },
      testimonials: {
        tag: "CLIENT TESTIMONIALS & ENDORSEMENTS",
        title: "VERIFIED REPUTATION (UPWORK & LINKEDIN)",
        subtitle: "Authentic evaluations and endorsements from executives, corporate attorneys, and US company founders.",
        tabs: {
          all: "All Reviews",
          upwork: "Upwork Reviews",
          linkedin: "LinkedIn Recommendations",
        },
        marqueeHint: "Continuous motion • Hover over any card to pause and read",
        playBtn: "Resume",
        pauseBtn: "Pause",
        linkedinBtn: "LinkedIn Profile",
        upworkBtn: "Upwork 5.0★",
      },
      certifications: {
        tag: "VERIFIED CREDENTIALS & LICENSES",
        title: "PROFESSIONAL CERTIFICATIONS & LICENSES",
        subtitle: "Official academic backing and verifiable licenses. Click any card to inspect the official document.",
        viewDoc: "View Document",
        modal: {
          tag: "Official Credential Record",
          status: "Status:",
          issued: "Issue Date:",
          licenseId: "License ID:",
          score: "Verified Score:",
          openPdf: "Open Official PDF",
          close: "Close",
        },
      },
      techStack: {
        tag: "OPERATIONAL SYSTEMS & TOOLS",
        title: "SOFTWARE & AI COPILOT ECOSYSTEM",
        subtitle: "Enterprise accounting platforms, spreadsheet modeling, AI coding copilots, and workflow automation platforms.",
      },
      footer: {
        headline: "LET'S BUILD YOUR FINANCIAL OPERATION TOGETHER",
        subtitle: "Available for remote US corporate contracts, process automation deployments, and executive accounting consulting.",
        emailLabel: "E-MAIL",
        phoneLabel: "PHONE / WHATSAPP",
        linkedinLabel: "LINKEDIN",
        copyright: "© " + new Date().getFullYear() + " Alfredo Ferrer. Redesigned with refined editorial aesthetics.",
        top: "Back to Top ↑",
        original: "View Original Version",
      },
    },
    es: {
      nav: {
        specialties: "Especialidades",
        experience: "Experiencia",
        about: "Sobre Mí",
        testimonials: "Testimonios",
        credentials: "Credenciales",
        techStack: "Sistemas",
        contact: "Contacto Directo",
      },
      hero: {
        badge: "CPA Bilingüe & Especialista en Inteligencia Legal",
        title: "ALFREDO FERRER",
        subtitle: "Contador Tecnológico | Abogado",
        headline: "CPA bilingüe con más de 9 años de experiencia entregando operaciones financieras precisas, cumplimiento US GAAP y automatización inteligente de procesos para empresas en EE. UU. e internacionales.",
        stats: {
          experience: "9+ Años de Experiencia",
          gaap: "US GAAP & Contabilidad Integral",
          upwork: "Upwork 5.0★ Top Rated Plus",
          english: "Inglés C1 Avanzado",
        },
        buttons: {
          github: "PERFIL GITHUB",
          resume: "VER RESUME (PDF)",
          upwork: "PERFIL UPWORK",
        },
        cardBadge: {
          title: "9+ AÑOS DE EXPERIENCIA",
          subtitle: "Doble Titulación: CPA + Abogado",
        },
      },
      aboutIntro: {
        tag: "SOBRE MÍ",
        title: "Hola, soy Alfredo. Hago que tus operaciones financieras sean ordenadas, confiables y automatizadas.",
        body: "Durante más de 9 años como CPA bilingüe, he colaborado en remoto con empresas de EE. UU. e internacionales para quitarles el dolor de cabeza de sus finanzas. Me encargo de todo el ciclo contable: conciliaciones, cuentas por cobrar/pagar, costeo de proyectos y cierres mensuales en industrias como construcción, logística y servicios. Además, diseño integraciones y automatizaciones con IA para que tu equipo pase menos tiempo copiando datos y más tiempo creciendo.",
        pills: [
          "✨ 9+ Años como CPA Remoto Bilingüe",
          "📊 Contabilidad Multi-Entidad & Cierres Impecables",
          "⚡ Flujos de Automatización & IA",
        ],
      },
      specialties: {
        tag: "ÁREAS DE ESPECIALIDAD",
        title: "ESPECIALIZACIONES CLAVE & VALOR AGREGADO",
        subtitle: "Gestión financiera de alta precisión, cumplimiento normativo y automatización inteligente para negocios globales.",
        cards: [
          {
            title: "FULL-CYCLE ACCOUNTING",
            desc: "Cumplimiento US GAAP, conciliaciones multimoneda, flujos AP/AR, costeo por proyecto (Job Costing) y cierre contable mensual ejecutivo.",
          },
          {
            title: "PROCESS AUTOMATION",
            desc: "Orquestación de flujos de trabajo, scripts personalizados en Python, pipelines con n8n, integraciones API y agentes autónomos de IA para eliminar cuellos de botella administrativos.",
          },
          {
            title: "LEGAL & COMPLIANCE",
            desc: "Supervisión legal mercantil, redacción de acuerdos de servicio, preparación para auditorías internas y cumplimiento normativo corporativo.",
          },
          {
            title: "MULTI-ENTITY FINANCE",
            desc: "Costeo por proyectos (Job Costing), balances consolidados y reportería gerencial ejecutiva en tiempo real para toma ágil de decisiones.",
          },
        ],
      },
      experience: {
        tag: "EXPERIENCIA LABORAL SELECCIONADA",
        title: "TRAYECTORIA PROFESIONAL & HITOS CLAVE",
        subtitle: "Historial profesional verificado en gestión contable corporativa y finanzas remotas para firmas en EE. UU.",
        achievementsTitle: "Logros y Responsabilidades Clave:",
        aiTitle: "Innovaciones & Automatizaciones con IA:",
        sidebar: {
          title: "SOBRE MÍ",
          locationLabel: "Ubicación",
          locationVal: "Maracaibo, Venezuela (Remoto Global)",
          expLabel: "Experiencia",
          expVal: "9+ Años en Finanzas y Auditoría",
          dualLabel: "Formación Dual",
          dualVal: "Contador Público (CPA) + Abogado (LLB)",
          langLabel: "Idiomas",
          langVal: "Inglés C1 Avanzado & Español Nativo",
          upworkLabel: "Reputación Upwork",
          upworkVal: "5.0 / 5.0 ★ Calificación Impecable",
          availLabel: "Disponibilidad",
          availVal: "Inmediata / Contratos Remotos en EE. UU.",
          cta: "Enviar Mensaje Directo",
        },
      },
      testimonials: {
        tag: "TESTIMONIOS & RECOMENDACIONES",
        title: "REPUTACIÓN VERIFICADA (UPWORK & LINKEDIN)",
        subtitle: "Evaluaciones y respaldos auténticos de directores, abogados corporativos y fundadores de empresas en EE. UU.",
        tabs: {
          all: "Todas las Reseñas",
          upwork: "Reseñas Upwork",
          linkedin: "Recomendaciones LinkedIn",
        },
        marqueeHint: "Movimiento continuo • Posa el cursor sobre cualquier tarjeta para pausar y leer",
        playBtn: "Reanudar",
        pauseBtn: "Pausar",
        linkedinBtn: "Perfil LinkedIn",
        upworkBtn: "Upwork 5.0★",
      },
      certifications: {
        tag: "DOCUMENTACIÓN OFICIAL & LICENCIAS",
        title: "LICENCIAS & CERTIFICACIONES PROFESIONALES",
        subtitle: "Acreditaciones académicas y licencias oficiales verificables. Haz clic en cualquier tarjeta para abrir el PDF.",
        viewDoc: "Ver Documento",
        modal: {
          tag: "Documento de Acreditación Oficial",
          status: "Estado:",
          issued: "Fecha de Emisión:",
          licenseId: "ID de Licencia:",
          score: "Puntaje Verificado:",
          openPdf: "Abrir PDF Oficial",
          close: "Cerrar",
        },
      },
      techStack: {
        tag: "SISTEMAS OPERATIVOS & HERRAMIENTAS",
        title: "ECOSISTEMA DE SOFTWARE & COPILOTOS DE IA",
        subtitle: "Plataformas contables enterprise, entornos de desarrollo asistidos por IA y motores de automatización en operaciones diarias.",
      },
      footer: {
        headline: "¿CONSTRUIMOS JUNTOS TU OPERACIÓN FINANCIERA?",
        subtitle: "Disponible para contratos corporativos remotos en EE. UU., despliegue de automatizaciones y consultoría financiera ejecutiva.",
        emailLabel: "CORREO ELECTRÓNICO",
        phoneLabel: "TELÉFONO / WHATSAPP",
        linkedinLabel: "LINKEDIN",
        copyright: "© " + new Date().getFullYear() + " Alfredo Ferrer. Rediseñado con estética editorial refinada.",
        top: "Volver Arriba ↑",
        original: "Ver Versión Original",
      },
    },
  }[lang];

  // Testimonials data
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

  const currentExp: any = experience.find((e) => e.id === selectedExpId) || experience[0];

  return (
    <div className={`transition-colors duration-300 ${isHybrid ? "bg-[#FFFFFF] text-neutral-800" : "bg-[#0E1013] text-neutral-200"}`}>
      
      {/* ======================================================== */}
      {/* 1. HERO SECTION (Dark & Luxury, as in Reference Image)   */}
      {/* ======================================================== */}
      <section id="hero" className="relative w-full bg-[#0D0F12] text-white overflow-hidden border-b border-neutral-800">
        <div className="absolute top-0 right-1/4 w-[650px] h-[650px] bg-[#C59B6D]/12 rounded-full blur-[170px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-neutral-900/60 rounded-full blur-[140px] pointer-events-none" />

        {/* Top Navbar */}
        <header className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-8 pb-4 flex items-center justify-between">
          {/* Brand Monogram */}
          <a href="#hero" className="flex items-center group cursor-pointer" title="Alfredo Ferrer">
            <span className="text-2xl font-extrabold tracking-widest text-white border-2 border-[#C59B6D] group-hover:bg-[#C59B6D] group-hover:text-[#0D0F12] px-3 py-1 rounded transition-colors shadow-sm">
              AF
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs sm:text-sm font-semibold tracking-wider uppercase text-neutral-300">
            <a href="#specialties" className="hover:text-[#C59B6D] transition-colors">{t.nav.specialties}</a>
            <a href="#experience" className="hover:text-[#C59B6D] transition-colors">{t.nav.experience}</a>
            <a href="#about" className="hover:text-[#C59B6D] transition-colors">{t.nav.about}</a>
            <a href="#testimonials" className="hover:text-[#C59B6D] transition-colors">{t.nav.testimonials}</a>
            <a href="#certifications" className="hover:text-[#C59B6D] transition-colors">{t.nav.credentials}</a>
            <a href="#tech-stack" className="hover:text-[#C59B6D] transition-colors">{t.nav.techStack}</a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="flex items-center bg-neutral-900 border border-neutral-700/80 rounded-lg p-0.5 font-mono text-xs">
              <button
                onClick={() => setLang("en")}
                className={`px-2 py-1 rounded transition-all cursor-pointer ${
                  lang === "en" ? "bg-[#C59B6D] text-[#0D0F12] font-bold" : "text-neutral-400 hover:text-white"
                }`}
                title="English"
              >
                EN
              </button>
              <button
                onClick={() => setLang("es")}
                className={`px-2 py-1 rounded transition-all cursor-pointer ${
                  lang === "es" ? "bg-[#C59B6D] text-[#0D0F12] font-bold" : "text-neutral-400 hover:text-white"
                }`}
                title="Español"
              >
                ES
              </button>
            </div>

            {/* Theme Switcher */}
            <div className="flex items-center bg-neutral-900 border border-neutral-700/80 rounded-lg p-0.5 font-mono text-xs">
              <button
                onClick={() => setThemeMode(isHybrid ? "dark" : "hybrid")}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded text-neutral-300 hover:text-white transition-all cursor-pointer"
                title={isHybrid ? "Switch to Dark Mode" : "Switch to Light/Hybrid Mode"}
              >
                {isHybrid ? <Moon className="w-3.5 h-3.5 text-[#C59B6D]" /> : <Sun className="w-3.5 h-3.5 text-[#C59B6D]" />}
                <span className="hidden sm:inline text-xs">{isHybrid ? "Dark" : "Light"}</span>
              </button>
            </div>

            <a
              href={personal.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase py-2.5 px-5 rounded border border-[#C59B6D]/70 text-[#C59B6D] hover:bg-[#C59B6D] hover:text-[#0D0F12] transition-all cursor-pointer"
            >
              <span>{t.nav.contact}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* Hero Identity Main Grid */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-20 sm:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-[#C59B6D]/40 text-xs sm:text-sm font-mono text-[#C59B6D] uppercase mb-5">
                <span className="w-2 h-2 rounded-full bg-[#C59B6D] animate-pulse" />
                <span>{t.hero.badge}</span>
              </div>

              {/* Increased font size for title (+2pt) */}
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white leading-none uppercase">
                {t.hero.title}
              </h1>

              {/* Increased font size for subtitle (+2pt) */}
              <div className="mt-5 text-xl sm:text-2xl font-semibold text-[#C59B6D] tracking-wide">
                {t.hero.subtitle}
              </div>

              {/* Accent horizontal divider line from Reference Image */}
              <div className="w-20 h-[3px] bg-[#C59B6D] my-6" />

              {/* Body text with higher readability */}
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl font-light">
                {t.hero.headline}
              </p>

              {/* Metrics Pills */}
              <div className="mt-7 flex flex-wrap gap-3 font-mono text-xs sm:text-sm">
                <div className="px-3.5 py-2 rounded bg-neutral-900/80 border border-neutral-800 text-neutral-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C59B6D]" />
                  <span>{t.hero.stats.experience}</span>
                </div>
                <div className="px-3.5 py-2 rounded bg-neutral-900/80 border border-neutral-800 text-neutral-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>{t.hero.stats.gaap}</span>
                </div>
                <div className="px-3.5 py-2 rounded bg-neutral-900/80 border border-neutral-800 text-neutral-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>{t.hero.stats.upwork}</span>
                </div>
                <div className="px-3.5 py-2 rounded bg-neutral-900/80 border border-neutral-800 text-neutral-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-400" />
                  <span>{t.hero.stats.english}</span>
                </div>
              </div>

              {/* Action Buttons styled exactly on a single line */}
              <div className="mt-9 flex flex-nowrap items-center gap-3 sm:gap-4 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
                <a
                  href={personal.contact.github || "https://github.com/alfredojfp"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 sm:px-6 py-3.5 sm:py-4 bg-[#C59B6D] hover:bg-[#B88E5D] text-[#0D0F12] font-extrabold text-xs sm:text-sm tracking-wider uppercase rounded shadow-lg shadow-black/40 transition-all flex items-center gap-2 whitespace-nowrap shrink-0 group cursor-pointer"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current text-[#0D0F12]" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>{t.hero.buttons.github}</span>
                </a>

                <a
                  href="/docs/CV-Alfredo-Ferrer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 sm:px-6 py-3.5 sm:py-4 border border-white/30 hover:border-[#C59B6D] text-white hover:text-[#C59B6D] font-bold text-xs sm:text-sm tracking-wider uppercase rounded transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t.hero.buttons.resume}</span>
                </a>

                <a
                  href={personal.contact.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 sm:px-6 py-3.5 sm:py-4 bg-neutral-900/90 border border-neutral-800 hover:border-amber-400 text-xs sm:text-sm font-mono text-amber-300 rounded flex items-center gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{t.hero.buttons.upwork}</span>
                </a>
              </div>
            </div>

            {/* Right Desk Photography / Portrait Card Column */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md aspect-[4/5] rounded-xl overflow-hidden border border-neutral-800 shadow-2xl bg-gradient-to-b from-neutral-800/60 to-neutral-950 group">
                <Image
                  src="/ai-hero-desk-banner.jpg"
                  alt="Alfredo Ferrer - CPA & Legal Specialist Workspace"
                  fill
                  priority
                  className="object-cover object-center opacity-85 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F12] via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 p-4 sm:p-5 rounded-lg bg-[#0D0F12]/92 backdrop-blur-md border border-[#C59B6D]/30 flex items-center justify-between">
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-white tracking-wider uppercase">
                      {t.hero.cardBadge.title}
                    </div>
                    <div className="text-xs text-[#C59B6D] font-mono mt-0.5">
                      {t.hero.cardBadge.subtitle}
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#C59B6D]/20 border border-[#C59B6D] flex items-center justify-center text-[#C59B6D]">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. SECTION: ABOUT ME (Warm, Conversational & Engaging)    */}
      {/* ======================================================== */}
      <section
        id="about"
        className={`py-16 sm:py-20 border-b transition-colors ${
          isHybrid ? "bg-[#FAF9F6] border-neutral-200" : "bg-[#111317] border-neutral-800"
        }`}
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-10 text-center">
          <span className={`text-sm sm:text-base font-bold tracking-[0.25em] uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
            {t.aboutIntro.tag}
          </span>
          <div className="w-14 h-0.5 bg-[#C59B6D] mx-auto mt-2.5 mb-6" />

          <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight ${isHybrid ? "text-neutral-900" : "text-white"}`}>
            {t.aboutIntro.title}
          </h2>

          <p className={`mt-6 text-base sm:text-lg leading-relaxed sm:leading-loose font-normal max-w-3xl mx-auto ${isHybrid ? "text-neutral-700" : "text-neutral-300"}`}>
            {t.aboutIntro.body}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-mono text-xs sm:text-sm">
            <span className={`px-4 py-2 rounded-full border ${isHybrid ? "bg-white border-neutral-200 text-neutral-700 shadow-xs" : "bg-neutral-900 border-neutral-800 text-neutral-300"}`}>
              {t.aboutIntro.pills[0]}
            </span>
            <span className={`px-4 py-2 rounded-full border ${isHybrid ? "bg-white border-neutral-200 text-neutral-700 shadow-xs" : "bg-neutral-900 border-neutral-800 text-neutral-300"}`}>
              {t.aboutIntro.pills[1]}
            </span>
            <span className={`px-4 py-2 rounded-full border ${isHybrid ? "bg-white border-neutral-200 text-neutral-700 shadow-xs" : "bg-neutral-900 border-neutral-800 text-neutral-300"}`}>
              {t.aboutIntro.pills[2]}
            </span>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. SECTION: ÁREAS DE ESPECIALIDAD (Clean 4 Columns)      */}
      {/* WITH PROCESS AUTOMATION (NO QUICKBOOKS MENTION)          */}
      {/* ======================================================== */}
      <section id="specialties" className={`py-20 border-b ${isHybrid ? "bg-white border-neutral-200" : "bg-[#13151A] border-neutral-800"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className={`text-sm sm:text-base font-bold tracking-[0.25em] uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
              {t.specialties.tag}
            </span>
            <div className="w-14 h-0.5 bg-[#C59B6D] mx-auto mt-2.5 mb-4" />
            <h2 className={`text-2xl sm:text-4xl font-extrabold uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
              {t.specialties.title}
            </h2>
            <p className={`text-sm sm:text-base font-light mt-2 ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
              {t.specialties.subtitle}
            </p>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x ${isHybrid ? "divide-neutral-200" : "divide-neutral-800"}`}>
            
            {/* Column 1: Full-Cycle Accounting */}
            <div className="py-8 md:py-4 px-6 text-center group hover:-translate-y-1.5 transition-transform duration-200">
              <div className={`w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center text-[#C59B6D] shadow-sm transition-all ${isHybrid ? "bg-neutral-50 border border-neutral-200 group-hover:bg-[#C59B6D] group-hover:text-white" : "bg-[#1A1C23] border border-neutral-800 group-hover:bg-[#C59B6D] group-hover:text-[#0D0F12]"}`}>
                <Briefcase className="w-7 h-7" />
              </div>
              <h3 className={`text-base sm:text-lg font-bold tracking-wider uppercase mb-2.5 ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                {t.specialties.cards[0].title}
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${isHybrid ? "text-neutral-600" : "text-neutral-400"}`}>
                {t.specialties.cards[0].desc}
              </p>
            </div>

            {/* Column 2: Process Automation (Requested: NO mention of QuickBooks!) */}
            <div className="py-8 md:py-4 px-6 text-center group hover:-translate-y-1.5 transition-transform duration-200">
              <div className={`w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center text-[#C59B6D] shadow-sm transition-all ${isHybrid ? "bg-neutral-50 border border-neutral-200 group-hover:bg-[#C59B6D] group-hover:text-white" : "bg-[#1A1C23] border border-neutral-800 group-hover:bg-[#C59B6D] group-hover:text-[#0D0F12]"}`}>
                <Cpu className="w-7 h-7" />
              </div>
              <h3 className={`text-base sm:text-lg font-bold tracking-wider uppercase mb-2.5 ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                {t.specialties.cards[1].title}
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${isHybrid ? "text-neutral-600" : "text-neutral-400"}`}>
                {t.specialties.cards[1].desc}
              </p>
            </div>

            {/* Column 3: Legal & Compliance */}
            <div className="py-8 md:py-4 px-6 text-center group hover:-translate-y-1.5 transition-transform duration-200">
              <div className={`w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center text-[#C59B6D] shadow-sm transition-all ${isHybrid ? "bg-neutral-50 border border-neutral-200 group-hover:bg-[#C59B6D] group-hover:text-white" : "bg-[#1A1C23] border border-neutral-800 group-hover:bg-[#C59B6D] group-hover:text-[#0D0F12]"}`}>
                <Scale className="w-7 h-7" />
              </div>
              <h3 className={`text-base sm:text-lg font-bold tracking-wider uppercase mb-2.5 ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                {t.specialties.cards[2].title}
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${isHybrid ? "text-neutral-600" : "text-neutral-400"}`}>
                {t.specialties.cards[2].desc}
              </p>
            </div>

            {/* Column 4: Multi-Entity Finance */}
            <div className="py-8 md:py-4 px-6 text-center group hover:-translate-y-1.5 transition-transform duration-200">
              <div className={`w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center text-[#C59B6D] shadow-sm transition-all ${isHybrid ? "bg-neutral-50 border border-neutral-200 group-hover:bg-[#C59B6D] group-hover:text-white" : "bg-[#1A1C23] border border-neutral-800 group-hover:bg-[#C59B6D] group-hover:text-[#0D0F12]"}`}>
                <Award className="w-7 h-7" />
              </div>
              <h3 className={`text-base sm:text-lg font-bold tracking-wider uppercase mb-2.5 ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                {t.specialties.cards[3].title}
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${isHybrid ? "text-neutral-600" : "text-neutral-400"}`}>
                {t.specialties.cards[3].desc}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. SECTION: EXPERIENCIA + WIDGET "SOBRE MÍ"             */}
      {/* (2 Columns: Ausgewählte Projekte & Über Mich Layout)     */}
      {/* ======================================================== */}
      <section id="experience" className={`py-20 border-b ${isHybrid ? "bg-[#F9F9FB] border-neutral-200" : "bg-[#0E1013] border-neutral-800"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left 8 Cols: Career Record */}
            <div className="lg:col-span-8">
              <div className="mb-8">
                <span className={`text-sm sm:text-base font-bold tracking-[0.25em] uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                  {t.experience.tag}
                </span>
                <div className="w-14 h-0.5 bg-[#C59B6D] mt-2 mb-3" />
                <h2 className={`text-2xl sm:text-4xl font-extrabold uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                  {t.experience.title}
                </h2>
                <p className={`text-xs sm:text-sm mt-1 font-light ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
                  {t.experience.subtitle}
                </p>
              </div>

              {/* Selector Tabs */}
              <div className="flex flex-wrap gap-2.5 mb-6">
                {experience.map((exp) => (
                  <button
                    key={exp.id}
                    onClick={() => setSelectedExpId(exp.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-mono rounded-lg transition-all cursor-pointer ${
                      selectedExpId === exp.id
                        ? "bg-[#121316] text-[#C59B6D] font-bold shadow-md border border-[#C59B6D]"
                        : isHybrid
                        ? "bg-white text-neutral-600 border border-neutral-200 hover:border-[#C59B6D]"
                        : "bg-[#16181E] text-neutral-400 border border-neutral-800 hover:border-[#C59B6D]"
                    }`}
                  >
                    {exp.role.split("|")[0].trim()}
                  </button>
                ))}
              </div>

              {/* Detailed Active Card */}
              {currentExp && (
                <div className={`rounded-xl border p-6 sm:p-8 shadow-sm ${isHybrid ? "bg-white border-neutral-200" : "bg-[#14161C] border-neutral-800"}`}>
                  <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-4 mb-5 ${isHybrid ? "border-neutral-100" : "border-neutral-800"}`}>
                    <div>
                      <h3 className={`text-lg sm:text-xl font-bold ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                        {currentExp.role}
                      </h3>
                      <div className="text-sm font-medium text-[#C59B6D] mt-1 font-mono">
                        {currentExp.company} • {currentExp.location}
                      </div>
                    </div>
                    <span className={`self-start sm:self-auto text-xs font-mono font-semibold px-3 py-1 rounded ${isHybrid ? "bg-neutral-100 text-neutral-700 border border-neutral-200" : "bg-neutral-800 text-neutral-300 border border-neutral-700"}`}>
                      {currentExp.period}
                    </span>
                  </div>

                  <p className={`text-sm sm:text-base leading-relaxed mb-6 font-light ${isHybrid ? "text-neutral-700" : "text-neutral-300"}`}>
                    {currentExp.description}
                  </p>

                  {/* Achievements list */}
                  {currentExp.achievements && currentExp.achievements.length > 0 && (
                    <div className="space-y-3">
                      <div className={`text-xs sm:text-sm font-bold tracking-wider uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                        {t.experience.achievementsTitle}
                      </div>
                      {currentExp.achievements.map((h: string, i: number) => (
                        <div key={i} className={`flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${isHybrid ? "text-neutral-600" : "text-neutral-300"}`}>
                          <span className="w-2 h-2 rounded-full bg-[#C59B6D] mt-1.5 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* AI Innovations if present */}
                  {currentExp.aiInnovations && currentExp.aiInnovations.length > 0 && (
                    <div className={`mt-6 pt-5 border-t ${isHybrid ? "border-neutral-100" : "border-neutral-800"}`}>
                      <button
                        type="button"
                        onClick={() => toggleAiExp(currentExp.id)}
                        className="w-full flex items-center justify-between text-xs sm:text-sm font-bold text-[#C59B6D] uppercase tracking-wider mb-3 cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-[#C59B6D]" />
                          <span>{t.experience.aiTitle} ({currentExp.aiInnovations.length})</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${expandedAiExpIds[currentExp.id] ? "rotate-180" : ""}`} />
                      </button>

                      {expandedAiExpIds[currentExp.id] && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                          {currentExp.aiInnovations.map((ai: any, i: number) => (
                            <div key={i} className={`p-3.5 rounded-lg border text-xs sm:text-sm ${isHybrid ? "bg-neutral-50 border-neutral-200/80" : "bg-neutral-900 border-neutral-800"}`}>
                              <div className={`font-bold ${isHybrid ? "text-neutral-900" : "text-white"}`}>{typeof ai === "string" ? ai : ai.title}</div>
                              {ai.tag && <div className="text-[10px] font-mono text-[#C59B6D] mb-1">{ai.tag}</div>}
                              {ai.summary && <div className={`leading-snug text-xs ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>{ai.summary}</div>}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Tags Pills */}
                  {currentExp.tags && currentExp.tags.length > 0 && (
                    <div className={`mt-6 pt-5 border-t flex flex-wrap gap-2 ${isHybrid ? "border-neutral-100" : "border-neutral-800"}`}>
                      {currentExp.tags.map((tag: string, idx: number) => (
                        <span
                          key={idx}
                          className={`text-xs font-mono px-3 py-1 rounded border ${isHybrid ? "bg-neutral-50 text-neutral-700 border-neutral-200" : "bg-neutral-900 text-neutral-300 border-neutral-800"}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right 4 Cols: "QUICK PROFILE" Styled Widget */}
            <div id="profile-summary" className="lg:col-span-4">
              <div className={`rounded-xl border p-6 sm:p-7 shadow-sm sticky top-20 ${isHybrid ? "bg-neutral-100/90 border-neutral-200" : "bg-[#16181E] border-neutral-800"}`}>
                <h3 className={`text-sm sm:text-base font-bold tracking-[0.25em] uppercase mb-2 ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                  {t.experience.sidebar.title}
                </h3>
                <div className="w-10 h-0.5 bg-[#C59B6D] mb-6" />

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#C59B6D] shrink-0 mt-0.5" />
                    <div>
                      <div className={`font-semibold ${isHybrid ? "text-neutral-900" : "text-white"}`}>{t.experience.sidebar.locationLabel}</div>
                      <div className={isHybrid ? "text-neutral-600 font-light" : "text-neutral-400 font-light"}>{t.experience.sidebar.locationVal}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-[#C59B6D] shrink-0 mt-0.5" />
                    <div>
                      <div className={`font-semibold ${isHybrid ? "text-neutral-900" : "text-white"}`}>{t.experience.sidebar.expLabel}</div>
                      <div className={isHybrid ? "text-neutral-600 font-light" : "text-neutral-400 font-light"}>{t.experience.sidebar.expVal}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Scale className="w-4 h-4 text-[#C59B6D] shrink-0 mt-0.5" />
                    <div>
                      <div className={`font-semibold ${isHybrid ? "text-neutral-900" : "text-white"}`}>{t.experience.sidebar.dualLabel}</div>
                      <div className={isHybrid ? "text-neutral-600 font-light" : "text-neutral-400 font-light"}>{t.experience.sidebar.dualVal}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Languages className="w-4 h-4 text-[#C59B6D] shrink-0 mt-0.5" />
                    <div>
                      <div className={`font-semibold ${isHybrid ? "text-neutral-900" : "text-white"}`}>{t.experience.sidebar.langLabel}</div>
                      <div className={isHybrid ? "text-neutral-600 font-light" : "text-neutral-400 font-light"}>{t.experience.sidebar.langVal}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Star className="w-4 h-4 text-[#C59B6D] shrink-0 mt-0.5" />
                    <div>
                      <div className={`font-semibold ${isHybrid ? "text-neutral-900" : "text-white"}`}>{t.experience.sidebar.upworkLabel}</div>
                      <div className={isHybrid ? "text-neutral-600 font-light" : "text-neutral-400 font-light"}>{t.experience.sidebar.upworkVal}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Send className="w-4 h-4 text-[#C59B6D] shrink-0 mt-0.5" />
                    <div>
                      <div className={`font-semibold ${isHybrid ? "text-neutral-900" : "text-white"}`}>{t.experience.sidebar.availLabel}</div>
                      <div className="text-emerald-500 font-semibold">{t.experience.sidebar.availVal}</div>
                    </div>
                  </div>
                </div>

                <div className={`mt-6 pt-5 border-t ${isHybrid ? "border-neutral-200" : "border-neutral-800"}`}>
                  <a
                    href={`mailto:${personal.contact.email}`}
                    className="w-full py-3 px-4 bg-[#121316] hover:bg-neutral-800 text-[#C59B6D] text-xs sm:text-sm font-bold tracking-wider uppercase rounded text-center block transition-colors cursor-pointer"
                  >
                    {t.experience.sidebar.cta}
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. SECTION: TESTIMONIOS (Continuous Marquee Animation)   */}
      {/* (Requested: KEEP THE EXACT SAME ANIMATION FROM ORIGINAL) */}
      {/* ======================================================== */}
      <section id="testimonials" className={`py-20 border-b ${isHybrid ? "bg-white border-neutral-200" : "bg-[#111317] border-neutral-800"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-xs font-mono text-[#C59B6D] mb-3">
                <Star className="w-3.5 h-3.5 fill-[#C59B6D] text-[#C59B6D]" />
                <span>{t.testimonials.tag}</span>
              </div>
              <h2 className={`text-2xl sm:text-4xl font-extrabold uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                {t.testimonials.title}
              </h2>
              <div className="w-14 h-0.5 bg-[#C59B6D] mt-2 mb-2" />
              <p className={`text-xs sm:text-sm font-light ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
                {t.testimonials.subtitle}
              </p>
            </div>

            {/* Profile links */}
            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <a
                href={personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-mono transition-all border ${isHybrid ? "bg-[#FAFAFB] text-neutral-800 border-neutral-300 hover:border-[#C59B6D]" : "bg-[#181A22] text-white border-neutral-700 hover:border-[#C59B6D]"}`}
              >
                <Globe className="w-4 h-4 text-[#0A66C2]" />
                <span>{t.testimonials.linkedinBtn}</span>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
              </a>

              <a
                href={personal.contact.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-mono transition-all border ${isHybrid ? "bg-[#FAFAFB] text-neutral-800 border-neutral-300 hover:border-[#C59B6D]" : "bg-[#181A22] text-white border-neutral-700 hover:border-[#C59B6D]"}`}
              >
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{t.testimonials.upworkBtn}</span>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
              </a>
            </div>
          </div>

          {/* Segmented Filter Tabs */}
          <div className={`flex flex-wrap items-center gap-2.5 mb-6 border-b pb-4 ${isHybrid ? "border-neutral-200" : "border-neutral-800"}`}>
            <button
              onClick={() => setTestimonialTab("all")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                testimonialTab === "all"
                  ? "bg-[#C59B6D] text-[#0D0F12] font-bold shadow"
                  : isHybrid
                  ? "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
              }`}
            >
              <span>{t.testimonials.tabs.all}</span>
              <span className="px-2 py-0.5 rounded-full bg-black/20 text-[10px] font-bold">
                {(freelanceTestimonials?.length || 0) + (linkedinRecommendations?.length || 0)}
              </span>
            </button>

            <button
              onClick={() => setTestimonialTab("upwork")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                testimonialTab === "upwork"
                  ? "bg-[#C59B6D] text-[#0D0F12] font-bold shadow"
                  : isHybrid
                  ? "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{t.testimonials.tabs.upwork}</span>
              <span className="px-2 py-0.5 rounded-full bg-black/20 text-[10px] font-bold">
                {freelanceTestimonials?.length || 0}
              </span>
            </button>

            <button
              onClick={() => setTestimonialTab("linkedin")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                testimonialTab === "linkedin"
                  ? "bg-[#C59B6D] text-[#0D0F12] font-bold shadow"
                  : isHybrid
                  ? "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
              }`}
            >
              <span>{t.testimonials.tabs.linkedin}</span>
              <span className="px-2 py-0.5 rounded-full bg-black/20 text-[10px] font-bold">
                {linkedinRecommendations?.length || 0}
              </span>
            </button>
          </div>

          {/* Marquee Controls & Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{t.testimonials.marqueeHint}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMarqueePaused(!isMarqueePaused)}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono transition-all cursor-pointer ${
                  isHybrid
                    ? "bg-white border-neutral-300 text-neutral-700 hover:border-[#C59B6D]"
                    : "bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-[#C59B6D]"
                }`}
                title={isMarqueePaused ? t.testimonials.playBtn : t.testimonials.pauseBtn}
              >
                {isMarqueePaused ? (
                  <>
                    <Play className="w-3 h-3 fill-emerald-500 text-emerald-500" />
                    <span>{t.testimonials.playBtn}</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3 fill-amber-500 text-amber-500" />
                    <span>{t.testimonials.pauseBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Infinite Marquee Track with Edge Fades */}
          <div className="relative w-full overflow-hidden py-4 -mx-6 sm:-mx-10 lg:-mx-16 px-6 sm:px-10 lg:px-16">
            <div className={`absolute left-0 top-0 bottom-0 w-20 sm:w-32 z-20 pointer-events-none ${isHybrid ? "bg-gradient-to-r from-white via-white/80 to-transparent" : "bg-gradient-to-r from-[#111317] via-[#111317]/80 to-transparent"}`} />
            <div className={`absolute right-0 top-0 bottom-0 w-20 sm:w-32 z-20 pointer-events-none ${isHybrid ? "bg-gradient-to-l from-white via-white/80 to-transparent" : "bg-gradient-to-l from-[#111317] via-[#111317]/80 to-transparent"}`} />

            <div
              key={testimonialTab}
              style={{ animationPlayState: isMarqueePaused ? "paused" : undefined }}
              className="animate-marquee-slow flex items-stretch gap-6"
            >
              {marqueeList.map((item: any, idx: number) => (
                <div
                  key={`${item.id}-${idx}`}
                  className={`w-[340px] sm:w-[420px] shrink-0 p-6 rounded-xl flex flex-col justify-between border transition-all text-left select-none shadow-sm hover:shadow-md ${
                    isHybrid ? "bg-[#FAFAFB] border-neutral-200 hover:border-[#C59B6D]" : "bg-[#16181E] border-neutral-800 hover:border-[#C59B6D]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#0D0F12] text-[#C59B6D] font-bold text-xs flex items-center justify-center font-mono border border-[#C59B6D]/30">
                          {item.initials}
                        </div>
                        <div>
                          <div className={`text-sm font-bold ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                            {item.author}
                          </div>
                          <div className="text-xs text-neutral-400 font-mono mt-0.5">
                            {item.role}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" />
                        <span>5.0</span>
                      </span>
                    </div>

                    <p className={`text-xs sm:text-sm italic leading-relaxed font-light ${isHybrid ? "text-neutral-700" : "text-neutral-300"}`}>
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className={`mt-5 pt-3 border-t flex justify-between items-center text-xs font-mono text-neutral-400 ${isHybrid ? "border-neutral-200" : "border-neutral-800"}`}>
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
      {/* 5. SECTION: CREDENCIALES & CERTIFICACIONES               */}
      {/* ======================================================== */}
      <section id="certifications" className={`py-20 border-b ${isHybrid ? "bg-[#F9F9FB] border-neutral-200" : "bg-[#0E1013] border-neutral-800"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className={`text-sm sm:text-base font-bold tracking-[0.25em] uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
              {t.certifications.tag}
            </span>
            <div className="w-14 h-0.5 bg-[#C59B6D] mx-auto mt-2 mb-3" />
            <h2 className={`text-2xl sm:text-4xl font-extrabold uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
              {t.certifications.title}
            </h2>
            <p className={`text-xs sm:text-sm font-light mt-1 ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
              {t.certifications.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                onClick={() => setActiveCertModal(cert)}
                className={`p-6 rounded-xl border cursor-pointer transition-all shadow-sm flex flex-col justify-between group hover:-translate-y-1 ${
                  isHybrid
                    ? "bg-white border-neutral-200 hover:border-[#C59B6D] hover:shadow-md"
                    : "bg-[#14161C] border-neutral-800 hover:border-[#C59B6D] hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-mono font-bold tracking-wider px-2.5 py-1 rounded ${isHybrid ? "bg-neutral-100 text-neutral-800 border border-neutral-200" : "bg-neutral-800 text-neutral-300 border border-neutral-700"}`}>
                      {cert.badge}
                    </span>
                    <Eye className="w-4 h-4 text-neutral-400 group-hover:text-[#C59B6D] transition-colors" />
                  </div>

                  <h3 className={`text-sm sm:text-base font-bold group-hover:text-[#C59B6D] transition-colors leading-snug ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                    {cert.name}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">{cert.issuer}</p>

                  {cert.credentialId && (
                    <p className="text-xs font-mono text-neutral-400 mt-2.5">
                      ID: <span className={isHybrid ? "text-neutral-700" : "text-neutral-300"}>{cert.credentialId}</span>
                    </p>
                  )}
                </div>

                <div className={`mt-5 pt-3 border-t text-xs font-mono text-[#C59B6D] flex items-center justify-between ${isHybrid ? "border-neutral-100" : "border-neutral-800"}`}>
                  <span>{t.certifications.viewDoc}</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. SECTION: STACK TECNOLÓGICO Y SOFTWARE                 */}
      {/* ======================================================== */}
      <section id="tech-stack" className={`py-20 border-b ${isHybrid ? "bg-white border-neutral-200" : "bg-[#111317] border-neutral-800"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className={`text-sm sm:text-base font-bold tracking-[0.25em] uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
              {t.techStack.tag}
            </span>
            <div className="w-14 h-0.5 bg-[#C59B6D] mx-auto mt-2 mb-3" />
            <h2 className={`text-2xl sm:text-4xl font-extrabold uppercase ${isHybrid ? "text-neutral-900" : "text-white"}`}>
              {t.techStack.title}
            </h2>
            <p className={`text-xs sm:text-sm font-light mt-1 ${isHybrid ? "text-neutral-500" : "text-neutral-400"}`}>
              {t.techStack.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {softwareTools.map((tool) => (
              <div
                key={tool.id}
                className={`p-5 rounded-xl border transition-all flex flex-col justify-between group shadow-sm hover:-translate-y-1 ${
                  isHybrid
                    ? "bg-[#FAFAFB] border-neutral-200 hover:border-[#C59B6D] hover:shadow-md"
                    : "bg-[#16181E] border-neutral-800 hover:border-[#C59B6D] hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className={`w-11 h-11 rounded-lg border flex items-center justify-center ${isHybrid ? "bg-white border-neutral-200" : "bg-neutral-900 border-neutral-800"}`}>
                      {tool.icon}
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${isHybrid ? "bg-neutral-100 text-neutral-600" : "bg-neutral-800 text-neutral-400"}`}>
                      {tool.badge}
                    </span>
                  </div>

                  <h3 className={`text-sm font-bold group-hover:text-[#C59B6D] transition-colors ${isHybrid ? "text-neutral-900" : "text-white"}`}>
                    {tool.name}
                  </h3>
                  <p className="text-xs text-[#C59B6D] font-mono mt-0.5">{tool.category}</p>
                  <p className={`text-xs mt-2 leading-relaxed line-clamp-2 ${isHybrid ? "text-neutral-600" : "text-neutral-400"}`}>
                    {tool.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. FOOTER                                                */}
      {/* ======================================================== */}
      <footer id="contact" className="bg-[#0C0D10] text-white py-16 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center justify-between border-b border-neutral-800 pb-12">
            
            <div className="lg:col-span-5">
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-wider text-white uppercase leading-tight">
                {t.footer.headline}
              </h3>
              <div className="w-14 h-0.5 bg-[#C59B6D] my-3" />
              <p className="text-xs sm:text-sm text-neutral-400 font-light max-w-md leading-relaxed">
                {t.footer.subtitle}
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-wrap items-center justify-start lg:justify-end gap-6 sm:gap-8 text-xs sm:text-sm font-mono">
              <a
                href={`mailto:${personal.contact.email}`}
                className="flex items-center gap-3 text-neutral-300 hover:text-[#C59B6D] transition-colors group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#C59B6D] group-hover:border-[#C59B6D] transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">{t.footer.emailLabel}</div>
                  <span className="text-white group-hover:text-[#C59B6D] transition-colors">{personal.contact.email}</span>
                </div>
              </a>

              <a
                href={personal.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-neutral-300 hover:text-[#C59B6D] transition-colors group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#C59B6D] group-hover:border-[#C59B6D] transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">{t.footer.phoneLabel}</div>
                  <span className="text-white group-hover:text-[#C59B6D] transition-colors">{personal.contact.phoneFormatted}</span>
                </div>
              </a>

              <a
                href={personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-neutral-300 hover:text-[#C59B6D] transition-colors group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#C59B6D] group-hover:border-[#C59B6D] transition-colors">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">{t.footer.linkedinLabel}</div>
                  <span className="text-white group-hover:text-[#C59B6D] transition-colors">/in/alfredojferrer</span>
                </div>
              </a>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-500 gap-4">
            <div>
              {t.footer.copyright}
            </div>
            <div className="flex gap-6">
              <a href="#hero" className="hover:text-white transition-colors cursor-pointer">{t.footer.top}</a>
              <a href="/" className="hover:text-[#C59B6D] transition-colors underline cursor-pointer">{t.footer.original}</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal for PDF inspection */}
      {activeCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="max-w-lg w-full p-6 sm:p-8 rounded-xl bg-white text-neutral-900 border border-neutral-200 shadow-2xl relative">
            <button
              onClick={() => setActiveCertModal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-black transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-[#C59B6D]" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C59B6D]">
                {t.certifications.modal.tag}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-neutral-900 leading-snug">
              {activeCertModal.name}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">{activeCertModal.issuer}</p>

            <div className="mt-5 p-4 rounded-lg bg-neutral-50 border border-neutral-200 space-y-2.5 font-mono text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-500">{t.certifications.modal.status}</span>
                <span className="font-semibold text-emerald-700">{activeCertModal.badge}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">{t.certifications.modal.issued}</span>
                <span className="text-neutral-800">{activeCertModal.issued}</span>
              </div>
              {activeCertModal.credentialId && (
                <div className="flex justify-between">
                  <span className="text-neutral-500">{t.certifications.modal.licenseId}</span>
                  <span className="text-neutral-800">{activeCertModal.credentialId}</span>
                </div>
              )}
              {activeCertModal.score && (
                <div className="flex justify-between">
                  <span className="text-neutral-500">{t.certifications.modal.score}</span>
                  <span className="text-neutral-800">{activeCertModal.score}</span>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={activeCertModal.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded bg-[#C59B6D] hover:bg-[#B88E5D] text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#0D0F12] text-center flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{t.certifications.modal.openPdf}</span>
              </a>
              <button
                onClick={() => setActiveCertModal(null)}
                className="px-5 py-3 rounded bg-neutral-100 hover:bg-neutral-200 text-xs sm:text-sm font-mono text-neutral-700 cursor-pointer"
              >
                {t.certifications.modal.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
