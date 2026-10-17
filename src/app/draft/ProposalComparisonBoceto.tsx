"use client";

import React, { useState } from "react";
import { Check, Star } from "lucide-react";

export function ProposalComparisonBoceto() {
  const [selectedOption, setSelectedOption] = useState<"a" | "b">("a");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-[11px] font-mono font-bold tracking-widest text-[#C59B6D] uppercase bg-[#C59B6D]/10 px-3 py-1 rounded-full border border-[#C59B6D]/30">
          Boceto Visual de Ayer (Side-by-Side Comparison)
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold uppercase mt-3 tracking-tight">
          Comparativa de Dirección Estética
        </h2>
        <div className="w-16 h-0.5 bg-[#C59B6D] mx-auto mt-2 mb-3" />
        <p className="text-sm text-neutral-500 font-light">
          Este es el boceto exacto generado ayer para evaluar cómo se traslada la referencia de <strong>modificacion.jpg</strong> a tu contenido real.
        </p>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {/* Opción A */}
        <div
          onClick={() => setSelectedOption("a")}
          className={`p-5 rounded-xl border cursor-pointer transition-all ${
            selectedOption === "a"
              ? "bg-[#C59B6D]/5 border-2 border-[#C59B6D] shadow-lg ring-2 ring-[#C59B6D]/20"
              : "bg-white border-neutral-200 hover:border-[#C59B6D]/50"
          }`}
        >
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#C59B6D] text-white font-bold font-mono text-xs flex items-center justify-center">
                A
              </span>
              <h3 className="font-bold text-sm text-neutral-900">
                Opción A: Esquema Híbrido Editorial
              </h3>
            </div>
            <span className="bg-[#C59B6D] text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              100% Fiel a Foto
            </span>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed font-light pl-9">
            <strong>Hero oscuro</strong> carbón mate con acentos bronce &rarr; <strong>Cuerpo central claro</strong> (blanco marfil / gris perla) con títulos espaciados y barra dorada &rarr; <strong>Footer oscuro</strong> de cierre.
          </p>
        </div>

        {/* Opción B */}
        <div
          onClick={() => setSelectedOption("b")}
          className={`p-5 rounded-xl border cursor-pointer transition-all ${
            selectedOption === "b"
              ? "bg-[#C59B6D]/5 border-2 border-[#C59B6D] shadow-lg ring-2 ring-[#C59B6D]/20"
              : "bg-white border-neutral-200 hover:border-[#C59B6D]/50"
          }`}
        >
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-neutral-800 text-white font-bold font-mono text-xs flex items-center justify-center">
                B
              </span>
              <h3 className="font-bold text-sm text-neutral-900">
                Opción B: Dark Mode Integral de Lujo
              </h3>
            </div>
            <span className="bg-neutral-800 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              100% Dark
            </span>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed font-light pl-9">
            Toda la página permanece en <strong>fondo oscuro carbón</strong> (#0E1013 y #181A20), reemplazando los azules de la versión original por carbón mate, bronce/arena y tipografía marfil.
          </p>
        </div>
      </div>

      {/* Side-by-side Live Mockup Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* ======================================================== */}
        {/* MOCKUP OPCION A                                          */}
        {/* ======================================================== */}
        <div className="border-2 border-[#C59B6D] rounded-2xl overflow-hidden shadow-2xl bg-white">
          <div className="bg-[#18181B] text-[#E4D5C3] px-4 py-3 flex justify-between items-center border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-xs font-bold tracking-wider text-white">
                MOCKUP A: HÍBRIDO EDITORIAL
              </span>
            </div>
            <span className="text-[10px] font-mono bg-[#C59B6D]/20 text-[#E5C39E] px-2 py-0.5 rounded border border-[#C59B6D]/40">
              Hero Dark + Body Light
            </span>
          </div>

          <div className="bg-[#FAF9F6] text-neutral-800 text-xs">
            {/* HERO */}
            <div className="bg-[#121316] p-6 text-white border-b border-neutral-800">
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono font-bold tracking-widest text-[#F3EFEA] border border-[#C59B6D] px-2 py-0.5 rounded">
                  AF ALFREDO FERRER
                </span>
                <span className="text-[10px] text-[#C59B6D] font-mono uppercase font-semibold">
                  CPA & Legal Specialist
                </span>
              </div>

              <div className="flex gap-4 items-center">
                <div className="flex-1">
                  <h4 className="text-xl font-extrabold uppercase tracking-tight text-white leading-none">
                    ALFREDO FERRER
                  </h4>
                  <p className="text-[#C59B6D] text-xs font-medium mt-1">
                    Tech-Driven Accountant & Legal Intelligence
                  </p>
                  <div className="w-10 h-0.5 bg-[#C59B6D] my-2.5" />
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-light mb-4">
                    Bilingual CPA con más de 9 años de experiencia combinando rigor contable, automatización con IA y QuickBooks para empresas en EE. UU.
                  </p>
                  <div className="flex gap-2">
                    <span className="bg-[#C59B6D] text-[#121316] px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider">
                      Sobre Mí
                    </span>
                    <span className="border border-neutral-700 text-white px-3 py-1.5 rounded text-[10px] font-medium uppercase tracking-wider">
                      Ver Resume PDF
                    </span>
                  </div>
                </div>

                <div className="w-24 h-28 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-center p-2 text-neutral-500 font-mono text-[9px] shrink-0">
                  [Foto Estudio Desk]
                </div>
              </div>
            </div>

            {/* SECCIÓN 1: ÁREAS DE ESPECIALIDAD (LIGHT) */}
            <div className="p-6 bg-white border-b border-neutral-200">
              <div className="text-center mb-4">
                <div className="font-bold text-[11px] tracking-[0.2em] uppercase text-neutral-900">
                  ÁREAS DE ESPECIALIDAD
                </div>
                <div className="w-8 h-0.5 bg-[#C59B6D] mx-auto mt-1" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-neutral-50 border-l-2 border-[#C59B6D] rounded-r">
                  <div className="font-bold text-neutral-900 text-[11px]">Full-Cycle Accounting</div>
                  <div className="text-neutral-500 text-[10px] mt-0.5">US GAAP, conciliaciones y cierres mensuales.</div>
                </div>
                <div className="p-3 bg-neutral-50 border-l-2 border-[#C59B6D] rounded-r">
                  <div className="font-bold text-neutral-900 text-[11px]">QuickBooks & AI Ops</div>
                  <div className="text-neutral-500 text-[10px] mt-0.5">Automatización de flujos y copilotos de IA.</div>
                </div>
              </div>
            </div>

            {/* SECCIÓN 2: EXPERIENCIA + WIDGET LATERAL (LIGHT) */}
            <div className="p-6 bg-[#F8F8FA] grid grid-cols-12 gap-4 border-b border-neutral-200">
              <div className="col-span-7">
                <div className="font-bold text-[11px] tracking-wider uppercase text-neutral-900 mb-1">
                  EXPERIENCIA CLAVE
                </div>
                <div className="w-6 h-0.5 bg-[#C59B6D] mb-3" />

                <div className="space-y-2">
                  <div className="p-2.5 bg-white border border-neutral-200 rounded shadow-xs">
                    <div className="flex justify-between font-bold text-[11px] text-neutral-900">
                      <span>Full-Charge Bookkeeper</span>
                      <span className="text-[#C59B6D] font-mono text-[9px]">2021 - Presente</span>
                    </div>
                    <div className="text-neutral-500 text-[10px]">Multi-Entity US Remote</div>
                  </div>
                  <div className="p-2.5 bg-white border border-neutral-200 rounded shadow-xs">
                    <div className="flex justify-between font-bold text-[11px] text-neutral-900">
                      <span>Attorney at Law</span>
                      <span className="text-[#C59B6D] font-mono text-[9px]">Corporate Legal</span>
                    </div>
                    <div className="text-neutral-500 text-[10px]">Derecho Mercantil y Compliance</div>
                  </div>
                </div>
              </div>

              {/* Widget Lateral "Über Mich" de la foto */}
              <div className="col-span-5 bg-neutral-200/60 rounded p-3 text-[10px]">
                <div className="font-bold uppercase text-neutral-900 tracking-wider mb-2">
                  PERFIL RÁPIDO
                </div>
                <div className="space-y-1.5 text-neutral-700">
                  <div><strong>Ubicación:</strong> Remoto Global</div>
                  <div><strong>Experiencia:</strong> 9+ Años</div>
                  <div><strong>Upwork:</strong> 5.0★ Top Rated</div>
                  <div><strong>Inglés:</strong> C1 Advanced</div>
                  <div><strong>Estado:</strong> Disponible</div>
                </div>
              </div>
            </div>

            {/* FOOTER DARK */}
            <div className="bg-[#111114] p-5 text-white flex justify-between items-center">
              <div>
                <div className="font-bold text-[11px] tracking-wider text-white">¿TRABAJAMOS JUNTOS?</div>
                <div className="text-neutral-400 text-[10px] font-mono">ferreralfredoj@gmail.com</div>
              </div>
              <div className="text-[#C59B6D] font-mono text-[10px] font-semibold">
                LinkedIn • Upwork • WhatsApp
              </div>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* MOCKUP OPCION B                                          */}
        {/* ======================================================== */}
        <div className="border border-neutral-700 rounded-2xl overflow-hidden shadow-2xl bg-[#0E1013]">
          <div className="bg-[#1A1A1E] text-neutral-300 px-4 py-3 flex justify-between items-center border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
              <span className="ml-2 font-mono text-xs font-bold tracking-wider text-white">
                MOCKUP B: DARK MODE INTEGRAL
              </span>
            </div>
            <span className="text-[10px] font-mono bg-white/10 text-white px-2 py-0.5 rounded border border-white/20">
              100% Dark Luxury
            </span>
          </div>

          <div className="bg-[#0E1013] text-neutral-300 text-xs">
            {/* HERO */}
            <div className="bg-[#121316] p-6 text-white border-b border-neutral-800">
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono font-bold tracking-widest text-[#F3EFEA] border border-[#C59B6D] px-2 py-0.5 rounded">
                  AF ALFREDO FERRER
                </span>
                <span className="text-[10px] text-[#C59B6D] font-mono uppercase font-semibold">
                  CPA & Legal Specialist
                </span>
              </div>

              <div className="flex gap-4 items-center">
                <div className="flex-1">
                  <h4 className="text-xl font-extrabold uppercase tracking-tight text-white leading-none">
                    ALFREDO FERRER
                  </h4>
                  <p className="text-[#C59B6D] text-xs font-medium mt-1">
                    Tech-Driven Accountant & Legal Intelligence
                  </p>
                  <div className="w-10 h-0.5 bg-[#C59B6D] my-2.5" />
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-light mb-4">
                    Bilingual CPA con más de 9 años de experiencia combinando rigor contable, automatización con IA y QuickBooks para empresas en EE. UU.
                  </p>
                  <div className="flex gap-2">
                    <span className="bg-[#C59B6D] text-[#121316] px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider">
                      Sobre Mí
                    </span>
                    <span className="border border-neutral-700 text-white px-3 py-1.5 rounded text-[10px] font-medium uppercase tracking-wider">
                      Ver Resume PDF
                    </span>
                  </div>
                </div>

                <div className="w-24 h-28 rounded-lg bg-[#1C1E24] border border-neutral-800 flex items-center justify-center text-center p-2 text-neutral-500 font-mono text-[9px] shrink-0">
                  [Foto Estudio Desk]
                </div>
              </div>
            </div>

            {/* SECCIÓN 1: ÁREAS DE ESPECIALIDAD (DARK) */}
            <div className="p-6 bg-[#13151A] border-b border-neutral-800">
              <div className="text-center mb-4">
                <div className="font-bold text-[11px] tracking-[0.2em] uppercase text-white">
                  ÁREAS DE ESPECIALIDAD
                </div>
                <div className="w-8 h-0.5 bg-[#C59B6D] mx-auto mt-1" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-[#181B22] border-l-2 border-[#C59B6D] rounded-r">
                  <div className="font-bold text-white text-[11px]">Full-Cycle Accounting</div>
                  <div className="text-neutral-400 text-[10px] mt-0.5">US GAAP, conciliaciones y cierres mensuales.</div>
                </div>
                <div className="p-3 bg-[#181B22] border-l-2 border-[#C59B6D] rounded-r">
                  <div className="font-bold text-white text-[11px]">QuickBooks & AI Ops</div>
                  <div className="text-neutral-400 text-[10px] mt-0.5">Automatización de flujos y copilotos de IA.</div>
                </div>
              </div>
            </div>

            {/* SECCIÓN 2: EXPERIENCIA + WIDGET LATERAL (DARK) */}
            <div className="p-6 bg-[#0E1013] grid grid-cols-12 gap-4 border-b border-neutral-800">
              <div className="col-span-7">
                <div className="font-bold text-[11px] tracking-wider uppercase text-white mb-1">
                  EXPERIENCIA CLAVE
                </div>
                <div className="w-6 h-0.5 bg-[#C59B6D] mb-3" />

                <div className="space-y-2">
                  <div className="p-2.5 bg-[#16181E] border border-neutral-800 rounded">
                    <div className="flex justify-between font-bold text-[11px] text-white">
                      <span>Full-Charge Bookkeeper</span>
                      <span className="text-[#C59B6D] font-mono text-[9px]">2021 - Presente</span>
                    </div>
                    <div className="text-neutral-400 text-[10px]">Multi-Entity US Remote</div>
                  </div>
                  <div className="p-2.5 bg-[#16181E] border border-neutral-800 rounded">
                    <div className="flex justify-between font-bold text-[11px] text-white">
                      <span>Attorney at Law</span>
                      <span className="text-[#C59B6D] font-mono text-[9px]">Corporate Legal</span>
                    </div>
                    <div className="text-neutral-400 text-[10px]">Derecho Mercantil y Compliance</div>
                  </div>
                </div>
              </div>

              {/* Widget Lateral Dark */}
              <div className="col-span-5 bg-[#16181E] border border-neutral-800 rounded p-3 text-[10px]">
                <div className="font-bold uppercase text-white tracking-wider mb-2">
                  PERFIL RÁPIDO
                </div>
                <div className="space-y-1.5 text-neutral-400">
                  <div><strong className="text-white">Ubicación:</strong> Remoto Global</div>
                  <div><strong className="text-white">Experiencia:</strong> 9+ Años</div>
                  <div><strong className="text-white">Upwork:</strong> 5.0★ Top Rated</div>
                  <div><strong className="text-white">Inglés:</strong> C1 Advanced</div>
                  <div><strong className="text-white">Estado:</strong> Disponible</div>
                </div>
              </div>
            </div>

            {/* FOOTER DARK */}
            <div className="bg-[#090A0D] p-5 text-white flex justify-between items-center">
              <div>
                <div className="font-bold text-[11px] tracking-wider text-white">¿TRABAJAMOS JUNTOS?</div>
                <div className="text-neutral-400 text-[10px] font-mono">ferreralfredoj@gmail.com</div>
              </div>
              <div className="text-[#C59B6D] font-mono text-[10px] font-semibold">
                LinkedIn • Upwork • WhatsApp
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Explicación de pros y contras */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <div className="p-5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs">
          <h4 className="font-bold text-neutral-900 mb-2 flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>Por qué la Opción A (Híbrido) destaca:</span>
          </h4>
          <ul className="space-y-1.5 text-neutral-600 list-disc pl-4">
            <li>Es 100% fiel a la composición de tu imagen de referencia.</li>
            <li>El contraste oscuro en Hero/Footer y claro en el medio da una sensación ejecutiva tipo revista/editorial de altísimo nivel.</li>
            <li>Máxima legibilidad para números, balances y certificados.</li>
          </ul>
        </div>

        <div className="p-5 rounded-xl bg-neutral-900 text-white border border-neutral-800 text-xs">
          <h4 className="font-bold text-neutral-100 mb-2 flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#C59B6D]" />
            <span>Por qué la Opción B (Dark Integral) gusta:</span>
          </h4>
          <ul className="space-y-1.5 text-neutral-400 list-disc pl-4">
            <li>Mantiene la experiencia inmersiva continua sin cambios bruscos de luminosidad.</li>
            <li>Sustituye la paleta azul original por los tonos neutros de carbón y bronce refinado de la foto.</li>
            <li>Descanso visual superior para navegación nocturna.</li>
          </ul>
        </div>
      </div>

    </div>
  );
}
