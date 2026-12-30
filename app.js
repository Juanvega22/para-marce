{
/* ================= LO QUE SE EDITA ================= */
/* Hora de apertura, en horario de Bogotá (-05:00) */
const APERTURA = '2026-12-31T23:59:00-05:00';

const CARTA = [
  'Marce,',
  'Antes de que se acabe el año quería escribirte esto con calma.',
  'Gracias. Por tu compañía, por escucharme, por tu risa y por estar. Cuando pienso en lo mejor que me dejó este año, sales tú.',
  'Para el 2027 te deseo salud, tranquilidad y muchos motivos para reírte. Que se te cumpla eso que pides en silencio.',
  'Y si puedo pedir algo yo, pido seguir teniéndote cerca.',
  'Feliz año, Marce.',
  'Jesús'
];

/* src: 'fotos/1.webp'. Las que no tengan src solo se ven en la vista previa;
   Marce nunca ve espacios vacíos. date, location y objectPosition son opcionales. */
const FOTOS = [
  { src: '', caption: 'Contigo, siempre bonito', date: '', location: '', objectPosition: '50% 50%', alt: '' },
  { src: '', caption: 'De mis días favoritos', date: '', location: '', objectPosition: '50% 50%', alt: '' },
  { src: '', caption: 'Esa sonrisa tuya', date: '', location: '', objectPosition: '50% 50%', alt: '' },
  { src: '', caption: 'Gracias por este momento', date: '', location: '', objectPosition: '50% 50%', alt: '' },
  { src: '', caption: 'Y las que nos faltan', date: '', location: '', objectPosition: '50% 50%', alt: '' }
];

/* No cambies los id: con ellos se guarda lo que ella marque */
const PLANES = [
  { id: 'cafe', texto: 'Una tarde de café y libros' },
  { id: 'viaje', texto: 'Un viaje nuevo' },
  { id: 'caminata', texto: 'Una caminata sin afán' }
];
/* =================================================== */

const $ = id => document.getElementById(id);
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const previa = new URLSearchParams(location.search).get('preview') === '1' || location.hash === '#preview';
const azar = (a, b) => a + Math.random() * (b - a);
let actual = '', ciclo = 0;   // ciclo cambia al reiniciar y cancela todo lo que estuviera en marcha

const pausaDe = ms => new Promise(r => setTimeout(r, quieto ? 0 : ms));
const ir = id => {
  actual = id;
  for (const s of document.querySelectorAll('.escena')) s.classList.toggle('ver', s.id === id);
  document.body.classList.toggle('final', id === 'fin');
  document.body.classList.toggle('galeria', id === 'fotos');
  if (id === 'fin') entrarAlCierre();
};

/* ---------- Música ----------
   Si existe cancion.mp3 junto a esta página, suena esa. Si no, un piano original. */
const pista = new Audio();
pista.loop = true; pista.preload = 'auto'; pista.src = 'cancion.mp3';
let ac, salida, reloj, mudo = false, suena = '', paso = 0, proxima = 0;
const ACORDES = [[38,57,62,66],[35,54,59,62],[43,59,62,67],[45,57,61,64],[38,57,62,66],[42,57,61,66],[43,59,62,66],[45,59,62,64]];
const MELODIA = [78,0,0,76,0,74, 74,0,0,73,0,71, 71,0,74,0,79,0, 76,0,0,0,0,0, 78,0,0,81,0,78, 76,0,0,73,0,0, 74,0,71,0,74,0, 73,0,0,0,0,0];
const nota = (m, t, vol, dur) => {
  const f = 440 * 2 ** ((m - 69) / 12), g = ac.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0004, t + dur);
  g.connect(salida);
  for (const [k, a, tipo] of [[1, 1, 'triangle'], [2, .22, 'sine'], [3, .07, 'sine']]) {
    const o = ac.createOscillator(), q = ac.createGain();
    o.type = tipo; o.frequency.value = f * k; q.gain.value = a;
    o.connect(q).connect(g); o.start(t); o.stop(t + dur);
  }
};
const programar = () => {
  if (ac.state !== 'running') return;
  if (proxima < ac.currentTime) proxima = ac.currentTime + .1;
  while (proxima < ac.currentTime + .4) {
    const c = ACORDES[(paso / 6 | 0) % 8], k = paso % 6, m = MELODIA[paso % 48];
    if (!k) nota(c[0], proxima, .17, 3.6);
    nota(c[[1, 2, 3, 2, 3, 2][k]], proxima, .055, 1.9);
    if (m && (paso / 48 | 0) % 3) nota(m, proxima, .12, 2.8);
    paso++; proxima += .34;
  }
};
const prepararAudio = () => {
  if (ac) return ac.resume();
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    salida = ac.createGain(); salida.gain.value = .75;
    const filtro = ac.createBiquadFilter(), eco = ac.createDelay(1), vuelta = ac.createGain(), mezcla = ac.createGain();
    filtro.frequency.value = 2300; eco.delayTime.value = .37; vuelta.gain.value = .36; mezcla.gain.value = .3;
    salida.connect(filtro); filtro.connect(ac.destination); filtro.connect(eco);
    eco.connect(vuelta).connect(eco); eco.connect(mezcla).connect(ac.destination);
    ac.resume();
  } catch (_) {}
};
const piano = () => {
  if (!ac || suena === 'piano') return;
  suena = 'piano'; paso = 0; clearInterval(reloj); reloj = setInterval(programar, 120);
};
const musica = () => {
  if (suena || mudo) return;
  $('musica').classList.add('on');
  prepararAudio();
  if (pista.error) return piano();
  suena = 'mp3';
  pista.play().catch(e => { if (suena !== 'mp3') return; suena = ''; if (e.name === 'NotSupportedError' || pista.error) piano(); });
};
const sonar = si => {
  if (suena === 'mp3') si ? pista.play().catch(() => {}) : pista.pause();
  else if (ac) si ? ac.resume() : ac.suspend();
};
const pararMusica = () => {
  clearInterval(reloj); pista.pause(); try { pista.currentTime = 0; } catch (_) {}
  if (ac) ac.suspend(); suena = ''; paso = 0; proxima = 0;
};
$('musica').onclick = () => {
  mudo = !mudo; $('musica').classList.toggle('mudo', mudo);
  $('musica').setAttribute('aria-label', mudo ? 'Activar la música' : 'Silenciar la música');
  suena ? sonar(!mudo) : musica();
};
/* El navegador solo permite sonido después de un toque: cualquiera sirve */
document.addEventListener('click', e => { if (!e.target.closest('#musica')) musica(); });
document.addEventListener('visibilitychange', () => { if (suena && !mudo) sonar(!document.hidden); });

