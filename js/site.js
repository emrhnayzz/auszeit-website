// Aus:Zeit – Seitenlogik: Bühne mit Titelbildern, Speisekarte in zwei Ansichten, Bestellzettel, Sprache.
// Daten und Bausteine kommen aus menu.js, az.js, en.js und food.js.
const $ = id => document.getElementById(id);
const T = AZ.t;   // deutscher Text hinein, bei Englisch der englische heraus (en.js)
// Feste Texte der Seite: der deutsche steht im HTML, der englische in data-en. Beim Sprachwechsel tauscht statisch() sie aus.
function statisch() {
  const en = AZ.lang === 'en';
  document.title = en ? 'Aus:Zeit – Café, pizza & more in Rüthen' : 'Aus:Zeit – Cafe · Pizza & More in Rüthen';
  document.querySelectorAll('[data-en]').forEach(el => { if (el.dataset.de == null) el.dataset.de = el.innerHTML; el.innerHTML = en ? el.dataset.en : el.dataset.de; });
  document.querySelectorAll('[data-en-label]').forEach(el => { if (el.dataset.deLabel == null) el.dataset.deLabel = el.getAttribute('aria-label'); el.setAttribute('aria-label', en ? el.dataset.enLabel : el.dataset.deLabel); });
  document.querySelectorAll('[data-en-ph]').forEach(el => { if (el.dataset.dePh == null) el.dataset.dePh = el.placeholder; el.placeholder = en ? el.dataset.enPh : el.dataset.dePh; });
}
// ---------- Bilder ----------
// Jedes Foto liegt zweimal vor: klein (img/klein/) für Kacheln, Karten und Handy, groß (img/) für große Flächen.
// Gezeigt wird zuerst die kleine Fassung; die große kommt nach, wenn die Fläche sie braucht (bildLaden, coverSet).
const FOTOS = ['pizza', 'burger', 'pide', 'calzone', 'frueh', 'kaffee', 'nudeln', 'schnitzel', 'extras', 'hollandaise', 'pizzabroetchen', 'rollos', 'ueberbacken', 'snacks', 'soft', 'alkohol', 'lokal-terrasse', 'lokal-kaffee', 'lokal-tresen', 'lokal-lahmacun', 'lokal-sommer', 'lokal-winter', 'lokal-weihnachten'];
const BILD = Object.fromEntries(FOTOS.map(n => [`img/${n}.avif`, `img/klein/${n}.avif`]));   // großes Bild → kleine Fassung
const ohneAvif = url => url.replace(/\.avif$/, '.jpg');   // für Browser, die AVIF nicht lesen
const LOGO = 'img/logo.webp';
document.querySelectorAll('img[data-logo]').forEach(i => { i.src = LOGO; });

// ---------- Logo ----------
// Die Logodatei hat weißen Grund. Der Schriftzug wird einmal zur Maske umgerechnet (dunkel = sichtbar), damit er frei auf Foto
// und Kopfleiste stehen kann. Mit einer Vektordatei des Logos entfiele das Umrechnen.
(function () {
  const logos = document.querySelectorAll('.logo'), css = document.documentElement.style;
  const roh = () => logos.forEach(l => l.classList.add('roh'));   // klappt es nicht, steht der Name als Schrift da
  const im = new Image();
  im.crossOrigin = 'anonymous';
  im.onerror = roh;
  im.onload = () => {
    try {
      const X = 150, Y = 196, W = 630, H = 178;   // Feld der Datei mit Schriftzug und Unterzeile
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(im, -X, -Y);
      const d = g.getImageData(0, 0, W, H), p = d.data, alpha = new Uint8Array(W * H);
      for (let n = 0, i = 0; n < W * H; n++, i += 4) {
        const a = Math.max(0, Math.round((243 - (.3 * p[i] + .59 * p[i + 1] + .11 * p[i + 2])) * 255 / 243));
        p[i] = p[i + 1] = p[i + 2] = 0;
        p[i + 3] = alpha[n] = a;
      }
      g.putImageData(d, 0, 0);
      const zeile = y => { let k = 0; for (let x = 0; x < W; x++) if (alpha[y * W + x] > 70) k++; return k > 1; };
      const spalte = (x, y0, y1) => { for (let y = y0; y <= y1; y++) if (alpha[y * W + x] > 70) return true; return false; };
      let t = 0, b = H - 1;
      while (t < b && !zeile(t)) t++;
      while (b > t && !zeile(b)) b--;
      let y = b;
      while (y > t && zeile(y)) y--;          // durch die Unterzeile …
      let b1 = y;
      while (b1 > t && !zeile(b1)) b1--;      // … und die Lücke darüber: dort endet der Schriftzug
      if (b - y > (b - t) * .3 || b1 < t + (b - t) * .4) b1 = b;   // keine Unterzeile gefunden
      const stueck = (y0, y1) => {
        let l = 0, r = W - 1;
        while (l < r && !spalte(l, y0, y1)) l++;
        while (r > l && !spalte(r, y0, y1)) r--;
        const k = document.createElement('canvas');
        k.width = r - l + 1;
        k.height = y1 - y0 + 1;
        k.getContext('2d').drawImage(c, -l, -y0);
        return [k.toDataURL(), (k.width / k.height).toFixed(3)];
      };
      const voll = stueck(t, b), kurz = b1 < b ? stueck(t, b1) : voll;
      css.setProperty('--wm', `url(${voll[0]})`);
      css.setProperty('--wm-r', voll[1]);
      css.setProperty('--wm1', `url(${kurz[0]})`);
      css.setProperty('--wm1-r', kurz[1]);
      // Emblem: die Zeichnung (Uhr, Tasse, Pizzastück) vom weißen Grund lösen. Grüne Linien → Maske, warme Farbflächen → eigenes Bild.
      const EX = 810, EY = 204, EW = 82, EH = 90, S = 3, N = EW * S, M = EH * S;   // Feld der Datei mit der Zeichnung, dreifach vergrößert
      const e = document.createElement('canvas');
      e.width = N;
      e.height = M;
      const eg = e.getContext('2d', { willReadFrequently: true });
      eg.imageSmoothingQuality = 'high';
      eg.drawImage(im, EX, EY, EW, EH, 0, 0, N, M);
      const src = eg.getImageData(0, 0, N, M).data, mk = eg.createImageData(N, M), fb = eg.createImageData(N, M);
      for (let i = 0; i < N * M * 4; i += 4) {
        const r = src[i], gr = src[i + 1], bl = src[i + 2];
        if (r > gr + 16) {                                   // Pizzastück: Farbe bleibt, zum Weiß hin läuft sie aus
          const a = Math.min(1, (255 - Math.min(r, gr, bl)) / 48);
          fb.data[i] = Math.max(0, 255 - (255 - r) / a);
          fb.data[i + 1] = Math.max(0, 255 - (255 - gr) / a);
          fb.data[i + 2] = Math.max(0, 255 - (255 - bl) / a);
          fb.data[i + 3] = a * 255;
        } else mk.data[i + 3] = Math.max(0, Math.min(255, (245 - (.3 * r + .59 * gr + .11 * bl)) * 255 / 200));   // Linie: je dunkler, desto deckender
      }
      for (let lauf = 0; lauf < 3; lauf++) {                // Farbflächen ein wenig unter die Linien ziehen, damit dazwischen nichts durchscheint
        const alt = fb.data.slice();
        for (let y = 1; y < M - 1; y++) for (let x = 1; x < N - 1; x++) {
          const i = (y * N + x) * 4;
          if (alt[i + 3] > 200 || mk.data[i + 3] < 40) continue;
          for (const j of [i - 4, i + 4, i - N * 4, i + N * 4]) if (alt[j + 3] > 200) { fb.data[i] = alt[j]; fb.data[i + 1] = alt[j + 1]; fb.data[i + 2] = alt[j + 2]; fb.data[i + 3] = 255; break; }
        }
      }
      const alsBild = d => { eg.putImageData(d, 0, 0); return `url(${e.toDataURL()})`; };
      css.setProperty('--em-m', alsBild(mk));
      css.setProperty('--em-c', alsBild(fb));
      logos.forEach(l => l.classList.add('da'));
    } catch (e) { roh(); }
  };
  im.src = LOGO;
})();

const root = document.documentElement, kopf = $('kopf'), stage = $('stage'), word = $('word'), dish = $('dish'), info = $('info'), prog = $('prog'), picker = $('picker');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const n = AZ.now();
let st = AZ.status();

// ---------- Lebendiges Titelbild ----------
// Ein Clip füllt die ganze Bühne. Zwei Videos wechseln sich ab: eine halbe Sekunde vor dem Ende startet das andere
// von vorn und blendet über – der Dampf löst sich so weich auf, statt am Schleifenende zu springen.
const PIZZA_COVER = {
  fit: [1.0129, 1.0312, .0022, .0009],   // Lage des Clips im Standbild (gemessen): Breite, Höhe, links, oben
  lim: [.03, .1],   // hier bewegt sich wirklich etwas (das Stück hebt sich): schon bei kleiner Abweichung den Clip zeigen
  poster: 'img/pizza.avif',
  video: 'video/pizza.mp4',
  focus: '76%',  // waagerechter Bildausschnitt im Hochformat: dort ziehen die Käsefäden
  rate: .7       // Abspieltempo: ruhiger als der Clip selbst
};
// Titelbilder aus echten, frei lizenzierten Fotos (Unsplash-Lizenz): Hintergrund angepasst, Essen unverändert.
// mobileH: Am Handy würde ein Querformat, das die ganze Bühne füllt, das Gericht hinter die Schrift schieben. Darum reicht das Bild
// dort vom oberen Rand bis zu dieser Höhe der Bühne und läuft nach unten weich aus – das Gericht steht über der Schrift.
const BURGER_COVER = {   // Foto: unsplash.com/photos/uVPV_nV17Tw
  fit: [1.0103, 1.0311, .0042, .0011],
  poster: 'img/burger.avif',
  video: 'video/burger.mp4', focus: '78%', mobileH: '70%', rate: .85, fade: 1
};
const PIDE_COVER = {     // Foto: unsplash.com/photos/SA1Ni6jSImk
  fit: [1.0120, 1.0317, .0030, .0002],
  poster: 'img/pide.avif',
  video: 'video/pide.mp4', focus: '66%', mobileH: '70%', rate: .85, fade: 1,
  shade: [.9, .55]   // die Pide reicht weit nach links: dort stärker abdunkeln
};
const CALZONE_COVER = {  // Foto: unsplash.com/photos/6jOG00umfag
  fit: [1.0119, 1.0314, .0030, .0009],
  poster: 'img/calzone.avif',
  video: 'video/calzone.mp4', focus: '92%', mobileH: '72%', rate: .85, fade: 1
};
const FRUEH_COVER = {    // Foto: unsplash.com/photos/0-BNgxJhmOg
  fit: [1.0109, 1.0325, .0036, 0],
  poster: 'img/frueh.avif',
  video: 'video/frueh.mp4', focus: '71%', mobileH: '74%', rate: .85, fade: 1,
  shade: [.94, .7, .14]   // helles Bild: links stärker abdunkeln, damit die Schrift lesbar bleibt
};
const KAFFEE_COVER = {   // Foto: unsplash.com/photos/T3fFz5W0Foc
  fit: [1.0114, 1.0320, .0035, .0005],
  poster: 'img/kaffee.avif',
  video: 'video/kaffee.mp4', focus: '82%', mobileH: '74%', rate: .85, fade: 1
};
const NUDELN_COVER = {   // Foto: unsplash.com/photos/ycPasxXvN_0
  fit: [1.0113, 1.0335, .0035, -.0004],
  poster: 'img/nudeln.avif',
  video: 'video/nudeln.mp4', focus: '91%', mobileH: '71%', rate: .85, fade: 1,
  shade: [.85, .45]
};
const SCHNITZEL_COVER = {   // Foto: unsplash.com/photos/MyfbM2QYF4o
  fit: [1.0117, 1.0320, .0031, .0002],
  poster: 'img/schnitzel.avif',
  video: 'video/schnitzel.mp4', focus: '82%', mobileH: '66%', rate: .85, fade: 1,
  shade: [.92, .6]   // der weiße Teller reicht weit nach links: dort stärker abdunkeln
};
const cov = $('cover');
let layer = null;   // Ebene des aktuellen Titelbilds. Beim Wechsel blendet die alte aus und die neue ein.
// Jede Ebene zeigt sofort die eingebettete Fassung des Bildes. Ist das Netz da, legt sich das Bild in voller Auflösung darüber
// und der Clip beginnt; bleibt es aus, steht das Standbild.
function coverSet(c) {
  stage.classList.toggle('has-cover', !!c);
  if (!c) { cov.querySelectorAll('video').forEach(v => v.pause()); return; }
  if (cov.dataset.src === c.video) { coverVisible(true); return; }
  cov.dataset.src = c.video;
  const old = [...cov.children], el = document.createElement('div');
  const sparsam = navigator.connection && navigator.connection.saveData;
  const still = !c.video || calm || sparsam;                 // weniger Bewegung oder Daten gewünscht → das Standbild bleibt
  const frei = !!c.fit && !SHARP.off;                        // mit Freigabe laden: nur dann darf die scharfe Ebene die Bilder lesen
  const cors = frei ? ' crossorigin="anonymous"' : '';
  const klein = BILD[c.poster];
  el.className = 'clayer' + (c.mobileH ? ' part' : '') + (frei && !still ? ' sharp' : '');
  el.style.setProperty('--cx', c.focus || '50%');
  el.style.setProperty('--ch', c.mobileH || '100%');
  ['--c1', '--c2', '--c3'].forEach((k, n) => { if (c.shade && c.shade[n] != null) el.style.setProperty(k, c.shade[n]); });
  el.innerHTML = `<div class="zoom"><img${klein ? '' : cors} src="${klein || c.poster}" alt="">` + (still ? '' : '<div class="vids">' + `<video${cors} muted playsinline preload="auto" src="${c.video}"></video>`.repeat(2) + '</div>') + '</div>';
  cov.appendChild(el);
  layer = el;
  const zoom = el.firstChild, img = zoom.firstChild, [a, b] = el.querySelectorAll('video');
  let gross = klein ? null : img, clipWeg = !a;             // gross: das Bild in voller Auflösung, sobald es da ist
  if (klein) img.addEventListener('error', () => { img.src = ohneAvif(c.poster); }, { once: true });   // AVIF nicht lesbar → JPEG
  // Laden mit Freigabe gescheitert, obwohl der Server erreichbar ist → dieses Titelbild noch einmal auf dem einfachen Weg (Clip über Standbild)
  const einfach = () => { if (!frei || SHARP.off) return; SHARP.off = true; if (layer !== el) return; cov.dataset.src = ''; el.remove(); coverSet(c); };
  const scharf = () => { if (frei && gross && !clipWeg && layer === el && el.classList.contains('on')) sharpStart(c, gross, a, b, zoom); };
  if (klein && !sparsam) {
    const hi = new Image();
    if (frei) hi.crossOrigin = 'anonymous';
    hi.alt = '';
    hi.className = 'hi';
    hi.onload = () => (hi.decode ? hi.decode().catch(() => {}) : Promise.resolve()).then(() => {
      if (layer !== el) return;
      if (clipWeg && a && frei) return einfach();          // Bild kam mit Freigabe, der Clip nicht
      img.after(hi);
      requestAnimationFrame(() => requestAnimationFrame(() => hi.classList.add('da')));
      gross = hi;
      scharf();
    });
    hi.onerror = () => { if (!frei) return; const probe = new Image(); probe.onload = einfach; probe.src = c.poster; };   // ohne Freigabe erreichbar? dann einfacher Weg; sonst ist das Netz zu
    hi.src = c.poster;
  } else if (!klein && frei) img.addEventListener('error', einfach);
  const fade = c.fade || .5, rate = c.rate || 1;
  if (a) {
    a.muted = b.muted = true;
    a.defaultPlaybackRate = b.defaultPlaybackRate = a.playbackRate = b.playbackRate = rate;
    b.style.transitionDuration = fade + 's';
    const tick = () => {
      const top = b.style.opacity === '1', act = top ? b : a, oth = top ? a : b;
      if (act.duration && act.currentTime >= act.duration - fade * rate && (oth.paused || oth.ended)) { oth.currentTime = 0; oth.play().catch(() => {}); b.style.opacity = top ? '0' : '1'; }
    };
    const ohneClip = () => {   // der Clip lädt nicht → das Standbild bleibt
      if (clipWeg) return;
      clipWeg = true;
      el.classList.remove('sharp');
      if (SHARP.cv && SHARP.cv.parentNode === zoom) { cancelAnimationFrame(SHARP.raf); SHARP.cv.remove(); }
      zoom.querySelector('.vids').remove();
      if (gross) einfach();                                  // das Bild kam, der Clip nicht: vielleicht fehlt nur die Freigabe
    };
    [a, b].forEach(v => { v.addEventListener('timeupdate', tick); v.addEventListener('error', ohneClip); });
  }
  const weg = () => old.forEach(o => {   // alte Ebenen: ausblenden, anhalten, danach entfernen
    if (o.dataset.weg) return;
    o.dataset.weg = 1;
    o.classList.remove('on');
    o.querySelectorAll('video').forEach(v => v.pause());
    setTimeout(() => o.remove(), 1100);
  });
  let da = false;
  const zeigen = () => {
    if (da || layer !== el) return;
    da = true;
    weg();
    el.classList.add('bereit');
    requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.add('on'); scharf(); }));
    if (!clipWeg && visible) a.play().catch(() => {});
  };
  const fertig = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(zeigen);
  if (img.complete && img.naturalWidth) fertig(); else img.addEventListener('load', fertig, { once: true });
  setTimeout(() => { if (!da && layer === el) weg(); }, 350);   // lädt das neue Bild noch, geht das alte schon – Text und Bild passen dann nie lange nicht zusammen
}
function coverVisible(yes) {
  const [a, b] = layer ? layer.querySelectorAll('video') : [];
  if (!a || !stage.classList.contains('has-cover') || !layer.classList.contains('bereit')) return;
  if (yes) (b.style.opacity === '1' ? b : a).play().catch(() => {}); else { a.pause(); b.pause(); }
}

