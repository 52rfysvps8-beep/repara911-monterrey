import React, { useState } from 'react';
import {
  Check,
  Download,
  Mail,
  MessageSquare,
  ShieldCheck,
  Clock,
  QrCode,
  CheckCircle2,
} from 'lucide-react';
import { generateClientBrochurePdf } from '../utils/generateClientBrochurePdf';

interface ServiceItem {
  number: string;
  title: string;
  brands: string;
  summary: string;
  deliverables: string[];
  benefit: string;
}

const CLIENT_SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Hornos Combinados y de Convección',
    brands: 'Especialistas en Rational (iCombi Pro / SelfCookingCenter) y Unox (ChefTop / BakerTop)',
    summary:
      'Mantenimiento preventivo y reparación de precisión para proteger la cocción, el horneado y los tiempos de despacho en su cocina.',
    deliverables: [
      'Desincrustación técnica de generadores de vapor, calderas y líneas de inyección dañadas por sarro.',
      'Diagnóstico electrónico, reemplazo de tarjetas PCB, sondas de núcleo, turbinas y bombas CareControl.',
      'Sustitución de empaques térmicos de puerta, calibración de sensores de humedad y validación de consumo.',
    ],
    benefit:
      'Cocciones estandarizadas sin códigos de error en horas pico y mayor vida útil del equipo.',
  },
  {
    number: '02',
    title: 'Capuchineras y Cafeteras Profesionales',
    brands: 'Especialistas en Bezzera (Arcadia, Victoria, B2016, Ellipse) y Barras de Especialidad',
    summary:
      'Calibración integral de presión, temperatura y vapor para garantizar extracciones consistentes en espresso, capuchinos y sobremesa.',
    deliverables: [
      'Mantenimiento completo de grupos: cambio de empaques de silicona, duchas, válvulas solenoides de 3 vías y presostatos.',
      'Calibración exacta de bomba rotativa (9 Bar), estabilidad térmica de caldera y potencia en lancetas de vapor.',
      'Limpieza profunda anti-calcificación en circuitos hidráulicos para preservar el perfil sensorial del café.',
    ],
    benefit:
      'Cero pérdidas de venta en desayunos, carajillos y sobremesa; crema y temperatura constantes taza tras taza.',
  },
  {
    number: '03',
    title: 'Lavavajillas Industriales y Lavacristalería',
    brands: 'Especialistas en Winterhalter (UC / PT), Hobart (AMX / FX / CN) y Ecomax by Hobart (402 / 502 / 602)',
    summary:
      'Cuidado de alto estándar para copas finas, vajilla y baterías de cocina bajo protocolos de higiene y temperatura Distintivo H.',
    deliverables: [
      'Calibración de temperatura de lavado y enjuague final a 82–85 °C con validación auditable para Distintivo H.',
      'Ajuste y sustitución de bombas peristálticas de detergente y abrillantador para cristalería sin manchas de cal.',
      'Desincrustación de resistencias del boiler, mantenimiento de brazos rociadores, válvulas de llenado y sensores.',
    ],
    benefit:
      'Copas brillantes listas para servicio de cava sin pulido manual excesivo ni paros en momentos críticos.',
  },
  {
    number: '04',
    title: 'Freidoras de Alto Rendimiento y Salamandras',
    brands: 'Especialistas en Frymaster, Pitco, Vulcan, Garland, Southbend e Imperial',
    summary:
      'Mantenimiento preventivo y reparación segura en equipos de cocción rápida, sellado y gratinado de cortes en línea caliente.',
    deliverables: [
      'Sustitución y calibración de termopilas, termostatos de operación, límites de seguridad (Hi-Limit) y válvulas de gas.',
      'Mantenimiento de quemadores infrarrojos de salamandras, reguladores de presión, pilotos y sistemas de filtrado de aceite.',
      'Pruebas de combustión limpia y detección de microfugas para garantizar operación segura y recuperación térmica rápida.',
    ],
    benefit:
      'Temperatura precisa en frituras y sellado perfecto de cortes en horas pico sin riesgos operativos ni retrasos en comanda.',
  },
  {
    number: '05',
    title: 'Refrigeradores, Congeladores y Cámaras de Conservación y Congelación',
    brands: 'Especialistas en True, Beverage-Air, Bohn, Copeland, Danfoss, Torrey y Ojeda',
    summary:
      'Resguardo integral de su cadena de frío para proteger cortes finos, proteínas, mariscos y cavas bajo estándares Distintivo H.',
    deliverables: [
      'Diagnóstico y reparación de compresores, detección de fugas con nitrógeno, vacío digital y carga exacta de refrigerante.',
      'Limpieza técnica de serpentines condensadores/evaporadores, calibración de controladores digitales y ciclos de deshielo.',
      'Reemplazo de ventiladores, válvulas de expansión, relevadores, capacitores y empaques magnéticos de puertas.',
    ],
    benefit:
      'Cero pérdidas por merma de inventario de alto valor y estabilidad térmica 24/7 en mesas frías, congeladores y cámaras.',
  },
];