/* ---------- Lienzo: pétalos, luciérnagas y noche de Año Nuevo ---------- */
const lienzo = $('fx'), cx = lienzo.getContext('2d');
let W, H, petalos = [], motas = [], chispas = [], fugaces = [], ultimo = 0, proxFugaz = 0, proxChispa = 0;
const estrellas = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random() ** 1.3 * .72, r: azar(.5, 1.7), f: azar(0, 6), v: azar(.5, 1.8) }));
const bokeh = Array.from({ length: 13 }, (_, i) => ({ x: Math.random(), y: azar(.25, 1), r: azar(18, 62), f: azar(0, 6), v: azar(.004, .014), c: i % 3 }));
const medir = () => {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = lienzo.clientWidth; H = lienzo.clientHeight; lienzo.width = W * d; lienzo.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
};
const halo = (color, disco) => {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const q = c.getContext('2d'), g = q.createRadialGradient(32, 32, 0, 32, 32, 32);
  if (disco) { g.addColorStop(0, color + '66'); g.addColorStop(.8, color + '88'); g.addColorStop(.9, color + 'aa'); g.addColorStop(1, color + '00'); }
  else { g.addColorStop(0, '#fff1d6'); g.addColorStop(.16, color); g.addColorStop(.45, color + '44'); g.addColorStop(1, color + '00'); }
  q.fillStyle = g; q.fillRect(0, 0, 64, 64); return c;
};
const LUZ = halo('#ffd98f'), DISCOS = ['#ffd98f', '#ff9fae', '#e2bd7c'].map(c => halo(c, true));
const TONOS = ['#d9546c', '#f3c9c6', '#b52a45', '#f0a3a6'];
const petalo = (x, y, vx, vy) => petalos.push({ x, y, vx, vy, r: azar(5, 10), a: azar(0, 6), g: azar(-1.5, 1.5), c: TONOS[azar(0, 4) | 0], f: azar(0, 6) });
const lluvia = n => { if (!quieto) for (let i = 0; i < n; i++) { const a = azar(0, 6.28), v = azar(60, 360); petalo(W / 2, H * .55, Math.cos(a) * v, Math.sin(a) * v - 160); } };
const mota = (x, y, vx, vy, vida, r) => motas.push({ x, y, vx, vy, vida, t: 0, r, f: azar(0, 6) });
const destello = (x, y, n) => { if (!quieto) for (let i = 0; i < n; i++) { const a = azar(0, 6.28), v = azar(20, 170); mota(x, y, Math.cos(a) * v, Math.sin(a) * v, azar(1, 2.6), azar(5, 13)); } };
const fugaz = grande => { const v = grande ? 330 : azar(420, 640), a = azar(2.55, 2.8); fugaces.push({ x: azar(W * .7, W * 1.15), y: azar(-H * .04, H * .2), vx: Math.cos(a) * v, vy: Math.sin(a) * v, cola: grande ? 300 : azar(110, 190), g: grande ? 3 : 1.6, t: 0, vida: grande ? 2.4 : 1.2 }); };
const cohete = () => { const x = azar(W * .1, W * .9), y = azar(H * .06, H * .32), c = ['#ffd98f', '#ff9fae', '#fff1d6'][azar(0, 3) | 0], v = azar(60, 120); for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, q = v * (i % 2 ? 1 : .6); chispas.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, t: 0, c }); } };

