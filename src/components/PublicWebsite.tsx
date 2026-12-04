import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Download,
  FileCheck2,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  QrCode,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  HUB_CITIES,
  PROOF_CASE_STUDIES,
  PUBLIC_BRANDS_DIRECTORY,
  PUBLIC_FAQS,
  PUBLIC_SERVICE_PLANS,
  PUBLIC_SERVICES_FULL,
  type PublicServiceGroup,
} from '../data/repara911Data';
import { generateClientBrochurePdf } from '../utils/generateClientBrochurePdf';

interface PublicWebsiteProps {
  onOpenInternalHub: () => void;
}

type ContactMode = 'diagnosticos' | 'urgencia' | 'poliza';

const DIRECT_WHATSAPP_URL =
  'https://wa.me/528120064193?text=' +
  encodeURIComponent(
    'Hola Repara 911 Monterrey, necesito atención para un equipo de cocina industrial o refrigeración. ¿Me pueden apoyar?'
  );

const CONTACT_MODE_LABELS: Record<ContactMode, { title: string; subtitle: string; cta: string }> = {
  diagnosticos: {
    title: '5 Diagnósticos Gratuitos',
    subtitle: 'Activa tu bono de bienvenida sin costo en cualquiera de nuestras 5 líneas técnicas.',
    cta: 'Activar mis 5 Diagnósticos Gratuitos',
  },
  urgencia: {
    title: 'Urgencia en Turno (< 90 min)',
    subtitle: 'Despacho inmediato de ingeniero especialista con refacciones OEM a bordo.',
    cta: 'Solicitar Despacho de Urgencia',
  },
  poliza: {
    title: 'Cotizar Póliza Blindaje 365',
    subtitle: 'Mantenimiento preventivo programado, placas QR y cobertura prioritaria 24/7.',
    cta: 'Solicitar Propuesta de Póliza 365',
  },
};

