import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
const build = overrides => execFileSync(process.execPath,['scripts/build.mjs'],{env:{...process.env,SITE_URL:'',INTAKE_WEBHOOK_URL:'',GA4_ID:'',GOOGLE_ADS_ID:'',VERCEL_PROJECT_PRODUCTION_URL:'',VERCEL_ENV:'preview',...overrides}});
test('deployment emits clean bilingual static output and safe configuration', () => {
  try {
    build({});
    for (const file of readdirSync('dist', { recursive: true }).filter(file => file.endsWith('.html'))) {
      const html = readFileSync(`dist/${file}`, 'utf8');
      assert.equal((html.match(/src="\/meta-schedule\.js"/g) || []).length, 1, `CAPI coverage: ${file}`);
    }
    for (const path of ['dist/index.html', 'dist/es/index.html']) {
      const page = readFileSync(path, 'utf8');
      assert.doesNotMatch(page, /<form[^>]*\bhidden\b/);
      assert.doesNotMatch(page, /type="submit" disabled/);
      assert.doesNotMatch(page, /id="intake-unavailable"|\$150|name="(?:name|phone|email|case_type|message)"/);
      assert.match(page, /<form action="\/(?:es\/)?book\/" class="form" method="get" autocomplete="off">/);
      const form = page.match(/<form[\s\S]*?<\/form>/)[0];
      assert.doesNotMatch(form, /\bname=/, 'intro answers must never be submitted, including without JS');
      assert.match(form, /<select id="f-case" required="">/);
      assert.match(form, /<textarea[^>]*required=""/);
    }
    for (const [path, id, lang] of [
      ['dist/book/index.html', '8c824c55-e3b4-433b-ba13-23c1598e96a5', 'en'],
      ['dist/es/book/index.html', 'e5de6d79-14ee-4b31-98c9-0f3defac6c7b', 'es']
    ]) {
      const booking = readFileSync(path, 'utf8');
      assert.ok(booking.includes(`lm_intake("${id}", "lm-embedded-script", {});`));
      assert.ok(booking.includes(`lang="${lang}"`));
      assert.match(booking, /https:\/\/navi.lawmatics.com\/intake.min.js/);
    }
    assert.match(readFileSync('dist/es/index.html','utf8'),/lang="es"/);
    for (const slug of ['fiance-visas', 'adjustment-of-status']) {
      for (const lang of ['en', 'es']) {
        const prefix = lang === 'es' ? 'es/' : '';
        const page = readFileSync(`dist/${prefix}${slug}/index.html`, 'utf8');
        assert.ok(page.includes(`<html lang="${lang}">`));
        assert.ok(page.includes(`class="site-header__lang" href="/${lang === 'es' ? '' : 'es/'}${slug}/"`));
        const form = page.match(/<form[\s\S]*?<\/form>/)[0];
        assert.ok(form.includes(`action="/${prefix}book/"`));
        assert.equal((form.match(/<select[^>]* required>/g) || []).length, 2);
        assert.doesNotMatch(form, /\bname=|\/api\//, 'service answers must not be transmitted');
        assert.match(page, /GTM-KJ9SMN3/);
        assert.match(page, /cdn.callrail.com\/companies\/256727770/);
        assert.doesNotMatch(page, /DEPLOY_METADATA/);
      }
    }
    const dedicatedBookingForms = {
      'tourist-visa': { en: 'e98c7fe6-96e7-4cb6-b207-f61142d24195', es: 'f7375039-0800-4ce3-9a96-a602d212d9ae' },
      'interview-prep': { en: '710a031f-a5cb-4bbb-b222-fcf0ad362f9c', es: '9d2da41e-8b96-4c05-be23-15f472bda134' },
      mandamus: { en: '0f65a7fa-1b82-4319-ab6f-9b632ab47933', es: '8ae316f5-abcb-4386-842b-0836588ffdc5' },
      'file-review': { en: '080b595d-b423-468f-9da9-754c048fb4cb', es: '53c209b4-3ac3-4e83-a68b-b5ea6d068421' }
    };
    for (const [slug, formIds] of Object.entries(dedicatedBookingForms)) {
      for (const lang of ['en', 'es']) {
        const prefix = lang === 'es' ? 'es/' : '';
        const page = readFileSync(`dist/${prefix}${slug}/index.html`, 'utf8');
        const form = page.match(/<form[\s\S]*?<\/form>/)[0];
        assert.ok(form.includes(`action="/${prefix}${slug}/book/"`), `${slug} ${lang} landing must post to its own booking page`);
        assert.doesNotMatch(form, /\bname=|\/api\//, 'service answers must not be transmitted');
        const booking = readFileSync(`dist/${prefix}${slug}/book/index.html`, 'utf8');
        assert.ok(booking.includes(`<html lang="${lang}">`));
        assert.ok(booking.includes(`class="site-header__lang" href="/${lang === 'es' ? '' : 'es/'}${slug}/book/"`));
        assert.ok(booking.includes(`lm_intake("${formIds[lang]}", "lm-embedded-script", {});`), `${slug} ${lang} booking must use its dedicated Lawmatics form`);
        assert.doesNotMatch(booking, /lm_intake\("(?:8c824c55-e3b4-433b-ba13-23c1598e96a5|e5de6d79-14ee-4b31-98c9-0f3defac6c7b)"/, `${slug} ${lang} booking must not keep the shared Lawmatics form`);
        assert.match(booking, /https:\/\/navi.lawmatics.com\/intake.min.js/);
        assert.doesNotMatch(booking, /DEPLOY_METADATA/);
        assert.doesNotMatch(booking, /hero__disclaimer|site-footer__disclaimer/);
      }
    }
    const privateFirmDisclaimer = {
      en: 'Vanderwall Immigration is a private immigration law firm and is not affiliated with USCIS, the U.S. Department of State, or any U.S. government agency.',
      es: 'Vanderwall Immigration es un bufete privado de abogados de inmigración y no está afiliado a USCIS, al Departamento de Estado de EE. UU. ni a ninguna agencia del gobierno de EE. UU.'
    };
    for (const lang of ['en', 'es']) {
      const prefix = lang === 'es' ? 'es/' : '';
      const page = readFileSync(`dist/${prefix}tourist-visa/index.html`, 'utf8');
      assert.equal((page.match(new RegExp(privateFirmDisclaimer[lang].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length, 2, `${lang} tourist visa disclaimer must appear in the hero and footer`);
      assert.match(page, new RegExp(`<p class="hero__disclaimer">${privateFirmDisclaimer[lang].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</p>`));
      assert.match(page, new RegExp(`<p class="site-footer__disclaimer">${privateFirmDisclaimer[lang].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</p>`));
      const heroDisclaimer = page.indexOf('class="hero__disclaimer"');
      const lead = page.indexOf('class="hero__lead"');
      const checks = page.indexOf('class="checks"');
      assert.ok(lead < heroDisclaimer && heroDisclaimer < checks, `${lang} disclaimer must sit with the opening DS-160 copy`);
      for (const other of ['', 'es/', 'book/', 'es/book/', 'interview-prep/', 'es/interview-prep/', 'mandamus/', 'es/mandamus/', 'file-review/', 'es/file-review/', 'fiance-visas/', 'es/fiance-visas/']) {
        assert.doesNotMatch(readFileSync(`dist/${other}index.html`, 'utf8'), /hero__disclaimer|site-footer__disclaimer|not affiliated with USCIS|no está afiliado a USCIS/);
      }
    }
    const instant = readFileSync('dist/instant/index.html', 'utf8');
    assert.equal((instant.match(/class="instant-step"/g) || []).length, 6);
    assert.equal((instant.match(/type="radio"/g) || []).length, 25);
    assert.match(instant, /action="\/api\/instant"/);
    assert.doesNotMatch(instant, /INSTANT_FORM_FIELDS|intake-unavailable/);
    const spanish = readFileSync('dist/es/instant/index.html', 'utf8');
    assert.match(spanish, /lang="es"/);
    assert.match(spanish, /name="lang" value="es"/);
    assert.equal((spanish.match(/type="radio"/g) || []).length, 25);
    assert.equal((spanish.match(/class="instant-step"/g) || []).length, 6);
    assert.match(spanish, /name="custom_field_944054"/);
    assert.doesNotMatch(spanish, /INSTANT_FORM_FIELDS/);
    assert.ok(existsSync('dist/instant/schema.js'));
    assert.ok(existsSync('dist/instant/instant.css'));
    assert.ok(existsSync('dist/instant/instant.js'));
    for (const [lang, path] of [['en', 'dist/instant/index.html'], ['es', 'dist/es/instant/index.html']]) {
      const page = readFileSync(path, 'utf8');
      assert.ok(page.includes(`lang="${lang}"`));
      assert.match(page, lang === 'es' ? /Su solicitud no se ha enviado/ : /Your request has not been sent/);
      assert.match(page, /id="instant-disqualification" class="instant-screening" role="alert"/);
      assert.ok(!existsSync(path.replace('index.html', 'disqualified/index.html')));
    }
    assert.ok(!existsSync('dist/reference')); assert.ok(!existsSync('dist/copy'));
    build({SITE_URL:'https://landing.example.com',INTAKE_WEBHOOK_URL:'https://secret.example.com/hook',GA4_ID:'G-TEST123',VERCEL_ENV:'production'});
    const html=readFileSync('dist/es/index.html','utf8');
    for (const slug of ['fiance-visas', 'adjustment-of-status']) {
      for (const prefix of ['', 'es/']) {
        const page = readFileSync(`dist/${prefix}${slug}/index.html`, 'utf8');
        assert.ok(page.includes(`rel="canonical" href="https://landing.example.com/${prefix}${slug}/"`));
        assert.ok(page.includes(`hreflang="en" href="https://landing.example.com/${slug}/"`));
        assert.ok(page.includes(`hreflang="es" href="https://landing.example.com/es/${slug}/"`));
      }
    }
    assert.match(html,/href="https:\/\/landing.example.com\/es\/"/);
    assert.match(readFileSync('dist/instant/index.html','utf8'), /rel="canonical" href="https:\/\/landing.example.com\/instant\/"/);
    assert.match(readFileSync('dist/es/instant/index.html','utf8'), /rel="canonical" href="https:\/\/landing.example.com\/es\/instant\/"/);
    assert.doesNotMatch(html, /<form[^>]*\bhidden\b/);
    assert.ok(!html.includes('intake-unavailable'));
    assert.ok(!html.includes('type="submit" disabled'));
    const config=readFileSync('dist/config.js','utf8');
    assert.ok(config.includes('G-TEST123')); assert.ok(!config.includes('secret.example'));
    for(const path of ['dist/index.html','dist/es/index.html','dist/instant/index.html','dist/es/instant/index.html','dist/book/index.html','dist/es/book/index.html', ...['fiance-visas', 'adjustment-of-status'].flatMap(slug => [`dist/${slug}/index.html`, `dist/es/${slug}/index.html`])]) {
      const page=readFileSync(path,'utf8');
      const ids=[...page.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
      assert.equal(new Set(ids).size,ids.length);
      for(const [,id] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id),`missing anchor ${id}`);
      for(const [,asset] of page.matchAll(/(?:src|href)="(\/(?:assets\/[^" ]+|styles.css|app.js|config.js))"/g)) assert.ok(existsSync('dist'+asset),`missing ${asset}`);
    }
  } finally { build({}); }
});