const cielo = t => {
  cx.fillStyle = '#fff1d6';
  for (const e of estrellas) { cx.globalAlpha = .35 + .6 * Math.abs(Math.sin(t * e.v / 1000 + e.f)); cx.beginPath(); cx.arc(e.x * W, e.y * H, e.r, 0, 6.3); cx.fill(); }
  for (const b of bokeh) { cx.globalAlpha = .1 + .13 * (1 + Math.sin(t / 1900 + b.f)); cx.drawImage(DISCOS[b.c], b.x * W - b.r + Math.sin(t / 5000 + b.f) * 16, b.y * H - b.r, b.r * 2, b.r * 2); }
  cx.globalAlpha = 1;
};
const cuadro = t => {
  const d = Math.min((t - ultimo) / 1000, .05); ultimo = t;
  cx.clearRect(0, 0, W, H);
  const fin = actual === 'fin';
  if (fin) {
    cielo(t);
    for (const b of bokeh) { b.y -= b.v * d; if (b.y < -.08) { b.y = 1.08; b.x = Math.random(); } }
    if (t > proxFugaz) { fugaz(); proxFugaz = t + azar(1900, 4600); }
    if (t > proxChispa) { cohete(); proxChispa = t + azar(2200, 4200); }
    if (motas.length < 26 && Math.random() < .12) mota(azar(0, W), H + 6, azar(-8, 8), azar(-46, -18), azar(6, 12), azar(3, 8));
  } else if (actual === 'carta' || actual === 'espera') {
    if (motas.length < 16 && Math.random() < .06) mota(azar(0, W), azar(H * .15, H), azar(-9, 9), azar(-15, -4), azar(5, 10), azar(5, 11));
  } else if (petalos.length < 12 && Math.random() < .03) petalo(azar(0, W), -12, azar(-12, 12), azar(28, 52));

  petalos = petalos.filter(p => p.y < H + 30);
  for (const p of petalos) {
    p.vx *= 1 - .8 * d; p.vy += (46 - p.vy) * d; p.f += d * 1.6; p.a += p.g * d; p.x += (p.vx + Math.sin(p.f) * 22) * d; p.y += p.vy * d;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.scale(1, .45 + .4 * Math.abs(Math.sin(p.f))); cx.fillStyle = p.c; cx.beginPath(); cx.moveTo(0, p.r);
    cx.bezierCurveTo(-p.r * 1.4, 0, -p.r * .6, -p.r * 1.2, 0, -p.r * .7); cx.bezierCurveTo(p.r * .6, -p.r * 1.2, p.r * 1.4, 0, 0, p.r); cx.fill(); cx.restore();
  }
  motas = motas.filter(m => (m.t += d) < m.vida);
  for (const m of motas) {
    if (Math.hypot(m.vx, m.vy) > 50) { m.vx *= 1 - 1.8 * d; m.vy *= 1 - 1.8 * d; }
    m.x += (m.vx + Math.sin(t / 900 + m.f) * 9) * d; m.y += m.vy * d;
    cx.globalAlpha = Math.sin(Math.PI * Math.min(1, .12 + m.t / m.vida * .88)) * (.6 + .3 * Math.sin(t / 380 + m.f));
    cx.drawImage(LUZ, m.x - m.r, m.y - m.r, m.r * 2, m.r * 2);
  }
  cx.lineCap = 'round';
  fugaces = fugaces.filter(f => (f.t += d) < f.vida);
  for (const f of fugaces) {
    f.x += f.vx * d; f.y += f.vy * d;
    const v = Math.hypot(f.vx, f.vy), bx = f.x - f.vx / v * f.cola, by = f.y - f.vy / v * f.cola, g = cx.createLinearGradient(f.x, f.y, bx, by);
    g.addColorStop(0, '#fff1d6'); g.addColorStop(.25, '#ffd98faa'); g.addColorStop(1, '#ff9fae00');
    cx.globalAlpha = Math.sin(Math.PI * f.t / f.vida); cx.strokeStyle = g; cx.lineWidth = f.g; cx.beginPath(); cx.moveTo(f.x, f.y); cx.lineTo(bx, by); cx.stroke();
    cx.drawImage(LUZ, f.x - f.g * 6, f.y - f.g * 6, f.g * 12, f.g * 12);
    if (f.g > 2 && Math.random() < .4) mota(f.x, f.y, azar(-14, 14), azar(4, 26), azar(.8, 1.9), azar(3, 6));
  }
  cx.lineWidth = 1.5;
  chispas = chispas.filter(f => (f.t += d) < 1.9);
  for (const f of chispas) {
    f.vx *= 1 - 1.3 * d; f.vy = f.vy * (1 - 1.3 * d) + 26 * d; f.x += f.vx * d; f.y += f.vy * d;
    cx.globalAlpha = (1 - f.t / 1.9) * .85; cx.strokeStyle = f.c; cx.beginPath(); cx.moveTo(f.x, f.y); cx.lineTo(f.x - f.vx * .08, f.y - f.vy * .08); cx.stroke();
  }
  cx.globalAlpha = 1;
  requestAnimationFrame(cuadro);
};
const limpiarLienzo = () => { petalos = []; motas = []; chispas = []; fugaces = []; cx.clearRect(0, 0, W, H); };
const entrarAlCierre = () => {
  limpiarLienzo(); $('fin').scrollTop = 0;
  if (quieto) return cielo(0);
  const t = performance.now(); proxFugaz = t + 3600; proxChispa = t + 2600; fugaz(true);
};
medir();
addEventListener('resize', () => { medir(); if (quieto && actual === 'fin') cielo(0); });
if (!quieto) requestAnimationFrame(cuadro);