// ---------- Scharfes Titelbild ----------
// Der Clip ist nur 1280 × 720 groß und liegt gegenüber dem Standbild leicht verschoben und gestaucht (fit: gemessen).
// Darum bleibt das Standbild in voller Auflösung stehen. Aus dem Clip kommt nur die Veränderung gegenüber seinem
// ersten Bild dazu (Dampf, Licht); wo sich wirklich etwas bewegt (Pizzastück), blendet der Shader auf den Clip über.
// Ohne WebGL oder ohne Freigabe der Quelle läuft der Clip wie bisher über dem Standbild.
const SHARP = { off: false };
function sharpInit() {
  if (SHARP.gl || SHARP.off) return !SHARP.off;
  const cv = document.createElement('canvas');
  const gl = cv.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) { SHARP.off = true; return false; }
  const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); return x; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 u;uniform sampler2D S,A,B,R;uniform vec4 f;uniform float k;uniform vec2 px;uniform vec2 lim;
vec3 cl(vec2 w){return mix(texture2D(A,w).rgb,texture2D(B,w).rgb,k);}
vec3 df(vec2 w){return cl(w)-texture2D(R,w).rgb;}
void main(){
  vec2 w=clamp((u-f.zw)/f.xy,0.,1.);
  vec3 d=(df(w)*2.+df(w+vec2(px.x,0.))+df(w-vec2(px.x,0.))+df(w+vec2(0.,px.y))+df(w-vec2(0.,px.y)))/6.;
  vec3 e=max(max(abs(d),abs(df(w+px*3.))),max(abs(df(w-px*3.)),max(abs(df(w+vec2(px.x,-px.y)*3.)),abs(df(w+vec2(-px.x,px.y)*3.)))));
  float m=smoothstep(lim.x,lim.y,max(max(e.r,e.g),e.b));   // Umgebung mitprüfen, damit an bewegten Kanten nichts vom alten Bild stehen bleibt
  gl_FragColor=vec4(mix(texture2D(S,u).rgb+d,cl(w),m),1.);
}`));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { SHARP.off = true; return false; }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  SHARP.tex = ['S', 'A', 'B', 'R'].map((n, i) => {   // Standbild, Clip A, Clip B, erstes Bild des Clips
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, t);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(q => gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]));
    gl.uniform1i(gl.getUniformLocation(pr, n), i);
    return t;
  });
  Object.assign(SHARP, { gl, cv, uf: gl.getUniformLocation(pr, 'f'), uk: gl.getUniformLocation(pr, 'k'), upx: gl.getUniformLocation(pr, 'px'), ulim: gl.getUniformLocation(pr, 'lim') });
  return true;
}
function sharpSize() {
  const cv = SHARP.cv;
  if (!cv || !cv.isConnected) return;
  const w = Math.max(cv.clientWidth, cv.clientHeight * 16 / 9) * Math.min(devicePixelRatio || 1, 3);
  const W = Math.round(Math.min(2720, Math.max(1280, w)));
  if (cv.width !== W) { cv.width = W; cv.height = Math.round(W * 9 / 16); if (SHARP.st) SHARP.st.last = -1; }
}
function sharpStart(c, img, a, b, host) {
  cancelAnimationFrame(SHARP.raf);
  if (!c.fit || !sharpInit()) return;
  const { gl, cv } = SHARP;
  cv.className = '';
  host.appendChild(cv);
  const st = SHARP.st = { last: -1, t0: performance.now() };
  sharpSize();
  const put = (i, src) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, SHARP.tex[i]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); };
  const frame = () => {
    if (SHARP.st !== st || !cv.isConnected) return;   // inzwischen ein anderes Titelbild → diese Schleife endet
    SHARP.raf = requestAnimationFrame(frame);
    if (!stage.classList.contains('has-cover')) return;
    try {
      if (!st.still) { if (!img.complete || !img.naturalWidth) return; put(0, img); st.still = true; }
      if (a.readyState < 2) return;
      if (!st.ref) {   // Bezug ist das erste Bild des Clips
        if (b.readyState >= 2 && b.paused && !b.currentTime) put(3, b);
        else if (a.currentTime < .12 || performance.now() - st.t0 > 1500) put(3, a);
        else return;
        st.ref = true;
      }
      const k = +getComputedStyle(b).opacity || 0, t = a.currentTime + b.currentTime * 7 + k;
      if (t === st.last) return;                       // kein neues Bild
      st.last = t;
      put(1, a);
      put(2, b.readyState >= 2 ? b : a);
      gl.uniform4f(SHARP.uf, c.fit[0], c.fit[1], c.fit[2], c.fit[3]);
      gl.uniform1f(SHARP.uk, k);
      gl.uniform2f(SHARP.upx, 1.5 / 1280, 1.5 / 720);
      gl.uniform2f(SHARP.ulim, c.lim ? c.lim[0] : .1, c.lim ? c.lim[1] : .3);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      cv.className = 'on';
    } catch (e) { SHARP.off = true; const l = cv.closest('.clayer'); if (l) l.classList.remove('sharp'); cv.remove(); }      // z. B. Quelle ohne Freigabe → der Clip läuft wie bisher
  };
  SHARP.raf = requestAnimationFrame(frame);
}

// ---------- Bewegtbild ----------
// Der Clip ist vor einfarbig blauem Hintergrund entstanden. Ein kleiner WebGL-Shader macht das Blau durchsichtig
// (Dampf und Schatten bleiben halb durchsichtig) – so steht das Riesenwort weiter hinter dem Gericht.
const live = { cv: null, key: null, vid: null, bg: null, on: false, moving: false, gen: 0, end: 0 };
const KEY_FS = `precision mediump float;uniform sampler2D t;uniform vec3 bg;varying vec2 v;
void main(){
  vec3 c=texture2D(t,v).rgb;
  float k=bg.b-max(bg.r,bg.g);
  float kk=(c.b-max(c.r,c.g))/k;                 // 0 = Gericht, 1 = reiner Hintergrund
  float a=1.-clamp((kk-.04)/.86,0.,1.);
  a*=sqrt(a);                                   // dämpft das Kompressionsrauschen im Schatten
  vec3 f=max(c-(1.-a)*bg,0.);
  f.b=min(f.b,max(f.r,f.g)+.04*a);
  float lift=c.r-bg.r;                           // heller als der Hintergrund: Dampf – dunkler: Schatten
  float aw=clamp(lift/(1.-bg.r),0.,1.);
  float w=smoothstep(.2,.5,kk)*smoothstep(0.,.06,lift);
  gl_FragColor=mix(vec4(f,a),vec4(vec3(aw),aw),w); // dünner Dampf wird weiß statt grau
}`;

function makeKeyer(cv) {
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); return x; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, KEY_FS));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(pr, 'p');
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [name, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, name, val);
  const ubg = gl.getUniformLocation(pr, 'bg');
  return (src, size, bg) => {
    if (cv.width !== size) cv.width = cv.height = size;
    gl.viewport(0, 0, size, size);
    gl.uniform3f(ubg, bg[0], bg[1], bg[2]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}
// Hintergrundfarbe aus den vier Ecken des Bildes lesen
function sampleBg(src) {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(src, 0, 0, 32, 32);
  const sum = [0, 0, 0];
  for (const [a, b] of [[0, 0], [28, 0], [0, 28], [28, 28]]) {
    const d = x.getImageData(a, b, 4, 4).data;
    for (let i = 0; i < d.length; i += 4) for (let j = 0; j < 3; j++) sum[j] += d[i + j];
  }
  return sum.map(v => v / (64 * 255));
}
function liveStop() { live.on = live.moving = false; live.gen++; if (live.vid) live.vid.pause(); }
function liveStart(m) {
  if (!live.cv) { live.cv = document.createElement('canvas'); live.cv.className = 'clip'; live.key = makeKeyer(live.cv); }
  if (!live.key) return false;                      // kein WebGL → es bleibt bei der Zeichnung
  dish.replaceChildren(live.cv);
  live.on = true;
  const gen = live.gen;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => { if (live.on && gen === live.gen && !live.moving) live.key(img, 1024, sampleBg(img)); };
  img.src = m.poster;
  // Das Standbild genügt, wenn der Gast weniger Bewegung oder weniger Daten wünscht
  if (!m.video || calm || (navigator.connection && navigator.connection.saveData)) return true;
  if (!live.vid) {
    live.vid = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, crossOrigin: 'anonymous', preload: 'auto' });
    live.vid.setAttribute('muted', '');
    live.vid.setAttribute('playsinline', '');
    live.vid.addEventListener('timeupdate', liveWrap);
  }
  const v = live.vid;
  if (v.dataset.src !== m.video) { v.dataset.src = m.video; v.src = m.video; live.bg = null; }
  live.end = m.loopEnd || 0;
  const frame = () => {
    if (!live.on || gen !== live.gen) return;
    liveWrap();
    if (v.readyState >= 2) { live.bg = live.bg || sampleBg(v); live.key(v, v.videoWidth, live.bg); live.moving = true; }
    v.requestVideoFrameCallback ? v.requestVideoFrameCallback(frame) : requestAnimationFrame(frame);
  };
  v.play().then(frame, () => {});                   // Autoplay abgelehnt → das Standbild bleibt stehen
  return true;
}
// Schleife vor dem Clipende schließen, wenn eine frühere Stelle besser zum Anfang passt
function liveWrap() { if (live.end && live.vid.currentTime >= live.end) live.vid.currentTime = 0; }
function liveVisible(yes) { if (live.on && live.vid && live.vid.dataset.src) yes ? live.vid.play().catch(() => {}) : live.vid.pause(); }

// ---------- Bühne: eine Folie pro Kategorie ----------
// acc/on = Akzentfarbe für die Seite darunter, falls die Bühnenfarbe dafür zu hell oder zu dunkel ist.
const S = [
  { id: 'pizza', tab: 'Pizza', word: 'PIZZA', bg: '#9b0127', fg: '#fff', ww: '#fff', food: 'pizza', cover: PIZZA_COVER, h: 'Pizza mit Liebe zubereitet.', ab: () => `${AZ.cat('pizza').items.length} ${T('Sorten')} · ${T('klein ab')} ${AZ.fmt(AZ.from('pizza'))}`, cta: 'Pizza-Karte ansehen', bits: ['tomate', 'basil', 'kaese', 'olive', 'basil', 'tomate', 'kaese'] },
  { id: 'pide', tab: 'Pide', word: 'PIDE', bg: '#dba11c', fg: '#2a1a08', ww: '#fff', acc: '#770a62', on: '#fff', food: 'pide', cover: PIDE_COVER, h: 'Herzhaft belegt, knusprig gebacken.', ab: () => `${T('ab')} ${AZ.fmt(AZ.from('pide'))}`, cta: 'Pide ansehen', bits: ['ei', 'tomate', 'kaese', 'zwiebel', 'basil', 'ei', 'tomate'] },
  { id: 'calzone', tab: 'Calzone', word: 'CALZONE', bg: '#043b2d', fg: '#fff', ww: '#fff', food: 'calzone', cover: CALZONE_COVER, h: 'Gefüllt, gefaltet, goldbraun.', ab: () => `${T('ab')} ${AZ.fmt(AZ.from('calzone'))}`, cta: 'Calzone ansehen', bits: ['kaese', 'tomate', 'basil', 'olive', 'kaese', 'tomate', 'basil'] },
  { id: 'nudeln', tab: 'Nudeln', word: 'NUDELN', bg: '#9b0127', fg: '#fff', ww: '#fff', food: 'pizza', cover: NUDELN_COVER, h: 'Frisch gekocht oder aus dem Ofen.', ab: () => `${AZ.cat('nudeln').items.length + AZ.cat('ueberbacken').items.length} ${T('Sorten')} · ${T('ab')} ${AZ.fmt(Math.min(AZ.from('nudeln'), AZ.from('ueberbacken')))}`, cta: 'Nudeln ansehen', bits: ['tomate', 'basil', 'kaese', 'tomate', 'basil', 'kaese', 'tomate'] },
  { id: 'schnitzel', tab: 'Schnitzel', word: 'SCHNITZEL', bg: '#043b2d', fg: '#fff', ww: '#fff', food: 'pizza', cover: SCHNITZEL_COVER, h: 'Knusprig paniert, frisch aus der Pfanne.', ab: () => `${AZ.cat('schnitzel').items.length} ${T('Sorten')} · ${T('ab')} ${AZ.fmt(AZ.from('schnitzel'))}`, cta: 'Schnitzel ansehen', bits: ['zwiebel', 'tomate', 'basil', 'zwiebel', 'tomate', 'basil', 'zwiebel'] },
  { id: 'burger', tab: 'Burger', word: 'BURGER', bg: '#241a16', fg: '#fff', ww: '#3a2c26', acc: '#f8b933', on: '#241a16', food: 'burger', cover: BURGER_COVER, h: '100 % homemade. 100 % halal.', ab: () => `${T('ab')} ${AZ.fmt(AZ.from('burger'))}`, cta: 'Burger ansehen', bits: ['sesam', 'zwiebel', 'tomate', 'kaese', 'sesam', 'zwiebel', 'sesam'] },
  { id: 'fruehstueck', tab: 'Frühstück', word: 'FRÜHSTÜCK', bg: '#f1dfc0', fg: '#2a1a12', ww: '#fbf2e0', acc: '#007da9', on: '#fff', food: 'fruehstueck', cover: FRUEH_COVER, h: 'Mit einem Pott Kaffee oder Tee.', ab: () => `${T('ab')} ${AZ.fmt(AZ.from('fruehstueck'))}`, cta: 'Frühstück ansehen', bits: ['ei', 'tomate', 'bohne', 'ei', 'basil', 'tomate', 'bohne'] },
  { id: 'heiss', tab: 'Kaffee', word: 'AUS:ZEIT', bg: '#770a62', fg: '#fff', ww: '#fff', food: 'kaffee', cover: KAFFEE_COVER, h: 'Deine Auszeit am Markt in Rüthen.', ab: () => `${T('Heißgetränke ab')} ${AZ.fmt(AZ.from('heiss'))}`, cta: 'Heißgetränke ansehen', bits: ['bohne', 'bohne', 'bohne', 'bohne', 'bohne', 'bohne', 'bohne'] }
];
// Plätze der schwebenden Zutaten: [links %, oben %, Größe vmin, Parallaxe, unscharf]
const SLOT = [[9, 22, 8, 22, 0], [82, 18, 10, 34, 1], [21, 42, 6.5, 14, 0], [76, 70, 8, 26, 0], [90, 46, 5, 10, 0], [4, 50, 11, 40, 1], [62, 10, 4.5, 8, 0]];
// Auf dem Handy steht der Text unter dem Teller – zwei Zutaten rücken dort in die Lücke über der Kategorieleiste.
const MOBIL = { 2: [8, 79, 6.5, 14, 0], 3: [84, 76, 8, 26, 0] };
const bitSlots = () => matchMedia('(max-width:760px)').matches ? SLOT.map((p, i) => MOBIL[i] || p) : SLOT;

// Die Uhrzeit wählt die erste Folie: morgens Frühstück, nachmittags Kaffee, sonst Pizza.
let gruss = '';
const grussNeu = () => { gruss = T(n.min < 300 ? 'Hallo' : n.min < 660 ? 'Guten Morgen' : n.min < 840 ? 'Mahlzeit' : n.min < 1080 ? 'Guten Tag' : 'Guten Abend'); };
grussNeu();
// ?kategori=burger öffnet die Seite direkt mit dieser Folie (für Anzeigen und Beiträge)
const wish = S.findIndex(s => s.id === new URLSearchParams(location.search).get('kategori'));
const start = wish >= 0 ? wish : Math.max(0, S.findIndex(s => s.id === (n.min >= 300 && n.min < 690 ? 'fruehstueck' : n.min >= 870 && n.min < 1020 ? 'heiss' : 'pizza')));
let cur = start, busy = false, auto = !calm, visible = true, anim = null;

function fitWord() {
  word.style.fontSize = '20px';
  const k = 20 / word.offsetWidth;
  word.style.fontSize = Math.min(stage.clientWidth * .94 * k, stage.clientHeight * .46) + 'px';
}

function paint(i, smooth) {
  const s = S[i];
  const hell = s.cover && s.fg !== '#fff';   // über einem Titelbild ist die Schrift immer hell
  root.style.setProperty('--s-bg', hell ? s.acc || '#241a16' : s.bg);
  root.style.setProperty('--s-fg', hell ? '#fff' : s.fg);
  root.style.setProperty('--s-word', s.ww);
  word.textContent = T(s.word);
  fitWord();
  coverSet(s.cover);
  const nx = S[(i + 1) % S.length].cover;   // das nächste Titelbild schon holen, damit der Wechsel weich überblendet
  if (nx && !(navigator.connection && navigator.connection.saveData)) { const im = paint.vorab = new Image(); if (nx.fit && !SHARP.off) im.crossOrigin = 'anonymous'; im.src = nx.poster; }
  liveStop();
  dish.classList.toggle('live', !!(s.media && liveStart(s.media)));
  if (!dish.classList.contains('live')) dish.innerHTML = FOOD[s.food]();
  $('kick').textContent = (i === start ? gruss + ' · ' : '') + `0${i + 1} / 0${S.length}`;
  $('h').textContent = T(s.h);
  $('ab').textContent = s.ab();
  $('go').textContent = T(s.cta) + ' ↓';
  $('go').href = '#' + s.id;
  $('bits').innerHTML = dish.classList.contains('live') ? '' : bitSlots().map((p, k) => `<i class="bit b-${s.bits[k]}${p[4] ? ' blur' : ''}" style="left:${p[0]}%;top:${p[1]}%;width:${p[2]}vmin;--d:${p[3]};--dl:${-k * 1.3}s"></i>`).join('');
  setTimeout(() => document.querySelectorAll('.bit').forEach(b => b.classList.add('in')), 40);
  [...picker.children].forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
  const b = picker.children[i];
  picker.scrollTo({ left: b.offsetLeft - (picker.clientWidth - b.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' });
}

function restart() {
  if (anim) anim.cancel();
  if (!auto || !visible) return;
  anim = prog.animate([{ width: '0%' }, { width: '100%' }], { duration: S[cur].cover ? 8500 : 6500, easing: 'linear' });
  anim.onfinish = () => show(cur + 1, 1);
}

function show(i, dir) {
  i = (i + S.length) % S.length;
  if (busy || i === cur) return;
  if (calm) { cur = i; paint(i); return; }
  busy = true;
  coverSet(S[i].cover);   // das Titelbild blendet schon über, während der Text wechselt
  const out = [
    dish.animate({ opacity: [1, 0] }, { duration: 300, fill: 'forwards' }),
    word.animate({ opacity: [1, 0] }, { duration: 380, easing: 'ease-in', fill: 'forwards' }),
    info.animate({ opacity: [1, 0], transform: ['none', 'translateY(-6px)'] }, { duration: 300, easing: 'ease-in', fill: 'forwards' })
  ];
  Promise.all(out.map(a => a.finished)).then(() => {
    cur = i;
    paint(i, true);
    out.forEach(a => a.cancel());
    dish.animate({ opacity: [0, 1] }, { duration: 600 });
    word.animate({ opacity: [0, 1], transform: ['scale(1.03)', 'none'] }, { duration: 900, easing: 'cubic-bezier(.2,.7,.2,1)' });
    info.animate({ opacity: [0, 1], transform: ['translateY(10px)', 'none'] }, { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' });
    busy = false;
    restart();
  });
}
// Sobald der Gast selbst wählt, hört das automatische Weiterblättern auf.
function userGo(i, dir) { auto = false; if (anim) anim.cancel(); show(i, dir); }

picker.innerHTML = S.map(s => `<button type="button" role="tab">${T(s.tab)}</button>`).join('');
picker.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const i = [...picker.children].indexOf(b);
  userGo(i, i > cur ? 1 : -1);
});
picker.addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const dir = e.key === 'ArrowRight' ? 1 : -1;
  userGo(cur + dir, dir);
  picker.children[(cur + dir + S.length) % S.length].focus();
});
$('prev').addEventListener('click', () => userGo(cur - 1, -1));
$('next').addEventListener('click', () => userGo(cur + 1, 1));

let sx = null;
stage.addEventListener('pointerdown', e => { sx = e.clientX; });
stage.addEventListener('pointerup', e => {
  if (sx == null) return;
  const dx = e.clientX - sx; sx = null;
  if (Math.abs(dx) > 50) userGo(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
});
stage.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const r = stage.getBoundingClientRect();
  stage.style.setProperty('--mx', (((e.clientX - r.left) / r.width - .5) * 2).toFixed(3));
  stage.style.setProperty('--my', (((e.clientY - r.top) / r.height - .5) * 2).toFixed(3));
});
// Kopfzeile wird fest, sobald die Bühne vorbei ist; das Weiterblättern ruht, wenn die Bühne kaum noch zu sehen ist.
function onScroll() {
  const h = stage.offsetHeight;
  kopf.classList.toggle('solid', scrollY > h - 90);   // die nächste Fläche schiebt sich ein Stück über die Bühne
  kopf.classList.toggle('dunkel', scrollY > 40 && scrollY <= h - 90);   // unterwegs über dem Titelbild: dunkler Grund, damit nichts durch das Logo scheint
  document.body.classList.toggle('past', scrollY > h - 90);
  const v = scrollY < h * .5;
  if (v !== visible) { visible = v; restart(); liveVisible(v); coverVisible(v); }
}
addEventListener('scroll', onScroll, { passive: true });

// ---------- Status, Anruf, Schnellzugriffe ----------
['tel', 'dcall', 'zcall', 'bcall'].forEach(id => { $(id).href = AZ.tel.href; });
$('addr').innerHTML = AZ.street + '<br>' + AZ.city;
$('route').href = AZ.maps;

// Alles, was Text in der gewählten Sprache trägt. Läuft beim Laden und bei jedem Sprachwechsel – ohne die Seite neu zu laden.
function texte() {
  st = AZ.status();
  statisch();
  grussNeu();
  [...picker.children].forEach((b, k) => { b.textContent = T(S[k].tab); });
  document.querySelectorAll('.dot').forEach(d => d.classList.toggle('zu', !st.open));
  $('st-lang').textContent = st.label;
  $('st-kurz').textContent = st.open ? (AZ.lang === 'en' ? 'till' : 'bis') + ' ' + st.until : st.next ? st.next.replace(/^(um|at) /, T('ab') + ' ').replace(/ (um|at) /, ' ').replace(/^(morgen|tomorrow) /, T('ab') + ' ') : T('Geschlossen');   // am Handy ganz kurz
  $('tel').innerHTML = AZ.icon('tel') + AZ.tel.text;
  $('dcall').innerHTML = AZ.icon('tel') + T('Anrufen');
  $('zcall').innerHTML = AZ.icon('tel') + T('Anrufen &amp; bestellen');
  $('bcall').innerHTML = AZ.icon('tel') + AZ.tel.text;
  // Über uns: nur Angaben, die aus Karte, Zeiten und Adresse folgen
  const L = (de, en) => AZ.lang === 'en' ? en : de;
  const offen = [0, 1, 2, 3, 4, 5, 6].filter(d => AZ.hours[d].length).length, zu = [1, 2, 3, 4, 5, 6, 0].find(d => !AZ.hours[d].length);
  const TAG = [['Sonntag', 'Sundays'], ['Montag', 'Mondays'], ['Dienstag', 'Tuesdays'], ['Mittwoch', 'Wednesdays'], ['Donnerstag', 'Thursdays'], ['Freitag', 'Fridays'], ['Samstag', 'Saturdays']];
  $('wzahl').textContent = AZ.menu.reduce((s, c) => s + c.items.length, 0) + L(' Gerichte & Getränke', ' dishes & drinks');
  rubrikenBauen();
  const zahl = z => `<span data-z="${z}">${z}</span>`;   // zählt beim ersten Erscheinen hoch
  $('fakten').innerHTML = [
    [AZ.street, L('mitten in Rüthen', 'in the heart of Rüthen')],
    [L('Rund ', 'Around ') + zahl(60), L('Plätze innen und außen', 'seats indoors and outdoors')],
    [zahl(AZ.menu.reduce((s, c) => s + c.items.length, 0)), L('Gerichte und Getränke auf der Karte', 'dishes and drinks on the menu')],
    [zahl(offen) + L(' Tage', ' days'), L('die Woche geöffnet', 'a week') + (zu == null ? '' : L(' · ' + TAG[zu][0] + ' Ruhetag', ' · closed on ' + TAG[zu][1]))]
  ].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  const worte = [L('essen', 'eat'), L('trinken', 'drink'), L('einkaufen', 'shop')], halb = Array.from({ length: 18 }, (_, i) => `<span>${worte[i % 3]}</span>`).join('');
  $('band').innerHTML = `<div>${halb}${halb}</div>`;   // zweimal dieselbe Reihe: läuft die erste aus dem Bild, steht die zweite an ihrer Stelle
  $('bst').textContent = st.label;
  document.querySelectorAll('.abzug').forEach(k => { const text = FOTOTEXT[k.dataset.foto]; k.firstChild.alt = L(text[0], text[1]); });

  // Gerichte, die „Aus Zeit“ im Namen tragen. Jede Karte zeigt das Titelbild ihrer Rubrik (Symbolfoto); ein Tipp auf das Bild springt zur Rubrik.
  $('haus').innerHTML = [[26, PIZZA_COVER], [41, CALZONE_COVER], [92, SCHNITZEL_COVER], [111, NUDELN_COVER]].map(([nr, bild]) => {
    const { c, it } = AZ.item(nr), i = c.items.indexOf(it);
    return `<article><a class="hpic" href="#${c.id}" aria-label="${AZ.tn(it[1])} – ${AZ.catName(c)}"><img alt="" data-src="${bild.poster}" style="object-position:${bild.card || bild.focus || '50%'} 50%"></a><small>${T('Nr.')} ${nr} · ${AZ.catName(c)}</small><b>${AZ.tn(it[1])}</b><div>${c.sizes ? AZ.addBtn(c, i, 'klein') + AZ.addBtn(c, i, 'groß') : AZ.addBtn(c, i, '')}</div></article>`;
  }).join('');
  if (hausDa) $('haus').querySelectorAll('img[data-src]').forEach(bildLaden);

  $('znote').textContent = st.open
    ? T('Der Zettel wird nicht abgeschickt – bestellt wird am Telefon.')
    : `${T('Gerade geschlossen, wir öffnen')} ${st.next}. ${T('Den Zettel kannst du schon vorbereiten.')}`;
  $('hours').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<tr class="${d === n.day ? 'heute' : ''}"><td>${T(AZ.DAYS[d])}</td><td>${AZ.hours[d].length ? AZ.hours[d].map(([a, b]) => AZ.hm(a) + '–' + AZ.hm(b)).join(' · ') : T('Ruhetag')}</td></tr>`).join('');
  $('foot').innerHTML = fuss();
  karteBauen();
  draw(true);
  paint(cur);
}

