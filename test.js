// node test.js — confere os textos e, depois do build, os links internos
const assert = require('assert'), fs = require('fs'), path = require('path'), { cursos, aulas, noticias } = require('./conteudo.js');
for (const c of cursos) { assert.match(c.compra, /^https:\/\/pay\.kiwify\.com\.br\/\w{7}$/); assert.match(c.preco, /^R\$ \d+(,\d\d)?$/); }
const slugs = [...aulas, ...noticias].map((x) => x.slug); assert.equal(new Set(slugs).size, slugs.length, 'slug repetido');
for (const x of [...aulas, ...noticias]) assert.match(x.slug, /^[a-z0-9-]+$/);
for (const n of noticias) { assert.ok(n.fontes.length && n.fontes.every(([, u]) => /^https:/.test(u)), n.slug + ' sem fonte'); assert.ok(!Number.isNaN(Date.parse(n.data)), n.slug); }
require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'build.js')]);
const html = fs.readdirSync(__dirname).filter((f) => f.endsWith('.html')); assert.equal(html.length, 5 + slugs.length);
for (const f of html) {
  const t = fs.readFileSync(path.join(__dirname, f), 'utf8'); assert.equal((t.match(/<h1/g) || []).length, 1, f + ': h1'); assert.ok(!/undefined|dossi/i.test(t), f);
  for (const [, u] of t.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) { if (/^(https?:|#|\.\/$)/.test(u)) continue; const [arq, id] = u.split('?')[0].split('#'); assert.ok(fs.existsSync(path.join(__dirname, arq)), `${f}: ${u}`); if (id) assert.ok(fs.readFileSync(path.join(__dirname, arq), 'utf8').includes(`id="${id}"`), `${f}: ${u}`); }
}
console.log('OK', html.length, 'páginas');
