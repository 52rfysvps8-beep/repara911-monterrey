import React, { useState } from 'react';
import {
  Copy,
  Check,
  Download,
  Search,
  CheckSquare,
  Square,
  MapPin,
} from 'lucide-react';
import {
  MONTERREY_MARKET_SEGMENTS,
  OSINT_RECON_QUERIES,
  TARGET_BRANDS,
  HUB_CITIES,
  TargetBrand,
  MarketSegmentProfile,
} from '../data/repara911Data';

export const MarketSegmentationRadar: React.FC = () => {
  const [selectedBrand, setSelectedBrand] = useState<'ALL' | TargetBrand>('ALL');
  const [selectedZone, setSelectedZone] = useState<string>('ALL');
  const [activeSubView, setActiveSubView] = useState<'segments' | 'osint'>('segments');
  const [routeSegmentIds, setRouteSegmentIds] = useState<string[]>([
    'seg-steakhouses',
    'seg-fine-dining-italian',
  ]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredSegments = MONTERREY_MARKET_SEGMENTS.filter((seg) => {
    const matchesBrand =
      selectedBrand === 'ALL' || seg.targetBrands.includes(selectedBrand);
    const matchesZone =
      selectedZone === 'ALL' || seg.zones.includes(selectedZone);
    return matchesBrand && matchesZone;
  });

  const totalAddressableAccounts = filteredSegments.reduce(
    (sum, s) => sum + s.estimatedCountMty,
    0
  );
  const avgPolicyValue =
    filteredSegments.length > 0
      ? Math.round(
          filteredSegments.reduce((sum, s) => sum + s.monthlyPolicyPotentialMxn, 0) /
            filteredSegments.length
        )
      : 0;
  const conservativeCaptureAccounts = Math.max(1, Math.round(totalAddressableAccounts * 0.08));
  const conservativeMonthlyPotentialMxn = conservativeCaptureAccounts * avgPolicyValue;

  const toggleRouteSegment = (id: string) => {
    setRouteSegmentIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  const handleExportSegmentationCsv = () => {
    const headers = [
      'Segmento Monterrey',
      'Nivel Socioeconomico',
      'Cuentas Estimadas MTY',
      'Marcas Confirmadas',
      'Zonas Clave Monterrey',
      'Negocios de Referencia / Corredores',
      'Decisor Real',
      'Mejor Horario de Visita',
      'Iguala Mensual Estimada MXN',
      'En Ruta Semanal',
    ];
    const rows = MONTERREY_MARKET_SEGMENTS.map((s) => [
      `"${s.segmentName}"`,
      `"${s.tier}"`,
      s.estimatedCountMty,
      `"${s.targetBrands.join(' / ')}"`,
      `"${s.zones.join(' | ')}"`,
      `"${s.referenceAccountsMty.join('; ')}"`,
      `"${s.decisionMaker}"`,
      `"${s.bestVisitWindow}"`,
      s.monthlyPolicyPotentialMxn,
      routeSegmentIds.includes(s.id) ? 'SI' : 'NO',
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Segmentacion-Clientes-Marcas-Monterrey-Repara911.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="radar-clientes"
      className="py-16 border-b border-slate-200 bg-slate-50"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold text-orange-600 mb-2">
              01. Ingeniería de Marketing · Identificación Exacta de Clientes por Marca en Monterrey
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 max-w-3xl">
              Radar de Segmentos con Hornos Rational y Unox, Capuchineras Bezzera y Lavavajillas Ecomax, Hobart y Winterhalter
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExportSegmentationCsv}
              className="px-4 py-2.5 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Exportar Matriz de Clientes MTY (.CSV)
            </button>
          </div>
        </div>

        {/* Sub-view switcher & Addressable Market Summary */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
          <div className="flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setActiveSubView('segments')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSubView === 'segments'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              1. Mapa de Segmentos y Cuentas en Monterrey ({filteredSegments.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveSubView('osint')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSubView === 'osint'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              2. Inteligencia OSINT: Cómo Encontrarlos Hoy en 15 Min
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600">
            <span>
              Universo filtrado:{' '}
              <strong className="text-slate-900 tabular-nums">
                ~{totalAddressableAccounts} negocios AAA/AA
              </strong>
            </span>
            <span className="text-slate-300">/</span>
            <span>
              Capturando solo 8% ({conservativeCaptureAccounts} cuentas):{' '}
              <strong className="text-emerald-700 tabular-nums">
                ${conservativeMonthlyPotentialMxn.toLocaleString('es-MX')} MXN/mes
              </strong>
            </span>
          </div>
        </div>

        {activeSubView === 'segments' && (
          <>
            {/* Brand + Zone Interactive Filters */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 mb-8 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700 block">
                    Filtrar por Marca Instalada en el Cliente:
                  </span>
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
                    <button
                      type="button"
                      onClick={() => setSelectedBrand('ALL')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedBrand === 'ALL'
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Todas (6 Marcas)
                    </button>
                    {TARGET_BRANDS.map((brand) => (
                      <button
                        key={brand}
                        type="button"
                        onClick={() => setSelectedBrand(brand)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selectedBrand === brand
                            ? 'bg-orange-600 text-white'
                            : 'text-slate-700 hover:text-slate-900'
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 min-w-[260px]">
                  <label className="text-xs font-semibold text-slate-700 block">
                    Filtrar por Micro-Zona de Monterrey:
                  </label>
                  <select
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                  >
                    <option value="ALL">Toda el Área Metropolitana VIP de Monterrey</option>
                    {HUB_CITIES.map((zone) => (
                      <option key={zone.id} value={zone.name}>
                        {zone.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  Ruta semanal seleccionada:{' '}
                  <strong className="text-slate-900">
                    {routeSegmentIds.length} segmentos priorizados
                  </strong>{' '}
                  para visitas presenciales en horario valle (4:00 PM – 5:30 PM).
                </span>
                {(selectedBrand !== 'ALL' || selectedZone !== 'ALL') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedBrand('ALL');
                      setSelectedZone('ALL');
                    }}
                    className="text-orange-600 font-semibold hover:underline cursor-pointer"
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
            </div>

            {/* Segment Profiles Grid */}
            {filteredSegments.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
                <p className="text-sm font-semibold text-slate-900">
                  No hay segmentos combinados para esta marca y micro-zona específica.
                </p>
                <p className="text-xs text-slate-500">
                  Cambia la micro-zona a "Toda el Área Metropolitana VIP de Monterrey" para ver todos los establecimientos con esa marca.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBrand('ALL');
                    setSelectedZone('ALL');
                  }}
                  className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg cursor-pointer"
                >
                  Mostrar Todos los Segmentos
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredSegments.map((seg: MarketSegmentProfile, index: number) => {
                  const inRoute = routeSegmentIds.includes(seg.id);
                  return (
                    <article
                      key={seg.id}
                      className={`bg-white border rounded-xl p-6 flex flex-col justify-between transition-colors ${
                        inRoute ? 'border-slate-900' : 'border-slate-200'
                      }`}
                    >
                      <div className="space-y-4">
                        {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                          <div>
                            <span className="font-mono font-semibold text-orange-600">
                              0{index + 1}.
                            </span>{' '}
                            <span className="font-semibold text-slate-800">{seg.tier}</span>
                            <span className="mx-1.5">·</span>
                            <span className="font-mono tabular-nums">
                              ~{seg.estimatedCountMty} negocios en MTY
                            </span>
                          </div>
                          <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                            ${seg.monthlyPolicyPotentialMxn.toLocaleString('es-MX')} MXN/mes
                          </span>
                        </div>

                        {/* Title & Target Brands Line */}
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">
                            {seg.segmentName}
                          </h3>
                          <p className="text-xs font-mono text-slate-700 mt-1">
                            Marcas presentes: <strong className="text-slate-900">{seg.targetBrands.join(' · ')}</strong>
                          </p>
                        </div>

                        {/* Equipment Footprint */}
                        <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                          <span className="font-semibold text-slate-900 block mb-1">
                            Configuración Típica de Cocina y Barra:
                          </span>
                          {seg.equipmentCombo}
                        </div>

                        {/* Reference Accounts & Corridors in Monterrey */}
                        <div className="text-xs space-y-1.5">
                          <span className="font-semibold text-slate-900 block">
                            Cuentas y Corredores de Referencia en Monterrey:
                          </span>
                          <p className="text-slate-600 leading-relaxed">
                            {seg.referenceAccountsMty.join(' · ')}
                          </p>
                          <p className="text-slate-500 font-mono">
                            Zonas: {seg.zones.join(' / ')}
                          </p>
                        </div>

                        {/* Field Detection Signals (Marketing Engineering Intel) */}
                        <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                          <span className="font-semibold text-slate-900 block">
                            Cómo confirmar que tienen estas marcas antes de abordar:
                          </span>
                          <ul className="space-y-1.5 text-slate-600 list-disc pl-4 leading-relaxed">
                            {seg.fieldDetectionSignals.map((signal, i) => (
                              <li key={i}>{signal}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Decision Maker & Best Window */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
                          <div>
                            <span className="text-slate-500 block">Decisor Real:</span>
                            <span className="font-semibold text-slate-900">{seg.decisionMaker}</span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">Mejor Ventana de Visita:</span>
                            <span className="font-semibold text-slate-900">{seg.bestVisitWindow}</span>
                          </div>
                        </div>

                        {/* 30-Second Field Pitch */}
                        <div className="p-3.5 rounded-lg bg-slate-900 text-slate-200 text-xs leading-relaxed">
                          <span className="font-mono text-orange-400 block mb-1">
                            GUION DE ABORDAJE EN 30 SEGUNDOS:
                          </span>
                          "{seg.openingPitch30s}"
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => toggleRouteSegment(seg.id)}
                          className="text-xs font-semibold text-slate-800 hover:text-slate-900 flex items-center gap-2 cursor-pointer"
                        >
                          {inRoute ? (
                            <>
                              <CheckSquare className="w-4 h-4 text-emerald-600" />
                              Incluido en Ruta Semanal
                            </>
                          ) : (
                            <>
                              <Square className="w-4 h-4 text-slate-400" />
                              Agregar a Ruta Semanal
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              seg.id,
                              `SEGMENTO: ${seg.segmentName}\nMARCAS: ${seg.targetBrands.join(', ')}\nDECISOR: ${seg.decisionMaker}\nHORARIO: ${seg.bestVisitWindow}\n\nGUION 30 SEG:\n${seg.openingPitch30s}`
                            )
                          }
                          className="px-3.5 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          {copiedId === seg.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              Guion Copiado
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copiar Guion y Ficha
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* SUB-VIEW 2: OSINT & FIELD RECONNAISSANCE PLAYBOOK */}
        {activeSubView === 'osint' && (
          <div className="space-y-6">
            <div className="bg-slate-900 text-white rounded-xl p-6 sm:p-8 border border-slate-800">
              <div className="max-w-3xl space-y-2">
                <p className="text-xs font-mono text-orange-400">
                  INGENIERÍA DE PROSPECCIÓN SIN GASTAR EN BASES DE DATOS
                </p>
                <h3 className="text-xl font-bold text-white">
                  4 Métodos Tácticos para Detectar Qué Negocios en Monterrey Tienen Rational, Unox, Bezzera, Ecomax, Hobart o Winterhalter Hoy Mismo
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Con un equipo pequeño no puedes perder horas tocando puertas a ciegas en locales que no tienen tus marcas. Copia estas búsquedas y métodos de campo para armar una lista validada de 50 clientes AAA/AA en Monterrey en menos de 2 horas.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {OSINT_RECON_QUERIES.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-orange-600">
                        0{idx + 1}. {item.platform}
                      </span>
                      <span className="font-semibold text-slate-800">{item.brandFocus}</span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900">
                      {item.objective}
                    </h4>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 font-mono text-xs text-slate-800 leading-relaxed break-words">
                      {item.queryOrMethod}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong className="text-slate-800">Por qué funciona:</strong> {item.whyItWorks}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1.5">
                      <Search className="w-3.5 h-3.5" />
                      Listo para ejecutar hoy en Monterrey
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.queryOrMethod)}
                      className="px-3.5 py-2 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copiar Comando / Táctica
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
