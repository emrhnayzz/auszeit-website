// Gezeichnete Gerichte (SVG) für Folien ohne Titelbild.
// Die Pizza ist in Schichten gezeichnet (L-dough, L-sauce, L-cheese, L-top …), damit sie sich beim Scrollen aufbauen lässt.
(function () {
  const F = {};
  const svg = (name, label, body) => `<svg class="food food-${name}" viewBox="0 0 400 400" role="img" aria-label="${label}">${body}</svg>`;
  const grad = (id, stops, attrs = '') => `<radialGradient id="${id}" ${attrs}>${stops.map(([o, c]) => `<stop offset="${o}%" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const polar = (r, deg, cx = 200, cy = 200) => [+(cx + r * Math.cos(deg * Math.PI / 180)).toFixed(1), +(cy + r * Math.sin(deg * Math.PI / 180)).toFixed(1)];
  const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const disc = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;

  const CRUST = grad('f-crust', [[60, '#efc684'], [86, '#d59b52'], [100, '#a8682d']]);
  const CHEESE = grad('f-cheese', [[0, '#fff5cf'], [100, '#f3cc62']]);
  const SAUCE = grad('f-sauce', [[0, '#de4d33'], [100, '#ab291a']]);
  const leaf = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0-18C12-10 12 9 0 18C-12 9-12-10 0-18Z" fill="#4c9d41"/><path d="M0-13V13" stroke="#2f6e2a" stroke-width="1.5"/></g>`;
  const pep = ([x, y]) => `<g>${disc(x, y, 23, '#b4321f')}${disc(x - 7, y - 5, 3.2, '#8d2114')}${disc(x + 8, y + 4, 2.6, '#8d2114')}${disc(x - 2, y + 10, 2.2, '#d2583f')}</g>`;

  F.pizza = () => svg('pizza', 'Pizza', `<defs>${CRUST}${CHEESE}${SAUCE}</defs>
    <g class="L-dough">${disc(200, 200, 180, 'url(#f-crust)')}${[20, 95, 160, 230, 300].map(a => { const [x, y] = polar(168, a); return `<ellipse cx="${x}" cy="${y}" rx="13" ry="6" fill="#96571f" opacity=".4" transform="rotate(${a + 90} ${x} ${y})"/>`; }).join('')}</g>
    <g class="L-flour" opacity="0">${seq(16, i => { const [x, y] = polar(30 + (i * 37) % 130, i * 137.5); return disc(x, y, 1.6 + i % 3, '#fff', 'opacity=".85"'); })}</g>
    <circle class="L-sauce" cx="200" cy="200" r="152" fill="url(#f-sauce)"/>
    <g class="L-cheese">${disc(200, 200, 74, 'url(#f-cheese)')}${[0, 51, 103, 154, 206, 257, 309].map(a => { const [x, y] = polar(80, a); return disc(x, y, 61, 'url(#f-cheese)'); }).join('')}</g>
    <g class="L-spots">${[30, 110, 200, 280, 340].map((a, i) => { const [x, y] = polar(64 + i * 13, a); return `<ellipse cx="${x}" cy="${y}" rx="13" ry="8" fill="#e3a23f" opacity=".5"/>`; }).join('')}</g>
    <g class="L-top">${[[200, 118], [270, 166], [262, 246], [196, 284], [128, 240], [134, 160], [200, 200]].map(pep).join('')}${[[236, 130, 30], [164, 206, -40], [236, 214, 70], [160, 272, 10], [152, 120, -20]].map(l => `<g>${leaf(l[0], l[1], l[2])}</g>`).join('')}</g>`);

  F.pide = () => svg('pide', 'Pide', `<defs>${CRUST}${CHEESE}</defs><g transform="rotate(-24 200 200)">
    <path d="M14 200C80 96 320 96 386 200C320 304 80 304 14 200Z" fill="url(#f-crust)"/>
    <path d="M70 200C118 136 282 136 330 200C282 264 118 264 70 200Z" fill="url(#f-cheese)"/>
    ${[[128, 200], [164, 178], [166, 224], [236, 176], [238, 224], [272, 200]].map(([x, y]) => disc(x, y, 15, '#a82c1c') + disc(x - 4, y - 3, 2.6, '#7f1d12')).join('')}
    <ellipse cx="200" cy="200" rx="30" ry="26" fill="#fffdf6"/>${disc(200, 200, 13, '#f5b324')}${disc(196, 196, 3.5, '#fde7a1')}
    ${[[104, 204], [148, 158], [150, 242], [252, 156], [254, 244], [296, 198], [200, 160], [200, 240]].map(([x, y]) => disc(x, y, 3.4, '#4c9d41')).join('')}
  </g>`);

  F.calzone = () => svg('calzone', 'Calzone', `<defs>${SAUCE}</defs><g transform="rotate(-14 200 200)">
    ${seq(13, i => { const [x, y] = polar(160, 180 + i * 15, 200, 236); return disc(x, y, 14, '#c98a45'); })}
    <path d="M40 236A160 160 0 0 1 360 236Z" fill="#dba660"/>
    <path d="M64 232A136 136 0 0 1 336 232Z" fill="#ebc07e"/>
    ${[[150, 170, 20], [214, 136, -10], [262, 190, 30], [190, 204, 0], [118, 214, -20]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="9" fill="#c98a45" opacity=".55" transform="rotate(${r} ${x} ${y})"/>`).join('')}
    <path d="M176 122l14 20M206 114l8 22M236 122l2 22" stroke="#a8682d" stroke-width="4" stroke-linecap="round"/>
  </g>
  ${disc(312, 314, 48, '#fbf7ef', 'stroke="#e4dccb" stroke-width="3"')}${disc(312, 314, 36, 'url(#f-sauce)')}${disc(302, 304, 6, '#f08a70', 'opacity=".6"')}`);

  F.burger = () => svg('burger', 'Burger', `<defs>${grad('f-bun', [[0, '#f3bb6c'], [68, '#db913d'], [100, '#b26920']], 'cx="42%" cy="38%"')}</defs>
    ${seq(18, i => { const [x, y] = polar(150, i * 20); return disc(x, y, 30 + (i % 3) * 4, i % 2 ? '#7cc04f' : '#69ad40'); })}
    <rect x="72" y="72" width="256" height="256" rx="18" fill="#f8b933" transform="rotate(38 200 200)"/>
    ${disc(200, 200, 158, '#7a4020')}${disc(200, 200, 146, 'url(#f-bun)')}
    ${seq(26, i => { const [x, y] = polar(18 + i * 4.6, i * 137.5); return `<ellipse cx="${x}" cy="${y}" rx="5.5" ry="3.2" fill="#fcecc6" transform="rotate(${i * 50} ${x} ${y})"/>`; })}
    <ellipse cx="158" cy="150" rx="54" ry="30" fill="#fff" opacity=".16" transform="rotate(-30 158 150)"/>`);

  F.fruehstueck = () => svg('fruehstueck', 'Frühstücksteller', `<defs>${CRUST}</defs>
    ${disc(200, 200, 184, '#f7f0e4', 'stroke="#e4dccb" stroke-width="3"')}${disc(200, 200, 140, 'none', 'stroke="#ebe3d3" stroke-width="3"')}
    <g fill="#fff">${disc(150, 168, 46, '#fff')}${disc(180, 198, 34, '#fff')}${disc(126, 200, 30, '#fff')}</g>${disc(152, 180, 24, '#f5b324')}${disc(145, 173, 6, '#fde7a1')}
    <ellipse cx="262" cy="150" rx="58" ry="44" fill="url(#f-crust)" transform="rotate(20 262 150)"/><path d="M230 136Q262 150 294 166" stroke="#a8682d" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${[[238, 250], [274, 262], [250, 292]].map(([x, y]) => disc(x, y, 24, '#8fc46a') + disc(x, y, 18, '#d5ecb4')).join('')}
    ${[[150, 264], [188, 284]].map(([x, y]) => disc(x, y, 23, '#dc4a30') + disc(x, y, 14, '#ee7b62')).join('')}`);

  F.kaffee = () => svg('kaffee', 'Tasse Kaffee', `<defs>${grad('f-cof', [[0, '#9a6238'], [100, '#5a3118']])}</defs>
    ${disc(200, 200, 182, '#f7f0e4', 'stroke="#e4dccb" stroke-width="3"')}${disc(200, 200, 152, 'none', 'stroke="#ebe3d3" stroke-width="2"')}
    <rect x="300" y="178" width="78" height="44" rx="22" fill="#fff" stroke="#e4dccb" stroke-width="3"/>
    ${disc(200, 200, 122, '#fff', 'stroke="#e4dccb" stroke-width="3"')}${disc(200, 200, 104, 'url(#f-cof)')}
    <path d="M200 252C148 214 158 158 200 182C242 158 252 214 200 252Z" fill="#f3dfc3" opacity=".94"/>
    <path d="M200 236C168 212 176 182 200 196C224 182 232 212 200 236Z" fill="#b98556" opacity=".5"/>`);

  window.FOOD = F;
})();
