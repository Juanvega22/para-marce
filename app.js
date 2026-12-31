{
/* ================= LO QUE SE EDITA ================= */
/* Hora de apertura, en horario de Bogotá (-05:00) */
const APERTURA = '2026-12-31T23:59:00-05:00';

const CARTA = [
  'Marce,',
  'Antes de que se acabe el año quiero escribirte con calma y sin esconderme.',
  'Primero, gracias. Por tu compañía, por tu risa, por escucharme y por quedarte cuando no te lo puse fácil. Eres lo más bonito que me ha pasado.',
  'Y aun así, no supe cuidarte.',
  'Te dije mentiras. Preferí la calle, y a otras personas, cuando lo mejor que tenía estaba a mi lado, esperándome. Te dejé por fuera. Me callé el amor que debí demostrarte, y por mi culpa hubo noches en que no dormiste.',
  'Tú me perdonabas y yo la volvía a embarrar. Hasta en este diciembre.',
  'Llevo años diciéndote que voy a cambiar, y siempre me quedé en palabras. Te daba un contentillo, un cariño a medias, y creía que con eso bastaba. Por eso entiendo si hoy te cuesta creerme.',
  'Perdóname. No te lo escribo para que me respondas ya, ni para que se te olvide todo de una vez.',
  'Te lo escribo porque no quiero volver a darte nada a medias. Quiero decirte la verdad, también cuando me cueste. No ocultarte nada. Escogerte a ti de primera, todos los días.',
  'Quiero darte paz. Que duermas tranquila. Que no tengas que adivinar, ni preguntar dos veces, ni quedarte esperándome. Que conmigo te sientas en calma, como cuando uno por fin llega a su casa.',
  'Y sobre esa calma, todo lo demás: besos, abrazos, detalles y risas. Mucho más que lo mínimo, porque tú nunca mereciste lo mínimo.',
  'Yo sé que puede ser tarde, pero esta vez sí es en serio. No me creas por esta carta. Mira los días que vienen, y que ellos hablen por mí.',
  'Feliz año, Marce. Te amo.',
  'Jesús'
];

/* Cada foto: { src: 'fotos/ella-1.webp', caption: '', date: '', location: '', objectPosition: '50% 50%', zoom: 1, alt: '' }
   Las que no tengan src solo se ven en la vista previa; Marce nunca ve espacios vacíos. */
const FOTOS_ELLA = [
  { src: 'fotos/ella-1.webp', caption: 'Hasta las palomas se lucieron', date: '', location: 'Tunja', objectPosition: '45% 66%', zoom: 1.3, alt: 'Marce sonriendo en una plaza con palomas volando' },
  { src: 'fotos/ella-2.webp', caption: 'Y las flores, de fondo', date: '', location: 'Mompox', objectPosition: '52% 76%', zoom: 1.55, alt: 'Marce con vestido coral frente a una puerta con flores' },
  { src: 'fotos/ella-3.webp', caption: 'Esa sonrisa tuya', date: '', location: 'Medellín', objectPosition: '72% 74%', zoom: 1.2, alt: 'Marce de blanco con la ciudad y la montaña detrás' },
  { src: 'fotos/ella-4.webp', caption: 'Mirando siempre hacia arriba', date: '', location: 'Mompox', objectPosition: '47% 90%', zoom: 1, alt: 'Marce de espaldas mirando la torre de una iglesia' },
  { src: 'fotos/ella-5.webp', caption: 'Un día de sol y tú', date: '', location: 'Guatapé', objectPosition: '70% 66%', zoom: 1.3, alt: 'Marce con gorra y gafas frente al embalse' },
  { src: 'fotos/ella-8.webp', caption: 'Una tarde de mar', date: '', location: 'Coveñas', objectPosition: '50% 50%', zoom: 1, alt: 'Marce sonriendo con gafas y collares de playa' },
  { src: 'fotos/ella-7.webp', caption: 'La misma sonrisa de siempre', date: '', location: '', objectPosition: '50% 50%', zoom: 1, alt: 'Marce sonriendo junto a una foto suya de niña' }
];
const FOTOS_JUNTOS = [
  { src: 'fotos/juntos-1.webp', caption: 'Contigo, siempre bonito', date: '', location: 'Guatapé', objectPosition: '46% 70%', zoom: 1.5, alt: 'Marce y Jesús en un mirador frente al embalse' },
  { src: 'fotos/juntos-2.webp', caption: 'De mis días favoritos', date: '', location: 'Mompox', objectPosition: '43% 68%', zoom: 1.9, alt: 'Marce y Jesús abrazados frente a una iglesia amarilla' },
  { src: 'fotos/juntos-3.webp', caption: 'Este atardecer', date: '', location: 'Cartagena', objectPosition: '85% 45%', zoom: 1.12, alt: 'Marce y Jesús abrazados con el sol cayendo en el mar' },
  { src: 'fotos/juntos-8.webp', caption: 'Tú, yo y el mar', date: '', location: 'Coveñas', objectPosition: '50% 50%', zoom: 1, alt: 'Marce y Jesús riéndose frente al mar' },
  { src: 'fotos/juntos-9.webp', caption: 'Gracias por este momento', date: '', location: 'Coveñas', objectPosition: '50% 50%', zoom: 1, alt: 'Marce y Jesús en el espejo; él hace un corazón con los dedos' },
  { src: 'fotos/juntos-6.webp', caption: 'Un kilómetro más, y otro, y otro', date: '', location: 'Carrera 5K', objectPosition: '48% 62%', zoom: 1.25, alt: 'Marce y Jesús con sus medallas después de correr' },
  { src: 'fotos/juntos-7.webp', caption: 'Y las que nos faltan', date: '', location: '', objectPosition: '50% 25%', zoom: 1, alt: 'Marce y Jesús con gorros de Navidad' }
];
/* Estas solo salen en el mapa, junto con todas las de las galerías */
const FOTOS_MAPA = [
  { src: 'fotos/ella-6.webp', caption: 'Con el faro atrás', location: 'Cartagena', alt: 'Marce en una lancha con la bahía detrás' },
  { src: 'fotos/juntos-5.webp', caption: 'En la lancha', location: 'Cartagena', alt: 'Marce y Jesús sentados en una lancha' },
  { src: 'fotos/juntos-4.webp', caption: 'Y esa noche', location: 'Cartagena', alt: 'Marce y Jesús de noche con las cúpulas iluminadas' },
  { src: 'fotos/ella-9.webp', caption: 'Sol, palmeras y tú', location: 'Coveñas', alt: 'Marce sonriendo con gafas entre palmeras' },
  { src: 'fotos/juntos-10.webp', caption: 'Listos para la playa', location: 'Coveñas', alt: 'Marce y Jesús frente al espejo' },
  { src: 'fotos/ella-10.webp', caption: 'Así de linda', location: '', alt: 'Marce de perfil' }
];
const TITULO_ELLA = 'Así te veo yo', TITULO_JUNTOS = 'Momentos que me gusta guardar';

/* Los libros del árbol: lomo, color y lo que dice al abrirlo */
const LIBROS = [
  { titulo: 'Sobre ti', color: '#a3182f', texto: [
    'Eres un gran ser humano. Una mujer hermosa e inteligente, con unos valores tan grandes que hacen mejor a quien te tiene cerca.',
    'A veces creo que no te alcanzas a dar cuenta de todo lo que eres. Yo sí, aunque me demoré en demostrártelo.',
    'Por eso quiero que lo sientas todos los días, hasta que no te quede ni una duda de lo que significas para mí.' ] },
  { titulo: 'Para días grises', color: '#e2bd7c', texto: [
    'Hay días en que todo se nubla y uno piensa que no puede. Pero ninguna nube se queda para siempre: al final hay una luz.',
    'No quiero que te sientas sola, y no lo vas a estar. Yo sé lo que se siente, y sé que algunos de tus días grises los causé yo. No quiero volver a ser tu nube.',
    'Para esos días voy a estar aquí, con un buen libro, una gaseosa cero bien fría y una canción para ti.' ] },
  { titulo: 'Sin afán', color: '#f3c9c6', texto: [
    'El tiempo corre. De un momento a otro uno mira atrás, ya pasaron los años, y a veces cree que no ha hecho nada.',
    'Pero mira bien todo lo que has construido, también en los días en que más te costó.',
    'Yo sí lo veo, y me siento muy orgulloso de ti. Ve a tu ritmo, sin afán. Vas muy bien.' ] },
  { titulo: 'Lo que sigue', color: '#7c8a5c', texto: [
    'Dicen que el mañana es incierto, y es verdad. Pero yo voy a empezar a construir, con mis manos, todo para que estemos juntos.',
    'Van a venir días grises, y juntos los vamos a superar. Y van a ser muchos más los de felicidad, paz y calma.',
    'Eso es lo que te quiero dar este año: un lugar tranquilo para ti, y un futuro para los dos.' ] }
];

/* La radio: cada canción es una emisora. archivo: el MP3, dentro de la carpeta radio. Sin canciones, Marce no ve la radio. */
const CANCIONES = [
  { titulo: 'Demons (en español)', artista: 'Imagine Dragons · versión de Aureal', archivo: 'radio/01.mp3' },
  { titulo: 'Medicine', artista: 'Daughter', archivo: 'radio/02.mp3' },
  { titulo: 'Liability', artista: 'Lorde', archivo: 'radio/03.mp3' },
  { titulo: 'Surrender', artista: 'Birdy', archivo: 'radio/04.mp3' },
  { titulo: 'Waves', artista: 'Imagine Dragons', archivo: 'radio/05.mp3' },
  { titulo: 'Wait', artista: 'M83', archivo: 'radio/06.mp3' },
  { titulo: 'Muñeca de trapo', artista: 'La Oreja de Van Gogh', archivo: 'radio/07.mp3' },
  { titulo: 'All I Want', artista: 'Kodaline', archivo: 'radio/08.mp3' },
  { titulo: 'Ride', artista: 'Twenty One Pilots', archivo: 'radio/09.mp3' },
  { titulo: 'Cornfield Chase', artista: 'Hans Zimmer · Interstellar', archivo: 'radio/10.mp3' },
];

/* Vales que ella puede cobrar por WhatsApp */
const VALES = [
  { vale: 'Una gaseosa cero y un libro', detalle: 'Bien fría, y el libro lo escoges tú' },
  { vale: 'Un abrazo cuando estés brava', detalle: 'Y primero te escucho' },
  { vale: 'Una noche de anime', detalle: 'La que tú quieras, completa' }
];

/* El tiquete sorpresa: ella lo raspa y aparece el viaje */
const VIAJE = {
  destino: 'Mompox', fecha: 'Sábado 2 de enero', dia: '2027-01-02T00:00:00-05:00', foto: 'fotos/juntos-2.webp',
  detalles: [['Pasajeros', 'Marce y Jesús'], ['Para llevar', 'Un libro y tu sonrisa'], ['Yo pongo', 'La gaseosa cero']]
};

/* Los buenos deseos. Salen a medianoche si tiene la carta abierta, y siempre en la notica del cierre */
const DESEOS = [
  'Este año te fallé, y me arrepiento de verdad. Voy a ser mejor para ti, y no de palabra.',
  'Deseo que cada uno de tus sueños se te haga realidad. Que consigas ese buen trabajo donde te valoren, que te vaya bien en todo lo que hagas, y que nunca te falten la salud ni la tranquilidad.',
  'Y ojalá me dejes estar a tu lado para aplaudirte, cuidarte y quererte bonito, como siempre lo mereciste.'
];

/* A esta hora salen los fuegos artificiales en cualquier pantalla. Para probarlo: ?preview=1&medianoche=1 */
const ANIO_NUEVO = '2027-01-01T00:00:00-05:00';

/* Su respuesta llega por WhatsApp. Vacío: ella escoge tu chat. Con número (57300...): abre tu chat directo,
   pero el número queda público en este repositorio. */
const WHATSAPP = '';

/* La nota final, con los mariachis. La última línea va con la letra de la firma */
const NOTA_TITULO = '¿Por qué esta canción?';
const NOTA = [
  'Porque en todo este tiempo no te he demostrado cuánto te quiero ni cuánto te amo. Me he portado mal muchas veces y no te di el valor que te mereces. Perdóname.',
  'Quiero que sepas que nunca te voy a dejar sola, y que voy a ser un buen hombre para ti.',
  'Te voy a querer hasta donde no te lo imaginas, y hasta donde menos te lo esperas.',
  'Por eso «¿Hasta dónde te quiero?». Porque te quiero más allá de donde se acaba el mapa, aunque hoy no lo veas.',
  'Jesús'
];

/* No cambies los id: con ellos se guarda lo que ella marque */
const PLANES = [
  { id: 'cafe', texto: 'Una tarde de gaseosa cero y libros' },
  { id: 'viaje', texto: 'Un viaje nuevo' },
  { id: 'caminata', texto: 'Una caminata sin afán' }
];
/* =================================================== */

const $ = id => document.getElementById(id);
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const previa = new URLSearchParams(location.search).get('preview') === '1' || location.hash === '#preview';
const azar = (a, b) => a + Math.random() * (b - a);
let medianoche = false, actual = '', ciclo = 0;   // ciclo cambia al reiniciar y cancela todo lo que estuviera en marcha

const pausaDe = ms => new Promise(r => setTimeout(r, quieto ? 0 : ms));
const ir = (id, atras = false) => {
  if (actual === 'rocola') apagar();
  if (actual === 'carta' && id !== 'carta' && !completa) { turno++; guardarPluma(); }   // se fue a mitad de la carta
  if (atras && id === 'regalo') $('regalo').classList.remove('suelta');
  if (atras && (id === 'regalo' || id === 'sobre')) $('sob').classList.remove('roto');
  if (!atras) try { history[actual && actual !== 'espera' ? 'pushState' : 'replaceState']({ id }, ''); } catch (_) {}
  if (!atras) camino.push(id); else camino.pop();
  actual = id;
  document.body.classList.toggle('rapida', atras);
  for (const s of document.querySelectorAll('.escena')) s.classList.toggle('ver', s.id === id);
  document.body.classList.toggle('final', id === 'fin' || id === 'motivo' || id === 'adios');
  document.body.classList.toggle('galeria', id === 'ella' || id === 'juntos');
  $('atras').classList.toggle('on', camino.length > 1 && id !== 'regalo' && id !== 'espera');
  if (galerias[id]) galerias[id].entrar();
  if (id === 'fin') entrarAlCierre();
  if (id === 'motivo') { leerNota(); if (quieto) cielo(0); }
  if (id === 'adios') cerrarCarta();
};
/* Regresar: con el botón de arriba o con el gesto de atrás del celular */
const camino = [];
const regresar = () => { if (camino.length > 1 && actual !== 'regalo') ir(camino[camino.length - 2], true); };

/* ---------- Música ----------
   Si existe fondo.mp3 junto a esta página, suena esa. Si no, un piano original. */
const pista = new Audio();
pista.loop = true; pista.preload = 'auto'; 
const CANCION = 'fondo.mp3?v=1'; pista.src = CANCION;
let disco = false;   // true mientras suena algo en la radio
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
  suena = 'piano'; paso = 0; clearInterval(reloj); reloj = setInterval(programar, 120); $('musica').classList.add('sonando');
};
/* Arranca la canción. Si no avanza en unos segundos la vuelve a pedir sin caché; si tampoco, entra el piano */
let intentos = 0, guardia;
const musica = () => {
  if (suena || mudo || disco) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) {}   // iPhone en silencio
  suena = 'mp3';
  const p = pista.play();   // primero la canción: tiene que salir del mismo toque
  prepararAudio();
  if (p) p.catch(e => { if (suena === 'mp3' && e.name === 'NotAllowedError') suena = ''; else if (suena === 'mp3' && e.name !== 'AbortError') otroIntento(); });
  vigilar();
};
const vigilar = () => {
  clearTimeout(guardia); const antes = pista.currentTime;
  guardia = setTimeout(() => { if (suena === 'mp3' && !mudo && !disco && !document.hidden && pista.currentTime === antes) otroIntento(); }, 7000);
};
const otroIntento = () => {
  if (suena !== 'mp3' || disco) return;
  if (++intentos > 2) { pista.pause(); return piano(); }
  pista.src = CANCION + '&r=' + Date.now(); pista.play().catch(() => {}); vigilar();
};
/* El botón dice la verdad: titila mientras no suene y se queda quieto cuando sí */
const estado = () => $('musica').classList.toggle('sonando', suena === 'piano' || (!pista.paused && pista.currentTime > 0));
for (const n of ['playing', 'timeupdate', 'pause', 'emptied']) pista.addEventListener(n, estado);

