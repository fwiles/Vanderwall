import { mkdir, cp, readFile, writeFile, rm, readdir } from 'node:fs/promises';
import { instantFields } from './instant-fields.mjs';
import { disqualificationMessages } from '../lib/instant-schema.js';
import { buildServicePages } from './service-pages.mjs';

const output = new URL('../dist/', import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(new URL('../assets/', import.meta.url), new URL('assets/', output), { recursive: true });
for (const name of ['styles.css', 'app.js', 'meta-schedule.js', '404.html', 'favicon.ico']) {
  await cp(new URL(`../${name}`, import.meta.url), new URL(name, output));
}
let origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
if (origin) {
  const url = new URL(origin);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) throw new Error('SITE_URL must be an HTTPS origin without a path or credentials');
  origin = url.origin;
}
if (process.env.INTAKE_WEBHOOK_URL && new URL(process.env.INTAKE_WEBHOOK_URL).protocol !== 'https:') throw new Error('Intake webhook must use HTTPS');
const production = process.env.VERCEL_ENV === 'production';
const config = { intakeEnabled: Boolean(process.env.INTAKE_WEBHOOK_URL), ga4: production ? process.env.GA4_ID || '' : '', ads: production ? process.env.GOOGLE_ADS_ID || '' : '', formLabel: process.env.GOOGLE_ADS_FORM_LABEL || '', callLabel: process.env.GOOGLE_ADS_CALL_LABEL || '' };
if (config.ga4 && !/^G-[A-Z0-9]+$/.test(config.ga4)) throw new Error('Invalid GA4_ID');
if (config.ads && !/^AW-\d+$/.test(config.ads)) throw new Error('Invalid GOOGLE_ADS_ID');
await writeFile(new URL('config.js', output), `window.LP_CONFIG = ${JSON.stringify(config).replaceAll('<', '\\u003c')};\n`);
await buildServicePages(output, origin);
for (const language of ['en', 'es']) {
  const path = language === 'en' ? '' : 'es/';
  let html = await readFile(new URL(`../${path}index.html`, import.meta.url), 'utf8');
  const metadata = origin ? `<link rel="canonical" href="${origin}/${path}">\n<link rel="alternate" hreflang="en" href="${origin}/">\n<link rel="alternate" hreflang="es" href="${origin}/es/">\n<link rel="alternate" hreflang="x-default" href="${origin}/">` : '';
  html = html.replace('<!-- DEPLOY_METADATA -->', metadata);
  await mkdir(new URL(path, output), { recursive: true });
  await writeFile(new URL(`${path}index.html`, output), html);
}
for (const path of ['book/', 'es/book/']) {
  let html = await readFile(new URL(`../${path}index.html`, import.meta.url), 'utf8');
  html = html.replace('<!-- DEPLOY_METADATA -->', origin ? `<link rel="canonical" href="${origin}/${path}">\n<link rel="alternate" hreflang="en" href="${origin}/book/">\n<link rel="alternate" hreflang="es" href="${origin}/es/book/">` : '');
  await mkdir(new URL(path, output), { recursive: true });
  await writeFile(new URL(`${path}index.html`, output), html);
}
await writeFile(new URL('robots.txt', output), 'User-agent: *\nAllow: /\n');
for (const path of ['thank-you/', 'es/thank-you/', 'vsl/thank-you/']) {
  const language = path.startsWith('es/') ? 'es' : 'en';
  const prefix = language === 'es' ? 'es/' : '';
  const landing = await readFile(new URL(`../${prefix}index.html`, import.meta.url), 'utf8');
  const reviews = landing.match(/<section aria-labelledby="reviews-title"[\s\S]*?<\/section>/)?.[0];
  const footer = landing.match(/<footer class="site-footer"[\s\S]*?<\/footer>/)?.[0];
  if (!reviews || !footer) throw new Error(`Missing shared reviews or footer for ${language}`);
  let html = await readFile(new URL(`../${path}index.html`, import.meta.url), 'utf8');
  html = html.replace('<!-- SHARED_REVIEWS -->', () => reviews).replace('<!-- SHARED_FOOTER -->', () => footer);
  html = html.replace('<!-- DEPLOY_METADATA -->', origin ? `<link rel="canonical" href="${origin}/${path}">` + (path.startsWith('vsl/') ? '' : `\n<link rel="alternate" hreflang="en" href="${origin}/thank-you/">\n<link rel="alternate" hreflang="es" href="${origin}/es/thank-you/">`) : '');
  await mkdir(new URL(path, output), { recursive: true });
  await writeFile(new URL(`${path}index.html`, output), html);
}
await cp(new URL('../instant/', import.meta.url), new URL('instant/', output), { recursive: true });
await cp(new URL('../lib/instant-schema.js', import.meta.url), new URL('instant/schema.js', output));
for (const language of ['en', 'es']) {
  const path = language === 'es' ? 'es/instant/' : 'instant/';
  let instantHtml = await readFile(new URL(`../${path}index.html`, import.meta.url), 'utf8');
  instantHtml = instantHtml.replace('<!-- INSTANT_FORM_FIELDS -->', instantFields(language));
  instantHtml = instantHtml.replace('<!-- INSTANT_DISQUALIFICATION -->', `<p id="instant-disqualification" class="instant-screening" role="alert" tabindex="-1">${disqualificationMessages[language]}</p>`);
  instantHtml = instantHtml.replace('<!-- DEPLOY_METADATA -->', origin ? `<link rel="canonical" href="${origin}/${path}">\n<link rel="alternate" hreflang="en" href="${origin}/instant/">\n<link rel="alternate" hreflang="es" href="${origin}/es/instant/">` : '');
  await mkdir(new URL(path, output), { recursive: true });
  await writeFile(new URL(`${path}index.html`, output), instantHtml);

}
console.log(`Built English and Spanish landing, booking, thank-you and instant-form pages. GTM: installed. Direct Google tags: ${production ? 'production configuration' : 'disabled for local/preview'}.`);

