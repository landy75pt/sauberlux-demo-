// Prüft, ob alle Sprachdateien dieselben Schlüssel wie Deutsch haben.
import de from '../src/content/de.mjs';
const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? keys(v, p + k + '.') : [p + k]));
const D = keys(de);
let bad = 0;
for (const l of ['fr', 'it', 'en']) {
  const X = new Set(keys((await import(`../src/content/${l}.mjs`)).default));
  const miss = D.filter((k) => !X.has(k));
  if (miss.length) { bad++; console.log(l, 'missing:', miss.join(', ')); } else console.log(l, 'ok');
}
process.exit(bad ? 1 : 0);