/* ---------- Portada y sobre ---------- */
$('abrir').onclick = async () => {
  if ($('regalo').classList.contains('suelta')) return;
  const c = ciclo; $('regalo').classList.add('suelta');
  await pausaDe(1450); if (c === ciclo) ir('sobre');
};
$('sob').onclick = async () => {
  if ($('sob').classList.contains('roto')) return;
  const c = ciclo, r = $('sob').getBoundingClientRect(); $('sob').classList.add('roto');
  destello(r.left + r.width / 2, r.top + r.height * .57, 34);
  await pausaDe(2400); if (c !== ciclo) return; ir('carta');
  await pausaDe(1100); if (c === ciclo) escribir();
};

/* ---------- Carta ---------- */
$('pet').innerHTML = [0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a} 70 34)" d="M70 34C54 24 58 6 70 8S86 24 70 34"/>`).join('');
const letras = [];
CARTA.forEach((linea, n) => {
  const p = document.createElement('p');
  p.className = n === CARTA.length - 1 ? 'f' : n ? '' : 'n';
  p.setAttribute('role', 'text'); p.setAttribute('aria-label', linea);
  linea.split(' ').forEach((palabra, k) => {
    if (k) p.append(' ');
    const b = document.createElement('b'); b.setAttribute('aria-hidden', 'true');
    for (const l of palabra) { const i = document.createElement('i'); i.textContent = l; b.append(i); letras.push(i); }
    p.append(b);
  });
  $('texto').append(p);
});
const papel = $('papel');
let detenida = false, turno = 0, completa = false;
const avance = v => { v = Math.max(0, Math.min(1, v || 0)); $('marca').style.setProperty('--p', v); $('marca').setAttribute('aria-valuenow', Math.round(v * 100)); };
const segunScroll = () => { if (completa) { const m = papel.scrollHeight - papel.clientHeight; avance(m > 4 ? papel.scrollTop / m : 1); } };
papel.addEventListener('scroll', segunScroll, { passive: true });
const terminar = () => {
  turno++; completa = true; letras.forEach(i => i.classList.add('s')); $('pluma').style.opacity = 0;
  $('pausa').hidden = $('toda').hidden = true; $('mitad').classList.add('ver'); segunScroll();
};
const escribir = async () => {
  const yo = ++turno; if (quieto) return terminar();
  const pluma = $('pluma'); let previo; pluma.style.opacity = 1;
  for (const [n, i] of letras.entries()) {
    while (detenida && yo === turno) await pausaDe(120);
    if (yo !== turno) return;
    const parrafo = i.closest('p');
    pluma.style.transform = `translate(${i.offsetLeft + i.offsetWidth}px,${i.offsetTop + i.offsetHeight * .78 - 72}px)`;
    if (previo && parrafo !== previo) { await pausaDe(520); if (yo !== turno) return; }
    previo = parrafo; i.classList.add('s'); avance(n / letras.length);
    const abajo = i.offsetTop + 110 - papel.clientHeight;
    if (abajo > papel.scrollTop + 20) papel.scrollTo({ top: abajo + papel.clientHeight * .3, behavior: 'smooth' });
    await pausaDe(/[.,:]/.test(i.textContent) ? 250 : 46);
  }
  if (yo !== turno) return; await pausaDe(500); if (yo !== turno) return;
  terminar(); papel.scrollTo({ top: papel.scrollHeight, behavior: 'smooth' });
};
$('pausa').onclick = () => { detenida = !detenida; $('pausa').textContent = detenida ? 'Seguir' : 'Pausar'; };
$('toda').onclick = terminar;

