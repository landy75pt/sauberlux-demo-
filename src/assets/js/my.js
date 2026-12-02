/* My Sauberlux – clickable prototype (demo only, nothing is stored). */
(() => {
  const root = document.querySelector('[data-mya]');
  if (!root) return;
  const C = JSON.parse(root.dataset.mya);
  const T = C.t, B = T.book;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const name = (new URLSearchParams(location.search).get('name') || 'Anna').replace(/[^\p{L} '-]/gu, '').slice(0, 30) || 'Anna';
  const fmt = (d, o) => { const s = d.toLocaleDateString(C.locale, o); return s.charAt(0).toUpperCase() + s.slice(1); };
  const ico = C.icons;

  // ---- sample data: weekly cleaning, Thursdays 08:00–11:00, Gabriela & Sandra, next 2 months ----
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const first = new Date(today); first.setDate(today.getDate() + ((4 - today.getDay() + 7) % 7 || 7));
  const visits = [];
  for (let d = new Date(first); visits.length < 9; d.setDate(d.getDate() + 7)) visits.push({ date: new Date(d), from: '08:00', to: '11:00', cancelled: false });
  const team = C.team; // [{n, img}]
  let access = { kind: 0, note: '' };
  let lateFreeUsed = false;

  const stack = [];
  const screen = (html, opts = {}) => {
    root.innerHTML = `<div class="mya__screen ${opts.cls || ''}">${opts.back ? `<button class="mya__back" type="button" data-back>${ico.back}<span>${esc(T.back)}</span></button>` : ''}${html}<p class="mya__demo">${esc(T.demo)}</p></div>`;
    root.querySelector('[data-back]')?.addEventListener('click', () => { if (stack[stack.length - 1] === book && bk && bk.step > 1) { stack.pop(); bk.step--; book(); return; } stack.pop(); (stack[stack.length - 1] || start)(); });
    root.scrollTop = 0;
  };
  const go = (fn) => { stack.push(fn); fn(); };
  const teamChips = (size = 34) => `<span class="mya__team">${team.map((p) => `<img src="${p.img}" alt="${esc(p.n)}" width="${size}" height="${size}">`).join('')}<em>${team.map((p) => esc(p.n)).join(' & ')}</em></span>`;
  const visitLine = (v) => `${fmt(v.date, { weekday: 'short', day: 'numeric', month: 'short' })} · ${v.from}–${v.to}*`;

  // ---- start ----
  function start() {
    stack.length = 0; stack.push(start);
    screen(`
      <div class="mya__hero">${C.logo}<h2>${esc(T.start.hello)}</h2><p>${esc(T.start.lead)}</p></div>
      <button class="mya__choice" type="button" data-go="login"><span class="mya__ci">${ico.user}</span><span><strong>${esc(T.start.existing)}</strong><small>${esc(T.start.existingSub)}</small></span>${ico.arrow}</button>
      <button class="mya__choice mya__choice--new" type="button" data-go="book"><span class="mya__ci">${ico.plus}</span><span><strong>${esc(T.start.fresh)}</strong><small>${esc(T.start.freshSub)}</small></span>${ico.arrow}</button>`, { cls: 'mya__screen--start' });
    root.querySelector('[data-go="login"]').onclick = () => go(login);
    root.querySelector('[data-go="book"]').onclick = () => { bk = { step: 1, plz: '', ok: false, type: C.types[0].k, hours: 3, day: null, slot: null }; go(book); };
  }

  // ---- existing customer ----
  function login() {
    screen(`<h2 class="mya__h">${esc(T.login.title)}</h2><p class="mya__p">${esc(T.login.lead)}</p>
      <form class="mya__form" data-f><label>${esc(T.login.email)}<input type="email" required autocomplete="email" placeholder="name@beispiel.ch"></label>
      <button class="mya__btn" type="submit">${esc(T.login.send)}</button></form><div data-sent hidden><p class="mya__ok">${esc(T.login.sent)}</p><button class="mya__btn" type="button" data-open>${esc(T.login.demoOpen)}</button></div>`, { back: true });
    root.querySelector('[data-f]').onsubmit = (e) => { e.preventDefault(); root.querySelector('[data-f]').hidden = true; root.querySelector('[data-sent]').hidden = false; };
    root.querySelector('[data-open]').onclick = () => go(home);
  }
  function nextVisit() { return visits.find((v) => !v.cancelled); }
  function home() {
    const n = nextVisit();
    screen(`<div class="mya__top"><span class="mya__mark">${C.mark}</span><button class="mya__link" type="button" data-out>${esc(T.home.logout)}</button></div>
      <h2 class="mya__h">${esc(T.home.hi.replace('{name}', name))}</h2>
      ${n ? `<div class="mya__next"><small>${esc(T.home.next)}</small><strong>${visitLine(n)}</strong>${teamChips(30)}<small class="mya__approx">${esc(T.home.approx)}</small></div>` : ''}
      <div class="mya__grid">
        <button type="button" data-a="plan">${ico.cal}<span>${esc(T.home.plan)}</span></button>
        <button type="button" data-a="cancel">${ico.x}<span>${esc(T.home.cancel)}</span></button>
        <button type="button" data-a="away">${ico.sun}<span>${esc(T.home.away)}</span></button>
        <button type="button" data-a="access">${ico.key}<span>${esc(T.home.access)}</span></button>
      </div>
      <button class="mya__elsa" type="button" data-elsa><img src="${C.elsa}" alt="" width="44" height="44"><span>${esc(T.home.elsa)}</span>${ico.arrow}</button>`);
    root.querySelector('[data-out]').onclick = start;
    root.querySelector('[data-a="plan"]').onclick = () => go(plan);
    root.querySelector('[data-a="cancel"]').onclick = () => go(cancel);
    root.querySelector('[data-a="away"]').onclick = () => go(away);
    root.querySelector('[data-a="access"]').onclick = () => go(accessScreen);
    root.querySelector('[data-elsa]').onclick = () => document.querySelector('.elsa-fab')?.click();
  }
  function plan() {
    let month = '';
    const rows = visits.map((v) => {
      const m = fmt(v.date, { month: 'long', year: 'numeric' });
      const head = m !== month ? `<li class="mya__month">${esc((month = m))}</li>` : '';
      return `${head}<li class="${v.cancelled ? 'is-off' : ''}"><span>${visitLine(v)}</span>${v.cancelled ? `<em>${esc(T.cancel.cancelled)}</em>` : teamChips(24)}</li>`;
    }).join('');
    screen(`<h2 class="mya__h">${esc(T.home.planTitle)}</h2><ul class="mya__plan">${rows}</ul><p class="mya__small">${esc(T.home.approx)}</p>`, { back: true });
  }
  function cancel() {
    const open = visits.filter((v) => !v.cancelled);
    screen(`<h2 class="mya__h">${esc(T.cancel.title)}</h2><p class="mya__p">${esc(T.cancel.choose)}</p>
      <div class="mya__opts" data-v>${open.slice(0, 5).map((v, i) => `<label class="mya__opt"><input type="radio" name="v" value="${visits.indexOf(v)}"${i === 0 ? ' checked' : ''}><span>${visitLine(v)}</span></label>`).join('')}</div>
      <label class="mya__label">${esc(T.cancel.reason)}<select data-r>${T.cancel.reasons.map((r, i) => `<option value="${i}">${esc(r)}</option>`).join('')}</select></label>
      <p class="mya__rule" data-rule></p><button class="mya__btn mya__btn--warn" type="button" data-c>${esc(T.cancel.confirm)}</button><p class="mya__ok" data-done hidden>${esc(T.cancel.done)}</p>`, { back: true });
    const rule = root.querySelector('[data-rule]');
    const upd = () => { const v = visits[+root.querySelector('input[name="v"]:checked').value]; const hrs = (v.date - Date.now()) / 36e5 + 8; rule.textContent = hrs >= 48 ? T.cancel.free : T.cancel.late; rule.classList.toggle('is-late', hrs < 48); };
    root.querySelectorAll('input[name="v"]').forEach((r) => (r.onchange = upd)); upd();
    root.querySelector('[data-c]').onclick = () => { visits[+root.querySelector('input[name="v"]:checked').value].cancelled = true; root.querySelector('[data-done]').hidden = false; root.querySelector('[data-c]').disabled = true; };
  }
  function away() {
    const iso = (d) => d.toISOString().slice(0, 10);
    const a = new Date(first); const b = new Date(first); b.setDate(b.getDate() + 13);
    screen(`<h2 class="mya__h">${esc(T.away.title)}</h2><p class="mya__p">${esc(T.away.lead)}</p>
      <div class="mya__two"><label class="mya__label">${esc(T.away.from)}<input type="date" data-a value="${iso(a)}"></label><label class="mya__label">${esc(T.away.to)}<input type="date" data-b value="${iso(b)}"></label></div>
      <button class="mya__btn" type="button" data-c>${esc(T.away.confirm)}</button><p class="mya__ok" data-done hidden></p>`, { back: true });
    root.querySelector('[data-c]').onclick = () => {
      const from = new Date(root.querySelector('[data-a]').value), to = new Date(root.querySelector('[data-b]').value); to.setHours(23);
      let n = 0; visits.forEach((v) => { if (!v.cancelled && v.date >= from && v.date <= to) { v.cancelled = true; n++; } });
      const d = root.querySelector('[data-done]'); d.textContent = T.away.done.replace('{n}', n); d.hidden = false;
    };
  }
  function accessScreen() {
    screen(`<h2 class="mya__h">${esc(T.access.title)}</h2><p class="mya__p">${esc(T.access.lead)}</p>
      <div class="mya__opts">${T.access.kinds.map((k, i) => `<label class="mya__opt"><input type="radio" name="k" value="${i}"${i === access.kind ? ' checked' : ''}><span>${esc(k)}</span></label>`).join('')}</div>
      <label class="mya__label">${esc(T.access.note)}<textarea rows="3" data-n>${esc(access.note)}</textarea></label>
      <button class="mya__btn" type="button" data-s>${esc(T.access.save)}</button><p class="mya__ok" data-done hidden>${esc(T.access.done)}</p>`, { back: true });
    root.querySelector('[data-s]').onclick = () => { access = { kind: +root.querySelector('input[name="k"]:checked').value, note: root.querySelector('[data-n]').value }; root.querySelector('[data-done]').hidden = false; };
  }

  // ---- new booking ----
  let bk;
  const served = (p) => { const n = +p; return (n >= 8000 && n <= 8499) || (n >= 8600 && n <= 8999); };
  function book() {
    const steps = 5;
    const bar = `<div class="mya__steps">${Array.from({ length: steps }, (_, i) => `<i class="${i < bk.step ? 'on' : ''}"></i>`).join('')}</div>`;
    const total = `CHF ${(bk.hours * C.rate).toFixed(2)}`;
    let body = '';
    if (bk.step === 1) body = `<h2 class="mya__h">${esc(B.s1)}</h2><label class="mya__label"><input inputmode="numeric" maxlength="4" placeholder="8057" data-plz value="${esc(bk.plz)}"></label><p class="mya__msg" data-m></p>`;
    if (bk.step === 2) body = `<h2 class="mya__h">${esc(B.s2)}</h2><div class="mya__opts">${C.types.map((t) => `<label class="mya__opt"><input type="radio" name="t" value="${t.k}"${t.k === bk.type ? ' checked' : ''}><span><strong>${esc(t.t)}</strong><small>${esc(t.d)}</small></span></label>`).join('')}</div>`;
    if (bk.step === 3) body = `<h2 class="mya__h">${esc(B.s3)}</h2><div class="mya__stepper"><button type="button" data-dec>−</button><output>${String(bk.hours).replace('.', ',')}</output><span>${esc(B.hours)}</span><button type="button" data-inc>+</button></div><p class="mya__total"><span>${esc(B.total)}</span><strong>${total}</strong></p><p class="mya__small">${esc(B.example)}</p>`;
    if (bk.step === 4) {
      const days = []; for (let i = 1; days.length < 12; i++) { const d = new Date(today); d.setDate(d.getDate() + i); if (d.getDay() !== 0) days.push(d); }
      const slots = []; for (let h = 7; h + bk.hours <= 18; h++) slots.push(`${String(h).padStart(2, '0')}:00`);
      body = `<h2 class="mya__h">${esc(B.s4)}</h2><div class="mya__days">${days.map((d) => `<button type="button" data-d="${d.toISOString()}" class="${bk.day && +bk.day === +d ? 'on' : ''}"><small>${esc(C.weekdays[d.getDay()])}</small><strong>${d.getDate()}</strong></button>`).join('')}</div>
        <div class="mya__slots">${slots.map((s) => `<button type="button" data-s="${s}" class="${bk.slot === s ? 'on' : ''}">${s}</button>`).join('')}</div>`;
    }
    if (bk.step === 5) body = `<h2 class="mya__h">${esc(B.s5)}</h2><form class="mya__form" data-f>
        <label>${esc(B.name)}<input required autocomplete="name"></label><label>${esc(B.email)}<input type="email" required autocomplete="email"></label>
        <label>${esc(B.phone)}<input type="tel" autocomplete="tel"></label><label>${esc(B.address)}<input autocomplete="street-address"></label>
        <div class="mya__sum"><small>${esc(B.summary)}</small><p>${esc((C.types.find((t) => t.k === bk.type) || {}).t || '')} · ${String(bk.hours).replace('.', ',')} ${esc(B.hours)}</p><p>${bk.day ? fmt(bk.day, { weekday: 'long', day: 'numeric', month: 'long' }) : ''}, ${bk.slot || ''} · ${esc(bk.plz)}</p><p class="mya__total"><span>${esc(B.total)}</span><strong>${total}</strong></p></div>
        <button class="mya__btn" type="submit">${esc(B.send)}</button></form>`;
    const canNext = (bk.step === 1 && bk.ok) || bk.step === 2 || bk.step === 3 || (bk.step === 4 && bk.day && bk.slot);
    screen(`${bar}${body}${bk.step < 5 ? `<button class="mya__btn" type="button" data-next${canNext ? '' : ' disabled'}>${esc(B.next)}</button>` : ''}`, { back: true });
    const nextBtn = root.querySelector('[data-next]');
    const nextStep = () => { bk.step++; stack.push(book); book(); };
    if (nextBtn) nextBtn.onclick = nextStep;
    if (bk.step === 1) {
      const inp = root.querySelector('[data-plz]'), m = root.querySelector('[data-m]');
      const chk = () => { inp.value = inp.value.replace(/\D/g, '').slice(0, 4); bk.plz = inp.value; bk.ok = bk.plz.length === 4 && served(bk.plz); m.textContent = bk.plz.length === 4 ? (bk.ok ? B.plzOk.replace('{plz}', bk.plz) : B.plzNo) : ''; m.className = 'mya__msg ' + (bk.ok ? 'ok' : 'bad'); nextBtn.disabled = !bk.ok; };
      inp.oninput = chk; if (bk.plz) chk(); setTimeout(() => inp.focus(), 50);
    }
    if (bk.step === 2) root.querySelectorAll('input[name="t"]').forEach((r) => (r.onchange = () => { bk.type = r.value; }));
    if (bk.step === 3) {
      root.querySelector('[data-dec]').onclick = () => { bk.hours = Math.max(2, bk.hours - 0.5); book(); };
      root.querySelector('[data-inc]').onclick = () => { bk.hours = Math.min(8, bk.hours + 0.5); book(); };
    }
    if (bk.step === 4) {
      root.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => { bk.day = new Date(b.dataset.d); book(); }));
      root.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { bk.slot = b.dataset.s; book(); }));
    }
    if (bk.step === 5) root.querySelector('[data-f]').onsubmit = (e) => { e.preventDefault(); go(booked); };
  }
  function booked() {
    screen(`<div class="mya__hero">${ico.check}<h2>${esc(B.title)}</h2><p>${esc(B.done)}</p></div><button class="mya__btn" type="button" data-home>${esc(B.again)}</button>`);
    root.querySelector('[data-home]').onclick = start;
  }
  start();
})();