const SERVICE_MODALITIES = [
  {
    title: 'Servicio Correctivo Express 911',
    subtitle: 'Atención de emergencias en turno',
    details:
      'Despacho prioritario en San Pedro y Monterrey en menos de 90 minutos. Diagnóstico técnico 100% bonificable al autorizar la reparación, refacciones OEM y 365 días de garantía directa.',
  },
  {
    title: 'Póliza Preventiva "Blindaje 365"',
    subtitle: 'Continuidad operativa anual sin sorpresas',
    details:
      'Visitas programadas en horarios valle (mañanas o entre turnos), desincrustación y calibración preventiva, Pasaporte Digital QR en cada equipo y prioridad cero en fines de semana.',
  },
  {
    title: 'Instalación y Puesta en Marcha',
    subtitle: 'Nuevas aperturas y remodelaciones',
    details:
      'Conexión hidráulica, eléctrica y de gas bajo especificaciones del fabricante para asegurar el rendimiento óptimo y la protección del equipo desde el primer día de operación.',
  },
];

export const ClientServiceBrochure: React.FC = () => {
  const [clientBusiness, setClientBusiness] = useState<string>('');
  const [clientContact, setClientContact] = useState<string>('');
  const [senderPhone, setSenderPhone] = useState<string>('+52 81 2006 4193');
  const [senderEmail, setSenderEmail] = useState<string>('contacto@repara911mty.com');
  const [copiedMode, setCopiedMode] = useState<'whatsapp' | 'email' | null>(null);
  const [pdfDownloaded, setPdfDownloaded] = useState<boolean>(false);

  const addressedTo = clientBusiness.trim()
    ? `Preparado especialmente para: ${clientBusiness.trim()}${
        clientContact.trim() ? ` · Attn. ${clientContact.trim()}` : ''
      }`
    : 'Carta de Presentación Comercial · Asadores, Restaurantes Gourmet y Hoteles en Monterrey';

  const buildWhatsAppMessage = () => {
    const greeting = clientContact.trim()
      ? `Estimado/a ${clientContact.trim()}${
          clientBusiness.trim() ? ` (${clientBusiness.trim()})` : ''
        }:`
      : clientBusiness.trim()
        ? `Estimado equipo de ${clientBusiness.trim()}:`
        : 'Estimado Director / Chef Ejecutivo:';

    return [
      `*REPARA 911 MONTERREY*`,
      `_Ingeniería Boutique en Mantenimiento y Reparación Gastronómica_`,
      ``,
      greeting,
      ``,
      `Le compartimos nuestro portafolio de servicios especializados para asadores, restaurantes gourmet y hoteles en San Pedro Garza García y Monterrey.`,
      ``,
      `*NUESTRAS 5 ESPECIALIDADES TÉCNICAS:*`,
      `1. *Hornos Combinados y de Convección (Rational y Unox):* Desincrustación de generadores de vapor, diagnóstico electrónico, sondas núcleo, bombas CareControl y empaques OEM.`,
      `2. *Capuchineras y Cafeteras Profesionales (Bezzera y Especialidad):* Calibración a 9 Bar, mantenimiento de grupos, empaques de silicona, válvulas de 3 vías, bombas rotativas y vapor.`,
      `3. *Lavavajillas y Lavacristalería (Winterhalter, Hobart y Ecomax):* Calibración de enjuague 82–85°C (Distintivo H), dosificadores de abrillantador para copas impecables y desincrustación de boilers.`,
      `4. *Freidoras y Salamandras (Frymaster, Pitco, Vulcan, Garland):* Calibración de termopilas, válvulas de gas, termostatos Hi-Limit, quemadores infrarrojos y pruebas de combustión segura.`,
      `5. *Refrigeradores, Congeladores y Cámaras de Conservación/Congelación (True, Bohn, Copeland, Danfoss):* Compresores, fugas y recarga certificada, controladores digitales, deshielo y protección cero merma.`,
      ``,
      `*NUESTROS 3 COMPROMISOS DIFERENCIALES:*`,
      `• *Atención Inmediata (< 90 min):* Cobertura ágil en Monterrey y San Pedro sin call centers ni esperas de 48 horas.`,
      `• *Garantía Blindada de 365 Días:* 12 meses reales en refacciones originales y mano de obra.`,
      `• *Pasaporte Digital QR:* Cada equipo cuenta con placa QR para reportar en 15 segundos y consultar historial técnico.`,
      ``,
      `*BENEFICIO DE BIENVENIDA:*`,
      `Para que compruebe nuestra rapidez y calidad técnica, le otorgamos *5 diagnósticos de falla totalmente gratuitos* para cualquiera de sus equipos, además de la instalación de sus placas QR de atención prioritaria.`,
      ``,
      `Quedamos a sus órdenes directamente:`,
      `WhatsApp / Tel: ${senderPhone}`,
      `Correo: ${senderEmail}`,
    ].join('\n');
  };

  const buildEmailMessage = () => {
    const subject = `Portafolio de Servicios Especializados — Cocción, Café, Lavado y Cadena de Frío | Repara 911 Monterrey`;
    const greeting = clientContact.trim()
      ? `Estimado/a ${clientContact.trim()},`
      : 'Estimado/a Director de Operaciones / Chef Ejecutivo,';

    const body = [
      `ASUNTO: ${subject}`,
      ``,
      greeting,
      ``,
      `Es un gusto presentarle a Repara 911 Monterrey, firma de ingeniería técnica especializada en la continuidad operativa de asadores, restaurantes gourmet y hoteles de alto estándar en San Pedro Garza García y el Área Metropolitana de Monterrey.`,
      ``,
      `Operamos con una célula de ingenieros especialistas enfocada en cinco líneas críticas de cocina, barra y cadena de frío:`,
      ``,
      `1. HORNOS COMBINADOS Y DE CONVECCIÓN (Rational y Unox)`,
      `   - Desincrustación de generadores de vapor, diagnóstico electrónico y termográfico, calibración de sondas, tarjetas OEM y sellos térmicos.`,
      ``,
      `2. CAPUCHINERAS Y CAFETERAS PROFESIONALES (Bezzera y Especialidad)`,
      `   - Mantenimiento preventivo y correctivo de grupos, calibración de presión (9 Bar) y temperatura, cambio de electroválvulas, bombas rotativas y empaques de silicona.`,
      ``,
      `3. LAVAVAJILLAS INDUSTRIALES Y LAVACOPAS (Winterhalter, Hobart y Ecomax)`,
      `   - Calibración de temperatura de enjuague 82–85 °C (cumplimiento Distintivo H), ajuste de dosificadores de abrillantador para cristalería sin manchas y desincrustación de boilers.`,
      ``,
      `4. FREIDORAS DE ALTO RENDIMIENTO Y SALAMANDRAS (Frymaster, Pitco, Vulcan, Garland)`,
      `   - Calibración de termopilas, válvulas de gas, termostatos de seguridad Hi-Limit, quemadores infrarrojos y pruebas de combustión segura en línea caliente.`,
      ``,
      `5. REFRIGERADORES, CONGELADORES Y CÁMARAS DE CONSERVACIÓN Y CONGELACIÓN (True, Bohn, Copeland, Danfoss)`,
      `   - Reparación de compresores, detección y sellado de fugas, recarga certificada de refrigerante, mantenimiento de evaporadores/condensadores y estabilidad térmica para cero merma.`,
      ``,
      `¿QUÉ NOS DISTINGUE?`,
      `• Respuesta Inmediata (< 90 minutos en zona metropolitana de Monterrey) con stock de refacciones OEM a bordo.`,
      `• Garantía Extendida de 365 Días en refacciones y mano de obra.`,
      `• Trato Directo y Pasaporte Digital QR en cada activo para levantar reportes en 15 segundos y consultar bitácoras en línea.`,
      ``,
      `MODALIDADES DE SERVICIO:`,
      `- Servicio Correctivo Express 911 (diagnóstico bonificable al autorizar la reparación).`,
      `- Póliza Preventiva "Blindaje 365" (calendario en horarios valle + control preventivo de cocina, barra y cadena de frío).`,
      `- Instalación y Puesta en Marcha Certificada.`,
      ``,
      `Como beneficio exclusivo de presentación${
        clientBusiness.trim() ? ` para ${clientBusiness.trim()}` : ''
      }, le otorgamos 5 diagnósticos de falla totalmente gratuitos en cualquiera de sus equipos de cocina, barra o refrigeración, así como la instalación de nuestras placas QR de atención prioritaria.`,
      ``,
      `¿Tendría disponibilidad de 10 minutos esta semana en horario valle (entre 4:00 PM y 5:30 PM) para presentarnos personalmente?`,
      ``,
      `Atentamente,`,
      `Repara 911 Monterrey — Ingeniería Técnica Especializada`,
      `WhatsApp Directo: ${senderPhone}`,
      `Correo: ${senderEmail}`,
      `Cobertura: San Pedro Garza García, Valle Oriente, Carretera Nacional, San Jerónimo, Cumbres y Monterrey.`,
    ].join('\n');

    return body;
  };

  const handleCopy = (mode: 'whatsapp' | 'email') => {
    const text = mode === 'whatsapp' ? buildWhatsAppMessage() : buildEmailMessage();
    navigator.clipboard.writeText(text);
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode(null), 2400);
  };

  const handleDownloadPdf = () => {
    generateClientBrochurePdf({
      clientBusiness,
      clientContact,
      senderPhone,
      senderEmail,
      services: CLIENT_SERVICES,
      modalities: SERVICE_MODALITIES,
    });
    setPdfDownloaded(true);
    setTimeout(() => setPdfDownloaded(false), 3000);
  };

  return (
    <section
      id="portafolio-servicios"
      className="py-16 border-b border-slate-200 bg-white"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Top Controls & Personalization Header (Hidden when printing PDF) */}
        <div className="no-print mb-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-orange-600 mb-2">
                00. Carta de Presentación y Portafolio de Servicios (Listo para Enviar a Clientes)
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 max-w-3xl">
                Carta Ejecutiva de Servicios en PDF — Descarga en 1 Clic o Envía por WhatsApp
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                {pdfDownloaded ? (
                  <>
                    <Check className="w-4 h-4" />
                    PDF Descargado (.pdf)
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Descargar Carta en PDF (1 Clic)
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('whatsapp')}
                className="px-4 py-2.5 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                {copiedMode === 'whatsapp' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Copiado para WhatsApp
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-3.5 h-3.5" />
                    Copiar para WhatsApp
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('email')}
                className="px-4 py-2.5 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                {copiedMode === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Correo Copiado
                  </>
                ) : (
                  <>
                    <Mail className="w-3.5 h-3.5" />
                    Copiar para Correo
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Personalization Bar */}
          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Restaurante / Hotel Destinatario (Opcional)
              </label>
              <input
                type="text"
                value={clientBusiness}
                onChange={(e) => setClientBusiness(e.target.value)}
                placeholder="Ej. Cuerno Calzada / Hotel Westin"
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nombre del Chef / Gerente (Opcional)
              </label>
              <input
                type="text"
                value={clientContact}
                onChange={(e) => setClientContact(e.target.value)}
                placeholder="Ej. Chef Roberto / Lic. Mariana"
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tu WhatsApp / Teléfono Directo
              </label>
              <input
                type="tel"
                value={senderPhone}
                onChange={(e) => setSenderPhone(e.target.value)}
                placeholder="+52 81 2006 4193"
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tu Correo Comercial
              </label>
              <input
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="contacto@repara911mty.com"
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
              />
            </div>
          </div>
        </div>

        {/* PRESENTABLE EXECUTIVE CLIENT BROCHURE (Print / PDF Ready Document) */}
        <div className="print-brochure-root border border-slate-300 rounded-2xl overflow-hidden bg-white">
          {/* Brochure Masthead */}
          <div className="bg-slate-900 text-white px-8 py-10 sm:px-10 border-b border-slate-800">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-mono text-orange-400">
                  {addressedTo}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Repara 911 Monterrey
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Ingeniería técnica especializada en mantenimiento preventivo, reparación inmediata y protección hidráulica para cocinas gourmet, asadores, barras de especialidad y hoteles en <strong className="text-white">San Pedro Garza García y Monterrey</strong>.
                </p>
              </div>

              <div className="text-xs font-mono text-slate-300 space-y-1 md:text-right shrink-0">
                <p className="text-white font-semibold">Contacto Directo con Especialista</p>
                <p>{senderPhone}</p>
                <p>{senderEmail}</p>
                <p className="text-slate-400">San Pedro · Valle Oriente · Carretera Nacional</p>
              </div>
            </div>

            {/* 3 Executive Commitments Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-800">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-white">Atención Inmediata (&lt; 90 Min)</p>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                    Respuesta ágil en turnos críticos con inventario de refacciones OEM a bordo y sin conmutadores.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-white">Garantía Blindada de 365 Días</p>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                    12 meses reales por escrito en refacciones OEM instaladas y mano de obra certificada.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <QrCode className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-white">Pasaporte Digital QR por Equipo</p>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                    Reportes en 15 segundos desde cocina o barra con historial trazable para auditorías Distintivo H.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Brochure Body: The 5 Specialized Service Lines */}
          <div className="p-8 sm:p-10 space-y-10">
            <div>
              <div className="pb-4 mb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h4 className="font-display text-lg font-bold text-slate-900">
                  Portafolio de Especialidades Técnicas
                </h4>
                <span className="text-xs font-mono text-slate-500">
                  5 líneas críticas de cocina caliente, barra de café, lavado y cadena de frío
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {CLIENT_SERVICES.map((srv) => (
                  <div
                    key={srv.number}
                    className="flex flex-col justify-between pb-6 border-b border-slate-200/80"
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-sm font-bold text-orange-600">
                          {srv.number}.
                        </span>
                        <h5 className="font-display text-base font-bold text-slate-900">
                          {srv.title}
                        </h5>
                      </div>

                      <p className="text-xs font-mono font-semibold text-slate-700">
                        {srv.brands}
                      </p>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {srv.summary}
                      </p>

                      <ul className="space-y-1.5 pt-1 text-xs text-slate-700">
                        {srv.deliverables.map((line, i) => (
                          <li key={i} className="flex items-start gap-2 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-900">
                      Resultado en su operación:{' '}
                      <span className="font-normal text-slate-600">{srv.benefit}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Modalities Section */}
            <div>
              <div className="pb-4 mb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h4 className="font-display text-lg font-bold text-slate-900">
                  Esquemas de Atención y Contratación
                </h4>
                <span className="text-xs font-mono text-slate-500">
                  Flexibilidad para restaurantes independientes, grupos y hotelería
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SERVICE_MODALITIES.map((mod, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                  >
                    <span className="text-xs font-mono text-orange-600 font-semibold block">
                      Esquema 0{idx + 1} · {mod.subtitle}
                    </span>
                    <h5 className="font-display text-sm font-bold text-slate-900">
                      {mod.title}
                    </h5>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {mod.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Courtesy Callout Footer inside Brochure */}
            <div className="p-6 rounded-xl bg-slate-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-mono text-orange-400">
                  BENEFICIO EXCLUSIVO DE BIENVENIDA EN MONTERREY Y SAN PEDRO
                </p>
                <h5 className="font-display text-base font-bold text-white">
                  5 Diagnósticos de Falla Totalmente Gratuitos para su Establecimiento
                </h5>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Para que compruebe nuestra rapidez, precisión técnica y trato directo, le otorgamos 5 diagnósticos de falla totalmente gratuitos en cualquiera de sus equipos (hornos, capuchineras, lavavajillas, freidoras, salamandras o refrigeración), además de sus placas QR de atención prioritaria.
                </p>
              </div>
              <div className="text-xs font-mono text-slate-200 md:text-right shrink-0 space-y-1">
                <p className="text-white font-bold">Agenda Directa</p>
                <p>{senderPhone}</p>
                <p className="text-slate-400">{senderEmail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
