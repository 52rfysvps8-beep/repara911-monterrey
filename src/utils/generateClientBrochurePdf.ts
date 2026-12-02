import { jsPDF } from 'jspdf';

export interface BrochureServiceItem {
  number: string;
  title: string;
  brands: string;
  summary: string;
  deliverables: string[];
  benefit: string;
}

export interface BrochureModalityItem {
  title: string;
  subtitle: string;
  details: string;
}

export interface BrochurePdfPayload {
  clientBusiness: string;
  clientContact: string;
  senderPhone: string;
  senderEmail: string;
  services: BrochureServiceItem[];
  modalities: BrochureModalityItem[];
}

export function generateClientBrochurePdf(payload: BrochurePdfPayload): void {
  const {
    clientBusiness,
    clientContact,
    senderPhone,
    senderEmail,
    services,
    modalities,
  } = payload;

  // Mexican business standard: Letter (215.9 x 279.4 mm)
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;

  // Color tokens (RGB)
  const SLATE_900: [number, number, number] = [15, 23, 42];
  const SLATE_700: [number, number, number] = [51, 65, 85];
  const SLATE_500: [number, number, number] = [100, 116, 139];
  const SLATE_200: [number, number, number] = [226, 232, 240];
  const SLATE_50: [number, number, number] = [248, 250, 252];
  const ORANGE_600: [number, number, number] = [234, 88, 12];
  const EMERALD_700: [number, number, number] = [4, 120, 87];
  const WHITE: [number, number, number] = [255, 255, 255];

  const dateLabel = new Date().toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const drawFooter = (pageNum: number, totalPages: number) => {
    doc.setDrawColor(...SLATE_200);
    doc.setLineWidth(0.3);
    doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...SLATE_500);
    doc.text(
      `Repara 911 Monterrey · San Pedro Garza García, Valle Oriente, Carretera Nacional y Área Metropolitana · ${dateLabel}`,
      margin,
      pageHeight - 9
    );
    doc.text(
      `Página ${pageNum} de ${totalPages}`,
      pageWidth - margin,
      pageHeight - 9,
      { align: 'right' }
    );
  };

  // =========================================================================
  // PAGE 1: MASTHEAD, VALUE COMMITMENTS, INTRO & SERVICES 01–04
  // =========================================================================

  // Top Dark Slate Masthead
  doc.setFillColor(...SLATE_900);
  doc.rect(0, 0, pageWidth, 44, 'F');

  // Subtle Orange Top Bar Accent
  doc.setFillColor(...ORANGE_600);
  doc.rect(0, 0, pageWidth, 2.5, 'F');

  // Left Brand Identity
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(251, 146, 60); // orange-400
  doc.text('CARTA DE PRESENTACIÓN Y PORTAFOLIO DE SERVICIOS', margin, 12);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...WHITE);
  doc.text('Repara 911 Monterrey', margin, 21.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225); // slate-300
  doc.text(
    'Ingeniería Técnica Especializada en Cocinas Gourmet, Asadores y Hotelería',
    margin,
    28
  );

  // Personalized Client Line inside Masthead
  const addressedLine = clientBusiness.trim()
    ? `Preparado especialmente para: ${clientBusiness.trim()}${
        clientContact.trim() ? `  |  Attn. ${clientContact.trim()}` : ''
      }`
    : 'Atención Especializada en San Pedro Garza García, Valle Oriente y Monterrey, N.L.';
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...WHITE);
  doc.text(addressedLine, margin, 36.5);

  // Right Contact Block inside Masthead
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(251, 146, 60);
  doc.text('CONTACTO DIRECTO', pageWidth - margin, 12, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...WHITE);
  doc.text(senderPhone || '+52 81 2006 4193', pageWidth - margin, 18.5, { align: 'right' });
  doc.text(senderEmail || 'contacto@repara911mty.com', pageWidth - margin, 24, { align: 'right' });
  doc.setTextColor(148, 163, 184);
  doc.setFontSize(7.5);
  doc.text('San Pedro · Valle Oriente · Carretera Nacional', pageWidth - margin, 30, {
    align: 'right',
  });

  let y = 51;

  // 3 Executive Commitments Strip
  const colGap = 4;
  const pillarW = (contentWidth - colGap * 2) / 3;
  const pillars = [
    {
      kicker: 'ATENCIÓN INMEDIATA',
      title: 'Arribo < 90 Minutos',
      desc: 'Cobertura directa en Monterrey y San Pedro sin call center, con refacciones OEM a bordo.',
    },
    {
      kicker: 'CERTEZA TOTAL',
      title: 'Garantía de 365 Días',
      desc: '12 meses reales en piezas originales y mano de obra, respaldados por control anti-sarro.',
    },
    {
      kicker: 'TRAZABILIDAD DIGITAL',
      title: 'Pasaporte QR por Equipo',
      desc: 'Reporte en 15 seg desde cocina o barra con bitácora auditable para Distintivo H.',
    },
  ];

  pillars.forEach((p, idx) => {
    const x = margin + idx * (pillarW + colGap);
    doc.setFillColor(...SLATE_50);
    doc.setDrawColor(...SLATE_200);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y, pillarW, 24, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...ORANGE_600);
    doc.text(p.kicker, x + 3.5, y + 6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...SLATE_900);
    doc.text(p.title, x + 3.5, y + 11.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...SLATE_700);
    const wrapped = doc.splitTextToSize(p.desc, pillarW - 7);
    doc.text(wrapped, x + 3.5, y + 16);
  });

  y += 31;

  // Executive Presentation Paragraph
  const greetingText = clientContact.trim()
    ? `Estimado/a ${clientContact.trim()}${
        clientBusiness.trim() ? ` (${clientBusiness.trim()})` : ''
      }:`
    : clientBusiness.trim()
      ? `Estimado equipo directivo de ${clientBusiness.trim()}:`
      : 'Estimado/a Director de Operaciones / Chef Ejecutivo:';

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...SLATE_900);
  doc.text(greetingText, margin, y);
  y += 5;

  const introParagraph =
    'En Repara 911 Monterrey nos especializamos en resguardar la continuidad operativa de asadores, restaurantes gourmet, barras de especialidad y hoteles de alto estándar en Nuevo León. Operamos bajo un modelo boutique de trato directo con ingenieros especialistas, enfocado en cinco líneas críticas de cocción, café, lavado y cadena de frío.';
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...SLATE_700);
  const introLines = doc.splitTextToSize(introParagraph, contentWidth);
  doc.text(introLines, margin, y);
  y += introLines.length * 4 + 5;

  // Section Header: Portafolio de Especialidades Técnicas
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...SLATE_900);
  doc.text('Portafolio de Especialidades Técnicas (5 Líneas Críticas)', margin, y);

  doc.setDrawColor(...SLATE_900);
  doc.setLineWidth(0.5);
  doc.line(margin, y + 2, pageWidth - margin, y + 2);
  y += 8;

  // Helper to render one service block and return new Y
  const renderServiceBlock = (srv: BrochureServiceItem, startY: number): number => {
    let curY = startY;

    // Number + Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...ORANGE_600);
    doc.text(`${srv.number}.`, margin, curY);

    doc.setTextColor(...SLATE_900);
    doc.text(srv.title, margin + 7, curY);
    curY += 4.3;

    // Brands line
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...SLATE_700);
    const brandLines = doc.splitTextToSize(srv.brands, contentWidth - 7);
    doc.text(brandLines, margin + 7, curY);
    curY += brandLines.length * 3.5 + 0.8;

    // Deliverables bullets
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...SLATE_700);
    srv.deliverables.forEach((item) => {
      const bulletLines = doc.splitTextToSize(`•  ${item}`, contentWidth - 9);
      doc.text(bulletLines, margin + 7, curY);
      curY += bulletLines.length * 3.6 + 0.6;
    });

    // Benefit highlight
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...EMERALD_700);
    const benefitLines = doc.splitTextToSize(
      `Impacto operativo: ${srv.benefit}`,
      contentWidth - 7
    );
    doc.text(benefitLines, margin + 7, curY + 0.4);
    curY += benefitLines.length * 3.5 + 3.5;

    // Subtle divider
    doc.setDrawColor(...SLATE_200);
    doc.setLineWidth(0.25);
    doc.line(margin, curY, pageWidth - margin, curY);

    return curY + 4.8;
  };

  // Render Services 01 to 03 on Page 1
  const page1Services = services.slice(0, 3);
  page1Services.forEach((srv) => {
    y = renderServiceBlock(srv, y);
  });

  drawFooter(1, 2);

  // =========================================================================
  // PAGE 2: SERVICES 04–05, SERVICE MODALITIES & COURTESY OFFER
  // =========================================================================
  doc.addPage();

  // Slim Page 2 Header Bar
  doc.setFillColor(...SLATE_900);
  doc.rect(0, 0, pageWidth, 16, 'F');
  doc.setFillColor(...ORANGE_600);
  doc.rect(0, 0, pageWidth, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...WHITE);
  doc.text('Repara 911 Monterrey — Portafolio de Servicios Especializados', margin, 10.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text(senderPhone || '+52 81 2006 4193', pageWidth - margin, 10.5, { align: 'right' });

  let y2 = 26;

  // Continuation header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...SLATE_900);
  doc.text('Línea Caliente de Precisión y Resguardo de Cadena de Frío', margin, y2);
  doc.setDrawColor(...SLATE_900);
  doc.setLineWidth(0.5);
  doc.line(margin, y2 + 2, pageWidth - margin, y2 + 2);
  y2 += 8;

  // Render Services 04 and 05 on Page 2
  const page2Services = services.slice(3);
  page2Services.forEach((srv) => {
    y2 = renderServiceBlock(srv, y2);
  });

  y2 += 4;

  // Section: Esquemas de Atención y Contratación
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...SLATE_900);
  doc.text('Esquemas de Atención y Contratación', margin, y2);
  doc.setDrawColor(...SLATE_900);
  doc.setLineWidth(0.5);
  doc.line(margin, y2 + 2, pageWidth - margin, y2 + 2);
  y2 += 8;

  const modW = (contentWidth - colGap * 2) / 3;
  const modBoxHeight = 46;

  modalities.forEach((mod, idx) => {
    const x = margin + idx * (modW + colGap);
    doc.setFillColor(...SLATE_50);
    doc.setDrawColor(...SLATE_200);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y2, modW, modBoxHeight, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...ORANGE_600);
    doc.text(`ESQUEMA 0${idx + 1}`, x + 3.5, y2 + 6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...SLATE_900);
    const titleLines = doc.splitTextToSize(mod.title, modW - 7);
    doc.text(titleLines, x + 3.5, y2 + 11.5);

    const subY = y2 + 11.5 + titleLines.length * 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...SLATE_500);
    doc.text(mod.subtitle, x + 3.5, subY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...SLATE_700);
    const detailLines = doc.splitTextToSize(mod.details, modW - 7);
    doc.text(detailLines, x + 3.5, subY + 4.5);
  });

  y2 += modBoxHeight + 10;

  // Why Repara 911 Monterrey Executive Summary Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...SLATE_900);
  doc.text('Compromiso Operativo en San Pedro Garza García y Monterrey', margin, y2);
  y2 += 6;

  const commitments = [
    '•  Trato directo con Ingeniero Especialista (cero conmutadores, cero trámites burocráticos lentos).',
    '•  Diagnóstico técnico 100% bonificable al autorizar la reparación correctiva.',
    '•  Refacciones originales OEM en unidad móvil para resolución rápida en la primera visita.',
    '•  Reportes técnicos digitales con lecturas de temperatura (Distintivo H), presión y evidencia fotográfica.',
  ];
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...SLATE_700);
  commitments.forEach((line) => {
    doc.text(line, margin + 2, y2);
    y2 += 5;
  });

  y2 += 6;

  // Courtesy Callout Box (Dark Slate Executive Box)
  const calloutHeight = 38;
  doc.setFillColor(...SLATE_900);
  doc.roundedRect(margin, y2, contentWidth, calloutHeight, 2.5, 2.5, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(251, 146, 60);
  doc.text('BENEFICIO EXCLUSIVO DE BIENVENIDA EN MONTERREY Y SAN PEDRO', margin + 6, y2 + 8);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...WHITE);
  doc.text(
    '5 Diagnósticos de Falla Totalmente Gratuitos para su Establecimiento',
    margin + 6,
    y2 + 15
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  const courtesyCopy =
    'Para que compruebe nuestra rapidez, precisión técnica y trato directo, le otorgamos 5 diagnósticos de falla totalmente gratuitos en cualquiera de sus equipos (hornos, capuchineras, lavavajillas, freidoras, salamandras o cadena de frío), además de la instalación de sus placas QR de atención prioritaria.';
  const courtesyLines = doc.splitTextToSize(courtesyCopy, contentWidth - 12);
  doc.text(courtesyLines, margin + 6, y2 + 21);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...WHITE);
  doc.text(
    `Agenda Directa:  ${senderPhone || '+52 81 2006 4193'}   |   ${
      senderEmail || 'contacto@repara911mty.com'
    }`,
    margin + 6,
    y2 + 34
  );

  drawFooter(2, 2);

  // Build clean filename
  const slug = clientBusiness
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const filename = slug
    ? `Carta-Servicios-Repara911-Monterrey-${slug}.pdf`
    : 'Carta-Servicios-Repara911-Monterrey.pdf';

  doc.save(filename);
}