// Öffnungszeiten kurz gefasst: Tage mit gleichen Zeiten stehen in einer Zeile (Mo, Mi, Do)
function zeitenKurz() {
  const folge = [1, 2, 3, 4, 5, 6, 0], kurz = d => T(AZ.DAYS[d]).slice(0, AZ.lang === 'en' ? 3 : 2), gruppen = new Map();
  folge.forEach((d, i) => {
    const zeit = AZ.hours[d].map(([a, b]) => AZ.hm(a) + '–' + AZ.hm(b)).join(' · ') || T('Ruhetag');
    if (!gruppen.has(zeit)) gruppen.set(zeit, []);
    gruppen.get(zeit).push(i);
  });
  return [...gruppen].map(([zeit, tage]) => {
    const teile = [];
    tage.forEach(i => { const l = teile[teile.length - 1]; if (l && l[1] === i - 1) l[1] = i; else teile.push([i, i]); });
    return `<tr><td>${teile.map(([a, b]) => kurz(folge[a]) + (b > a ? (b - a > 1 ? '–' : ', ') + kurz(folge[b]) : '')).join(', ')}</td><td>${zeit}</td></tr>`;
  }).join('');
}
function fuss() {
  const L = (de, en) => AZ.lang === 'en' ? en : de;
  return `<div class="wrap fgitter">
    <div><h4>Aus:Zeit</h4><p>Cafe · Pizza &amp; More</p><p>${AZ.street}<br>${AZ.city}</p><p><a href="${AZ.tel.href}">${AZ.tel.text}</a><br><a href="${AZ.maps}" target="_blank" rel="noopener">${L('Route planen', 'Get directions')} →</a></p></div>
    <div><h4>${L('Öffnungszeiten', 'Opening hours')}</h4><table>${zeitenKurz()}</table><p class="fstatus"><i class="dot${st.open ? '' : ' zu'}"></i>${st.label}</p></div>
    <nav aria-label="${L('Fußzeile', 'Footer')}"><h4>${L('Auf dieser Seite', 'On this site')}</h4><a href="#karte">${L('Speisekarte', 'Menu')}</a><a href="#ueber">${L('Über uns', 'About us')}</a><a href="#feiern">${L('Feiern &amp; Trauerkaffee', 'Celebrations &amp; funeral receptions')}</a><a href="#besuch">${L('Anfahrt &amp; Zeiten', 'Find us &amp; hours')}</a></nav>
  </div>
  <div class="wrap fende"><span>© ${new Date().getFullYear()} Aus:Zeit</span><span><a href="#">${T('Impressum')}</a> · <a href="#">${T('Datenschutz')}</a> · <a href="#">${T('Allergene &amp; Zusatzstoffe')}</a></span></div>`;
}

