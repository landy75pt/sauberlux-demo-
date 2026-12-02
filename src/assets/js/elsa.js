/* Elsa – virtual assistant (demo). Uses Claude through the claude.ai artifact runtime
   (claude.use("sample")). Elsewhere she answers common questions offline. Intro is spoken with the browser voice. */
(() => {
  const LANG = (document.documentElement.lang || 'de').slice(0, 2);
  const T = {
    de: { intro: "Hallo, ich bin Elsa – die digitale Assistentin von Sauberlux. Ich bin kein Mensch, aber ich kann Ihnen bei vielem helfen. Und wenn Ihr Anliegen etwas Besonderes ist, filtert unser Team im Hintergrund Ihre Anfrage, weiss genau, was Sie brauchen – und hilft Ihnen so schneller weiter.", sound: "Ton ein/aus", open: 'Mit Elsa chatten', tip: 'Grüezi! Ich bin Elsa – kann ich Ihnen helfen?', title: 'Elsa', sub: 'Ihre Sauberlux-Assistentin', hello: 'Grüezi! Ich bin Elsa, die digitale Assistentin von Sauberlux. Wie kann ich Ihnen helfen?', ph: 'Ihre Frage an Elsa …', send: 'Senden', close: 'Schliessen', demo: 'Demo · Elsa kann sich irren. Verbindliche Auskünfte: 044 350 21 13', err: 'Entschuldigung, gerade klappt es nicht. Versuchen Sie es bitte gleich nochmals oder rufen Sie uns an: 044 350 21 13.', busy: 'Elsa schreibt …', chips: ['Was kostet eine Reinigung?', 'Kommt immer das gleiche Team?', 'Ich ziehe um – helfen Sie mir?', 'Was ist DEIA?'] },
    fr: { intro: "Bonjour, je suis Elsa – l’assistante numérique de Sauberlux. Je ne suis pas une personne, mais je peux vous aider pour beaucoup de choses. Et si votre demande est particulière, notre équipe en coulisses la trie, sait exactement ce dont vous avez besoin – et vous aide ainsi plus rapidement.", sound: "Son activé/désactivé", open: 'Discuter avec Elsa', tip: 'Bonjour ! Je suis Elsa – puis-je vous aider ?', title: 'Elsa', sub: 'Votre assistante Sauberlux', hello: 'Bonjour ! Je suis Elsa, l’assistante numérique de Sauberlux. Comment puis-je vous aider ?', ph: 'Votre question pour Elsa …', send: 'Envoyer', close: 'Fermer', demo: 'Démo · Elsa peut se tromper. Informations fiables : 044 350 21 13', err: 'Désolée, cela ne fonctionne pas pour le moment. Réessayez dans un instant ou appelez-nous : 044 350 21 13.', busy: 'Elsa écrit …', chips: ['Combien coûte un nettoyage ?', 'Est-ce toujours la même équipe ?', 'Je déménage – pouvez-vous m’aider ?', 'Qu’est-ce que DEIA ?'] },
    it: { intro: "Buongiorno, sono Elsa – l’assistente digitale di Sauberlux. Non sono una persona, ma posso aiutarvi in molte cose. E se la vostra richiesta è particolare, il nostro team dietro le quinte la filtra, capisce esattamente di cosa avete bisogno – e vi aiuta più rapidamente.", sound: "Audio sì/no", open: 'Chatta con Elsa', tip: 'Buongiorno! Sono Elsa – posso aiutarvi?', title: 'Elsa', sub: 'La vostra assistente Sauberlux', hello: 'Buongiorno! Sono Elsa, l’assistente digitale di Sauberlux. Come posso aiutarvi?', ph: 'La vostra domanda per Elsa …', send: 'Invia', close: 'Chiudi', demo: 'Demo · Elsa può sbagliare. Informazioni vincolanti: 044 350 21 13', err: 'Mi dispiace, al momento non funziona. Riprovate tra poco o chiamateci: 044 350 21 13.', busy: 'Elsa sta scrivendo …', chips: ['Quanto costa una pulizia?', 'Viene sempre lo stesso team?', 'Trasloco – potete aiutarmi?', 'Che cos’è DEIA?'] },
    en: { intro: "Hello, I’m Elsa – Sauberlux’s digital assistant. I’m not a human, but I can help you with a lot. And if your request is something special, our team behind the scenes filters it, knows exactly what you need – and gets you help faster.", sound: "Sound on/off", open: 'Chat with Elsa', tip: 'Hi! I’m Elsa – can I help you?', title: 'Elsa', sub: 'Your Sauberlux assistant', hello: 'Hello! I’m Elsa, Sauberlux’s digital assistant. How can I help you today?', ph: 'Ask Elsa a question …', send: 'Send', close: 'Close', demo: 'Demo · Elsa can make mistakes. For binding information call 044 350 21 13', err: 'Sorry, that didn’t work just now. Please try again in a moment or call us on 044 350 21 13.', busy: 'Elsa is typing …', chips: ['How much does a cleaning cost?', 'Is it always the same team?', 'I’m moving – can you help?', 'What is DEIA?'] },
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
Inhaber: Carlos Silva (über 25 Jahre Unternehmer). CFO: Andreia Silva. Team: fest angestellt; Einsätze in Zweierteams; Kundschaft hat immer das gleiche, feste Team und eine feste Ansprechperson.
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
  // Talking face: layered frames, each clipped to its region (mouth / eyes / brows) so they combine.
  const FR = ['base', 'brow', 'm0', 'm1', 'm2', 'blink'];
  const frameUrl = (n) => ME ? new URL('../img/elsa-f-' + n + '.webp', ME).href : '';
  const face = (cls) => '<div class="elsa-face ' + cls + '">' + FR.map((n) => '<img class="f-' + n + '" data-f="' + n + '" src="' + frameUrl(n) + '" alt="" decoding="async">').join('') + '</div>';
  function animator(root) {
    const im = {}; root.querySelectorAll('[data-f]').forEach((i) => { im[i.dataset.f] = i; });
    let talking = false, tTalk = 0, tBrow = 0;
    const mouth = (n) => ['m0', 'm1', 'm2'].forEach((k) => im[k].classList.toggle('on', k === n));
    const blink = () => { im.blink.classList.add('on'); setTimeout(() => im.blink.classList.remove('on'), 140); };
    (function loop() { setTimeout(() => { blink(); if (Math.random() < 0.18) setTimeout(blink, 300); loop(); }, 2300 + Math.random() * 3200); })();
    const step = () => { if (!talking) return; const r = Math.random(); mouth(r < 0.36 ? 'm2' : r < 0.68 ? 'm1' : r < 0.84 ? 'm0' : null); tTalk = setTimeout(step, 80 + Math.random() * 100); };
    const brow = () => { im.brow.classList.add('on'); setTimeout(() => im.brow.classList.remove('on'), 420 + Math.random() * 300); };
    return {
      start() { if (talking) return; talking = true; step(); tBrow = setInterval(() => { if (Math.random() < 0.55) brow(); }, 2000); setTimeout(brow, 250); },
      stop() { talking = false; clearTimeout(tTalk); clearInterval(tBrow); mouth(null); im.brow.classList.remove('on'); },
      word(w) { mouth(Math.random() < 0.6 ? 'm2' : 'm1'); if (/[!?]$/.test(w || '')) brow(); },
    };
  }

  const css = `
.elsa-fab{position:fixed;right:20px;bottom:20px;z-index:60;display:flex;align-items:center;gap:10px;padding:6px 18px 6px 6px;border:0;border-radius:999px;background:#fff;color:#04233a;font:650 15px/1 Manrope,system-ui,sans-serif;box-shadow:0 18px 40px -12px rgba(4,35,58,.4),0 0 0 1px rgba(13,27,38,.06);cursor:pointer;transform:translateY(120%);opacity:0;transition:transform .7s cubic-bezier(.22,1,.36,1),opacity .5s}
.elsa-fab.on{transform:none;opacity:1}.elsa-fab:hover{transform:translateY(-3px)}
.elsa-fab .elsa-av{width:52px;height:52px;border-radius:50%}
.elsa-fab .dot{position:absolute;left:44px;top:8px;width:12px;height:12px;border-radius:50%;background:#22c55e;border:2px solid #fff}
.elsa-panel{position:fixed;right:20px;bottom:20px;z-index:61;width:min(400px,calc(100vw - 24px));height:min(640px,calc(100dvh - 40px));display:flex;flex-direction:column;background:#f7f6f2;border-radius:28px;box-shadow:0 40px 90px -20px rgba(4,35,58,.5),0 0 0 1px rgba(13,27,38,.06);overflow:hidden;transform-origin:100% 100%;transform:scale(.6) translateY(30px);opacity:0;pointer-events:none;transition:transform .55s cubic-bezier(.22,1,.36,1),opacity .35s;font-family:Manrope,system-ui,sans-serif}
.elsa-panel.open{transform:none;opacity:1;pointer-events:auto}
.elsa-head{display:flex;align-items:center;gap:14px;padding:16px 16px 16px 18px;background:#04233a;color:#fff}
.elsa-face{position:relative;border-radius:50%;overflow:hidden;background:#d9f0fa;flex:none}
.elsa-face img{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0}
.elsa-face .f-base{position:relative;opacity:1}
.elsa-face img.on{opacity:1}
.elsa-face .f-m0,.elsa-face .f-m1,.elsa-face .f-m2{clip-path:inset(54% 28% 21% 30%)}
.elsa-face .f-blink{clip-path:inset(33% 29% 47% 34%)}
.elsa-face .f-brow{clip-path:inset(26% 21% 53% 27%)}
.elsa-face--sm{width:58px;height:58px;box-shadow:0 0 0 3px rgba(255,255,255,.15)}
.elsa-face--xl{position:relative;z-index:1;width:100%;height:100%;box-shadow:0 0 0 5px #fff,0 24px 50px -18px rgba(4,35,58,.55);animation:elsaBreath 6s ease-in-out infinite}
.elsa-head b{display:block;font:400 26px/1 'Instrument Serif',serif}.elsa-head small{opacity:.7;font-size:13px}
.elsa-x{width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer}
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
.elsa-intro{display:flex;flex-direction:column;align-items:center;gap:12px;padding:10px 4px 6px;animation:elsaIn .6s cubic-bezier(.22,1,.36,1)}
.elsa-intro__av{position:relative;width:min(250px,64vw);aspect-ratio:1;margin-top:6px}
.elsa-intro .ring{position:absolute;inset:0;border-radius:50%;border:2px solid #2ba8e0;opacity:0}
.elsa-intro.talking .ring{animation:elsaRing 1.8s ease-out infinite}.elsa-intro.talking .ring.r2{animation-delay:.9s}
.elsa-intro.talking .elsa-face--xl{animation:elsaNod 2.4s ease-in-out infinite}
.elsa-intro__name{margin:0;font:700 12px/1 Manrope,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#0971b5}
.elsa-intro__txt{margin:0;min-height:7.5em;padding:14px 16px;border-radius:18px;background:#fff;color:#0d1b26;font-size:15px;line-height:1.55;box-shadow:0 2px 10px rgba(4,35,58,.06)}
@keyframes elsaRing{0%{transform:scale(1);opacity:.75}100%{transform:scale(1.32);opacity:0}}
@keyframes elsaBreath{50%{transform:scale(1.025)}}
.elsa-snd{margin-left:auto}.elsa-snd+.elsa-close{margin-left:6px}.elsa-snd svg{display:block;margin:auto}
.elsa-tip{position:fixed;right:20px;bottom:92px;z-index:60;max-width:250px;padding:12px 16px;border:0;border-radius:18px 18px 4px 18px;background:#fff;color:#0d1b26;font:600 14px/1.4 Manrope,system-ui,sans-serif;text-align:left;box-shadow:0 18px 40px -14px rgba(4,35,58,.45),0 0 0 1px rgba(13,27,38,.06);cursor:pointer;opacity:0;transform:translateY(10px) scale(.95);transform-origin:100% 100%;pointer-events:none;transition:opacity .5s,transform .6s cubic-bezier(.22,1,.36,1)}.elsa-tip.on{opacity:1;transform:none;pointer-events:auto}
@media (max-width:600px){.elsa-tip{right:14px;bottom:84px}.elsa-panel{right:0;bottom:0;width:100vw;height:100dvh;border-radius:0}.elsa-fab{right:14px;bottom:14px}.elsa-fab span.lbl{display:none}.elsa-fab{padding:6px}}
.elsa-av{display:block;object-fit:cover;background:#d9f0fa}
.talking .elsa-head .elsa-face,.talking.elsa-fab .elsa-av{animation:elsaPulse 1.4s ease-out infinite}
@keyframes elsaNod{0%,100%{transform:rotate(0) translateY(0)}30%{transform:rotate(-1.6deg) translateY(-1px)}60%{transform:rotate(1.2deg) translateY(1px)}}
@keyframes elsaPulse{0%{box-shadow:0 0 0 0 rgba(43,168,224,.7)}100%{box-shadow:0 0 0 14px rgba(43,168,224,0)}}
@media (prefers-reduced-motion:reduce){.elsa-av{animation:none!important}}`;

  // Offline answers (used where Claude is not available, e.g. on GitHub Pages)
  const FAQ = [
    { k: /preis|kost|tarif|prix|co[uû]t|combien|prezz|cost|price|how much|chf/i, l: ['book', 'contact'], a: {
      de: 'Eine einmalige Reinigung planen Sie online ab 2 Stunden – als Beispielpreis rechnen wir mit CHF 38 pro Stunde. Für regelmässige Reinigung, Umzug oder Facility Management erstellen wir Ihnen gerne eine unverbindliche Offerte.',
      fr: 'Un nettoyage ponctuel se réserve en ligne dès 2 heures – à titre d’exemple, CHF 38 de l’heure. Pour un nettoyage régulier, un déménagement ou le facility management, nous vous établissons volontiers une offre sans engagement.',
      it: 'Una pulizia singola si prenota online a partire da 2 ore – come prezzo indicativo CHF 38 all’ora. Per pulizie regolari, traslochi o facility management vi prepariamo volentieri un’offerta senza impegno.',
      en: 'You can book a one-off cleaning online from 2 hours – as an example price, CHF 38 per hour. For regular cleaning, moving or facility management we’re happy to prepare a free, no-obligation quote.' } },
    { k: /team|gleich|same|même|meme|stesso|wer kommt|personal|mitarbeit/i, l: ['team'], a: {
      de: 'Ja – bei Sauberlux kommt immer Ihr festes Team, fest angestellt und eingespielt. Wir arbeiten in Zweierteams, und Sie haben eine feste Ansprechperson.',
      fr: 'Oui – chez Sauberlux, c’est toujours votre équipe attitrée qui vient, employée fixe et bien rodée. Nous travaillons en binôme et vous avez un interlocuteur fixe.',
      it: 'Sì – da Sauberlux viene sempre il vostro team fisso, assunto e affiatato. Lavoriamo in coppia e avete un unico referente.',
      en: 'Yes – with Sauberlux it’s always your own fixed team, permanently employed and well-practised. We work in pairs, and you have one fixed contact person.' } },
    { k: /umzug|zügel|zuegel|déménag|demenag|traslo|mov|übergabe|abnahme/i, l: ['oneoff', 'contact'], a: {
      de: 'Sehr gerne! Unsere Umzugsreinigung ist übergabefertig nach den Abnahmestandards der Verwaltung. Melden Sie sich am besten, sobald Ihr Übergabetermin feststeht – besonders Monatsenden sind gefragt.',
      fr: 'Avec plaisir ! Notre nettoyage de fin de bail est prêt pour la remise selon les standards de la gérance. Contactez-nous dès que la date de remise est fixée – les fins de mois sont très demandées.',
      it: 'Con piacere! La nostra pulizia di trasloco è pronta per la consegna secondo gli standard dell’amministrazione. Contattateci appena conoscete la data di consegna – i fine mese sono molto richiesti.',
      en: 'Gladly! Our move-out cleaning is handover-ready to the property manager’s inspection standards. Get in touch as soon as your handover date is set – month-ends book up quickly.' } },
    { k: /deia|shop|produkt|produit|prodott|product|spray|reiniger/i, l: ['shop'], a: {
      de: 'DEIA ist unsere eigene, in der Schweiz eingetragene Marke: Allzweckreiniger und Glasreiniger (je CHF 7.90), Fettlöser und Badreiniger (je CHF 8.90), jeweils 1 Liter. Bald erhältlich – im Shop können Sie sich benachrichtigen lassen.',
      fr: 'DEIA est notre propre marque, déposée en Suisse : nettoyant multi-usages et nettoyant vitres (CHF 7.90 chacun), dégraissant et nettoyant salle de bain (CHF 8.90 chacun), en 1 litre. Bientôt disponible – inscrivez-vous dans la boutique pour être averti.',
      it: 'DEIA è il nostro marchio, registrato in Svizzera: detergente multiuso e per vetri (CHF 7.90 ciascuno), sgrassatore e detergente bagno (CHF 8.90 ciascuno), da 1 litro. Presto disponibile – nello shop potete chiedere di essere avvisati.',
      en: 'DEIA is our own Swiss-registered brand: all-purpose and glass cleaner (CHF 7.90 each), degreaser and bathroom cleaner (CHF 8.90 each), all 1 litre. Coming soon – sign up in the shop to be notified.' } },
    { k: /app|handy|natel|iphone|android|twint|karte|carte|carta|card/i, l: ['app'], a: {
      de: 'Bald gibt es die App «My Sauberlux»: Ihr Reinigungsplan für 2 Monate, Extrawünsche per Nachricht, ich als Assistentin, eine Erinnerung am Vortag und Bezahlen mit Karte oder TWINT.',
      fr: 'L’app « My Sauberlux » arrive bientôt : votre planning sur 2 mois, des demandes spéciales par message, moi comme assistante, un rappel la veille et le paiement par carte ou TWINT.',
      it: 'Presto arriva l’app «My Sauberlux»: il vostro piano per 2 mesi, richieste extra via messaggio, io come assistente, un promemoria il giorno prima e pagamento con carta o TWINT.',
      en: 'The “My Sauberlux” app is coming soon: your 2-month cleaning plan, extra requests by message, me as your assistant, a reminder the day before and payment by card or TWINT.' } },
    { k: /job|stelle|arbeit|bewerb|emploi|travail|candidat|lavor|candid|work|career|hiring/i, l: ['jobs'], a: {
      de: 'Wir suchen eine Hauswartin oder einen Hauswart sowie Reinigungskräfte für Privathaushalte und für Büros. Initiativbewerbungen sind jederzeit willkommen: info@sauberlux.ch.',
      fr: 'Nous recherchons un·e concierge ainsi que du personnel de nettoyage pour particuliers et pour bureaux. Les candidatures spontanées sont toujours bienvenues : info@sauberlux.ch.',
      it: 'Cerchiamo un/una custode e addetti/e alle pulizie per abitazioni private e uffici. Le candidature spontanee sono sempre benvenute: info@sauberlux.ch.',
      en: 'We’re looking for a caretaker and for cleaners for private homes and offices. Speculative applications are always welcome: info@sauberlux.ch.' } },
    { k: /versich|haftpflicht|assur|assicur|insur|schaden|dommage|danno|damage/i, l: ['contact'], a: {
      de: 'Ja, die Sauberlux ist haftpflichtversichert. Sollte doch einmal etwas passieren, sind Sie geschützt.',
      fr: 'Oui, Sauberlux est assurée en responsabilité civile. Si un incident devait survenir, vous êtes protégé.',
      it: 'Sì, Sauberlux ha un’assicurazione di responsabilità civile. Se dovesse succedere qualcosa, siete protetti.',
      en: 'Yes, Sauberlux carries liability insurance. Should anything ever happen, you’re covered.' } },
    { k: /empfehl|recommand|parrain|raccomand|consigl|refer|recommend|freund|ami|amic|friend/i, l: ['contact'], a: {
      de: 'Wird eine Person, die Sie empfohlen haben, Kundin oder Kunde bei uns, erhalten Sie CHF 50 Rabatt auf einen Ihrer nächsten Einsätze. Die neue Kundschaft nennt einfach bei der Anfrage Ihren Namen.',
      fr: 'Si une personne que vous avez recommandée devient cliente, vous recevez CHF 50 de réduction sur une prochaine intervention. Il suffit qu’elle mentionne votre nom lors de sa demande.',
      it: 'Se una persona che ci avete raccomandato diventa cliente, ricevete CHF 50 di sconto su un prossimo intervento. Basta che indichi il vostro nome nella richiesta.',
      en: 'If someone you recommend becomes a client, you get CHF 50 off one of your next visits. They simply mention your name when they get in touch.' } },
    { k: /facility|hauswart|treppen|garten|winter|schnee|concierg|jardin|neige|custod|giardin|neve|caretak|garden|snow|liegenschaft|immeuble|stabile|building/i, l: ['fm', 'contact'], a: {
      de: 'Im Facility Management übernehmen wir Hauswartung, Treppenhausreinigung, Kleinreparaturen sowie Garten und Winterdienst – alles über eine feste Ansprechperson.',
      fr: 'En facility management, nous assurons la conciergerie, le nettoyage des cages d’escalier, les petites réparations ainsi que le jardin et le service hivernal – avec un seul interlocuteur.',
      it: 'Nel facility management ci occupiamo di custodia, pulizia delle scale, piccole riparazioni, giardino e servizio invernale – con un unico referente.',
      en: 'For facility management we handle caretaking, stairwell cleaning, minor repairs, gardening and winter service – all through one fixed contact person.' } },
    { k: /region|gebiet|wo |where|où|ou |dove|zürich|zurich|zurigo|plz|npa|postleit|code postal/i, l: ['book'], a: {
      de: 'Wir sind in der Region Zürich unterwegs. Bei der Online-Buchung sehen Sie nach Eingabe Ihrer Postleitzahl sofort, ob wir zu Ihnen kommen.',
      fr: 'Nous intervenons dans la région de Zurich. Lors de la réservation en ligne, vous voyez immédiatement après avoir saisi votre code postal si nous venons chez vous.',
      it: 'Operiamo nella regione di Zurigo. Nella prenotazione online, inserendo il NPA vedete subito se veniamo da voi.',
      en: 'We work across the Zurich region. When booking online, enter your postcode and you’ll see right away whether we come to you.' } },
    { k: /kontakt|telefon|anruf|offerte|contact|devis|t[ée]l[ée]phone|appel|offert|chiam|quote|call|phone|mail/i, l: ['contact'], a: {
      de: 'Sie erreichen uns unter 044 350 21 13 oder info@sauberlux.ch – oder Sie fordern direkt eine unverbindliche Offerte an.',
      fr: 'Vous pouvez nous joindre au 044 350 21 13 ou à info@sauberlux.ch – ou demander directement une offre sans engagement.',
      it: 'Ci trovate allo 044 350 21 13 o a info@sauberlux.ch – oppure richiedete direttamente un’offerta senza impegno.',
      en: 'You can reach us on 044 350 21 13 or info@sauberlux.ch – or request a free quote straight away.' } },
  ];
  const FALLBACK = {
    de: 'Das kläre ich gerne persönlich für Sie: Rufen Sie uns an unter 044 350 21 13 oder schreiben Sie an info@sauberlux.ch. Fragen Sie mich gern auch zu Preisen, Team, Umzug, DEIA oder der App.',
    fr: 'Je vous propose d’en parler directement : appelez-nous au 044 350 21 13 ou écrivez à info@sauberlux.ch. Vous pouvez aussi me poser des questions sur les prix, l’équipe, les déménagements, DEIA ou l’app.',
    it: 'Ne parliamo volentieri di persona: chiamateci allo 044 350 21 13 o scrivete a info@sauberlux.ch. Potete chiedermi anche di prezzi, team, traslochi, DEIA o dell’app.',
    en: 'I’d be happy to have the team answer that personally: call us on 044 350 21 13 or email info@sauberlux.ch. You can also ask me about prices, our team, moving, DEIA or the app.',
  };
  const offline = (q) => {
    const hit = FAQ.find((f) => f.k.test(q));
    return hit ? { text: hit.a[LANG] || hit.a.de, links: hit.l } : { text: FALLBACK[LANG] || FALLBACK.de, links: ['contact'] };
  };

  const init = async () => {
    // Claude (claude.ai artifact runtime) is resolved in the background; Elsa shows either way.
    let sample = null;
    (async () => {
      for (let i = 0; i < 50 && !(window.claude && typeof window.claude.use === 'function'); i++) await new Promise((r) => setTimeout(r, 200));
      if (!window.claude || typeof window.claude.use !== 'function') return;
      try { sample = await window.claude.use('sample'); } catch { sample = null; }
    })();

    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    const fab = document.createElement('button');
    fab.type = 'button'; fab.className = 'elsa-fab'; fab.setAttribute('aria-label', T.open);
    fab.innerHTML = avatar() + '<span class="dot"></span><span class="lbl"></span>';
    fab.querySelector('.lbl').textContent = T.open;
    const panel = document.createElement('section');
    panel.className = 'elsa-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', T.title);
    panel.innerHTML = `<header class="elsa-head">${face('elsa-face--sm')}<div><b></b><small></small></div><button class="elsa-x elsa-snd" type="button"></button><button class="elsa-x elsa-close" type="button">×</button></header>
      <div class="elsa-log" aria-live="polite"></div><div class="elsa-chips"></div>
      <form class="elsa-form"><input autocomplete="off" maxlength="600"><button type="submit">↑</button></form><p class="elsa-note"></p>`;
    panel.querySelector('b').textContent = T.title;
    panel.querySelector('small').textContent = T.sub;
    panel.querySelector('.elsa-close').setAttribute('aria-label', T.close);
    panel.querySelector('.elsa-note').textContent = T.demo;
    const input = panel.querySelector('input'); input.placeholder = T.ph; input.setAttribute('aria-label', T.ph);
    const sendBtn = panel.querySelector('.elsa-form button'); sendBtn.setAttribute('aria-label', T.send);
    const log = panel.querySelector('.elsa-log'), chips = panel.querySelector('.elsa-chips');
    document.body.append(fab, panel);
    requestAnimationFrame(() => setTimeout(() => fab.classList.add('on'), 900));
    // Greeting bubble (once per visit)
    const tip = document.createElement('button');
    tip.type = 'button'; tip.className = 'elsa-tip'; tip.textContent = T.tip;
    document.body.append(tip);
    let seen = false; try { seen = sessionStorage.getItem('elsa-tip') === '1'; } catch {}
    if (!seen) setTimeout(() => { if (!panel.classList.contains('open')) tip.classList.add('on'); }, 3200);
    const hideTip = () => { tip.classList.remove('on'); try { sessionStorage.setItem('elsa-tip', '1'); } catch {} };
    tip.addEventListener('click', () => { hideTip(); open(); });

    const history = [];
    const bubble = (who, text) => { const d = document.createElement('div'); d.className = 'elsa-msg ' + who; d.textContent = text; log.append(d); log.scrollTop = log.scrollHeight; return d; };
    // ---- voice (browser speech synthesis) ----
    const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
    let soundOn = true; try { soundOn = localStorage.getItem('elsa-sound') !== '0'; } catch {}
    const SPK_ON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
    const SPK_OFF = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9 5 6M22 9l-5 6"/></svg>';
    const sndBtn = panel.querySelector('.elsa-snd');
    const paintSnd = () => { sndBtn.innerHTML = soundOn ? SPK_ON : SPK_OFF; sndBtn.setAttribute('aria-label', T.sound); sndBtn.setAttribute('aria-pressed', String(soundOn)); };
    if (!synth) sndBtn.hidden = true; paintSnd();
    sndBtn.onclick = () => { soundOn = !soundOn; try { localStorage.setItem('elsa-sound', soundOn ? '1' : '0'); } catch {} if (!soundOn && synth) synth.cancel(); paintSnd(); };
    const LOC = { de: ['de-CH', 'de-DE', 'de'], fr: ['fr-CH', 'fr-FR', 'fr'], it: ['it-CH', 'it-IT', 'it'], en: ['en-GB', 'en-US', 'en'] }[LANG];
    const FEM = /female|frau|anna|marlene|petra|helena|katja|vicki|amelie|audrey|marie|julie|alice|amelie|elsa|federica|paola|serena|samantha|karen|kate|susan|zira|hazel|sonia|libby/i;
    const pickVoice = () => {
      const vs = synth ? synth.getVoices() : [];
      for (const loc of LOC) {
        const c = vs.filter((v) => (v.lang || '').replace('_', '-').toLowerCase().startsWith(loc.toLowerCase()));
        if (c.length) return c.find((v) => FEM.test(v.name)) || c[0];
      }
      return null;
    };
    if (synth) { synth.getVoices(); synth.onvoiceschanged = () => synth.getVoices(); }
    const speak = (text) => new Promise((done) => {
      if (!synth || !soundOn) return done(false);
      try {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(text.replace(/–/g, ','));
        const v = pickVoice(); if (v) u.voice = v;
        u.lang = v ? v.lang : LOC[0]; u.rate = 1; u.pitch = 1.05;
        u.onboundary = (e) => { if (e.name === 'word' || e.name === undefined) talkWord(text.slice(e.charIndex, e.charIndex + (e.charLength || 12)).trim()); };
        u.onstart = () => talkStart();
        u.onend = () => { talkStop(); done(true); }; u.onerror = () => { talkStop(); done(false); };
        synth.speak(u);
      } catch { done(false); }
    });
    const stopVoice = () => { try { synth && synth.cancel(); } catch {} };

    // ---- intro: big Elsa, spoken + typed ----
    const introEl = document.createElement('div');
    introEl.className = 'elsa-intro';
    introEl.innerHTML = '<div class="elsa-intro__av"><span class="ring"></span><span class="ring r2"></span>' + face('elsa-face--xl') + '</div><p class="elsa-intro__name"></p><p class="elsa-intro__txt"></p>';
    introEl.querySelector('.elsa-intro__name').textContent = T.title + ' · ' + T.sub;
    const introTxt = introEl.querySelector('.elsa-intro__txt');
    log.append(introEl);
    const faces = [animator(panel.querySelector('.elsa-face--sm')), animator(introEl.querySelector('.elsa-face--xl'))];
    const talkStart = () => faces.forEach((f) => f.start());
    const talkStop = () => faces.forEach((f) => f.stop());
    const talkWord = (w) => faces.forEach((f) => f.word(w));
    chips.hidden = true;
    let introDone = false; try { introDone = sessionStorage.getItem('elsa-intro') === '1'; } catch {}
    if (introDone) { introTxt.textContent = T.intro; chips.hidden = false; }
    async function playIntro() {
      if (introDone) return; introDone = true; try { sessionStorage.setItem('elsa-intro', '1'); } catch {}
      introEl.classList.add('talking'); panel.classList.add('talking');
      talkStart();
      const words = T.intro.split(' '); const voice = speak(T.intro);
      const per = soundOn && synth ? 300 : 55;
      for (let i = 0; i < words.length; i++) { if (!panel.classList.contains('open')) break; introTxt.textContent += (i ? ' ' : '') + words[i]; await new Promise((r) => setTimeout(r, per)); }
      introTxt.textContent = T.intro;
      chips.hidden = false;
      await Promise.race([voice, new Promise((r) => setTimeout(r, 4000))]);
      talkStop(); introEl.classList.remove('talking'); panel.classList.remove('talking');
    }
    T.chips.forEach((c) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = () => ask(c); chips.append(b); });

    const open = () => { tip.classList.remove('on'); try { sessionStorage.setItem('elsa-tip', '1'); } catch {} panel.classList.add('open'); fab.style.visibility = 'hidden'; setTimeout(() => { playIntro(); }, 450); };
    const close = () => { stopVoice(); talkStop(); introEl.classList.remove('talking'); panel.classList.remove('open'); fab.style.visibility = ''; };
    fab.onclick = open;
    panel.querySelector('.elsa-close').onclick = close;
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('open')) close(); });
    document.querySelectorAll('[data-elsa-open]').forEach((b) => {
      b.innerHTML = avatar() + '<span></span>'; b.querySelector('span').textContent = T.open;
      b.hidden = false; b.addEventListener('click', open);
    });

    let busy = false, ctrl = null;
    async function ask(q) {
      q = String(q || '').trim(); if (!q || busy) return;
      stopVoice(); introEl.classList.remove('talking');
      busy = true; sendBtn.disabled = true; chips.hidden = true; input.value = '';
      bubble('me', q);
      history.push({ role: 'user', content: q });
      const out = bubble('bot busy', T.busy);
      const links = [];
      panel.classList.add('talking'); fab.classList.add('talking');
      talkStart();
      if (!sample) {
        const r = offline(q);
        await new Promise((res) => setTimeout(res, 500));
        out.classList.remove('busy'); out.textContent = '';
        const words = r.text.split(' ');
        for (let i = 0; i < words.length; i++) { out.textContent += (i ? ' ' : '') + words[i]; log.scrollTop = log.scrollHeight; await new Promise((res) => setTimeout(res, 28)); }
        history.push({ role: 'assistant', content: r.text });
        r.links.forEach((k) => links.push(k));
      } else {
      ctrl = new AbortController();
      const msgs =[{ role: 'user', content: SYSTEM + '\n\n---\nGespräch beginnt. Erste Nachricht der Kundschaft folgt.' }, { role: 'assistant', content: T.hello }, ...history.slice(-12)];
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
      }
      if (links.length) {
        const wrap = document.createElement('div'); wrap.className = 'elsa-links';
        links.forEach((k) => { const a = document.createElement('a'); a.href = pageUrl(PAGES[k][0]); a.textContent = PAGES[k][1][LANG] || PAGES[k][1].de; wrap.append(a); });
        log.append(wrap);
      }
      log.scrollTop = log.scrollHeight;
      if (soundOn && out.textContent && !out.classList.contains('busy')) await Promise.race([speak(out.textContent), new Promise((r) => setTimeout(r, 15000))]);
      talkStop();
      panel.classList.remove('talking'); fab.classList.remove('talking');
      busy = false; sendBtn.disabled = false; input.focus();
    }
    panel.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
