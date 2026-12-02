// Sauberlux demo – zero-dependency static site generator.
// Usage: node src/build.mjs   (env BASE="/sauberlux-demo/" for GitHub Pages project sites, SITE="https://…" for absolute URLs)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { icon } from './icons.mjs';
import de from './content/de.mjs';
import fr from './content/fr.mjs';
import it from './content/it.mjs';
import en from './content/en.mjs';
import { impressum, datenschutz } from './content/legal.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'dist');
// RELATIVE=1 → all internal URLs relative (e.g. for hosts that serve the site under an unknown sub-path)
const RELATIVE = !!process.env.RELATIVE;
const BASE = RELATIVE ? '@@B@@/' : (process.env.BASE || '/').replace(/\/?$/, '/');
const SITE = (process.env.SITE || 'https://sauberlux-demo.onrender.com').replace(/\/$/, '');
const LANGS = [de, fr, it, en];
const VERSION = Date.now().toString(36);

const COMPANY = {
  name: 'Sauberlux GmbH', street: 'Wehntalerstrasse 102', zip: '8057', city: 'Zürich',
  email: 'info@sauberlux.ch', tel: '044 350 21 13', telIntl: '+41443502113', mob: '079 211 18 10', mobIntl: '+41792111810',
  maps: 'https://maps.app.goo.gl/7ndeVbeTyXnp1KrL9',
};

// ---------- helpers ----------
const PAGES = ['', 'dienstleistungen', 'unterhaltsreinigung', 'reinigungsdienst', 'facility-management', 'unternehmen', 'team', 'offene-stellen', 'kontakt', 'buchen', 'shop', 'app', 'my', 'impressum', 'datenschutz'];
const prefix = (L) => (L.lang === 'de' ? '' : `${L.lang}/`);
const href = (L, slug = '') => { const [sl, hash] = slug.split('#'); return BASE + prefix(L) + (sl ? `${sl}/` : '') + (hash ? '#' + hash : ''); };
const abs = (L, slug = '') => SITE + '/' + prefix(L) + (slug ? `${slug}/` : '');
const asset = (p) => `${BASE}assets/${p}?v=${VERSION}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');

const IMG_DIR = path.join(SRC, 'assets/img');
const imgFiles = fs.readdirSync(IMG_DIR);
function pic(name, alt, { sizes = '100vw', cls = '', eager = false, w = 1600, h = 1000 } = {}) {
  const widths = imgFiles.filter((f) => f.startsWith(name + '-') && /-\d+\.webp$/.test(f)).map((f) => +f.match(/-(\d+)\.webp$/)[1]).sort((a, b) => a - b);
  if (!widths.length) {
    const f = imgFiles.find((x) => x.startsWith(name + '.'));
    return `<img class="${cls}" src="${asset('img/' + f)}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  }
  const srcset = widths.map((x) => `${asset(`img/${name}-${x}.webp`)} ${x}w`).join(', ');
  const big = widths[widths.length - 1];
  return `<img class="${cls}" src="${asset(`img/${name}-${big}.webp`)}" srcset="${srcset}" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

const logoSvg = (() => {
  let s = fs.readFileSync(path.join(IMG_DIR, 'logo-white.svg'), 'utf8');
  s = s.replace(/<\?xml[^>]*>/, '').replace(/<defs>[\s\S]*?<\/defs>/, '')
    .replace(/class="cls-1"/g, 'fill="#0971b5"').replace(/class="cls-2"/g, 'fill="currentColor"').replace(/class="cls-3"/g, 'fill="#2ba8e0"')
    .replace(/\s(id|data-name)="[^"]*"/g, '')
    .replace('<svg', '<svg role="img" aria-label="Sauberlux"');
  return s.trim();
})();
const MARK = '<svg viewBox="0 0 159.53 94.34" aria-hidden="true"><polygon fill="#0971b4" points="89.53 75.56 70.46 94.34 44.76 69.02 19.05 94.34 0 75.56 25.7 50.23 44.76 31.45 63.82 50.23 89.53 75.56"/><polygon fill="#2ba7df" points="159.53 44.11 140.46 62.9 114.76 37.57 89.05 62.9 70 44.11 95.71 18.78 114.76 0 133.82 18.78 159.53 44.11"/></svg>';

const btn = (label, url, cls = 'btn--primary', ico = 'arrow') =>
  `<a class="btn ${cls}" href="${url}"><span>${label}</span>${ico ? `<span class="btn__ico">${icon(ico)}</span>` : ''}</a>`;
const eyebrow = (t) => `<p class="eyebrow">${t}</p>`;

const TEAM = [
  ['Catarina', 'spezial', 'team-catarina'], ['Cristina B.', 'spezial', 'team-cristina-b'], ['Cristina C.', 'unterhalt', 'team-cristina-c'],
  ['Daniela', 'unterhalt', 'team-daniela'], ['Duarte', 'technik', 'team-duarte'], ['Gabriela', 'unterhalt', 'team-gabriela'],
  ['Matilde', 'spezial', 'team-matilde'], ['Sandra', 'unterhalt', 'team-sandra'],
];

// Elsa-Begrüssungsvideo: src/assets/video/elsa-intro-<lang>.mp4, sonst elsa-intro.mp4 (falls vorhanden)
const VIDEO_DIR = path.join(SRC, 'assets/video');
const elsaVideo = (L) => [`elsa-intro-${L.lang}.mp4`, 'elsa-intro.mp4'].find((f) => fs.existsSync(path.join(VIDEO_DIR, f))) || '';

// Referenzen (nur Logos, keine Kundenstimmen)
const REFS = [
  ['Arztpraxis Uetikon', 'https://praxis-uetikon.ch/', 'arztpraxis-uetikon.webp'],
  ['CUTISS AG', 'https://cutiss.swiss/de/cutiss-ag/', 'cutiss.png'],
  ['AVA Gynäkologie & Geburtshilfe', 'https://www.avagyn.ch/', 'ava.svg'],
  ['Praxis am Grendelbach', '', 'praxis-grendelbach.svg'],
  ['Herzpraxen am See', 'https://amsee.ch/', 'herzpraxen-am-see.svg'],
  ['Bubblebox', 'https://bubblebox.ch/', 'bubblebox.png'],
  ['Schwager Immobilien AG', '', 'schwager-immobilien.svg'],
  ['Lake Side Kids', 'https://www.kita-lakesidekids.ch', 'lake-side-kids.webp'],
  ['MBT Schweiz', 'https://mbt-schweiz.ch/', 'mbt.svg'],
  ['Volleyballclub Wetzikon', 'https://vbc-wetzikon.ch/web/', 'vbc-wetzikon.svg'],
  ['Drawart Studio', 'https://www.drawart.ch', 'drawart.svg'],
];
const refCard = ([n, url, f], i) => {
  const inner = `<span class="pcard__logo"><img src="${asset('img/refs/' + f)}" alt="${esc(n)}" loading="lazy"></span>`;
  return url ? `<a class="pcard rv" style="--d:${(i % 6) * 50}ms" href="${url}" target="_blank" rel="noopener">${inner}</a>` : `<div class="pcard rv" style="--d:${(i % 6) * 50}ms">${inner}</div>`;
};
function refsSection(L) {
  const R = L.home.refs;
  return `<section class="sec partners" id="referenzen"><div class="wrap">
  <div class="partners__head">
    <div>${eyebrow(R.eyebrow)}<h2 class="h2 rv">${R.title}</h2><p class="rv">${R.text}</p></div>
    <div class="partners__count rv"><strong>${REFS.length}</strong><span>${R.count}</span></div>
  </div>
  <div class="partners__grid">${REFS.map(refCard).join('')}</div>
