import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export async function buildCampaignPages(output, origin) {
  const source = JSON.parse(await read('copy/drip-source.json'));
  async function save(path, html) {
    const metadata = origin ? `<link rel="canonical" href="${origin}/${path}">` + (path.startsWith('military/') ? '' : `<link rel="alternate" hreflang="en" href="${origin}/${path.replace(/^es\//, '')}"><link rel="alternate" hreflang="es" href="${origin}/es/${path.replace(/^es\//, '')}">`) : '';
    html = html.replace('<!-- DEPLOY_METADATA -->', metadata);
    await mkdir(new URL(path, output), { recursive: true });
    await writeFile(new URL(`${path}index.html`, output), html);
  }
  for (const es of [false, true]) {
    const prefix = es ? 'es/' : '';
    const paragraphs = source.paragraphs.filter(p => p.tabId === (es ? 't.hak9mqy8jgqb' : 't.0'));
    const embed = source.paragraphs.filter(p => p.tabId === (es ? 't.k3qqfk31pm7e' : 't.vgh9orpxf3za')).map(p => p.text).join('\n');
    let body = '', inList = false;
    for (const [index, p] of paragraphs.entries()) {
      if (p.isListItem && !inList) { body += '<ul class="campaign-benefits">'; inList = true; }
      if (!p.isListItem && inList) { body += '</ul>'; inList = false; }
      if (p.text.startsWith('[')) { body += `<a class="btn btn--primary" href="#follow-up-form">${escape(p.text.slice(1, -1))}</a>`; continue; }
      const tag = p.isListItem ? 'li' : p.namedStyleType === 'HEADING_1' ? 'h1' : p.namedStyleType === 'HEADING_2' ? 'h2' : 'p';
      body += `<${tag}${index === 1 ? ' class="campaign-lead"' : ''}>${escape(p.text).replaceAll('\u000b', '<br>')}</${tag}>\n`;
    }
    const title = es ? 'Programe su cita de seguimiento' : 'Schedule Your Follow-Up Appointment';
    let html = await read(`${prefix}book/index.html`);
    html = html.replace(/<title>.*?<\/title>/, `<title>${title} | Vanderwall Immigration</title>`)
      .replaceAll('/es/book/', '/es/follow-up/').replaceAll('href="/book/"', 'href="/follow-up/"')
      .replace('</head>', '<link rel="stylesheet" href="/campaigns/campaigns.css"></head>')
      .replace(/<main[\s\S]*?<\/main>/, `<main id="main" class="campaign-page"><div class="container campaign-copy">${body}</div><section id="follow-up-form" class="container campaign-form" aria-labelledby="form-title"><h2 id="form-title">${title}</h2><div class="booking__embed">${embed}<noscript>${es ? 'Active JavaScript para agendar, o llame al' : 'Enable JavaScript to book, or call'} <a href="tel:+15032068414">(503) 206-8414</a>.</noscript></div></section></main>`);
    const landing = await read(`${prefix}index.html`);
    html = html.replace('</main>', '</main>' + landing.match(/<footer class="site-footer"[\s\S]*?<\/footer>/)[0]);
    await save(`${prefix}follow-up/`, html);
    let thanks = await read(`${prefix}thank-you/index.html`);
    thanks = thanks.replaceAll('/es/thank-you/', '/es/follow-up/thank-you/').replaceAll('href="/thank-you/"', 'href="/follow-up/thank-you/"')
      .replace('We look forward to speaking with you.', 'We look forward to reconnecting with you. Your follow-up is with a Consultation Specialist, not an attorney consultation.')
      .replace('<!-- SHARED_REVIEWS -->', '')
      .replace('<!-- SHARED_FOOTER -->', landing.match(/<footer class="site-footer"[\s\S]*?<\/footer>/)[0]);
    if (es) thanks = thanks.replace(/(<p class="thank-you__lead">)[\s\S]*?(<\/p>)/, '$1Esperamos volver a conversar con usted. Su cita de seguimiento es con un Especialista en Consultas, no es una consulta con un abogado.$2');
    await save(`${prefix}follow-up/thank-you/`, thanks);
  }
  let military = await read('thank-you/index.html');
  military = military.replace(/<a class="site-header__lang"[^>]*>.*?<\/a>/, '')
    .replaceAll('You’re booked!', 'Thank you for connecting with us')
    .replace('Thank you for booking', 'Military recruiter inquiries')
    .replace('We look forward to speaking with you.', 'Your inquiry has been received. Our team looks forward to discussing how we can support your recruits and their families.')
    .replace('<!-- SHARED_REVIEWS -->', '')
    .replace('<!-- SHARED_FOOTER -->', (await read('index.html')).match(/<footer class="site-footer"[\s\S]*?<\/footer>/)[0]);
  await save('military/thank-you/', military);
  for (const prefix of ['', 'es/']) {
    await save(`${prefix}t-visa/vsl/`, await read(`${prefix}t-visa/vsl/index.html`));
  }
  await cp(new URL('../campaigns/', import.meta.url), new URL('campaigns/', output), { recursive: true });
}