/* ---------- La otra mitad ---------- */
const PISTA = $('pista').textContent, corazon = $('cora'), derecha = $('der'), largo = derecha.getTotalLength();
const guia = Array.from({ length: 41 }, (_, i) => derecha.getPointAtLength(largo * i / 40)), tocados = new Set();
let dibujando = false, trazo = [], anterior = null;
const completar = () => {
  if ($('mitad').classList.contains('lleno')) return;
  dibujando = false; $('mitad').classList.add('lleno'); corazon.setAttribute('aria-label', 'Un corazón completo');
  $('pista').textContent = 'Ahora sí está completo'; $('aFotos').hidden = false; lluvia(60);
  try { navigator.vibrate?.(25); } catch (_) {}
};
const punto = e => {
  const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(corazon.getScreenCTM().inverse()), a = anterior || q;
  for (let k = 0; k <= 8; k++) { const x = a.x + (q.x - a.x) * k / 8, y = a.y + (q.y - a.y) * k / 8; guia.forEach((p, i) => { if (Math.hypot(p.x - x, p.y - y) < 20) tocados.add(i); }); }
  anterior = q; trazo.push(q.x.toFixed(1) + ',' + q.y.toFixed(1)); $('trazo').setAttribute('points', trazo.join(' '));
  if (tocados.size >= 36) completar();
};
corazon.addEventListener('pointerdown', e => { if ($('mitad').classList.contains('lleno')) return; dibujando = true; anterior = null; trazo = []; try { corazon.setPointerCapture(e.pointerId); } catch (_) {} punto(e); });
corazon.addEventListener('pointermove', e => { if (dibujando) punto(e); });
for (const n of ['pointerup', 'pointercancel']) corazon.addEventListener(n, () => { if (dibujando) { dibujando = false; $('pista').textContent = 'Vas bien, sigue los puntos hasta abajo'; } });
$('ayuda').onclick = completar;

