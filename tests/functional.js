// Functional checks for the preview build. node functional.js <base-with-endpoint> <base-prod>
const { chromium } = require('playwright');
const [BASE, PROD] = process.argv.slice(2);
const MOCK = 'http://localhost:4010';
const results = []; let cur = '';
const ok = (cond, msg) => { results.push([cond ? 'PASS' : 'FAIL', cur, msg]); };
const test = async (name, fn) => { cur = name; try { await fn(); } catch (e) { results.push(['FAIL', name, 'threw: ' + e.message.split('\n')[0]]); } };
const mock = (p) => fetch(MOCK + p).then(r => r.text());
const noCookie = (ctx) => ctx.addInitScript(() => localStorage.setItem('lsme-consent-v1', JSON.stringify({ necessary: true, analytics: false, marketing: false, at: '2026-01-01' })));

(async () => {
  const b = await chromium.launch();
  const desk = await b.newContext({ viewport: { width: 1440, height: 900 } }); await noCookie(desk);
  const mob = await b.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true }); await noCookie(mob);

  await test('Header: mega menu by keyboard', async () => {
    const p = await desk.newPage(); await p.goto(BASE + '/');
    const btn = p.locator('button[aria-controls="mega-products"]');
    await btn.focus(); await p.keyboard.press('Enter');
    ok(await btn.getAttribute('aria-expanded') === 'true', 'Enter opens (aria-expanded=true)');
    ok(await p.locator('#mega-products').isVisible(), 'panel visible');
    ok(await p.locator('#mega-products a[href="/products/dock-levellers/"]').count() > 0, 'contains category links');
    await p.keyboard.press('Escape');
    ok(await btn.getAttribute('aria-expanded') === 'false', 'Escape closes');
    ok(await p.evaluate(() => document.activeElement?.getAttribute('aria-controls')) === 'mega-products', 'focus returns to toggle');
    await btn.click(); ok(await p.locator('#mega-products').isVisible(), 'click opens');
    await p.mouse.click(1300, 800); await p.waitForTimeout(200);
    ok(!(await p.locator('#mega-products').isVisible()), 'outside click closes');
    const links = await p.locator('nav[aria-label="Main"] a').allTextContents();
    ok(['Products','Industries & Solutions','Service & Maintenance','Architects & BIM','Resources','Contact'].every(t => links.some(l => l.includes(t))), 'six nav items in brief order: ' + links.join(' / '));
    await p.close();
  });

  await test('Header: mobile menu by touch (no hover)', async () => {
    const p = await mob.newPage(); await p.goto(BASE + '/');
    const t = p.locator('button[aria-controls="mobile-menu"]');
    await t.tap(); await p.waitForTimeout(300);
    ok(await t.getAttribute('aria-expanded') === 'true', 'tap opens menu');
    ok(await p.locator('#mobile-menu').isVisible(), 'menu visible');
    ok(await p.locator('#mobile-products a').first().isVisible(), 'product categories reachable without hover');
    ok(await p.locator('#mobile-menu a[href^="tel:"]').count() > 0, 'phone in mobile menu');
    await p.locator('#mobile-menu a[href="/products/dock-shelters/"]').tap(); await p.waitForURL('**/products/dock-shelters/');
    ok(p.url().endsWith('/products/dock-shelters/'), 'navigates from menu');
    ok(!(await p.locator('#mobile-menu').isVisible().catch(() => false)), 'menu closes after navigation');
    ok(await p.locator('[aria-label="Quick actions"] a').count() >= 3, 'mobile action bar present');
    await p.close();
  });

  await test('Region selector', async () => {
    const p = await desk.newPage(); await p.goto(BASE + '/');
    const r = p.locator('button[aria-controls="region-list"]:visible').first(); await r.click();
    const hrefs = await p.locator('#region-list a').evaluateAll(a => a.map(x => x.href));
    ok(hrefs.length >= 10 && hrefs.every(h => h.startsWith('https://www.loading-systems.com/')), `${hrefs.length} regions, all point to live regional sites`);
    await p.keyboard.press('Escape'); ok(await r.getAttribute('aria-expanded') === 'false', 'Escape closes');
    await p.close();
  });

  await test('Catalogue: grid, filter, count, Back', async () => {
    const p = await desk.newPage(); await p.goto(BASE + '/products/');
    const cards = () => p.locator('main article:visible');
    ok(await cards().count() === 8, 'eight range cards: ' + await cards().count());
    await p.getByLabel('Industry').selectOption('cold-storage'); await p.waitForTimeout(200);
    const c1 = await cards().count(); ok(c1 > 0 && c1 < 8, 'industry filter narrows to ' + c1);
    ok(p.url().includes('industry=cold-storage'), 'URL reflects filter');
    ok(/\d+/.test(await p.locator('[aria-live="polite"]').first().textContent()), 'live count shown');
    await p.getByLabel('Keyword').fill('zzzz'); await p.waitForTimeout(200);
    ok(await p.getByText('Show all ranges').isVisible(), 'empty state with reset');
    await p.getByText('Show all ranges').click(); await p.waitForTimeout(200);
    ok(await cards().count() === 8, 'reset restores all');
    await p.getByLabel('Industry').selectOption('logistics'); await p.waitForTimeout(150);
    await p.goBack(); await p.waitForTimeout(300);
    ok(await p.getByLabel('Industry').inputValue() !== 'logistics', 'Back steps the filter back (now "' + await p.getByLabel('Industry').inputValue() + '")');
    await p.close();
  });

  await test('Stories filter: labelled, count, empty, reset, Back', async () => {
    const p = await desk.newPage(); await p.goto(BASE + '/markets-solutions/');
    for (const l of ['Industry', 'Customer', 'Product']) ok(await p.locator('#stories, main').getByLabel(l, { exact: true }).count() >= 1, `"${l}" label`);
    const f = p.locator('form[aria-label="Filter customer stories"]');
    await f.getByLabel('Industry').selectOption('retail'); await p.waitForTimeout(200);
    const t = await p.locator('[aria-live="polite"]').filter({ hasText: 'stor' }).textContent();
    ok(/of \d+/.test(t), 'count with total: ' + t.trim());
    ok(p.url().includes('industry=retail'), 'URL updated');
    await f.getByLabel('Customer').selectOption('dhl'); await p.waitForTimeout(200);
    ok(await p.getByText('No customer stories match').isVisible(), 'empty state for impossible combination');
    await p.goBack(); await p.waitForTimeout(300);
    ok(await f.getByLabel('Customer').inputValue() === '', 'Back removes last filter');
    await f.getByRole('button', { name: 'Reset filters' }).click(); await p.waitForTimeout(200);
    ok(await f.getByLabel('Industry').inputValue() === '', 'Reset clears');
    await p.close();
  });

  await test('Quote form: validation and accessible errors', async () => {
    const p = await desk.newPage(); await p.goto(BASE + '/contact-us/?enquiry=quote#enquiry');
    ok(await p.getByLabel('Country').inputValue() === 'United Arab Emirates', 'UAE preselected');
    ok(await p.locator('select[name="location"]').count() === 1, 'emirate select shown for UAE');
    ok(!(await p.locator('input[name="marketing"]').isChecked()) && (await p.locator('input[name="marketing"]').getAttribute('required')) === null, 'marketing opt-in optional and unticked');
    ok(await p.getByText(/zip/i).count() === 0, 'no ZIP field');
    await p.getByRole('button', { name: 'Send quotation request' }).click(); await p.waitForTimeout(300);
    const alert = p.locator('[role="alert"]').first();
    ok(await alert.isVisible(), 'error summary shown');
    ok(await p.evaluate(() => document.activeElement?.closest('[role="alert"]') !== null || document.activeElement?.getAttribute('tabindex') === '-1'), 'focus moved to summary');
    ok(await alert.locator('a[href^="#"]').count() >= 4, 'summary links to fields');
    ok(await p.locator('[aria-invalid="true"]').count() >= 4, 'fields marked aria-invalid');
    const desc = await p.locator('input[name="email"]').getAttribute('aria-describedby');
    ok(desc && desc.includes('err'), 'error linked via aria-describedby');
    await p.getByLabel('Country').selectOption('Germany'); await p.waitForTimeout(100);
    ok(await p.locator('input[name="location"]').count() === 1 && await p.getByText('City or region of the').count() > 0, 'non-UAE country switches to city/region text field');
    await p.close();
  });

  await test('Quote form: product context, failure, retry, success, no duplicates', async () => {
    await mock('/reset'); await mock('/mode?m=fail');
    const p = await desk.newPage(); await p.goto(BASE + '/contact-us/?enquiry=quote&product=dock-levellers#enquiry');
    await p.waitForFunction(() => document.querySelector('select[name="product"]')?.value, null, { timeout: 5000 }).catch(() => {});
    const prod = await p.locator('select[name="product"]').inputValue();
    ok(/leveller/i.test(prod), 'product preselected from ?product: ' + prod);
    await p.getByLabel('First name').fill('Test'); await p.getByLabel('Last name').fill('Route');
    await p.getByLabel('Email').fill('test@example.com'); await p.getByLabel('Phone').fill('+971 4 000 0000');
    await p.locator('select[name="location"]').selectOption('Dubai');
    await p.getByLabel('Project details').fill('Automated test — local mock endpoint only.');
    await p.getByRole('button', { name: 'Send quotation request' }).click();
    await p.getByText('was not sent').waitFor({ timeout: 5000 });
    ok(true, 'server failure shows error');
    ok(await p.getByLabel('First name').inputValue() === 'Test' && /mock/.test(await p.getByLabel('Project details').inputValue()), 'values kept after failure');
    await mock('/mode?m=slow');
    await p.getByRole('button', { name: /retry|try again/i }).first().click();
    await p.waitForTimeout(300);
    const btn = p.locator('button[type="submit"]');
    ok(await btn.isDisabled() || /sending/i.test(await btn.textContent()), 'pending state during submission');
    await btn.click({ force: true, timeout: 1000 }).catch(() => {}); await btn.click({ force: true, timeout: 1000 }).catch(() => {});
    await p.getByText(/TEST-\d/).waitFor({ timeout: 6000 }).catch(() => {});
    ok(await p.getByText(/TEST-\d/).count() > 0, 'success state with reference');
    const log = JSON.parse(await mock('/log'));
    ok(log.length === 2, `exactly 2 requests (1 failed + 1 retry), got ${log.length}`);
    const last = log.at(-1).body;
    ok(last.pardot && last.pardot['709633_184039pi_709633_184039'] === '2039497', 'Pardot country field = UAE (2039497)');
    ok(last.pardot['709633_172317pi_709633_172317'] === 'test@example.com', 'Pardot email field mapped');
    ok(!('709633_172332pi_709633_172332_1744497' in last.pardot) || last.pardot['709633_172332pi_709633_172332_1744497'] === '', 'opt-in not sent when unticked');
    ok(last.product && /leveller/i.test(last.product), 'product carried in payload');
    ok(last.attribution && 'landing_page' in last.attribution, 'attribution included');
    await p.close();
  });

  await test('Service and advice journeys', async () => {
    const p = await desk.newPage(); await p.goto(BASE + '/contact-us/');
    await p.getByText('Service or repair', { exact: true }).click(); await p.waitForTimeout(200);
    ok(await p.getByRole('button', { name: 'Send service request' }).isVisible(), 'service form switches');
    ok(p.url().includes('enquiry=service'), 'choice kept in URL');
    await p.getByText('Architect or technical advice', { exact: true }).click(); await p.waitForTimeout(200);
    ok(await p.getByRole('button', { name: 'Ask for advice' }).isVisible(), 'advice form switches');
    await p.close();
  });

  await test('No endpoint configured: honest mailto fallback (production build)', async () => {
    const p = await desk.newPage(); await p.goto(PROD + '/contact-us/');
    let mailto = null; p.on('framenavigated', () => {}); 
    await p.route('mailto:*', r => { mailto = r.request().url(); r.abort(); }).catch(() => {});
    await p.getByLabel('First name').fill('A'); await p.getByLabel('Last name').fill('B'); await p.getByLabel('Email').fill('a@example.com');
    await p.locator('select[name="location"]').selectOption('Sharjah');
    await p.locator('select[name="product"]').selectOption({ index: 1 });
    await p.getByLabel('Project details').fill('x');
    await p.getByRole('button', { name: 'Send quotation request' }).click(); await p.waitForTimeout(500);
    ok(await p.getByText(/only\s+sent when you press send/).count() > 0, 'success screen says the email still has to be sent');
    await p.close();
  });

  await test('Links: tel, mailto, external', async () => {
    const p = await desk.newPage();
    for (const path of ['/', '/contact-us/', '/products/dock-levellers/']) {
      await p.goto(BASE + path);
      const tels = await p.locator('a[href^="tel:"]').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(tels.length > 0 && tels.every(t => t === 'tel:+97148879766'), `${path}: ${tels.length} tel links, all +97148879766, none empty`);
      const mails = await p.locator('a[href^="mailto:"]').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(mails.every(m => /^mailto:[^@]+@loading-systems\.ae/.test(m)), `${path}: ${mails.length} mailto links valid`);
      const ext = await p.locator('a[target="_blank"]').evaluateAll(a => a.filter(x => !(x.rel || '').includes('noopener')).length);
      ok(ext === 0, `${path}: all new-tab links have rel=noopener`);
    }
    await p.close();
  });

  await test('Internal links resolve (crawl)', async () => {
    const p = await desk.newPage(); const seen = new Set(); const queue = ['/']; const bad = [];
    while (queue.length && seen.size < 80) {
      const u = queue.shift(); if (seen.has(u)) continue; seen.add(u);
      const r = await p.goto(BASE + u); if (!r || r.status() >= 400) { bad.push(u + ' ' + (r && r.status())); continue; }
      const hs = await p.locator('a[href^="/"]').evaluateAll(a => a.map(x => x.getAttribute('href').split('#')[0].split('?')[0]));
      hs.forEach(h => { if (h && !seen.has(h) && !h.startsWith('/_next')) queue.push(h); });
    }
    ok(bad.length === 0, `${seen.size} internal pages crawled, broken: ${bad.join(', ') || 'none'}`);
    await p.close();
  });

  await test('Without JavaScript: content visible, no preloader', async () => {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const p = await ctx.newPage();
    for (const path of ['/', '/products/', '/contact-us/']) {
      await p.goto(BASE + path);
      const hidden = await p.evaluate(() => [...document.querySelectorAll('main *')].filter(e => getComputedStyle(e).opacity === '0' && e.textContent.trim()).length);
      ok(hidden === 0, `${path}: no text hidden at opacity 0 (${hidden})`);
      ok(await p.getByText(/Loading…|Loading\.\.\./).count() === 0, `${path}: no preloader`);
    }
    ok(await (await p.goto(BASE + '/products/')) && await p.locator('main article').count() === 8, 'catalogue grid present without JS');
    await p.goto(BASE + '/contact-us/'); ok(await p.locator('noscript').count() > 0, 'contact noscript fallback present');
    await ctx.close();
  });

  await b.close();
  const fails = results.filter(r => r[0] === 'FAIL');
  for (const r of results) console.log(r.join(' | '));
  console.log(`\n${results.length - fails.length}/${results.length} passed`);
  process.exit(fails.length ? 1 : 0);
})();