</div></section>`;
}

// ---------- layout ----------
function header(L, slug, { dark = false } = {}) {
  const c = L.common.nav;
  const svc = ['unterhaltsreinigung', 'reinigungsdienst', 'facility-management'];
  const navItems = [
    ['dienstleistungen', c.services, svc.map((s) => [s, L.home.services.items[s].t])],
    ['unternehmen', c.company, [['unternehmen#referenzen', L.home.refs.eyebrow], ['team', c.team], ['offene-stellen', c.jobs]]],
    ['shop', c.shop], ['app', c.app], ['kontakt', c.contact],
  ];
  const active = (s, subs) => (s === slug || (subs || []).some(([x]) => x === slug) ? ' aria-current="page"' : '');
  const desktop = navItems.map(([s, t, subs]) => subs
    ? `<li class="nav__item has-sub"><a href="${href(L, s)}"${active(s, subs)}>${t}</a><div class="nav__sub"><ul>${subs.map(([x, y]) => `<li><a href="${href(L, x)}">${y}${icon('arrow')}</a></li>`).join('')}</ul></div></li>`
    : `<li class="nav__item"><a href="${href(L, s)}"${active(s)}>${t}</a></li>`).join('');
  const langs = LANGS.map((X) => `<a href="${href(X, slug === '404' ? '' : slug)}" hreflang="${X.lang}" lang="${X.lang}"${X.lang === L.lang ? ' aria-current="true"' : ''}>${X.short}</a>`).join('');
  const mobile = [['', c.home], ...navItems.flatMap(([s, t, subs]) => [[s, t], ...(subs || [])]), ['buchen', c.book]]
    .map(([s, t], i) => `<li style="--i:${i}"><a href="${href(L, s)}"${s === slug ? ' aria-current="page"' : ''}>${t}</a></li>`).join('');
  return `
<a class="skip" href="#main">${L.common.skip}</a>
<header class="hdr${dark ? ' hdr--dark' : ''}" data-hdr>
  <div class="hdr__in">
    <a class="hdr__logo" href="${href(L)}" aria-label="Sauberlux – ${c.home}">${logoSvg}</a>
    <nav class="nav" aria-label="Hauptnavigation"><ul>${desktop}</ul></nav>
    <div class="hdr__end">
      <div class="lang" aria-label="${L.common.lang}">${icon('globe')}<div class="lang__list">${langs}</div></div>
      <a class="btn btn--primary btn--sm hdr__cta" href="${href(L, 'buchen')}"><span>${c.book}</span></a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mnav" data-burger><span></span><span></span><span class="sr">${L.common.menu}</span></button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" data-mnav hidden>
  <ul class="mnav__list">${mobile}</ul>
  <div class="mnav__foot"><div class="mnav__langs">${langs}</div><a href="tel:${COMPANY.telIntl}">${icon('phone')} ${COMPANY.tel}</a></div>
</div>`;
}

function footer(L) {
  const n = L.common.nav, f = L.common.footer;
  const col = (t, items) => `<div class="ftr__col"><p class="ftr__h">${t}</p><ul>${items.map(([s, x]) => `<li><a href="${href(L, s)}">${x}</a></li>`).join('')}</ul></div>`;
  return `
<footer class="ftr">
  <div class="wrap">
    <div class="ftr__top">
      <div class="ftr__brand">
        <a class="ftr__logo" href="${href(L)}">${logoSvg}</a>
        <p>${f.claim}</p>
        <p class="ftr__badge">${icon('shield')} ${f.insured}</p>
        <a class="ftr__app" href="${href(L, 'app')}">${appIcon(48)}<span><strong>${f.app.t}</strong><small>${f.app.d}</small></span></a>
        ${storeBadges(L, { cls: 'stores--sm' })}
      </div>
      ${col(f.services, [['unterhaltsreinigung', n.maintenance], ['reinigungsdienst', n.oneoff], ['facility-management', n.fm], ['buchen', n.book]])}
      ${col(f.company, [['unternehmen', n.company], ['team', n.team], ['offene-stellen', n.jobs], ['kontakt', n.contact]])}
      ${col(f.more, [['shop', 'DEIA ' + n.shop], ['app', 'My Sauberlux ' + n.app], ['impressum', n.imprint], ['datenschutz', n.privacy]])}
      <address class="ftr__col ftr__addr">
        <p class="ftr__h">${COMPANY.name}</p>
        <p>${COMPANY.street}<br>${COMPANY.zip} ${COMPANY.city}</p>
        <p><a href="tel:${COMPANY.telIntl}">T ${COMPANY.tel}</a><br><a href="tel:${COMPANY.mobIntl}">M ${COMPANY.mob}</a><br><a href="mailto:${COMPANY.email}">${COMPANY.email}</a></p>
      </address>
    </div>
    <div class="ftr__bottom">
      <p>© ${new Date().getFullYear()} ${COMPANY.name}. ${f.rights}</p>
      <p class="ftr__demo"><span class="dot"></span>${f.demo}</p>
    </div>
  </div>
</footer>`;
}

function jsonLd(L) {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    '@id': SITE + '/#business',
    name: COMPANY.name, alternateName: 'Sauberlux',
    url: abs(L), email: COMPANY.email, telephone: COMPANY.telIntl,
    image: SITE + '/assets/img/og.jpg', logo: SITE + '/assets/img/logo-white.svg',
    description: L.home.desc,
    address: { '@type': 'PostalAddress', streetAddress: COMPANY.street, postalCode: COMPANY.zip, addressLocality: COMPANY.city, addressRegion: 'ZH', addressCountry: 'CH' },
    geo: { '@type': 'GeoCoordinates', latitude: 47.4002, longitude: 8.5296 },
    areaServed: { '@type': 'AdministrativeArea', name: 'Kanton Zürich' },
    hasMap: COMPANY.maps,
    knowsLanguage: ['de', 'fr', 'it', 'en', 'pt'],
    makesOffer: ['unterhaltsreinigung', 'reinigungsdienst', 'facility-management'].map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: L.home.services.items[s].t, url: abs(L, s) } })),
  };
}

function page(L, slug, { title, desc, body, dark = false, extraLd = [] }) {
  const alts = slug === '404' ? '' : LANGS.map((X) => `<link rel="alternate" hreflang="${X.locale}" href="${abs(X, slug)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${abs(de, slug)}">`;
  const ld = [jsonLd(L), ...extraLd].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  return `<!doctype html>