// ---------- Bilder für Karten, Ebenen und „Über uns“ ----------
// Sie zeigen die eingebettete Fassung der Titelbilder – sofort da, auch ohne Netz. Nur wo die Fläche mehr braucht
// (eine große Ebene auf einem hochauflösenden Schirm), kommt das Original nach.
function bildLaden(img) {
  const url = img.dataset.src, klein = BILD[url];
  if (!img.dataset.w) {
    img.dataset.w = 1;
    img.addEventListener('load', () => img.classList.add('in'), { once: true });
    if (klein) img.addEventListener('error', () => { img.dataset.w = 2; img.src = ohneAvif(url); }, { once: true });   // AVIF nicht lesbar → JPEG
    if (!klein && !SHARP.off) img.crossOrigin = 'anonymous';
    img.src = klein || url;
  }
  if (!klein || img.dataset.w > 1 || (navigator.connection && navigator.connection.saveData)) return;
  if (!img.naturalWidth) { img.addEventListener('load', () => bildLaden(img), { once: true }); return; }   // erst messen, wenn die eingebettete Fassung da ist
  const r = img.parentElement.getBoundingClientRect();
  if (Math.max(r.width, r.height * 16 / 9) * Math.min(devicePixelRatio || 1, 3) < img.naturalWidth * 1.2) return;   // die eingebettete Fassung reicht für diese Größe
  img.dataset.w = 2;
  const g = new Image();
  if (!SHARP.off) g.crossOrigin = 'anonymous';
  g.onload = () => { if (!SHARP.off) img.crossOrigin = 'anonymous'; img.src = url; };
  g.src = url;
}
// Die Bilder der Hausgerichte laden, sobald die Karten ins Bild kommen – oder kurz nachdem die Bühne fertig geladen ist.
let hausDa = false;
function hausBilder() {
  if (hausDa) return;
  hausDa = true;
  $('haus').querySelectorAll('img[data-src]').forEach(bildLaden);
}
new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); hausBilder(); } }).observe($('haus'));
// Fotos vom Lokal: nicht als Galerie an einer Stelle, sondern als Abzüge über die Abschnitte verteilt – bei „Über uns“,
// bei den Feiern und an der Anfahrt. Sie laden, sobald ihr Abschnitt näher kommt. Je Foto: Name, Breite, Höhe.
const ABZUG = {
  ubild: [['lokal-tresen', 1440, 1072], ['lokal-weihnachten', 1210, 1600], ['lokal-winter', 1218, 1600]],
  fbild: [['lokal-lahmacun', 1210, 1598], ['lokal-terrasse', 1600, 1200], ['lokal-kaffee', 1600, 1200]],
  bbild: [['lokal-sommer', 1198, 1598]]
};
const FOTOTEXT = {
  'lokal-tresen': ['Herzlicher Empfang am Tresen vor der bunt gestreiften Wand', 'A warm welcome at the counter in front of the striped wall'],
  'lokal-weihnachten': ['Gastraum mit Weihnachtsbaum', 'Dining room with Christmas tree'],
  'lokal-winter': ['Cappuccino mit Lachgesicht im Schnee vor Aus:Zeit', 'Cappuccino with a smiley in the snow outside Aus:Zeit'],
  'lokal-lahmacun': ['Frisch aus der Küche: Lahmacun und Salat', 'Fresh from the kitchen: lahmacun and salad'],
  'lokal-terrasse': ['Terrasse vor dem Eingang', 'Terrace by the entrance'],
  'lokal-kaffee': ['Kaffee und Kuchen auf der Terrasse', 'Coffee and cake on the terrace'],
  'lokal-sommer': ['Aus:Zeit von außen mit Terrasse im Sommer', 'Aus:Zeit from outside with its terrace in summer']
};
Object.entries(ABZUG).forEach(([id, fotos]) => {
  const ort = $(id);
  ort.innerHTML = fotos.map(([n, w, h]) => `<button class="abzug" type="button" data-foto="${n}" data-breite="${w}" style="--r:${w}/${h}"><img alt="" data-src="img/${n}.avif"></button>`).join('');
  new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); ort.querySelectorAll('img').forEach(bildLaden); } }, { rootMargin: '300px 0px' }).observe(ort);
});
// Großansicht: Ein Klick auf einen Abzug zeigt das Foto groß. Von dort geht es mit Wischen, den Pfeilen oder den
// Pfeiltasten zum nächsten Foto; ein Klick daneben, × oder Esc schließt die Ansicht wieder.
const gross = $('gross'), grossBild = $('gross-bild');
const abzuege = () => [...document.querySelectorAll('.abzug')];
function grossSetzen(knopf) {
  const alle = abzuege(), n = knopf.dataset.foto, vorschau = knopf.firstChild;
  gross.dataset.foto = gross.dataset.ziel = n;
  grossBild.style.setProperty('--r', knopf.style.getPropertyValue('--r'));
  grossBild.style.setProperty('--w', knopf.dataset.breite);
  grossBild.alt = vorschau.alt;
  grossBild.src = vorschau.currentSrc || ohneAvif(vorschau.dataset.src);   // erst die Fassung, die schon geladen ist …
  const g = new Image();                                                     // … dann das große Foto
  g.onload = () => { if (gross.dataset.foto === n) grossBild.src = g.src; };
  g.onerror = () => { g.onerror = null; g.src = `img/${n}.jpg`; };
  g.src = `img/${n}.avif`;
  $('gross-zahl').textContent = `${alle.indexOf(knopf) + 1} / ${alle.length}`;
}
function grossZeigen(knopf) {
  if (!gross.showModal) return;
  abzuege().forEach(k => bildLaden(k.firstChild));   // die Nachbarn stehen bereit, bevor jemand weiterblättert
  grossBild.style.translate = '';
  grossSetzen(knopf);
  gross.showModal();
  if (calm || !gross.animate) return;
  gross.animate({ opacity: [0, 1] }, { duration: 240, easing: 'ease-out' });
  grossBild.animate({ transform: ['scale(.93)', 'none'] }, { duration: 440, easing: 'cubic-bezier(.2,.8,.2,1)' });
}
// d = 1: nächstes Foto, d = -1: voriges; nach dem letzten kommt wieder das erste. von = wie weit der Finger das Foto schon gezogen hat
let grossNr = 0;
async function grossWeiter(d, von) {
  const alle = abzuege(), neu = alle[(alle.findIndex(k => k.dataset.foto === gross.dataset.ziel) + d + alle.length) % alle.length];
  gross.dataset.ziel = neu.dataset.foto;   // schnell hintereinander geblättert: jeder Schritt zählt, gezeigt wird nur das letzte Ziel
  const nr = ++grossNr;
  grossBild.getAnimations().forEach(a => a.cancel());
  grossBild.style.translate = '';
  if (calm || !grossBild.animate) { grossSetzen(neu); return; }
  const weg = -d * Math.min(innerWidth * .5, 260);
  const aus = grossBild.animate({ translate: [`${von || 0}px 0`, `${weg}px 0`], opacity: [1, 0] }, { duration: 170, easing: 'ease-in', fill: 'forwards' });
  await aus.finished.catch(() => {});
  if (nr !== grossNr) return;
  grossSetzen(neu);
  await Promise.race([grossBild.decode ? grossBild.decode().catch(() => {}) : 0, new Promise(r => setTimeout(r, 400))]);   // erst zeigen, wenn das neue Foto da ist
  if (nr !== grossNr) return;
  aus.cancel();
  grossBild.animate({ translate: [`${-weg * .6}px 0`, '0px 0'], opacity: [0, 1] }, { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
}
function grossZu() {
  if (!gross.open || gross.dataset.zu) return;
  if (calm || !gross.animate) { gross.close(); return; }
  gross.dataset.zu = 1;
  const aus = gross.animate({ opacity: [1, 0] }, { duration: 180, easing: 'ease-in', fill: 'forwards' });
  const ende = () => { delete gross.dataset.zu; gross.close(); aus.cancel(); };
  aus.finished.then(ende, ende);
}
document.addEventListener('click', e => { const knopf = e.target.closest('.abzug'); if (knopf) grossZeigen(knopf); });
gross.addEventListener('click', e => {
  const pfeil = e.target.closest('.gross-pfeil');
  if (pfeil) grossWeiter(+pfeil.dataset.d);
  else if (Date.now() - wisch.zeit > 400) grossZu();   // ein Wisch ist kein Klick
});
gross.addEventListener('cancel', e => { e.preventDefault(); grossZu(); });   // Esc blendet genauso aus wie ein Klick
gross.addEventListener('keydown', e => { if (e.key === 'ArrowRight') grossWeiter(1); else if (e.key === 'ArrowLeft') grossWeiter(-1); });
gross.addEventListener('wheel', e => e.preventDefault(), { passive: false });   // die Seite dahinter bleibt stehen
// Wischen: Das Foto folgt dem Finger; weit genug gezogen, kommt das nächste, sonst federt es zurück. Zwei Finger vergrößern wie gewohnt.
const wisch = { x: null, y: 0, dx: 0, quer: false, zeit: 0 };
gross.addEventListener('touchstart', e => {
  wisch.x = e.touches.length === 1 && !e.target.closest('button') ? e.touches[0].clientX : null;
  wisch.y = e.touches[0].clientY; wisch.dx = 0; wisch.quer = false;
}, { passive: true });
gross.addEventListener('touchmove', e => {
  if (e.touches.length > 1) { wisch.x = null; grossBild.style.translate = ''; return; }
  e.preventDefault();
  if (wisch.x == null) return;
  wisch.dx = e.touches[0].clientX - wisch.x;
  if (!wisch.quer && Math.abs(wisch.dx) > 8 && Math.abs(wisch.dx) > Math.abs(e.touches[0].clientY - wisch.y)) wisch.quer = true;
  if (wisch.quer) grossBild.style.translate = `${wisch.dx}px 0`;
}, { passive: false });
gross.addEventListener('touchend', () => {
  if (wisch.x == null || !wisch.quer) { wisch.x = null; return; }
  wisch.x = null; wisch.zeit = Date.now();
  if (Math.abs(wisch.dx) > 56) { grossWeiter(wisch.dx < 0 ? 1 : -1, wisch.dx); return; }
  grossBild.style.translate = '';
  if (!calm && grossBild.animate) grossBild.animate({ translate: [`${wisch.dx}px 0`, '0px 0'] }, { duration: 220, easing: 'ease-out' });
});
if (!(navigator.connection && navigator.connection.saveData)) {
  const spaeter = () => setTimeout(hausBilder, 3000);
  if (document.readyState === 'complete') spaeter(); else addEventListener('load', spaeter);
}

// ---------- Die Karte: 16 Ebenen oder Liste ----------
const menuEl = $('menu');
const KATBILD = { fruehstueck: FRUEH_COVER, pizza: PIZZA_COVER, pide: PIDE_COVER, calzone: CALZONE_COVER, schnitzel: SCHNITZEL_COVER, nudeln: NUDELN_COVER, burger: BURGER_COVER, heiss: KAFFEE_COVER,
  // Rubriken ohne eigenes Titelbild: echte Fotos von Unsplash (freie Lizenz), vorläufig – bis Fotos aus dem Haus da sind (Nachweise im README)
  extras: { poster: 'img/extras.avif', card: '40%' },
  hollandaise: { poster: 'img/hollandaise.avif', card: '50%' },
  pizzabroetchen: { poster: 'img/pizzabroetchen.avif', card: '60%' },
  rollos: { poster: 'img/rollos.avif', card: '50%' },
  ueberbacken: { poster: 'img/ueberbacken.avif', card: '50%' },
  snacks: { poster: 'img/snacks.avif', card: '45%' },
  soft: { poster: 'img/soft.avif', card: '48%' },
  alkohol: { poster: 'img/alkohol.avif', card: '28%' }
};
// Rubriken ohne Foto: eine Farbfläche aus den Farben des Logos [Fläche, Ziffer], links die Streifen
const KATFARBE = { extras: ['#fdfcb3', '#770a62'], hollandaise: ['#770a62', '#dcb7d9'], pizzabroetchen: ['#d9e9ac', '#043b2d'], rollos: ['#007da9', '#fdfcb3'], ueberbacken: ['#9b0127', '#dcb7d9'], snacks: ['#dcb7d9', '#770a62'], soft: ['#d9e9ac', '#007da9'], alkohol: ['#043b2d', '#d9e9ac'] };
const EBENEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg>';
const WISCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/><path d="M3 12h18"/></svg>';
const PFEIL = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const kleinQ = matchMedia('(max-width:980px)'), leisteQ = matchMedia('(min-width:1240px)');   // ab hier stehen die Rubriken der Karte links untereinander
const TRINKEN = ['soft', 'alkohol', 'heiss'];
const LL = (de, en) => AZ.lang === 'en' ? en : de;
function aufKarte() { return document.body.classList.contains('s-karte'); }
let ansicht = kleinQ.matches ? 'wisch' : 'katman', gewaehlt = false;   // Normalfall: am Handy und Tablet seitlich wischen, am Rechner die Ebenen
try { const g = localStorage.getItem('az-ansicht3'); if (g === 'katman' || g === 'wisch') { ansicht = g; gewaehlt = true; } } catch (e) {}   // die eigene Wahl des Gastes geht vor
let wi = 0, wrand = 0, wischGeladen = -1, zieht = null, gleitet = false, gezogenUm = 0, gewinkt = false, winkt = false;   // Wischen: Karte vorn, Rand am Handy, laufende Geste, laufende Fahrt
let cards = [], catLinks = [], nat = [], hoch = [], haft = [], luecke = 22, ltop = 140, aktiv = -1, laufTick = false;
const probe = document.body.appendChild(Object.assign(document.createElement('div'), { style: 'position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none' }));
const katmanAn = () => menuEl.classList.contains('katman') && !menuEl.classList.contains('flach');
const wischAn = () => menuEl.classList.contains('wisch') && !menuEl.classList.contains('flach');
const bildWache = new IntersectionObserver(es => es.forEach(e => {
  if (wischAn()) return;   // beim Wischen liegen alle Karten übereinander – dort lädt wischStellen() nur die Karte vorn und ihre Nachbarn
  const img = e.isIntersecting && !menuEl.classList.contains('flach') && e.target.querySelector('.lay-pic img[data-src]');
  if (img) bildLaden(img);
}), { rootMargin: '500px 0px' });
const groesse = new ResizeObserver(() => { if (!groesse.t) groesse.t = requestAnimationFrame(() => { groesse.t = 0; katmanMass(); }); });

function karteBauen() {
  bildWache.disconnect();
  groesse.disconnect();
  AZ.renderMenu(menuEl, { add: true, spy: false });
  menuEl.querySelector('.mz-tools').insertAdjacentHTML('beforeend', `<div class="mz-view" role="group" aria-label="${T('Ansicht')}">` +
    [['wisch', T('Wischen'), WISCH], ['katman', T('Ebenen'), EBENEN]].map(([v, name, icon]) => `<button type="button" data-v="${v}" aria-pressed="${v === ansicht}" aria-label="${name}">${icon}<span>${name}</span></button>`).join('') + '</div>');
  cards = [...menuEl.querySelectorAll('.mz-cat')];
  catLinks = [...menuEl.querySelectorAll('.mz-cats a')];
  katmanMass.bilder = false;
  catLinks.forEach((a, i) => {   // für die Liste links am breiten Bildschirm: kleines Bild, Anzahl, zwei Überschriften
    const c = AZ.cat(a.getAttribute('href').slice(1));
    if (!c) return;
    a.insertAdjacentHTML('afterbegin', '<i aria-hidden="true"></i>');
    a.insertAdjacentHTML('beforeend', `<small>${c.items.length}</small>`);
    if (i === 0) a.insertAdjacentHTML('beforebegin', `<span class="cgrp">${LL('Essen', 'Food')}</span>`);
    if (c.id === TRINKEN[0]) a.insertAdjacentHTML('beforebegin', `<span class="cgrp">${LL('Getränke', 'Drinks')}</span>`);
  });
  cards.forEach((c, i) => {
    const body = document.createElement('div'), pic = document.createElement('div');
    body.className = 'lay-body';
    body.append(...c.childNodes);
    const bild = KATBILD[c.id], farbe = KATFARBE[c.id] || ['#770a62', '#dcb7d9'], nr = String(i + 1).padStart(2, '0');
    pic.className = 'lay-pic';
    pic.innerHTML = bild
      ? `<div class="lay-fig"><img alt="" data-src="${bild.poster}" style="object-position:${bild.card || bild.focus || '50%'} 50%"><span class="lay-nr">${nr} / ${cards.length}</span></div>`
      : `<div class="lay-fig typo" style="--pb:${farbe[0]};--pf:${farbe[1]}"><i></i><b>${nr}</b></div>`;
    pic.firstChild.insertAdjacentHTML('beforeend', `<div class="lay-nav"><button type="button" data-w="-1" aria-label="${T('Vorherige Rubrik')}"${i ? '' : ' disabled'}>${PFEIL('M15 6l-6 6 6 6')}</button><button type="button" data-w="1" aria-label="${T('Nächste Rubrik')}"${i < cards.length - 1 ? '' : ' disabled'}>${PFEIL('M9 6l6 6-6 6')}</button></div>`);
    const nachbar = d => { const n = cards[i + d]; return n ? AZ.catName(AZ.cat(n.id)) : ''; };   // unten noch einmal, mit Namen: wer die Karte zu Ende gelesen hat, blättert von dort weiter
    body.insertAdjacentHTML('beforeend', `<div class="lay-fuss">${i ? `<button type="button" data-w="-1">${PFEIL('M15 6l-6 6 6 6')}<span>${nachbar(-1)}</span></button>` : ''}${i < cards.length - 1 ? `<button type="button" data-w="1"><span>${nachbar(1)}</span>${PFEIL('M9 6l6 6-6 6')}</button>` : ''}</div>`);
    c.append(pic, body);
    bildWache.observe(c);
    groesse.observe(c);
  });
  menuEl.classList.toggle('katman', ansicht === 'katman');
  menuEl.classList.toggle('wisch', ansicht === 'wisch');
  menuEl.classList.remove('flach');
  wi = Math.min(wi, cards.length - 1);
  wischGeladen = -1;
  aktiv = -1;
  katmanMass();
}

// Maße der Ebenen: wo jede Karte ohne das Anheften stünde (nat), wie hoch sie ist (hoch) und wo sie haften bleibt (haft).
// Daraus rechnet lauf() beim Blättern, ohne die Seite zu vermessen.
// Eine Karte, die auf den Schirm passt, bleibt unter der Rubrikenleiste stehen. Eine längere läuft weiter, bis ihr Ende
// etwa in der Mitte des Schirms steht – so lassen sich die letzten Gerichte in Ruhe nach oben ziehen, bevor die nächste Karte sie zudeckt.
function katmanMass() {
  if (!cards.length || !aufKarte()) return;
  const chips = menuEl.querySelector('.mz-cats');
  ltop = kopf.offsetHeight + (leisteQ.matches ? 14 : (chips ? chips.offsetHeight : 64) + 4);
  if (leisteQ.matches && !katmanMass.bilder) {   // kleine Bilder in der Liste links – erst, wenn sie gebraucht werden
    katmanMass.bilder = true;
    catLinks.forEach(a => { const b = KATBILD[a.getAttribute('href').slice(1)], i = a.querySelector('i'); if (b && i) { i.style.backgroundImage = `url("${BILD[b.poster] || b.poster}")`; i.style.backgroundPosition = (b.card || b.focus || '50%') + ' 50%'; } });
  }
  menuEl.style.setProperty('--ltop', ltop + 'px');
  cards.forEach(c => { c._p = -1; });
  const werkzeug = menuEl.querySelector('.mz-tools');
  wrand = wischAn() && innerWidth <= 980 && werkzeug ? Math.max(0, Math.min(24, Math.round(werkzeug.getBoundingClientRect().left))) : 0;
  menuEl.style.setProperty('--wrand', wrand + 'px');
  if (!wischAn()) { menuEl.querySelector('.mz-list').style.height = ''; cards.forEach(c => { c.classList.remove('an', 'nah'); c.style.transition = ''; }); }
  if (katmanAn()) {
    const list = menuEl.querySelector('.mz-list');
    const lbot = parseFloat(getComputedStyle(menuEl).getPropertyValue('--lbot')) || 20, svh = probe.offsetHeight || innerHeight;
    const frei = svh - ltop - lbot, mitte = ltop + frei * .52;
    luecke = parseFloat(getComputedStyle(list).rowGap) || 0;
    let y = list.getBoundingClientRect().top + scrollY + (parseFloat(getComputedStyle(list).paddingTop) || 0);
    nat = cards.map((c, i) => {
      const h = c.offsetHeight, at = y;
      y += h + luecke;
      hoch[i] = h;
      haft[i] = h <= frei + 1 ? ltop : Math.round(mitte - h);
      c.style.setProperty('--st', haft[i] + 'px');
      c.style.transformOrigin = '50% ' + (ltop - haft[i]) + 'px';   // um die Kante unter der Rubrikenleiste schrumpfen, auch bei langen Karten
      return at;
    });
  } else {
    cards.forEach(c => { c.style.transform = c.style.opacity = c.style.visibility = ''; });
    if (wischAn()) { wischGeladen = -1; wischStellen(); }
  }
  lauf();
}

// ---------- Wischen ----------
const wListe = () => menuEl.querySelector('.mz-list');
const wSchritt = () => cards[wi].offsetWidth + (wrand ? Math.max(6, wrand - 10) : 12);   // am Handy bleibt vom Nachbarn ein Streifen im Bild
const wVy = () => Math.max(0, Math.round(ltop - wListe().getBoundingClientRect().top - 14));   // so weit ist die Karte vorn schon durchgeblättert
const wBild = c => { const img = c && c.querySelector('.lay-pic img[data-src]'); if (img) bildLaden(img); };
// Stellt die Karte vorn und ihre beiden Nachbarn hin. dx: so weit hat der Finger die Karten gerade verschoben.
// Die Nachbarn stehen immer auf Höhe der Rubrikenleiste, auch wenn die Karte vorn schon weit durchgeblättert ist.
function wischStellen(dx = 0, weich = false) {
  const list = wListe(), a = cards[wi];
  if (!a || !list) return;
  const schritt = wSchritt(), vy = wVy();
  cards.forEach((c, i) => {
    const rel = i - wi, nah = Math.abs(rel) === 1;
    c.classList.toggle('an', rel === 0);
    c.classList.toggle('nah', nah);
    c.style.transition = weich && !calm ? 'transform .34s cubic-bezier(.2,.8,.2,1)' : 'none';
    c.style.transform = rel === 0 ? (dx ? `translate3d(${dx}px,0,0)` : '') : nah ? `translate3d(${rel * schritt + dx}px,${vy}px,0)` : '';
  });
  if (dx) return;
  const h = a.offsetHeight + 26 + 'px';
  if (list.style.height !== h) list.style.height = h;
  if (wischGeladen !== wi) { wischGeladen = wi; [a, cards[wi - 1], cards[wi + 1]].forEach(wBild); }
  if (!gewinkt && !calm && wi < cards.length - 1) { const t = list.getBoundingClientRect().top; if (t > 0 && t < innerHeight * .55) { gewinkt = true; setTimeout(wink, 450); } }
}
function wink() {   // einmal kurz anrucken, wenn die Karte ins Bild kommt: hier geht es seitlich weiter
  if (zieht || gleitet || !wischAn()) return;
  winkt = true;
  wischStellen(-36, true);
  setTimeout(() => { winkt = false; if (!zieht && !gleitet && wischAn()) wischStellen(0, true); }, 380);
}
// Fährt zur Karte n. Liegt sie weiter weg, rückt sie für die Fahrt an die Stelle des Nachbarn.
// Am Ende steht die neue Karte mit ihrem Anfang unter der Rubrikenleiste – ohne dass das Bild springt.
function wischZu(n, sofort) {
  n = Math.max(0, Math.min(cards.length - 1, n));
  if (!wischAn() || gleitet) return;
  if (n === wi) { wischStellen(0, true); return; }
  const list = wListe(), von = wi, dir = n > von ? 1 : -1, a = cards[von], b = cards[n], schritt = wSchritt(), vy = wVy();
  const ende = () => {
    gleitet = false;
    wi = n;
    const ziel = scrollY - vy;
    cards.forEach(c => { c.style.transition = 'none'; });
    list.style.height = b.offsetHeight + 26 + 'px';
    if (vy > 0) scrollTo({ top: ziel, behavior: 'instant' });
    wischStellen();
    lauf();
  };
  if (sofort || calm) return ende();
  gleitet = true;
  wBild(b);
  if (Math.abs(n - von) > 1) {
    const nb = cards[von + dir];
    nb.classList.remove('nah');
    nb.style.transform = '';
    b.classList.add('nah');
    b.style.transition = 'none';
    b.style.transform = `translate3d(${dir * schritt}px,${vy}px,0)`;
    void b.offsetWidth;
  }
  a.style.transition = b.style.transition = 'transform .34s cubic-bezier(.2,.8,.2,1)';
  a.style.transform = `translate3d(${-dir * schritt}px,0,0)`;
  b.style.transform = `translate3d(0,${vy}px,0)`;
  setTimeout(ende, 360);
}
// Die Geste: erst wenn der Finger klar seitlich zieht, folgen die Karten; nach oben und unten blättert die Seite selbst.
menuEl.addEventListener('pointerdown', e => {
  if (!wischAn() || gleitet || e.pointerType === 'mouse' || !e.target.closest('.mz-list')) return;
  zieht = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, fest: false, xAlt: e.clientX, tAlt: performance.now(), v: 0 };
});
menuEl.addEventListener('pointermove', e => {
  if (!zieht || e.pointerId !== zieht.id) return;
  const dx = e.clientX - zieht.x, dy = e.clientY - zieht.y;
  if (!zieht.fest) {
    if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { zieht = null; return; }
    if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    zieht.fest = true;
    zieht.ab = Math.sign(dx) * 10;
    try { wListe().setPointerCapture(e.pointerId); } catch (err) {}
  }
  let d = dx - zieht.ab;
  if ((wi === 0 && d > 0) || (wi === cards.length - 1 && d < 0)) d *= .3;   // am Anfang und am Ende gibt die Karte nur zäh nach
  const t = performance.now();
  if (t - zieht.tAlt > 16) { zieht.v = (e.clientX - zieht.xAlt) / (t - zieht.tAlt); zieht.xAlt = e.clientX; zieht.tAlt = t; }
  zieht.dx = d;
  wischStellen(d);
});
const wischLos = e => {
  if (!zieht || e.pointerId !== zieht.id) return;
  const z = zieht;
  zieht = null;
  if (!z.fest) return;
  gezogenUm = performance.now();
  const weit = e.type === 'pointerup' && (Math.abs(z.dx) > cards[wi].offsetWidth * .22 || (Math.abs(z.v) > .45 && Math.sign(z.v) === Math.sign(z.dx)));
  const n = weit ? wi - Math.sign(z.dx) : wi;
  if (n < 0 || n >= cards.length || n === wi) wischStellen(0, true); else wischZu(n);
};
menuEl.addEventListener('pointerup', wischLos);
menuEl.addEventListener('pointercancel', wischLos);
menuEl.addEventListener('click', e => { if (performance.now() - gezogenUm < 350) { e.stopPropagation(); e.preventDefault(); } }, true);   // nach dem Ziehen kein Tipp auf den Preis darunter
menuEl.addEventListener('click', e => { const b = e.target.closest('.lay-nav button,.lay-fuss button'); if (b && wischAn()) wischZu(wi + +b.dataset.w); });
addEventListener('keydown', e => {
  if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || !wischAn() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  const r = wListe().getBoundingClientRect();
  if (r.top < innerHeight * .5 && r.bottom > innerHeight * .5) wischZu(wi + (e.key === 'ArrowRight' ? 1 : -1));
});
let radUm = 0, radZuletzt = 0, radSumme = 0;   // Trackpad am Rechner: seitlich streichen blättert genauso
menuEl.addEventListener('wheel', e => {
  if (!wischAn() || !e.target.closest('.mz-list') || Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.5) return;
  e.preventDefault();
  const t = performance.now();
  if (t - radZuletzt > 220) radSumme = 0;
  radZuletzt = t;
  if (t - radUm < 650) return;
  radSumme += e.deltaX;
  if (Math.abs(radSumme) > 50) { radUm = t; const d = Math.sign(radSumme); radSumme = 0; wischZu(wi + d); }
}, { passive: false });
// Beim Blättern: die Karte, über die sich die nächste schiebt, tritt zurück (kleiner, ein Stück nach oben, zuletzt durchsichtig).
// Das beginnt erst, wenn die Karte haftet – also wenn die nächste sie wirklich zu überdecken anfängt.
function lauf() {
  if (!cards.length || !aufKarte()) return;
  const vh = innerHeight, y = scrollY;
  let jetzt = 0;
  if (wischAn()) { if (!(zieht && zieht.fest) && !gleitet && !winkt) wischStellen(); jetzt = wi; }
  else if (katmanAn()) {
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i], ab = haft[i] + hoch[i] + luecke;   // steht die nächste Karte hier, haftet diese
      const p = i + 1 < cards.length ? Math.min(1, Math.max(0, (ab - (nat[i + 1] - y)) / (ab - ltop))) : 0;
      if (nat[i] - y <= ltop + (vh - ltop) * .3) jetzt = i;
      if (c._p === p) continue;
      c._p = p;
      const e = p * p * (3 - 2 * p), o = p < .45 ? 1 : 1 - Math.pow((p - .45) / .55, 2);
      c.style.transform = p && !calm ? `translateY(${(-34 * e).toFixed(1)}px) scale(${(1 - .07 * e).toFixed(4)})` : '';
      c.style.opacity = p && !calm ? o.toFixed(3) : '';
      c.style.visibility = p >= 1 ? 'hidden' : '';
    }
  } else cards.forEach((c, i) => { if (!c.hidden && c.getBoundingClientRect().top <= ltop + 90) jetzt = i; });
  if (jetzt !== aktiv && catLinks[jetzt]) {
    aktiv = jetzt;
    catLinks.forEach((l, i) => i === jetzt ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
    const a = catLinks[jetzt], nav = a.parentElement;
    nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, top: a.offsetTop - nav.clientHeight / 2 + a.offsetHeight / 2, behavior: 'smooth' });
  }
}
addEventListener('scroll', () => { if (!laufTick) { laufTick = true; requestAnimationFrame(() => { laufTick = false; lauf(); }); } }, { passive: true });