await mkdir(new URL('vsl/', output), { recursive: true });
for (const file of ['vsl.js', 'vsl.css']) {
  await cp(new URL(`../vsl/${file}`, import.meta.url), new URL(`vsl/${file}`, output));
}
await cp(new URL('../lib/vsl-schema.js', import.meta.url), new URL('vsl/schema.js', output));
for (const path of ['vsl/', 'es/vsl/']) {
  let vslHtml = await readFile(new URL(`../${path}index.html`, import.meta.url), 'utf8');
  vslHtml = vslHtml.replace('<!-- DEPLOY_METADATA -->', origin ? `<link rel="canonical" href="${origin}/${path}">\n<link rel="alternate" hreflang="en" href="${origin}/vsl/">\n<link rel="alternate" hreflang="es" href="${origin}/es/vsl/">` : '');
  await mkdir(new URL(path, output), { recursive: true });
  await writeFile(new URL(`${path}index.html`, output), vslHtml);
}
console.log('Built /vsl/ and /es/vsl/ with qualification questions, Lawmatics calendar and /vsl/thank-you/.');

// Additive Wildfire routes; existing page generation remains unchanged.
const { buildWildfirePages } = await import('./wildfire-pages.mjs');
await buildWildfirePages(output, origin);

// Isolated bilingual fiancé VSL reviews; booking remains inactive.
for (const path of ['fiance-visas/vsl/', 'es/fiance-visas/vsl/']) {
  await cp(new URL(`../${path}`, import.meta.url), new URL(path, output), { recursive: true });
  const page = new URL(`${path}index.html`, output);
  let html = await readFile(page, 'utf8');
  html = html.replace('<!-- DEPLOY_METADATA -->', origin ? `<link rel="canonical" href="${origin}/${path}">\n<link rel="alternate" hreflang="en" href="${origin}/fiance-visas/vsl/">\n<link rel="alternate" hreflang="es" href="${origin}/es/fiance-visas/vsl/">` : '');
  await writeFile(page, html);
}

// Unlinked English preview. No navigation, sitemap entry, or Spanish alternate.
{
  const path = 'military-parole-in-place/vsl/';
  await cp(new URL(`../${path}`, import.meta.url), new URL(path, output), { recursive: true });
  const page = new URL(`${path}index.html`, output);
  let html = await readFile(page, 'utf8');
  html = html.replace('<!-- DEPLOY_METADATA -->', origin ? `<link rel="canonical" href="${origin}/${path}">` : '');
  await writeFile(page, html);
}

// New campaign pages reuse existing branded templates and source copy.
const { buildCampaignPages } = await import('./campaign-pages.mjs');
await buildCampaignPages(output, origin);
// Enforce CAPI PageView coverage for every emitted HTML page, including 404.
async function installPageviews(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = new URL(entry.name + (entry.isDirectory() ? '/' : ''), directory);
    if (entry.isDirectory()) await installPageviews(file);
    else if (entry.name.endsWith('.html')) {
      let html = await readFile(file, 'utf8');
      html = html.replace(/<script\b[^>]*\bsrc=["']\/meta-schedule\.js["'][^>]*>\s*<\/script>/g, '');
      html = html.replace('</head>', '<script defer src="/meta-schedule.js"></script></head>');
      await writeFile(file, html);
    }
  }
}
await installPageviews(output);
