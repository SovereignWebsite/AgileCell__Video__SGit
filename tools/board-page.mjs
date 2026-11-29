// Write the board section of site/board/index.html from board.json (columns, work-in-progress limits, cards).
// Run after every change to board.json: node tools/board-page.mjs   (by c.sgit, keeper of this cell)
import { readFileSync, writeFileSync } from 'node:fs';
const b = JSON.parse(readFileSync('board.json', 'utf8')); const p = 'site/board/index.html';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const parts = b.columns.map((c) => {
  const cards = b.cards.filter((x) => x.column === c); const lim = (b.wip_limits || {})[c];
  const items = cards.length ? cards.map((x) => `<li>${esc(x.id)}: ${esc(x.what)}</li>`).join('') : '<li>Nothing.</li>';
  return `<h2>${esc(c)}${lim ? ` (limit ${lim})` : ''}</h2>\n<ul class="plain">${items}</ul>`;
}).join('\n');
const h = readFileSync(p, 'utf8'); const a = h.includes("<!-- board:start -->") ? h.indexOf("<!-- board:start -->") : h.indexOf("<h2>"); const z = h.indexOf("<footer>");
writeFileSync(p, h.slice(0, a) + '<!-- board:start -->\n' + parts + '\n<!-- board:end -->\n' + h.slice(z).replace(/^/, ''));
console.log('board page written:', b.cards.length, 'cards');