// Sprung zu einer Rubrik. Angeheftete Karten haben keine verlässliche Lage, darum geht es über die berechnete Stelle.
function zuRubrik(id, weich) {
  const i = cards.findIndex(c => c.id === id);
  if (i < 0) return false;
  if (wischAn()) {   // Karte nach vorn holen und, wenn nötig, die Liste unter die Rubrikenleiste rücken
    const r = wListe().getBoundingClientRect(), imBild = r.top < innerHeight * .8 && r.bottom > ltop + 60;
    wischZu(i, weich === false || !imBild);
    if (weich === false || !imBild || r.top + 14 > ltop + 4) scrollTo({ top: wListe().getBoundingClientRect().top + scrollY + 14 - ltop + 2, behavior: weich === false ? 'instant' : 'smooth' });
    return true;
  }
  if (!katmanAn()) return false;   // in der Trefferliste genügt der gewöhnliche Sprung
  scrollTo({ top: nat[i] - ltop + 2, behavior: weich === false ? 'instant' : 'smooth' });
  return true;
}
// ---------- Zwei Ansichten in einer Datei: Startseite und Karte ----------
const istKartenZiel = id => id === 'karte' || id === 'menu' || AZ.menu.some(c => c.id === id);
function seiteSetzen(id) {   // stellt die Ansicht passend zum Ziel ein und rückt dorthin
  const karte = istKartenZiel(id), war = aufKarte();
  sheet(false, true);
  document.body.classList.toggle('s-karte', karte);
  if (karte) {
    if (!war) scrollTo({ top: 0, behavior: 'instant' });
    katmanMass();
    if (id !== 'karte' && id !== 'menu') zuRubrik(id, false);
  } else {
    const el = id && $(id);
    scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - kopf.offsetHeight - 8 : 0, behavior: 'instant' });
  }
  onScroll();
  lauf();
  hinweis();
}
let heimY = 0;   // Stelle auf der Startseite, von der aus die Karte geöffnet wurde – dorthin führt „zurück“
function gehe(id) {   // Wechsel zwischen den beiden Ansichten: kurz ausblenden, umstellen, einblenden
  if (istKartenZiel(id) === aufKarte()) return false;   // gleiche Ansicht: der gewöhnliche Sprung genügt
  if (!aufKarte()) heimY = scrollY;
  try { history.pushState(null, '', '#' + id); } catch (e) {}   // eingebettet ohne eigene Adresse (z. B. im iframe) nicht erlaubt – der Wechsel geht trotzdem
  const m = document.querySelector('main');
  if (calm || document.hidden || !m.animate) { seiteSetzen(id); return true; }
  const aus = m.animate({ opacity: [1, 0] }, { duration: 170, easing: 'ease-in', fill: 'forwards' });
  aus.finished.then(() => { seiteSetzen(id); aus.cancel(); m.animate({ opacity: [0, 1] }, { duration: 340, easing: 'ease-out' }); }, () => seiteSetzen(id));
  return true;
}
addEventListener('popstate', () => {
  const id = location.hash.slice(1), heim = aufKarte() && !id;
  seiteSetzen(id);
  if (heim) scrollTo({ top: heimY, behavior: 'instant' });
});
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.metaKey || e.ctrlKey || e.defaultPrevented) return;
  // Alle Sprünge innerhalb der Seite laufen hier und nie über den gewöhnlichen Weg des Browsers:
  // eingebettet (z. B. im iframe) hat die Seite keine eigene Adresse, dort führte ein „#ziel“ aus der Seite hinaus.
  e.preventDefault();
  const id = a.getAttribute('href').slice(1);
  if (!id && !a.matches('.logo,.kzur')) return;   // Platzhalter (Impressum …) führen noch nirgends hin
  if (gehe(id) || (id && zuRubrik(id))) return;
  const el = id && $(id);
  if (el) el.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'start' });
  else scrollTo({ top: 0, behavior: calm ? 'instant' : 'smooth' });
});
// Die Kacheln der Startseite
const rWache = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { const g = $('rgrid'); g.classList.add('da'); g.querySelectorAll('img[data-src]').forEach(bildLaden); } }, { rootMargin: '200px 0px' });
function rubrikenBauen() {
  const g = $('rgrid');
  g.innerHTML = AZ.menu.map((c, i) => {
    const b = KATBILD[c.id], ab = AZ.from(c.id);
    return `<a class="rk" href="#${c.id}" style="--i:${i}">${b ? `<img alt="" data-src="${b.poster}" style="object-position:${b.card || b.focus || '50%'} 50%">` : ''}<span><b>${AZ.catName(c)}</b><small>${c.items.length} ${TRINKEN.includes(c.id) ? LL('Getränke', 'drinks') : LL('Gerichte', 'dishes')}${ab ? ' · ' + T('ab') + ' ' + AZ.fmt(ab) : ''}</small></span><i class="rk-go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></i></a>`;
  }).join('');
  $('rzahl').textContent = AZ.menu.length + LL(' Rubriken · ', ' categories · ') + AZ.menu.reduce((s, c) => s + c.items.length, 0) + LL(' Gerichte & Getränke', ' dishes & drinks');
  if (calm) g.classList.add('da');
  if (g.classList.contains('da')) g.querySelectorAll('img[data-src]').forEach(bildLaden); else rWache.observe(g);
}

