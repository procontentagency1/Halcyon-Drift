#!/usr/bin/env node
// Runs every tests/*.test.js in order, each with its own browser, and prints a summary.
//   node tests/run.js              all tests
//   node tests/run.js garden save  only files whose name contains "garden" or "save"
// Screenshots go to tests/out/ (not committed). Exit code is 1 if anything failed.
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const H = require('./helpers');

(async () => {
  const filters = process.argv.slice(2);
  const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js')).sort()
    .filter(f => !filters.length || filters.some(q => f.includes(q)));
  let pass = 0, fail = 0; const failed = [];
  for (const file of files) {
    const name = file.replace('.test.js', '');
    const browser = await chromium.launch();
    const pages = [];
    const t = {
      name,
      browser,
      // open the game and remember the page, so its errors are checked at the end
      open: async (opts, query) => { const p = await H.open(browser, opts, query); pages.push(p); return p; },
      ok(cond, msg) { if (cond) { pass++; console.log('  ✓ ' + msg); } else { fail++; failed.push(`${name}: ${msg}`); console.log('  ✗ ' + msg); } },
      eq(got, want, msg) { const g = JSON.stringify(got), w = JSON.stringify(want); this.ok(g === w, `${msg}${g === w ? '' : ` (got ${g}, want ${w})`}`); },
      log: (...a) => console.log('    ' + a.join(' ')),
    };
    console.log(`\n▶ ${name}`);
    const t0 = Date.now();
    try { await require(path.join(__dirname, file))(t, H); }
    catch (e) { fail++; failed.push(`${name}: crashed: ${e.message.split('\n')[0]}`); console.log('  ✗ crashed: ' + e.stack); }
    for (const p of pages) t.ok(p.errs.length === 0, `no page errors${p.errs.length ? ':\n      ' + p.errs.join('\n      ') : ''}`);
    await browser.close();
    console.log(`  (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  }
  console.log(`\n${pass} passed, ${fail} failed`);
  if (failed.length) console.log(failed.map(f => '  ✗ ' + f).join('\n'));
  process.exit(fail ? 1 : 0);
})();
