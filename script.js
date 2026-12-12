const BEATS = {"k":[0.255,0.476,0.836,1.115,1.463,1.8,2.171,2.543,2.798,3.053,3.332,3.599,4.191,4.644,5.468,5.689,5.909,6.362,6.792,7.036,7.465,7.686,8.139,8.58,8.812,9.242,9.462,9.915,10.136,10.356,10.797,11.018,11.238,11.691,11.912,12.574,12.794,13.015,13.259,13.688,13.909,14.141,14.362,14.791,15.244,15.464,15.685,16.138,16.475,17.02,17.241,17.461,17.694,17.914,18.355,18.797,19.017,19.261,19.691,20.132,20.364,20.793,21.014,21.258,21.908,22.349,22.57,22.79,23.243,23.464,23.684,23.917,24.346,24.567,24.811,25.24,25.461,25.913,26.366,26.796,27.016,27.237,27.69,27.91,28.131,28.363,28.793,29.013,29.466,29.687,29.907,30.14,30.569,30.79,31.033,31.684,31.916,32.357,32.601,32.914,33.472,33.901,34.354,34.795,35.236,35.677,36.13,36.571,37.013,37.454,37.907,38.348,38.789,39.23,39.683,40.124,40.577,41.006,41.459,41.9,42.342,42.794,43.236,43.677,44.13,44.571,45.012,45.453,45.906,46.463,46.684,46.904,47.125,47.682,48.123,48.565,49.017,49.354,49.691,49.911,50.352,50.794,51.13,51.467,51.688,52.129,52.57,52.907,53.243,53.905,54.346,54.799,55.229,55.681,56.123,56.459,56.796,57.458,57.899,58.236,58.572,59.234,59.675,60.024,60.349,61.01,61.452,61.893,62.346,62.787,63.019,63.449,63.669,63.913,64.331,64.563,64.795,65.225,65.445,65.689,66.107,66.339,66.781,67.001,67.222,67.466,67.884,68.116,68.348,68.778,69.451,69.671,69.892,70.333,70.554,70.774,71.227,71.448,71.668,72.121,72.551,72.795,73.224,73.445,73.689,74.106,74.327,74.571,75.0,75.221,75.465,75.894,76.127,76.556,76.777,76.997,77.23,77.45,77.671,77.891,78.124,78.553,78.774,79.226,79.447,79.668,79.9,80.329,80.55,80.794,81.223,81.444,81.676,82.106,82.326,82.779,83.0,83.232,83.661,83.882,84.103,84.346,84.776,84.997,85.24,85.658,85.891,86.332,86.552,86.773,87.017,87.667,87.899,88.329,88.549,88.781,89.281,89.559,89.78,90.337,90.778,91.22,91.661,92.114,92.555,92.996,93.437,93.89,94.331,94.772,95.213,95.666,96.107,96.549,96.99,97.454,97.884,98.325,98.778,99.219,99.66,100.113,100.554,100.995,101.436,101.889,102.33,102.772,103.503,103.77,103.991,104.559,105.001,105.442,105.883,106.231,106.556,107.218,107.659,107.996,108.333,108.994,109.436,109.784,110.121,110.771,111.212,111.665,112.106,112.547,113.0,113.337,113.662,114.323,114.776,115.113,115.438,116.1,116.553,116.889,117.226,117.772,117.992,118.213,118.758,119.211,119.432,119.652,119.885,120.105,120.535,120.779,121.208,121.429,121.882,122.323,122.555,122.984,123.205,123.449,123.878,124.099,124.331,124.761,124.981,125.225,125.655,125.887,126.317,126.769,127.211,127.547,127.884,128.488,128.987,129.324,129.66,130.322,130.763,131.111,131.437,132.098,132.54,133.004,133.259,133.596,133.979],"s":[0.058,0.476,0.836,1.207,1.416,1.811,2.043,2.334,2.543,3.158,3.437,4.284,4.656,4.934,5.48,5.689,6.142,6.362,6.583,6.803,7.024,7.256,7.465,7.918,8.139,8.359,8.58,8.8,9.033,9.265,9.694,9.915,10.136,10.379,10.588,10.809,11.029,11.471,11.691,11.912,12.132,12.469,12.806,13.247,13.468,13.688,13.909,14.129,14.362,14.582,14.826,15.279,15.685,15.917,16.138,16.37,16.602,17.032,17.241,17.485,17.694,17.914,18.135,18.379,18.808,19.029,19.249,19.586,19.911,20.352,20.584,20.805,21.026,21.246,21.467,21.687,21.931,22.361,22.581,22.802,23.243,23.475,23.905,24.137,24.358,24.602,24.927,25.24,25.681,25.913,26.134,26.355,26.691,27.249,27.469,27.69,28.143,28.363,28.584,29.025,29.246,29.466,29.919,30.14,30.36,30.813,31.242,31.475,31.695,31.916,32.194,32.415,32.682,32.903,33.46,33.797,34.238,34.575,34.795,35.027,35.248,35.468,35.689,36.014,36.351,36.583,37.024,37.245,37.465,37.918,38.139,38.359,38.58,38.801,39.021,39.242,39.695,39.915,40.136,40.577,40.914,41.343,41.68,41.912,42.133,42.353,42.574,42.794,43.119,43.468,43.688,44.13,44.362,44.582,44.896,45.221,45.465,45.685,45.917,46.138,46.405,46.684,46.904,47.125,47.682,48.019,48.356,48.576,48.785,49.017,49.238,49.47,49.679,49.9,50.132,50.352,50.573,50.794,51.014,51.246,51.467,51.688,51.908,52.14,52.57,52.802,53.023,53.243,53.464,53.685,53.905,54.126,54.358,54.579,54.799,55.24,55.681,55.914,56.123,56.355,56.575,56.796,57.017,57.458,57.678,57.911,58.352,58.793,59.246,59.675,59.907,60.128,60.349,60.569,61.022,61.243,61.463,61.684,61.904,62.241,62.566,62.81,63.24,63.449,63.901,64.122,64.342,64.586,65.016,65.236,65.573,65.782,66.13,66.363,66.792,67.013,67.245,67.454,67.675,67.895,68.139,68.569,68.801,69.01,69.346,69.671,69.915,70.345,70.565,71.007,71.239,71.448,71.692,71.901,72.121,72.342,72.562,72.783,73.015,73.236,73.677,73.898,74.118,74.362,74.571,74.803,75.128,75.453,75.894,76.127,76.452,76.788,77.032,77.45,77.671,77.915,78.344,78.565,78.809,79.261,79.679,79.9,80.12,80.353,80.585,81.026,81.235,81.467,81.676,81.897,82.117,82.361,82.814,83.232,83.569,84.126,84.335,84.567,85.008,85.229,85.449,85.902,86.111,86.343,86.785,87.226,87.679,88.12,88.573,88.781,89.06,89.281,89.548,89.78,90.337,90.674,91.103,91.452,91.672,91.893,92.114,92.334,92.555,93.008,93.228,93.449,93.89,94.122,94.343,94.784,95.004,95.225,95.446,95.678,95.898,96.119,96.34,96.56,96.781,97.001,97.234,97.454,97.779,98.116,98.337,98.569,98.778,99.01,99.23,99.451,99.672,100.113,100.345,100.566,100.786,101.007,101.227,101.448,101.901,102.121,102.342,102.563,102.783,103.004,103.282,103.503,103.77,103.991,104.548,104.885,105.233,105.453,105.674,105.883,106.115,106.336,106.556,106.777,107.009,107.23,107.45,107.671,107.892,108.112,108.333,108.553,108.785,109.006,109.227,109.447,109.668,109.888,110.109,110.33,110.562,110.782,111.003,111.224,111.444,111.665,112.001,112.559,112.779,113.0,113.232,113.453,113.673,113.894,114.114,114.335,114.556,114.776,115.229,115.67,116.111,116.332,116.553,116.785,117.005,117.226,117.493,117.772,117.992,118.213,118.77,119.223,119.443,119.664,119.885,120.105,120.326,120.558,120.779,120.999,121.22,121.44,121.649,121.882,122.102,122.334,122.555,122.776,123.101,123.414,123.658,123.878,124.111,124.331,124.552,124.772,125.214,125.434,125.655,125.887,126.328,126.781,127.002,127.211,127.663,127.884,128.104,128.557,128.778,128.998,129.44,129.881,130.334,130.775,130.995,131.216,131.437,131.657,132.11,132.331,132.551,133.004,133.329]};

