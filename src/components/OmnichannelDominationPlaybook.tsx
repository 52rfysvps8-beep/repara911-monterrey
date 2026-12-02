import React, { useState } from 'react';
import {
  Search,
  Copy,
  Check,
  Download,
  CheckSquare,
  Square,
  SlidersHorizontal,
} from 'lucide-react';

type DominationChannel = 'express24h' | 'google' | 'facebook' | 'tiktok' | 'budget';

interface ExpressStep {
  id: string;
  block: string;
  duration: string;
  title: string;
  exactAction: string;
  criticalSetting: string;
}

const EXPRESS_24H_STEPS: ExpressStep[] = [
  {
    id: 'e1',
    block: 'HOY · HORA 1',
    duration: '30 min',
    title: 'Blindar tu WhatsApp Business y Carta PDF (Tu Máquina de Cierre)',
    exactAction:
      'Configura tu foto de perfil profesional (uniforme o logo limpio), agrega tus 6 especialidades en el Catálogo, activa el Mensaje de Bienvenida Automático y ten descargada tu Carta PDF en el celular lista para reenviar en 1 clic.',
    criticalSetting:
      'Regla de respuesta: contesta cada mensaje en menos de 3 minutos; en emergencias de cocina el primero que responde se lleva el trabajo.',
  },
  {
    id: 'e2',
    block: 'HOY · HORA 2',
    duration: '30 min',
    title: 'Dar de Alta Google Business Profile (Google Maps Monterrey)',
    exactAction:
      'Entra a business.google.com y registra "Repara 911 Monterrey — Reparación de Cocinas Industriales, Hornos y Refrigeración". Define área de servicio (sin necesidad de local abierto al público): San Pedro Garza García, Valle Oriente, Carretera Nacional, San Jerónimo y Monterrey.',
    criticalSetting:
      'Inicia la verificación por video hoy mismo (tarda 1–5 días). Sube 10 fotos reales de equipos y herramientas para rankear en el Top 3 gratis.',
  },
  {
    id: 'e3',
    block: 'HOY · HORA 3 (CLAVE #1)',
    duration: '60 min',
    title: 'Encender Google Search Ads para Aparecer #1 MAÑANA a las 8:00 AM',
    exactAction:
      'En ads.google.com cambia a "Modo Experto" → Nueva Campaña → Clientes Potenciales → Solo Red de Búsqueda. Pega nuestras 12 Palabras Clave Exactas y las 18 Palabras Negativas. Agrega Extensión de Llamada con tu número 81.',
    criticalSetting:
      'OBLIGATORIO: Desactiva "Red de Display" y "Socios de búsqueda". En Ubicación elige "Presencia: personas que se encuentran en Monterrey/San Pedro" (radio 14 km). Presupuesto arranque: $350–$500 MXN/día. Google aprueba en 2 a 6 horas.',
  },
  {
    id: 'e4',
    block: 'HOY · HORA 4',
    duration: '45 min',
    title: 'Grabar 1 Video Vertical (25 seg) y Lanzar Meta Ads + TikTok',
    exactAction:
      'Graba con tu celular un video directo de 25 seg anunciando llegada < 90 min en Monterrey + 5 Diagnósticos de Falla Totalmente Gratuitos para Rational, Unox, Bezzera, Winterhalter/Hobart/Ecomax, Freidoras y Cámaras Frías. Súbelo a TikTok y actívalo en Meta Ads Manager (Mensajes a WhatsApp, $150 MXN/día) con pines de 3 km en San Pedro y Valle Oriente.',
    criticalSetting:
      'NO uses el botón azul "Promocionar" de Facebook. Usa Meta Ads Manager con pines sobre Calzada del Valle, Valle Oriente y Carretera Nacional. Aprueba en 1 a 4 horas.',
  },
  {
    id: 'e5',
    block: 'MAÑANA · 4:00 PM A 5:30 PM',
    duration: '90 min',
    title: 'Barrido Quirúrgico Presencial en 10 Asadores / Restaurantes (Cero Costo)',
    exactAction:
      'Mientras tus anuncios ya corren en Google y Facebook, visita 10 restaurantes gourmet o asadores en Calzada del Valle / Centrito / Valle Oriente en hora valle. Pide 2 minutos con el Chef o Gerente, entrega tu beneficio de 5 Diagnósticos de Falla Gratuitos y mándales tu Carta PDF por WhatsApp ahí mismo.',
    criticalSetting:
      'Meta del Día 1: salir con 6 a 8 WhatsApps directos de Chefs/Gerentes guardados y al menos 2 servicios o citas programadas en la primera semana.',
  },
];

const WHATSAPP_AUTO_GREETING = `Hola, gracias por contactar a *Repara 911 Monterrey*.
Somos especialistas en *Hornos (Rational/Unox), Capuchineras Bezzera, Lavavajillas (Winterhalter/Hobart/Ecomax), Máquinas de Agua, Freidoras, Salamandras y Cámaras de Refrigeración/Congelación*.

Para atenderte en menos de 90 minutos en San Pedro y Monterrey, indícanos:
1. Nombre de tu restaurante, asador u hotel y zona
2. Equipo y falla que presenta (puedes enviar foto o video de 10 seg)

*Beneficio de bienvenida:* Te otorgamos *5 diagnósticos de falla totalmente gratuitos*. En menos de 3 minutos te responde directamente nuestro ingeniero especialista.`;

