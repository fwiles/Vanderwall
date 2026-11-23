import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildCampaignPages } from '../scripts/campaign-pages.mjs';
import { questions, disqualified } from '../campaigns/tvisa-schema.js';

test('campaign pages preserve source copy, language forms, and distinct confirmations', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'vw-campaign-'));
  try {
    await buildCampaignPages(pathToFileURL(dir + '/'), 'https://landing.example');
    for (const [prefix, form] of [['', '3da0fa12-923b-40bf-bc16-5eb8b9aa79a9'], ['es/', 'bbdfa65a-2faf-479e-819e-2d3af463af90']]) {
      const html = await readFile(join(dir, prefix, 'follow-up/index.html'), 'utf8');
      assert.ok(html.includes(form));
      assert.match(html, /id="follow-up-form"/);
      assert.match(html, prefix ? /no es una consulta con un abogado/ : /not a consultation with an attorney/);
      assert.ok(html.includes(`https://landing.example/${prefix}follow-up/`));
      const vsl = await readFile(join(dir, prefix, 't-visa/vsl/index.html'), 'utf8');
      assert.match(vsl, /quick-exit/);
      assert.match(vsl, /calendar-template/);
      assert.match(vsl, /campaigns\/tvisa.js/);
      assert.doesNotMatch(vsl, /huvcGAfeK4JoHBrx|SjeCq22yzIFJF0xC/);
      const thanks = await readFile(join(dir, prefix, 'follow-up/thank-you/index.html'), 'utf8');
      assert.doesNotMatch(thanks, /SHARED_|DEPLOY_METADATA/);
    }
    assert.match(await readFile(join(dir, 'military/thank-you/index.html'), 'utf8'), /Your inquiry has been received/);
  } finally { await rm(dir, { recursive: true, force: true }); }
});
test('T Visa branching preserves supplied service-fit rules in both languages', () => {
  for (const es of [false, true]) {
    assert.equal(questions(es, { for: 'self' })[1].options.length, 2);
    assert.equal(questions(es, { for: 'other' })[1].options.length, 3);
    assert.equal(disqualified({ location: 'no' }), true);
    assert.equal(disqualified({ location: 'yes', consultation: 'free' }), true);
    for (const location of ['yes', 'unsure']) for (const consultation of ['ready', 'later']) {
      assert.equal(disqualified({ location, consultation }), false);
    }
  }
});
