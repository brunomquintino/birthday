'use strict';

/* ================= CONFIGURAÇÃO DA MÚSICA =================
   videoId : gravação oficial (canal Rhino) de Frankie Valli – "Can't Take My Eyes Off You"
   start   : segundo em que o trecho "You'd be like heaven to touch..." começa.
   ATENÇÃO : este valor é uma estimativa e AINDA NÃO foi conferido de ouvido.
   Para testar sem editar código, abra o site com  ?start=NN  (ex.: index.html?start=14). */
const SONG = { videoId: 'J36z7AnhvOM', start: 11 };
const qs = new URLSearchParams(location.search);
if (qs.has('start') && Number(qs.get('start')) >= 0) SONG.start = Number(qs.get('start'));

const $ = (s) => document.querySelector(s);
const NS = 'http://www.w3.org/2000/svg';
const el = (name, attrs = {}, parent) => {
  const n = document.createElementNS(NS, name);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
};

/* ---------- corações flutuantes ---------- */
function buildHearts() {
  const box = $('.hearts');
  const r = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < 16; i++) {
    const h = document.createElement('span');
    h.className = 'heart';
    h.style.cssText = `--x:${r(2, 96).toFixed(1)}%;--y:${r(4, 92).toFixed(1)}%;--s:${r(9, 20).toFixed(0)}px;` +
      `--t:${r(16, 28).toFixed(1)}s;--w:${(-r(0, 28)).toFixed(1)}s;--dx:${r(-40, 40).toFixed(0)}px`;
    box.appendChild(h);
  }
}

/* ---------- as três gerberas (SVG desenhado em código) ---------- */
const FLOWERS = [
  { name: 'red',    x: 92,  y: 250, r: 64, base: '#7A1D33', mid: '#C7435C', tip: '#E5687D', core: '#34101A', dot: '#F2B84B',
    stem: 'M92 250C96 360 128 460 170 580', leaves: [[117, 411, 200, 1.05], [141, 493, -20, .9]], d: .4, a: '1.8deg' },
  { name: 'yellow', x: 200, y: 132, r: 72, base: '#DE8E0C', mid: '#F5BE35', tip: '#FFE585', core: '#47260F', dot: '#FFF2BF',
    stem: 'M200 132C196 300 204 430 200 580', leaves: [[200, 384, -40, 1.1], [200, 470, 215, 1]], d: 1.3, a: '-1.4deg' },
  { name: 'pink',   x: 308, y: 238, r: 64, base: '#C16682', mid: '#D995AA', tip: '#F8DCE5', core: '#55243A', dot: '#FFF5F0',
    stem: 'M308 238C302 350 272 460 230 580', leaves: [[282, 406, -20, 1.05], [259, 491, 200, .9]], d: 2.2, a: '1.6deg' },
];