export const PublicWebsite: React.FC<PublicWebsiteProps> = ({ onOpenInternalHub }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [qrImgError, setQrImgError] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Interactive Service Filter
  const [serviceFilter, setServiceFilter] = useState<'ALL' | PublicServiceGroup>('ALL');

  // Interactive Brand Directory Selection
  const [selectedBrandId, setSelectedBrandId] = useState<string>(PUBLIC_BRANDS_DIRECTORY[0].id);

  // Interactive Coverage Zone Selection
  const [selectedZoneId, setSelectedZoneId] = useState<string>(HUB_CITIES[0].id);

  // Interactive FAQ Accordion
  const [openFaqId, setOpenFaqId] = useState<string>(PUBLIC_FAQS[0].id);

  // Interactive Contact / Dispatch Booking Terminal
  const [contactMode, setContactMode] = useState<ContactMode>('diagnosticos');
  const [clientName, setClientName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [zoneName, setZoneName] = useState(HUB_CITIES[0].name);
  const [equipmentChoice, setEquipmentChoice] = useState(PUBLIC_SERVICES_FULL[0].shortTitle);
  const [faultNotes, setFaultNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedFolio, setSubmittedFolio] = useState<string | null>(null);
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);
  const [pdfNotice, setPdfNotice] = useState(false);

  const filteredServices =
    serviceFilter === 'ALL'
      ? PUBLIC_SERVICES_FULL
      : PUBLIC_SERVICES_FULL.filter((s) => s.group === serviceFilter);

  const activeBrand =
    PUBLIC_BRANDS_DIRECTORY.find((b) => b.id === selectedBrandId) || PUBLIC_BRANDS_DIRECTORY[0];

  const activeZone =
    HUB_CITIES.find((z) => z.id === selectedZoneId) || HUB_CITIES[0];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const prefillAndGoToContact = (options: {
    mode?: ContactMode;
    equipment?: string;
    zone?: string;
    note?: string;
  }) => {
    if (options.mode) setContactMode(options.mode);
    if (options.equipment) setEquipmentChoice(options.equipment);
    if (options.zone) setZoneName(options.zone);
    if (options.note) setFaultNotes(options.note);
    setSubmittedFolio(null);
    setFormError('');
    scrollToSection('contacto');
  };

  const handleDownloadPdf = () => {
    generateClientBrochurePdf({
      clientBusiness: businessName.trim() || 'Restaurante, Asador u Hotel en Monterrey',
      clientContact: clientName.trim() || 'Dirección General / Chef Ejecutivo / Gerencia',
      senderPhone: '+52 81 2006 4193',
      senderEmail: 'servicio@repara911mty.mx',
      services: PUBLIC_SERVICES_FULL.map((s) => ({
        number: s.number,
        title: s.title,
        brands: s.brands,
        summary: s.summary,
        deliverables: s.deliverables,
        benefit: s.benefit,
      })),
      modalities: PUBLIC_SERVICE_PLANS.map((p) => ({
        title: p.title,
        subtitle: p.subtitle,
        details: p.details,
      })),
    });
    setPdfNotice(true);
    setTimeout(() => setPdfNotice(false), 3500);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !businessName.trim()) {
      setFormError('Ingresa tu nombre y el nombre de tu restaurante, cafetería u hotel.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setFormError('Ingresa un número de WhatsApp o teléfono válido de 10 dígitos.');
      return;
    }
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setFormError('');
    setSubmittedFolio(`R911-MTY-${randomCode}`);
  };

  const buildWhatsAppSummary = () => {
    const modeLabel = CONTACT_MODE_LABELS[contactMode].title;
    return [
      `Hola equipo Repara 911 Monterrey, solicito atención (${modeLabel}):`,
      `• Folio web: ${submittedFolio || 'Pendiente'}`,
      `• Nombre: ${clientName}`,
      `• Establecimiento: ${businessName}`,
      `• Zona: ${zoneName}`,
      `• Equipo / Marca: ${equipmentChoice}`,
      `• Teléfono de contacto: ${phone}`,
      faultNotes.trim() ? `• Detalle: ${faultNotes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyWhatsApp = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppSummary());
      setCopiedWhatsApp(true);
      setTimeout(() => setCopiedWhatsApp(false), 2500);
    } catch {
      setCopiedWhatsApp(false);
    }
  };

  const selectedZoneEta =
    HUB_CITIES.find((c) => c.name === zoneName)?.avgArrivalMinutes || 35;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: Strictly 1 row, 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#inicio"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Repara 911
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#servicios"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Servicios
            </a>
            <a
              href="#marcas"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Marcas
            </a>
            <a
              href="#garantia"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Garantía 365
            </a>
            <a
              href="#cobertura"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cobertura
            </a>
            <a
              href="#contacto"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contacto
            </a>
          </nav>

          {/* Zone 3: 1 Primary direct call CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+528120064193"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              81 2006 4193
            </a>
            <button
              type="button"
              aria-label="Abrir menú de navegación"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 text-slate-700 hover:text-slate-900 border border-slate-200 rounded-lg cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-3">
            <div className="flex flex-col space-y-2.5 text-sm font-medium text-slate-700">
              <a href="#servicios" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Servicios
              </a>
              <a href="#marcas" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Marcas
              </a>
              <a href="#garantia" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Garantía 365
              </a>
              <a href="#cobertura" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Cobertura
              </a>
              <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Contacto
              </a>
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href="tel:+528120064193"
                className="py-2.5 px-3 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg inline-flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                Llamar Ahora
              </a>
              <a
                href={DIRECT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg inline-flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="inicio" className="flex-1">
        {/* HERO SECTION */}
        <section className="bg-slate-900 text-white border-b border-slate-800 py-14 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              {/* Left Column */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
                <div className="space-y-5">
                  <div className="text-xs font-mono text-orange-400">
                    <span>Monterrey y San Pedro Garza García</span>
                    <span className="mx-2 text-slate-600">·</span>
                    <span>Restaurantes, Asadores y Hoteles</span>
                  </div>

                  <h1
                    className="font-display font-bold tracking-tight text-white leading-[1.08]"
                    style={{
                      fontSize: 'clamp(2.25rem, 3.85vw, 3.45rem)',
                      textWrap: 'balance',
                    }}
                  >
                    Reparación y Mantenimiento de Cocinas Industriales en Monterrey en Menos de 90 Minutos
                  </h1>

                  <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                    Ingeniería técnica directa para{' '}
                    <strong className="text-white">
                      Hornos Rational y Unox, Capuchineras Bezzera, Máquinas Lavalozas y Lavavajillas
                      Winterhalter, Hobart y Ecomax, Freidoras, Salamandras y Cámaras de Refrigeración
                    </strong>
                    . Respaldamos cada intervención con refacciones OEM, bitácora digital QR y
                    Garantía Escrita de 365 Días.
                  </p>
                </div>

                {/* Primary Direct Contact + Secondary CTAs */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="tel:+528120064193"
                      className="px-6 py-3.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <Phone className="w-4 h-4" />
                      Llamar 81 2006 4193
                    </a>

                    <a
                      href={DIRECT_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp Directo
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => prefillAndGoToContact({ mode: 'diagnosticos' })}
                      className="px-4 py-2.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Activar 5 Diagnósticos Gratuitos
                      <ArrowRight className="w-3.5 h-3.5 text-orange-400" />
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadPdf}
                      className="px-4 py-2.5 text-xs font-semibold text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-orange-400" />
                      Descargar Carta de Servicios (.PDF)
                    </button>
                  </div>

                  {pdfNotice && (
                    <p className="text-xs font-medium text-emerald-400">
                      Carta de Servicios PDF descargada con las 5 líneas técnicas y tus 5 diagnósticos de falla gratuitos.
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      Trato directo con ingeniero especialista
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      Guardias activas viernes y sábados noche
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      Facturación CFDI 4.0 y Distintivo H
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Photography */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="relative flex-1 min-h-[340px] rounded-xl overflow-hidden border border-slate-700 bg-slate-800">
                  {!heroImgError ? (
                    <img
                      src={BRAND_ASSETS.heroTechnician}
                      alt="Ingeniero especialista de Repara 911 diagnosticando un horno combinado Rational con tablet digital en Monterrey"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full lg:h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-8 text-center text-slate-400 text-sm">
                      Servicio Técnico Especializado Repara 911 — Monterrey, Nuevo León
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 space-y-1.5">
                    <p className="text-xs font-mono text-orange-400">
                      ESPECIALISTAS EN CAMPO · MONTERREY, N.L.
                    </p>
                    <p className="text-sm font-bold text-white leading-snug">
                      Unidades equipadas con refacciones OEM de alta rotación para resolver desde la primera visita.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Quantitative KPI Strip */}
            <div className="mt-12 pt-8 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums block">
                  &lt; 90 min
                </span>
                <span className="text-xs font-semibold text-orange-400 block mt-1">
                  Llegada en Monterrey y San Pedro
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Unidades estratégicas en Calzada, Valle Oriente y Carretera Nacional.
                </p>
              </div>

              <div>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums block">
                  365 Días
                </span>
                <span className="text-xs font-semibold text-emerald-400 block mt-1">
                  Garantía Escrita en Cada Servicio
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Respaldo total en refacciones OEM instaladas y mano de obra.
                </p>
              </div>

              <div>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums block">
                  5 Gratis
                </span>
                <span className="text-xs font-semibold text-sky-400 block mt-1">
                  Diagnósticos de Falla Sin Costo
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Beneficio de bienvenida aplicable a cualquiera de nuestras 5 líneas.
                </p>
              </div>

              <div>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums block">
                  24 / 7
                </span>
                <span className="text-xs font-semibold text-slate-200 block mt-1">
                  Guardias en Turnos de Alta Demanda
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Continuidad garantizada en cenas, banquetes y fines de semana.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: 5-LINE SPECIALIZED SERVICE CATALOG */}
        <section id="servicios" className="py-16 lg:py-20 bg-white border-b border-slate-200">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-orange-600 mb-2">
                  Portafolio Técnico Especializado
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  5 Líneas Críticas de Cocina, Barra y Refrigeración en Un Solo Aliado
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Unificamos el mantenimiento preventivo y la reparación urgente de tus equipos de
                  cocción, café, lavado y cadena de frío bajo el mismo estándar de ingeniería.
                </p>
              </div>

              {/* Functional Category Filter Tabs */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg overflow-x-auto self-start lg:self-auto">
                {(
                  [
                    { id: 'ALL', label: 'Todos (5)' },
                    { id: 'coccion', label: 'Cocción y Hornos' },
                    { id: 'cafe-lavado', label: 'Café y Lavado' },
                    { id: 'frio', label: 'Refrigeración y Frío' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setServiceFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      serviceFilter === tab.id
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Service Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <article
                  key={service.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors"
                >
                  <div>
                    {/* Service Photography */}
                    <div className="relative h-48 bg-slate-900 overflow-hidden">
                      {!failedImages[service.id] ? (
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs text-slate-400">
                          {service.title} — Repara 911 Monterrey
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-white">
                        <span className="text-orange-400 font-semibold">LÍNEA {service.number}</span>
                        <span className="text-slate-200 tabular-nums">{service.avgTimeLabel}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-3">
                      <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-xs font-semibold text-orange-700 leading-relaxed">
                        {service.brands}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">{service.summary}</p>

                      <ul className="space-y-2 pt-2 border-t border-slate-200">
                        {service.deliverables.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="px-6 py-4 bg-white border-t border-slate-200 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-600 leading-snug">
                      {service.benefit}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        prefillAndGoToContact({
                          mode: 'urgencia',
                          equipment: service.shortTitle,
                        })
                      }
                      className="px-3 py-1.5 text-xs font-semibold text-orange-700 hover:text-white hover:bg-orange-600 border border-orange-200 hover:border-orange-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Solicitar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: INTERACTIVE BRAND DIRECTORY + 3-STEP DIGITAL QR WORKFLOW */}
        <section id="marcas" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1280px] mx-auto px-6 space-y-16">
            {/* Part A: Interactive Brand Specialist Explorer */}
            <div>
              <div className="max-w-2xl mb-8">
                <p className="text-xs font-semibold text-orange-600 mb-2">
                  Especialización Real por Fabricante
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Selecciona la Marca de tu Equipo y Consulta las Fallas que Resolvemos en 1ª Visita
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Brand Selector Matrix */}
                <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {PUBLIC_BRANDS_DIRECTORY.map((brand) => {
                    const isSelected = brand.id === activeBrand.id;
                    return (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() => setSelectedBrandId(brand.id)}
                        className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        <p className="font-display text-sm font-bold">{brand.name}</p>
                        <p
                          className={`text-xs mt-1 leading-snug ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {brand.category}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Brand Technical Sheet */}
                <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5">
                  <div className="pb-4 border-b border-slate-200">
                    <p className="text-xs font-mono text-orange-600">{activeBrand.category}</p>
                    <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
                      Servicio Especializado {activeBrand.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2">
                      <strong className="text-slate-800">Modelos atendidos:</strong>{' '}
                      {activeBrand.models}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-xs font-bold text-slate-900">
                      Fallas frecuentes resueltas en sitio:
                    </p>
                    <ul className="space-y-2">
                      {activeBrand.commonFaultsResolved.map((fault, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed"
                        >
                          <Wrench className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                          <span>{fault}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200 space-y-4">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong className="text-slate-900">Estándar técnico:</strong>{' '}
                      {activeBrand.technicalStandard}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        const matchedService = PUBLIC_SERVICES_FULL.find(
                          (s) => s.id === activeBrand.serviceLineId
                        );
                        prefillAndGoToContact({
                          mode: 'urgencia',
                          equipment: matchedService?.shortTitle || PUBLIC_SERVICES_FULL[0].shortTitle,
                          note: `Revisión o reparación de equipo marca ${activeBrand.name}.`,
                        });
                      }}
                      className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Reportar Falla en {activeBrand.name}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Part B: 3-Step Operating Flow & Digital QR Asset Passport */}
            <div className="pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-orange-600 mb-2">
                    Experiencia Digital Sin Fricción
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                    Pasaporte Digital QR en Cada Equipo: Reporta en 15 Segundos Sin Conmutadores
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Colocamos una placa discreta en acero cepillado en cada horno, cafetera,
                    máquina lavaloza, freidora o cámara fría. Tu chef o gerente escanea con su
                    celular y el reporte llega directo al ingeniero de zona con modelo y serie ya
                    registrados.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                    <span className="font-mono text-xs font-bold text-orange-600">PASO 01</span>
                    <h4 className="font-display text-sm font-bold text-slate-900">
                      Escanea el QR o Envía WhatsApp
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Sin buscar facturas ni dictar números de serie por teléfono en pleno turno.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                    <span className="font-mono text-xs font-bold text-orange-600">PASO 02</span>
                    <h4 className="font-display text-sm font-bold text-slate-900">
                      Ingeniero en Sitio &lt; 90 Min
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Arribo directo con refacciones OEM y presupuesto transparente antes de reparar.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                    <span className="font-mono text-xs font-bold text-orange-600">PASO 03</span>
                    <h4 className="font-display text-sm font-bold text-slate-900">
                      Garantía Escrita 365 Días
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Recibes reporte fotográfico digital para Distintivo H y certificado por 12 meses.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 aspect-[4/3]">
                  {!qrImgError ? (
                    <img
                      src={BRAND_ASSETS.warrantySeal}
                      alt="Placa metálica de Pasaporte Digital QR de Repara 911 instalada en equipo de cocina industrial"
                      referrerPolicy="no-referrer"
                      onError={() => setQrImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-400 text-xs">
                      <QrCode className="w-10 h-10 text-orange-500 mb-2" />
                      <span>Pasaporte Digital QR — Repara 911 Monterrey</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-xs text-white">
                    <p className="font-mono text-orange-400">HISTORIAL DIGITAL · DISTINTIVO H</p>
                    <p className="font-semibold mt-0.5">
                      Registro de temperaturas, mantenimientos preventivos y garantías siempre disponibles.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: 365-DAY WARRANTY, SERVICE PLANS & MONTERREY PROOF */}
        <section id="garantia" className="py-16 lg:py-20 bg-white border-b border-slate-200">
          <div className="max-w-[1280px] mx-auto px-6 space-y-16">
            {/* Service Plans */}
            <div>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-orange-600 mb-2">
                    Garantía Blindada 365 Días y Modalidades de Atención
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    Elige el Esquema Ideal para la Operación de tu Restaurante u Hotel
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
                >
                  <Download className="w-4 h-4 text-orange-600" />
                  Descargar Portafolio Formal en PDF
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {PUBLIC_SERVICE_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between border ${
                      plan.recommended
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-900 border-slate-200'
                    }`}
                  >
                    <div className="space-y-4">
                      <div>
                        <p
                          className={`text-xs font-mono ${
                            plan.recommended ? 'text-orange-400' : 'text-orange-600'
                          }`}
                        >
                          {plan.recommended ? 'ESQUEMA RECOMENDADO' : 'MODALIDAD DISPONIBLE'}
                        </p>
                        <h3 className="font-display text-xl font-bold mt-1">{plan.title}</h3>
                        <p
                          className={`text-xs font-medium mt-1 ${
                            plan.recommended ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {plan.subtitle}
                        </p>
                      </div>

                      <p
                        className={`text-xs leading-relaxed ${
                          plan.recommended ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {plan.details}
                      </p>

                      <ul
                        className={`space-y-2.5 pt-4 border-t ${
                          plan.recommended ? 'border-slate-800' : 'border-slate-200'
                        }`}
                      >
                        {plan.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed">
                            <ShieldCheck
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                plan.recommended ? 'text-emerald-400' : 'text-emerald-600'
                              }`}
                            />
                            <span className={plan.recommended ? 'text-slate-200' : 'text-slate-700'}>
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-200/20">
                      <button
                        type="button"
                        onClick={() =>
                          prefillAndGoToContact({
                            mode: plan.id === 'plan-express' ? 'urgencia' : 'poliza',
                            note: `Interesado en modalidad: ${plan.title}.`,
                          })
                        }
                        className={`w-full py-2.5 px-4 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          plan.recommended
                            ? 'bg-orange-600 hover:bg-orange-700 text-white'
                            : 'bg-white hover:bg-slate-900 text-slate-900 hover:text-white border border-slate-300'
                        }`}
                      >
                        Solicitar {plan.title}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Adjacent Proof: Client-Facing Monterrey Case Studies */}
            <div className="pt-12 border-t border-slate-200">
              <div className="mb-8">
                <p className="text-xs font-semibold text-orange-600 mb-1.5">
                  Resultados Comprobados en Hospitalidad Regia
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  Casos Reales de Continuidad en San Pedro, Valle Oriente y Carretera Nacional
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {PROOF_CASE_STUDIES.map((cs) => (
                  <div
                    key={cs.id}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs text-slate-500 mb-3">
                        <span className="font-semibold text-slate-800">{cs.company}</span>
                        <span className="mx-1.5">·</span>
                        <span>{cs.city}</span>
                      </div>

                      <p className="font-mono text-lg font-bold text-slate-900 tabular-nums leading-snug">
                        {cs.metricHeadline}
                      </p>
                      <p className="text-xs font-semibold text-orange-700 mt-1.5 mb-4">
                        {cs.metricSub}
                      </p>

                      <div className="space-y-2.5 text-xs leading-relaxed border-t border-slate-200 pt-3.5">
                        <p className="text-slate-600">
                          <strong className="text-slate-800">Reto operativo:</strong>{' '}
                          {cs.beforeScenario}
                        </p>
                        <p className="text-slate-700">
                          <strong className="text-emerald-700">Resultado Repara 911:</strong>{' '}
                          {cs.afterOutcome}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-200 text-xs text-slate-500">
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

        {/* SECTION 4: INTERACTIVE MONTERREY COVERAGE + FAQ ACCORDION */}
        <section id="cobertura" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1280px] mx-auto px-6 space-y-16">
            {/* Monterrey Coverage Interactive Selector */}
            <div>
              <div className="max-w-2xl mb-8">
                <p className="text-xs font-semibold text-orange-600 mb-2">
                  Cobertura Exclusiva Área Metropolitana de Monterrey
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Consulta el Tiempo Estimado de Llegada en tu Zona
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Operamos con células técnicas desplegadas estratégicamente en los principales
                  corredores gastronómicos y hoteleros de Nuevo León.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {HUB_CITIES.map((zone) => {
                    const isSelected = zone.id === activeZone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setSelectedZoneId(zone.id)}
                        className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold">{zone.name}</span>
                          <span
                            className={`font-mono text-xs font-semibold tabular-nums ${
                              isSelected ? 'text-orange-400' : 'text-emerald-700'
                            }`}
                          >
                            ~{zone.avgArrivalMinutes} min
                          </span>
                        </div>
                        <p
                          className={`text-xs mt-1 ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {zone.state}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Zone Card */}
                <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                    <div>
                      <p className="text-xs font-mono text-orange-600">{activeZone.unitCode}</p>
                      <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
                        {activeZone.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">{activeZone.state}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums block">
                        {activeZone.avgArrivalMinutes} min
                      </span>
                      <span className="text-xs text-emerald-700 font-semibold">
                        Arribo estimado
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900 block">Corredores cubiertos:</strong>
                        <span>{activeZone.keyIndustrialCorridors}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900 block">Disponibilidad:</strong>
                        <span>
                          Servicio programado lunes a domingo y guardia de emergencias 24/7 en fines
                          de semana.
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      prefillAndGoToContact({
                        mode: 'diagnosticos',
                        zone: activeZone.name,
                      })
                    }
                    className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Solicitar Unidad en {activeZone.name.split('·')[0].trim()}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive FAQ Accordion */}
            <div className="pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs font-semibold text-orange-600">Preguntas Frecuentes</p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  Todo Claro Antes de Agendar tu Primera Visita
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Transparencia total en nuestros 5 diagnósticos gratuitos, garantías escritas,
                  horarios nocturnos y facturación para hoteles y grupos restauranteros.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl overflow-hidden">
                {PUBLIC_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-slate-900">{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-orange-600' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-xs text-slate-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: INTERACTIVE CONTACT & 5 FREE DIAGNOSTICS ACTIVATION TERMINAL */}
        <section id="contacto" className="py-16 lg:py-20 bg-slate-900 text-white">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Offer & Direct Channels */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-mono text-orange-400">
                    BENEFICIO EXCLUSIVO DE BIENVENIDA EN MONTERREY
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Activa Hoy 5 Diagnósticos de Falla Totalmente Gratuitos
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Comprueba nuestra velocidad de respuesta y criterio técnico sin costo inicial en
                    cualquiera de tus equipos: hornos, capuchineras, lavavajillas, freidoras,
                    salamandras o cámaras de refrigeración.
                  </p>
                </div>

                <div className="space-y-3 text-xs text-slate-300 border-t border-slate-800 pt-5">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      Hasta <strong className="text-white">5 diagnósticos de falla sin costo</strong>{' '}
                      para restaurantes, asadores, cafeterías y hoteles en Monterrey.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      Colocación gratuita de placas de{' '}
                      <strong className="text-white">Pasaporte Digital QR</strong> en tus equipos
                      críticos.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Garantía Escrita de 365 Días</strong> en
                      refacciones OEM y mano de obra desde tu primera reparación autorizada.
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-2.5 text-xs">
                  <p className="font-semibold text-white">Atención Directa Monterrey:</p>
                  <div className="flex flex-wrap items-center gap-2 text-slate-300 font-mono">
                    <Phone className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <a
                      href="tel:+528120064193"
                      className="text-white hover:text-orange-400 underline underline-offset-4 transition-colors"
                    >
                      +52 81 2006 4193
                    </a>
                    <span className="text-slate-600">·</span>
                    <a
                      href="https://wa.me/528120064193"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                    >
                      WhatsApp Directo 24/7
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300 font-mono">
                    <FileCheck2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>servicio@repara911mty.mx · CFDI 4.0 Inmediata</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Multi-Mode Form */}
              <div className="lg:col-span-7 bg-white text-slate-900 rounded-xl p-6 sm:p-8 border border-slate-200">
                {/* Mode Tabs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1 bg-slate-100 rounded-lg mb-6">
                  {(['diagnosticos', 'urgencia', 'poliza'] as ContactMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setContactMode(mode);
                        setSubmittedFolio(null);
                      }}
                      className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        contactMode === mode
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {CONTACT_MODE_LABELS[mode].title}
                    </button>
                  ))}
                </div>

                {!submittedFolio ? (
                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    <div className="pb-3 border-b border-slate-200">
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {CONTACT_MODE_LABELS[contactMode].title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {CONTACT_MODE_LABELS[contactMode].subtitle}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nombre y Puesto *
                        </label>
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Ej. Chef Alejandro Garza"
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Restaurante, Asador u Hotel *
                        </label>
                        <input
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="Ej. Asador Calzada"
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          WhatsApp Directo (10 dígitos) *
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="81 1234 5678"
                          className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Zona en Monterrey
                        </label>
                        <select
                          value={zoneName}
                          onChange={(e) => setZoneName(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        >
                          {HUB_CITIES.map((city) => (
                            <option key={city.id} value={city.name}>
                              {city.name} (~{city.avgArrivalMinutes} min)
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Equipo Principal a Atender
                      </label>
                      <select
                        value={equipmentChoice}
                        onChange={(e) => setEquipmentChoice(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                      >
                        {PUBLIC_SERVICES_FULL.map((s) => (
                          <option key={s.id} value={s.shortTitle}>
                            {s.number}. {s.title}
                          </option>
                        ))}
                        <option value="Múltiples equipos de cocina y barra">
                          Múltiples equipos de cocina, barra y refrigeración
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Marca, Código de Error o Detalle (Opcional)
                      </label>
                      <textarea
                        rows={3}
                        value={faultNotes}
                        onChange={(e) => setFaultNotes(e.target.value)}
                        placeholder="Ej. Horno Rational marca Service 25 / Cámara fría no baja de 6 °C / Activar 5 diagnósticos gratuitos..."
                        className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                      />
                    </div>

                    {formError && (
                      <p className="text-xs font-semibold text-red-600">{formError}</p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 px-5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors cursor-pointer"
                    >
                      {CONTACT_MODE_LABELS[contactMode].cta}
                    </button>
                  </form>
                ) : (
                  <div className="py-4 space-y-5">
                    <div className="flex items-start gap-3 pb-4 border-b border-slate-200">
                      <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-mono font-bold text-emerald-700">
                          FOLIO GENERADO: {submittedFolio}
                        </p>
                        <h3 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                          Solicitud Registrada para {businessName}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          Nuestro especialista asignado a{' '}
                          <strong className="text-slate-900">{zoneName}</strong> (arribo estimado{' '}
                          <span className="font-mono font-semibold">~{selectedZoneEta} min</span>)
                          te contactará por WhatsApp al <span className="font-mono">{phone}</span>.
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs text-slate-700 font-mono whitespace-pre-line leading-relaxed">
                      {buildWhatsAppSummary()}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`https://wa.me/528120064193?text=${encodeURIComponent(buildWhatsAppSummary())}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors inline-flex items-center gap-2"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Enviar por WhatsApp (+52 81 2006 4193)
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyWhatsApp}
                        className="px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        {copiedWhatsApp
                          ? 'Resumen Copiado'
                          : 'Copiar Resumen'}
                      </button>

                      <button
                        type="button"
                        onClick={handleDownloadPdf}
                        className="px-4 py-2.5 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-orange-600" />
                        Descargar Carta PDF
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmittedFolio(null)}
                        className="px-3 py-2.5 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        Nueva solicitud
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Corporate Footer */}
      <footer className="bg-slate-950 text-slate-400 pt-12 pb-24 md:pb-12 border-t border-slate-800 text-xs">
        <div className="max-w-[1280px] mx-auto px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-2.5">
              <span className="font-display text-base font-bold text-white block">
                Repara 911 Monterrey
              </span>
              <p className="text-slate-400 leading-relaxed max-w-md">
                Ingeniería especializada en reparación y mantenimiento de hornos Rational y Unox,
                capuchineras Bezzera, máquinas lavalozas y lavavajillas Winterhalter, Hobart y
                Ecomax, freidoras, salamandras y cámaras de refrigeración en Monterrey y San Pedro
                Garza García.
              </p>
            </div>

            <div className="md:col-span-4 space-y-2">
              <p className="font-semibold text-white">Zonas de Servicio en Nuevo León</p>
              <p className="text-slate-400 leading-relaxed">
                San Pedro Garza García · Calzada del Valle · Centrito · Valle Oriente · Carretera
                Nacional · San Jerónimo · Cumbres · Monterrey Centro.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2">
              <p className="font-semibold text-white">Navegación</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                <a href="#servicios" className="hover:text-white transition-colors">
                  Servicios
                </a>
                <a href="#marcas" className="hover:text-white transition-colors">
                  Marcas
                </a>
                <a href="#garantia" className="hover:text-white transition-colors">
                  Garantía 365
                </a>
                <a href="#cobertura" className="hover:text-white transition-colors">
                  Cobertura
                </a>
                <a href="#contacto" className="hover:text-white transition-colors">
                  Contacto
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-slate-500">
              © {new Date().getFullYear()} Repara 911 Monterrey · Servicio Técnico de Cocinas
              Industriales y Refrigeración Comercial.
            </p>
            <button
              type="button"
              onClick={onOpenInternalHub}
              className="text-slate-500 hover:text-slate-300 underline underline-offset-4 transition-colors cursor-pointer"
            >
              Portal Interno · Estrategia y Marketing
            </button>
          </div>
        </div>
      </footer>

      {/* Fixed Mobile 1-Tap Conversion Bar (Call + WhatsApp) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-slate-950/95 backdrop-blur-xs border-t border-slate-800 px-3 py-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="tel:+528120064193"
            className="py-3 px-3 text-xs font-semibold text-white bg-orange-600 active:bg-orange-700 rounded-lg inline-flex items-center justify-center gap-1.5"
          >
            <Phone className="w-4 h-4 shrink-0" />
            Llamar 81 2006 4193
          </a>
          <a
            href={DIRECT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-3 text-xs font-semibold text-white bg-emerald-600 active:bg-emerald-700 rounded-lg inline-flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            WhatsApp Directo
          </a>
        </div>
      </div>
    </div>
  );
};
