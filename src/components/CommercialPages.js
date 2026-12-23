import { renderNavbar, renderFooter, renderWhatsAppShortcut } from './SiteChrome.js';
import { catalog, allItems, includedByPlan, chosenItems, quoteTotals, formatPrice, itemPrice } from '../config/commercial.js';

const isEs = content => content.locale === 'es';
const t = (content, es, en) => isEs(content) ? es : en;
const name = (content, item) => item[isEs(content) ? 1 : 2];
const description = (content, item) => item[isEs(content) ? 5 : 6];
const groupName = (content, group) => group[content.locale];
const period = (content, item) => item[7] === 'month' ? t(content,'/mes','/month') : item[7] === 'year' ? t(content,'/año','/year') : '';
const days = (content, value) => ({'Mensual':t(content,'Mensual','Monthly'),'Anual':t(content,'Anual','Annual'),'A cotizar':t(content,'A cotizar','By scope'),'10–15 min':'10–15 min'}[value] || value + t(content,' días háb.',' business days'));
const whatsapp = (content, message) => {
  const url = new URL(content.links.whatsappQuote);
  url.searchParams.set('text', message);
  return url.toString().replaceAll('&','&amp;');
};
const wrapper = (content, page, inside) => `
  ${renderNavbar(content, page)}
  <main id="main-content" class="commercial-main section-shell">
    ${inside}
  </main>
  ${renderFooter(content, page)}
  ${renderWhatsAppShortcut(content)}
`;
export function renderCommercialTeasers(content) {
  return `<section class="section-shell commercial-teasers" aria-label="${t(content,'Precios y recomendaciones','Pricing and referrals')}">
    <a class="commercial-panel commercial-teaser" href="/precios/"><h2>${t(content,'Precios claros desde el inicio','Clear pricing from the start')}</h2><p>${t(content,'Compara paquetes, consulta servicios individuales y arma tu estimación.','Compare plans, browse services and build an estimate.')}</p><span>${t(content,'Consultar precios →','View pricing →')}</span></a>
    <a class="commercial-panel commercial-teaser" href="/referidos/"><h2>${t(content,'Recomienda ByteShark','Recommend ByteShark')}</h2><p>${t(content,'¿Te recomendaron o ya trabajaste con nosotros? Descubre los beneficios.','Were you referred, or have you worked with us? Explore the benefits.')}</p><span>${t(content,'Conocer referidos →','Explore referrals →')}</span></a>
  </section>`;
}
function renderBenchmark(content) {
  const {values,date} = catalog.benchmark;
  const average = Math.round(values.reduce((sum,p)=>sum+p,0)/values.length);
  return `<aside class="commercial-panel commercial-benchmark">
    <div><h3>${t(content,'Google Maps profesional','Professional Google profile')}</h3><p>${t(content,'Configuración y optimización de un perfil.','Setup and optimization of one profile.')}</p></div>
    <div><small>ByteShark ${t(content,'desde','from')}</small><strong class="commercial-price">${formatPrice(1490)}</strong></div>
    <div><small>${t(content,'Referencia de ofertas publicadas','Advertised price reference')}</small><strong class="commercial-reference">${formatPrice(average)}</strong></div>
    <p class="commercial-note">${t(content,'Promedio aritmético de 5 ofertas mexicanas de pago único con IVA comprobable, consultadas','Arithmetic mean of 5 Mexican one-time offers with verifiable VAT, checked')} ${date}. ${t(content,'Rango','Range')}: ${formatPrice(Math.min(...values))}–${formatPrice(Math.max(...values))}. ${t(content,'Los alcances varían; no es un precio anterior de ByteShark ni representa todo el mercado.','Scopes differ; this is not a former ByteShark price and does not represent the entire market.')}</p>
  </aside>`;
}
function renderPlan(content, plan) {
  return `<article class="commercial-panel commercial-plan">
    <h3>${plan[content.locale]}</h3>
    <div class="commercial-price">${formatPrice(plan.price)} <small>MXN</small></div>
    <p class="commercial-note">${t(content,'Pago único ·','One-time ·')} ${days(content,plan.days)}</p>
    <ul>${plan.features.map(f=>`<li>${f[isEs(content)?0:1]}</li>`).join('')}</ul>
    <a class="cta-primary" data-select-plan="${plan.id}" href="#cotizador">${t(content,'Elegir plan','Select plan')}</a>
  </article>`;
}
function renderCatalog(content) {
  return catalog.groups.map(group=>`<details id="${group.id}" class="commercial-panel commercial-catalog scroll-mt-28" open>
    <summary><h3>${groupName(content,group)}</h3><span>${group.items.length} ${t(content,'servicios','services')}</span></summary>
    <div class="commercial-table-wrap"><table class="commercial-table">
      <thead><tr><th scope="col">${t(content,'Servicio e incluye','Service and scope')}</th><th scope="col">${t(content,'Precio desde','Price from')}</th><th scope="col">${t(content,'Entrega','Delivery')}</th><th scope="col">${t(content,'Añadir','Add')}</th></tr></thead>
      <tbody>${group.items.map(item=>`<tr><td><strong>${name(content,item)}</strong><span>${description(content,item)}</span></td><td class="commercial-amount">${item[3]===0?t(content,'Gratis','Free'):formatPrice(item[3])+period(content,item)}</td><td>${days(content,item[4])}</td><td><label class="commercial-add"><input type="checkbox" data-quote-item="${item[0]}" aria-label="${t(content,'Añadir','Add')} ${name(content,item)}"><span class="sr-only">${t(content,'Añadir a cotización','Add to estimate')}</span></label><span class="commercial-included" data-included="${item[0]}" hidden>${t(content,'Incluido','Included')}</span></td></tr>`).join('')}</tbody>
    </table></div>
  </details>`).join('');
}
export function renderPricingPage(content) {
  return wrapper(content,'pricing',`
    <header class="commercial-hero">
      <h1>${t(content,'Precios transparentes','Transparent pricing')}</h1>
      <p>${t(content,'Elige lo que realmente necesita tu negocio. Todos los precios están en pesos mexicanos e incluyen impuestos.','Choose what your business actually needs. All prices are in Mexican pesos and include taxes.')}</p>
      <div class="commercial-actions"><a class="cta-primary" href="#cotizador">${t(content,'Armar mi cotización','Build my estimate')}</a><a class="commercial-secondary" href="/ByteShark-Tarifario-2027.pdf" download>${t(content,'Descargar tarifario PDF','Download pricing PDF (Spanish)')}</a></div>
    </header>
    <section class="commercial-section" aria-labelledby="planes"><h2 id="planes">${t(content,'Páginas web','Websites')}</h2>
      <div class="commercial-plan-grid">${catalog.plans.map(p=>renderPlan(content,p)).join('')}</div>
      <p class="commercial-note">${t(content,'Diseño y textos habituales incluidos. Los plazos empiezan al contar con insumos, anticipo y alcance confirmado. Dominio, hosting de pago, correo y servicios de terceros no incluidos salvo acuerdo escrito.','Design and standard copy included. Timelines begin after materials, deposit and scope are confirmed. Domain, paid hosting, email and third-party services excluded unless agreed in writing.')}</p>
      <p class="commercial-note">${t(content,"Los sitios incluyen un crédito discreto «Desarrollado por ByteShark.app» con logo y eslogan. Retiro opcional: $500 MXN, pago único por sitio, impuestos incluidos. Se acuerda antes de contratar; se respetan acuerdos previos.","Websites include a discreet ‘Desarrollado por ByteShark.app’ footer credit with logo and slogan. Removal is available for $500 MXN, one-time per site, taxes included. Agreed before purchase; prior agreements are respected.")}</p>
      <div class="commercial-panel commercial-example"><h3>${t(content,'Proyectos que hemos desarrollado','Projects we have built')}</h3><p>${t(content,'Transformando Mi Ser, GM Asesores en Negocios y Reciclando Goles ilustran sitios informativos; OAK Road Digital ejemplifica un sistema de registros y boletos. Son referencias de alcance, no cotizaciones históricas.','Transformando Mi Ser, GM Asesores en Negocios and Reciclando Goles illustrate informational sites; OAK Road Digital is an example of registration and ticketing software. These are scope examples, not historical quotes.')}</p><a href="/casos-reales/">${t(content,'Ver proyectos reales →','View real projects →')}</a></div>
    </section>
    <section class="commercial-section"><h2>${t(content,'Costos con contexto','Costs in context')}</h2>${renderBenchmark(content)}</section>
    <section class="commercial-section" id="cotizador" aria-labelledby="quote-title">
      <h2 id="quote-title">${t(content,'Cotiza a tu medida','Build your estimate')}</h2>
      <div class="commercial-panel commercial-quote">
        <label for="quote-plan">${t(content,'Paquete base (opcional)','Base plan (optional)')}</label>
        <select id="quote-plan"><option value="none">${t(content,'Solo servicios individuales','Individual services only')}</option>${catalog.plans.map(p=>`<option value="${p.id}">${p[content.locale]} · ${formatPrice(p.price)}</option>`).join('')}</select>
        <p>${t(content,'Marca los servicios del catálogo de abajo. Los conceptos incluidos en el plan no se cobran dos veces; las ampliaciones se estiman por diferencia.','Select services in the catalog below. Included items are not charged twice; upgrades are estimated by their price difference.')}</p>
        <div class="commercial-total-grid" aria-live="polite">
          <div><small>${t(content,'Pago único estimado','Estimated one-time')}</small><strong data-total="once">$0</strong></div>
          <div><small>${t(content,'Mensual opcional','Optional monthly')}</small><strong data-total="month">$0</strong></div>
          <div><small>${t(content,'Anual opcional','Optional annual')}</small><strong data-total="year">$0</strong></div>
        </div>
        <p data-quote-summary class="commercial-note"></p>
        <a class="cta-primary" data-quote-send href="${content.links.whatsappQuote}" target="_blank" rel="noopener noreferrer">${t(content,'Solicitar cotización por WhatsApp','Request estimate via WhatsApp')}</a>
        <p class="commercial-note">${t(content,'Estimación orientativa, no contratación automática. Confirmamos requisitos, plazos, costos externos y precio definitivo antes de comenzar.','Indicative estimate, not automatic purchase. We confirm requirements, timelines, external costs and final price before starting.')}</p>
      </div>
    </section>
    <section class="commercial-section"><h2>${t(content,'Servicios individuales','Individual services')}</h2>
      <p class="commercial-note">${t(content,'Cada servicio puede contratarse por separado. Google ofrece su perfil gratuito: cobramos por el trabajo de configuración; verificación, indexación y posicionamiento dependen de Google. Las auditorías de seguridad requieren autorización escrita y no son certificaciones ni garantías de invulnerabilidad.','Every service may be purchased separately. Google offers free profiles: our fee covers setup work; verification, indexing and rankings depend on Google. Security audits require written authorization and are not certifications or guarantees of invulnerability.')}</p>
      ${renderCatalog(content)}
      <p class="commercial-note">${t(content,'Fotografía: visita programada en zona urbana de Celaya, edición básica; traslados fuera de zona e impresión se cotizan. Mantenimiento: no incluye nuevas funciones ni infraestructura de pago. El cliente puede conservar sus propias cuentas y elegir si contrata nuestra administración anual.','Photography: scheduled visit in urban Celaya, basic editing; travel outside the area and printing are quoted separately. Maintenance excludes new features and paid infrastructure. Clients can keep their own accounts and choose whether to purchase annual management.')}</p>
    </section>
    <section class="commercial-panel commercial-bottom"><h2>${t(content,'¿Llegaste por recomendación?','Were you referred?')}</h2><a href="/referidos/" class="cta-primary">${t(content,'Conoce los beneficios','Explore referral benefits')}</a></section>
  `);
}
export function initPricing(content, root) {
  const select=root.querySelector('#quote-plan');
  if (!select) return;
  const checks=[...root.querySelectorAll('[data-quote-item]')];
  const send=root.querySelector('[data-quote-send]');
  function update() {
    const plan=select.value;
    const included=includedByPlan[plan] || [];
    checks.forEach(input=>{
      const id=input.dataset.quoteItem;
      input.disabled=included.includes(id);
      if(input.disabled) input.checked=false;
      root.querySelector(`[data-included="${id}"]`).hidden=!input.disabled;
      input.hidden=input.disabled;
    });
    const ids=checks.filter(c=>c.checked && !c.disabled).map(c=>c.dataset.quoteItem);
    const items=chosenItems(plan,ids);
    // Show only effective options when overlapping selections would duplicate charges.
    const effective=new Set(items.map(i=>i[0]));
    checks.forEach(c=>{ if(c.checked && !effective.has(c.dataset.quoteItem)) c.checked=false; });
    const totals=quoteTotals(plan,ids);
    for(const key of Object.keys(totals)) root.querySelector(`[data-total="${key}"]`).textContent=formatPrice(totals[key]);
    const selected=catalog.plans.find(p=>p.id===plan);
    const labels=[...(selected?[selected[content.locale]]:[]),...items.map(item=>name(content,item)+' '+formatPrice(itemPrice(plan,item))+period(content,item))];
    root.querySelector('[data-quote-summary]').textContent=labels.length?labels.join(' · '):t(content,'Sin conceptos seleccionados.','No items selected.');
    const message=t(content,'Hola ByteShark, me interesa cotizar:','Hello ByteShark, I would like an estimate:')+'\n'+(labels.join('\n')||t(content,'Quisiera orientación.','I would like guidance.'))+'\n'+t(content,'Pago único / mensual / anual:','One-time / monthly / annual:')+' '+[totals.once,totals.month,totals.year].map(formatPrice).join(' / ')+' MXN';
    send.href=whatsapp(content,message).replaceAll('&amp;','&');
  }
  select.addEventListener('change',update);
  checks.forEach(c=>c.addEventListener('change',update));
  root.querySelectorAll('[data-select-plan]').forEach(a=>a.addEventListener('click',()=>{select.value=a.dataset.selectPlan;update();}));
  update();
}
export function renderReferralsPage(content) {
  const friend=t(content,'Hola ByteShark, llegué por recomendación de [nombre]. Me interesa cotizar un proyecto.','Hello ByteShark, I was referred by [name]. I would like an estimate.');
  const referrer=t(content,'Hola ByteShark, quedé satisfecho con mi proyecto y quiero recomendarles a alguien. ¿Cómo registro la referencia?','Hello ByteShark, I am happy with my project and would like to refer someone. How do I register the referral?');
  return wrapper(content,'referrals',`
    <header class="commercial-hero"><h1>${t(content,'Crezcamos por recomendación','Grow through referrals')}</h1><p>${t(content,'La confianza se gana con buenos proyectos. Si ByteShark te ayudó o llegaste por recomendación, tenemos un beneficio para ti.','Trust is earned through good projects. If ByteShark helped you or you were referred, we have a benefit for you.')}</p></header>
    <div class="commercial-plan-grid commercial-referral-grid">
      <article class="commercial-panel commercial-plan"><h2>${t(content,'Ya eres cliente','Existing client')}</h2><div class="commercial-price">10%</div><p>${t(content,'Crédito para un próximo servicio sobre el importe elegible del proyecto referido, una vez liquidado.','Credit for a future service based on the eligible value of a fully paid referred project.')}</p><a class="cta-primary" href="${whatsapp(content,referrer)}" target="_blank" rel="noopener noreferrer">${t(content,'Quiero recomendar','I want to refer')}</a></article>
      <article class="commercial-panel commercial-plan"><h2>${t(content,'Te recomendaron','You were referred')}</h2><div class="commercial-price">5%</div><p>${t(content,'Descuento en mano de obra elegible de tu primer proyecto. Avísanos antes de confirmar tu cotización.','Discount on eligible labor for your first project. Tell us before confirming your estimate.')}</p><a class="cta-primary" href="${whatsapp(content,friend)}" target="_blank" rel="noopener noreferrer">${t(content,'Me recomendaron','I was referred')}</a></article>
    </div>
    <section class="commercial-section"><h2>${t(content,'Cómo funciona','How it works')}</h2><ol class="commercial-steps"><li>${t(content,'Comparte ByteShark con alguien que necesita una solución. No hace falta crear una cuenta.','Share ByteShark with someone who needs a solution. No account needed.')}</li><li>${t(content,'El nuevo cliente menciona tu nombre por WhatsApp antes de contratar. No nos envíes datos de terceros sin permiso.','The new client mentions your name via WhatsApp before contracting. Do not send third-party details without permission.')}</li><li>${t(content,'Confirmamos el descuento y registramos manualmente la referencia. Cuando el proyecto se liquida, activamos el crédito.','We confirm the discount and manually record the referral. After full payment, we activate the credit.')}</li></ol></section>
    <section class="commercial-panel commercial-terms"><h2>${t(content,'Condiciones del programa','Program terms')}</h2><ul>
      <li>${t(content,'Beneficios calculados sobre mano de obra elegible antes de impuestos, sin dominio, infraestructura, licencias, traslados ni otros gastos externos.','Benefits calculated on eligible labor before taxes, excluding domain, infrastructure, licenses, travel and external costs.')}</li>
      <li>${t(content,'Una referencia por cliente nuevo, sin autorreferidos ni acumulación con otras promociones. Confirmamos el importe y su aplicación por escrito antes de contratar.','One referral per new client; no self-referrals or stacking with other promotions. Amount and application confirmed in writing before contracting.')}</li>
      <li>${t(content,'Crédito no canjeable por efectivo; se aplica a servicios elegibles futuros. Proyectos cancelados o no liquidados no generan crédito.','Credit is not redeemable for cash; it applies to eligible future services. Canceled or unpaid projects generate no credit.')}</li>
      <li>${t(content,'Si colaboras activamente en ventas, contáctanos para negociar condiciones independientes.','If you actively collaborate on sales, contact us to discuss separate terms.')}</li>
    </ul></section>
    <section class="commercial-panel commercial-bottom"><h2>${t(content,'¿Qué necesita tu negocio?','What does your business need?')}</h2><a class="cta-primary" href="/precios/">${t(content,'Consultar precios','View pricing')}</a></section>
  `);
}