const $ = id => document.getElementById(id);
const song = $('song'), hint = $('hint'), bg = $('bg');
const rnd = n => (Math.random() * 2 - 1) * n;
const pick = a => a[Math.random() * a.length | 0];

const fonts = ['"Abril Fatface"','Anton','Bungee','"Permanent Marker"','"Rubik Mono One"','"Special Elite"','"UnifrakturMaguntia"','Georgia','Impact'];
const papers = [['#f4efe0','#111'],['#000','#19ff5a'],['#19ff5a','#000'],['#d90429','#fff'],['#111','#fff'],['#fff','#000'],['#063b14','#b6ffc9']];
document.querySelectorAll('h1').forEach(h => h.innerHTML = [...h.textContent].map(c => `<span class="l"><b>${c}</b></span>`).join(''));
const letters = [...document.querySelectorAll('.l')];
function ransom(l){
  const [paper, ink] = pick(papers), j = () => Math.random() * 9;
  l.firstChild.style.cssText = `font-family:${pick(fonts)};background:${paper};color:${ink};transform:rotate(${rnd(9)}deg);` +
    `clip-path:polygon(${j()}% ${j()}%,${100-j()}% ${j()}%,${100-j()}% ${100-j()}%,${j()}% ${100-j()}%)`;
}
letters.forEach(ransom);

