import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export const DowntimeRoiCalculator: React.FC = () => {
  const [equipmentCount, setEquipmentCount] = useState<number>(4);
  const [emergenciesPerYear, setEmergenciesPerYear] = useState<number>(10);
  const [competitorWaitHours, setCompetitorWaitHours] = useState<number>(28);
  const [hourlyLossMxn, setHourlyLossMxn] = useState<number>(4200);
  const [avgRepairTicketMxn, setAvgRepairTicketMxn] = useState<number>(5800);
  const [repeatSarroFailurePct, setRepeatSarroFailurePct] = useState<number>(40);
  const [copiedProposal, setCopiedProposal] = useState<boolean>(false);

  // Calculations for Monterrey Steakhouse / Gourmet Restaurant / Hotel
  const repara911ArrivalHours = 1.0; // 60 minutes average in San Pedro / Monterrey

  const annualCompetitorDowntimeCost =
    emergenciesPerYear * competitorWaitHours * hourlyLossMxn;
  const annualRepara911DowntimeCost =
    emergenciesPerYear * repara911ArrivalHours * hourlyLossMxn;
  const annualDowntimeSavings =
    annualCompetitorDowntimeCost - annualRepara911DowntimeCost;

  // Repeat failure savings (Sarro / Calcification in Monterrey causing repeat repairs after 30-day warranty expires)
  const annualRepeatRepairsAvoided = Math.round(
    emergenciesPerYear * (repeatSarroFailurePct / 100)
  );
  const annualWarrantySavingsMxn =
    annualRepeatRepairsAvoided * avgRepairTicketMxn;

  const totalAnnualNetSavingsMxn =
    annualDowntimeSavings + annualWarrantySavingsMxn;
  const hoursSavedPerYear = Math.round(
    emergenciesPerYear * (competitorWaitHours - repara911ArrivalHours)
  );

  const handleCopyFinancialCase = () => {
    const text = [
      `DIAGNÓSTICO DE AHORRO ANUAL EN MONTERREY — REPARA 911 vs. SERVICIO TRADICIONAL`,
      `• Equipamiento Evaluado: ${equipmentCount} equipos clave (Hornos, Capuchineras, Lavavajillas y Agua)`,
      `• Eventos Correctivos Anuales: ${emergenciesPerYear} paros/año`,
      `• Tiempo de Espera Proveedor Tradicional: ${competitorWaitHours} h vs. ~1 h (Repara 911 en MTY)`,
      `• Horas de Servicio de Comida/Cena Recuperadas: ${hoursSavedPerYear.toLocaleString('es-MX')} horas/año`,
      `• Venta Protegida (Cortes, Carajillos, Café y Cristalería): $${annualDowntimeSavings.toLocaleString('es-MX')} MXN/año`,
      `• Ahorro por Garantía 365 Días Anti-Sarro (${annualRepeatRepairsAvoided} cobros dobles evitados): $${annualWarrantySavingsMxn.toLocaleString('es-MX')} MXN/año`,
      `• BENEFICIO NETO ANUAL PARA EL RESTAURANTE / HOTEL: $${totalAnnualNetSavingsMxn.toLocaleString('es-MX')} MXN`,
    ].join('\n');

    navigator.clipboard.writeText(text);
    setCopiedProposal(true);
    setTimeout(() => setCopiedProposal(false), 2500);
  };

  return (
    <section id="calculadora-roi" className="py-16 border-b border-slate-200 bg-slate-50">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-orange-600 mb-2">
              04. Herramienta de Cierre para Dueños de Asadores, Restaurantes Gourmet y Hoteles
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 max-w-2xl">
              Calculadora de Ventas Perdidas (Sobremesa, Cortes y Cristalería) + Cobros Dobles por Sarro
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            En un restaurante de ticket medio-alto o alto en Monterrey, un viernes sin capuchinera (carajillos/espressos), sin horno combinado o con el lavacopas detenido cuesta mucho más que la reparación. Demuéstralo en 30 segundos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Sliders & Inputs */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="pb-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Datos del Restaurante u Hotel en Monterrey
              </h3>
              <span className="text-xs font-mono text-slate-500">Valores en MXN</span>
            </div>

            {/* Slider 1 */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label className="font-semibold text-slate-700">
                  Equipos Críticos en el Negocio (Hornos, Cafeteras, Lavavajillas, Agua)
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {equipmentCount} equipos
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={24}
                value={equipmentCount}
                onChange={(e) => setEquipmentCount(Number(e.target.value))}
                className="w-full accent-orange-600 cursor-pointer"
              />
            </div>

            {/* Slider 2 */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label className="font-semibold text-slate-700">
                  Fallas o Paros por Sarro / Desgaste al Año
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {emergenciesPerYear} eventos / año
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={36}
                value={emergenciesPerYear}
                onChange={(e) => setEmergenciesPerYear(Number(e.target.value))}
                className="w-full accent-orange-600 cursor-pointer"
              />
            </div>

            {/* Slider 3 */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label className="font-semibold text-slate-700">
                  Tiempo de Espera del Proveedor Tradicional (Ej. Serv-Industrial)
                </label>
                <span className="font-mono font-bold text-red-600 tabular-nums">
                  {competitorWaitHours} horas sin equipo
                </span>
              </div>
              <input
                type="range"
                min={4}
                max={72}
                step={2}
                value={competitorWaitHours}
                onChange={(e) => setCompetitorWaitHours(Number(e.target.value))}
                className="w-full accent-orange-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-0.5 font-mono">
                <span>4 h</span>
                <span>Promedio en MTY: 24–48 h</span>
                <span>72 h</span>
              </div>
            </div>

            {/* Slider 4 */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label className="font-semibold text-slate-700">
                  Venta Perdida / Costo Operativo por Hora de Paro en Turno
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  ${hourlyLossMxn.toLocaleString('es-MX')} MXN / hora
                </span>
              </div>
              <input
                type="range"
                min={1000}
                max={12000}
                step={400}
                value={hourlyLossMxn}
                onChange={(e) => setHourlyLossMxn(Number(e.target.value))}
                className="w-full accent-orange-600 cursor-pointer"
              />
            </div>

            {/* Slider 5 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label className="font-semibold text-slate-700">Costo Promedio Reparación</label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    ${avgRepairTicketMxn.toLocaleString('es-MX')}
                  </span>
                </div>
                <input
                  type="range"
                  min={2500}
                  max={14000}
                  step={500}
                  value={avgRepairTicketMxn}
                  onChange={(e) => setAvgRepairTicketMxn(Number(e.target.value))}
                  className="w-full accent-orange-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label className="font-semibold text-slate-700">% Reincidencia por Sarro MTY</label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {repeatSarroFailurePct}%
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={65}
                  step={5}
                  value={repeatSarroFailurePct}
                  onChange={(e) => setRepeatSarroFailurePct(Number(e.target.value))}
                  className="w-full accent-orange-600 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Financial Executive Readout */}
          <div className="lg:col-span-6 bg-slate-900 text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between border border-slate-800">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-800">
                <div>
                  <span className="text-xs font-mono text-orange-400 block">
                    IMPACTO FINANCIERO ANUAL EN EL RESTAURANTE / HOTEL
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    Ahorro Neto con Repara 911 MTY
                  </h3>
                </div>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-emerald-400 tabular-nums">
                  ${totalAnnualNetSavingsMxn.toLocaleString('es-MX')} MXN
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-lg bg-slate-800/80 border border-slate-700">
                  <span className="text-xs text-slate-400 block">
                    1. Venta de Sobremesa y Cocina Protegida
                  </span>
                  <span className="font-mono text-xl font-bold text-white tabular-nums block mt-1">
                    ${annualDowntimeSavings.toLocaleString('es-MX')} MXN
                  </span>
                  <span className="text-xs text-emerald-400 font-mono block mt-1">
                    {hoursSavedPerYear.toLocaleString('es-MX')} horas de servicio salvadas/año
                  </span>
                </div>

                <div className="p-4 rounded-lg bg-slate-800/80 border border-slate-700">
                  <span className="text-xs text-slate-400 block">
                    2. Ahorro por Garantía 365 Anti-Sarro
                  </span>
                  <span className="font-mono text-xl font-bold text-white tabular-nums block mt-1">
                    ${annualWarrantySavingsMxn.toLocaleString('es-MX')} MXN
                  </span>
                  <span className="text-xs text-orange-400 font-mono block mt-1">
                    {annualRepeatRepairsAvoided} cobros dobles por calcificación evitados
                  </span>
                </div>
              </div>

              {/* Side by Side Bar Comparison */}
              <div className="space-y-3 text-xs font-mono pt-2">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">
                      Pérdida con Taller Tradicional ({competitorWaitHours}h espera + 30d garantía):
                    </span>
                    <span className="text-red-400 font-bold tabular-nums">
                      ${(annualCompetitorDowntimeCost + annualWarrantySavingsMxn).toLocaleString('es-MX')} MXN
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 w-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">
                      Impacto con Repara 911 (Llegada ~60 min + 365d garantía):
                    </span>
                    <span className="text-emerald-400 font-bold tabular-nums">
                      ${annualRepara911DowntimeCost.toLocaleString('es-MX')} MXN
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500"
                      style={{
                        width: `${Math.max(
                          5,
                          Math.min(
                            100,
                            Math.round(
                              (annualRepara911DowntimeCost /
                                (annualCompetitorDowntimeCost + annualWarrantySavingsMxn)) *
                                100
                            )
                          )
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-400">
                Envía este resumen por WhatsApp al dueño o chef del restaurante.
              </span>
              <button
                type="button"
                onClick={handleCopyFinancialCase}
                className="px-4 py-2.5 text-xs font-semibold bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                {copiedProposal ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Diagnóstico Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copiar Diagnóstico de Ahorro
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