const GBP_DESCRIPTION = `Repara 911 Monterrey — Servicio técnico especializado de respuesta rápida (< 90 min) en San Pedro Garza García, Valle Oriente, Carretera Nacional y Monterrey. Especialistas en reparación y mantenimiento de Hornos Rational y Unox, Capuchineras Bezzera, Lavavajillas Winterhalter, Hobart y Ecomax, Máquinas y Filtración de Agua, Freidoras, Salamandras, Refrigeradores, Congeladores y Cámaras de Conservación y Congelación. Garantía de 365 días en refacciones OEM y mano de obra. Otorgamos 5 diagnósticos de falla totalmente gratuitos para restaurantes, asadores y hoteles.`;

interface ExecutionTask {
  id: string;
  channel: 'google' | 'facebook' | 'tiktok';
  priority: 'Crítico Día 1' | 'Semana 1' | 'Continuo Semanal';
  title: string;
  action: string;
  impact: string;
}

const DOMINATION_TASKS: ExecutionTask[] = [
  {
    id: 'g1',
    channel: 'google',
    priority: 'Crítico Día 1',
    title: 'Google Business Profile (Google Maps) optimizado para el Top 3 de Monterrey',
    action:
      'Crea/verifica tu perfil como "Repara 911 Monterrey — Reparación de Equipos de Cocina Industrial, Hornos Rational, Bezzera y Refrigeración". Sube 25 fotos reales en cocinas/barras y pide reseña de 5 estrellas con palabras clave ("horno Rational", "cámara fría", "San Pedro") tras cada servicio.',
    impact: 'Apareces gratis arriba de los resultados orgánicos con botón directo de Llamar y WhatsApp.',
  },
  {
    id: 'g2',
    channel: 'google',
    priority: 'Crítico Día 1',
    title: 'Campaña Google Search "Solo Búsqueda Exacta" en Radio de 14 km (San Pedro + MTY)',
    action:
      'Activa modo Experto (NUNCA Smart Campaign). Usa concordancia de frase y exacta solo para tus 6 equipos + marcas. Agrega lista de palabras negativas ("curso", "gratis", "domestico", "casa", "mabe", "whirlpool", "usado", "empleo") para no regalar dinero en clics de casa.',
    impact: 'Capturas el 100% de las emergencias comerciales de alto ticket en el segundo exacto en que buscan.',
  },
  {
    id: 'g3',
    channel: 'google',
    priority: 'Semana 1',
    title: 'Extensiones de Llamada Directa y WhatsApp + Horario Extendido (Viernes y Sábados)',
    action:
      'Aumenta la puja +35% de Jueves a Domingo entre 12:00 PM y 10:00 PM (cuando Serv-Industrial y talleres tradicionales cierran o saturan). El cliente hace clic en tu número desde Google sin siquiera entrar al sitio.',
    impact: 'Te adueñas del horario nocturno y de fin de semana con menor costo por clic.',
  },
  {
    id: 'f1',
    channel: 'facebook',
    priority: 'Semana 1',
    title: 'Campaña Geo-Cercada (Pin Drop 3 km) sobre Zonas Gastronómicas AAA de Monterrey',
    action:
      'En Meta Ads Manager (no botón azul "Promocionar"), coloca pines de 3 km sobre: Calzada del Valle/Centrito, Valle Oriente/Arboleda, Carretera Nacional (Esfera/Pueblo Serena) y San Jerónimo. Filtra por cargos/intereses: Propietario de restaurante, Chef, Alimentos y Bebidas, Hotelería.',
    impact: 'Solo ven tu anuncio los dueños, chefs y gerentes que operan en las zonas de poder adquisitivo medio-alto y alto.',
  },
  {
    id: 'f2',
    channel: 'facebook',
    priority: 'Semana 1',
    title: 'Retargeting Omnipresente ("Efecto Te Veo en Todos Lados")',
    action:
      'Instala el Pixel de Meta en tu página web y crea un público personalizado con quienes visitaron tu web o vieron el 50% de tus videos. Muéstrales anuncios con tu bono de "5 Diagnósticos de Falla Totalmente Gratuitos" y Garantía de 365 días por solo $80 MXN/día.',
    impact: 'Quien te buscó una vez en Google te empieza a ver en Facebook e Instagram toda la semana hasta guardarte como su técnico #1.',
  },
  {
    id: 'f3',
    channel: 'facebook',
    priority: 'Continuo Semanal',
    title: 'SEO Interno de Facebook + Grupos Privados de Restauranteros y Chefs en Monterrey',
    action:
      'Configura tu página como "Repara 911 Monterrey · Reparación de Cocinas Industriales, Hornos y Refrigeración" y publica 3 casos reales por semana usando en la primera línea la marca + ciudad (ej. "Reparación de Horno Rational en San Pedro Garza García").',
    impact: 'Cuando alguien escribe "técnico de hornos Monterrey" en el buscador de Facebook, tu página sale en 1er lugar.',
  },
  {
    id: 't1',
    channel: 'tiktok',
    priority: 'Semana 1',
    title: 'TikTok SEO (Posicionamiento en el Buscador de TikTok en Monterrey)',
    action:
      'En cada video de 25 a 40 segundos, DI EN VOZ ALTA en los primeros 3 segundos la frase exacta de búsqueda ("Si tu horno Rational marca error en Monterrey...") y colócala en el texto en pantalla, en la descripción y en hashtags locales (#Monterrey #SanPedroGarzaGarcia #CocinaIndustrialMTY).',
    impact: 'El algoritmo de TikTok transcribe tu audio y te posiciona #1 cuando chefs o encargados buscan la falla en TikTok.',
  },
  {
    id: 't2',
    channel: 'tiktok',
    priority: 'Continuo Semanal',
    title: 'Formato Ganador Sin Estudio: "Falla Real de 30 Segundos en Cocina de Monterrey"',
    action:
      'Graba con celular en vertical mientras trabajas (sin mostrar el logo del restaurante cliente por privacidad): 0–3s El síntoma/alarma, 4–18s El sarro o pieza dañada (ej. electroválvula Bezzera / compresor cámara fría), 19–30s Equipo funcionando + CTA "5 Diagnósticos de Falla Gratuitos en Monterrey, link en bio".',
    impact: 'Demuestras autoridad técnica real que un anuncio de diseño bonito jamás logra igualar.',
  },
  {
    id: 't3',
    channel: 'tiktok',
    priority: 'Continuo Semanal',
    title: 'Spark Ads Hiper-Locales ($100 MXN/día solo a Nuevo León)',
    action:
      'Toma el video orgánico que mejor haya funcionado cada mes y métele pauta Spark Ad segmentada exclusivamente a Monterrey y San Pedro (edad 26–60) con botón directo a WhatsApp.',
    impact: 'Con una inversión mínima logras miles de reproducciones locales y posicionamiento de marca inmediato.',
  },
];