const nonsense = ['sudo hack --mainframe','ACCESS GRANTED','bypassing firewall... 99%','ping 127.0.0.1','i am in','01001100 01000001 01010010 01010000',
  'downloading more RAM','nmap my-own-fridge','decrypting wifi of mum','color 0a','tracert hackerman','[OK] hoodie equipped','ERROR: skill not found'];
const line = () => Array.from({length: 14}, () => pick(nonsense)).join('   ');
const rows = Array.from({length: 70}, line);
const redraw = () => { rows.shift(); rows.push(line()); bg.textContent = rows.join('\n'); };
redraw();

function fedoraMod({back, hat, shirt, mouth, glare, tip}){
  const lips = {
    smirk: '<path d="M170 278q30 14 62-10" fill="none" stroke="#5a2620" stroke-width="8" stroke-linecap="round"/>',
    grin: '<path d="M162 266q38 48 76 0z" fill="#fff" stroke="#5a2620" stroke-width="7" stroke-linejoin="round"/>',
    gasp: '<ellipse cx="200" cy="278" rx="18" ry="22" fill="#5a2620"/>'
  }[mouth];
  const lens = x => glare
    ? `<rect x="${x}" y="178" width="66" height="44" rx="10" fill="#e8fbff" stroke="#222" stroke-width="8"/><path d="M${x+14} 214l20-28M${x+34} 214l16-22" stroke="#8fd8ee" stroke-width="7"/>`
    : `<rect x="${x}" y="178" width="66" height="44" rx="10" fill="#cdeffa66" stroke="#222" stroke-width="8"/><circle cx="${x+33}" cy="201" r="8" fill="#222"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="${back}"/>
    <path d="M40 400q10-95 110-105h100q100 10 110 105z" fill="${shirt}"/>
    <path d="M186 318h28l12 82h-52z" fill="#b3122b"/>
    <ellipse cx="200" cy="212" rx="100" ry="112" fill="#f1c3a0"/>
    <path d="M104 236q6 110 96 112t96-112q-22 46-50 30-20-24-46-16-26-8-46 16-28 16-50-30z" fill="#6b4226"/>
    ${lips}
    <path d="M162 256q20-20 38-4 18-16 38 4-22 8-38 0-16 8-38 0z" fill="#4a2c18"/>
    <path d="M188 214q-10 32 14 32" fill="none" stroke="#b97f5c" stroke-width="7" stroke-linecap="round"/>
    ${lens(122)}${lens(212)}
    <path d="M188 196h24" stroke="#222" stroke-width="8"/>
    <g transform="rotate(${tip} 200 130)">
      <path d="M118 142q-6-112 50-108 32 24 64 0 56-4 50 108z" fill="${hat}"/>
      <path d="M118 112h164l2 28H116z" fill="#111"/>
      <ellipse cx="200" cy="142" rx="146" ry="24" fill="${hat}"/>
    </g>
  </svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
const mods = [
  {back:'#5865f2', hat:'#2b2b2b', shirt:'#1d1d24', mouth:'smirk', glare:true,  tip:-12},
  {back:'#23a55a', hat:'#5a3d28', shirt:'#3b3b46', mouth:'grin',  glare:false, tip:8},
  {back:'#f0b232', hat:'#33363d', shirt:'#5b2a86', mouth:'gasp',  glare:false, tip:-4},
  {back:'#eb459e', hat:'#111111', shirt:'#20342a', mouth:'smirk', glare:true,  tip:18}
].map(fedoraMod);

const memes = [...Array(7)].map((_, i) => {
  const el = document.body.appendChild(document.createElement('div'));
  el.className = 'meme';
  el.innerHTML = `<img alt="meme" src="${mods[i % mods.length]}">`;
  const img = el.querySelector('img'), custom = new Image();
  custom.onload = () => { el.custom = true; img.src = custom.src; };
  const name = `mod${i % mods.length + 1}`;
  custom.onerror = () => { custom.onerror = null; custom.src = `${name}.png`; };
  custom.src = `${name}.gif`;
  return el;
});

const pool = fetch('https://meme-api.com/gimme/ProgrammerHumor/50')
  .then(r => r.json())
  .then(d => d.memes.filter(m => !m.nsfw && !m.spoiler && /\.(jpe?g|png|gif)$/i.test(m.url)).map(m => m.url))
  .catch(() => []);
async function reload(el){
  const url = pick(await pool);
  if (!url || el.custom) return;
  const next = new Image();
  next.referrerPolicy = 'no-referrer';
  next.onload = () => {
    if (el.custom) return;
    const img = el.querySelector('img');
    img.referrerPolicy = 'no-referrer';
    img.src = next.src;
  };
  next.src = url;
}
memes.forEach(reload);

const rest = () => ({x:0,y:0,r:0,sx:1,sy:1,k:0});
const spring = el => ({el, v:{x:0,y:0,r:0,sx:0,sy:0,k:0}, p:rest(), t:rest()});
const world = spring($('stage')), back = spring(bg);
const L = letters.map(spring), M = memes.map(spring);
const all = [back, world, ...L, ...M];
const stretch = (lo, hi) => lo + Math.random() * (hi - lo);
function scatter(m){
  m.t = {x:Math.random() * innerWidth - m.el.offsetWidth/2, y:Math.random() * innerHeight - m.el.offsetHeight/2,
         r:rnd(70), sx:stretch(.35, 1.8), sy:stretch(.35, 1.8), k:rnd(25)};
}
M.forEach(m => { scatter(m); m.p = {...m.t}; });
function twitch(l){
  l.t = {x:rnd(35), y:rnd(110), r:rnd(70), sx:stretch(.4, 1.8), sy:stretch(.5, 2.4), k:rnd(30)};
}

let punch = 0, wide = 0, kicks = 0, snares = 0;
function kick(){
  kicks++;
  punch = 1;
  document.body.style.background = `hsl(${pick([130,130,130,160,0,275])} 80% ${4 + Math.random() * 6}%)`;
  world.t = {x:rnd(90), y:rnd(60), r:rnd(20), sx:stretch(.7, 1.3), sy:stretch(.7, 1.35), k:rnd(10)};
  back.t = {x:rnd(120), y:rnd(90), r:rnd(12), sx:stretch(.7, 2.2), sy:stretch(.7, 2.2), k:rnd(22)};
  M.forEach(m => { if (Math.random() < .4) scatter(m); });
  L.forEach(l => { if (Math.random() < .3) twitch(l); else l.t = rest(); });
  redraw();
  if (kicks % 8 === 0) reload(pick(memes));
}
function snare(){
  snares++;
  wide = 1;
  L.forEach(twitch);
  ransom(pick(letters));
  if (snares % 4 === 0) { const m = pick(M); scatter(m); m.p = {...m.t}; }
}

const gestures = ['click', 'touchend', 'keydown'];
function unlockAudio() {
  song.muted = false;
  song.play().then(() => {
    hint.remove();
    gestures.forEach(e => document.removeEventListener(e, unlockAudio));
  }).catch(() => {});
}
song.muted = false;
song.play().then(() => hint.remove()).catch(() => {
  song.muted = true;
  song.play().catch(() => {});
  gestures.forEach(e => document.addEventListener(e, unlockAudio));
});

let ki = 0, si = 0, last = 0, idle = 0, prev = 0;
function frame(now){
  if (!song.paused) {
    const t = song.currentTime;
    if (t < last) ki = si = 0;
    last = t;
    let k = false, s = false;
    while (BEATS.k[ki] <= t) { ki++; k = true; }
    while (BEATS.s[si] <= t) { si++; s = true; }
    if (k) kick();
    if (s) snare();
  } else if (now - idle > 430) {
    idle = now; kick(); if (kicks % 2 === 0) snare();
  }
  const dt = Math.min(now - (prev || now), 50); prev = now;
  punch *= Math.exp(-dt / 90); wide *= Math.exp(-dt / 90);
  for (const i of all) {
    for (const a in i.p) {
      i.v[a] = (i.v[a] + (i.t[a] - i.p[a]) * .28) * .66;
      i.p[a] += i.v[a];
    }
    const p = i.p;
    i.el.style.transform = `translate(${p.x}px,${p.y}px) rotate(${p.r}deg) skewX(${p.k}deg) scale(${p.sx * (1 + punch * .3 + wide * .35)},${p.sy * (1 + punch * .3 - wide * .2)})`;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