const sonar = si => {
  if (suena === 'mp3') si ? pista.play().catch(() => {}) : pista.pause();
  else if (ac) si ? ac.resume() : ac.suspend();
};
const pararMusica = () => {
  clearInterval(reloj); clearTimeout(guardia); intentos = 0; pista.pause(); try { pista.currentTime = 0; } catch (_) {}
  if (ac) ac.suspend(); suena = ''; paso = 0; proxima = 0;
};
$('musica').onclick = () => {
  if (!suena && !mudo) return musica();   // aún no suena: este toque la enciende
  mudo = !mudo; $('musica').classList.toggle('mudo', mudo);
  $('musica').setAttribute('aria-label', mudo ? 'Activar la música' : 'Silenciar la música');
  if (disco) return;
  suena ? sonar(!mudo) : musica();
};
/* El navegador solo permite sonido después de un toque: cualquiera sirve */
for (const n of ['pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(n, e => { if (!e.target.closest?.('#musica, #otra')) musica(); }, { passive: true });
document.addEventListener('visibilitychange', () => { if (suena && !mudo && !disco) sonar(!document.hidden); });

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
/* Pirotecnia: sube un cohete, estalla y suena bajito, siempre por debajo de la canción */
let inicioFin = 0, subidas = [], ultimoTrueno = 0;
const TRUENO = .2, CHISPORROTEO = .05;   // volumen de los efectos, muy por debajo de la canción
const soplo = (t, dur, tipo, hz, vol, ataque) => {
  const n = ac.sampleRate * dur | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (tipo === 'bandpass' ? (Math.random() < .02 ? 6 : .1) : 1);
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = b; f.type = tipo; f.frequency.value = hz; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  s.connect(f).connect(g).connect(ac.destination); s.start(t);
};
const trueno = () => {
  const t = performance.now();
  if (actual === 'motivo' && !medianoche) return;   // durante la nota solo suena la canción
  if (!ac || ac.state !== 'running' || mudo || !suena || document.hidden || t - ultimoTrueno < 700) return;
  ultimoTrueno = t; soplo(ac.currentTime + .12, 1.1, 'lowpass', 320, TRUENO * 2.4, .02); soplo(ac.currentTime + .3, 1.3, 'bandpass', 3200, CHISPORROTEO, .2);
};
const estallar = (x, y) => {
  const c = ['#ffd98f', '#ff9fae', '#fff1d6', '#ff6f7f'][azar(0, 4) | 0], c2 = ['#fff1d6', '#e2bd7c'][azar(0, 2) | 0], v = azar(90, 170), n = 60;
  for (let i = 0; i < n; i++) { const a = i / n * 6.283, q = v * (i % 3 ? azar(.92, 1.05) : .52); chispas.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, t: 0, c: i % 3 ? c : c2 }); }
  destello(x, y, 8); trueno();
};
const cohete = () => subidas.push({ x: azar(W * .12, W * .88), y: H * .86, vy: -azar(.85, 1.1) * H, meta: azar(H * .07, H * .36), d: azar(-14, 14) });