/* ---------- Galería y visor ---------- */
const riel = $('riel'), rollo = $('rollo'), visor = $('visor'), GIROS = [-3, 2, -1.5, 3, -2];
const visibles = FOTOS.filter(f => f.src || previa);
let figuras = [], cual = 0, cualV = 0;
const contenido = (f, n, grande) => {
  if (f.src) {
    const i = new Image(); i.loading = 'lazy'; i.decoding = 'async'; i.alt = f.alt || f.caption || 'Foto ' + (n + 1);
    if (!grande) i.style.objectPosition = f.objectPosition || '50% 50%';
    i.src = f.src; return i;
  }
  const h = document.createElement('span'); h.className = 'hueco';
  h.innerHTML = `<svg viewBox="0 0 48 44" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M24 40C10 29 4 22 4 14 4 3 19 1 24 12 29 1 44 3 44 14c0 8-6 15-20 26Z"/></svg><span>Aquí va la foto ${n + 1}</span>`; return h;
};
const leyenda = f => {
  const c = document.createElement('figcaption'), s = document.createElement('small'), d = [f.date, f.location].filter(Boolean).join(' · ');
  c.textContent = f.caption || ''; if (d) { s.textContent = d; c.append(s); } return c;
};
visibles.forEach((f, n) => {
  const g = document.createElement('figure'), m = document.createElement('button'), v = document.createElement('figure');
  g.style.setProperty('--r', GIROS[n % 5] + 'deg'); m.className = 'marco'; m.setAttribute('aria-label', 'Ver en grande: ' + (f.alt || f.caption || 'foto ' + (n + 1)));
  const chica = contenido(f, n); m.append(chica); g.append(m, leyenda(f)); riel.append(g);
  v.append(contenido(f, n, true), leyenda(f)); rollo.append(v);
  m.onclick = () => abrirVisor([...riel.children].indexOf(g));
  /* Si una foto no carga, se quita en vez de verse rota */
  chica.onerror = () => { g.remove(); v.remove(); figuras = [...riel.children]; centrar(); };
});
figuras = [...riel.children];
const suave = () => quieto ? 'auto' : 'smooth';
const centrar = () => {
  if (!figuras.length) return;
  const r = riel.getBoundingClientRect(), medio = r.left + r.width / 2; let d = 1e9;
  figuras.forEach((g, i) => { const b = g.getBoundingClientRect(), q = Math.abs(b.left + b.width / 2 - medio); if (q < d) { d = q; cual = i; } });
  figuras.forEach((g, i) => g.classList.toggle('c', i === cual));
  $('cuenta').textContent = `${cual + 1} de ${figuras.length}`; $('ant').disabled = !cual; $('sig').disabled = cual >= figuras.length - 1;
  $('ant').style.opacity = cual ? 1 : .3; $('sig').style.opacity = cual < figuras.length - 1 ? 1 : .3;
};
const llevar = (n, modo = suave()) => { const g = figuras[Math.max(0, Math.min(figuras.length - 1, n))]; if (g) riel.scrollTo({ left: g.offsetLeft + g.offsetWidth / 2 - riel.clientWidth / 2 - riel.offsetLeft, behavior: modo }); };
riel.addEventListener('scroll', centrar, { passive: true });
$('ant').onclick = () => llevar(cual - 1); $('sig').onclick = () => llevar(cual + 1);

