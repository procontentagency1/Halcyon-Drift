// The game is plain scripts in js/ that share one scope (see AGENTS.md, "How the files fit together").
// This checks the two rules that keep that safe:
//  1. index.html loads every js/*.js file, once, in file-name order.
//  2. Code that runs while a file loads only uses names declared in that file or an earlier one.
//     (Inside functions anything goes: by the time they run, every file has loaded.)
// Rule 2 needs the `acorn` parser (a dev dependency); without it that part is skipped.
const fs = require('fs');
const path = require('path');

module.exports = async t => {
  const root = path.resolve(__dirname, '..');
  const files = fs.readdirSync(path.join(root, 'js')).filter(f => f.endsWith('.js')).sort();
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const tags = [...html.matchAll(/<script src="js\/([^"]+)"><\/script>/g)].map(m => m[1].split("?")[0]);
  t.eq(tags, files, 'index.html loads every js/ file once, in name order');
  t.ok(!/<script src="(?!js\/)/.test(html), 'no other script files are loaded');

  let acorn;
  try { acorn = require('acorn'); } catch (e) { console.log('  ! 00-structure: load-order check skipped (acorn not installed; see AGENTS.md, Testing)'); return; }
  const declaredIn = {}, asts = {};
  files.forEach((f, i) => {
    const src = fs.readFileSync(path.join(root, 'js', f), 'utf8');
    t.ok(src.startsWith("'use strict';"), `${f} starts with 'use strict'`);
    const ast = (asts[f] = acorn.parse(src, { ecmaVersion: 'latest', locations: true }));
    for (const s of ast.body) {
      const names = s.type === 'FunctionDeclaration' || s.type === 'ClassDeclaration' ? [s.id.name]
        : s.type === 'VariableDeclaration' ? s.declarations.map(d => d.id.name) : [];
      for (const n of names) {
        if (declaredIn[n] !== undefined) t.ok(false, `${n} is declared twice (${files[declaredIn[n]]} and ${f})`);
        declaredIn[n] = i;
      }
    }
  });
  // walk load-time code; function bodies are skipped unless the function is called on the spot
  // (an IIFE) or handed to a call that may run it right away (forEach, map, …)
  const problems = [];
  files.forEach((f, i) => {
    const visit = (node, parent, key, deferred) => {
      if (!node || typeof node.type !== 'string') return;
      if (node.type === 'Identifier') {
        const isKey = parent && ((parent.type === 'MemberExpression' && key === 'property' && !parent.computed) ||
          ((parent.type === 'Property' || parent.type === 'MethodDefinition') && key === 'key' && !parent.computed));
        if (!deferred && !isKey && declaredIn[node.name] > i) problems.push(`${f}:${node.loc.start.line} uses ${node.name}, which loads later in ${files[declaredIn[node.name]]}`);
        return;
      }
      let d = deferred;
      if (/Function/.test(node.type)) d = deferred || !(parent && parent.type === 'CallExpression');
      for (const k of Object.keys(node)) {
        if (k === 'loc') continue;
        const v = node[k];
        if (Array.isArray(v)) v.forEach(x => visit(x, node, k, d));
        else if (v && typeof v.type === 'string') visit(v, node, k, d);
      }
    };
    for (const s of asts[f].body) if (s.type !== 'FunctionDeclaration') visit(s, null, null, false);
  });
  t.ok(problems.length === 0, 'load-time code only uses names from the same or earlier files' + (problems.length ? ':\n      ' + problems.join('\n      ') : ''));
};
