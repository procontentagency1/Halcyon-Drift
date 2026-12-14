#!/usr/bin/env node
// Runs every tests/*.test.js in order, each with its own browser, and prints a summary.
//   node tests/run.js              all tests
//   node tests/run.js garden save  only files whose name contains "garden" or "save"
//   node tests/run.js -v           also print every passing check (by default: one line per file,
//                                  plus every failure, so the output stays short for people and AIs)
// Screenshots go to tests/out/ (not committed). Exit code is 1 if anything failed.
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const H = require('./helpers');

(async () => {
  const args = process.argv.slice(2);
  const verbose = args.some(a => a === '-v' || a === '--verbose') || !!process.env.VERBOSE;
  const filters = args.filter(a => !a.startsWith('-'));
  const say = (...a) => { if (verbose) console.log(...a); };
  const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js')).sort()
    .filter(f => !filters.length || filters.some(q => f.includes(q)));
  let pass = 0, fail = 0; const failed = [];
  for (const file of files) {
    const p0 = pass, f0 = fail;
    const name = file.replace('.test.js', '');
    const browser = await chromium.launch();
    const pages = [];
    const t = {
      name,
      browser,
      // open the game and remember the page, so its errors are checked at the end
      open: async (opts, query) => { const p = await H.open(browser, opts, query, parseInt(file, 10) <= 36 && !file.startsWith('29-')); pages.push(p); return p; },
      ok(cond, msg) { if (cond) { pass++; say('  ✓ ' + msg); } else { fail++; failed.push(`${name}: ${msg}`); console.log(`  ✗ ${name}: ${msg}`); } },
      eq(got, want, msg) { const g = JSON.stringify(got), w = JSON.stringify(want); this.ok(g === w, `${msg}${g === w ? '' : ` (got ${g}, want ${w})`}`); },
      log: (...a) => say('    ' + a.join(' ')),
    };
    say(`\n▶ ${name}`);
    const t0 = Date.now();
    try { await require(path.join(__dirname, file))(t, H); }
    catch (e) { fail++; failed.push(`${name}: crashed: ${e.message.split('\n')[0]}`); console.log(`  ✗ ${name} crashed: ` + e.stack); }
    for (const p of pages) t.ok(p.errs.length === 0, `no page errors${p.errs.length ? ':\n      ' + p.errs.join('\n      ') : ''}`);
    await browser.close();
    console.log(`${fail > f0 ? '✗' : '✓'} ${name}: ${pass - p0} passed${fail > f0 ? `, ${fail - f0} failed` : ''} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  }
  console.log(`\n${pass} passed, ${fail} failed`);
  if (failed.length) console.log(failed.map(f => '  ✗ ' + f).join('\n'));
  process.exit(fail ? 1 : 0);
})();
