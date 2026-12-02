import React, { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';
import {
  MARKETING_TEMPLATES,
  HUB_CITIES,
  EQUIPMENT_CATALOG,
  MarketingAssetTemplate,
} from '../data/repara911Data';

interface MarketingKitGeneratorProps {
  selectedCityId: string;
}

const VERTICAL_OPTIONS = [
  'Asador Regio / Steakhouse de Corte Alto',
  'Restaurante Gourmet / Fine Dining en San Pedro y MTY',
  'Hotel Boutique / Ejecutivo (Restaurante, Bar y Banquetearía)',
  'Cafetería de Especialidad / Panadería Artesanal Premium',
];

export const MarketingKitGenerator: React.FC<MarketingKitGeneratorProps> = ({ selectedCityId }) => {
  const defaultCity =
    HUB_CITIES.find((c) => c.id === selectedCityId)?.name || 'San Pedro · Centrito y Calzada';
  const [cityInput, setCityInput] = useState<string>(defaultCity);
  const [verticalInput, setVerticalInput] = useState<string>(VERTICAL_OPTIONS[0]);
  const [prospectCompany, setProspectCompany] = useState<string>(
    'Asador & Steakhouse San Pedro'
  );
  const [equipmentInput, setEquipmentInput] = useState<string>(EQUIPMENT_CATALOG[0].name);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(MARKETING_TEMPLATES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  React.useEffect(() => {
    const found = HUB_CITIES.find((c) => c.id === selectedCityId);
    if (found) {
      setCityInput(found.name);
    }
  }, [selectedCityId]);

  const activeTemplate: MarketingAssetTemplate =
    MARKETING_TEMPLATES.find((t) => t.id === selectedTemplateId) || MARKETING_TEMPLATES[0];

  const generated = activeTemplate.generateContent({
    city: cityInput,
    vertical: verticalInput,
    prospectCompany: prospectCompany.trim() || 'su restaurante',
    equipmentType: equipmentInput,
  });

  const handleCopyContent = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  const handleExportAllPlaybook = () => {
    const blocks = MARKETING_TEMPLATES.map((tpl, idx) => {
      const out = tpl.generateContent({
        city: cityInput,
        vertical: verticalInput,
        prospectCompany: prospectCompany.trim() || 'su restaurante',
        equipmentType: equipmentInput,
      });
      return [
        `====================================================================`,
        `0${idx + 1}. ${tpl.channel.toUpperCase()} — ${tpl.title}`,
        `Pilar: ${tpl.pillar} | Audiencia en Monterrey: ${tpl.targetAudience}`,
        `Meta de Conversión: ${tpl.conversionGoal} (${tpl.expectedCtrOrReply})`,
        `====================================================================`,
        `TITULAR / ASUNTO:`,
        out.subjectOrHeadline,
        ``,
        `CUERPO DEL MENSAJE / ANUNCIO:`,
        out.bodyCopy,
        ``,
        `LLAMADO A LA ACCIÓN (CTA):`,
        out.callToAction,
        ``,
        `VENTAJA DEL MODELO DE POCAS PERSONAS FRENTE A SERV-INDUSTRIAL:`,
        out.strategicNote,
        ``,
      ].join('\n');
    });

    const fullContent = [
      `PLAYBOOK DE MARKETING BOUTIQUE MONTERREY — REPARA 911`,
      `Especialidad: Hornos, Capuchineras/Cafeteras, Lavavajillas y Máquinas de Agua`,
      `Micro-Zona: ${cityInput} | Giro: ${verticalInput} | Prospecto: ${prospectCompany}`,
      `Fecha: ${new Date().toLocaleDateString('es-MX')}`,
      ``,
      ...blocks,
    ].join('\n');

    const blob = new Blob([fullContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Playbook-Monterrey-Repara911.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="kit-marketing" className="py-16 border-b border-slate-200 bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-orange-600 mb-2">
              03. Herramientas de Marketing para Asadores, Restaurantes Gourmet y Hoteles en Monterrey
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 max-w-2xl">
              Generador de Anuncios, Prospección a Chefs y Scripts WhatsApp Automatizados
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExportAllPlaybook}
              className="px-4 py-2.5 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Descargar Playbook Monterrey (.TXT)
            </button>
          </div>
        </div>

        {/* Customization Parameter Bar */}
        <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Micro-Zona de Monterrey
              </label>
              <select
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
              >
                {HUB_CITIES.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Perfil de Negocio (Ticket Medio-Alto y Alto)
              </label>
              <select
                value={verticalInput}
                onChange={(e) => setVerticalInput(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
              >
                {VERTICAL_OPTIONS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Nombre del Restaurante u Hotel Objetivo
              </label>
              <input
                type="text"
                value={prospectCompany}
                onChange={(e) => setProspectCompany(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                placeholder="Ej. Mochomos / Cuerno / Hotel Habita / Gallo 71"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Equipo (Nuestras 6 Líneas Especializadas)
              </label>
              <select
                value={equipmentInput}
                onChange={(e) => setEquipmentInput(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
              >
                {EQUIPMENT_CATALOG.map((eq) => (
                  <option key={eq.id} value={eq.name}>
                    {eq.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Channel Selector Tabs + Output Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Channel Selector List */}
          <div className="lg:col-span-4 space-y-2">
            {MARKETING_TEMPLATES.map((tpl, index) => {
              const isSelected = tpl.id === selectedTemplateId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedTemplateId(tpl.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-xs font-mono font-semibold ${
                        isSelected ? 'text-orange-400' : 'text-orange-600'
                      }`}
                    >
                      0{index + 1}. {tpl.channel}
                    </span>
                    <span
                      className={`text-xs ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {tpl.pillar}
                    </span>
                  </div>
                  <p
                    className={`text-sm font-bold leading-snug ${
                      isSelected ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {tpl.title}
                  </p>
                  <p
                    className={`text-xs mt-1.5 ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {tpl.expectedCtrOrReply}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Live Customized Campaign Output */}
          <div className="lg:col-span-8 border border-slate-200 rounded-xl bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900">{activeTemplate.channel}</span>
                  <span>·</span>
                  <span>Pilar: {activeTemplate.pillar}</span>
                  <span>·</span>
                  <span className="font-mono text-emerald-700">{activeTemplate.expectedCtrOrReply}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  {activeTemplate.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleCopyContent(
                    activeTemplate.id,
                    `${generated.subjectOrHeadline}\n\n${generated.bodyCopy}\n\nCTA: ${generated.callToAction}`
                  )
                }
                className="px-4 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedId === activeTemplate.id ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copiado al Portapapeles
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copiar Pieza Lista para Usar
                  </>
                )}
              </button>
            </div>

            {/* Subject / Headline Box */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-slate-500">
                  Titular Principal / Gancho Comercial
                </span>
                <span className="text-xs text-slate-400">
                  Audiencia: {activeTemplate.targetAudience}
                </span>
              </div>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 font-display text-sm font-bold text-slate-900">
                {generated.subjectOrHeadline}
              </div>
            </div>

            {/* Body Copy Box */}
            <div className="mb-5">
              <span className="block text-xs font-semibold text-slate-500 mb-1.5">
                Mensaje Personalizado ({cityInput} · {verticalInput})
              </span>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 whitespace-pre-line leading-relaxed font-sans">
                {generated.bodyCopy}
              </div>
            </div>

            {/* Call To Action & Tactic */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70">
                <span className="text-xs font-semibold text-slate-500 block mb-1">
                  Llamado a la Acción (CTA Directo sin Intermediarios)
                </span>
                <p className="text-xs font-bold text-orange-600">
                  {generated.callToAction}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Objetivo: {activeTemplate.conversionGoal}
                </p>
              </div>

              <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70">
                <span className="text-xs font-semibold text-slate-500 block mb-1">
                  Táctica para Equipo Pequeño frente a Serv-Industrial
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {generated.strategicNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