<html lang="${L.locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(strip(title))}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#04233a">
<link rel="canonical" href="${abs(L, slug)}">
${alts}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Sauberlux">
<meta property="og:locale" content="${L.locale.replace('-', '_')}">
<meta property="og:title" content="${esc(strip(title))}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(L, slug)}">
<meta property="og:image" content="${SITE}/assets/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${BASE}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${BASE}assets/img/apple-touch-icon.png">
<link rel="preload" href="${BASE}assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${BASE}assets/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('css/main.css')}">
<script>document.documentElement.classList.add('js')</script>
<script src="${asset('js/main.js')}" defer></script>
${elsaVideo(L) ? `<meta name="elsa-video" content="${asset('video/' + elsaVideo(L))}">` : ''}
<script src="${asset('js/elsa-kb.js')}" defer></script>
<script src="${asset('js/elsa.js')}" defer></script>
${ld}
</head>
<body class="p-${slug || 'home'}">
${header(L, slug, { dark })}
<main id="main">
${body}
</main>
${footer(L)}
</body>
</html>`;
}

// ---------- reusable sections ----------
const pageHero = (L, { eyebrow: e, h1, lead, img, alt, actions = '' }) => `
<section class="phero${img ? ' phero--img' : ''}">
  ${img ? `<div class="phero__media">${pic(img, alt || '', { eager: true, sizes: '100vw' })}</div>` : ''}
  <div class="wrap phero__in">
    ${eyebrow(e)}
    <h1 class="h1 split">${h1}</h1>
    ${lead ? `<p class="lead rv">${lead}</p>` : ''}
    ${actions ? `<div class="actions rv">${actions}</div>` : ''}
  </div>
</section>`;

const contactBand = (L) => {
  const c = L.common.contactBand;
  return `
<section class="cband">
  <div class="wrap cband__in">
    <div class="cband__txt">${eyebrow(c.eyebrow)}<h2 class="h2 rv">${c.title}</h2><p class="rv">${c.text}</p></div>
    <div class="cband__act rv">
      ${btn(L.common.cta.quote, href(L, 'kontakt'), 'btn--light')}
      <a class="cband__tel" href="tel:${COMPANY.telIntl}">${icon('phone')}<span>${COMPANY.tel}</span></a>
      <a class="cband__tel" href="mailto:${COMPANY.email}">${icon('mail')}<span>${COMPANY.email}</span></a>
    </div>
  </div>
</section>`;
};

const SERVICE_IMG = { unterhaltsreinigung: 'living', reinigungsdienst: 'window-portrait', 'facility-management': 'fm' };
const SERVICE_ALT = {
  unterhaltsreinigung: 'Sauberlux-Mitarbeiterin reinigt ein Regal in einem hellen Wohnzimmer',
  reinigungsdienst: 'Sauberlux-Mitarbeiterin reinigt eine grosse Fensterfront mit Blick auf den Zürichsee',
  'facility-management': 'Sauberlux-Hauswart prüft eine Eingangstür in einem modernen Mehrfamilienhaus',
};
const serviceCards = (L, only) => {
  const items = L.home.services.items;
  return Object.keys(items).filter((s) => !only || only.includes(s)).map((s, i) => `
  <a class="scard rv" style="--d:${i * 90}ms" href="${href(L, s)}">
    <div class="scard__img">${pic(SERVICE_IMG[s], SERVICE_ALT[s], { sizes: '(min-width: 900px) 33vw, 100vw' })}</div>
    <div class="scard__body"><span class="scard__n">0${i + 1}</span><h3>${items[s].t}</h3><p>${items[s].d}</p><span class="scard__more">${L.common.cta.more}${icon('arrow')}</span></div>
  </a>`).join('');
};

const faqBlock = (L, faq) => `
<section class="sec faq">
  <div class="wrap wrap--narrow">
    <h2 class="h2 rv">${L.common.faq}</h2>
    <div class="faq__list">${faq.map((f) => `<details class="rv"><summary>${f.q}<span class="faq__pm">${icon('plus')}</span></summary><div class="faq__a"><p>${f.a}</p></div></details>`).join('')}</div>
  </div>
</section>`;

// ---------- pages ----------
function home(L) {
  const H = L.home;
  const plzAction = href(L, 'buchen');
  return page(L, '', {
    title: H.title, desc: H.desc, dark: true,
    body: `
<section class="hero">
  <div class="hero__media">${pic('hero-window', '', { eager: true, sizes: '100vw', w: 1417, h: 733 })}</div>
  <div class="hero__veil"></div>
  <div class="wrap hero__in">
    <p class="eyebrow eyebrow--light hero__eb">${H.hero.eyebrow}</p>
    <h1 class="hero__h1">${H.hero.h1.map((l, i) => `<span class="line"><span style="--i:${i}">${l}</span></span>`).join('')}</h1>
    <p class="hero__lead">${H.hero.lead}</p>
    <form class="plz" action="${plzAction}" method="get" data-plz>
      <label class="sr" for="hero-plz">${H.hero.plzLabel}</label>
      <span class="plz__ico">${icon('pin')}</span>
      <input id="hero-plz" name="plz" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="postal-code" placeholder="${H.hero.plzPlaceholder}" required>
      <button class="btn btn--primary" type="submit"><span>${H.hero.plzBtn}</span><span class="btn__ico">${icon('arrow')}</span></button>
    </form>
    <ul class="hero__trust">${H.hero.trust.map((t, i) => `<li>${icon(['shield', 'users', 'sparkle'][i])}${t}</li>`).join('')}</ul>
  </div>
  <div class="hero__scroll" aria-hidden="true"><span></span>${H.hero.scroll}</div>
</section>

<section class="sec intro">
  <div class="wrap">
    ${eyebrow(H.intro.eyebrow)}
    <p class="intro__text" data-words>${H.intro.text}</p>
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap">
    <div class="sechead">${eyebrow(H.services.eyebrow)}<h2 class="h2 rv">${H.services.title}</h2></div>
    <div class="scards">${serviceCards(L)}</div>
  </div>
</section>


