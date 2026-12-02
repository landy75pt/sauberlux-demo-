// Prüft alle internen Links und Bilder in dist/.
import fs from 'node:fs'; import path from 'node:path';
const D = 'dist'; let bad = 0, n = 0;
for (const f of fs.readdirSync(D, { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(D, f), 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    n++; let p = path.join(D, m[1]); if (m[1].endsWith('/')) p = path.join(p, 'index.html');
    if (!fs.existsSync(p)) { bad++; console.log(f, '→', m[1]); }
  }
  if (!f.startsWith('offene-stelle/') && (html.match(/<h1/g) || []).length !== 1) { bad++; console.log(f, 'h1 count', (html.match(/<h1/g) || []).length); }
}
console.log(`${n} links checked, ${bad} problems`); process.exit(bad ? 1 : 0);
