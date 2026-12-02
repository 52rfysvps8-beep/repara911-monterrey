import React, { useState, useEffect } from 'react';
import { CheckSquare, Square, Download, RotateCcw } from 'lucide-react';
import { LAUNCH_ROADMAP, LaunchMilestone } from '../data/repara911Data';

const STORAGE_KEY = 'repara911_mty_lean_completed_ids_v2';

export const LaunchRoadmapTracker: React.FC = () => {
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return LAUNCH_ROADMAP.filter((m) => m.defaultCompleted).map((m) => m.id);
  });

  const [selectedPhaseFilter, setSelectedPhaseFilter] = useState<string>('ALL');
  const [teamHeadcount, setTeamHeadcount] = useState<number>(2);
  const [monthlyMarketingBudgetMxn, setMonthlyMarketingBudgetMxn] = useState<number>(18000);
  const [activeRestaurantsInWaterPlan, setActiveRestaurantsInWaterPlan] = useState<number>(28);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  const toggleMilestone = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetProgress = () => {
    const defaults = LAUNCH_ROADMAP.filter((m) => m.defaultCompleted).map((m) => m.id);
    setCompletedIds(defaults);
  };

  const phases = [
    'ALL',
    'Fase 1: Días 1–30 (Cimientos Lean en Monterrey)',
    'Fase 2: Días 31–60 (Conquista de San Pedro y Asadores)',
    'Fase 3: Días 61–90 (Rutas Recurrentes de Agua y Pólizas VIP)',
  ];

  const visibleMilestones =
    selectedPhaseFilter === 'ALL'
      ? LAUNCH_ROADMAP
      : LAUNCH_ROADMAP.filter((m) => m.phase === selectedPhaseFilter);

  const completionPct = Math.round((completedIds.length / LAUNCH_ROADMAP.length) * 100);

  // Lean "Few People" Unit Economics Simulator in Monterrey
  // Each technician can handle ~22 high-value emergency/corrective jobs per month + preventive filter changes
  const monthlyEmergencyServices = teamHeadcount * 22;
  const avgHighEndTicketMxn = 4900; // Ovens, Espresso, Dishwashers, Water systems in upper-tier restaurants
  const monthlyCorrectiveRevenue = monthlyEmergencyServices * avgHighEndTicketMxn;

  // Recurring monthly revenue from "Blindaje 365 + Filtración de Agua / Desincrustación"
  const avgMonthlyMembershipMxn = 3900;
  const monthlyRecurringRevenue = activeRestaurantsInWaterPlan * avgMonthlyMembershipMxn;

  const totalMonthlyGrossRevenue = monthlyCorrectiveRevenue + monthlyRecurringRevenue;

  // Lean Costs (No call center, no giant warehouse, compact vehicle fuel + OEM parts cost ~32%)
  const partsAndConsumablesCost = Math.round(totalMonthlyGrossRevenue * 0.30);
  const leanTeamPayrollAndFuel = teamHeadcount * 28000;
  const totalMonthlyExpenses =
    partsAndConsumablesCost + leanTeamPayrollAndFuel + monthlyMarketingBudgetMxn;

  const netMonthlyProfitMxn = totalMonthlyGrossRevenue - totalMonthlyExpenses;
  const netMarginPct = Math.round((netMonthlyProfitMxn / totalMonthlyGrossRevenue) * 100);
  const revenuePerPersonMxn = Math.round(totalMonthlyGrossRevenue / teamHeadcount);

  const handleExportRoadmapCsv = () => {
    const headers = ['ID', 'Fase', 'Acción Estratégica Monterrey', 'Responsable', 'KPI Objetivo', 'Entregable', 'Estado'];
    const rows = LAUNCH_ROADMAP.map((m) => [
      m.id.toUpperCase(),
      `"${m.phase}"`,
      `"${m.title}"`,
      `"${m.owner}"`,
      `"${m.kpiTarget}"`,
      `"${m.deliverable}"`,
      completedIds.includes(m.id) ? 'COMPLETADO' : 'PENDIENTE',
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Plan-Puesta-En-Marcha-Lean-Monterrey-Repara911.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="puesta-en-marcha" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-orange-600 mb-2">
              05. Puesta en Marcha en Monterrey bajo la Filosofía de "Pocas Personas Operando"
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 max-w-2xl">
              Plan Maestro 90 Días y Calculadora de Rentabilidad por Persona
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono text-slate-600">
              Avance: <strong className="text-slate-900">{completionPct}%</strong> ({completedIds.length}/{LAUNCH_ROADMAP.length} pasos)
            </span>
            <button
              type="button"
              onClick={resetProgress}
              className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
            <button
              type="button"
              onClick={handleExportRoadmapCsv}
              className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Exportar Plan Monterrey (.CSV)
            </button>
          </div>
        </div>

        {/* Phase Filter Bar */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mb-8 overflow-x-auto">
          {phases.map((phase) => (
            <button
              key={phase}
              type="button"
              onClick={() => setSelectedPhaseFilter(phase)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedPhaseFilter === phase
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {phase === 'ALL' ? 'Todas las Fases (90 Días)' : phase}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns: Interactive Checklist */}
          <div className="lg:col-span-8 space-y-3">
            {visibleMilestones.map((milestone: LaunchMilestone, idx: number) => {
              const isDone = completedIds.includes(milestone.id);
              return (
                <div
                  key={milestone.id}
                  onClick={() => toggleMilestone(milestone.id)}
                  className={`p-5 rounded-xl border transition-colors cursor-pointer ${
                    isDone
                      ? 'border-emerald-200 bg-emerald-50/30'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <button
                      type="button"
                      aria-label={`Marcar ${milestone.title}`}
                      className="mt-0.5 text-slate-700 shrink-0"
                    >
                      {isDone ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400" />
                      )}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-mono text-slate-500">
                          {milestone.phase} · {milestone.owner}
                        </span>
                        <span className="text-xs font-mono font-semibold text-orange-600">
                          Meta: {milestone.kpiTarget}
                        </span>
                      </div>

                      <h3
                        className={`text-base font-bold ${
                          isDone ? 'line-through text-slate-500' : 'text-slate-900'
                        }`}
                      >
                        {idx + 1}. {milestone.title}
                      </h3>

                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {milestone.description}
                      </p>

                      <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span>
                          Entregable: <strong className="text-slate-800">{milestone.deliverable}</strong>
                        </span>
                        <span className="font-mono font-semibold">
                          {isDone ? 'Completado' : 'En ejecución'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 4 Columns: Lean "Few People" Unit Economics Simulator */}
          <div className="lg:col-span-4 border border-slate-200 rounded-xl p-6 bg-slate-50 space-y-5">
            <div className="pb-4 border-b border-slate-200">
              <span className="text-xs font-mono text-orange-600 font-semibold block">
                FILOSOFÍA LEAN · POCAS PERSONAS
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                Rentabilidad Mensual en Monterrey
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Simula cuánto factura y cuánto deja libre de utilidad una estructura ligera sin secretarias ni burocracia, atendiendo solo tus 4 líneas de equipos.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label className="font-semibold text-slate-700">
                    Especialistas Operando en Campo (MTY)
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {teamHeadcount} {teamHeadcount === 1 ? 'especialista' : 'especialistas'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={teamHeadcount}
                  onChange={(e) => setTeamHeadcount(Number(e.target.value))}
                  className="w-full accent-orange-600 cursor-pointer"
                />
                <span className="text-xs text-slate-400 block mt-0.5">
                  0 telefonistas · Recepción 100% vía QR y WhatsApp
                </span>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label className="font-semibold text-slate-700">
                    Restaurantes/Hoteles en Póliza de Agua + Garantía 365
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {activeRestaurantsInWaterPlan} negocios
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={60}
                  step={1}
                  value={activeRestaurantsInWaterPlan}
                  onChange={(e) => setActiveRestaurantsInWaterPlan(Number(e.target.value))}
                  className="w-full accent-orange-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label className="font-semibold text-slate-700">
                    Pauta Mensual Google/Meta (Solo San Pedro y MTY)
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    ${monthlyMarketingBudgetMxn.toLocaleString('es-MX')} MXN
                  </span>
                </div>
                <input
                  type="range"
                  min={6000}
                  max={45000}
                  step={3000}
                  value={monthlyMarketingBudgetMxn}
                  onChange={(e) => setMonthlyMarketingBudgetMxn(Number(e.target.value))}
                  className="w-full accent-orange-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200/70">
                <span className="text-slate-600">Servicios Urgentes / mes:</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {monthlyEmergencyServices} servicios (${monthlyCorrectiveRevenue.toLocaleString('es-MX')})
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/70">
                <span className="text-slate-600">Iguala Filtros Agua + Póliza 365:</span>
                <span className="font-bold text-emerald-700 tabular-nums">
                  ${monthlyRecurringRevenue.toLocaleString('es-MX')} MXN/mes
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/70">
                <span className="text-slate-600">Facturación Total Mensual:</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  ${totalMonthlyGrossRevenue.toLocaleString('es-MX')} MXN
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/70">
                <span className="text-slate-600">Facturación por Persona:</span>
                <span className="font-bold text-orange-600 tabular-nums">
                  ${revenuePerPersonMxn.toLocaleString('es-MX')} MXN/persona
                </span>
              </div>

              <div className="p-4 rounded-lg bg-slate-900 text-white mt-3">
                <span className="text-xs text-slate-400 block">
                  Utilidad Libre Mensual Estimada (Después de Piezas y Gastos)
                </span>
                <span className="text-xl font-bold text-emerald-400 tabular-nums block mt-0.5">
                  ${netMonthlyProfitMxn.toLocaleString('es-MX')} MXN / mes
                </span>
                <span className="text-xs text-slate-300 block mt-1">
                  Margen Neto Lean: <strong className="text-white">{netMarginPct}%</strong> operando con solo {teamHeadcount} {teamHeadcount === 1 ? 'persona' : 'personas'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