<section class="sec steps">
  <div class="wrap steps__in">
    <div class="steps__head">${eyebrow(H.steps.eyebrow)}<h2 class="h2 rv">${H.steps.title}</h2>${btn(H.steps.cta, href(L, 'buchen'))}</div>
    <ol class="steps__list">${H.steps.items.map((s, i) => `<li class="rv" style="--d:${i * 100}ms"><span class="steps__n">${i + 1}</span><div><h3>${s.t}</h3><p>${s.d}</p></div></li>`).join('')}</ol>
  </div>
</section>

<section class="sec why">
  <div class="wrap">
    <div class="sechead">${eyebrow(H.why.eyebrow)}<h2 class="h2 rv">${H.why.title}</h2></div>
    <div class="why__grid">${H.why.items.map((x, i) => `<article class="why__item rv" style="--d:${(i % 3) * 80}ms"><span class="why__ico">${icon(x.i)}</span><h3>${x.t}</h3><p>${x.d}</p></article>`).join('')}</div>
  </div>
</section>

${refsSection(L)}

<section class="people">
  <div class="wrap">
    <div class="people__head">
      <div>${eyebrow(H.people.eyebrow)}<h2 class="h2 rv">${H.people.title}</h2></div>
      <p class="rv">${H.people.text}</p>
    </div>
  </div>
  <div class="people__strip" data-drag>
    ${TEAM.map(([n, r, img], i) => `<figure class="person person--strip rv" style="--d:${i * 60}ms">${pic(img, n, { sizes: '(min-width: 900px) 22vw, 60vw', w: 960, h: 1154 })}<figcaption><strong>${n}</strong><span>${L.team.roles[r]}</span></figcaption></figure>`).join('')}
  </div>
  <div class="wrap people__foot">
    <figure class="owner rv">
      ${pic('team-carlos', 'Carlos Silva', { sizes: '72px', w: 480, h: 577, cls: 'owner__img' })}
      <blockquote><p>«${H.people.q}»</p><figcaption><span class="owner__name">${H.people.n}</span> · ${H.people.r} · <a class="link" href="${href(L, 'unternehmen')}#inhaber">${H.people.more}${icon('arrow')}</a></figcaption></blockquote>
    </figure>
    <div class="rv">${btn(H.people.cta, href(L, 'team'), 'btn--ghost')}</div>
  </div>
</section>

<section class="sec duo">
  <div class="wrap duo__grid">
    <a class="duo__card duo__card--app rv" href="${href(L, 'app')}">
      <div class="duo__txt">${appIcon(64, 'duo__appicon')}${eyebrow(H.app.eyebrow)}<h2 class="h3">${H.app.title}</h2><p>${H.app.text}</p>${storeBadges(L, { link: false, cls: 'stores--sm' })}</div>
      <div class="duo__visual">${phoneMock(L, 'mini')}</div>
    </a>
    <a class="duo__card duo__card--shop rv" style="--d:100ms" href="${href(L, 'shop')}">
      <div class="duo__txt">${eyebrow(H.shop.eyebrow)}<h2 class="h3">${H.shop.title}</h2><p>${H.shop.text}</p><span class="link">${H.shop.cta}${icon('arrow')}</span></div>
      <div class="duo__visual duo__bottles">${['allzweck', 'glas', 'fett', 'bad'].map((k, i) => `<img src="${asset(`img/deia-${k}.webp`)}" alt="" loading="lazy" width="384" height="905" style="--i:${i}">`).join('')}</div>
    </a>
  </div>
</section>

<section class="referral">
  <div class="wrap referral__in rv">
    <div class="referral__badge" aria-hidden="true"><span><small>CHF</small>50</span></div>
    <div class="referral__txt">${eyebrow(H.referral.eyebrow)}<h2 class="h2">${H.referral.title}</h2><p>${H.referral.text}</p><p class="small">${H.referral.fine}</p></div>
    ${btn(H.referral.cta, href(L, 'kontakt') + '?topic=ref#form', 'btn--light')}
  </div>
</section>

<section class="sec jobs-teaser">
  <div class="wrap jt">
    <div class="jt__img rv">${pic('office', 'Zwei Sauberlux-Mitarbeitende reinigen ein modernes Büro', { sizes: '(min-width: 900px) 50vw, 100vw', w: 1417, h: 798 })}</div>
    <div class="jt__txt">${eyebrow(H.jobs.eyebrow)}<h2 class="h2 rv">${H.jobs.title}</h2><p class="rv">${H.jobs.text}</p><div class="rv">${btn(H.jobs.cta, href(L, 'offene-stellen'), 'btn--ghost')}</div></div>
  </div>
</section>
${contactBand(L)}`,
  });
}

function phoneMock(L, variant = '') {
  const m = L.appPage.mock;
  return `
<div class="phone ${variant ? 'phone--' + variant : ''}" aria-hidden="true">
  <div class="phone__screen">
    <div class="phone__status"><span>9:41</span><span class="phone__notch"></span><span>●●●</span></div>
    <div class="phone__app">
      <div class="phone__top"><span class="phone__mark">${MARK}</span><span class="phone__hello">${m.hello}</span></div>
      <div class="phone__next"><small>${m.next}</small><strong>${m.when}</strong><span class="phone__team">${pic('team-catarina', '', { sizes: '28px', w: 480, h: 577 })}${pic('team-sandra', '', { sizes: '28px', w: 480, h: 577 })}<em>${m.team}</em></span></div>
      <div class="phone__plan"><small>${m.plan}</small><div class="phone__cal">${Array.from({ length: 14 }, (_, i) => `<i class="${[1, 4, 8, 11].includes(i) ? 'on' : ''}">${i + 8}</i>`).join('')}</div></div>
      <div class="phone__chat">
        <div class="bubble bubble--me"><small>${m.extra}</small>${m.extraText}</div>
        <div class="bubble bubble--elsa"><small>${icon('sparkle')} ${m.elsa}</small>${m.elsaMsg}</div>
      </div>
      <div class="phone__bar"><span>${icon('mic')}</span><span class="phone__input"></span></div>
    </div>
  </div>
</div>`;
}

function services(L) {
  const S = L.services;
  return page(L, 'dienstleistungen', {
    title: S.title, desc: S.desc,
    body: `${pageHero(L, { eyebrow: S.eyebrow, h1: S.h1, lead: S.lead, actions: btn(L.common.cta.quote, href(L, 'kontakt')) + btn(L.common.nav.book, href(L, 'buchen'), 'btn--ghost') })}
<section class="sec sec--tight"><div class="wrap"><div class="scards scards--lg">${serviceCards(L)}</div></div></section>
<section class="sec"><div class="wrap wrap--narrow">
  <h2 class="h2 rv">${S.compare.title}</h2>
  <ul class="pick">${S.compare.rows.map(([a, b, s], i) => `<li class="rv" style="--d:${i * 80}ms"><a href="${href(L, s)}"><span>${a}</span><strong>${b}</strong>${icon('arrow')}</a></li>`).join('')}</ul>
