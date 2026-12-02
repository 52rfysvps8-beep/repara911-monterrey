/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  HUB_CITIES,
  COMPETITIVE_MATRIX,
  PROOF_CASE_STUDIES,
  EQUIPMENT_CATALOG,
} from './data/repara911Data';
import { ClientServiceBrochure } from './components/ClientServiceBrochure';
import { OmnichannelDominationPlaybook } from './components/OmnichannelDominationPlaybook';
import { EmergencyDispatchSimulator } from './components/EmergencyDispatchSimulator';
import { MarketSegmentationRadar } from './components/MarketSegmentationRadar';
import { MarketingKitGenerator } from './components/MarketingKitGenerator';
import { DowntimeRoiCalculator } from './components/DowntimeRoiCalculator';
import { LaunchRoadmapTracker } from './components/LaunchRoadmapTracker';
import { PublicWebsite } from './components/PublicWebsite';

export default function App() {
  const [viewMode, setViewMode] = useState<'public' | 'internal'>('public');
  const [selectedCityId, setSelectedCityId] = useState<string>('spgg-centrito');
  const [matrixFilter, setMatrixFilter] = useState<string>('ALL');
  const [heroImgError, setHeroImgError] = useState<boolean>(false);

  // Pilot Audit Lead Form State (Monterrey Gourmet / Steakhouse / Hotel Focus)
  const [pilotCompany, setPilotCompany] = useState<string>('');
  const [pilotName, setPilotName] = useState<string>('');
  const [pilotEmail, setPilotEmail] = useState<string>('');
  const [pilotPhone, setPilotPhone] = useState<string>('');
  const [pilotZone, setPilotZone] = useState<string>('San Pedro · Centrito y Calzada');
  const [pilotSegment, setPilotSegment] = useState<string>('Asador / Steakhouse');
  const [pilotError, setPilotError] = useState<string>('');
  const [pilotSubmitted, setPilotSubmitted] = useState<boolean>(false);

  const filteredMatrix =
    matrixFilter === 'ALL'
      ? COMPETITIVE_MATRIX
      : COMPETITIVE_MATRIX.filter((item) => item.category === matrixFilter);

  const handlePilotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pilotCompany.trim() || !pilotName.trim()) {
      setPilotError('Por favor ingresa tu nombre y el nombre del restaurante u hotel.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(pilotEmail.trim())) {
      setPilotError('Por favor ingresa un correo válido.');
      return;
    }
    if (pilotPhone.replace(/\D/g, '').length < 10) {
      setPilotError('Ingresa un WhatsApp de contacto de al menos 10 dígitos.');
      return;
    }
    setPilotError('');
    setPilotSubmitted(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (viewMode === 'public') {
    return (
      <PublicWebsite
        onOpenInternalHub={() => {
          setViewMode('internal');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: Strictly 1 row, 3 zones separated by gap-8 */}
      <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Repara 911 Monterrey
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#portafolio-servicios"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Carta PDF
            </a>
            <a
              href="#dominacion-digital"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Top #1 Digital
            </a>
            <a
              href="#radar-clientes"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Radar Clientes
            </a>
            <a
              href="#kit-marketing"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Kit Marketing
            </a>
            <a
              href="#puesta-en-marcha"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Puesta en Marcha
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                setViewMode('public');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Volver al Sitio Web
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1">
        {/* HERO SECTION */}
        <section className="no-print bg-slate-900 text-white border-b border-slate-800 py-14 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-6">
            {/* 2-Column Split with items-stretch */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              {/* Left Column: Proposition & Strategic Positioning */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="text-xs font-mono text-orange-400">
                    <span>Exclusivo Monterrey y San Pedro Garza García</span>
                    <span className="mx-2 text-slate-600">·</span>
                    <span>Asadores, Restaurantes Gourmet y Hoteles</span>
                  </div>

                  <h1
                    className="font-display font-bold tracking-tight text-white leading-[1.1]"
                    style={{
                      fontSize: 'clamp(2.2rem, 3.7vw, 3.35rem)',
                      textWrap: 'balance',
                    }}
                  >
                    Especialistas en Monterrey para Rational, Unox, Bezzera, Ecomax, Hobart y Winterhalter
                  </h1>

                  <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                    Inteligencia de mercado, marketing B2B y operación bajo la filosofía de <strong className="text-white">pocas personas y alta rentabilidad</strong>. Identifica exactamente qué asadores, restaurantes gourmet, panaderías y hoteles de Monterrey operan estas marcas y posiciónate frente a <span className="underline decoration-slate-600">serv-industrial.com</span> con llegada en &lt; 90 minutos y garantía anti-sarro de 365 días.
                  </p>
                </div>

                {/* The 4 Exclusive Equipment Specialties Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {EQUIPMENT_CATALOG.map((eq) => (
                    <div
                      key={eq.id}
                      className="p-3.5 rounded-xl bg-slate-800/75 border border-slate-700/80"
                    >
                      <p className="text-xs font-bold text-white">{eq.name}</p>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                        Marcas clave: {eq.brands}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Single Primary CTA + Secondary Strategic Jump */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('radar-clientes')}
                    className="px-6 py-3 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Explorar Radar de Clientes por Marca en MTY
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('kit-marketing')}
                    className="px-5 py-3 text-sm font-semibold text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Abrir Campañas y Guiones de Prospección
                  </button>
                </div>
              </div>

              {/* Right Column: High-Impact Visual Carrier */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="relative flex-1 min-h-[360px] rounded-xl overflow-hidden border border-slate-700 bg-slate-800">
                  {!heroImgError ? (
                    <img
                      src={BRAND_ASSETS.heroTechnician}
                      alt="Especialista diagnosticando horno combinado Rational con tablet digital en cocina gourmet de Monterrey"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full lg:h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-8 text-center text-slate-400 text-sm">
                      Ingeniería Boutique Repara 911 — Monterrey, Nuevo León
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-orange-400">
                      <span>MODELO LEAN · POCAS PERSONAS</span>
                      <span>95% RESOLUCIÓN EN 1ª VISITA</span>
                    </div>
                    <p className="text-sm font-bold text-white">
                      Por qué estos 4 equipos son la combinación perfecta en Monterrey:
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Hornos, Capuchineras, Lavavajillas y Máquinas de Agua comparten la misma hidráulica, sensores y daño por calcificación. Un solo especialista con 4 maletines modulares resuelve los 4 en una misma visita.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Quantitative KPI Strip Below Hero Split */}
            <div className="mt-10 pt-8 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums block">
                  &lt; 90 min
                </span>
                <span className="text-xs font-semibold text-orange-400 block mt-1">
                  Llegada en San Pedro y Monterrey
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Cobertura ágil en Centrito, Valle Oriente, Carretera Nacional y San Jerónimo.
                </p>
              </div>

              <div>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums block">
                  365 Días
                </span>
                <span className="text-xs font-semibold text-emerald-400 block mt-1">
                  Garantía Blindada Anti-Sarro
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Protegemos tus equipos controlando los PPM de dureza del agua regia.
                </p>
              </div>

              <div>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums block">
                  0 Burocracia
                </span>
                <span className="text-xs font-semibold text-sky-400 block mt-1">
                  Filosofía de Pocas Personas
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Sin call centers ni secretarias: el Pasaporte QR y WhatsApp agendan en 15 seg.
                </p>
              </div>

              <div>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums block">
                  6 Líneas
                </span>
                <span className="text-xs font-semibold text-slate-200 block mt-1">
                  Cocción, Café, Lavado, Agua y Cadena de Frío
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Hornos · Bezzera · Lavavajillas · Agua · Freidoras/Salamandras · Cámaras y Frío.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 0: CARTA DE PRESENTACIÓN Y PORTAFOLIO DE SERVICIOS LISTO PARA CLIENTES */}
        <ClientServiceBrochure />

        {/* INTERNAL STRATEGY & OPERATIONS TOOLS (Hidden when exporting Client PDF) */}
        <div className="no-print">
          {/* SECTION 1: PLAN MAESTRO TOP #1 EN GOOGLE, FACEBOOK Y TIKTOK */}
          <OmnichannelDominationPlaybook />

          {/* SECTION 2: RADAR DE SEGMENTACIÓN Y CLIENTES POR MARCA EN MONTERREY */}
          <MarketSegmentationRadar />

          {/* SECTION 2: DIGITAL EXPERIENCE PROTOTYPE (DISPATCH 911 + QR PASSPORT + 365 WARRANTY) */}
          <EmergencyDispatchSimulator
            selectedCityId={selectedCityId}
            onSelectCityId={setSelectedCityId}
          />

        {/* SECTION 2: COMPETITIVE POSITIONING MATRIX VS SERV-INDUSTRIAL & ADJACENT PROOF */}
        <section id="ventaja-competitiva" className="py-16 border-b border-slate-200 bg-slate-50">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs font-semibold text-orange-600 mb-2">
                  02. Estrategia de Posicionamiento Único en Monterrey (Repara 911 vs. Serv-Industrial.com)
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 max-w-2xl">
                  Cómo un Equipo Pequeño y Ultra-Especializado Gana el Mercado Gourmet y Hotelero
                </h2>
              </div>

              {/* Interactive Filter Controls */}
              <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg overflow-x-auto">
                {[
                  'ALL',
                  'Modelo Lean Especializado',
                  'Atención Inmediata',
                  'Garantías Extendidas',
                  'Experiencia Digital',
                ].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setMatrixFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      matrixFilter === cat
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {cat === 'ALL' ? 'Todos los Ejes (6)' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Competitive Comparison Table */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden mb-12">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100/80 text-xs font-bold text-slate-700">
                      <th className="py-3.5 px-5 w-1/5">Factor Estratégico</th>
                      <th className="py-3.5 px-5 w-1/3">
                        Masivo Industrial (Serv-Industrial.com)
                      </th>
                      <th className="py-3.5 px-5 w-1/3 bg-orange-50/50 text-slate-900">
                        Especialista Boutique Repara 911 Monterrey
                      </th>
                      <th className="py-3.5 px-5 text-right">Ventaja Operativa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs">
                    {filteredMatrix.map((row, index) => (
                      <tr key={index} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-4 px-5 align-top">
                          <span className="font-bold text-slate-900 block">
                            {row.dimension}
                          </span>
                          <span className="text-slate-500 mt-0.5 block">
                            {row.category}
                          </span>
                        </td>
                        <td className="py-4 px-5 align-top text-slate-600 leading-relaxed">
                          {row.servIndustrialCurrent}
                        </td>
                        <td className="py-4 px-5 align-top bg-orange-50/30 text-slate-900 font-medium leading-relaxed">
                          {row.repara911Differentiator}
                        </td>
                        <td className="py-4 px-5 align-top text-right font-mono font-semibold text-emerald-700">
                          {row.verifiableMetric}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Claim-to-Proof Adjacency: 3 Quantified Case Studies in Monterrey */}
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900">
                  Casos Tipo de Referencia en Monterrey (Asadores, Barras de Digestivos y Hotelería)
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Ejemplos tangibles del valor que entregas a dueños y gerentes de capacidad económica media-alta y alta.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {PROOF_CASE_STUDIES.map((cs) => (
                  <div
                    key={cs.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs text-slate-500 mb-3">
                        <span className="font-semibold text-slate-800">{cs.company}</span>
                        <span className="mx-1.5">·</span>
                        <span>{cs.city}</span>
                      </div>

                      <p className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                        {cs.metricHeadline}
                      </p>
                      <p className="text-xs font-semibold text-orange-600 mt-1 mb-4">
                        {cs.metricSub}
                      </p>

                      <div className="space-y-2.5 text-xs leading-relaxed border-t border-slate-100 pt-3">
                        <p className="text-slate-600">
                          <strong className="text-slate-800">Problema con proveedor masivo:</strong>{' '}
                          {cs.beforeScenario}
                        </p>
                        <p className="text-slate-700">
                          <strong className="text-emerald-700">Solución Repara 911 MTY:</strong>{' '}
                          {cs.afterOutcome}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100 text-xs text-slate-500">
                      <span className="font-semibold text-slate-800">{cs.person}</span>
                      <span className="mx-1.5">·</span>
                      <span>{cs.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: MARKETING CAMPAIGN & BATTLECARD GENERATOR */}
        <MarketingKitGenerator selectedCityId={selectedCityId} />

        {/* SECTION 4: DOWNTIME & EXTENDED WARRANTY ROI CALCULATOR */}
        <DowntimeRoiCalculator />

        {/* SECTION 5: 90-DAY LAUNCH ROADMAP & LEAN UNIT ECONOMICS SIMULATOR */}
        <LaunchRoadmapTracker />

        {/* SECTION 6: B2B LEAD CAPTURE — DIAGNÓSTICO DE DUREZA DE AGUA + PASAPORTE QR EN MONTERREY */}
        <section id="activar-piloto" className="py-16 bg-slate-900 text-white">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-mono text-orange-400">
                  EL GANCHO DE ENTRADA PARA ASADORES, RESTAURANTES GOURMET Y HOTELES EN MTY
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  5 Diagnósticos de Falla Totalmente Gratuitos + Instalación de Pasaporte QR
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Con pocas personas operando, tu oferta ganadora en Monterrey es ofrecer <strong className="text-white">5 diagnósticos de falla totalmente gratuitos</strong> en cualquiera de tus 6 líneas técnicas (<strong className="text-white">Hornos, Capuchineras, Lavavajillas, Máquinas de Agua, Freidoras/Salamandras y Refrigeración/Cámaras</strong>) junto con la colocación de placas QR de despacho prioritario.
                </p>
                <div className="pt-2 space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>5 diagnósticos de falla sin costo para comprobar rapidez y precisión técnica en sitio.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Colocación de placas QR en acero cepillado para reporte directo en 15 segundos sin conmutador.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Activación de Garantía Extendida de 365 Días desde la primera reparación autorizada.</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 bg-white text-slate-900 rounded-xl p-6 sm:p-8 border border-slate-200">
                {!pilotSubmitted ? (
                  <form onSubmit={handlePilotSubmit} className="space-y-4">
                    <div className="pb-3 border-b border-slate-200">
                      <h3 className="text-lg font-bold text-slate-900">
                        Activar 5 Diagnósticos de Falla Gratuitos + QR en Monterrey
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Atención exclusiva en San Pedro Garza García y Área Metropolitana de Monterrey.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nombre (Dueño, Chef o Gerente)
                        </label>
                        <input
                          type="text"
                          value={pilotName}
                          onChange={(e) => setPilotName(e.target.value)}
                          placeholder="Ej. Chef Patricio Garza"
                          className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nombre del Asador / Restaurante / Hotel
                        </label>
                        <input
                          type="text"
                          value={pilotCompany}
                          onChange={(e) => setPilotCompany(e.target.value)}
                          placeholder="Ej. Asador San Pedro"
                          className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Correo de Contacto
                        </label>
                        <input
                          type="email"
                          value={pilotEmail}
                          onChange={(e) => setPilotEmail(e.target.value)}
                          placeholder="gerencia@restaurante.mx"
                          className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          WhatsApp Directo
                        </label>
                        <input
                          type="tel"
                          value={pilotPhone}
                          onChange={(e) => setPilotPhone(e.target.value)}
                          placeholder="+52 81 0000 0000"
                          className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Zona en Monterrey
                        </label>
                        <select
                          value={pilotZone}
                          onChange={(e) => setPilotZone(e.target.value)}
                          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        >
                          {HUB_CITIES.map((c) => (
                            <option key={c.id} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Giro del Establecimiento
                        </label>
                        <select
                          value={pilotSegment}
                          onChange={(e) => setPilotSegment(e.target.value)}
                          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        >
                          <option value="Asador / Steakhouse">Asador Regio / Steakhouse</option>
                          <option value="Restaurante Gourmet / Fine Dining">Restaurante Gourmet / Autor</option>
                          <option value="Hotel Boutique / Ejecutivo">Hotel Boutique / Ejecutivo</option>
                          <option value="Cafetería de Especialidad / Panadería">Cafetería de Especialidad</option>
                        </select>
                      </div>
                    </div>

                    {pilotError && (
                      <p className="text-xs font-medium text-red-600">{pilotError}</p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 px-5 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors cursor-pointer"
                    >
                      Activar 5 Diagnósticos de Falla Gratuitos en {pilotZone.split('·')[0].trim()}
                    </button>
                  </form>
                ) : (
                  <div className="py-8 text-center space-y-4">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                    <h3 className="text-lg font-bold text-slate-900">
                      5 Diagnósticos de Falla Gratuitos Activados para {pilotCompany}
                    </h3>
                    <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                      Nuestro Especialista Líder en <strong className="text-slate-900">{pilotZone}</strong> enviará confirmación por WhatsApp al <span className="font-mono">{pilotPhone}</span> para activar su bono de 5 diagnósticos sin costo y etiquetar sus equipos críticos con código QR.
                    </p>
                    <button
                      type="button"
                      onClick={() => setPilotSubmitted(false)}
                      className="px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                      Registrar Otro Establecimiento en Monterrey
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="no-print bg-slate-950 text-slate-400 py-10 border-t border-slate-800 text-xs">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-display text-sm font-bold text-white">Repara 911 Monterrey</span>
            <span className="mx-2 text-slate-700">·</span>
            <span>Hornos, Capuchineras, Lavavajillas, Agua, Freidoras, Salamandras y Cámaras de Frío</span>
            <p className="text-slate-500 mt-1">
              Operación Boutique en San Pedro Garza García, Valle Oriente, Carretera Nacional, San Jerónimo y Cumbres.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-slate-400">
            <a href="#portafolio-servicios" className="hover:text-white transition-colors">
              Carta PDF
            </a>
            <a href="#dominacion-digital" className="hover:text-white transition-colors">
              Top #1 Digital
            </a>
            <a href="#radar-clientes" className="hover:text-white transition-colors">
              Radar Clientes
            </a>
            <a href="#kit-marketing" className="hover:text-white transition-colors">
              Kit Marketing
            </a>
            <a href="#puesta-en-marcha" className="hover:text-white transition-colors">
              Puesta en Marcha
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
