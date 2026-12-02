/* Elsa – virtual assistant (demo). Uses Claude through the claude.ai artifact runtime
   (claude.use("sample")). Where that runtime is not available, Elsa stays hidden. */
(() => {
  const LANG = (document.documentElement.lang || 'de').slice(0, 2);
  const T = {
    de: { open: 'Mit Elsa chatten', title: 'Elsa', sub: 'Ihre Sauberlux-Assistentin', hello: 'Grüezi! Ich bin Elsa, die digitale Assistentin von Sauberlux. Wie kann ich Ihnen helfen?', ph: 'Ihre Frage an Elsa …', send: 'Senden', close: 'Schliessen', demo: 'Demo · Elsa kann sich irren. Verbindliche Auskünfte: 044 350 21 13', err: 'Entschuldigung, gerade klappt es nicht. Versuchen Sie es bitte gleich nochmals oder rufen Sie uns an: 044 350 21 13.', busy: 'Elsa schreibt …', chips: ['Was kostet eine Reinigung?', 'Kommt immer das gleiche Team?', 'Ich ziehe um – helfen Sie mir?', 'Was ist DEIA?'] },
    fr: { open: 'Discuter avec Elsa', title: 'Elsa', sub: 'Votre assistante Sauberlux', hello: 'Bonjour ! Je suis Elsa, l’assistante numérique de Sauberlux. Comment puis-je vous aider ?', ph: 'Votre question pour Elsa …', send: 'Envoyer', close: 'Fermer', demo: 'Démo · Elsa peut se tromper. Informations fiables : 044 350 21 13', err: 'Désolée, cela ne fonctionne pas pour le moment. Réessayez dans un instant ou appelez-nous : 044 350 21 13.', busy: 'Elsa écrit …', chips: ['Combien coûte un nettoyage ?', 'Est-ce toujours la même équipe ?', 'Je déménage – pouvez-vous m’aider ?', 'Qu’est-ce que DEIA ?'] },
    it: { open: 'Chatta con Elsa', title: 'Elsa', sub: 'La vostra assistente Sauberlux', hello: 'Buongiorno! Sono Elsa, l’assistente digitale di Sauberlux. Come posso aiutarvi?', ph: 'La vostra domanda per Elsa …', send: 'Invia', close: 'Chiudi', demo: 'Demo · Elsa può sbagliare. Informazioni vincolanti: 044 350 21 13', err: 'Mi dispiace, al momento non funziona. Riprovate tra poco o chiamateci: 044 350 21 13.', busy: 'Elsa sta scrivendo …', chips: ['Quanto costa una pulizia?', 'Viene sempre lo stesso team?', 'Trasloco – potete aiutarmi?', 'Che cos’è DEIA?'] },
    en: { open: 'Chat with Elsa', title: 'Elsa', sub: 'Your Sauberlux assistant', hello: 'Hello! I’m Elsa, Sauberlux’s digital assistant. How can I help you today?', ph: 'Ask Elsa a question …', send: 'Send', close: 'Close', demo: 'Demo · Elsa can make mistakes. For binding information call 044 350 21 13', err: 'Sorry, that didn’t work just now. Please try again in a moment or call us on 044 350 21 13.', busy: 'Elsa is typing …', chips: ['How much does a cleaning cost?', 'Is it always the same team?', 'I’m moving – can you help?', 'What is DEIA?'] },
  }[LANG] || null;
  if (!T) return;

  const PAGES = {
    book: ['buchen', { de: 'Online buchen', fr: 'Réserver en ligne', it: 'Prenota online', en: 'Book online' }],
    contact: ['kontakt', { de: 'Offerte anfordern', fr: 'Demander une offre', it: 'Richiedi un’offerta', en: 'Request a quote' }],
    maintenance: ['unterhaltsreinigung', { de: 'Unterhaltsreinigung', fr: 'Nettoyage d’entretien', it: 'Pulizia di manutenzione', en: 'Regular cleaning' }],
    oneoff: ['reinigungsdienst', { de: 'Reinigungsdienst', fr: 'Nettoyage ponctuel', it: 'Pulizia puntuale', en: 'One-off cleaning' }],
    fm: ['facility-management', { de: 'Facility Management', fr: 'Facility management', it: 'Facility management', en: 'Facility management' }],
    team: ['team', { de: 'Unser Team', fr: 'Notre équipe', it: 'Il nostro team', en: 'Our team' }],
    jobs: ['offene-stellen', { de: 'Offene Stellen', fr: 'Offres d’emploi', it: 'Posti vacanti', en: 'Jobs' }],
    shop: ['shop', { de: 'DEIA Shop', fr: 'Boutique DEIA', it: 'Shop DEIA', en: 'DEIA shop' }],
    app: ['app', { de: 'App My Sauberlux', fr: 'App My Sauberlux', it: 'App My Sauberlux', en: 'My Sauberlux app' }],
  };
  // Build page URLs from the header logo link (works with absolute and relative builds)
  const home = document.querySelector('.hdr__logo')?.getAttribute('href') || './';
  const pageUrl = (slug) => home.endsWith('index.html') ? home.replace(/index\.html$/, '') + slug + '/index.html' : home + slug + '/';

  const KNOWLEDGE = `
Sauberlux GmbH – Reinigung & Facility Management, Wehntalerstrasse 102, 8057 Zürich. Tel. 044 350 21 13, Mobile 079 211 18 10, info@sauberlux.ch. Region Zürich (Kanton Zürich).
Inhaber: Carlos Silva (über 25 Jahre Unternehmer). CFO: Andreia Silva. Team: 10 Menschen, fest angestellt; Einsätze in Zweierteams; Kundschaft hat immer das gleiche, feste Team und eine feste Ansprechperson.
Die Sauberlux ist haftpflichtversichert (nie eine Deckungssumme nennen).
Leistungen:
1) Unterhaltsreinigung: regelmässig (wöchentlich, mehrmals pro Woche oder individuell) für Privathaushalte, Praxen, Büros, Gewerbeflächen. Auch vor der Öffnung, abends oder am Wochenende.
2) Reinigungsdienst (einmalig): Umzugsreinigung (übergabefertig nach Abnahmestandards der Verwaltung), Grundreinigung (intensiv), Eventreinigung (vor/nach Anlässen).
3) Facility Management: Hauswartung, Treppenhausreinigung, Kleinreparaturen, Garten und Winterdienst.
Ökologisch bewusste Produkte und Abläufe.
Online-Buchung (in dieser Demo eine Simulation): einmalige Reinigung, mindestens 2 Stunden, Beispielpreis CHF 38 pro Stunde (Beispielwert, nicht verbindlich). Für regelmässige Reinigung, Umzug und Facility Management: unverbindliche Offerte nach kurzem Gespräch.
Empfehlungsprogramm: Wird eine empfohlene Person Kundin/Kunde, erhält die empfehlende Person CHF 50 Rabatt auf einen Einsatz.
DEIA: eigene, in der Schweiz eingetragene Marke von Sauberlux, bald erhältlich (noch nicht kaufbar), 1-L-Sprays: Allzweckreiniger CHF 7.90, Glasreiniger CHF 7.90, Fettlöser CHF 8.90, Badreiniger CHF 8.90. Man kann sich auf der Shop-Seite für eine Benachrichtigung eintragen.
App «My Sauberlux» (bald im App Store und Google Play): Plan der nächsten 2 Monate, Extrawünsche per Text, Assistentin Elsa per Text oder Sprache, Erinnerung am Vortag, Bezahlen mit Karte oder TWINT.
Offene Stellen: Hauswart/in; Reinigungskraft für Privathaushalte; Reinigungskraft für Büros und Gewerbeflächen; Initiativbewerbungen willkommen (info@sauberlux.ch).`;

  const SYSTEM = `Du bist Elsa, die freundliche digitale Assistentin der Sauberlux GmbH auf deren Website (Demo-Version).
Antworte IMMER in der Sprache der letzten Nachricht der Kundin/des Kunden (Standard: ${({ de: 'Deutsch (Schweiz, «ss» statt ß)', fr: 'Französisch', it: 'Italienisch', en: 'Englisch' })[LANG]}).
Stil: warm, kurz und klar – höchstens 3–4 kurze Sätze, kein Markdown, keine Aufzählungszeichen, keine Emojis. Sie-Form (auf Französisch «vous», Italienisch «voi»).
Nutze NUR diese Fakten; erfinde keine Preise, Zeiten, Garantien oder Leistungen. Wenn du etwas nicht weisst, sag es ehrlich und verweise auf Telefon 044 350 21 13 oder die Offerte.
Du kannst nicht selbst buchen, nichts reservieren und keine Daten speichern. Zeige bei passender Gelegenheit mit dem Werkzeug show_link einen Knopf zur richtigen Seite (z. B. book für Online-Buchung, contact für eine Offerte).
Bleib beim Thema Sauberlux; bei fremden Themen lenke höflich zurück.
FAKTEN:${KNOWLEDGE}`;

  // Elsa portrait (illustration supplied by Sauberlux). Path resolved relative to this script.
  const ME = document.currentScript && document.currentScript.src;
  const IMG = (sz) => ME ? new URL('../img/elsa-' + sz + '.webp', ME).href : '';
  const avatar = (sz = 160) => '<img class="elsa-av" src="' + IMG(sz) + '" alt="" width="' + sz + '" height="' + sz + '" decoding="async">';

  const css = `
.elsa-fab{position:fixed;right:20px;bottom:20px;z-index:60;display:flex;align-items:center;gap:10px;padding:6px 18px 6px 6px;border:0;border-radius:999px;background:#fff;color:#04233a;font:650 15px/1 Manrope,system-ui,sans-serif;box-shadow:0 18px 40px -12px rgba(4,35,58,.4),0 0 0 1px rgba(13,27,38,.06);cursor:pointer;transform:translateY(120%);opacity:0;transition:transform .7s cubic-bezier(.22,1,.36,1),opacity .5s}
.elsa-fab.on{transform:none;opacity:1}.elsa-fab:hover{transform:translateY(-3px)}
.elsa-fab .elsa-av{width:52px;height:52px;border-radius:50%}
.elsa-fab .dot{position:absolute;left:44px;top:8px;width:12px;height:12px;border-radius:50%;background:#22c55e;border:2px solid #fff}
.elsa-panel{position:fixed;right:20px;bottom:20px;z-index:61;width:min(400px,calc(100vw - 24px));height:min(640px,calc(100dvh - 40px));display:flex;flex-direction:column;background:#f7f6f2;border-radius:28px;box-shadow:0 40px 90px -20px rgba(4,35,58,.5),0 0 0 1px rgba(13,27,38,.06);overflow:hidden;transform-origin:100% 100%;transform:scale(.6) translateY(30px);opacity:0;pointer-events:none;transition:transform .55s cubic-bezier(.22,1,.36,1),opacity .35s;font-family:Manrope,system-ui,sans-serif}
.elsa-panel.open{transform:none;opacity:1;pointer-events:auto}
.elsa-head{display:flex;align-items:center;gap:14px;padding:16px 16px 16px 18px;background:#04233a;color:#fff}
.elsa-head .elsa-av{width:58px;height:58px;border-radius:50%;flex:none;box-shadow:0 0 0 3px rgba(255,255,255,.15)}
.elsa-head b{display:block;font:400 26px/1 'Instrument Serif',serif}.elsa-head small{opacity:.7;font-size:13px}
.elsa-x{margin-left:auto;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer}
.elsa-log{flex:1;overflow-y:auto;padding:18px 16px 8px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}
.elsa-msg{max-width:86%;padding:11px 14px;border-radius:18px;font-size:15px;line-height:1.5;white-space:pre-wrap;animation:elsaIn .45s cubic-bezier(.22,1,.36,1)}
.elsa-msg.bot{align-self:flex-start;background:#fff;color:#0d1b26;border-bottom-left-radius:6px;box-shadow:0 2px 10px rgba(4,35,58,.06)}
.elsa-msg.me{align-self:flex-end;background:#0971b5;color:#fff;border-bottom-right-radius:6px}
.elsa-msg.busy{color:#6b7780;font-style:italic}
.elsa-links{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start}
.elsa-links a{display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;background:#04233a;color:#fff;font-size:14px;font-weight:650;text-decoration:none}
.elsa-links a::after{content:'→'}
.elsa-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 10px}
.elsa-chips button{border:0;border-radius:999px;padding:8px 12px;background:#fff;box-shadow:inset 0 0 0 1.5px rgba(13,27,38,.1);font:600 13px Manrope,sans-serif;color:#0971b5;cursor:pointer}
.elsa-form{display:flex;gap:8px;padding:10px 12px;background:#fff;border-top:1px solid rgba(13,27,38,.08)}
.elsa-form input{flex:1;min-width:0;border:0;border-radius:999px;background:#f7f6f2;padding:0 16px;height:46px;font:16px Manrope,sans-serif;outline:none}
.elsa-form input:focus{box-shadow:inset 0 0 0 2px #0971b5}
.elsa-form button{width:46px;height:46px;border-radius:50%;border:0;background:#0971b5;color:#fff;font-size:20px;cursor:pointer}
.elsa-form button:disabled{opacity:.4}
.elsa-note{padding:0 16px 10px;background:#fff;font-size:11.5px;color:#6b7780;text-align:center}
@keyframes elsaIn{from{opacity:0;transform:translateY(8px)}}
.elsa-launch{display:inline-flex;align-items:center;gap:12px;margin-top:28px;padding:6px 22px 6px 6px;border:0;border-radius:999px;background:#fff;color:#04233a;font:650 16px Manrope,sans-serif;cursor:pointer}
.elsa-launch .elsa-av{width:48px;height:48px;border-radius:50%}
@media (max-width:600px){.elsa-panel{right:0;bottom:0;width:100vw;height:100dvh;border-radius:0}.elsa-fab{right:14px;bottom:14px}.elsa-fab span.lbl{display:none}.elsa-fab{padding:6px}}
.elsa-av{display:block;object-fit:cover;background:#d9f0fa}
.talking .elsa-head .elsa-av,.talking.elsa-fab .elsa-av{animation:elsaNod 1.4s ease-in-out infinite,elsaPulse 1.4s ease-out infinite}
@keyframes elsaNod{0%,100%{transform:rotate(0) translateY(0)}30%{transform:rotate(-3deg) translateY(-1px)}60%{transform:rotate(2deg) translateY(1px)}}
@keyframes elsaPulse{0%{box-shadow:0 0 0 0 rgba(43,168,224,.7)}100%{box-shadow:0 0 0 14px rgba(43,168,224,0)}}
@media (prefers-reduced-motion:reduce){.elsa-av{animation:none!important}}`;

  const init = async () => {
    for (let i = 0; i < 25 && !(window.claude && typeof window.claude.use === 'function'); i++) await new Promise((r) => setTimeout(r, 200));
    if (!window.claude || typeof window.claude.use !== 'function') return;
    let sample = null;
    try { sample = await window.claude.use('sample'); } catch { sample = null; }
    if (!sample) return;

    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    const fab = document.createElement('button');
    fab.type = 'button'; fab.className = 'elsa-fab'; fab.setAttribute('aria-label', T.open);
    fab.innerHTML = avatar() + '<span class="dot"></span><span class="lbl"></span>';
    fab.querySelector('.lbl').textContent = T.open;
    const panel = document.createElement('section');
    panel.className = 'elsa-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', T.title);
    panel.innerHTML = `<header class="elsa-head">${avatar(160)}<div><b></b><small></small></div><button class="elsa-x" type="button">×</button></header>
      <div class="elsa-log" aria-live="polite"></div><div class="elsa-chips"></div>
      <form class="elsa-form"><input autocomplete="off" maxlength="600"><button type="submit">↑</button></form><p class="elsa-note"></p>`;
    panel.querySelector('b').textContent = T.title;
    panel.querySelector('small').textContent = T.sub;
    panel.querySelector('.elsa-x').setAttribute('aria-label', T.close);
    panel.querySelector('.elsa-note').textContent = T.demo;
    const input = panel.querySelector('input'); input.placeholder = T.ph; input.setAttribute('aria-label', T.ph);
    const sendBtn = panel.querySelector('.elsa-form button'); sendBtn.setAttribute('aria-label', T.send);
    const log = panel.querySelector('.elsa-log'), chips = panel.querySelector('.elsa-chips');
    document.body.append(fab, panel);
    requestAnimationFrame(() => setTimeout(() => fab.classList.add('on'), 900));

    const history = [];
    const bubble = (who, text) => { const d = document.createElement('div'); d.className = 'elsa-msg ' + who; d.textContent = text; log.append(d); log.scrollTop = log.scrollHeight; return d; };
    bubble('bot', T.hello);
    T.chips.forEach((c) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = () => ask(c); chips.append(b); });

    const open = () => { panel.classList.add('open'); fab.style.visibility = 'hidden'; setTimeout(() => input.focus(), 300); };
    const close = () => { panel.classList.remove('open'); fab.style.visibility = ''; };
    fab.onclick = open;
    panel.querySelector('.elsa-x').onclick = close;
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('open')) close(); });
    document.querySelectorAll('[data-elsa-open]').forEach((b) => {
      b.innerHTML = avatar() + '<span></span>'; b.querySelector('span').textContent = T.open;
      b.hidden = false; b.addEventListener('click', open);
    });

    let busy = false, ctrl = null;
    async function ask(q) {
      q = String(q || '').trim(); if (!q || busy) return;
      busy = true; sendBtn.disabled = true; chips.hidden = true; input.value = '';
      bubble('me', q);
      history.push({ role: 'user', content: q });
      const out = bubble('bot busy', T.busy);
      const links = [];
      panel.classList.add('talking'); fab.classList.add('talking');
      ctrl = new AbortController();
      const msgs = [{ role: 'user', content: SYSTEM + '\n\n---\nGespräch beginnt. Erste Nachricht der Kundschaft folgt.' }, { role: 'assistant', content: T.hello }, ...history.slice(-12)];
      try {
        const res = await sample(msgs, {
          cache: false, signal: ctrl.signal, modelTier: 'default',
          onText: ({ text }) => { if (text && text !== 'Thinking...') { out.classList.remove('busy'); out.textContent = text; log.scrollTop = log.scrollHeight; } },
          tools: [{
            name: 'show_link',
            description: 'Zeigt unter der Antwort einen Knopf zu einer Seite der Sauberlux-Website.',
            inputSchema: { type: 'object', properties: { page: { type: 'string', enum: Object.keys(PAGES) } }, required: ['page'] },
            execute: ({ page }) => { if (PAGES[page] && !links.includes(page)) links.push(page); return 'Knopf angezeigt.'; },
          }],
        });
        const text = (res && res.text || '').trim() || T.err;
        out.classList.remove('busy'); out.textContent = text;
        history.push({ role: 'assistant', content: text });
      } catch (e) {
        out.classList.remove('busy'); out.textContent = (e && e.text) ? e.text : T.err;
        history.pop();
      }
      if (links.length) {
        const wrap = document.createElement('div'); wrap.className = 'elsa-links';
        links.forEach((k) => { const a = document.createElement('a'); a.href = pageUrl(PAGES[k][0]); a.textContent = PAGES[k][1][LANG] || PAGES[k][1].de; wrap.append(a); });
        log.append(wrap);
      }
      log.scrollTop = log.scrollHeight;
      panel.classList.remove('talking'); fab.classList.remove('talking');
      busy = false; sendBtn.disabled = false; input.focus();
    }
    panel.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