</div></section>
${contactBand(L)}`,
  });
}

function detail(L, slug) {
  const D = L.detail[slug];
  const others = Object.keys(L.home.services.items).filter((s) => s !== slug);
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: D.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  const svcLd = { '@context': 'https://schema.org', '@type': 'Service', name: L.home.services.items[slug].t, provider: { '@id': SITE + '/#business' }, areaServed: 'Zürich', description: D.desc };
  return page(L, slug, {
    title: D.title, desc: D.desc, dark: true, extraLd: [svcLd, faqLd],
    body: `${pageHero(L, { eyebrow: D.eyebrow, h1: D.h1, lead: D.lead, img: SERVICE_IMG[slug], alt: SERVICE_ALT[slug], actions: btn(L.common.cta.quote, href(L, 'kontakt') + `?topic=${slug}#form`) + (slug !== 'facility-management' ? btn(L.common.nav.book, href(L, 'buchen'), 'btn--glass') : '') })}
<section class="sec"><div class="wrap"><div class="trio">${D.intro.map((x, i) => `<div class="trio__item rv" style="--d:${i * 90}ms"><span class="trio__n">0${i + 1}</span><h2 class="h4">${x.t}</h2><p>${x.d}</p></div>`).join('')}</div></div></section>
<section class="sec subs"><div class="wrap">
  <h2 class="h2 rv">${D.subsTitle}</h2>
  <div class="subs__grid subs__grid--${D.subs.length}">${D.subs.map((x, i) => `<article class="sub rv" style="--d:${i * 80}ms"><span class="sub__ico">${icon(x.i)}</span><h3>${x.t}</h3><p>${x.d}</p></article>`).join('')}</div>
</div></section>
${faqBlock(L, D.faq)}
<section class="sec sec--tight"><div class="wrap"><h2 class="h3 rv">${L.common.otherServices}</h2><div class="scards scards--2">${serviceCards(L, others)}</div></div></section>
${contactBand(L)}`,
  });
}

function company(L) {
  const C = L.company;
  return page(L, 'unternehmen', {
    title: C.title, desc: C.desc,
    body: `${pageHero(L, { eyebrow: C.eyebrow, h1: C.h1, lead: C.lead })}
<section class="sec sec--tight"><div class="wrap story">
  <div class="story__img rv">${pic('ladder', 'Sauberlux-Mitarbeiterin reinigt ein Fenster auf einer Leiter', { sizes: '(min-width: 900px) 40vw, 100vw', w: 850, h: 1134 })}</div>
  <div class="story__txt"><h2 class="h2 rv">${C.story.title}</h2>${C.story.p.map((p) => `<p class="rv">${p}</p>`).join('')}<p class="story__culture rv">${C.culture}</p></div>
</div></section>
<section class="sec founder" id="inhaber"><div class="wrap founder__in">
  <figure class="founder__img rv">${pic('team-carlos', C.founder.n, { sizes: '(min-width: 900px) 30vw, 70vw', w: 960, h: 1154 })}</figure>
  <div class="founder__txt">
    ${eyebrow(C.founder.eyebrow)}
    <h2 class="h2 rv">${C.founder.title}</h2>
    ${C.founder.p.map((p, i) => `<p class="rv"${i === 0 ? ' data-dropcap' : ''}>${p}</p>`).join('')}
    <p class="founder__sig rv"><span class="founder__name">${C.founder.n}</span><span>${C.founder.r}</span></p>
  </div>
</div></section>
<section class="sec leaders"><div class="wrap">
  <h2 class="h2 rv">${C.leadTitle}</h2>
  <div class="leaders__grid">${C.leaders.map((p, i) => `<figure class="person person--lg rv" style="--d:${i * 100}ms">${pic(p.img, p.n, { sizes: '(min-width: 900px) 30vw, 50vw', w: 960, h: 1154 })}<figcaption><strong>${p.n}</strong><span>${p.r}</span></figcaption></figure>`).join('')}</div>
</div></section>
${refsSection(L)}
<section class="sec values"><div class="wrap">
  <h2 class="h2 rv">${C.valuesTitle}</h2>
  <div class="values__grid">${C.values.map((v, i) => `<article class="rv" style="--d:${(i % 2) * 90}ms"><span class="values__n">0${i + 1}</span><h3>${v.t}</h3><p>${v.d}</p></article>`).join('')}</div>
  <div class="center rv">${btn(C.teamCta, href(L, 'team'), 'btn--ghost')}</div>
</div></section>
${contactBand(L)}`,
  });
}


function team(L) {
  const T = L.team;
  return page(L, 'team', {
    title: T.title, desc: T.desc,
    body: `${pageHero(L, { eyebrow: T.eyebrow, h1: T.h1, lead: T.lead })}
<section class="sec sec--tight"><div class="wrap">
  <h2 class="h3 rv">${T.leadTitle}</h2>
  <div class="leaders__grid">${L.company.leaders.map((p, i) => `<figure class="person person--lg rv" style="--d:${i * 100}ms">${pic(p.img, p.n, { sizes: '(min-width: 900px) 30vw, 50vw', w: 960, h: 1154 })}<figcaption><strong>${p.n}</strong><span>${p.r}</span></figcaption></figure>`).join('')}</div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="team__head"><h2 class="h3 rv">${T.teamTitle}</h2>
    <div class="chips" role="group" data-filter>${Object.entries(T.filters).map(([k, v], i) => `<button type="button" class="chip" data-f="${k}" aria-pressed="${i === 0}">${v}</button>`).join('')}</div>
  </div>
  <div class="team__grid">${TEAM.map(([n, r, img], i) => `<figure class="person rv" data-role="${r}" style="--d:${(i % 4) * 70}ms">${pic(img, n, { sizes: '(min-width: 900px) 25vw, 50vw', w: 960, h: 1154 })}<figcaption><strong>${n}</strong><span>${T.roles[r]}</span></figcaption></figure>`).join('')}</div>
  <p class="small center">${T.note}</p>
</div></section>
<section class="sec sec--tight"><div class="wrap join rv"><h2 class="h3">${T.join.title}</h2>${btn(T.join.cta, href(L, 'offene-stellen'))}</div></section>`,
  });
}

function jobs(L) {
  const J = L.jobs;
  const mail = (s) => `mailto:${COMPANY.email}?subject=${encodeURIComponent(s)}`;
  const ld = J.list.map((j) => ({ '@context': 'https://schema.org', '@type': 'JobPosting', title: j.t, description: j.d, datePosted: '2026-12-01', employmentType: 'FULL_TIME', hiringOrganization: { '@type': 'Organization', name: COMPANY.name, sameAs: SITE }, jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', streetAddress: COMPANY.street, postalCode: COMPANY.zip, addressLocality: COMPANY.city, addressCountry: 'CH' } } }));
  return page(L, 'offene-stellen', {
    title: J.title, desc: J.desc, extraLd: ld,
    body: `${pageHero(L, { eyebrow: J.eyebrow, h1: J.h1, lead: J.lead })}
