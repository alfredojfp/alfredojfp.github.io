"use client";

import React, { useState } from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolioData";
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
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  X,
  GraduationCap,
  Eye,
  Check,
  ArrowRight,
  Play,
  Pause,
  Cpu,
} from "lucide-react";
import { softwareTools } from "@/data/softwareStack";

export default function PortfolioPage() {
  const {
    personal,
    experience,
    freelanceTestimonials,
    linkedinRecommendations = [],
    education,
    certifications,
  } = portfolioData;

  // State management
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

  // Marquee data preparation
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

  // Repeat sufficiently to guarantee no visual breaks during infinite marquee loop
  const marqueeList =
    currentCards.length < 5
      ? [...currentCards, ...currentCards, ...currentCards, ...currentCards]
      : [...currentCards, ...currentCards];

  return (
    <div className="min-h-screen bg-[#000000] text-[#C9DBE9] selection:bg-[#1F3952] selection:text-[#C9DBE9] font-sans relative">
      {/* Restrained Ambient Navy Lighting */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[40%] right-[-10%] w-[550px] h-[550px] bg-[#0B1425]/70 rounded-full blur-[160px]" />
        <div className="absolute top-[75%] left-[-10%] w-[650px] h-[650px] bg-[#4C718E]/10 rounded-full blur-[180px]" />
      </div>

      {/* FULL-WIDTH HERO DESK BANNER (Replicating exact layout from Reference UI 2) */}
      <section id="hero" className="relative w-full overflow-hidden bg-[#000000] border-b border-[#4C718E]/30">
        {/* Cinematic Workspace Photography Backdrop */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/ai-hero-desk-banner.jpg"
            alt="Alfredo Ferrer - Tech-Driven Accounting & AI Legal Intelligence Workspace"
            fill
            priority
            className="object-cover object-center lg:object-right opacity-85"
          />
          {/* Subtle multi-stop gradient overlay for contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        </div>

        {/* Top Floating Navigation Bar inside Banner (as in Reference UI 2) */}
        <header className="relative z-20 w-full pt-6 px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          <nav className="flex items-center gap-6 sm:gap-10 text-xs sm:text-sm font-medium tracking-wide">
            <a
              href="#hero"
              className="text-[#8EB0C9] border-b-2 border-[#8EB0C9] pb-0.5 font-semibold transition-colors"
            >
              Home
            </a>
            <a href="#about" className="text-[#8EB0C9]/80 hover:text-[#C9DBE9] transition-colors">
              About
            </a>
            <a
              href="/docs/CV-Alfredo-Ferrer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8EB0C9]/80 hover:text-[#C9DBE9] transition-colors"
            >
              Resume
            </a>
            <a href="#experience" className="text-[#8EB0C9]/80 hover:text-[#C9DBE9] transition-colors">
              Portfolio
            </a>
            <a href="#freelance" className="hidden sm:inline-block text-[#8EB0C9]/80 hover:text-[#C9DBE9] transition-colors">
              Reviews
            </a>
          </nav>

          {/* Right WhatsApp Contact Pill */}
          <a
            href={personal.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#8EB0C9] hover:text-white transition-all py-1.5 px-3.5 rounded-full bg-black/50 hover:bg-[#0E2838] backdrop-blur-md border border-[#4C718E]/50 hover:border-emerald-500/60 shadow-sm group"
            title="Chat with Alfredo on WhatsApp"
          >
            <svg className="w-3.5 h-3.5 fill-[#25D366] group-hover:scale-110 transition-transform shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.11-.23-.17-.48-.3" />
            </svg>
            <span className="text-[#C9DBE9] group-hover:text-white transition-colors">{personal.contact.phoneFormatted}</span>
          </a>
        </header>

        {/* Left-Aligned Hero Identity Section (matching Reference UI 2 typography) */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16 pt-10 sm:pt-14 pb-12 sm:pb-16 flex flex-col justify-center items-start text-left">
          {/* Subtitle / Pre-Title */}
          <span className="text-xl sm:text-2xl lg:text-3xl font-semibold tracking-[0.18em] text-[#8EB0C9] uppercase">
            ALFREDO
          </span>

          {/* Bold Display Surname */}
          <h1 className="text-6xl sm:text-8xl lg:text-9xl font-extrabold tracking-tight text-white leading-none mt-1">
            FERRER
          </h1>

          {/* Role Subtitle */}
          <p className="text-base sm:text-xl lg:text-2xl font-medium text-[#C9DBE9] tracking-wide mt-3 sm:mt-4">
            Tech-Driven Accountant & Finance Specialist
          </p>

          <p className="text-xs sm:text-sm font-mono text-[#8EB0C9] mt-1.5">
            AI Enthusiast • Automation First
          </p>

          {/* Executive Availability & Status Pill */}
          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/40 text-[11px] font-mono text-emerald-300 shadow-sm shadow-emerald-950/40">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0 shadow-sm shadow-emerald-400/80" />
            <span>Available for US Remote Engagements & Advisory</span>
          </div>

          {/* Prominent Action & Social Buttons directly under name */}
          <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
            {/* Portfolio with GitHub logo */}
            <a
              href={personal.contact.github || "https://github.com/alfredojfp"}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full border border-[#4C718E] bg-[#1F3952] hover:bg-[#284969] text-xs sm:text-sm font-semibold tracking-wider uppercase text-white transition-all transform hover:scale-105 shadow-lg shadow-black/60 flex items-center gap-2.5 group"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current text-[#C9DBE9] group-hover:text-white transition-colors" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>Portfolio</span>
            </a>

            {/* LinkedIn */}
            <a
              href={personal.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full border border-[#4C718E]/60 bg-[#0B1425]/90 hover:bg-[#1F3952] text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C9DBE9] hover:text-white transition-all transform hover:scale-105 shadow-lg shadow-black/60 flex items-center gap-2.5 group"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current text-[#8EB0C9] group-hover:text-[#C9DBE9] transition-colors" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.97 0 1.76-.79 1.76-1.76a1.76 1.76 0 0 0-1.76-1.76 1.76 1.76 0 0 0-1.76 1.76c0 .97.79 1.76 1.76 1.76m1.39 9.74v-8.37H5.07v8.37h2.78z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${personal.contact.email}`}
              className="px-6 py-3 rounded-full border border-[#4C718E]/60 bg-[#0B1425]/90 hover:bg-[#1F3952] text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C9DBE9] hover:text-white transition-all transform hover:scale-105 shadow-lg shadow-black/60 flex items-center gap-2.5 group"
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#8EB0C9] group-hover:text-[#C9DBE9] transition-colors" />
              <span>Email</span>
            </a>

            {/* Upwork Profile */}
            <a
              href={personal.contact.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full border border-[#4C718E]/60 bg-[#0B1425]/90 hover:bg-[#1F3952] text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C9DBE9] hover:text-white transition-all transform hover:scale-105 shadow-lg shadow-black/60 flex items-center gap-2 group"
            >
              <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span className="font-mono">Upwork 5.0</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="relative z-10 bg-[#000000]">
        {/* ABOUT & ACADEMIC QUALIFICATIONS */}
        <section id="about" className="py-16 sm:py-20 bg-[#000000] relative overflow-hidden">
          {/* Subtle Diffused Ambient Glow (Theme-matched to Hero Banner) */}
          <div className="absolute inset-0 pointer-events-none select-none -z-0">
            {/* Primary soft slate-navy ambient light pool behind About typography */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/4 w-[850px] sm:w-[1200px] h-[550px] bg-[radial-gradient(ellipse_at_center,_rgba(31,57,82,0.22)_0%,_rgba(11,20,37,0.14)_45%,_transparent_75%)] blur-[90px]" />
            {/* Secondary ultra-subtle steel-blue atmospheric highlight on the left accent */}
            <div className="absolute top-1/4 left-1/6 w-[400px] sm:w-[500px] h-[350px] bg-[#4C718E]/10 rounded-full blur-[140px]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Asymmetric Split Layout (1/3 Left, 2/3 Right) - Pure Typography, No Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
              {/* Left Column (1/3): Section Header & Identity */}
              <div className="lg:col-span-4">
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase bg-gradient-to-r from-white via-[#E2ECF5] to-[#8EB0C9] bg-clip-text text-transparent">
                  ABOUT
                </h2>
                <div className="w-12 h-1 bg-[#4C718E] mt-3 mb-4" />

                <p className="text-sm font-semibold text-white tracking-wide">
                  Tech-Driven Accountant & Finance Specialist
                </p>
                <p className="text-xs font-mono text-[#8EB0C9] mt-1">
                  Bilingual CPA & Attorney at Law
                </p>

                <div className="mt-6 pt-5 border-t border-[#4C718E]/25 space-y-2 font-mono text-xs">
                  <p className="text-[#8EB0C9] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8EB0C9]/70 shrink-0" />
                    <span>9+ Years Professional Experience</span>
                  </p>
                  <p className="text-emerald-400/95 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 shadow-sm shadow-emerald-400/50" />
                    <span>Full-Cycle US GAAP & QBO</span>
                  </p>
                  <p className="text-sky-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0 shadow-sm shadow-sky-400/50" />
                    <span>AI & Workflow Automation</span>
                  </p>
                </div>
              </div>

              {/* Right Column (2/3): Full Original Text with Optimal Reading Width */}
              <div className="lg:col-span-8">
                <p className="text-sm sm:text-base text-[#C9DBE9]/95 leading-relaxed sm:leading-loose text-justify font-sans">
                  {personal.about.summary}
                </p>
              </div>
            </div>

            {/* Bottom Section: Dual Academic Qualifications & Post-Graduate Finance (placed below About) */}
            <div className="mt-16 pt-12 border-t border-[#4C718E]/25">
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
                  <GraduationCap className="w-5 h-5 text-[#8EB0C9]" />
                  <span>Dual Academic Qualifications & Post-Graduate Finance</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="tech-card p-5 rounded-2xl glow-card-hover border-l-4 border-l-[#4C718E] bg-[#0B1425]/80 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="text-sm font-bold text-white leading-snug">{edu.degree}</h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1F3952] border border-[#4C718E]/60 text-[#8EB0C9] shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-[#8EB0C9]">
                        {edu.institution} • {edu.location}
                      </p>
                      <p className="text-xs text-[#6B88A2] mt-2.5 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Verified Language Badge */}
              <div className="mt-4 p-4 rounded-xl bg-[#0B1425] border border-[#4C718E]/50 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#1F3952] border border-[#4C718E] flex items-center justify-center font-mono font-bold text-xs text-[#C9DBE9] shrink-0">
                  C1
                </div>
                <div>
                  <p className="text-xs font-bold text-white">
                    Bilingual Executive Communication
                  </p>
                  <p className="text-[11px] text-[#8EB0C9] font-mono">
                    English (C1 Advanced - EF SET Verified) & Spanish (Native)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS & CREDENTIALS (Modular Badges + Modal PDF Viewer) */}
        <section id="certifications" className="py-20 bg-[#000000] border-b border-[#4C718E]/30 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1425] border border-[#4C718E]/60 text-xs font-mono text-[#8EB0C9] mb-3">
                <Award className="w-3.5 h-3.5" />
                <span>Verified Documentation</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-white via-[#E2ECF5] to-[#C9DBE9] bg-clip-text text-transparent">
                Licenses, Badges &{" "}
                <span className="font-serif italic font-normal text-[#8EB0C9]">
                  Certifications
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#8EB0C9] mt-2">
                Official licensing, professional badges, and verified accounting platform credentials.
              </p>
            </div>

            {/* Certifications Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveCertModal(cert)}
                  className="tech-card p-5 rounded-2xl glow-card-hover cursor-pointer flex flex-col justify-between group border border-[#4C718E]/50 hover:border-[#8EB0C9]/60 transition-all bg-[#0B1425]/85"
                >
                  <div>
                    {/* Badge Pill with Semantic Accent */}
                    <div className="flex items-center justify-between mb-3">
                      {(() => {
                        const isFinance = cert.name.toLowerCase().includes("cpa") || cert.name.toLowerCase().includes("bookkeeping") || cert.badge.toLowerCase().includes("license");
                        const isLanguage = cert.name.toLowerCase().includes("english") || cert.badge.toLowerCase().includes("fluent") || cert.badge.toLowerCase().includes("bilingual");

                        const badgeStyle = isFinance
                          ? "bg-emerald-950/60 text-emerald-300 border-emerald-500/40"
                          : isLanguage
                          ? "bg-sky-950/60 text-sky-300 border-sky-500/40"
                          : "bg-[#1F3952] text-white border-[#4C718E]/60";

                        return (
                          <span className={`text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 rounded border ${badgeStyle}`}>
                            {cert.badge}
                          </span>
                        );
                      })()}
                      <Eye className="w-3.5 h-3.5 text-[#6B88A2] group-hover:text-white transition-colors" />
                    </div>

                    <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#C9DBE9] transition-colors leading-snug">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-[#8EB0C9] mt-1">{cert.issuer}</p>

                    {cert.credentialId && (
                      <p className="text-[10px] font-mono text-[#6B88A2] mt-2.5">
                        License: <span className="text-[#8EB0C9]">{cert.credentialId}</span>
                      </p>
                    )}
                    {cert.score && (
                      <p className="text-[10px] font-mono text-[#6B88A2] mt-2.5">
                        Score: <span className="text-[#8EB0C9]">{cert.score}</span>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WORK EXPERIENCE (Interactive Vertical Timeline from Reference UI 2) */}
        <section id="experience" className="py-20 bg-[#000000] border-b border-[#4C718E]/30 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1425] border border-[#4C718E]/60 text-xs font-mono text-[#8EB0C9] mb-3">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Verified Career Record</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-white via-[#E2ECF5] to-[#C9DBE9] bg-clip-text text-transparent">
                Professional Work{" "}
                <span className="font-serif italic font-normal text-[#8EB0C9]">
                  Experience & Track Record
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#8EB0C9] mt-2">
                Click on any milestone to view granular achievements, job costing metrics, and technology stacks.
              </p>
            </div>

            {/* Vertical Timeline Structure */}
            <div className="relative max-w-6xl mx-auto">
              {/* Central connecting vertical line */}
              <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#4C718E] via-[#1F3952] to-transparent sm:-translate-x-1/2" />

              <div className="space-y-10">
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
                      {/* Timeline Node Pin */}
                      <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 w-7 h-7 rounded-full bg-black border-2 border-[#8EB0C9] z-20 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <div
                          className={`w-2.5 h-2.5 rounded-full transition-colors ${
                            isSelected ? "bg-white" : "bg-[#1F3952] group-hover:bg-[#4C718E]"
                          }`}
                        />
                      </div>

                      {/* Timeline Primary Card */}
                      <div className="w-full sm:w-[calc(50%-36px)] pl-12 sm:pl-0 relative">
                        {/* Desktop connector line to node pin */}
                        <div
                          className={`hidden sm:block absolute top-[38px] w-[36px] h-[1.5px] bg-[#4C718E]/60 z-10 pointer-events-none ${
                            isEven ? "left-[-36px]" : "right-[-36px]"
                          }`}
                        />
                        <div
                          onClick={() => setSelectedExpId(exp.id)}
                          className={`tech-card p-6 rounded-2xl cursor-pointer glow-card-hover transition-all text-left bg-[#0B1425]/85 ${
                            isSelected
                              ? "border-[#8EB0C9]/80 shadow-xl shadow-black bg-[#101E33]"
                              : "hover:border-[#4C718E]"
                          }`}
                        >
                          {/* Period & Location header */}
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#1F3952] text-[#C9DBE9] border border-[#4C718E]/60">
                              {exp.period}
                            </span>
                            <span className="text-[10px] font-mono text-[#6B88A2]">{exp.location}</span>
                          </div>

                          <h3 className="text-base font-bold text-white mt-2 group-hover:text-[#C9DBE9] transition-colors">
                            {exp.role}
                          </h3>
                          <h4 className="text-xs font-semibold text-[#8EB0C9] flex items-center gap-1.5 mt-0.5">
                            <span className="font-serif italic text-sm">{exp.company}</span>
                            <span className="text-[10px] font-mono text-[#6B88A2]">({exp.type})</span>
                          </h4>

                          {/* Achievements Accordion */}
                          <div className="mt-4 pt-3 border-t border-[#4C718E]/30">
                            <p className="text-[10px] font-mono uppercase tracking-wider text-[#8EB0C9] mb-2 flex items-center justify-between">
                              <span>Key Deliverables</span>
                              <ChevronRight
                                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                                  isSelected ? "rotate-90 text-[#8EB0C9]" : "text-[#6B88A2]"
                                }`}
                              />
                            </p>

                            <ul className="space-y-1.5 mt-2">
                              {exp.achievements
                                .slice(0, isSelected ? undefined : 2)
                                .map((ach, aIdx) => (
                                  <li
                                    key={aIdx}
                                    className="text-xs text-[#C9DBE9]/90 flex items-start gap-2 leading-relaxed"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#4C718E] mt-1.5 shrink-0" />
                                    <span>{ach}</span>
                                  </li>
                                ))}
                            </ul>

                            {!isSelected && exp.achievements.length > 2 && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedExpId(exp.id);
                                }}
                                className="mt-2 text-[10px] font-mono font-semibold text-[#8EB0C9] hover:text-white flex items-center gap-1"
                              >
                                <span>+{exp.achievements.length - 2} more achievements</span>
                              </button>
                            )}
                          </div>

                          {/* Tags */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {exp.tags.map((tag, tIdx) => (
                              <span
                                key={tIdx}
                                className="text-[9px] font-mono px-2 py-0.5 rounded bg-black border border-[#4C718E]/50 text-[#8EB0C9]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Opposite Side: AI & Automations Thought Card */}
                      <div className="w-full sm:w-[calc(50%-36px)] pl-12 sm:pl-0 mt-3 sm:mt-0 relative">
                        {aiInnovations && aiInnovations.length > 0 ? (
                          (() => {
                            const isAiExpanded = expandedAiExpIds[exp.id] || false;

                            return (
                              <>
                                {/* Desktop Circuit Branch Connector Line */}
                                <div
                                  className={`hidden sm:flex items-center absolute top-[38px] w-[36px] z-10 pointer-events-none ${
                                    isEven ? "right-[-36px] flex-row-reverse" : "left-[-36px] flex-row"
                                  }`}
                                >
                                  <div className="w-full border-t border-dashed border-[#4C718E]/70" />
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#8EB0C9] shrink-0 shadow-sm shadow-[#8EB0C9]/40" />
                                </div>

                                {/* Mobile connector branch */}
                                <div className="sm:hidden absolute left-4 top-7 w-8 border-t border-dashed border-[#4C718E]/60 pointer-events-none z-10" />

                                <div
                                  onClick={() => toggleAiExp(exp.id)}
                                  className={`rounded-2xl border border-dashed transition-all duration-300 cursor-pointer text-left shadow-md shadow-black/40 backdrop-blur-sm group/card ${
                                    isAiExpanded
                                      ? "p-5 sm:p-6 border-sky-500/60 bg-[#0B1425]/95 shadow-sky-950/20"
                                      : "p-3.5 sm:p-4 border-[#4C718E]/50 bg-[#08101E]/60 hover:border-sky-500/50 hover:bg-[#0B1425]/85 hover:scale-[1.01]"
                                  }`}
                                >
                                {/* Top Bar / Header (Always Visible) */}
                                <div
                                  className={`flex items-center justify-between transition-colors ${
                                    isAiExpanded ? "pb-3 mb-3 border-b border-sky-500/20" : ""
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <div className="w-7 h-7 rounded-lg bg-sky-950/50 border border-sky-500/40 flex items-center justify-center shrink-0 shadow-sm group-hover/card:border-sky-400/80 transition-colors">
                                      <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                                    </div>
                                    <div>
                                      <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-sky-300 group-hover/card:text-white transition-colors block">
                                        AI & Automation Contributions
                                      </span>
                                      {!isAiExpanded && (
                                        <span className="text-[10px] text-[#6B88A2] font-mono block">
                                          Click to view implementations
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2 shrink-0">
                                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-sky-950/70 border border-sky-500/40 text-sky-300 font-semibold">
                                      {aiInnovations.length} Workflows
                                    </span>
                                    <div className="w-6 h-6 rounded-full bg-sky-950/50 border border-sky-500/30 flex items-center justify-center text-sky-300 group-hover/card:text-white group-hover/card:border-sky-400/60 transition-colors">
                                      <ChevronDown
                                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                                          isAiExpanded ? "rotate-180 text-white" : ""
                                        }`}
                                      />
                                    </div>
                                  </div>
                                </div>

                                {/* Expanded Content (Shown only when isAiExpanded is true) */}
                                {isAiExpanded && (
                                  <div
                                    className="mt-3 space-y-2.5"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <ul className="space-y-2.5">
                                      {aiInnovations.map((item: any, iIdx: number) => {
                                        const isObj = typeof item === "object" && item !== null;
                                        const title = isObj ? item.title : null;
                                        const tag = isObj ? item.tag : null;
                                        const full = isObj ? item.full : item;

                                        return (
                                          <li
                                            key={iIdx}
                                            className="p-3 rounded-xl bg-[#0B1425]/70 border border-[#4C718E]/30 hover:border-sky-500/40 hover:bg-[#101E33]/80 transition-all text-left"
                                          >
                                            <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                                              {title && (
                                                <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
                                                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0 shadow-sm shadow-sky-400/50" />
                                                  <span>{title}</span>
                                                </h5>
                                              )}
                                              {tag && (
                                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-sky-950/60 text-sky-300 border border-sky-500/30">
                                                  {tag}
                                                </span>
                                              )}
                                            </div>
                                            <p className="text-[11px] text-[#C9DBE9]/90 leading-relaxed text-justify">
                                              {full}
                                            </p>
                                          </li>
                                        );
                                      })}
                                    </ul>

                                    <div className="pt-2 flex justify-end">
                                      <button
                                        type="button"
                                        onClick={() => toggleAiExp(exp.id)}
                                        className="text-[10px] font-mono text-[#8EB0C9] hover:text-white flex items-center gap-1 transition-colors"
                                      >
                                        <span>Collapse view</span>
                                        <ChevronDown className="w-3 h-3 rotate-180" />
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                              </>
                            );
                          })()
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* AS A FREELANCER: UPWORK & LINKEDIN REVIEWS */}
        <section id="freelance" className="py-20 bg-[#000000] border-b border-[#4C718E]/30 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1425] border border-[#4C718E]/60 text-xs font-mono text-[#8EB0C9] mb-3">
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span>Verified Social Proof & Endorsements</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-white via-[#E2ECF5] to-[#C9DBE9] bg-clip-text text-transparent">
                  Client Testimonials &{" "}
                  <span className="font-serif italic font-normal text-[#8EB0C9]">
                    Recommendations
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-[#8EB0C9] mt-2">
                  Verified endorsements and evaluations from direct managers, corporate attorneys, Web3 founders, and enterprise teams.
                </p>
              </div>

              {/* Profile links */}
              <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
                <a
                  href={personal.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl tech-card hover:border-[#8EB0C9]/70 text-xs font-mono text-white transition-all bg-[#0B1425]"
                >
                  <svg className="w-3.5 h-3.5 fill-[#0A66C2]" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.97 0 1.76-.79 1.76-1.76a1.76 1.76 0 0 0-1.76-1.76 1.76 1.76 0 0 0-1.76 1.76c0 .97.79 1.76 1.76 1.76m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                  </svg>
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8EB0C9]" />
                </a>

                <a
                  href={personal.contact.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl tech-card hover:border-[#8EB0C9]/70 text-xs font-mono text-white transition-all bg-[#0B1425]"
                >
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span>Upwork 5.0★</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8EB0C9]" />
                </a>
              </div>
            </div>

            {/* Segmented Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-[#4C718E]/30 pb-4">
              <button
                onClick={() => setTestimonialTab("all")}
                className={`px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-all flex items-center gap-2 ${
                  testimonialTab === "all"
                    ? "bg-[#1F3952] text-white border border-[#8EB0C9] shadow-md shadow-black"
                    : "bg-[#0B1425] text-[#8EB0C9] border border-[#4C718E]/50 hover:border-[#8EB0C9]/60 hover:text-white"
                }`}
              >
                <span>All Endorsements</span>
                <span className="px-1.5 py-0.2 rounded-full bg-black/60 text-[10px] text-[#C9DBE9]">
                  {(freelanceTestimonials?.length || 0) + (linkedinRecommendations?.length || 0)}
                </span>
              </button>

              <button
                onClick={() => setTestimonialTab("linkedin")}
                className={`px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-all flex items-center gap-2 ${
                  testimonialTab === "linkedin"
                    ? "bg-[#0A66C2]/25 text-white border border-[#0A66C2]/80 shadow-md shadow-black"
                    : "bg-[#0B1425] text-[#8EB0C9] border border-[#4C718E]/50 hover:border-[#0A66C2]/70 hover:text-white"
                }`}
              >
                <svg className="w-3 h-3 fill-current text-[#0A66C2]" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.97 0 1.76-.79 1.76-1.76a1.76 1.76 0 0 0-1.76-1.76 1.76 1.76 0 0 0-1.76 1.76c0 .97.79 1.76 1.76 1.76m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                </svg>
                <span>LinkedIn Recommendations</span>
                <span className="px-1.5 py-0.2 rounded-full bg-black/60 text-[10px] text-[#C9DBE9]">
                  {linkedinRecommendations?.length || 0}
                </span>
              </button>

              <button
                onClick={() => setTestimonialTab("upwork")}
                className={`px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-all flex items-center gap-2 ${
                  testimonialTab === "upwork"
                    ? "bg-emerald-950/70 text-emerald-300 border border-emerald-500/70 shadow-md shadow-black"
                    : "bg-[#0B1425] text-[#8EB0C9] border border-[#4C718E]/50 hover:border-emerald-500/60 hover:text-white"
                }`}
              >
                <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                <span>Upwork Client Reviews</span>
                <span className="px-1.5 py-0.2 rounded-full bg-black/60 text-[10px] text-[#C9DBE9]">
                  {freelanceTestimonials?.length || 0}
                </span>
              </button>
            </div>

            {/* Status indicator hint & Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 text-[10px] font-mono text-[#8EB0C9]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Continuous motion • Hover over any card to pause and read</span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setIsMarqueePaused(!isMarqueePaused)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1425] border border-[#4C718E]/50 text-[10px] font-mono text-[#8EB0C9] hover:border-[#8EB0C9] hover:text-white transition-all shadow-sm cursor-pointer"
                  title={isMarqueePaused ? "Reanudar desplazamiento" : "Pausar desplazamiento"}
                >
                  {isMarqueePaused ? (
                    <>
                      <Play className="w-2.5 h-2.5 fill-current text-emerald-400" />
                      <span>Reanudar</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-2.5 h-2.5 fill-current text-amber-400" />
                      <span>Pausar</span>
                    </>
                  )}
                </button>
                <span className="text-[10px] font-mono text-[#6B88A2]">
                  Showing {currentCards.length} verified endorsements
                </span>
              </div>
            </div>

            {/* Continuous Marquee Carousel Track */}
            <div className="relative w-full overflow-hidden py-4 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
              {/* Soft Edge Fade Overlays */}
              <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-black via-black/90 to-transparent z-20 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-black via-black/90 to-transparent z-20 pointer-events-none" />

              {/* Scrolling Track with Pause on Hover */}
              <div
                key={testimonialTab}
                style={{ animationPlayState: isMarqueePaused ? "paused" : undefined }}
                className="animate-marquee-slow flex items-stretch gap-5"
              >
                {marqueeList.map((item: any, idx: number) => {
                  const isLinkedIn = item.type === "linkedin";

                  return (
                    <div
                      key={`${item.id}-${idx}`}
                      className="w-[320px] sm:w-[400px] shrink-0 p-6 rounded-2xl flex flex-col justify-between glow-card-hover border border-[#4C718E]/40 bg-[#0B1425]/85 hover:border-[#8EB0C9]/80 group transition-all text-left select-none shadow-lg shadow-black/50"
                    >
                      <div>
                        {/* Header: Monogram Avatar + Info + Platform Pill */}
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-10 h-10 rounded-full bg-[#101E33] border flex items-center justify-center font-mono font-bold text-xs shrink-0 shadow-sm transition-colors ${
                                isLinkedIn
                                  ? "border-[#4C718E]/70 text-[#8EB0C9] group-hover:border-[#8EB0C9] group-hover:text-white"
                                  : "border-emerald-500/40 text-emerald-300"
                              }`}
                            >
                              {item.initials}
                            </div>
                            <div>
                              <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#C9DBE9] transition-colors leading-tight">
                                {item.author}
                              </h4>
                              <p className="text-[10px] text-[#8EB0C9] font-medium leading-tight mt-0.5 line-clamp-1">
                                {item.role}
                              </p>
                              {isLinkedIn ? (
                                <p className="text-[9px] font-mono text-[#6B88A2] mt-0.5">
                                  {item.date} • {item.relationship}
                                </p>
                              ) : (
                                <div className="flex items-center gap-1 mt-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-3 h-3 fill-amber-300 text-amber-300" />
                                  ))}
                                  <span className="text-[10px] font-mono text-[#6B88A2] ml-1.5">
                                    {item.date}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          {isLinkedIn ? (
                            <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#0A66C2]/15 border border-[#0A66C2]/40 text-[#8EB0C9] flex items-center gap-1 shrink-0">
                              <svg className="w-2.5 h-2.5 fill-[#0A66C2]" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.97 0 1.76-.79 1.76-1.76a1.76 1.76 0 0 0-1.76-1.76 1.76 1.76 0 0 0-1.76 1.76c0 .97.79 1.76 1.76 1.76m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                              </svg>
                              <span>LinkedIn</span>
                            </span>
                          ) : (
                            <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 shrink-0">
                              Upwork 5.0★
                            </span>
                          )}
                        </div>

                        {!isLinkedIn && item.title && (
                          <h5 className="text-xs font-semibold text-white mb-2 leading-snug">
                            &ldquo;{item.title}&rdquo;
                          </h5>
                        )}

                        <p className="text-xs text-[#C9DBE9]/95 leading-relaxed font-sans text-justify italic">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </div>

                      {/* Skill Tags */}
                      {item.tags && item.tags.length > 0 && (
                        <div className="mt-5 pt-3 border-t border-[#4C718E]/30 flex flex-wrap gap-1.5">
                          {item.tags.map((tag: string, tIdx: number) => (
                            <span
                              key={tIdx}
                              className="text-[9px] font-mono px-2 py-0.5 rounded bg-black/60 border border-[#4C718E]/40 text-[#8EB0C9]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SOFTWARE & APPLICATION ECOSYSTEM (Multi-Column Grid) */}
        <section id="tech-stack" className="py-20 bg-[#000000] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1425] border border-[#4C718E]/60 text-xs font-mono text-[#8EB0C9] mb-3">
                <Cpu className="w-3.5 h-3.5" />
                <span>Operational Software & AI Stack</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-white via-[#E2ECF5] to-[#C9DBE9] bg-clip-text text-transparent">
                Technical Systems &{" "}
                <span className="font-serif italic font-normal text-[#8EB0C9]">
                  Application Mastery
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#8EB0C9] mt-2">
                Core enterprise ERPs, AI coding copilots, workflow automation engines, and cloud platforms leveraged across daily operations.
              </p>
            </div>

            {/* 15 Applications: 5 columns x 3 rows on desktop, 3 columns x 5 rows on tablet */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {softwareTools.map((tool) => (
                <div
                  key={tool.id}
                  className="tech-card p-4 sm:p-5 rounded-2xl flex flex-col justify-between glow-card-hover border border-[#4C718E]/40 bg-[#0B1425]/85 hover:border-[#8EB0C9]/80 group transition-all text-left shadow-lg shadow-black/40 relative overflow-hidden"
                >
                  {/* Subtle top glow line in brand color on hover */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: tool.brandColor }}
                  />

                  <div>
                    {/* Top: Icon micro-dock + Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-11 h-11 rounded-xl bg-black/60 border border-[#4C718E]/40 flex items-center justify-center group-hover:border-[#8EB0C9]/70 group-hover:scale-105 transition-all shadow-inner">
                        {tool.icon}
                      </div>
                      {(() => {
                        const cat = (tool.category + " " + tool.badge).toLowerCase();
                        const isAi = cat.includes("ai") || cat.includes("code") || cat.includes("copilot") || cat.includes("automation") || cat.includes("protocol") || cat.includes("integration");
                        const isFinance = cat.includes("accounting") || cat.includes("erp") || cat.includes("spreadsheet") || cat.includes("finance");

                        const badgeClass = isAi
                          ? "bg-sky-950/70 border-sky-500/40 text-sky-300"
                          : isFinance
                          ? "bg-emerald-950/70 border-emerald-500/40 text-emerald-300"
                          : "bg-black/60 border-[#4C718E]/40 text-[#8EB0C9]";

                        return (
                          <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${badgeClass}`}>
                            {tool.badge}
                          </span>
                        );
                      })()}
                    </div>

                    {/* Title & Category */}
                    <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#C9DBE9] transition-colors leading-tight">
                      {tool.name}
                    </h3>
                    <p className="text-[10px] font-mono mt-1 font-medium flex items-center gap-1.5">
                      {(() => {
                        const cat = (tool.category + " " + tool.badge).toLowerCase();
                        const isAi = cat.includes("ai") || cat.includes("code") || cat.includes("copilot") || cat.includes("automation") || cat.includes("protocol") || cat.includes("integration");
                        const isFinance = cat.includes("accounting") || cat.includes("erp") || cat.includes("spreadsheet") || cat.includes("finance");

                        const dotColor = isAi ? "bg-sky-400" : isFinance ? "bg-emerald-400" : "bg-[#8EB0C9]";
                        const textColor = isAi ? "text-sky-300/90" : isFinance ? "text-emerald-300/90" : "text-[#8EB0C9]";

                        return (
                          <>
                            <span className={`w-1.5 h-1.5 rounded-full ${dotColor} shrink-0`} />
                            <span className={textColor}>{tool.category}</span>
                          </>
                        );
                      })()}
                    </p>

                    {/* Subtitle / Description */}
                    <p className="text-[11px] text-[#6B88A2] mt-2 leading-relaxed line-clamp-2">
                      {tool.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#4C718E]/30 bg-black py-8 relative z-10 font-mono text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <p className="text-[#6B88A2]">
              © {new Date().getFullYear()} Alfredo Ferrer
            </p>
          </div>

          <div className="flex items-center gap-5 text-[#8EB0C9]">
            <a href="#hero" className="hover:text-white transition-colors">
              Top
            </a>
            <a
              href="/docs/CV-Alfredo-Ferrer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Resume (PDF)
            </a>
            <a
              href={personal.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* CERTIFICATION MODAL VIEWER */}
      {activeCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="tech-card max-w-lg w-full p-6 sm:p-7 rounded-2xl border border-[#4C718E] relative shadow-2xl bg-[#0B1425]">
            <button
              onClick={() => setActiveCertModal(null)}
              className="absolute top-4 right-4 w-7 h-7 rounded-lg bg-black border border-[#4C718E]/60 flex items-center justify-center text-[#8EB0C9] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-[#8EB0C9]" />
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8EB0C9]">
                Official Credential Record
              </span>
            </div>

            <h3 className="text-lg font-bold text-white leading-snug">{activeCertModal.name}</h3>
            <p className="text-xs text-[#8EB0C9] mt-0.5">{activeCertModal.issuer}</p>

            <div className="mt-4 p-3.5 rounded-xl bg-black border border-[#4C718E]/50 space-y-2 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-[#6B88A2]">Status:</span>
                <span className="font-semibold text-emerald-400">{activeCertModal.badge}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B88A2]">Issued:</span>
                <span className="text-white">{activeCertModal.issued}</span>
              </div>
              {activeCertModal.credentialId && (
                <div className="flex justify-between">
                  <span className="text-[#6B88A2]">License ID:</span>
                  <span className="text-[#8EB0C9]">{activeCertModal.credentialId}</span>
                </div>
              )}
              {activeCertModal.score && (
                <div className="flex justify-between">
                  <span className="text-[#6B88A2]">Verified Score:</span>
                  <span className="text-[#8EB0C9]">{activeCertModal.score}</span>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={activeCertModal.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 rounded-xl bg-[#1F3952] hover:bg-[#284969] border border-[#4C718E] text-xs font-mono font-semibold uppercase tracking-wider text-white text-center flex items-center justify-center gap-2 transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Open Document (PDF)</span>
              </a>
              <button
                onClick={() => setActiveCertModal(null)}
                className="px-4 py-2.5 rounded-xl bg-black hover:bg-[#0B1425] border border-[#4C718E]/60 text-xs font-mono text-[#8EB0C9]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