const GOOGLE_KEYWORDS_EXACT = `[reparacion horno rational monterrey]
[servicio tecnico rational san pedro]
[reparacion horno unox monterrey]
[reparacion cafetera bezzera monterrey]
[mantenimiento capuchinera comercial monterrey]
[reparacion lavavajillas winterhalter monterrey]
[reparacion lavavajillas hobart ecomax monterrey]
[reparacion freidora industrial monterrey]
[reparacion salamandra cocina industrial monterrey]
[reparacion camara fria congelacion monterrey]
[tecnico refrigeracion comercial urgente san pedro]
[mantenimiento cocinas industriales monterrey 24 horas]`;

const GOOGLE_NEGATIVE_KEYWORDS = `domestico
casa
hogar
mabe
whirlpool
samsung
lg
refaccion usada
curso
escuela
empleo
vacante
sueldo
manual pdf gratis
como reparar yo mismo
cdmx
guadalajara
puebla`;

const TIKTOK_SCRIPTS = [
  {
    id: 'tk1',
    title: 'Guion 1 (25 seg) · Hornos Rational / Unox + Sarro en Monterrey',
    hook: '¿Tu horno Rational o Unox en Monterrey dejó de sacar vapor antes del servicio de cena?',
    body: '[0–3s Muestra pantalla con error/vapor] "¿Tu horno Rational o Unox en Monterrey dejó de sacar vapor en pleno servicio?"\n[4–15s Muestra cal/sarro en generador o sonda] "El agua de Monterrey trae más de 350 PPM de sarro y bloquea el generador en meses. Un taller tradicional te hace esperar 48 horas y te da 30 días de garantía."\n[16–25s Equipo trabajando al 100% + placa QR] "En Repara 911 Monterrey llegamos en menos de 90 minutos y te damos 365 días de garantía. Mándanos WhatsApp y activa tus 5 diagnósticos de falla totalmente gratuitos."',
    hashtags:
      '#Repara911Monterrey #HornoRational #HornoUnox #RestaurantesMonterrey #SanPedroGarzaGarcia #CocinaIndustrialMTY #ChefsMonterrey',
  },
  {
    id: 'tk2',
    title: 'Guion 2 (30 seg) · Capuchineras Bezzera y Lavacopas Winterhalter/Ecomax',
    hook: 'Atención dueños de asadores y restaurantes en San Pedro: esto arruina tus carajillos y tus copas de vino.',
    body: '[0–4s Muestra capuchinera Bezzera sacando poca presión o copa opaca] "Dueño de restaurante o bar en Monterrey: si tu Bezzera perdió presión o tu Winterhalter/Hobart/Ecomax deja manchas blancas en las copas..."\n[5–18s Muestra electroválvula calcificada o bomba dosificadora calibrada a 85°C] "El problema casi nunca es el café ni el detergente: es falta de calibración en bomba, temperatura de 85°C Distintivo H y sarro acumulado."\n[19–30s Espresso perfecto y copa brillante] "En Repara 911 somos especialistas en Monterrey. Escríbenos hoy y recibe 5 diagnósticos de falla totalmente gratuitos en tu restaurante."',
    hashtags:
      '#BezzeraMexico #Winterhalter #Hobart #Ecomax #RestaurantesSanPedro #AsadoresMonterrey #HotelesMonterrey #BaristasMonterrey',
  },
  {
    id: 'tk3',
    title: 'Guion 3 (25 seg) · Cámaras de Frío, Congeladores, Freidoras y Salamandras',
    hook: 'Si tu cámara fría o freidora falla un viernes en la noche en Monterrey, cada hora pierdes miles de pesos.',
    body: '[0–3s Termómetro de cámara fría subiendo de temperatura] "¿Se te apagó la cámara de congelación o la freidora un viernes por la noche en Monterrey?"\n[4–15s Vacío digital / limpieza de condensador / calibración de termopila] "Mientras otros proveedores contestan hasta el lunes, en Repara 911 Monterrey traemos refacciones en la unidad para cámaras de conservación, refrigeradores True/Bohn, freidoras y salamandras."\n[16–25s Cámara bajando a -18°C] "Llegamos en menos de 90 minutos con garantía de 365 días. Toca el enlace del perfil para activar tus 5 diagnósticos de falla totalmente gratuitos."',
    hashtags:
      '#RefrigeracionComercialMTY #CamarasFriasMonterrey #FreidorasIndustriales #RestaurantesMTY #Repara911Monterrey #SanPedroNL',
  },
];