<section class="sec sec--tight"><div class="wrap"><div class="trio">${J.values.map((x, i) => `<div class="trio__item rv" style="--d:${i * 90}ms"><span class="sub__ico">${icon(x.i)}</span><h2 class="h4">${x.t}</h2><p>${x.d}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap wrap--narrow">
  <h2 class="h2 rv">${J.listTitle}</h2>
  <ul class="joblist">${J.list.map((j, i) => `<li class="rv" style="--d:${i * 80}ms"><div><span class="tag">${j.type}</span><h3>${j.t}</h3><p>${j.d}</p></div>${btn(J.apply, mail('Bewerbung: ' + j.t), 'btn--ghost btn--sm')}</li>`).join('')}</ul>
</div></section>
<section class="sec sec--tight"><div class="wrap"><div class="openapp rv">
  <div>${eyebrow(J.open.eyebrow)}<h2 class="h2">${J.open.title}</h2><p>${J.open.text}</p></div>
  ${btn(J.open.cta, mail('Initiativbewerbung'), 'btn--light')}
</div></div></section>`,
  });
}

function contact(L) {
  const K = L.contact, F = K.form;
  return page(L, 'kontakt', {
    title: K.title, desc: K.desc,
    body: `${pageHero(L, { eyebrow: K.eyebrow, h1: K.h1, lead: K.lead })}
<section class="sec sec--tight" id="form"><div class="wrap contact">
  <form class="cform rv" data-cform data-to="${COMPANY.email}" novalidate>
    <div class="field"><label for="cf-name">${F.name}</label><input id="cf-name" name="name" autocomplete="name" required></div>
    <div class="field"><label for="cf-email">${F.email}</label><input id="cf-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label for="cf-phone">${F.phone}</label><input id="cf-phone" name="phone" type="tel" autocomplete="tel"></div>
    <div class="field"><label for="cf-topic">${F.topic}</label><select id="cf-topic" name="topic">${F.topics.map((t, i) => `<option value="${['unterhaltsreinigung', 'reinigungsdienst', 'facility-management', 'ref', 'job', 'other'][i]}">${t}</option>`).join('')}</select></div>
    <div class="field field--full" data-ref hidden><label for="cf-ref">${F.ref}</label><input id="cf-ref" name="ref"></div>
    <div class="field field--full"><label for="cf-msg">${F.msg}</label><textarea id="cf-msg" name="msg" rows="5" required></textarea></div>
    <label class="check field--full"><input type="checkbox" name="privacy" required><span>${F.privacy.replace('{privacy}', href(L, 'datenschutz'))}</span></label>
    <div class="field--full"><button class="btn btn--primary" type="submit"><span>${F.send}</span><span class="btn__ico">${icon('arrow')}</span></button></div>
    <p class="cform__ok field--full" role="status" hidden>${F.ok}</p>
  </form>
  <aside class="cinfo rv" style="--d:120ms">
    <div class="cinfo__card">
      ${MARK}
      <p class="cinfo__h">${COMPANY.name}</p>
      <ul>
        <li>${icon('pin')}<span>${COMPANY.street}<br>${COMPANY.zip} ${COMPANY.city}<br><a class="link" href="${COMPANY.maps}" target="_blank" rel="noopener">${K.route}${icon('arrow')}</a></span></li>
        <li>${icon('phone')}<span><small>${K.office}</small><a href="tel:${COMPANY.telIntl}">${COMPANY.tel}</a></span></li>
        <li>${icon('phone')}<span><small>${K.mobile}</small><a href="tel:${COMPANY.mobIntl}">${COMPANY.mob}</a></span></li>
        <li>${icon('mail')}<span><small>${K.mail}</small><a href="mailto:${COMPANY.email}">${COMPANY.email}</a></span></li>
      </ul>
    </div>
    <div class="cinfo__img">${pic('van', 'Sauberlux-Lieferwagen', { sizes: '(min-width: 900px) 30vw, 100vw', w: 800, h: 1067 })}</div>
  </aside>
</div></section>`,
  });
}

function book(L) {
  const B = L.book;
  const cfg = { rate: 38, min: 2, max: 8, locale: L.locale, t: { plzOk: B.plzOk, plzNo: B.plzNo, plzBad: B.plzBad, hours: B.hours, missing: B.missing, weekdays: B.weekdays, types: B.types } };
  return page(L, 'buchen', {
    title: B.title, desc: B.desc,
    body: `${pageHero(L, { eyebrow: B.eyebrow, h1: B.h1, lead: B.lead })}
<section class="sec sec--tight"><div class="wrap">
  <p class="notice rv">${icon('lock')} ${B.demo}</p>
  <div class="booking" data-booking='${esc(JSON.stringify(cfg))}'>
    <div class="booking__steps">
      <fieldset class="bstep rv"><legend><span>1</span>${B.s1}</legend>
        <div class="plz plz--light"><span class="plz__ico">${icon('pin')}</span><label class="sr" for="b-plz">${B.plz}</label><input id="b-plz" inputmode="numeric" maxlength="4" placeholder="8057" autocomplete="postal-code" data-b-plz></div>
        <p class="bstep__msg" data-b-plzmsg aria-live="polite"></p>
      </fieldset>
      <fieldset class="bstep rv" data-lock><legend><span>2</span>${B.s2}</legend>
        <div class="opts">${B.types.map((t, i) => `<label class="opt"><input type="radio" name="type" value="${t.k}"${i === 0 ? ' checked' : ''}><span><strong>${t.t}</strong><small>${t.d}</small></span></label>`).join('')}</div>
      </fieldset>
      <fieldset class="bstep rv" data-lock><legend><span>3</span>${B.s3}</legend>
        <div class="stepper"><button type="button" data-b-dec aria-label="−">${icon('minus')}</button><output data-b-hours>2</output><span>${B.hours}</span><button type="button" data-b-inc aria-label="+">${icon('plus')}</button></div>
        <p class="small">${B.min} · ${B.tip}</p>
      </fieldset>
      <fieldset class="bstep rv" data-lock><legend><span>4</span>${B.s4}</legend>
        <div class="days" data-b-days></div>
        <p class="small bstep__lbl">${B.blocks}</p>
        <div class="slots" data-b-slots></div>
      </fieldset>
    </div>
    <aside class="bsum">
      <div class="bsum__card">
        <p class="bsum__h">${B.summary}</p>
        <dl>
          <div><dt>${B.plz}</dt><dd data-s-plz>–</dd></div>
          <div><dt>${B.lbl.type}</dt><dd data-s-type>–</dd></div>
          <div><dt>${B.lbl.hours}</dt><dd data-s-hours>–</dd></div>
          <div><dt>${B.lbl.when}</dt><dd data-s-when>–</dd></div>
          <div><dt>${B.team}</dt><dd>${pic('team-gabriela', '', { sizes: '28px', w: 480, h: 577, cls: 'av' })}${pic('team-cristina-c', '', { sizes: '28px', w: 480, h: 577, cls: 'av' })}</dd></div>
        </dl>
        <div class="bsum__total"><span>${B.total}</span><strong data-s-total>CHF 76.00</strong></div>
        <p class="small">${B.example}</p>
        <button class="btn btn--primary btn--block" type="button" data-b-submit><span>${B.submit}</span><span class="btn__ico">${icon('arrow')}</span></button>
        <p class="bstep__msg" data-b-err aria-live="polite"></p>
      </div>
    </aside>
  </div>
  <dialog class="modal" data-b-modal><div class="modal__in">${MARK}<h2 class="h3">${B.done.t}</h2><p>${B.done.d}</p><button class="btn btn--primary" type="button" data-close><span>${B.done.close}</span></button></div></dialog>
</div></section>`,
  });
}

