/* Sauberlux – interactions. No dependencies. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header: solid on scroll, hide on scroll down */
  const hdr = $('[data-hdr]');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('is-solid', y > 40);
    hdr.classList.toggle('is-hidden', y > 400 && y > lastY + 4 && !document.body.classList.contains('menu-open'));
    if (y < lastY - 4) hdr.classList.remove('is-hidden');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  const burger = $('[data-burger]'), mnav = $('[data-mnav]');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', open);
    document.body.classList.toggle('menu-open', open);
    if (open) { mnav.hidden = false; requestAnimationFrame(() => mnav.classList.add('is-open')); }
    else { mnav.classList.remove('is-open'); setTimeout(() => { if (!mnav.classList.contains('is-open')) mnav.hidden = true; }, 700); }
  };
  burger?.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false); });

  /* Split headings into words for a staggered reveal */
  $$('.split').forEach((el) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(' '); return; }
            const w = document.createElement('span'); w.className = 'w';
            const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
            w.append(inner); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    requestAnimationFrame(() => setTimeout(() => el.classList.add('is-in'), 60));
  });

  /* Reveal on scroll */
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('.rv').forEach((el) => io.observe(el));

  /* Intro words light up while scrolling */
  $$('[data-words]').forEach((el) => {
    let i = 0;
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) return frag.append(' ');
          const s = document.createElement('span'); s.className = 'wd'; s.textContent = p; s.dataset.i = i++; frag.append(s);
        });
        n.replaceWith(frag);
      } else walk(n);
    });
    walk(el);
    const words = $$('.wd', el);
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
      const n = Math.round(p * words.length);
      words.forEach((w, k) => w.classList.toggle('on', k < n));
    };
    if (reduced) words.forEach((w) => w.classList.add('on'));
    else { addEventListener('scroll', update, { passive: true }); update(); }
  });

  /* Count-up numbers */
  const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = 1400;
    if (reduced) return;
    const tick = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    el.textContent = '0'; requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => cio.observe(el));

  /* Drag to scroll (team strip, desktop mouse) */
  $$('[data-drag]').forEach((el) => {
    let down = false, x0 = 0, s0 = 0, moved = false;
    el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft; el.classList.add('is-drag'); });
    addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) moved = true; el.scrollLeft = s0 - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; el.classList.remove('is-drag'); });
    el.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });

  /* Hero PLZ: only digits */
  $$('input[inputmode="numeric"]').forEach((i) => i.addEventListener('input', () => { i.value = i.value.replace(/\D/g, '').slice(0, 4); }));

  /* Team filter */
  const filter = $('[data-filter]');
  filter?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    $$('[data-f]', filter).forEach((x) => x.setAttribute('aria-pressed', x === b));
    const f = b.dataset.f;
    $$('.team__grid .person').forEach((p) => p.classList.toggle('is-out', f !== 'all' && p.dataset.role !== f));
  });

  /* Contact form → mailto (static demo, no server) */
  const cform = $('[data-cform]');
  if (cform) {
    const params = new URLSearchParams(location.search);
    const topic = $('#cf-topic'), refBox = $('[data-ref]', cform);
    if (params.get('topic') && [...topic.options].some((o) => o.value === params.get('topic'))) topic.value = params.get('topic');
    const syncRef = () => { refBox.hidden = topic.value !== 'ref'; };
    topic.addEventListener('change', syncRef); syncRef();
    cform.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      $$('[required]', cform).forEach((f) => {
        const bad = f.type === 'checkbox' ? !f.checked : !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
        f.classList.toggle('is-bad', bad); if (bad && ok) { f.focus(); ok = false; }
      });
      if (!ok) return;
      const d = new FormData(cform);
      const subject = `Anfrage: ${topic.options[topic.selectedIndex].text} – ${d.get('name')}`;
      const body = [`Name: ${d.get('name')}`, `E-Mail: ${d.get('email')}`, d.get('phone') && `Telefon: ${d.get('phone')}`, d.get('ref') && `Empfohlen von: ${d.get('ref')}`, '', d.get('msg')].filter((x) => x !== null && x !== undefined && x !== false).join('\n');
      $('.cform__ok', cform).hidden = false;
      location.href = `mailto:${cform.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  /* Shop notify (local only in demo) */
  $$('[data-notify]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('input', f).value.trim(); if (!/^\S+@\S+\.\S+$/.test(v)) return $('input', f).focus();
    try { const l = JSON.parse(localStorage.getItem('deia-notify') || '[]'); l.push(v); localStorage.setItem('deia-notify', JSON.stringify(l)); } catch {}
    $('.notify__ok', f).hidden = false; $('.notify__row', f).style.display = 'none';
  }));

  /* Booking mock-up */
  const bk = $('[data-booking]');
  if (bk) {
    const cfg = JSON.parse(bk.dataset.booking);
    const t = cfg.t;
    const st = { plz: '', ok: false, type: 'standard', hours: cfg.min, day: null, slot: null };
    const money = (n) => 'CHF ' + n.toLocaleString('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const plzIn = $('[data-b-plz]'), plzMsg = $('[data-b-plzmsg]');
    const locks = $$('[data-lock]', bk);
    const hoursOut = $('[data-b-hours]'), dec = $('[data-b-dec]'), inc = $('[data-b-inc]');
    const daysEl = $('[data-b-days]'), slotsEl = $('[data-b-slots]');
    const S = (k) => $(`[data-s-${k}]`, bk);

    // Served area: canton of Zurich postcodes (8000–8499, 8600–8999) – demo rule
    const served = (p) => { const n = +p; return (n >= 8000 && n <= 8499) || (n >= 8600 && n <= 8999); };
    const setLock = () => locks.forEach((l) => l.classList.toggle('is-locked', !st.ok));

    const fmtDay = (d) => d.toLocaleDateString(cfg.locale, { weekday: 'short', day: 'numeric', month: 'short' });
    const days = [];
    const now = new Date(); now.setHours(0, 0, 0, 0);
    for (let i = 1; days.length < 18; i++) { const d = new Date(now); d.setDate(d.getDate() + i); days.push(d); }
    daysEl.innerHTML = days.map((d, i) => `<button type="button" class="day" data-day="${i}" aria-pressed="false" ${d.getDay() === 0 ? 'disabled' : ''}><small>${t.weekdays[d.getDay()]}</small><strong>${d.getDate()}</strong><small>${d.toLocaleDateString(cfg.locale, { month: 'short' })}</small></button>`).join('');

    const renderSlots = () => {
      const starts = [];
      for (let h = 7; h + st.hours <= 18.01; h += 1) starts.push(h);
      // pseudo-random availability per day (stable)
      const seed = st.day == null ? 1 : st.day * 7 + 3;
      slotsEl.innerHTML = starts.map((h, i) => {
        const taken = st.day != null && ((seed + i * 5) % 4 === 0);
        const end = h + st.hours;
        const lab = `${String(h).padStart(2, '0')}:00–${String(Math.floor(end)).padStart(2, '0')}:${end % 1 ? '30' : '00'}`;
        return `<button type="button" class="slot" data-slot="${lab}" aria-pressed="${st.slot === lab}" ${taken || st.day == null ? 'disabled' : ''}>${lab}</button>`;
      }).join('');
      if (st.slot && !$$('.slot', slotsEl).some((b) => b.dataset.slot === st.slot && !b.disabled)) st.slot = null;
    };

    const render = () => {
      hoursOut.textContent = String(st.hours).replace('.', ',');
      dec.disabled = st.hours <= cfg.min; inc.disabled = st.hours >= cfg.max;
      S('plz').textContent = st.ok ? st.plz : '–';
      S('type').textContent = t.types.find((x) => x.k === st.type).t;
      S('hours').textContent = `${String(st.hours).replace('.', ',')} ${t.hours}`;
      S('when').textContent = st.day != null && st.slot ? `${fmtDay(days[st.day])}, ${st.slot}` : '–';
      const tot = S('total'), val = money(st.hours * cfg.rate);
      if (tot.textContent !== val) { tot.textContent = val; tot.classList.remove('bump'); void tot.offsetWidth; tot.classList.add('bump'); }
    };

    const checkPlz = () => {
      st.plz = plzIn.value;
      if (st.plz.length < 4) { st.ok = false; plzMsg.textContent = st.plz.length ? '' : ''; plzMsg.className = 'bstep__msg'; }
      else if (!/^[1-9]\d{3}$/.test(st.plz)) { st.ok = false; plzMsg.textContent = t.plzBad; plzMsg.className = 'bstep__msg bad'; }
      else if (served(st.plz)) { st.ok = true; plzMsg.textContent = t.plzOk.replace('{plz}', st.plz); plzMsg.className = 'bstep__msg ok'; }
      else { st.ok = false; plzMsg.textContent = t.plzNo; plzMsg.className = 'bstep__msg bad'; }
      setLock(); render();
    };
    plzIn.addEventListener('input', checkPlz);
    const qp = new URLSearchParams(location.search).get('plz');
    const qt = new URLSearchParams(location.search).get('type');
    if (qt) { const r = bk.querySelector('input[name="type"][value="' + qt.replace(/[^a-z]/g, '') + '"]'); if (r) { r.checked = true; st.type = r.value; } }
    if (qp) { plzIn.value = qp.replace(/\D/g, '').slice(0, 4); }
    checkPlz();

    $$('input[name="type"]', bk).forEach((r) => r.addEventListener('change', () => { st.type = r.value; render(); }));
    dec.addEventListener('click', () => { st.hours = Math.max(cfg.min, st.hours - 0.5); renderSlots(); render(); });
    inc.addEventListener('click', () => { st.hours = Math.min(cfg.max, st.hours + 0.5); renderSlots(); render(); });
    daysEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-day]'); if (!b || b.disabled) return;
      st.day = +b.dataset.day; $$('.day', daysEl).forEach((x) => x.setAttribute('aria-pressed', x === b));
      renderSlots(); render();
    });
    slotsEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-slot]'); if (!b || b.disabled) return;
      st.slot = b.dataset.slot; $$('.slot', slotsEl).forEach((x) => x.setAttribute('aria-pressed', x === b)); render();
    });
    const err = $('[data-b-err]'), modal = $('[data-b-modal]');
    $('[data-b-submit]').addEventListener('click', () => {
      if (!st.ok) { err.textContent = t.plzBad; plzIn.focus(); return; }
      if (st.day == null || !st.slot) { err.textContent = t.missing; return; }
      err.textContent = '';
      modal.showModal();
    });
    $('[data-close]', modal).addEventListener('click', () => modal.close());
    // preselect the first bookable day so times are visible right away
    const firstDay = $$('.day', daysEl).find((d) => !d.disabled);
    if (firstDay) { st.day = +firstDay.dataset.day; firstDay.setAttribute('aria-pressed', 'true'); }
    renderSlots(); render();
  }
})();
