// Gemeinsame Bausteine: Öffnungsstatus, Speisekarte, Schnellzugriff am Handy.
(function () {
  const AZ = window.AZ;
  const DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const pad = n => String(n).padStart(2, '0');
  AZ.DAYS = DAYS;
  AZ.hm = m => pad(Math.floor(m / 60)) + ':' + pad(m % 60);
  // Zweite Sprache: en.js setzt AZ.lang und AZ.dict. Ohne diese Datei bleibt alles deutsch.
  AZ.t = s => (AZ.lang === 'en' && AZ.dict && AZ.dict[s]) || s;
  AZ.tn = s => AZ.lang === 'en' ? (AZ.dict && AZ.dict[s]) || s.replace(/(\d),(\d+ c?l\))/, '$1.$2') : s;   // Name eines Gerichts
  AZ.catName = c => (AZ.lang === 'en' && AZ.cats && AZ.cats[c.id]) || c.name;
  AZ.fmt = p => p == null ? AZ.t('auf Anfrage') : AZ.lang === 'en' ? '€' + p.toFixed(2) : p.toFixed(2).replace('.', ',') + ' €';

  const ICONS = {
    tel: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'
  };
  AZ.icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

  // Uhrzeit in Rüthen. AZ.demo = { day, min } überschreibt sie zum Testen.
  AZ.now = function () {
    const b = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Berlin' }));
    const day = AZ.demo ? AZ.demo.day : b.getDay();
    const min = AZ.demo ? AZ.demo.min : b.getHours() * 60 + b.getMinutes();
    return { day, min, text: AZ.hm(min), dayName: DAYS[day] };
  };

  AZ.status = function () {
    const { day, min } = AZ.now();
    const cur = (AZ.hours[day] || []).find(([a, b]) => min >= a && min < b);
    if (cur) return { open: true, until: AZ.hm(cur[1]), label: AZ.t('Jetzt geöffnet · bis ') + AZ.hm(cur[1]) };
    for (let i = 0; i < 8; i++) {
      const d = (day + i) % 7;
      const slot = (AZ.hours[d] || []).find(([a]) => i > 0 || a > min);
      if (slot) {
        const next = (i === 0 ? '' : AZ.t(i === 1 ? 'morgen' : DAYS[d]) + ' ') + AZ.t('um') + ' ' + AZ.hm(slot[0]);
        return { open: false, today: i === 0, next, label: AZ.t('Geschlossen · öffnet ') + next };
      }
    }
    return { open: false, today: false, next: '', label: AZ.t('Geschlossen') };
  };

  AZ.cat = id => AZ.menu.find(c => c.id === id);
  AZ.from = id => { const c = AZ.cat(id); return Math.min(...c.items.map(it => c.sizes ? it[3] : it[2]).filter(p => p != null)); };
  AZ.item = nr => { for (const c of AZ.menu) { const it = c.items.find(i => i[0] === nr); if (it) return { c, it }; } return null; };

  // Preis als Knopf für den Bestellzettel und die dazugehörige Auswertung
  AZ.addBtn = (c, i, size) => {
    const it = c.items[i], p = size === 'klein' ? it[3] : it[2];
    return `<button type="button" class="mz-p mz-add" data-cat="${c.id}" data-i="${i}" data-size="${size}" aria-label="${AZ.tn(it[1])}${size ? ' ' + AZ.t(size) : ''} ${AZ.t('notieren')}">${size ? `<small>${AZ.t(size)}</small>` : ''}${AZ.fmt(p)}</button>`;
  };
  AZ.pick = b => {
    const c = AZ.cat(b.dataset.cat), it = c.items[+b.dataset.i], size = b.dataset.size;
    return { key: c.id + ':' + b.dataset.i + ':' + size, nr: it[0], name: it[1], cat: c.name, size, price: size === 'klein' ? it[3] : it[2] };
  };

  const itemHtml = (c, it, i, add) => {
    const nr = it[0], name = it[1], shown = AZ.tn(name);
    const orig = AZ.lang === 'en' && AZ.dict && AZ.dict[name] ? name.replace(/ \(.*\)$/, '') : '';   // übersetzt: der Name von der Karte bleibt klein darunter stehen
    const tags = (c.sizes ? it[4] : it[3]) || '';
    const desc = (c.sizes ? it[5] : it[4]) || '';
    const cell = (size, p) => add && p != null ? AZ.addBtn(c, i, size) : `<span class="mz-p">${size ? `<small>${AZ.t(size)}</small>` : ''}${AZ.fmt(p)}</span>`;
    const price = c.sizes ? cell('klein', it[3]) + cell('groß', it[2]) : cell('', it[2]);
    return `<li class="mz-item" data-t="${tags}" data-q="${(nr || '') + ' ' + name.toLowerCase() + (shown !== name ? ' ' + shown.toLowerCase() : '')}">
      <span class="mz-n">${nr ? `<i>${nr}</i>` : ''}<b>${shown}</b> ${tags.includes('s') ? `<em class="mz-tag s">${AZ.t('scharf')}</em>` : ''}${tags.includes('v') ? `<em class="mz-tag v">${AZ.t('vegetarisch')}</em>` : ''}${orig ? `<small lang="de">${orig}</small>` : ''}${desc ? `<small>${AZ.t(desc)}</small>` : ''}</span>${price}</li>`;
  };
  const catHtml = (c, add) => `<section class="mz-cat" id="${c.id}"><header><h3>${AZ.catName(c)}</h3>${c.note ? `<p>${AZ.t(c.note)}</p>` : ''}</header><ul>${c.items.map((it, i) => itemHtml(c, it, i, add)).join('')}</ul></section>`;

  AZ.renderMenu = function (root, opts = {}) {
    root.classList.add('mz');
    root.innerHTML = `
      <div class="mz-tools">
        <label class="mz-search">${AZ.icon('search')}<input type="search" placeholder="${AZ.t('Gericht oder Nummer suchen …')}" aria-label="${AZ.t('Speisekarte durchsuchen')}"></label>
        <div class="mz-filters">
          <button type="button" data-f="v" aria-pressed="false">${AZ.t('Vegetarisch')}</button>
          <button type="button" data-f="s" aria-pressed="false">${AZ.t('Scharf')}</button>
        </div>
      </div>
      <nav class="mz-cats" aria-label="${AZ.t('Kategorien')}">${AZ.menu.map(c => `<a href="#${c.id}">${AZ.catName(c)}</a>`).join('')}</nav>
      <div class="mz-list">${AZ.menu.map(c => catHtml(c, opts.add)).join('')}</div>
      <p class="mz-empty" hidden>${AZ.t('Nichts gefunden. Ruf uns einfach an – wir helfen gern.')}</p>`;

    const input = root.querySelector('input');
    const items = [...root.querySelectorAll('.mz-item')];
    const cats = [...root.querySelectorAll('.mz-cat')];
    const nav = root.querySelector('.mz-cats');
    const links = [...nav.querySelectorAll('a')];
    const empty = root.querySelector('.mz-empty');
    const active = new Set();

    function apply() {
      const q = input.value.trim().toLowerCase();
      let any = false;
      items.forEach(el => {
        el.hidden = !((!q || el.dataset.q.includes(q)) && [...active].every(f => el.dataset.t.includes(f)));
      });
      cats.forEach((c, i) => {
        const vis = !!c.querySelector('.mz-item:not([hidden])');
        c.hidden = !vis; links[i].hidden = !vis; any = any || vis;
      });
      empty.hidden = any;
    }
    input.addEventListener('input', apply);
    root.querySelectorAll('.mz-filters button').forEach(b => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      if (on) active.add(b.dataset.f); else active.delete(b.dataset.f);
      apply();
    }));

    // Aktive Kategorie in der Leiste markieren und in Sicht halten
    if (opts.spy === false) return;   // die Seite markiert die aktive Rubrik selbst
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      const a = links[cats.indexOf(e.target)];
      links.forEach(l => l.removeAttribute('aria-current'));
      a.setAttribute('aria-current', 'true');
      nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
    }), { rootMargin: '-25% 0px -70% 0px' });
    cats.forEach(c => io.observe(c));
  };

  AZ.mountBar = function () {
    const n = document.createElement('nav');
    n.className = 'az-bar';
    n.setAttribute('aria-label', 'Schnellzugriff');
    n.innerHTML = `<a href="${AZ.tel.href}">${AZ.icon('tel')}Anrufen</a><a href="${AZ.maps}" target="_blank" rel="noopener">${AZ.icon('pin')}Route</a><a href="#karte">${AZ.icon('list')}Karte</a>`;
    document.body.appendChild(n);
  };

  AZ.foot = () => `<span>© Aus:Zeit · ${AZ.street}, ${AZ.city}</span><span><a href="#">${AZ.t('Impressum')}</a> · <a href="#">${AZ.t('Datenschutz')}</a> · <a href="#">${AZ.t('Allergene &amp; Zusatzstoffe')}</a></span>`;
})();