// Suche oder Filter: die Treffer stehen als schlichte Liste da (halb leere Ebenen sähen kaputt aus).
function flachPruefen() {
  const an = !!menuEl.querySelector('.mz-search input').value.trim() || !!menuEl.querySelector('.mz-filters [aria-pressed=true]');
  if (an === menuEl.classList.contains('flach')) return;
  menuEl.classList.toggle('flach', an);
  aktiv = -1;
  katmanMass();
}
function ansichtSetzen(v, merken = true) {
  if (v === ansicht) return;
  const list = menuEl.querySelector('.mz-list'), bei = cards[Math.max(0, aktiv)];
  const inKarte = $('karte').getBoundingClientRect().top < ltop;   // steht der Gast schon in der Karte, bleibt er bei seiner Rubrik
  const aus = list.animate({ opacity: [1, 0] }, { duration: 200, fill: 'forwards' });
  aus.finished.then(() => {
    ansicht = v;
    if (merken) { gewaehlt = true; try { localStorage.setItem('az-ansicht3', v); } catch (e) {} }
    menuEl.classList.toggle('katman', v === 'katman');
    menuEl.classList.toggle('wisch', v === 'wisch');
    if (bei) wi = Math.max(0, cards.indexOf(bei));
    menuEl.querySelectorAll('.mz-view button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
    cards.forEach(c => { bildWache.unobserve(c); bildWache.observe(c); });
    aktiv = -1;
    katmanMass();
    if (inKarte && bei && !zuRubrik(bei.id, false)) scrollTo({ top: bei.getBoundingClientRect().top + scrollY - ltop - 6, behavior: 'instant' });
    lauf();
    aus.cancel();
    list.animate({ opacity: [0, 1], transform: ['translateY(14px)', 'none'] }, { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
  });
}
kleinQ.addEventListener('change', () => { if (!gewaehlt) ansichtSetzen(kleinQ.matches ? 'wisch' : 'katman', false); });   // Fenster schmaler oder breiter gezogen, Tablet gedreht
menuEl.addEventListener('input', flachPruefen);
menuEl.addEventListener('click', e => {
  const v = e.target.closest('.mz-view button');
  if (v) return ansichtSetzen(v.dataset.v);
});
menuEl.addEventListener('mz-filter', flachPruefen);   // die Karte meldet jede Änderung an Suche und Filtern

// ---------- Bestellzettel: reine Merkhilfe im Browser des Gastes, es wird nichts abgeschickt ----------
const cart = new Map();
// Was nicht mehr zur Karte passt (Gericht verschoben oder gestrichen, Preis geändert), fällt beim Laden weg.
try {
  JSON.parse(localStorage.getItem('az-zettel') || '[]').forEach(x => {
    const [id, i, size] = String(x.key).split(':'), c = AZ.cat(id), it = c && c.items[+i];
    if (it && it[1] === x.name && (size === 'klein' ? it[3] : it[2]) === x.price) cart.set(x.key, x);
  });
} catch (e) {}
const merken = () => { try { localStorage.setItem('az-zettel', JSON.stringify([...cart.values()])); } catch (e) {} };
// Der Zettel merkt sich nur, welches Gericht gemeint ist – Name und Rubrik kommen in der gewählten Sprache aus der Karte.
const view = x => { const [id, i, size] = x.key.split(':'), c = AZ.cat(id), it = c && c.items[+i]; return it ? { nr: it[0], name: AZ.tn(it[1]), cat: AZ.catName(c), size: size ? T(size) : '' } : x; };
const title = x => { const v = view(x); return (v.nr ? T('Nr.') + ' ' + v.nr + ' ' : '') + v.name; };

// Die Zeilen des Zettels bleiben stehen und werden nur angepasst. So kann eine neue Zeile weich aufgehen, eine gestrichene
// weich zugehen, und der ganze Zettel wächst und schrumpft weich, wenn er sich füllt oder leert.
const WEICH = 'cubic-bezier(.3,.7,.2,1)';
const innen = el => { const cs = getComputedStyle(el); return cs.boxSizing === 'border-box' ? el.offsetHeight : el.offsetHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - parseFloat(cs.borderTopWidth) - parseFloat(cs.borderBottomWidth); };
function klappen(li, auf) {   // eine Zeile geht weich auf oder zu
  const cs = getComputedStyle(li), offen = { height: innen(li) + 'px', paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom }, zu = { height: '0px', paddingTop: '0px', paddingBottom: '0px' };
  li.style.overflow = 'hidden';
  const lauf = li.animate(auf ? [zu, offen] : [{ ...offen, opacity: 1 }, { ...zu, opacity: 0 }], { duration: auf ? 380 : 320, easing: WEICH, fill: auf ? 'none' : 'forwards' });
  lauf.finished.then(() => { if (auf) li.style.overflow = ''; else li.remove(); }, () => { if (!auf) li.remove(); });
}
function hoeheWeich(el, vorher) {   // el war eben noch „vorher“ hoch – weich zur neuen Höhe
  const nachher = el.offsetHeight;
  if (calm || !el.animate || Math.abs(vorher - nachher) < 2) return;
  const rand = nachher - innen(el), frei = () => { el.style.overflow = ''; };
  el.style.overflow = 'hidden';
  el.animate({ height: [Math.max(0, vorher - rand) + 'px', nachher - rand + 'px'] }, { duration: 420, easing: WEICH }).finished.then(frei, frei);
}
function draw(still) {
  const items = [...cart.values()], z = $('zlist'), kasten = $('zettel'), voll = $('zfull'), leer = $('zempty');
  const count = items.reduce((s, x) => s + x.qty, 0), sum = items.reduce((s, x) => s + x.qty * x.price, 0);
  const ruhig = still || calm || document.hidden || !z.animate, war = !voll.hidden, ist = count > 0, hVor = kasten.offsetHeight;
  const zeilen = new Map([...z.children].filter(l => !l._weg).map(l => [l.dataset.k, l]));
  const fuellen = () => {
    items.forEach(x => {
      const v = view(x);
      let li = zeilen.get(x.key);
      const neu = !li;
      if (neu) {
        li = document.createElement('li');
        li.dataset.k = x.key;
        li.innerHTML = '<div class="zn"><b></b><small></small> <button type="button" class="zw"></button></div><div class="zq"><button type="button" data-d="-1">−</button><span></span><button type="button" data-d="1">+</button></div><em></em><input class="zwi" type="text" maxlength="60" enterkeyhint="done" autocomplete="off" hidden>';
        li.querySelectorAll('.zq button').forEach(b => { b.dataset.k = x.key; });
        z.appendChild(li);
      }
      zeilen.delete(x.key);
      const [minus, plus] = li.querySelectorAll('.zq button'), wunsch = li.querySelector('.zw'), feld = li.querySelector('.zwi');
      minus.setAttribute('aria-label', T('Eins weniger'));
      plus.setAttribute('aria-label', T('Eins mehr'));
      li.querySelector('b').innerHTML = title(x);
      li.querySelector('small').innerHTML = v.cat + (v.size ? ' · ' + v.size : '');
      li.querySelector('.zq span').textContent = x.qty;
      li.querySelector('em').textContent = AZ.fmt(x.qty * x.price);
      wunsch.textContent = T('+ Wunsch');
      feld.placeholder = T('z. B. ohne Zwiebeln');
      feld.setAttribute('aria-label', T('Wunsch zu diesem Gericht'));
      if (document.activeElement !== feld) { feld.value = x.note || ''; feld.hidden = !x.note; wunsch.hidden = !!x.note; }
      if (neu && !ruhig && war) klappen(li, true);
    });
    zeilen.forEach(li => { if (ruhig) li.remove(); else { li._weg = true; li.style.pointerEvents = 'none'; klappen(li, false); } });
  };
  const tausch = () => { leer.hidden = cart.size > 0; voll.hidden = !cart.size; };
  if (ruhig || war === ist) { fuellen(); tausch(); }
  else if (ist) {   // der erste Eintrag: der Zettel wächst weich, der Inhalt blendet ein
    fuellen(); tausch();
    hoeheWeich(kasten, hVor);
    voll.animate({ opacity: [0, 1] }, { duration: 420, easing: 'ease-out' });
  } else {   // der letzte Eintrag ist gestrichen oder der Zettel geleert: erst ausblenden, dann weich zusammenziehen
    const fertig = lauf => {
      lauf.cancel();
      if (cart.size) return;   // inzwischen liegt wieder etwas darauf
      const h = kasten.offsetHeight;
      z.innerHTML = '';
      tausch();
      hoeheWeich(kasten, h);
      leer.animate({ opacity: [0, 1] }, { duration: 380, easing: 'ease-out' });
    };
    const aus = voll.animate({ opacity: [1, 0] }, { duration: 240, easing: 'ease-in', fill: 'forwards' });
    aus.finished.then(() => fertig(aus), () => {});
  }
  if (ist || !war || ruhig) $('zsum').textContent = AZ.fmt(sum);   // beim Ausblenden bleibt die alte Summe stehen
  $('dcount').textContent = count;
  hinweis();
  $('dsum').textContent = count ? AZ.fmt(sum) : T('noch leer');
  merken();
}
// Ein Gericht kommt auf den Zettel: ein kleines Bild der Rubrik fliegt im Bogen vom Preis zum Zettel (am Handy zur Leiste unten),
// erst bei der Ankunft zählt der Zettel weiter und nickt kurz.
const schmal = matchMedia('(max-width:980px)');
const blatt = () => !schmal.matches && !aufKarte();   // Startseite am Rechner: dort ist der Zettel ein Blatt, das über der Marke aufgeht
const zettelOffen = () => !!sheet.an;
function hinweis(kurz) {   // am Rechner: kleine Marke unten rechts. Auf der Karte zeigt sie sich kurz, wenn der Zettel gerade nicht im Bild ist, und führt
  const zahl = [...cart.values()].reduce((s, x) => s + x.qty, 0), fest = blatt() && (zahl > 0 || zettelOffen());   // zu ihm. Auf der Startseite bleibt sie stehen, solange etwas notiert ist, und öffnet den Zettel an Ort und Stelle.
  let h = $('zhin');
  if (!h) {
    if (!kurz && !fest) return null;
    h = document.body.appendChild(Object.assign(document.createElement('a'), { id: 'zhin', className: 'zhin', href: '#karte' }));
    h.addEventListener('click', e => { if (blatt()) { e.preventDefault(); sheet(!zettelOffen()); } });
    h.addEventListener('keydown', e => { if (e.key === ' ' && blatt()) { e.preventDefault(); h.click(); } });
    void h.offsetWidth;   // erst zeichnen, dann einblenden
  }
  h.textContent = T('Zettel') + ' · ' + zahl;
  h.classList.toggle('fest', fest);
  h.classList.toggle('offen', fest && zettelOffen());
  if (fest) { h.setAttribute('role', 'button'); h.setAttribute('aria-expanded', zettelOffen()); }
  else { h.removeAttribute('role'); h.removeAttribute('aria-expanded'); }
  if (kurz) {
    h.classList.add('da');
    clearTimeout(hinweis.t);
    hinweis.t = setTimeout(() => h.classList.remove('da'), 2800);
  }
  return h;
}
schmal.addEventListener('change', () => sheet(false, true));
function landen(key, neu, still) {
  draw(still);
  if (still) return;
  const puls = (el, mitte, ms) => el && el.animate([{ transform: 'none' }, { ...mitte, offset: .35 }, { transform: 'none' }], { duration: ms || 440, easing: 'cubic-bezier(.3,.7,.3,1)' });
  if (schmal.matches) { if (!zettelOffen()) puls($('dopen'), { transform: 'scale(1.06)' }); }
  else puls(blatt() && !zettelOffen() ? $('zhin') : $('zettel'), { transform: 'translateY(-7px)' });
  puls($('dcount'), { transform: 'scale(1.5)', backgroundColor: '#dcb7d9' }, 500);
  puls($('zsum'), { transform: 'scale(1.14)' }, 400);
  const z = $('zlist'), li = [...z.children].find(l => l.dataset.k === key && !l._weg);
  if (!li) return;
  if (z.scrollHeight > z.clientHeight) z.scrollTop = li.offsetTop - z.offsetTop - 8;
  li.animate(neu
    ? [{ opacity: 0, transform: 'translateY(12px)', backgroundColor: '#dcb7d9' }, { opacity: 1, transform: 'none', backgroundColor: 'rgba(220,183,217,0)' }]
    : [{ backgroundColor: '#dcb7d9' }, { backgroundColor: 'rgba(220,183,217,0)' }], { duration: 750, easing: 'ease-out' });
  if (!neu) puls(li.querySelector('.zq span'), { transform: 'scale(1.7)' }, 420);
}
function add(x, btn) {
  const c = cart.get(x.key), neu = !c;
  if (c) c.qty++; else cart.set(x.key, { ...x, qty: 1 });
  btn.classList.remove('hit'); void btn.offsetWidth; btn.classList.add('hit');
  if (calm || document.hidden || !document.body.animate) return landen(x.key, neu, true);
  // Ziel: am Handy die Zahl in der Leiste, am Rechner der Zettel – ist er nicht im Bild, die kleine Marke unten rechts
  let ziel = schmal.matches ? $('dcount') : $('zettel').querySelector('h3'), r = ziel.getBoundingClientRect();
  if (!schmal.matches && (!r.width || r.bottom < 0 || r.top > innerHeight || (blatt() && !zettelOffen()))) r = hinweis(true).getBoundingClientRect();
  const von = btn.getBoundingClientRect(), x0 = von.left + von.width / 2, y0 = von.top + von.height / 2;
  const dx = r.left + r.width / 2 - x0, dy = r.top + r.height / 2 - y0, oben = Math.min(0, dy) - 64, ms = Math.round(Math.min(950, 560 + Math.hypot(dx, dy) * .35));
  const bild = (btn.closest('article,.mz-cat') || document.body).querySelector('.hpic img.in,.lay-pic img.in');
  const f = document.createElement('div'), k = f.appendChild(document.createElement('i'));
  f.className = 'flug';
  f.style.left = x0 + 'px';
  f.style.top = y0 + 'px';
  if (bild) k.style.backgroundImage = `url("${bild.currentSrc || bild.src}")`;
  else { const farbe = KATFARBE[x.key.split(':')[0]] || ['#770a62', '#fff']; k.style.backgroundColor = farbe[0]; k.style.color = farbe[1]; k.textContent = '+1'; }
  document.body.appendChild(f);
  f.animate({ transform: ['translateX(0)', `translateX(${dx}px)`] }, { duration: ms, easing: 'cubic-bezier(.35,0,.7,1)', fill: 'forwards' });
  k.animate([
    { transform: 'translateY(0) scale(.3)', opacity: 0, easing: 'cubic-bezier(.2,.6,.4,1)' },
    { transform: `translateY(${oben * .62}px) scale(1)`, opacity: 1, offset: .22, easing: 'cubic-bezier(.2,.4,.5,1)' },
    { transform: `translateY(${oben}px) scale(1)`, opacity: 1, offset: .48, easing: 'cubic-bezier(.55,0,.9,.55)' },
    { transform: `translateY(${dy}px) scale(.3)`, opacity: .9 }
  ], { duration: ms, fill: 'forwards' }).finished.then(() => { f.remove(); landen(x.key, neu); }, () => { f.remove(); landen(x.key, neu, true); });
}
// Zettel auf und zu. Am Handy gleitet er von unten ins Bild und der Hintergrund dunkelt ab (CSS). Auf der Startseite am Rechner fährt er wie ein Bon aus einem
// Schlitz über der Marke: Das Blatt wandert nach oben, sichtbar ist nur, was schon über dem Schlitz liegt. Der Schatten kommt erst danach.
const BON = [{ transform: 'translateY(100%)', clipPath: 'inset(0 -40px calc(100% - 10px) -40px)' }, { transform: 'none', clipPath: 'inset(-40px -40px -10px -40px)' }];
// Die Zeilen des Zettels erscheinen beim Öffnen nacheinander (ab der neunten gemeinsam, damit niemand warten muss).
const zeilenRein = (von, ab) => [...$('zlist').children].forEach((li, i) => li.animate([{ opacity: 0, transform: von }, { opacity: 1, transform: 'none' }], { duration: 300, delay: ab + Math.min(i, 8) * 55, easing: 'ease-out', fill: 'backwards' }));
function sheet(open, sofort) {
  const z = $('zettel'), war = zettelOffen();
  if (sheet.lauf) { const l = sheet.lauf; sheet.lauf = null; l.cancel(); }
  sheet.an = open;
  $('shade').classList.toggle('an', open && schmal.matches);
  if (!blatt() || sofort || calm || !z.animate || open === war) {
    z.classList.toggle('open', open); z.classList.toggle('satt', open);
    if (open && !war && schmal.matches && !sofort && !calm && z.animate) zeilenRein('translateY(10px)', 210);
  }
  else if (open) {
    z.classList.add('open');
    const l = sheet.lauf = z.animate(BON, { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' });
    l.finished.then(() => { if (sheet.lauf === l) { sheet.lauf = null; z.classList.add('satt'); } }, () => {});
    zeilenRein('translateX(-10px)', 170);
  } else {
    z.classList.remove('satt');
    const l = sheet.lauf = z.animate([BON[1], BON[0]], { duration: 280, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' });
    l.finished.then(() => { if (sheet.lauf === l) { sheet.lauf = null; z.classList.remove('open'); l.cancel(); } }, () => {});
  }
  hinweis();
}
// Das Blatt schließt sich bei einem Klick daneben (nicht beim Notieren eines Gerichts) und mit Escape.
document.addEventListener('click', e => { if (blatt() && zettelOffen() && !e.composedPath().some(el => el.id === 'zettel' || el.id === 'zhin') && !e.target.closest('.mz-add')) sheet(false); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape' || !zettelOffen()) return; const heim = blatt(); sheet(false); if (heim && $('zhin')) $('zhin').focus(); });

document.addEventListener('click', e => {
  const a = e.target.closest('.mz-add');
  if (a) return add(AZ.pick(a), a);
  const q = e.target.closest('.zq button');
  if (q) {
    const x = cart.get(q.dataset.k), li = q.closest('li');
    if (!x || li._weg) return;
    x.qty += +q.dataset.d;
    if (x.qty < 1) cart.delete(x.key);
    draw();
    if (x.qty > 0 && !calm && li.animate) {   // Zahl nickt kurz, Preis und Summe blenden weich um
      li.querySelector('.zq span').animate([{ transform: 'none' }, { transform: 'scale(1.3)', offset: .4 }, { transform: 'none' }], { duration: 320, easing: WEICH });
      [li.querySelector('em'), $('zsum')].forEach(el => el.animate({ opacity: [.3, 1] }, { duration: 320, easing: 'ease-out' }));
    }
  }
});
// Wunsch zu einem Gericht („ohne Zwiebeln“): eine Zeile zum Beschreiben, die nur da ist, wenn sie gebraucht wird.
$('zlist').addEventListener('click', e => {
  const w = e.target.closest('.zw');
  if (!w) return;
  const li = w.closest('li'), feld = li.querySelector('.zwi'), h = li.offsetHeight;
  w.hidden = true;
  feld.hidden = false;
  hoeheWeich(li, h);
  feld.focus({ preventScroll: true });
});
$('zlist').addEventListener('input', e => {
  const x = e.target.matches('.zwi') && cart.get(e.target.closest('li').dataset.k);
  if (x) { x.note = e.target.value.trim(); merken(); }
});
$('zlist').addEventListener('focusout', e => {
  if (!e.target.matches('.zwi')) return;
  const li = e.target.closest('li'), x = cart.get(li.dataset.k), text = (x && x.note) || '', h = li.offsetHeight;
  e.target.value = text;
  e.target.hidden = !text;
  li.querySelector('.zw').hidden = !!text;
  if (!text) hoeheWeich(li, h);
});
$('zlist').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.zwi')) e.target.blur(); });
$('dopen').addEventListener('click', () => sheet(true));
$('zclose').addEventListener('click', () => sheet(false));
$('shade').addEventListener('click', () => sheet(false));
$('zclear').addEventListener('click', () => { cart.clear(); draw(); });
$('zcopy').addEventListener('click', async () => {
  const lines = [...cart.values()].map(x => `${x.qty}× ${title(x)}${x.size ? ' (' + view(x).size + ')' : ''}${x.note ? ' – ' + x.note : ''}`);
  try { await navigator.clipboard.writeText([T('Bestellung bei Aus:Zeit'), ...lines, T('Summe') + ': ' + $('zsum').textContent].join('\n')); $('zcopy').textContent = T('Kopiert ✓'); }
  catch (e) { $('zcopy').textContent = T('Kopieren hier nicht möglich'); }
  setTimeout(() => { $('zcopy').textContent = T('Zettel kopieren'); }, 1800);
});

// Anfrageformular: noch ohne Versand
$('form').addEventListener('submit', e => { e.preventDefault(); $('fnote').textContent = T('Im Entwurf wird noch nichts gesendet – hier kommt später der Versand an das Lokal.'); });

// ---------- Sprachwahl: ohne Neuladen, die Texte blenden weich um ----------
function lesestelle() {   // welcher Abschnitt steht unter der Kopfleiste, und wie weit ist er durchgeblättert? (die Seite ist je Sprache verschieden lang)
  const top = kopf.offsetHeight + 8;
  if (katmanAn() && aktiv >= 0 && nat.length && $('karte').getBoundingClientRect().top < top) return { id: cards[aktiv].id, d: Math.round(scrollY + ltop - nat[aktiv]), katman: true };
  if (wischAn() && cards[wi] && $('karte').getBoundingClientRect().top < top && wListe().getBoundingClientRect().bottom > top) return { id: cards[wi].id, d: wVy(), wisch: true };
  let at = null;
  document.querySelectorAll('main section[id]').forEach(el => { const r = el.getBoundingClientRect(); if (r.top <= top && r.bottom > top) at = { id: el.id, d: Math.round(top - r.top) }; });
  return at;
}
function hin(pos) {
  const el = pos && pos.id !== 'stage' && $(pos.id);
  if (!el) return;
  if (pos.wisch && wischAn()) { wi = Math.max(0, cards.indexOf(el)); wischGeladen = -1; wischStellen(); scrollTo({ top: wListe().getBoundingClientRect().top + scrollY + 14 - ltop + pos.d, behavior: 'instant' }); }
  else if (pos.katman && katmanAn()) scrollTo({ top: nat[cards.indexOf(el)] - ltop + pos.d, behavior: 'instant' });
  else scrollTo({ top: el.getBoundingClientRect().top + scrollY - kopf.offsetHeight - 8 + pos.d, behavior: 'instant' });
}
let wechselt = false;
function sprache(l) {
  if (l === AZ.lang || wechselt) return;
  wechselt = true;
  const teile = [...document.querySelectorAll('.info,.word,.picker,.links,.pill,.weiter,.rubriken,.haus,.karte,.ueber,.feiern,.besuch,.fuss,.dock')];
  const pos = lesestelle();
  const aus = teile.map(el => el.animate({ opacity: [1, 0] }, { duration: calm ? 1 : 220, easing: 'ease-in', fill: 'forwards' }));
  Promise.all(aus.map(a => a.finished)).then(() => {
    AZ.setLang(l);
    try { const q = new URLSearchParams(location.search); q.set('lang', l); history.replaceState(null, '', '?' + q + location.hash); } catch (e) {}
    texte();
    document.querySelectorAll('.sprache a').forEach(a => a.hreflang === l ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    hin(pos);
    lauf();
    aus.forEach(a => a.cancel());
    teile.forEach(el => el.animate({ opacity: [0, 1] }, { duration: calm ? 1 : 420, easing: 'ease-out' }));
    wechselt = false;
  });
}
document.querySelectorAll('.sprache a').forEach(a => {
  if (a.hreflang === AZ.lang) a.setAttribute('aria-current', 'true');
  a.addEventListener('click', e => { e.preventDefault(); sprache(a.hreflang); });
});

// ---------- Bewegung beim Blättern ----------
// Abschnitte blenden weich ein, wenn sie ins Bild kommen; Zahlen zählen dabei einmal hoch.
if (!calm && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('bewegt');
  const zaehlen = el => {
    const ziel = +el.dataset.z, t0 = performance.now();
    const schritt = t => {
      const p = Math.min(1, Math.max(0, (t - t0) / 1100));
      el.textContent = Math.round(ziel * (1 - (1 - p) ** 3));
      if (p < 1 && el.isConnected) requestAnimationFrame(schritt);
    };
    requestAnimationFrame(schritt);
  };
  const wache = new IntersectionObserver((es, io) => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    e.target.classList.add('da');
    e.target.querySelectorAll('[data-z]').forEach(zaehlen);
  }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.auf').forEach(el => wache.observe(el));
}
// Am Handy liegt die Leiste mit Anrufen und Zettel über dem unteren Rand. Steht dort gerade ein dunkler Abschnitt,
// läuft die Seite unter der Leiste dunkel aus statt hell. (Die Wache prüft nur die Unterkante des Schirms.)
const dunkel = new Set();
const dWache = new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting) dunkel.add(e.target); else dunkel.delete(e.target); });
  document.body.classList.toggle('unten-dunkel', dunkel.size > 0);
}, { rootMargin: '-100% 0px 0px 0px' });
[$('ueber'), $('foot')].forEach(el => dWache.observe(el));

texte();
if (istKartenZiel(location.hash.slice(1))) seiteSetzen(location.hash.slice(1));   // Adresse zeigt schon auf die Karte
onScroll();
restart();
addEventListener('resize', fitWord);
addEventListener('resize', sharpSize);
addEventListener('resize', katmanMass);
if (document.fonts) document.fonts.ready.then(() => { fitWord(); katmanMass(); });