const flechasV = () => { cualV = Math.round(rollo.scrollLeft / (rollo.clientWidth || 1)); $('vAnt').hidden = !cualV; $('vSig').hidden = cualV >= rollo.children.length - 1; };
const llevarV = (n, modo = suave()) => rollo.scrollTo({ left: Math.max(0, n) * rollo.clientWidth, behavior: modo });
const abrirVisor = n => { visor.showModal(); llevarV(n, 'auto'); flechasV(); };
rollo.addEventListener('scroll', flechasV, { passive: true });
$('vAnt').onclick = () => llevarV(cualV - 1); $('vSig').onclick = () => llevarV(cualV + 1);
$('cerrar').onclick = () => visor.close();
visor.addEventListener('close', () => llevar(cualV, 'auto'));
addEventListener('keydown', e => {
  if (!/^Arrow(Left|Right)$/.test(e.key) || actual !== 'fotos') return;
  e.preventDefault(); const s = e.key === 'ArrowLeft' ? -1 : 1; visor.open ? llevarV(cualV + s) : llevar(cual + s);
});
/* Sin fotos todavía, la carta lleva directo al cierre */
if (!figuras.length) $('aFotos').textContent = $('aFin').textContent;
$('aFotos').onclick = () => { if (!figuras.length) return ir('fin'); ir('fotos'); centrar(); };
$('aFin').onclick = () => ir('fin');

/* ---------- Próximo capítulo ---------- */
const CLAVE = 'para-marce-planes-2027';
let marcados = [];
try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (Array.isArray(g)) marcados = g.filter(id => PLANES.some(p => p.id === id)); } catch (_) {}
const anotar = () => { const n = marcados.length; $('nota').textContent = !n ? 'Marca los que te suenen' : n === PLANES.length ? 'Los tres. Hecho.' : n === 1 ? 'Anotado, un plan' : `Anotados, ${n} planes`; };
PLANES.forEach(p => {
  const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', marcados.includes(p.id));
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10.5"/><path d="m7 12.500 3.500 3.500L17 8.500"/></svg><span></span>';
  b.lastChild.textContent = p.texto;
  b.onclick = () => {
    const si = !marcados.includes(p.id); marcados = si ? [...marcados, p.id] : marcados.filter(x => x !== p.id);
    b.setAttribute('aria-pressed', si); anotar(); try { localStorage.setItem(CLAVE, JSON.stringify(marcados)); } catch (_) {}
    if (si) { const r = b.getBoundingClientRect(); destello(r.left + 28, r.top + r.height / 2, 14); }
  };
  $('planes').append(b);
});
anotar();

/* ---------- Volver a abrirla ---------- */
$('otra').onclick = e => {
  e.stopPropagation();            // este toque no vuelve a encender la música: empieza al desatar el moño
  ciclo++; turno++; detenida = completa = dibujando = false; anterior = null; trazo = []; tocados.clear();
  pararMusica(); limpiarLienzo();
  document.body.classList.add('quieta');   // todo vuelve a su sitio sin animarse al revés
  letras.forEach(i => i.classList.remove('s')); $('pluma').style.opacity = 0; $('pausa').textContent = 'Pausar';
  $('regalo').classList.remove('suelta'); $('sob').classList.remove('roto'); $('mitad').className = '';
  $('trazo').setAttribute('points', ''); $('pista').textContent = PISTA; corazon.setAttribute('aria-label', 'Un corazón a medio dibujar');
  $('pausa').hidden = $('toda').hidden = false; $('aFotos').hidden = true; papel.scrollTop = 0; riel.scrollLeft = 0; avance(0);
  void document.body.offsetWidth; document.body.classList.remove('quieta');
  ir('regalo');
};

/* ---------- Carta programada ---------- */
const hora = Date.parse(APERTURA);
let cuenta;
const contar = () => {
  const s = Math.ceil((hora - Date.now()) / 1000);
  if (s <= 0) { clearInterval(cuenta); return ir('regalo'); }
  const dos = n => String(n).padStart(2, '0');
  $('cD').textContent = s / 86400 | 0; $('cH').textContent = dos((s / 3600 | 0) % 24); $('cM').textContent = dos((s / 60 | 0) % 60); $('cS').textContent = dos(s % 60);
};
if (previa || Date.now() >= hora) ir('regalo');
else { ir('espera'); contar(); cuenta = setInterval(contar, 1000); }
}