function shop(L) {
  const S = L.shop;
  const ld = S.products.map((p) => ({ '@context': 'https://schema.org', '@type': 'Product', name: p.n, description: p.c, brand: { '@type': 'Brand', name: 'DEIA' }, image: SITE + `/assets/img/deia-${p.k}.webp`, offers: { '@type': 'Offer', price: p.p, priceCurrency: 'CHF', availability: 'https://schema.org/PreOrder' } }));
  return page(L, 'shop', {
    title: S.title, desc: S.desc, dark: true, extraLd: ld,
    body: `
<section class="shero">
  <p class="deia-word" aria-hidden="true">DEIA</p>
  <div class="wrap shero__in">
    <div class="shero__txt">
      ${eyebrow(S.eyebrow)}
      <h1 class="h1 split">${S.h1}</h1>
      <p class="lead rv">${S.lead}</p>
      <div class="actions rv"><a class="btn btn--light" href="#notify"><span>${S.notify.btn}</span><span class="btn__ico">${icon('bell')}</span></a></div>
    </div>
    <div class="shero__bottles" role="img" aria-label="DEIA Allzweckreiniger, Glasreiniger, Fettlöser und Badreiniger">
      ${S.products.map((p, i) => `<img src="${asset(`img/deia-${p.k}.webp`)}" alt="" width="384" height="905" fetchpriority="high" style="--i:${i};--c:${p.color}">`).join('')}
    </div>
  </div>
</section>
<section class="sec"><div class="wrap">
  <div class="products">${S.products.map((p, i) => `
    <article class="product rv" style="--c:${p.color};--d:${i * 90}ms">
      <div class="product__img"><span class="product__badge">${S.soonBadge}</span><img src="${asset(`img/deia-${p.k}.webp`)}" alt="${esc(p.n)}, ${S.size}" width="384" height="905" loading="lazy"></div>
      <div class="product__body">
        <h2 class="product__n">${p.n}</h2>
        <p class="product__c">${p.c}</p>
        <ul>${p.f.map((f) => `<li>${icon('check')}${f}</li>`).join('')}</ul>
        <div class="product__foot"><div><span class="product__p">CHF ${p.p}</span><small>${S.size} · ${S.price}</small></div>
        <button class="btn btn--sm btn--disabled" type="button" disabled aria-disabled="true"><span>${S.buy}</span></button></div>
      </div>
    </article>`).join('')}
  </div>
</div></section>
<section class="sec sec--tight"><div class="wrap dstory">
  <div><h2 class="h2 rv">${S.story.title}</h2><p class="rv">${S.story.p}</p></div>
  <form class="notify rv" id="notify" data-notify>
    <p class="notify__t">${S.notify.title}</p>
    <div class="notify__row"><label class="sr" for="n-mail">${S.notify.ph}</label><input id="n-mail" type="email" required placeholder="${S.notify.ph}" autocomplete="email"><button class="btn btn--primary" type="submit"><span>${S.notify.btn}</span></button></div>
    <p class="small notify__ok" role="status" hidden>${S.notify.ok}</p>
  </form>
</div></section>`,
  });
}

// App-Store-/Google-Play-Knöpfe. Solange die App nicht live ist: «bald verfügbar», Link auf die App-Seite.
// Sobald live: STORE_URLS ausfüllen, dann zeigen die Knöpfe direkt in die Stores.
const STORE_URLS = { apple: '', google: '' };
function storeBadges(L, { link = true, cls = '' } = {}) {
  const A = L.appPage;
  return `<div class="stores ${cls}">${['apple', 'google'].map((k) => {
    const live = !!STORE_URLS[k];
    const inner = `${icon(k === 'apple' ? 'apple' : 'play')}<span><small>${k === 'apple' ? A.store.pre : A.store.preG}</small>${A.store[k]}</span>${live ? '' : `<em>${L.common.soon}</em>`}`;
    if (live) return `<a class="store" href="${STORE_URLS[k]}" target="_blank" rel="noopener">${inner}</a>`;
    return link ? `<a class="store" href="${href(L, 'app')}#download">${inner}</a>` : `<span class="store">${inner}</span>`;
  }).join('')}</div>`;
}
const appIcon = (size = 64, cls = '') => `<img class="appicon ${cls}" src="${asset('img/app-icon.svg')}" alt="My Sauberlux App-Icon" width="${size}" height="${size}" loading="lazy">`;