function buildBouquet() {
  const svg = el('svg', { viewBox: '0 0 400 580', role: 'img', 'aria-label': 'Três gerberas: uma vermelha, uma rosa e uma amarela' });
  const defs = el('defs', {}, svg);
  FLOWERS.forEach((f) => {
    const g = el('linearGradient', { id: 'p-' + f.name, x1: 0, y1: 1, x2: 0, y2: 0 }, defs);
    [[0, f.base], [.5, f.mid], [1, f.tip]].forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, g));
  });

  FLOWERS.forEach((f) => {
    const flower = el('g', { class: 'flower', 'data-gerbera': f.name }, svg);
    flower.style.setProperty('--d', f.d + 's');
    flower.style.setProperty('--a', f.a);

    el('path', { class: 'stem', d: f.stem, fill: 'none', stroke: '#7C9A68', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1 }, flower);
    f.leaves.forEach(([x, y, rot, s]) => {
      const l = el('g', { class: 'leaf', transform: `translate(${x} ${y}) rotate(${rot}) scale(${s})` }, flower);
      el('path', { d: 'M0 0C14-13 44-15 66-3C46 9 18 11 0 0Z', fill: '#6F8F5C' }, l);
      el('path', { d: 'M4 -1C24-5 44-6 60-3', fill: 'none', stroke: '#9DB88A', 'stroke-width': .9, opacity: .7 }, l);
    });

    const head = el('g', { class: 'head' }, flower);
    head.style.transformOrigin = `${f.x}px ${f.y}px`;
    const c = el('g', { transform: `translate(${f.x} ${f.y})` }, head);
    const R = f.r;

    // três coroas de pétalas alongadas, cada uma deslocada da anterior
    [[24, R, .115, 0], [22, R * .9, .12, 360 / 44], [16, R * .72, .13, 360 / 32]].forEach(([n, len, w, off]) => {
      for (let i = 0; i < n; i++) {
        const rot = `rotate(${off + (i * 360) / n})`;
        el('ellipse', { cx: 0, cy: -len / 2, rx: len * w, ry: len / 2, fill: `url(#p-${f.name})`,
          stroke: 'rgba(60,8,28,.25)', 'stroke-width': .7, transform: rot }, c);
        el('path', { d: `M0 ${-len * .22}V${-len * .8}`, stroke: f.tip, 'stroke-width': .8, opacity: .45, 'stroke-linecap': 'round', transform: rot }, c);
      }
    });

    // miolo: disco escuro com anéis de pontinhos
    el('circle', { r: R * .3, fill: f.core }, c);
    [[22, .235, .026, 0], [12, .14, .032, .3]].forEach(([n, rr, dr, ph]) => {
      for (let i = 0; i < n; i++) {
        const a = (i * 2 * Math.PI) / n + ph;
        el('circle', { cx: (R * rr * Math.cos(a)).toFixed(2), cy: (R * rr * Math.sin(a)).toFixed(2), r: R * dr, fill: f.dot, opacity: .9 }, c);
      }
    });
    el('circle', { r: R * .05, fill: f.dot }, c);
  });
  $('#bouquet').appendChild(svg);
}

/* ---------- música (YouTube IFrame API) ---------- */
let player = null, ready = false, playing = false, wantPlay = false;
const ui = $('#player'), pp = $('#pp'), vol = $('#vol'), alt = $('#alt');

function loadYouTube() {
  const s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  s.async = true;
  document.head.appendChild(s);
}
window.onYouTubeIframeAPIReady = () => {
  const vars = { start: SONG.start, controls: 0, disablekb: 1, playsinline: 1, rel: 0, fs: 0, iv_load_policy: 3, modestbranding: 1 };
  if (location.protocol.startsWith('http')) vars.origin = location.origin;
  player = new YT.Player('yt', {
    videoId: SONG.videoId, width: 200, height: 113, playerVars: vars,
    events: {
      onReady() { ready = true; player.setVolume(Number(vol.value)); if (wantPlay) begin(); },
      onStateChange(e) {
        playing = e.data === 1;
        ui.classList.toggle('is-playing', playing);
        pp.setAttribute('aria-label', playing ? 'pausar música' : 'tocar música');
        if (playing) ui.classList.remove('needs-tap');
      },
      onError() {
        ui.classList.remove('needs-tap');
        ui.classList.add('failed');
        alt.href = `https://www.youtube.com/watch?v=${SONG.videoId}&t=${SONG.start}s`;
        alt.hidden = false;
      },
    },
  });
};

function begin() { player.seekTo(SONG.start, true); player.playVideo(); }

function startMusic() {           // chamado DENTRO do clique do botão
  wantPlay = true;
  if (ready) begin();
  setTimeout(() => { if (!playing && !ui.classList.contains('failed')) ui.classList.add('needs-tap'); }, 1800);
}

pp.addEventListener('click', () => {
  if (!ready) { wantPlay = true; return; }
  const s = player.getPlayerState();
  if (s === 1) { player.pauseVideo(); return; }
  if (s === -1 || s === 5 || s === 0) player.seekTo(SONG.start, true);
  player.playVideo();
});
vol.addEventListener('input', () => ready && player.setVolume(Number(vol.value)));

/* ---------- transição entre as telas ---------- */
$('#go').addEventListener('click', () => {
  startMusic();
  const letter = $('#letter'), flowers = $('#gerberas');
  letter.classList.remove('is-active'); letter.inert = true;
  flowers.inert = false; flowers.scrollTop = 0;
  flowers.classList.add('is-active');
  document.body.classList.add('on-flowers');
  document.querySelector('meta[name="theme-color"]').content = '#8F243D';
  setTimeout(() => pp.focus({ preventScroll: true }), 700);
});

buildHearts();
buildBouquet();
loadYouTube();