const STORAGE_KEY = 'repara911_mty_domination_tasks_v1';

export const OmnichannelDominationPlaybook: React.FC = () => {
  const [activeChannel, setActiveChannel] = useState<DominationChannel>('express24h');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [monthlyBudgetMxn, setMonthlyBudgetMxn] = useState<number>(18000);
  const [completedTasks, setCompletedTasks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const toggleTask = (id: string) => {
    setCompletedTasks((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  // Optimal Monterrey Budget Split (60% Google High-Intent, 25% Meta Geo+Retargeting, 15% TikTok Local Spark)
  const googleMonthlyMxn = Math.round(monthlyBudgetMxn * 0.6);
  const facebookMonthlyMxn = Math.round(monthlyBudgetMxn * 0.25);
  const tiktokMonthlyMxn = monthlyBudgetMxn - googleMonthlyMxn - facebookMonthlyMxn;

  const googleDailyMxn = Math.round(googleMonthlyMxn / 30);
  const facebookDailyMxn = Math.round(facebookMonthlyMxn / 30);
  const tiktokDailyMxn = Math.round(tiktokMonthlyMxn / 30);

  // Realistic Monterrey B2B Hospitality Lead Projections
  const estGoogleLeads = Math.round(googleMonthlyMxn / 260); // ~$260 MXN per urgent WhatsApp/Call lead
  const estFacebookLeads = Math.round(facebookMonthlyMxn / 185); // ~$185 MXN per 5-free-diagnostics lead
  const estTiktokLeads = Math.round(tiktokMonthlyMxn / 210); // ~$210 MXN local Spark Ad + organic SEO
  const totalEstLeads = estGoogleLeads + estFacebookLeads + estTiktokLeads;
  const estClosedServices = Math.round(totalEstLeads * 0.42); // 42% close rate thanks to 5 free diagnostics hook
  const estRevenueFromAdsMxn = estClosedServices * 5200; // Average Monterrey gourmet repair ticket

  const handleDownloadMasterPlan = () => {
    const content = [
      `PLAN MAESTRO DE POSICIONAMIENTO #1 EN MONTERREY — REPARA 911`,
      `Canales: Google Search + Google Maps | Facebook & Instagram Geo-Cercado | TikTok SEO + Spark Ads`,
      `Oferta Gancho: 5 Diagnósticos de Falla Totalmente Gratuitos + Llegada < 90 min + Garantía 365 Días`,
      ``,
      `====================================================================`,
      `1. GOOGLE SEARCH ADS (60% DEL PRESUPUESTO — $${googleMonthlyMxn.toLocaleString('es-MX')} MXN/MES | $${googleDailyMxn}/DÍA)`,
      `====================================================================`,
      `PALABRAS CLAVE EXACTAS PARA MONTERREY:`,
      GOOGLE_KEYWORDS_EXACT,
      ``,
      `PALABRAS CLAVE NEGATIVAS (OBLIGATORIAS PARA NO QUEMAR PRESUPUESTO EN CASAS):`,
      GOOGLE_NEGATIVE_KEYWORDS,
      ``,
      `====================================================================`,
      `2. FACEBOOK & META ADS (25% DEL PRESUPUESTO — $${facebookMonthlyMxn.toLocaleString('es-MX')} MXN/MES | $${facebookDailyMxn}/DÍA)`,
      `====================================================================`,
      `• Pin Drop 3 km sobre: Calzada del Valle / Centrito, Valle Oriente / Arboleda, Carretera Nacional (Esfera/Pueblo Serena), San Jerónimo.`,
      `• Retargeting 30 días ($80 MXN/día) a visitantes web y espectadores de video ofreciendo "5 Diagnósticos de Falla Totalmente Gratuitos".`,
      ``,
      `====================================================================`,
      `3. TIKTOK SEO & SPARK ADS (15% DEL PRESUPUESTO — $${tiktokMonthlyMxn.toLocaleString('es-MX')} MXN/MES | $${tiktokDailyMxn}/DÍA)`,
      `====================================================================`,
      ...TIKTOK_SCRIPTS.map(
        (s) => `\n${s.title}\n${s.body}\nHashtags: ${s.hashtags}\n`
      ),
      ``,
      `====================================================================`,
      `4. CHECKLIST DE EJECUCIÓN PRIORITARIA`,
      `====================================================================`,
      ...DOMINATION_TASKS.map(
        (t, i) =>
          `${i + 1}. [${t.priority}] (${t.channel.toUpperCase()}) ${t.title}\n   Acción: ${t.action}\n   Impacto: ${t.impact}\n`
      ),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Plan-Posicionamiento-Top1-Google-Facebook-TikTok-Repara911.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderChannelChecklist = (channel: 'google' | 'facebook' | 'tiktok') => {
    const list = DOMINATION_TASKS.filter((t) => t.channel === channel);
    return (
      <div className="space-y-3">
        {list.map((task) => {
          const done = completedTasks.includes(task.id);
          return (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`p-5 rounded-xl border transition-colors cursor-pointer ${
                done
                  ? 'border-emerald-200 bg-emerald-50/30'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  aria-label={`Marcar ${task.title}`}
                  className="mt-0.5 shrink-0"
                >
                  {done ? (
                    <CheckSquare className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400" />
                  )}
                </button>
                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-orange-600">
                      Prioridad: {task.priority}
                    </span>
                    <span className="font-mono text-slate-500">
                      {done ? 'Ejecutado' : 'Pendiente'}
                    </span>
                  </div>
                  <h4
                    className={`text-sm font-bold ${
                      done ? 'line-through text-slate-500' : 'text-slate-900'
                    }`}
                  >
                    {task.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{task.action}</p>
                  <p className="text-xs font-semibold text-emerald-700 pt-1">
                    Resultado esperado: <span className="font-normal text-slate-700">{task.impact}</span>
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section
      id="dominacion-digital"
      className="py-16 border-b border-slate-200 bg-slate-50"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold text-orange-600 mb-2">
              01. Estrategia de Marketing Omnicanal · Cómo Ser la Opción #1 en Monterrey
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 max-w-3xl">
              Plan Maestro para Aparecer en 1er Lugar en Google, Facebook y TikTok
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="text-xs font-mono text-slate-600">
              Avance táctico:{' '}
              <strong className="text-slate-900 tabular-nums">
                {completedTasks.length}/{DOMINATION_TASKS.length + EXPRESS_24H_STEPS.length} pasos
              </strong>
            </span>
            <button
              type="button"
              onClick={handleDownloadMasterPlan}
              className="px-4 py-2.5 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Descargar Plan #1 Completo (.TXT)
            </button>
          </div>
        </div>

        {/* Strategic Architecture Strip (Why the 3 Channels Work Together) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-5 bg-white border border-slate-200 rounded-xl">
            <span className="text-xs font-mono font-semibold text-orange-600 block mb-1">
              CANAL 1 · INTENCIÓN DE COMPRA INMEDIATA (60% Pauta)
            </span>
            <h3 className="text-base font-bold text-slate-900">
              Google Search + Google Maps #1
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Cuando un horno Rational o una cámara fría falla hoy en Monterrey, el gerente busca en Google. Aquí cierras clientes que ya tienen la tarjeta lista.
            </p>
          </div>

          <div className="p-5 bg-white border border-slate-200 rounded-xl">
            <span className="text-xs font-mono font-semibold text-orange-600 block mb-1">
              CANAL 2 · OMNIPRESENCIA GEO-CERCADA (25% Pauta)
            </span>
            <h3 className="text-base font-bold text-slate-900">
              Facebook & Instagram (San Pedro / MTY)
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Persigue con retargeting a todo dueño y chef de San Pedro y Valle Oriente con tu oferta irresistible de <strong>5 Diagnósticos de Falla Gratuitos</strong>.
            </p>
          </div>

          <div className="p-5 bg-white border border-slate-200 rounded-xl">
            <span className="text-xs font-mono font-semibold text-orange-600 block mb-1">
              CANAL 3 · AUTORIDAD VISUAL Y BUSCADOR (15% Pauta)
            </span>
            <h3 className="text-base font-bold text-slate-900">
              TikTok SEO + Videos Reales de 30 Seg
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Grabas fallas reales con tu celular (sin estudio ni agencias caras). Te posicionas #1 en el buscador de TikTok en Monterrey y pruebas que sí eres experto.
            </p>
          </div>
        </div>

        {/* Channel Switcher Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg mb-8 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveChannel('express24h')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeChannel === 'express24h'
                ? 'bg-orange-600 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            00. Arranque Hoy → Mañana (24h)
          </button>
          <button
            type="button"
            onClick={() => setActiveChannel('google')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeChannel === 'google'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            01. Google #1 (Search Ads + Maps)
          </button>
          <button
            type="button"
            onClick={() => setActiveChannel('facebook')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeChannel === 'facebook'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            02. Facebook & Meta (Geo + Retargeting)
          </button>
          <button
            type="button"
            onClick={() => setActiveChannel('tiktok')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeChannel === 'tiktok'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            03. TikTok SEO + 3 Guiones
          </button>
          <button
            type="button"
            onClick={() => setActiveChannel('budget')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
              activeChannel === 'budget'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            04. Presupuesto MTY
          </button>
        </div>

        {/* TAB 0: 24-HOUR EXPRESS LAUNCH (TODAY -> TOMORROW) */}
        {activeChannel === 'express24h' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div className="pb-2">
                <h3 className="text-lg font-bold text-slate-900">
                  Secuencia Exacta Hoy → Mañana (En 4 Horas Quedas Activo en Monterrey)
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Sigue este orden exacto hoy mismo para aparecer en el #1 de Google y en redes de San Pedro desde mañana temprano.
                </p>
              </div>

              {EXPRESS_24H_STEPS.map((step) => {
                const done = completedTasks.includes(step.id);
                return (
                  <div
                    key={step.id}
                    onClick={() => toggleTask(step.id)}
                    className={`p-5 rounded-xl border transition-colors cursor-pointer ${
                      done
                        ? 'border-emerald-200 bg-emerald-50/30'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        aria-label={`Marcar ${step.title}`}
                        className="mt-0.5 shrink-0"
                      >
                        {done ? (
                          <CheckSquare className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-400" />
                        )}
                      </button>
                      <div className="flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                          <span className="font-semibold text-orange-600">
                            {step.block} · {step.duration}
                          </span>
                          <span className="text-slate-500">
                            {done ? 'Listo' : 'Pendiente'}
                          </span>
                        </div>
                        <h4
                          className={`text-sm font-bold ${
                            done ? 'line-through text-slate-500' : 'text-slate-900'
                          }`}
                        >
                          {step.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {step.exactAction}
                        </p>
                        <p className="text-xs font-semibold text-slate-900 pt-1">
                          Ajuste crítico:{' '}
                          <span className="font-normal text-slate-700">
                            {step.criticalSetting}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-5 space-y-5">
              {/* Ready-to-Paste WhatsApp Business Welcome Message */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono font-semibold text-emerald-700 block">
                      PASO 1 · COPIA Y PEGA HOY
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">
                      Mensaje de Bienvenida Automático WhatsApp Business
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('wa-greet', WHATSAPP_AUTO_GREETING)}
                    className="px-3 py-1.5 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 rounded-lg flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    {copiedId === 'wa-greet' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar Texto
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 font-sans text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                  {WHATSAPP_AUTO_GREETING}
                </pre>
              </div>

              {/* Ready-to-Paste Google Business Profile SEO Description */}
              <div className="bg-slate-900 text-white border border-slate-800 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono font-semibold text-orange-400 block">
                      PASO 2 · COPIA EN GOOGLE MAPS
                    </span>
                    <h4 className="text-sm font-bold text-white">
                      Descripción SEO para Google Business Profile
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('gbp-desc', GBP_DESCRIPTION)}
                    className="px-3 py-1.5 text-xs font-semibold bg-white text-slate-900 hover:bg-slate-100 rounded-lg flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    {copiedId === 'gbp-desc' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Copiada
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar SEO
                      </>
                    )}
                  </button>
                </div>
                <p className="p-3.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200 leading-relaxed">
                  {GBP_DESCRIPTION}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 1: GOOGLE #1 (SEARCH + MAPS) */}
        {activeChannel === 'google' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="pb-2">
                <h3 className="text-lg font-bold text-slate-900">
                  Acciones Obligatorias para Dominar Google Search y Google Maps en Monterrey
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Marca cada acción conforme la implementes; tu progreso se guarda automáticamente.
                </p>
              </div>
              {renderChannelChecklist('google')}
            </div>

            <div className="lg:col-span-5 space-y-5">
              {/* Exact Keywords Box */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono font-semibold text-orange-600 block">
                      LISTA LISTA PARA GOOGLE ADS
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">
                      Palabras Clave Exactas (Alta Rentabilidad)
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('g-exact', GOOGLE_KEYWORDS_EXACT)}
                    className="px-3 py-1.5 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 rounded-lg flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    {copiedId === 'g-exact' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Copiadas
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar Lista
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 font-mono text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                  {GOOGLE_KEYWORDS_EXACT}
                </pre>
              </div>

              {/* Negative Keywords Box */}
              <div className="bg-slate-900 text-white border border-slate-800 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono font-semibold text-red-400 block">
                      CANDADO ANTI-DESPERDICIO
                    </span>
                    <h4 className="text-sm font-bold text-white">
                      Palabras Negativas (Evita Clics de Casa)
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('g-neg', GOOGLE_NEGATIVE_KEYWORDS)}
                    className="px-3 py-1.5 text-xs font-semibold bg-white text-slate-900 hover:bg-slate-100 rounded-lg flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    {copiedId === 'g-neg' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Copiadas
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar Negativas
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-slate-300">
                  Pega esta lista en "Palabras clave negativas" de Google Ads para que NUNCA pagues por alguien buscando arreglar su refrigerador o estufa doméstica.
                </p>
                <pre className="p-3.5 rounded-lg bg-slate-800 border border-slate-700 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                  {GOOGLE_NEGATIVE_KEYWORDS}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FACEBOOK & META ADS */}
        {activeChannel === 'facebook' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="pb-2">
                <h3 className="text-lg font-bold text-slate-900">
                  Estrategia Facebook e Instagram para Aparecer #1 ante Dueños y Chefs en Monterrey
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Configuración profesional en Meta Ads Manager (sin desperdiciar presupuesto en el botón "Promocionar publicación").
                </p>
              </div>
              {renderChannelChecklist('facebook')}
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="pb-3 border-b border-slate-200">
                <span className="text-xs font-mono font-semibold text-orange-600 block">
                  CONFIGURACIÓN EXACTA DE META ADS MANAGER
                </span>
                <h4 className="text-base font-bold text-slate-900 mt-0.5">
                  Blueprint de Segmentación Geo-Cercada Monterrey
                </h4>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block mb-1">
                    1. Objetivo de Campaña Correcto
                  </span>
                  <p className="text-slate-600">
                    Elige <strong>"Clientes Potenciales → Mensajes de WhatsApp"</strong>. Evita campañas de "Me gusta" o "Alcance" que solo traen curiosos.
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block mb-1">
                    2. Pines de Ubicación (Radio de 3 km — "Personas que viven o estuvieron recientemente")
                  </span>
                  <p className="text-slate-600 font-mono">
                    • Pin 1: Calzada del Valle / Centrito Valle<br />
                    • Pin 2: Valle Oriente / Metropolitan / Arboleda<br />
                    • Pin 3: Carretera Nacional (Esfera / Pueblo Serena)<br />
                    • Pin 4: Colinas de San Jerónimo / Obispado
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="font-bold text-slate-900 block mb-1">
                    3. Creativo que Frena el Scroll
                  </span>
                  <p className="text-slate-600">
                    Foto o video real de tu técnico con uniforme limpio junto a un horno Rational, capuchinera Bezzera o cámara fría, con texto grande encima: <strong className="text-slate-900">"MONTERREY: 5 DIAGNÓSTICOS DE FALLA TOTALMENTE GRATUITOS · LLEGADA &lt; 90 MIN"</strong>.
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-900 text-white">
                  <span className="font-mono text-orange-400 block mb-1">
                    REGLA DE ORO DE CONVERSIÓN
                  </span>
                  <p className="text-slate-200 leading-relaxed">
                    Cuando el cliente dé clic al anuncio en Facebook, el mensaje prellenado de WhatsApp debe decir: <em>"Hola Repara 911, quiero activar mis 5 diagnósticos de falla gratuitos para mi restaurante/hotel en Monterrey"</em>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: TIKTOK SEO + SCRIPTS */}
        {activeChannel === 'tiktok' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="pb-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    Cómo Posicionar Repara 911 #1 en el Buscador de TikTok
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    3 videos cortos por semana grabados en campo con tu celular superan a cualquier agencia.
                  </p>
                </div>
                {renderChannelChecklist('tiktok')}
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="pb-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    3 Guiones Exactos (25–30 seg) Listos para Grabar esta Semana
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Cada guion está optimizado con palabras clave habladas y hashtags para rankear primero en búsquedas de Monterrey.
                  </p>
                </div>

                {TIKTOK_SCRIPTS.map((script) => (
                  <div
                    key={script.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{script.title}</h4>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            script.id,
                            `${script.title}\n\n${script.body}\n\nHashtags SEO:\n${script.hashtags}`
                          )
                        }
                        className="px-3 py-1.5 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 rounded-lg flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        {copiedId === script.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            Guion Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copiar Guion
                          </>
                        )}
                      </button>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                      {script.body}
                    </div>

                    <p className="font-mono text-xs text-orange-600 break-words">
                      {script.hashtags}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: MONTHLY BUDGET ALLOCATOR FOR MONTERREY */}
        {activeChannel === 'budget' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-mono font-semibold text-orange-600 block">
                    FÓRMULA 60 / 25 / 15 PARA MONTERREY
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                    Distribuidor Inteligente de Inversión Publicitaria
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Ajusta tu presupuesto mensual disponible. La regla de oro en servicios técnicos de urgencia es concentrar el <strong>60% en Google</strong> (demanda urgente inmediata), <strong>25% en Facebook/Instagram</strong> (geo-cerca y retargeting) y <strong>15% en TikTok</strong> (autoridad local y buscador visual).
                  </p>
                </div>

                <div className="pt-2">
                  <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-semibold text-slate-700">
                      Presupuesto Mensual Total en Pauta Digital (MXN)
                    </label>
                    <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      ${monthlyBudgetMxn.toLocaleString('es-MX')} MXN
                    </span>
                  </div>
                  <input
                    type="range"
                    min={8000}
                    max={60000}
                    step={2000}
                    value={monthlyBudgetMxn}
                    onChange={(e) => setMonthlyBudgetMxn(Number(e.target.value))}
                    className="w-full accent-orange-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs font-mono text-slate-400 mt-1">
                    <span>$8,000 (Arranque Lean)</span>
                    <span>$18,000 (Recomendado)</span>
                    <span>$60,000 (Dominio Total)</span>
                  </div>
                </div>
              </div>

              {/* 3-Channel Exact Daily & Monthly Split */}
              <div className="space-y-3 pt-4 border-t border-slate-200 font-mono text-xs">
                <div className="flex items-center justify-between p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div>
                    <span className="font-bold text-slate-900 block">
                      1. Google Search Ads (60%)
                    </span>
                    <span className="text-slate-500">~{estGoogleLeads} contactos urgentes/mes</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900 block tabular-nums">
                      ${googleMonthlyMxn.toLocaleString('es-MX')} / mes
                    </span>
                    <span className="text-orange-600 tabular-nums">
                      ${googleDailyMxn} MXN / día
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div>
                    <span className="font-bold text-slate-900 block">
                      2. Facebook & Instagram Geo + Retargeting (25%)
                    </span>
                    <span className="text-slate-500">~{estFacebookLeads} leads de restaurantes/mes</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900 block tabular-nums">
                      ${facebookMonthlyMxn.toLocaleString('es-MX')} / mes
                    </span>
                    <span className="text-orange-600 tabular-nums">
                      ${facebookDailyMxn} MXN / día
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div>
                    <span className="font-bold text-slate-900 block">
                      3. TikTok Spark Ads Local MTY (15%)
                    </span>
                    <span className="text-slate-500">~{estTiktokLeads} solicitudes locales/mes</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900 block tabular-nums">
                      ${tiktokMonthlyMxn.toLocaleString('es-MX')} / mes
                    </span>
                    <span className="text-orange-600 tabular-nums">
                      ${tiktokDailyMxn} MXN / día
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Projected Return */}
            <div className="lg:col-span-6 bg-slate-900 text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between border border-slate-800">
              <div className="space-y-6">
                <div className="pb-4 border-b border-slate-800">
                  <span className="text-xs font-mono text-orange-400 block">
                    PROYECCIÓN MENSUAL EN MONTERREY
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    Resultados Estimados con Gancho "5 Diagnósticos Gratuitos"
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4 font-mono">
                  <div className="p-4 rounded-lg bg-slate-800/80 border border-slate-700">
                    <span className="text-xs text-slate-400 block">
                      Prospectos Calificados / Mes
                    </span>
                    <span className="text-2xl font-bold text-white tabular-nums block mt-1">
                      ~{totalEstLeads} leads
                    </span>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      Llamadas + WhatsApp directo
                    </span>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-800/80 border border-slate-700">
                    <span className="text-xs text-slate-400 block">
                      Servicios Cerrados Est. (42%)
                    </span>
                    <span className="text-2xl font-bold text-orange-400 tabular-nums block mt-1">
                      ~{estClosedServices} trabajos
                    </span>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      Ticket prom. $5,200 MXN
                    </span>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
                  <span className="text-xs font-mono text-slate-400 block">
                    FACTURACIÓN MENSUAL ESTIMADA DESDE PAUTA DIGITAL
                  </span>
                  <span className="font-mono text-3xl font-bold text-emerald-400 tabular-nums block">
                    ${estRevenueFromAdsMxn.toLocaleString('es-MX')} MXN / mes
                  </span>
                  <p className="text-xs text-slate-300 pt-1">
                    Retorno sobre inversión publicitaria (ROAS):{' '}
                    <strong className="text-white font-mono">
                      {(estRevenueFromAdsMxn / monthlyBudgetMxn).toFixed(1)}x
                    </strong>{' '}
                    (sin contar los ingresos recurrentes de pólizas anuales ni recompra del cliente).
                  </p>
                </div>

                <div className="text-xs text-slate-300 space-y-2 leading-relaxed">
                  <p className="font-semibold text-white">
                    Secuencia exacta de arranque en los primeros 14 días:
                  </p>
                  <p>
                    1. Día 1–3: Verificar Google Business Profile + subir 20 fotos reales y activar Google Search Ads con palabras negativas.<br />
                    2. Día 4–7: Grabar los 3 guiones de TikTok con tu celular y publicarlos en TikTok y Facebook Reels.<br />
                    3. Día 8–14: Encender Meta Ads Geo-Cercado en San Pedro/Valle Oriente + Retargeting con tu bono de 5 diagnósticos gratuitos.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5" />
                  Plan diseñado para equipo lean en Monterrey
                </span>
                <button
                  type="button"
                  onClick={handleDownloadMasterPlan}
                  className="px-4 py-2 text-xs font-semibold bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Descargar Plan Completo
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