const cielo = t => {
  cx.fillStyle = '#fff1d6';
  for (const e of estrellas) { cx.globalAlpha = .35 + .6 * Math.abs(Math.sin(t * e.v / 1000 + e.f)); cx.beginPath(); cx.arc(e.x * W, e.y * H, e.r, 0, 6.3); cx.fill(); }
  for (const b of bokeh) { cx.globalAlpha = .1 + .13 * (1 + Math.sin(t / 1900 + b.f)); cx.drawImage(DISCOS[b.c], b.x * W - b.r + Math.sin(t / 5000 + b.f) * 16, b.y * H - b.r, b.r * 2, b.r * 2); }
  cx.globalAlpha = 1;
};
const cuadro = t => {
  const d = Math.min((t - ultimo) / 1000, .05); ultimo = t;
  cx.clearRect(0, 0, W, H);
  const fin = medianoche || actual === 'fin' || actual === 'motivo' || actual === 'adios';
  if (fin) {
    cielo(t);
    for (const b of bokeh) { b.y -= b.v * d; if (b.y < -.08) { b.y = 1.08; b.x = Math.random(); } }
    if (t > proxFugaz) { fugaz(); proxFugaz = t + azar(1900, 4600); }
    if (t > proxChispa && (medianoche || actual !== 'adios')) {   // el adiós es tranquilo: solo estrellas
      cohete(); if (Math.random() < .35) cohete(); proxChispa = t + (t - inicioFin < 3600 ? 420 : azar(900, 2100)); }
    if (motas.length < 26 && Math.random() < .12) mota(azar(0, W), H + 6, azar(-8, 8), azar(-46, -18), azar(6, 12), azar(3, 8));
  } else if (actual === 'carta' || actual === 'espera' || ['arbol', 'rocola', 'mapa', 'vales', 'viaje'].includes(actual)) {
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
  subidas = subidas.filter(u => {
    u.y += u.vy * d; u.x += u.d * d; u.vy *= 1 - .5 * d;
    cx.globalAlpha = .8; cx.strokeStyle = '#ffd98f'; cx.lineWidth = 1.8; cx.beginPath(); cx.moveTo(u.x, u.y); cx.lineTo(u.x - u.d * .05, u.y + 26); cx.stroke();
    if (u.y <= u.meta) { estallar(u.x, u.y); return false; } return true;
  });
  cx.lineWidth = 2.2;
  chispas = chispas.filter(f => (f.t += d) < 2.4);
  for (const f of chispas) {
    f.vx *= 1 - 1.3 * d; f.vy = f.vy * (1 - 1.3 * d) + 26 * d; f.x += f.vx * d; f.y += f.vy * d;
    cx.globalAlpha = Math.min(1, (1 - f.t / 2.4) * 1.5); cx.strokeStyle = f.c; cx.beginPath(); cx.moveTo(f.x, f.y); cx.lineTo(f.x - f.vx * .15, f.y - f.vy * .15); cx.stroke();
  }
  cx.globalAlpha = 1;
  requestAnimationFrame(cuadro);
};
const limpiarLienzo = () => { petalos = []; motas = []; chispas = []; fugaces = []; subidas = []; cx.clearRect(0, 0, W, H); };
const entrarAlCierre = () => {
  limpiarLienzo(); $('fin').scrollTop = 0;
  if (quieto) return cielo(0);
  const t = performance.now(); proxFugaz = t + 3600; inicioFin = t; proxChispa = t + 250; fugaz(true);
};
medir();
addEventListener('resize', () => { medir(); if (quieto && (actual === 'fin' || actual === 'motivo')) cielo(0); });
if (!quieto) requestAnimationFrame(cuadro);

/* ---------- Portada y sobre ---------- */
$('abrir').onclick = async () => {
  if ($('regalo').classList.contains('suelta')) return;
  const c = ciclo; $('regalo').classList.add('suelta');
  await pausaDe(1450); if (c === ciclo && actual === 'regalo') ir('sobre');
};
$('sob').onclick = async () => {
  if ($('sob').classList.contains('roto')) return;
  const c = ciclo, r = $('sob').getBoundingClientRect(); $('sob').classList.add('roto');
  destello(r.left + r.width / 2, r.top + r.height * .57, 34);
  await pausaDe(2400); if (c !== ciclo || actual !== 'sobre') return; ir('carta');
  await pausaDe(1500); if (c === ciclo && actual === 'carta' && !completa) escribir();
};

/* ---------- Carta ---------- */
/* Tulipanes: cada .jardin se llena solo */
const PETALOS = ['#c22a45', '#f3c9c6', '#d9546c', '#e2bd7c', '#ff9fae'];
document.querySelectorAll('.jardin').forEach(j => {
  const n = +j.dataset.n;
  j.innerHTML = Array.from({ length: n }, (_, i) => `<svg viewBox="0 0 60 120" style="color:${PETALOS[(i * 3 + i % 2) % 5]};height:${[78, 100, 86, 96, 72, 92][i % 6]}%;--g:${[-7, 3, -3, 6, -5, 8][i % 6]}deg;animation-delay:${-i * .7}s"><use href="#tulipan"/></svg>`).join('');
});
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
const punta = $('punta'), guardarPluma = () => { punta.hidden = true; $('dentro').append(punta); };
let detenida = false, turno = 0, completa = false;
const avance = v => { v = Math.max(0, Math.min(1, v || 0)); $('marca').style.setProperty('--p', v); $('marca').setAttribute('aria-valuenow', Math.round(v * 100)); };
const segunScroll = () => { if (completa) { const m = papel.scrollHeight - papel.clientHeight; avance(m > 4 ? papel.scrollTop / m : 1); } };
papel.addEventListener('scroll', segunScroll, { passive: true });
const terminar = () => {
  turno++; completa = true; letras.forEach(i => i.classList.add('s'));
  guardarPluma();
  $('pausa').hidden = $('toda').hidden = true; $('mitad').classList.add('ver'); segunScroll();
};
const escribir = async () => {
  const yo = ++turno; if (quieto) return terminar();
  letras.forEach(i => i.classList.remove('s')); papel.scrollTop = 0;
  let previo; punta.hidden = false;
  for (const [n, i] of letras.entries()) {
    while (detenida && yo === turno) await pausaDe(120);
    if (yo !== turno) return;
    const parrafo = i.closest('p');
    if (previo && parrafo !== previo) { await pausaDe(520); if (yo !== turno) return; }
    i.after(punta);   // la pluma va dentro del texto, pegada a la letra: no se puede quedar atrás
    previo = parrafo; i.classList.add('s'); avance(n / letras.length);
    const abajo = i.offsetTop + 110 - papel.clientHeight;
    if (abajo > papel.scrollTop + 20) papel.scrollTo({ top: abajo + papel.clientHeight * .3, behavior: 'smooth' });
    await pausaDe(/[.:]/.test(i.textContent) ? 260 : i.textContent === ',' ? 140 : 30);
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
  $('pista').textContent = 'Ahora sí está completo'; $('aFotos').textContent = rotulo(siguiente('carta')); $('aFotos').hidden = false; lluvia(60);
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

/* ---------- Galerías y visor ---------- */
const rollo = $('rollo'), visor = $('visor'), GIROS = [-3, 2, -1.5, 3, -2], galerias = {};
const suave = () => quieto ? 'auto' : 'smooth';
const FLECHA = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="${d}"/></svg>`;
const contenido = (f, n, grande) => {
  if (f.src) {
    const i = new Image(); i.loading = 'lazy'; i.decoding = 'async'; i.alt = f.alt || f.caption || 'Foto ' + (n + 1);
    if (!grande) { const p = f.objectPosition || '50% 50%'; i.style.objectPosition = i.style.transformOrigin = p; if (f.zoom) i.style.transform = `scale(${f.zoom})`; }
    i.src = f.src; return i;
  }
  const h = document.createElement('span'); h.className = 'hueco';
  h.innerHTML = `<svg viewBox="0 0 48 44" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M24 40C10 29 4 22 4 14 4 3 19 1 24 12 29 1 44 3 44 14c0 8-6 15-20 26Z"/></svg><span>Aquí va la foto ${n + 1}</span>`; return h;
};
const leyenda = f => {
  const c = document.createElement('figcaption'), s = document.createElement('small'), d = [f.date, f.location].filter(Boolean).join(' · ');
  c.textContent = f.caption || ''; if (d) { s.textContent = d; c.append(s); } return c;
};
let cualV = 0, abierta = null;
const flechasV = () => { cualV = Math.round(rollo.scrollLeft / (rollo.clientWidth || 1)); $('vAnt').hidden = !cualV; $('vSig').hidden = cualV >= rollo.children.length - 1; };
const llevarV = (n, modo = suave()) => rollo.scrollTo({ left: Math.max(0, n) * rollo.clientWidth, behavior: modo });
rollo.addEventListener('scroll', flechasV, { passive: true });
$('vAnt').onclick = () => llevarV(cualV - 1); $('vSig').onclick = () => llevarV(cualV + 1);
$('cerrar').onclick = () => visor.close();
visor.addEventListener('close', () => abierta.llevar(cualV, 'auto'));

const galeria = (id, titulo, fotos) => {
  const caja = $(id);
  caja.innerHTML = `<h2></h2><div class="riel" tabindex="0" role="region" aria-label="Fotos, desliza para pasar"></div><div class="pie"><div class="nav"><button aria-label="Foto anterior">${FLECHA('m15 4-8 8 8 8')}</button><span class="cuenta" aria-live="polite"></span><button aria-label="Foto siguiente">${FLECHA('m9 4 8 8-8 8')}</button></div><button class="boton"></button></div>`;
  caja.querySelector('h2').textContent = titulo;
  const riel = caja.querySelector('.riel'), [ant, sig] = caja.querySelectorAll('.nav button'), boton = caja.querySelector('.boton');
  const figs = () => [...riel.children], g = { cual: 0 };
  g.hay = () => riel.children.length > 0;
  g.centrar = () => {
    const f = figs(), r = riel.getBoundingClientRect(), medio = r.left + r.width / 2; let d = 1e9;
    f.forEach((x, i) => { const b = x.getBoundingClientRect(), q = Math.abs(b.left + b.width / 2 - medio); if (q < d) { d = q; g.cual = i; } });
    f.forEach((x, i) => x.classList.toggle('c', i === g.cual));
    caja.querySelector('.cuenta').textContent = `${g.cual + 1} de ${f.length}`;
    ant.disabled = !g.cual; sig.disabled = g.cual >= f.length - 1;
  };
  g.llevar = (n, modo = suave()) => { const f = figs(), x = f[Math.max(0, Math.min(f.length - 1, n))]; if (x) riel.scrollTo({ left: x.offsetLeft + x.offsetWidth / 2 - riel.clientWidth / 2 - riel.offsetLeft, behavior: modo }); };
  g.entrar = () => { boton.textContent = rotulo(siguiente(id)); g.centrar(); };
  g.reiniciar = () => { riel.scrollLeft = 0; };
  fotos.filter(f => f.src || previa).forEach((f, n) => {
    const x = document.createElement('figure'), m = document.createElement('button'), chica = contenido(f, n);
    x.foto = f; x.style.setProperty('--r', GIROS[n % 5] + 'deg'); m.className = 'marco'; m.setAttribute('aria-label', 'Ver en grande: ' + (f.alt || f.caption || 'foto ' + (n + 1)));
    m.append(chica); x.append(m, leyenda(f)); riel.append(x);
    chica.onerror = () => { x.remove(); g.centrar(); };   // si una foto no carga, se quita en vez de verse rota
    m.onclick = () => {
      abierta = g; rollo.replaceChildren(...figs().map((y, i) => { const v = document.createElement('figure'); v.append(contenido(y.foto, i, true), leyenda(y.foto)); return v; }));
      visor.showModal(); llevarV(figs().indexOf(x), 'auto'); flechasV();
    };
  });
  riel.addEventListener('scroll', g.centrar, { passive: true });
  ant.onclick = () => g.llevar(g.cual - 1); sig.onclick = () => g.llevar(g.cual + 1); boton.onclick = () => ir(siguiente(id));
  galerias[id] = g;
};
/* Una galería sin fotos se salta */
const siguiente = de => ['carta', 'ella', 'juntos', 'mapa', 'arbol'].find((id, i, o) => i > o.indexOf(de) && (!galerias[id] || galerias[id].hay()));
const rotulo = id => id === 'mapa' ? 'Mira nuestro mapa' : actual === 'carta' ? 'Ver las fotos' : 'Hay más fotos';
galeria('ella', TITULO_ELLA, FOTOS_ELLA); galeria('juntos', TITULO_JUNTOS, FOTOS_JUNTOS);
addEventListener('keydown', e => {
  const g = galerias[actual]; if (!g || !/^Arrow(Left|Right)$/.test(e.key)) return;
  e.preventDefault(); const s = e.key === 'ArrowLeft' ? -1 : 1; visor.open ? llevarV(cualV + s) : g.llevar(g.cual + s);
});
$('aFotos').onclick = () => ir(siguiente('carta'));
$('aArbol').onclick = () => ir('arbol');
$('aFin').onclick = () => ir('fin');
$('aVales').onclick = () => ir('vales');
$('aViaje').onclick = () => { ir('viaje'); prepararRaspa(); };

/* ---------- Escribirle a Jesús ---------- */
const whatsapp = t => `https://wa.me/${WHATSAPP}?text=` + encodeURIComponent(t);
const escribirle = (titulo, ejemplo, armar) => {
  const caja = $('eTexto'), poner = () => { const t = caja.value.trim(); $('eEnviar').href = whatsapp(armar(t)); $('eEnviar').classList.toggle('vacio', !t); };
  $('eTit').textContent = titulo; caja.placeholder = ejemplo; caja.value = borradores[titulo] || ''; caja.oninput = () => { borradores[titulo] = caja.value; poner(); }; poner();
  $('eAviso').textContent = WHATSAPP ? 'Se abre WhatsApp con tu mensaje listo' : 'Se abre WhatsApp: escoge el chat de Jesús y envíalo'; $('escribir').showModal();
};
const borradores = {};
$('eEnviar').onclick = e => { if (!$('eTexto').value.trim()) { e.preventDefault(); $('eTexto').focus(); } };
$('eCerrar').onclick = () => $('escribir').close();
$('escribir').addEventListener('click', e => { if (e.target === $('escribir')) $('escribir').close(); });

/* ---------- El mapa ----------
   l: lado del nombre (i izquierda, d derecha). Las fotos salen de las galerías, por su location */
const LUGARES = [{"n": "Cartagena", "m": "cartagena", "x": 37.12, "y": 25.92, "l": "d"}, {"n": "Coveñas", "m": "covenas", "x": 34.47, "y": 36.78, "l": "i"}, {"n": "Mompox", "m": "mompox", "x": 50.97, "y": 38.55, "l": "d"}, {"n": "Medellín", "m": "medellin", "x": 35.78, "y": 71.49, "l": "i"}, {"n": "Guatapé", "m": "guatape", "x": 42.37, "y": 71.6, "l": "d"}, {"n": "Tunja", "m": "tunja", "x": 64.91, "y": 79.29, "l": "d"}, { n: "Otros momentos", m: "otros", x: 3, y: 91, l: "d", otros: true }];
const conocidos = new Set();
LUGARES.forEach(l => {
  const fotos = [...FOTOS_ELLA, ...FOTOS_JUNTOS, ...FOTOS_MAPA].filter(f => f.src && (l.otros ? !LUGARES.some(m => m.n === f.location) : f.location === l.n)); if (!fotos.length) return;
  const b = document.createElement('button'); b.className = 'pin ' + l.l + (l.otros ? ' otros' : ''); b.style.cssText = `left:${l.x}%;top:${l.y}%`; { const m = new Image(), t = document.createElement('span'); m.src = `fotos/mini-${l.m}.webp`; m.alt = ''; t.textContent = l.n; const c = document.createElement('small'); c.textContent = fotos.length === 1 ? '1 foto' : fotos.length + ' fotos'; t.append(c); b.append(m, t); }
  b.setAttribute('aria-label', `Ver ${fotos.length === 1 ? 'la foto' : 'las fotos'} de ${l.n}`);
  b.onclick = () => {
    b.classList.add('visto'); conocidos.add(l.n); const n = document.querySelectorAll('.pin:not(.sigue)').length - conocidos.size;
    $('lugares').textContent = n > 0 ? (n === 1 ? 'Te falta uno por ver' : `Te faltan ${n} por ver`) : 'Solo falta el próximo';
    abierta = { llevar() {} }; rollo.replaceChildren(...fotos.map((f, i) => { const v = document.createElement('figure'); v.append(contenido(f, i, true), leyenda(f)); return v; }));
    visor.showModal(); llevarV(0, 'auto'); flechasV();
  };
  $('pines').append(b);
});
{ const b = document.createElement('button'); b.className = 'pin sigue'; b.style.cssText = 'left:86.8%;top:91.2%'; b.textContent = '¿Y ahora a dónde?';
  b.onclick = () => escribirle('¿Y ahora a dónde?', 'El lugar que tú quieras', t => `Jesús, nuestro próximo viaje es a: ${t}`); $('pines').append(b); }

/* ---------- Vales ---------- */
VALES.forEach(v => {
  const a = document.createElement('a'), b = document.createElement('b'), d = document.createElement('span'), c = document.createElement('em');
  b.textContent = v.vale; d.textContent = v.detalle; c.textContent = 'Cobrar'; a.append(b, d, c); a.target = '_blank'; a.rel = 'noopener';
  a.href = whatsapp(`Jesús, quiero cobrar este vale: ${v.vale}`); $('talonario').append(a);
});

/* ---------- El tiquete sorpresa ---------- */
const raspa = $('raspa'), rx = raspa.getContext('2d', { willReadFrequently: true });
let raspando = false, previoR = null, revelado = false, pasadas = 0;
$('vFoto').src = VIAJE.foto; $('vDestino').textContent = VIAJE.destino; $('vFecha').textContent = VIAJE.fecha;
for (const [k, v] of VIAJE.detalles) { const a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = k; b.textContent = v; $('vDatos').append(a, b); }
$('vSi').href = whatsapp(`Jesús, ¡sí! Nos vamos para ${VIAJE.destino} el ${VIAJE.fecha.toLowerCase()}`);
$('vOtro').onclick = () => escribirle('¿Y después de Mompox?', 'El lugar que tú quieras', t => `Jesús, después de ${VIAJE.destino} quiero que vayamos a: ${t}`);
const prepararRaspa = () => {
  const n = Math.ceil((Date.parse(VIAJE.dia) - Date.now()) / 864e5);
  $('vFaltan').textContent = n > 1 ? `Faltan ${n} días` : n === 1 ? 'Es mañana' : n === 0 ? 'Es hoy' : '';
  if (revelado) return;
  const w = raspa.clientWidth, h = raspa.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
  raspa.width = w * d; raspa.height = h * d; rx.setTransform(d, 0, 0, d, 0, 0); rx.globalCompositeOperation = 'source-over';
  const g = rx.createLinearGradient(0, 0, w, h); [['0', '#e2bd7c'], ['.35', '#fff1d6'], ['.6', '#e2bd7c'], ['1', '#c99a55']].forEach(([p, c]) => g.addColorStop(+p, c));
  rx.fillStyle = g; rx.fillRect(0, 0, w, h);
  rx.fillStyle = '#a3182f2e'; rx.textAlign = 'center'; rx.textBaseline = 'middle'; rx.font = '22px serif';
  for (let y = 22, f = 0; y < h + 20; y += 38, f++) for (let x = f % 2 ? 10 : 32; x < w + 20; x += 44) rx.fillText('♥\uFE0E', x, y);
  rx.fillStyle = '#5a1027'; rx.font = "600 40px 'Caveat', cursive"; rx.fillText('Ráspame', w / 2, h / 2);
  rx.globalCompositeOperation = 'destination-out'; rx.lineCap = rx.lineJoin = 'round'; rx.lineWidth = 46;
};
const revelar = () => {
  if (revelado) return; revelado = true; raspando = false; $('viaje').classList.add('listo'); raspa.setAttribute('aria-hidden', 'true');
  $('vPista').textContent = 'Nos vamos los dos'; $('vSolo').hidden = true; lluvia(50);
  $('vBajo').inert = false; try { navigator.vibrate?.(25); } catch (_) {}
};
$('vBajo').inert = true;
const raspar = e => {
  const r = raspa.getBoundingClientRect(), p = { x: e.clientX - r.left, y: e.clientY - r.top }, a = previoR || p;
  rx.beginPath(); rx.moveTo(a.x, a.y); rx.lineTo(p.x + .1, p.y); rx.stroke(); previoR = p;
  if (++pasadas % 8) return;
  const d = rx.getImageData(0, 0, raspa.width, raspa.height).data; let v = 0, t = 0;
  for (let i = 3; i < d.length; i += 4 * 97) { t++; if (d[i] < 60) v++; }
  if (v / t > .42) revelar();
};
raspa.addEventListener('pointerdown', e => { raspando = true; previoR = null; try { raspa.setPointerCapture(e.pointerId); } catch (_) {} raspar(e); });
raspa.addEventListener('pointermove', e => { if (raspando && !revelado) raspar(e); });
for (const n of ['pointerup', 'pointercancel']) raspa.addEventListener(n, () => { raspando = false; });
$('vSolo').onclick = revelar;

/* ---------- El árbol y los libros ---------- */
const abierto = $('abierto'), LEE = $('lee').textContent;
LIBROS.forEach((l, n) => {
  const b = document.createElement('button'), t = document.createElement('span');
  b.style.cssText = `--c:${l.color};--t:${/a3182f|7c8a5c/.test(l.color) && n === 0 ? '#fffaf0' : '#2b0612'};--h:${[122, 142, 112, 128][n % 4]}px`;
  b.setAttribute('aria-label', 'Abrir el libro ' + l.titulo); t.textContent = l.titulo; b.append(t);
  b.onclick = async () => {
    const c = ciclo; b.classList.add('sale'); const r = b.getBoundingClientRect(); destello(r.left + r.width / 2, r.top, 16);
    await pausaDe(480); if (c !== ciclo || actual !== 'arbol' || abierto.open) return;
    $('lTit').textContent = l.titulo; $('lTex').replaceChildren(...l.texto.map(t => { const p = document.createElement('p'); p.textContent = t; return p; })); abierto.style.setProperty('--c', l.color); abierto.showModal(); abierto.querySelector('.hojas').scrollTop = 0;
  };
  $('libros').append(b);
});
$('guardar').onclick = () => abierto.close();
abierto.addEventListener('click', e => { if (e.target === abierto) abierto.close(); });
abierto.addEventListener('close', () => {
  document.querySelectorAll('#libros .sale').forEach(b => { b.classList.remove('sale'); b.classList.add('leido'); });
  const f = LIBROS.length - document.querySelectorAll('#libros .leido').length;
  $('lee').textContent = f ? `Te ${f === 1 ? 'queda un libro' : 'quedan ' + f + ' libros'}` : 'Los leíste todos';
});

/* ---------- La radio ---------- Suena con sus propios MP3. Mientras se usa, la canción de fondo se calla */
const dial = $('dial'), avanza = $('avanza'), lista = $('lista'), temas = CANCIONES;
const radio = new Audio(); radio.preload = 'auto';
const lugar = n => temas.length < 2 ? 50 : 7 + 86 * n / (temas.length - 1);
const reloj2 = s => `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}`;
let emisora = -1, quiere = false, reintento = false;   // quiere: ella la dejó sonando
const mostrar = n => {
  const t = temas[n]; $('aguja').style.left = lugar(n) + '%';
  $('titulo').textContent = t.titulo; $('artista').textContent = t.artista;
  dial.value = n; dial.setAttribute('aria-valuetext', `${t.titulo}, ${t.artista}`);
};
const pintar = () => {
  const viva = quiere && !radio.paused, d = radio.duration || 0, p = d ? radio.currentTime / d : 0;
  $('radio').classList.toggle('viva', viva); $('radio').classList.toggle('carga', quiere && radio.readyState < 3);
  $('encender').setAttribute('aria-label', quiere ? 'Pausar' : 'Reproducir'); $('encender').classList.toggle('pausar', quiere);
  if (!avanza.matches(':active')) avanza.value = p * 1000;
  avanza.style.setProperty('--p', avanza.value / 10 + '%');
  $('va').textContent = reloj2(radio.currentTime); $('dura').textContent = d ? reloj2(d) : '';
};
const tocar = () => {
  quiere = true;
  if (!disco) { disco = true; if (suena) sonar(false); pista.pause(); $('musica').hidden = true; }   // fuera la canción de fondo
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) {}          // iPhone en silencio
  radio.play().catch(e => { if (e.name === 'NotAllowedError') { quiere = false; $('artista').textContent = 'Toca el botón del centro para que suene'; pintar(); } });
  pintar();
};
const pausar = () => { quiere = false; radio.pause(); pintar(); };
const sintonizar = n => {
  emisora = (n + temas.length) % temas.length; reintento = false; mostrar(emisora);
  radio.src = temas[emisora].archivo; tocar();
  [...lista.children].forEach((b, i) => i === emisora ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  const b = lista.children[emisora]; lista.scrollTo({ top: b.offsetTop - (lista.clientHeight - b.offsetHeight) / 2, behavior: suave() });
  if ('mediaSession' in navigator) try { navigator.mediaSession.metadata = new MediaMetadata({ title: temas[emisora].titulo, artist: temas[emisora].artista }); } catch (_) {}
};
/* Al salir de la radio vuelve la canción de fondo */
const apagar = () => { pausar(); if (disco) { disco = false; $('musica').hidden = false; if (!mudo) suena ? sonar(true) : musica(); } };
for (const e of ['timeupdate', 'playing', 'waiting', 'pause', 'loadedmetadata', 'canplay']) radio.addEventListener(e, pintar);
radio.addEventListener('ended', () => sintonizar(emisora + 1));
radio.addEventListener('error', () => {
  if (!quiere) return;
  if (!reintento) { reintento = true; radio.src = temas[emisora].archivo + '?r=' + Date.now(); return tocar(); }
  quiere = false; $('artista').textContent = 'No cargó. Revisa el internet y tócala otra vez'; pintar();
});
temas.forEach((t, n) => {
  const b = document.createElement('button'), i = document.createElement('i'), c = document.createElement('b'), a = document.createElement('span');
  i.innerHTML = '<u></u><u></u><u></u>'; c.textContent = t.titulo; a.textContent = t.artista; b.append(i, c, a);
  b.onclick = () => n === emisora && !radio.error ? (quiere ? pausar() : tocar()) : sintonizar(n); lista.append(b);
});
dial.max = Math.max(0, temas.length - 1);
const salto = temas.length < 7 ? 1 : (temas.length - 1) % 3 ? 2 : 3;   // con muchas canciones, menos números para que no se peguen
$('numeros').innerHTML = temas.map((_, n) => n % salto ? '' : `<span style="left:${lugar(n)}%">${Math.round(lugar(n) / 100 * 20 + 88)}</span>`).join('');
dial.addEventListener('input', () => mostrar(+dial.value));
dial.addEventListener('change', () => { if (emisora !== +dial.value) sintonizar(+dial.value); });
avanza.addEventListener('input', () => { if (radio.duration) radio.currentTime = avanza.value / 1000 * radio.duration; pintar(); });
$('perillaA').onclick = () => radio.currentTime > 4 ? (radio.currentTime = 0) : sintonizar(emisora - 1);
$('perillaB').onclick = () => sintonizar(emisora + 1);
$('encender').onclick = () => quiere ? pausar() : emisora < 0 || radio.error ? sintonizar(Math.max(0, emisora)) : tocar();
if ('mediaSession' in navigator) for (const [k, f] of [['previoustrack', () => sintonizar(emisora - 1)], ['nexttrack', () => sintonizar(emisora + 1)]])
  try { navigator.mediaSession.setActionHandler(k, () => { if (disco) f(); }); } catch (_) {}
if (temas.length) { $('aRocola').textContent = 'Enciende la radio'; mostrar(0); }
$('aRocola').onclick = () => { if (!temas.length) return ir('vales'); ir('rocola'); emisora < 0 ? sintonizar(0) : tocar(); };

/* ---------- Próximo capítulo ---------- */
const CLAVE = 'para-marce-planes-2027';
let marcados = [];
try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (Array.isArray(g)) marcados = g.filter(id => PLANES.some(p => p.id === id)); } catch (_) {}
const anotar = () => {
  const n = marcados.length, lista = PLANES.filter(p => marcados.includes(p.id)).map(p => '• ' + p.texto).join('\n');
  $('nota').textContent = !n ? 'Marca los que te suenen' : n === PLANES.length ? 'Los tres. Hecho.' : n === 1 ? 'Anotado, un plan' : `Anotados, ${n} planes`;
  $('contarle').hidden = $('comoVa').hidden = !n;
  $('contarle').href = whatsapp(`Jesús, ya abrí tu carta. Para el 2027 escojo:\n${lista}`);
  $('comoVa').textContent = WHATSAPP ? 'Se abre WhatsApp con tu respuesta lista' : 'Se abre WhatsApp: escoge el chat de Jesús y envíalo';
};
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

/* ---------- La nota final ---------- */
$('tNota').textContent = NOTA_TITULO;
NOTA.forEach((t, n) => { const p = document.createElement('p'); p.textContent = t; if (n === NOTA.length - 1) p.className = 'f'; $('razon').append(p); });
/* Cada párrafo aparece a ritmo de lectura y la hoja baja sola, salvo que ella la mueva */
let aMano = false, lectura = 0;
for (const n of ['pointerdown', 'wheel', 'keydown']) $('hojita').addEventListener(n, () => { aMano = true; }, { passive: true });
const leerNota = async () => {
  const c = ++lectura, hoja = $('hojita'), ps = [...$('razon').children];
  aMano = false; hoja.scrollTop = 0; ps.forEach(p => p.classList.remove('s')); await pausaDe(1100);
  for (const p of ps) {
    if (c !== lectura) return; p.classList.add('s');
    const abajo = p.offsetTop + p.offsetHeight + 34 - hoja.clientHeight;
    if (!aMano && abajo > hoja.scrollTop) hoja.scrollTo({ top: abajo, behavior: suave() });
    await pausaDe(900 + p.textContent.length * 38);
  }
};
$('aNota').onclick = () => ir('motivo');
$('responder').onclick = () => escribirle('Cuéntame qué sentiste', 'Lo que te nazca', t => `Jesús, ya leí tu carta.\n\n${t}`);

/* ---------- Se cierra la carta ---------- */
$('aAdios').onclick = () => ir('adios');
const cerrarCarta = async () => {
  if (quieto) return cielo(0);
  chispas = []; subidas = []; const c = ciclo; await pausaDe(3350);      // cuando cae el sello
  if (c !== ciclo || actual !== 'adios') return;
  const r = $('sobFin').getBoundingClientRect(); destello(r.left + r.width / 2, r.top + r.height * .57, 34); lluvia(26);
  try { navigator.vibrate?.(25); } catch (_) {}
};

/* ---------- Regresar ---------- */
$('atras').onclick = () => { try { if (history.state && history.state.id === actual) return history.back(); } catch (_) {} regresar(); };
addEventListener('popstate', e => {
  const d = [...document.querySelectorAll('dialog[open]')].pop();
  if (d) d.close();                       // primero cierra lo que esté abierto encima
  if (d || actual === 'regalo') { if (actual !== 'regalo') try { history.pushState({ id: actual }, ''); } catch (_) {} return; }
  if (e.state && e.state.id === camino[camino.length - 2]) regresar();
});

/* ---------- Volver a abrirla ---------- */
$('otra').onclick = e => {
  e.stopPropagation();            // este toque no vuelve a encender la música: empieza al desatar el moño
  ciclo++; turno++; detenida = completa = dibujando = false; anterior = null; trazo = []; tocados.clear();
  pararMusica(); limpiarLienzo();
  document.body.classList.add('quieta');   // todo vuelve a su sitio sin animarse al revés
  letras.forEach(i => i.classList.remove('s')); guardarPluma(); $('pausa').textContent = 'Pausar';
  $('regalo').classList.remove('suelta'); $('sob').classList.remove('roto'); $('mitad').className = '';
  $('trazo').setAttribute('points', ''); $('pista').textContent = PISTA; corazon.setAttribute('aria-label', 'Un corazón a medio dibujar');
  $('pausa').hidden = $('toda').hidden = false; $('aFotos').hidden = true; papel.scrollTop = 0; avance(0); lectura++; camino.length = 0;
  for (const g of Object.values(galerias)) g.reiniciar();
  document.querySelectorAll('#libros button').forEach(b => b.classList.remove('sale', 'leido')); $('lee').textContent = LEE;
  void document.body.offsetWidth; document.body.classList.remove('quieta');
  conocidos.clear(); document.querySelectorAll('.pin').forEach(b => b.classList.remove('visto')); $('lugares').textContent = 'Toca cada foto para ver más';
  ir('regalo');
};

/* ---------- Medianoche ---------- */
const doce = $('doce'), nueva = Date.parse(ANIO_NUEVO), pruebaDoce = previa && location.search.includes('medianoche=1');
DESEOS.forEach(t => { const p = document.createElement('p'); p.textContent = t; $('deseos').append(p); });
$('aDeseos').onclick = () => lasDoce(false);
const lasDoce = (enPunto = true) => {
  if (doce.open) return;
  $('dHora').textContent = enPunto ? 'Son las doce' : 'De mí para ti'; $('seguir').textContent = enPunto ? 'Seguir donde iba' : 'Guardar la nota'; doce.scrollTop = 0;
  medianoche = true; const escribiendo = !detenida; detenida = true;          // la carta espera
  limpiarLienzo(); doce.prepend(lienzo); doce.showModal(); medir(); const t = performance.now(); inicioFin = t; proxChispa = t + 200; proxFugaz = t + 2500; if (quieto) cielo(0); else fugaz(true);
  doce.addEventListener('close', () => { medianoche = false; $('noche').after(lienzo); limpiarLienzo(); medir(); if (escribiendo) detenida = false; if (quieto && (actual === 'fin' || actual === 'motivo')) cielo(0); }, { once: true });
};
$('seguir').onclick = () => doce.close();
const abrio = Date.now();
if (pruebaDoce) setTimeout(() => lasDoce(), 8000);
else if (abrio < nueva) { const r = setInterval(() => { if (Date.now() >= nueva) { clearInterval(r); if (Date.now() - nueva < 36e5) lasDoce(); } }, 500); }

/* ---------- Carta programada ---------- */
const hora = Date.parse(APERTURA);
let cuenta;
const contar = () => {
  const s = Math.ceil((hora - Date.now()) / 1000);
  if (s <= 0) {
    /* Pudo dejar la página abierta desde temprano: a la hora trae la última versión. Sin internet, abre la que ya tiene */
    clearInterval(cuenta); const u = new URL(location.href); u.searchParams.set('a', Date.now());
    return fetch(u, { cache: 'no-store' }).then(r => { if (!r.ok) throw 0; location.replace(u); }).catch(() => ir('regalo'));
  }
  const dos = n => String(n).padStart(2, '0');
  $('cD').textContent = s / 86400 | 0; $('cH').textContent = dos((s / 3600 | 0) % 24); $('cM').textContent = dos((s / 60 | 0) % 60); $('cS').textContent = dos(s % 60);
};
if (previa || Date.now() >= hora) ir('regalo');
else { ir('espera'); contar(); cuenta = setInterval(contar, 1000); }
}
