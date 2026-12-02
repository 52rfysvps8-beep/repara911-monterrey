import React, { useState } from 'react';
import {
  ShieldCheck,
  QrCode,
  Truck,
  CheckCircle2,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';
import {
  HUB_CITIES,
  EQUIPMENT_CATALOG,
  BRAND_ASSETS,
  HubCity,
  EquipmentCategory,
} from '../data/repara911Data';

interface EmergencyDispatchSimulatorProps {
  selectedCityId: string;
  onSelectCityId: (id: string) => void;
}

export const EmergencyDispatchSimulator: React.FC<EmergencyDispatchSimulatorProps> = ({
  selectedCityId,
  onSelectCityId,
}) => {
  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string>(EQUIPMENT_CATALOG[0].id);
  const [activeTab, setActiveTab] = useState<'dispatch' | 'qr-passport' | 'warranty-cert'>('dispatch');
  const [companyName, setCompanyName] = useState<string>('Asador & Steakhouse LaReserva San Pedro');
  const [branchCode, setBranchCode] = useState<string>('Calzada del Valle #410 · San Pedro');
  const [contactPhone, setContactPhone] = useState<string>('+52 81 2419 9011');
  const [errorCodeInput, setErrorCodeInput] = useState<string>(
    'Baja presión de vapor en Bezzera / Error Cal en Horno Rational o Unox'
  );
  const [formError, setFormError] = useState<string>('');
  const [dispatchConfirmed, setDispatchConfirmed] = useState<boolean>(false);
  const [copiedTicket, setCopiedTicket] = useState<boolean>(false);
  const [imgFallback, setImgFallback] = useState<Record<string, boolean>>({});

  const currentCity: HubCity =
    HUB_CITIES.find((c) => c.id === selectedCityId) || HUB_CITIES[0];
  const currentEquipment: EquipmentCategory =
    EQUIPMENT_CATALOG.find((e) => e.id === selectedEquipmentId) || EQUIPMENT_CATALOG[0];

  const ticketNumber = `R911-MTY-${currentCity.id.slice(0, 4).toUpperCase()}-904`;

  const handleTriggerDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !branchCode.trim()) {
      setFormError('Por favor ingresa el nombre del restaurante/hotel y la zona en Monterrey.');
      return;
    }
    const phoneDigits = contactPhone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      setFormError('Ingresa un número de WhatsApp válido de al menos 10 dígitos.');
      return;
    }
    setFormError('');
    setDispatchConfirmed(true);
  };

  const handleCopyTicketSummary = () => {
    const summary = [
      `ORDEN DE DESPACHO BOUTIQUE REPARA 911 MONTERREY — ${ticketNumber}`,
      `Restaurante / Hotel: ${companyName} (${branchCode})`,
      `Micro-Zona MTY: ${currentCity.name} (${currentCity.state})`,
      `Especialista Asignado: ${currentCity.unitCode} · ${currentCity.leadTech}`,
      `Tiempo Estimado de Llegada (SLA): ${currentCity.avgArrivalMinutes} minutos (Garantizado < 90 min en MTY)`,
      `Equipo de Especialidad: ${currentEquipment.name}`,
      `Falla Reportada: ${errorCodeInput}`,
      `Diagnóstico Especializado: $${currentEquipment.diagnosticFeeMxn} MXN (100% bonificable al reparar)`,
      `Garantía Incluida: 365 días directos en refacciones OEM, mano de obra y calibración de agua`,
    ].join('\n');

    navigator.clipboard.writeText(summary);
    setCopiedTicket(true);
    setTimeout(() => setCopiedTicket(false), 2500);
  };

  return (
    <section id="despacho-911" className="py-16 border-b border-slate-200 bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-orange-600 mb-2">
              02. Experiencia Digital "Cero Secretarias" para operar con Pocas Personas en Monterrey
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 max-w-2xl">
              Recepción Automática QR, Despacho en &lt; 90 Minutos y Garantía Anti-Sarro 365 Días
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Mientras <span className="font-semibold text-slate-800">serv-industrial.com</span> requiere telefonistas, supervisores y burocracia para +40 tipos de máquinas, tu plataforma digital filtra únicamente tus <strong className="text-slate-900">4 equipos de alto margen</strong> y agenda directo al móvil del especialista.
          </p>
        </div>

        {/* Interactive Mode Switcher (Functional Segmented Buttons) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('dispatch')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer ${
                activeTab === 'dispatch'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Truck className="w-3.5 h-3.5" />
              1. Despacho Express MTY (&lt; 90 Min)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('qr-passport')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer ${
                activeTab === 'qr-passport'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <QrCode className="w-3.5 h-3.5" />
              2. Pasaporte QR (Agua + Equipo)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('warranty-cert')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer ${
                activeTab === 'warranty-cert'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              3. Póliza Garantía 365 Anti-Sarro
            </button>
          </div>

          {/* Monterrey Micro-Zone Selector */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-medium text-slate-500">Micro-Zona Monterrey:</span>
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
              {HUB_CITIES.map((city) => (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => {
                    onSelectCityId(city.id);
                    setDispatchConfirmed(false);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCityId === city.id
                      ? 'bg-white text-slate-900 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {city.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* TAB 1: DISPATCH SIMULATOR */}
        {activeTab === 'dispatch' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Dispatch Request Configuration */}
            <div className="lg:col-span-7 border border-slate-200 rounded-xl p-6 bg-slate-50/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-200">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Despacho Boutique sin Call Center · {currentCity.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Corredores gastronómicos: {currentCity.keyIndustrialCorridors}
                    </p>
                  </div>
                  <div className="text-right font-mono text-xs text-slate-700 shrink-0">
                    <span>Célula Lean Activa</span>
                    <span className="mx-1.5 text-slate-300">·</span>
                    <span className="text-orange-600 font-semibold">
                      Arribo en {currentCity.avgArrivalMinutes} min
                    </span>
                  </div>
                </div>

                {/* Equipment Type Selector (Strictly the 4 Core Equipment Lines) */}
                <div className="mb-6">
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Selecciona el Equipo (Nuestras 6 Especialidades Técnicas en Monterrey)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {EQUIPMENT_CATALOG.map((item) => {
                      const isSelected = item.id === selectedEquipmentId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setSelectedEquipmentId(item.id);
                            setDispatchConfirmed(false);
                          }}
                          className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-orange-600 bg-white text-slate-900'
                              : 'border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-xs font-bold text-slate-900 line-clamp-1">
                              {item.name}
                            </span>
                            <span className="font-mono text-xs font-semibold text-orange-600 shrink-0">
                              ${item.diagnosticFeeMxn} MXN
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 line-clamp-1">{item.brands}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Fast Dispatch Form */}
                <form onSubmit={handleTriggerDispatch} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Asador / Restaurante Gourmet / Hotel
                      </label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        placeholder="Ej. Asador San Pedro / Hotel Boutique"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Ubicación o Área (Barra, Cocina, Lavado)
                      </label>
                      <input
                        type="text"
                        value={branchCode}
                        onChange={(e) => setBranchCode(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        placeholder="Ej. Barra Principal · Centrito Valle"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        WhatsApp del Chef / Gerente (Recibe GPS en Vivo)
                      </label>
                      <input
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        placeholder="+52 81 0000 0000"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Síntoma o Alerta (Pre-carga el Maletín Exacto)
                      </label>
                      <input
                        type="text"
                        value={errorCodeInput}
                        onChange={(e) => setErrorCodeInput(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        placeholder="Ej. No calienta boiler / Manchas de cal en copas"
                      />
                    </div>
                  </div>

                  {formError && (
                    <p className="text-xs font-medium text-red-600">{formError}</p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-xs text-slate-600">
                      <span>Garantía directa: 365 días</span>
                      <span className="mx-1.5 text-slate-300">·</span>
                      <span>Trato directo con Ingeniero Especialista (Sin telefonistas)</span>
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
                    >
                      Despachar Especialista a {currentCity.name.split('·')[0].trim()}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>

              {/* Competitive Note */}
              <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  Brecha de Serv-Industrial en {currentCity.name}: {currentCity.servIndustrialPresence}
                </span>
              </div>
            </div>

            {/* Right Column: Live Telemetry & Lean Specialist Card */}
            <div className="lg:col-span-5 border border-slate-200 rounded-xl overflow-hidden bg-slate-900 text-white flex flex-col justify-between">
              <div className="relative h-52 bg-slate-800 overflow-hidden">
                {!imgFallback.dispatch ? (
                  <img
                    src={BRAND_ASSETS.mobileDispatch}
                    alt="Especialista calibrando capuchinera de especialidad y lavavajillas de copas en restaurante de San Pedro Monterrey"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFallback((prev) => ({ ...prev, dispatch: true }))}
                    className="w-full h-full object-cover opacity-90"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-400 text-xs">
                    Ingeniería Boutique Repara 911 Monterrey
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-orange-400 font-mono">
                      CÉLULA ESPECIALISTA · {currentCity.unitCode}
                    </p>
                    <h4 className="text-base font-bold text-white mt-0.5">
                      {currentCity.leadTech}
                    </h4>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-xs text-slate-300 block">Arribo MTY</span>
                    <span className="text-lg font-bold text-white tabular-nums">
                      {currentCity.avgArrivalMinutes} min
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                {!dispatchConfirmed ? (
                  <div className="space-y-4">
                    <div className="pb-4 border-b border-slate-800">
                      <p className="text-xs text-slate-400 mb-1">
                        Maletín modular cargado para 1ª visita (Filosofía Pocas Personas)
                      </p>
                      <p className="text-sm font-semibold text-white">
                        {currentEquipment.name}
                      </p>
                      <p className="text-xs text-slate-300 mt-1">
                        Diagnóstico y refacción lista: {currentEquipment.commonFailure}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                      <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700/70">
                        <span className="text-slate-400 block mb-1">Intervención en Sitio</span>
                        <span className="text-base font-bold text-white tabular-nums">
                          {currentEquipment.avgRepairTimeMinutes} min
                        </span>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700/70">
                        <span className="text-slate-400 block mb-1">Venta Protegida / Hora</span>
                        <span className="text-base font-bold text-emerald-400 tabular-nums">
                          ${currentEquipment.hourlyDowntimeLossMxn.toLocaleString('es-MX')} MXN
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      Al especializarnos exclusivamente en Hornos, Capuchineras, Lavavajillas y Máquinas de Agua en Monterrey, resolvemos el 95% de las fallas en la primera visita sin depender de almacenes burocráticos.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-emerald-950/60 border border-emerald-700/60">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-mono font-semibold text-emerald-300">
                          DESPACHO CONFIRMADO · {ticketNumber}
                        </span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      </div>
                      <p className="text-sm font-bold text-white">
                        {companyName} — {branchCode}
                      </p>
                      <p className="text-xs text-slate-300 mt-1">
                        Ubicación en vivo enviada a <span className="font-mono">{contactPhone}</span> · Llegada en {currentCity.avgArrivalMinutes} minutos.
                      </p>
                    </div>

                    <div className="space-y-2 text-xs text-slate-300 font-mono">
                      <div className="flex justify-between py-1.5 border-b border-slate-800">
                        <span className="text-slate-400">Kit modular en vehículo:</span>
                        <span className="text-white">Verificado (OEM + Medidor Agua)</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-800">
                        <span className="text-slate-400">Garantía Post-Servicio:</span>
                        <span className="text-emerald-400">365 Días (Directa Repara 911)</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="text-slate-400">Compromiso SLA MTY:</span>
                        <span className="text-orange-400">&lt; 90 Min o -25% en Factura</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleCopyTicketSummary}
                        className="flex-1 px-4 py-2 text-xs font-semibold bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                      >
                        {copiedTicket ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            Orden Copiada
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copiar Confirmación WhatsApp
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDispatchConfirmed(false)}
                        className="px-3 py-2 text-xs font-medium text-slate-300 hover:text-white border border-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Nueva Simulación
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Operación Lean · Monterrey, N.L.</span>
                  <span className="font-mono text-slate-300">4 Líneas Exclusivas</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DIGITAL QR ASSET PASSPORT */}
        {activeTab === 'qr-passport' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 border border-slate-200 rounded-xl overflow-hidden bg-slate-900 text-white flex flex-col justify-between">
              <div className="relative h-56 bg-slate-800">
                {!imgFallback.qr ? (
                  <img
                    src={BRAND_ASSETS.warrantySeal}
                    alt="Sistema comercial de filtración de agua e infusión con placa QR de acero cepillado en cocina gourmet de Monterrey"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFallback((prev) => ({ ...prev, qr: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-400 text-xs">
                    Placa QR Acero Cepillado Repara 911 Monterrey
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-xs font-mono text-orange-400">
                    PASAPORTE QR · ACERO CEPILLADO GOURMET
                  </p>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    Tu "Recepcionista Digital" en cada Restaurante y Hotel
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-xs text-slate-300 leading-relaxed">
                  Para operar con muy pocas personas y superar a empresas grandes como Serv-Industrial, cada Horno, Capuchinera, Lavavajillas y Máquina de Agua lleva adherida una placa QR elegante. Cuando el chef o gerente la escanea, tú ya recibes modelo, serie, dureza de agua del local y fecha del último filtro cambiado.
                </p>
                <div className="space-y-2.5 text-xs border-t border-slate-800 pt-4">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Ahorro en nómina administrativa:</span>
                    <span className="font-mono text-white">100% (0 Telefonistas)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Control de dureza de agua (MTY):</span>
                    <span className="font-mono text-white">Alerta automática cambio filtro</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Retención del restaurante:</span>
                    <span className="font-mono text-emerald-400">Escanean tu QR, no buscan en Google</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 border border-slate-200 rounded-xl p-6 bg-white flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-200">
                  <div>
                    <span className="text-xs font-mono text-slate-500">
                      VISTA DIGITAL DEL DUEÑO DEL ASADOR / GERENTE DE HOTEL
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 mt-0.5">
                       Ecosistema de 4 Equipos — {companyName}
                    </h4>
                  </div>
                  <span className="text-xs font-mono font-semibold text-emerald-700">
                    Blindaje 365 Activo · Agua Controlada (110 ppm)
                  </span>
                </div>

                {/* Telemetry Reading Grid for the 4 Equipment Lines */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-mono">
                  <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50">
                    <span className="text-xs text-slate-500 block">1. Rational / Unox</span>
                    <span className="text-base font-bold text-slate-900 tabular-nums">0% Sarro</span>
                    <span className="text-xs text-emerald-700 block mt-0.5">Vapor Calibrado</span>
                  </div>
                  <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50">
                    <span className="text-xs text-slate-500 block">2. Cap. Bezzera</span>
                    <span className="text-base font-bold text-slate-900 tabular-nums">9.0 Bar</span>
                    <span className="text-xs text-slate-600 block mt-0.5">Caldera 93.5°C</span>
                  </div>
                  <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50">
                    <span className="text-xs text-slate-500 block">3. Winterhalter/Hobart</span>
                    <span className="text-base font-bold text-slate-900 tabular-nums">85.0 °C</span>
                    <span className="text-xs text-slate-600 block mt-0.5">Distintivo H OK</span>
                  </div>
                  <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50">
                    <span className="text-xs text-slate-500 block">4. Filtro Agua</span>
                    <span className="text-base font-bold text-orange-600 tabular-nums">82% Vida</span>
                    <span className="text-xs text-slate-600 block mt-0.5">Cambio en 38 días</span>
                  </div>
                </div>

                {/* Historical Interventions Table */}
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <th className="py-2.5 px-3">Equipo en Restaurante</th>
                        <th className="py-2.5 px-3">Última Intervención Especializada</th>
                        <th className="py-2.5 px-3 text-right">Arribo MTY</th>
                        <th className="py-2.5 px-3 text-right">Garantía Blindada</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs">
                      <tr>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">
                          Capuchinera Bezzera Arcadia 2G
                        </td>
                        <td className="py-2.5 px-3 text-slate-700">
                          Cambio empaques silicona, electroválvula 3 vías y calibración bomba
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-slate-900">29 min</td>
                        <td className="py-2.5 px-3 text-right font-mono text-emerald-700 font-semibold">
                          365 Días Activa
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">
                          Lavacopas Winterhalter UC-M / Ecomax
                        </td>
                        <td className="py-2.5 px-3 text-slate-700">
                          Ajuste dosificador abrillantador de copas y desincrustación boiler 85°C
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-slate-900">34 min</td>
                        <td className="py-2.5 px-3 text-right font-mono text-emerald-700 font-semibold">
                          365 Días Activa
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">
                          Horno Rational iCombi / Unox ChefTop
                        </td>
                        <td className="py-2.5 px-3 text-slate-700">
                          Limpieza generador de vapor + cambio cartucho anti-sarro Everpure
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-slate-900">Programado</td>
                        <td className="py-2.5 px-3 text-right font-mono text-emerald-700 font-semibold">
                          365 Días Activa
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
                <span>
                  Ventaja Lean: Un solo técnico en una sola visita audita los <strong className="text-slate-900">4 equipos</strong> del restaurante y asegura la venta recurrente de cartuchos de agua.
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('dispatch')}
                  className="text-orange-600 font-semibold hover:underline cursor-pointer"
                >
                  Simular Reporte QR Ahora →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: EXTENDED 365-DAY WARRANTY CERTIFICATE */}
        {activeTab === 'warranty-cert' && (
          <div className="border border-slate-200 rounded-xl p-6 sm:p-8 bg-slate-50">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-mono font-semibold text-orange-600">
                  EL SECRETO TÉCNICO DE TU GARANTÍA DE 365 DÍAS EN MONTERREY
                </p>
                <h3 className="text-2xl font-bold text-slate-900">
                  ¿Por qué tú puedes dar 365 días de garantía con pocas personas y Serv-Industrial solo da 30 días?
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  En Monterrey, el agua potable tiene más de <strong className="text-slate-900">350 PPM de dureza (carbonato de calcio)</strong>. Los talleres tradicionales reparan un horno, una capuchinera o un lavavajillas sin controlar la calidad del agua; por eso la pieza vuelve a fallar en 60 días. Al integrar <strong className="text-slate-900">Máquinas y Filtración de Agua</strong> como tu 4º pilar, eliminas la causa raíz del fallo, reduces las garantías casi a cero y cobras una iguala recurrente por el cambio de cartuchos.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 bg-white rounded-lg border border-slate-200">
                    <span className="font-mono text-xl font-bold text-slate-900 block tabular-nums">
                      365 Días
                    </span>
                    <span className="text-xs font-semibold text-slate-800 block mt-1">
                      Garantía Blindada Anti-Sarro
                    </span>
                    <p className="text-xs text-slate-500 mt-1">
                      Cubre refacciones OEM y mano de obra al mantener activo el filtro de agua Repara 911.
                    </p>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-slate-200">
                    <span className="font-mono text-xl font-bold text-orange-600 block tabular-nums">
                      &lt; 60 Min
                    </span>
                    <span className="text-xs font-semibold text-slate-800 block mt-1">
                      Prioridad en San Pedro y MTY
                    </span>
                    <p className="text-xs text-slate-500 mt-1">
                      Atención inmediata antes de los turnos de comida (1:00 PM) y cena (7:30 PM).
                    </p>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-slate-200">
                    <span className="font-mono text-xl font-bold text-emerald-700 block tabular-nums">
                      Cafetera Backup
                    </span>
                    <span className="text-xs font-semibold text-slate-800 block mt-1">
                      Préstamo Boutique sin Costo
                    </span>
                    <p className="text-xs text-slate-500 mt-1">
                      Si una caldera requiere taller, dejamos equipo de respaldo para no frenar la barra.
                    </p>
                  </div>
                </div>
              </div>

              {/* Certificate Preview Box */}
              <div className="lg:col-span-5 bg-white border border-slate-300 rounded-xl p-6">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
                  <div>
                    <span className="text-xs font-mono text-slate-500 block">
                      PÓLIZA BOUTIQUE MONTERREY
                    </span>
                    <span className="text-base font-bold text-slate-900">
                      Certificado Garantía 365 — 4 Equipos
                    </span>
                  </div>
                  <ShieldCheck className="w-7 h-7 text-orange-600 shrink-0" />
                </div>

                <div className="space-y-2.5 text-xs font-mono">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Restaurante / Hotel:</span>
                    <span className="text-slate-900 font-semibold">{companyName}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Zona Metropolitana:</span>
                    <span className="text-slate-900">{currentCity.name}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Línea Cubierta:</span>
                    <span className="text-slate-900">{currentEquipment.name.slice(0, 28)}...</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Vigencia Directa:</span>
                    <span className="text-emerald-700 font-semibold">365 Días (Con Control PPM)</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">SLA en Monterrey:</span>
                    <span className="text-orange-600 font-semibold">&lt; 90 Minutos Garantizado</span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    Sin intermediarios ni esperas de fábrica
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyTicketSummary}
                    className="px-3.5 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedTicket ? 'Póliza Copiada' : 'Copiar Póliza para Cliente'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
