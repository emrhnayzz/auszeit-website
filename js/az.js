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
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    filter: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'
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

  // Zutaten, nach denen sich die Karte filtern lässt: Schlüssel, Name deutsch und englisch, Muster für Name und Zutaten
  // des Gerichts, Muster zum Hervorheben in der Zutatenzeile (beide Sprachen).
  const ZUTAT = [
    ['doener', 'Dönerfleisch', 'Doner meat', /Döner/i, /Dönerfleisch|doner meat/],
    ['huhn', 'Hähnchen', 'Chicken', /Hähnchen|Chicken/i, /Hähnchenbrust|chicken breast/],
    ['schinken', 'Schinken', 'Ham', /Schinken|Prosciutto/i, /Schinken|\bham\b/],
    ['salami', 'Salami', 'Salami', /Salami/i, /Salami/],
    ['sucuk', 'Sucuk', 'Sucuk', /Sucuk|Knoblauchwurst/i, /Sucuk|Knoblauchwurst|garlic sausage/],
    ['thunfisch', 'Thunfisch', 'Tuna', /Thunfisch|Tonno/i, /Thunfisch|tuna/],
    ['pilze', 'Pilze', 'Mushrooms', /Pilz|Funghi/i, /Pilzen?|mushrooms/],
    ['broccoli', 'Broccoli', 'Broccoli', /Broccoli/i, /Broccoli/],
    ['paprika', 'Paprika', 'Peppers', /Paprika/i, /Paprika|bell pepper|peppers/],
    ['spinat', 'Spinat', 'Spinach', /Spinat/i, /Spinat|spinach/],
    ['hollandaise', 'Hollandaise', 'Hollandaise', /Hollandaise/i, /Hollandaise/]
  ];
  const KOST = [['v', 'Vegetarisch'], ['s', 'Scharf']];

  const itemHtml = (c, it, i, add) => {
    const nr = it[0], name = it[1], shown = AZ.tn(name);
    const orig = AZ.lang === 'en' && AZ.dict && AZ.dict[name] ? name.replace(/ \(.*\)$/, '') : '';   // übersetzt: der Name von der Karte bleibt klein darunter stehen
    const tags = (c.sizes ? it[4] : it[3]) || '';
    const desc = (c.sizes ? it[5] : it[4]) || '';
    const merkmale = [...tags, ...ZUTAT.filter(z => z[3].test(name + ' ' + desc)).map(z => z[0])].join(' ');
    const cell = (size, p) => add && p != null ? AZ.addBtn(c, i, size) : `<span class="mz-p">${size ? `<small>${AZ.t(size)}</small>` : ''}${AZ.fmt(p)}</span>`;
    const price = c.sizes ? cell('klein', it[3]) + cell('groß', it[2]) : cell('', it[2]);
    return `<li class="mz-item" data-t="${tags}" data-f="${merkmale}" data-q="${[nr || '', name, shown !== name ? shown : '', desc, AZ.t(desc) !== desc ? AZ.t(desc) : ''].join(' ').toLowerCase()}">
      <span class="mz-n">${nr ? `<i>${nr}</i>` : ''}<b>${shown}</b> ${tags.includes('s') ? `<em class="mz-tag s">${AZ.t('scharf')}</em>` : ''}${tags.includes('v') ? `<em class="mz-tag v">${AZ.t('vegetarisch')}</em>` : ''}${orig ? `<small lang="de">${orig}</small>` : ''}${desc ? `<small class="mz-d">${AZ.t(desc)}</small>` : ''}</span>${price}</li>`;
  };
  const catHtml = (c, add) => `<section class="mz-cat" id="${c.id}"><header><h3>${AZ.catName(c)}</h3>${c.note ? `<p>${AZ.t(c.note)}</p>` : ''}</header><ul>${c.items.map((it, i) => itemHtml(c, it, i, add)).join('')}</ul></section>`;

  AZ.renderMenu = function (root, opts = {}) {
    const chip = (f, text) => `<button type="button" data-f="${f}" aria-pressed="false">${text}<small></small></button>`;
    const label = f => { const z = ZUTAT.find(z => z[0] === f); return z ? z[AZ.lang === 'en' ? 2 : 1] : AZ.t(KOST.find(k => k[0] === f)[1]); };
    root.classList.add('mz');
    root.innerHTML = `
      <div class="mz-tools">
        <label class="mz-search">${AZ.icon('search')}<input type="search" placeholder="${AZ.t('Gericht oder Zutat suchen …')}" aria-label="${AZ.t('Speisekarte durchsuchen')}"></label>
        <button type="button" class="mz-fbtn" aria-expanded="false" aria-haspopup="dialog">${AZ.icon('filter')}<span>${AZ.t('Filter')}</span><b hidden></b></button>
        <div class="mz-fshade" hidden></div>
        <div class="mz-fpanel" role="dialog" aria-label="${AZ.t('Filter')}" tabindex="-1" hidden>
          <header><b>${AZ.t('Filter')}</b><button type="button" class="mz-fzu" aria-label="${AZ.t('Schließen')}">×</button></header>
          <p class="mz-fh">${AZ.t('Ernährung')}</p>
          <div class="mz-filters">${KOST.map(k => chip(k[0], AZ.t(k[1]))).join('')}</div>
          <p class="mz-fh">${AZ.t('Mit …')}</p>
          <div class="mz-filters">${ZUTAT.map(z => chip(z[0], label(z[0]))).join('')}</div>
          <p class="mz-fnote">${AZ.t('Zutaten laut Karte. Bei Allergien bitte im Lokal nachfragen.')}</p>
          <footer><button type="button" class="mz-clear">${AZ.t('Zurücksetzen')}</button><button type="button" class="mz-fzeig"></button></footer>
        </div>
      </div>
      <div class="mz-aktiv" hidden></div>
      <nav class="mz-cats" aria-label="${AZ.t('Kategorien')}">${AZ.menu.map(c => `<a href="#${c.id}">${AZ.catName(c)}</a>`).join('')}</nav>
      <div class="mz-list">${AZ.menu.map(c => catHtml(c, opts.add)).join('')}</div>
      <p class="mz-empty" hidden>${AZ.t('Nichts gefunden. Ruf uns einfach an – wir helfen gern.')}</p>`;

    const input = root.querySelector('input');
    const items = [...root.querySelectorAll('.mz-item')];
    const cats = [...root.querySelectorAll('.mz-cat')];
    const nav = root.querySelector('.mz-cats');
    const links = [...nav.querySelectorAll('a')];
    const empty = root.querySelector('.mz-empty');
    const fbtn = root.querySelector('.mz-fbtn'), panel = root.querySelector('.mz-fpanel'), shade = root.querySelector('.mz-fshade'), aktiv = root.querySelector('.mz-aktiv');
    const chips = [...panel.querySelectorAll('[data-f]')];
    const active = new Set();
    const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    const treffer = (n, zeigen) => AZ.t((n === 1 ? '1' : '{n}') + ' Treffer' + (zeigen ? ' zeigen' : '')).replace('{n}', n);
    let bereit = false;
    items.forEach(el => { el._f = new Set(el.dataset.f.split(' ')); el._m = ''; const d = el.querySelector('.mz-d'); if (d) el._d = d.textContent; });

    function apply() {
      const q = input.value.trim().toLowerCase(), wahl = [...active];
      const sucht = el => !q || el.dataset.q.includes(q);
      const muster = ZUTAT.filter(z => active.has(z[0])).map(z => z[4].source).join('|'), re = muster && new RegExp(muster, 'gi');
      let n = 0;
      items.forEach(el => {
        const da = sucht(el) && wahl.every(f => el._f.has(f));
        el.hidden = !da;
        if (da) n++;
        if (el._d != null && el._m !== muster) {   // die gewählten Zutaten stehen in der Zutatenzeile fett
          el._m = muster;
          el.querySelector('.mz-d').innerHTML = re ? esc(el._d).replace(re, '<mark>$&</mark>') : esc(el._d);
        }
      });
      cats.forEach((c, i) => {
        const vis = !!c.querySelector('.mz-item:not([hidden])');
        c.hidden = !vis; links[i].hidden = !vis;
      });
      empty.hidden = n > 0;
      // An jedem Filter steht, wie viele Gerichte mit ihm übrig blieben. Führt einer ins Leere, lässt er sich nicht wählen.
      chips.forEach(b => {
        const f = b.dataset.f, an = active.has(f);
        const z = an ? n : items.filter(el => el._f.has(f) && sucht(el) && wahl.every(g => el._f.has(g))).length;
        b.setAttribute('aria-pressed', an);
        b.lastChild.textContent = z;
        b.disabled = !an && !z;
      });
      const marke = fbtn.querySelector('b');
      marke.hidden = !active.size;
      marke.textContent = active.size;
      fbtn.classList.toggle('an', active.size > 0);
      panel.querySelector('.mz-fzeig').textContent = active.size || q ? treffer(n, true) : AZ.t('Fertig');
      panel.querySelector('.mz-clear').disabled = !active.size;
      aktiv.hidden = !active.size;
      aktiv.innerHTML = !active.size ? '' : `<span>${treffer(n)}</span>` +
        wahl.map(f => `<button type="button" data-x="${f}" aria-label="${label(f)} ${AZ.t('entfernen')}">${label(f)}<i aria-hidden="true">×</i></button>`).join('') +
        (active.size > 2 ? `<button type="button" class="mz-clear">${AZ.t('Alle löschen')}</button>` : '');
      if (bereit) root.dispatchEvent(new CustomEvent('mz-filter'));
    }
    input.addEventListener('input', apply);

    // Die Auswahl liegt in einer Tafel: am Rechner klappt sie unter der Suche auf, am Handy schiebt sie sich von unten ins Bild.
    const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lauf = 0;
    function tafel(an) {
      if (an === !panel.hidden && !lauf) return;
      const nr = ++lauf, unten = matchMedia('(max-width:980px)').matches;
      const zu = unten ? { transform: 'translateY(100%)' } : { opacity: 0, transform: 'translateY(-8px)' }, auf = { opacity: 1, transform: 'none' };
      const fertig = () => { if (nr !== lauf) return; lauf = 0; if (!an) panel.hidden = shade.hidden = true; };
      fbtn.setAttribute('aria-expanded', an);
      if (an) { panel.hidden = shade.hidden = false; panel.focus({ preventScroll: true }); }
      else if (panel.contains(document.activeElement)) fbtn.focus({ preventScroll: true });
      if (ruhig || !panel.animate) return fertig();
      panel.getAnimations().forEach(a => a.cancel());
      panel.animate(an ? [zu, auf] : [auf, zu], { duration: an ? 320 : 220, easing: an ? 'cubic-bezier(.2,.8,.2,1)' : 'ease-in', fill: an ? 'none' : 'forwards' }).finished.then(fertig, fertig);
      shade.getAnimations().forEach(a => a.cancel());
      shade.animate({ opacity: an ? [0, 1] : [1, 0] }, { duration: 220, fill: 'forwards' });
    }
    fbtn.addEventListener('click', () => tafel(panel.hidden || fbtn.getAttribute('aria-expanded') !== 'true'));
    shade.addEventListener('click', () => tafel(false));
    panel.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.f) { if (active.has(b.dataset.f)) active.delete(b.dataset.f); else active.add(b.dataset.f); apply(); }
      else if (b.classList.contains('mz-clear')) { active.clear(); apply(); }
      else tafel(false);   // Schließen oder „Treffer zeigen“
    });
    aktiv.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.x) active.delete(b.dataset.x); else active.clear();
      apply();
      if (!active.size) fbtn.focus({ preventScroll: true });
    });
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && fbtn.getAttribute('aria-expanded') === 'true') { e.stopPropagation(); tafel(false); fbtn.focus({ preventScroll: true }); } });
    apply();
    bereit = true;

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
})();
