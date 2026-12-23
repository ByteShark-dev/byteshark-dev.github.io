// Tarifario comercial: los importes son finales en MXN, impuestos incluidos.
// La aprobación del tarifario y su PDF es previa a cualquier publicación.
export const catalog = {
  plans: [
    {id:'essential', price:3290, days:'3–5', es:'Web Esencial', en:'Essential website', features:[
      ['Una página · hasta 4 secciones','One page · up to 4 sections'],
      ['Diseño adaptable, WhatsApp y redes','Responsive design, WhatsApp and social links'],
      ['Redacción incluida, HTTPS y conexión de dominio compatible','Copy, HTTPS and compatible domain setup'],
      ['SEO técnico básico: metadatos, sitemap y robots','Basic technical SEO: metadata, sitemap and robots'],
      ['Una ronda de cambios','One revision round']]},
    {id:'business',price:5490,days:'5–10',es:'Web Negocio',en:'Business website',features:[
      ['Una página · hasta 6 secciones; todo lo esencial','One page · up to 6 sections; essential features'],
      ['Formulario básico y galería','Basic form and gallery'],
      ['Google Search Console y apoyo de indexación','Google Search Console and indexing support'],
      ['Perfil de Google básico (si es elegible)','Basic Google Business Profile (if eligible)'],
      ['Dos rondas de cambios','Two revision rounds']]},
    {id:'professional',price:8990,days:'10–20',es:'Web Profesional',en:'Professional website',features:[
      ['Hasta 5 páginas; todo lo de Negocio','Up to 5 pages; business features'],
      ['SEO local en la página y auditoría de presencia básica','Local on-page SEO and basic presence audit'],
      ['Analítica opcional con autorización','Optional analytics with authorization'],
      ['Tres rondas de cambios','Three revision rounds']]},
  ],
  groups: [
    {id:'web',es:'Funciones web',en:'Website features',items:[
      ['remove-credit','Retiro de crédito ByteShark','Remove ByteShark credit',500,'1–2','Pago único por sitio; elimina la leyenda, logo y enlace del pie de página.','One-time per website; removes the footer credit, logo and link.'],
      ['section','Sección adicional','Additional section',500,'1–2','Diseño y contenido de una sección.','Design and content for one section.'],
      ['page','Página adicional','Additional page',990,'1–3','Una página informativa.','One informational page.'],
      ['gallery','Galería','Gallery',450,'1–2','Integración de imágenes entregadas.','Integration of supplied images.'],
      ['form','Formulario básico','Basic form',490,'1–2','Campos de contacto y entrega acordada.','Contact fields and agreed delivery.'],
      ['form-pro','Formulario avanzado','Advanced form',990,'2–4','Validaciones y flujo personalizado.','Validation and custom flow.'],
      ['calendar','Agenda externa','External booking',790,'1–3','Integración con una plataforma existente.','Integration with an existing platform.'],
      ['calculator','Calculadora interactiva','Interactive calculator',1490,'2–5','Estimación basada en reglas acordadas.','Estimate based on agreed rules.'],
      ['language','Segundo idioma','Second language',1500,'2–5','Sitio informativo; alcance acordado.','Informational site; agreed scope.'],
      ['animation','Animación personalizada','Custom animation',990,'2–4','Animación de una sección.','Animation for one section.'],
      ['blog','Blog','Blog',3490,'4–8','Estructura y publicación de artículos.','Article structure and publishing.'],
      ['admin','Panel administrativo','Admin panel',4900,'5–10','Gestión de contenido simple.','Simple content management.'],
      ['auth','Usuarios y acceso','Accounts and login',4900,'5–10','Autenticación y permisos básicos.','Authentication and basic permissions.'],
      ['api','Integración API','API integration',2490,'3–7','Una integración de complejidad básica.','One basic-complexity integration.'],
      ['payments','Integración de pagos','Payment integration',3490,'4–8','Una pasarela; comisiones externas aparte.','One gateway; external fees excluded.'],
    ]},
    {id:'local',es:'Presencia local y Google',en:'Local presence and Google',items:[
      ['maps','Google Maps básico','Basic Google profile',990,'1–2','Alta o reclamación, datos, horarios, categoría y apoyo de verificación.','Setup or claim, details, hours, category and verification support.'],
      ['maps-pro','Google Maps profesional','Professional Google profile',1490,'2–4','Básico + servicios, descripción optimizada y hasta 10 fotos aportadas.','Basic + services, optimized description and up to 10 supplied photos.'],
      ['maps-month','Gestión de Google mensual','Monthly Google management',790,'Mensual','Actualizaciones y seguimiento básico por mes.','Basic updates and monitoring per month.','month'],
      ['wa','WhatsApp Business','WhatsApp Business',750,'1–2','Perfil, horario, saludo y respuestas rápidas.','Profile, hours, greeting and quick replies.'],
      ['qr-card','Tarjeta digital con QR','Digital QR card',750,'1–2','Página/tarjeta de contacto y QR.','Contact card and QR.'],
      ['social','Optimización de red social','Social profile optimization',490,'1–2','Un perfil; información y enlaces.','One profile; details and links.'],
      ['wa-catalog','Catálogo WhatsApp','WhatsApp catalog',790,'2–3','Hasta 15 productos, material aportado.','Up to 15 products, supplied material.'],
      ['local-pack','Impulso Local','Local boost',1990,'3–5','Google Maps profesional + WhatsApp Business.','Professional Google profile + WhatsApp Business.'],
    ]},
    {id:'seo',es:'SEO e indexación',en:'SEO and indexing',items:[
      ['index','Apoyo de indexación','Indexing support',490,'1–2','Search Console, verificación y solicitud de indexación.','Search Console, verification and indexing request.'],
      ['seo-audit','Auditoría SEO básica','Basic SEO audit',1490,'2–4','Hasta 5 páginas; informe de hallazgos.','Up to 5 pages; findings report.'],
      ['seo-fix','Optimización SEO on-page','On-page SEO optimization',2490,'3–6','Metadatos, estructura y mejoras acordadas.','Metadata, structure and agreed improvements.'],
      ['seo-local','SEO local completo','Full local SEO',3990,'5–10','Sitio, perfil de negocio y plan local.','Website, business profile and local plan.'],
      ['seo-advanced','Auditoría SEO avanzada','Advanced SEO audit',4990,'5–10','Revisión técnica y estrategia a cotizar por alcance.','Technical review and strategy scoped by quote.'],
      ['speed','Optimización de velocidad','Speed optimization',1490,'2–5','Diagnóstico y mejoras en un sitio pequeño.','Diagnostics and improvements on a small site.'],
      ['seo-month','SEO mensual básico','Basic monthly SEO',1990,'Mensual','Seguimiento y mejoras acotadas.','Monitoring and limited improvements.','month'],
      ['seo-month-pro','SEO mensual profesional','Professional monthly SEO',3490,'Mensual','Seguimiento ampliado; entregables acordados.','Extended monitoring; agreed deliverables.','month'],
    ]},
    {id:'audit',es:'Auditoría de huella digital',en:'Digital footprint audit',items:[
      ['express','Diagnóstico Express','Express assessment',0,'10–15 min','Vista inicial y hasta tres hallazgos; sin informe.','Initial look and up to three findings; no report.'],
      ['digital-basic','Auditoría digital básica','Basic digital audit',1490,'2–4','Hasta 3 redes, 1 web, Google y contacto; informe PDF.','Up to 3 networks, 1 site, Google and contact; PDF report.'],
      ['digital-pro','Auditoría digital profesional','Professional digital audit',2990,'5–7','Incluye 3 competidores, experiencia, recorrido del cliente y plan de 90 días.','Includes 3 competitors, UX, customer journey and 90-day plan.'],
    ]},
    {id:'security',es:'Ciberseguridad',en:'Cybersecurity',items:[
      ['cyber-essential','Revisión esencial','Essential review',1490,'2–3','Configuraciones, HTTPS, actualizaciones y recomendaciones.','Settings, HTTPS, updates and recommendations.'],
      ['cyber-exposure','Exposición digital','Digital exposure review',2490,'3–5','Inventario y señales de exposición pública autorizada.','Inventory and authorized public exposure indicators.'],
      ['cyber-web','Auditoría de seguridad web','Website security audit',3900,'3–7','Sitio pequeño, alcance autorizado, informe y mitigaciones.','Small site, authorized scope, report and mitigations.'],
      ['cyber-app','Auditoría de aplicación','Application security audit',7900,'7–15','Código, permisos y APIs según alcance acordado.','Code, permissions and APIs within agreed scope.'],
    ]},
    {id:'systems',es:'Software y sistemas',en:'Software and systems',items:[
      ['catalog','Catálogo digital','Digital catalog',7490,'5–10','Catálogo consultable sin panel personalizado.','Browsable catalog without a custom admin panel.'],
      ['catalog-admin','Catálogo administrable','Managed catalog',10990,'10–15','Catálogo con panel básico.','Catalog with basic admin panel.'],
      ['booking','Sistema de citas','Booking system',9900,'10–20','Agenda propia y gestión básica.','Custom booking and basic management.'],
      ['store','Tienda en línea','Online store',18990,'15–25','Tienda con flujo estándar y alcance acordado.','Store with standard flow and agreed scope.'],
      ['ecommerce','Comercio personalizado','Custom ecommerce',24900,'20–40','Flujos e integraciones a medida.','Custom flows and integrations.'],
      ['automation','Automatización','Automation',3500,'3–10','Un proceso acotado, con requisitos definidos.','One limited process with defined requirements.'],
      ['system','Sistema a medida','Custom system',21990,'A cotizar','Roles, datos y procesos según requisitos.','Roles, data and workflows per requirements.'],
      ['event','Plataforma de eventos','Event platform',24900,'A cotizar','Registro, gestión y boletos según alcance.','Registration, management and tickets per scope.'],
      ['mvp','Aplicación móvil MVP','Mobile MVP',45000,'A cotizar','Primera versión funcional con alcance acordado.','First functional version with agreed scope.'],
    ]},
    {id:'content',es:'Contenido, fotografía y diseño',en:'Content, photography and design',items:[
      ['article','Artículo para blog','Blog article',490,'1–3','Un artículo con tema acordado.','One article on an agreed topic.'],
      ['products','20 descripciones de producto','20 product descriptions',790,'2–4','Hasta 20 fichas con datos del cliente.','Up to 20 descriptions from supplied data.'],
      ['research','Investigación especializada','Specialized research',990,'2–5','Investigación para contenido específico.','Research for specified content.'],
      ['photos5','Paquete de 5 fotografías','5-photo package',450,'1–3','Una visita programada en Celaya, edición básica.','One scheduled Celaya visit, basic editing.'],
      ['photos10','Paquete de 10 fotografías','10-photo package',800,'1–3','Una visita programada y edición básica.','One scheduled visit and basic editing.'],
      ['photos20','Paquete de 20 fotografías','20-photo package',1450,'2–4','Una visita programada y edición básica.','One scheduled visit and basic editing.'],
      ['logo-adapt','Adaptación de logotipo','Logo adaptation',350,'1–2','Ajuste de un logo existente.','Adjustment of an existing logo.'],
      ['vector','Vectorización de logotipo','Logo vectorization',450,'1–2','Un logo existente, complejidad básica.','One existing logo, basic complexity.'],
      ['logo','Logotipo nuevo','New logo',1490,'3–6','Propuestas y revisiones acordadas.','Agreed concepts and revisions.'],
      ['identity','Identidad visual básica','Basic visual identity',2490,'4–8','Logotipo, colores y guía breve.','Logo, colors and short guide.'],
      ['card','Tarjeta de presentación','Business card',490,'1–2','Diseño digital listo para impresión.','Digital design ready to print.'],
      ['menu','Menú digital','Digital menu',690,'2–4','Diseño de menú; impresión no incluida.','Menu design; printing excluded.'],
      ['flyer','Flyer digital','Digital flyer',450,'1–2','Una pieza digital.','One digital asset.'],
      ['post','Diseño de publicación','Social post design',290,'1–2','Una pieza para red social.','One social media asset.'],
      ['posts','5 publicaciones diseñadas','5 social post designs',1190,'2–4','Cinco piezas para redes.','Five social assets.'],
      ['qr','Código QR personalizado','Custom QR code',150,'1','QR estático para un enlace.','Static QR for one link.'],
      ['banner','Banner digital','Digital banner',390,'1–2','Una pieza con tamaño acordado.','One asset in an agreed size.'],
    ]},
    {id:'annual',es:'Operación y mantenimiento',en:'Operations and maintenance',items:[
      ['hosting','Administración web estática anual','Annual static site administration',1090,'Anual','Configuración y operación básica; dominio y servicios externos aparte.','Setup and basic operations; domain and external services excluded.','year'],
      ['domain','Gestión de dominio estándar','Standard domain management',590,'Anual','Desde; registro estándar sujeto a extensión y renovación.','Starting at; standard registration depends on extension and renewal.','year'],
      ['maintenance','Mantenimiento básico','Basic maintenance',299,'Mensual','Hasta 30 min de cambios pequeños al mes.','Up to 30 minutes of small changes per month.','month'],
      ['maintenance-year','Mantenimiento básico anual','Annual basic maintenance',3290,'Anual','Hasta 30 min de cambios pequeños al mes.','Up to 30 minutes of small changes per month.','year'],
      ['maintenance-pro','Mantenimiento profesional','Professional maintenance',599,'Mensual','Hasta 90 min de cambios pequeños al mes.','Up to 90 minutes of small changes per month.','month'],
      ['maintenance-pro-year','Mantenimiento profesional anual','Annual professional maintenance',6490,'Anual','Hasta 90 min de cambios pequeños al mes.','Up to 90 minutes of small changes per month.','year'],
      ['maintenance-digital','Acompañamiento digital','Digital support',1190,'Mensual','Acompañamiento y acciones acordadas por mes.','Support and agreed actions per month.','month'],
      ['maintenance-digital-year','Acompañamiento digital anual','Annual digital support',12990,'Anual','Acompañamiento y acciones acordadas por mes.','Support and agreed actions per month.','year'],
      ['maintenance-system','Mantenimiento de sistemas','System maintenance',1490,'Mensual','Desde; alcance, infraestructura y SLA por escrito.','Starting at; written scope, infrastructure and SLA.','month'],
    ]},
  ],
  // Muestra puntual de precios anunciados de alta/optimización de un perfil en México.
  // No es un precio anterior de ByteShark ni un promedio de todo el mercado.
  benchmark: {id:'maps-pro',values:[870,2320,4524,4524,3399], date:'23/12/2026'},
};
export const includedByPlan = {
  none:[], essential:[], business:['gallery','form','index','maps'], professional:['gallery','form','index','maps','digital-basic'],
};
export const allItems = catalog.groups.flatMap(group => group.items);
export const formatPrice = value => new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0}).format(value);
export const chosenItems = (plan, ids) => {
  // No cobrar elementos incluidos. Los paquetes que se solapan se excluyen en la selección.
  const included = includedByPlan[plan] || [];
  const picked = new Set(ids);
  const overlaps = [['maps-pro','maps'],['local-pack','maps-pro'],['local-pack','maps'],['local-pack','wa'],['form-pro','form'],['digital-pro','digital-basic']];
  for (const [a,b] of overlaps) if (picked.has(a)) picked.delete(b);
  const recurring = [['maintenance','maintenance-year'],['maintenance-pro','maintenance-pro-year'],['maintenance-digital','maintenance-digital-year']];
  for (const [monthly,yearly] of recurring) if (picked.has(yearly)) picked.delete(monthly);
  const maintenance = ['maintenance-digital-year','maintenance-digital','maintenance-pro-year','maintenance-pro','maintenance-year','maintenance'];
  const selectedMaintenance = maintenance.find(id=>picked.has(id));
  if (selectedMaintenance) for(const id of maintenance) if(id!==selectedMaintenance) picked.delete(id);
  if (picked.has('maps-pro') || picked.has('local-pack')) picked.delete('maps');
  return allItems.filter(item => picked.has(item[0]) && !included.includes(item[0]));
};
export function itemPrice(plan,item) {
  const includes = includedByPlan[plan] || [];
  const upgradeFrom = {'maps-pro':'maps','local-pack':'maps','form-pro':'form','digital-pro':'digital-basic'};
  const base = upgradeFrom[item[0]];
  return item[3] - (base && includes.includes(base) ? allItems.find(i=>i[0]===base)[3] : 0);
}
export function quoteTotals(plan, ids) {
  const items = chosenItems(plan, ids);
  const selectedPlan = catalog.plans.find(p => p.id === plan);
  return items.reduce((totals,item) => {
    const bucket = item[7] === 'month' ? 'month' : item[7] === 'year' ? 'year' : 'once';
    totals[bucket] += itemPrice(plan,item);
    return totals;
  }, {once:selectedPlan?.price || 0, month:0, year:0});
}