// My Sauberlux – klickbarer Prototyp (Startseite: Stammkunde / Neue Buchung)
function myProto(L) {
  const M = L.my || de.my; // fallback until translated
  const svg = (inner) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const cfg = {
    t: M, types: L.book.types, weekdays: L.book.weekdays, locale: L.locale, rate: 38,
    team: [{ n: 'Gabriela', img: asset('img/team-gabriela-480.webp') }, { n: 'Sandra', img: asset('img/team-sandra-480.webp') }],
    elsa: asset('img/elsa-160.webp'), logo: logoSvg, mark: MARK,
    icons: {
      back: svg('<path d="M15 18l-6-6 6-6"/>'), arrow: svg('<path d="M9 6l6 6-6 6"/>'), user: icon('users'), plus: icon('plus'),
      cal: icon('calendar'), x: svg('<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'), sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
      key: icon('key'), check: svg('<circle cx="12" cy="12" r="10"/><path d="M8 12.5l2.5 2.5L16 9.5"/>'),
    },
  };
  return page(L, 'my', {
    title: M.title, desc: M.desc,
    body: `
<section class="myp">
  <div class="wrap myp__in">
    <div class="myp__txt">
      ${eyebrow(M.pageEyebrow)}
      <h1 class="h1 split">${M.pageTitle}</h1>
      <p class="lead rv">${M.pageLead}</p>
      <ul class="myp__list rv">
        <li>${icon('users')}<span><strong>${M.start.existing}</strong>${M.start.existingSub}</span></li>
        <li>${icon('plus')}<span><strong>${M.start.fresh}</strong>${M.start.freshSub}</span></li>
      </ul>
    </div>
    <div class="myp__phone"><div class="myp__frame"><div class="myp__notch"></div><div class="mya" data-mya='${esc(JSON.stringify(cfg))}'></div></div></div>
  </div>
</section>
<script src="${asset('js/my.js')}" defer></script>`,
  });
}

function appPage(L) {
  const A = L.appPage;
  const m = A.mock;
  return page(L, 'app', {
    title: A.title, desc: A.desc, dark: true,
    body: `
<section class="ahero">
  <div class="wrap ahero__in">
    <div class="ahero__txt">
      <div class="appid rv">${appIcon(72)}<div><strong>${A.download.name}</strong><span>${A.download.by}</span></div></div>
      ${eyebrow(A.eyebrow).replace('eyebrow', 'eyebrow eyebrow--light')}
      <h1 class="h1 split">${A.h1}</h1>
      <p class="lead rv">${A.lead}</p>
      <div class="rv">${storeBadges(L, { link: false })}</div>
      <a class="btn btn--light rv" style="margin-top:22px" href="${href(L, 'my')}"><span>${A.tryProto}</span><span class="btn__ico">${icon('arrow')}</span></a>
      <button class="elsa-launch" type="button" data-elsa-open hidden></button>
    </div>
    <div class="ahero__phones">
      ${phoneMock(L)}
      <div class="toast toast--1">${icon('bell')}<span><strong>Sauberlux</strong>${m.remind}</span></div>
      <div class="toast toast--2">${icon('card')}<span><strong>${m.pay}</strong>${m.amount}</span></div>
    </div>
  </div>
</section>
<section class="sec"><div class="wrap">
  <div class="feat">${A.features.map((f, i) => `<article class="feat__item rv" style="--d:${(i % 3) * 80}ms"><span class="why__ico">${icon(f.i)}</span><h2 class="h4">${f.t}</h2><p>${f.d}</p></article>`).join('')}</div>
</div></section>
<section class="sec sec--tight" id="download"><div class="wrap"><div class="dl rv">
  <div class="dl__icon">${appIcon(180)}</div>
  <div class="dl__txt">${eyebrow(A.download.eyebrow)}<h2 class="h2">${A.download.title}</h2><p>${A.download.text}</p>${storeBadges(L, { link: false })}</div>
</div></div></section>
${contactBand(L)}`,
  });
}

function legal(L, slug) {
  const src = slug === 'impressum' ? impressum : datenschutz;
  const note = L.legal.note ? `<p class="notice">${L.legal.note}</p>` : '';
  return page(L, slug, {
    title: `${src.title} | Sauberlux`, desc: src.desc,
    body: `<section class="phero phero--small"><div class="wrap phero__in">${eyebrow(L.common.footer.legal)}<h1 class="h1">${src.title}</h1></div></section>
<section class="sec sec--tight"><div class="wrap wrap--narrow prose" lang="de-CH">${note}${src.html}</div></section>`,
  });
}

function notFound(L) {
  const N = L.notFound;
  return page(L, '404', {
    title: N.title, desc: N.lead,
    body: pageHero(L, { eyebrow: '404', h1: N.h1, lead: N.lead, actions: btn(N.cta, href(L)) }),
  });
}

// ---------- write ----------
fs.rmSync(OUT, { recursive: true, force: true });
const write = (rel, html) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  if (RELATIVE) {
    const up = '../'.repeat(rel.split('/').length - 1);
    html = html
      .replace(/((?:href|action)=")@@B@@\/((?:[^"#?]*\/)?)((?:[?#][^"]*)?)"/g, '$1@@B@@/$2index.html$3"')
      .replace(/url=@@B@@\/([^"]*\/)"/g, 'url=@@B@@/$1index.html"')
      .replaceAll('@@B@@/', up || './');
  }
  fs.writeFileSync(f, html);
};
for (const L of LANGS) {
  const p = prefix(L);
  write(p + 'index.html', home(L));
  write(p + 'dienstleistungen/index.html', services(L));
  for (const s of ['unterhaltsreinigung', 'reinigungsdienst', 'facility-management']) write(p + s + '/index.html', detail(L, s));
  write(p + 'unternehmen/index.html', company(L));
  write(p + 'team/index.html', team(L));
  write(p + 'offene-stellen/index.html', jobs(L));
  write(p + 'kontakt/index.html', contact(L));
  write(p + 'buchen/index.html', book(L));
  write(p + 'shop/index.html', shop(L));
  write(p + 'app/index.html', appPage(L));
  write(p + 'my/index.html', myProto(L));
  write(p + 'impressum/index.html', legal(L, 'impressum'));
  write(p + 'datenschutz/index.html', legal(L, 'datenschutz'));
}
write('404.html', notFound(de));
// Redirects for old Webflow URLs (old slug "offene-stelle")
write('offene-stelle/index.html', `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${href(de, 'offene-stellen')}"><link rel="canonical" href="${abs(de, 'offene-stellen')}">`);

// Swiss spelling guard for all German output
for (const f of fs.readdirSync(OUT, { recursive: true })) {
  if (!String(f).endsWith('.html') || /^(fr|it|en)\//.test(f)) continue;
  if (fs.readFileSync(path.join(OUT, f), 'utf8').includes('ß')) throw new Error(`Eszett («ß») found in ${f} – use «ss» (Swiss German).`);
}

// static assets
fs.cpSync(path.join(SRC, 'assets'), path.join(OUT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'robots.txt'), `# Demo – bitte nicht indexieren\nUser-agent: *\nAllow: /\n`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${LANGS.flatMap((L) => PAGES.map((s) => `  <url><loc>${abs(L, s)}</loc>${LANGS.map((X) => `<xhtml:link rel="alternate" hreflang="${X.locale}" href="${abs(X, s)}"/>`).join('')}</url>`)).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
const count = fs.readdirSync(OUT, { recursive: true }).filter((f) => String(f).endsWith('.html')).length;
console.log(`Built ${count} pages → dist/ (BASE=${BASE}, SITE=${SITE})`);
