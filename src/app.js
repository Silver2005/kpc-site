import * as THREE from 'three';

/* ═══════════════ Données ═══════════════ */
const PHONE_DISPLAY = '+226 76 32 19 92', WA = '22676321992', PHONE_TEL = '+22676321992';
const ADDRESS = '07 BP 5577 Ouagadougou 07 · Secteur 52, Parcelle 02, Lot 04 · Burkina Faso';

const SERVICES = [
  { id: 'achat-expedition', nav: 'Achat & expédition de marchandises', rail: 'Achat & expédition', photo: 'achat', color: 0x4cd417,
    lead: "Nous achetons auprès de fournisseurs du monde entier et organisons l'acheminement de vos marchandises jusqu'au Burkina Faso.",
    points: ['Recherche et sélection de fournisseurs', 'Achat pour votre compte', 'Transport maritime, aérien et routier', "Suivi jusqu'à la livraison"] },
  { id: 'vehicules-industrie', nav: 'Véhicules & équipements industriels', rail: 'Véhicules & industrie', photo: 'vehicules', color: 0x2f7bff,
    lead: "Vente de véhicules et d'équipements industriels, sourcés selon votre besoin et livrés à Ouagadougou.",
    points: ['Véhicules et engins', 'Équipements industriels', 'Sourcing auprès de fournisseurs internationaux', "Livraison jusqu'à votre site"] },
  { id: 'equipements-miniers', nav: 'Équipements miniers', rail: 'Équipements miniers', photo: 'mines', color: 0xf2b01e,
    lead: "Fourniture d'équipements pour le secteur minier, avec un approvisionnement fiable vers vos sites d'exploitation.",
    points: ["Matériel pour sites d'exploitation", 'Pièces et consommables', 'Approvisionnement régulier', 'Réponse à vos cahiers des charges'] },
  { id: 'accessoires-techniques', nav: 'Accessoires techniques', rail: 'Accessoires techniques', photo: 'accessoires', color: 0xff7a3d,
    lead: "Fourniture d'accessoires pour techniciens et professionnels : le bon matériel, au bon moment.",
    points: ['Accessoires et pièces techniques', 'Outillage et consommables', 'Approvisionnement sur demande'] },
  { id: 'informatique-electronique', nav: 'Informatique & électronique', rail: 'Informatique', photo: 'informatique', color: 0x6fb5ff,
    lead: "Fourniture d'équipements informatiques et électroniques pour les entreprises et les institutions.",
    points: ['Ordinateurs, serveurs et réseaux', 'Équipements électroniques', 'Pour entreprises et institutions'] },
  { id: 'conseil-strategie', nav: 'Conseil achats & stratégie commerciale', rail: 'Conseil & stratégie', photo: 'conseil', color: 0xb26bff,
    lead: 'Nous vous aidons à acheter mieux et à structurer votre développement commercial.',
    points: ['Identifier les bons fournisseurs', 'Sécuriser et négocier vos achats', 'Construire votre stratégie commerciale'] },
  { id: 'import-export', nav: 'Import-Export', rail: 'Import-Export', photo: 'import-export', color: 0x4cd417,
    lead: "Nous importons de partout dans le monde vers le Burkina Faso, et nous accompagnons aussi vos opérations d'export.",
    points: ['Importation depuis le monde entier', "Opérations d'exportation", 'Coordination logistique de bout en bout'] },
];


const CH = [
  { id: 'home', type: 'home', len: 1.7, nav: 'Accueil', rail: 'Accueil' },
  { id: 'monde', type: 'step', len: 1.5, rail: 'Le monde', kicker: 'Étape 1 · Le monde entier', title: 'On achète partout où se trouve le bon produit.',
    lead: "Asie, Moyen-Orient, Europe, Amériques : KPC trouve les fournisseurs, négocie et achète pour vous." },
  { id: 'mer', type: 'step', len: 2, photo: 'mer', journey: true, life: { tint: '255,214,150', sun: [0.82, 0.47, 0.34, '255,190,110'], water: [0, 0.56, 1, 1, 'warm'] }, rail: 'En mer', kicker: 'Étape 2 · En mer', title: 'Chaque conteneur a sa route.',
    lead: "Le navire quitte son port d'origine et fait cap vers l'Afrique de l'Ouest, avec vos marchandises à bord." },
  { id: 'port', type: 'step', len: 2, photo: 'port', journey: true, life: { tint: '255,222,170', sun: [0.94, 0.77, 0.3, '255,180,90'], water: [0.8, 0.76, 1, 1, 'warm'] }, rail: 'Au port', kicker: 'Étape 3 · Au port', title: 'Direction les ports de la côte.',
    lead: "Les marchandises arrivent au port, sont déchargées puis repartent vers l'intérieur des terres." },
  { id: 'chargement', type: 'step', len: 2, photo: 'chargement', journey: true, life: { tint: '255,222,170' }, rail: 'Chargement', kicker: 'Étape 4 · Chargement', title: 'Du quai au camion.',
    lead: "Les conteneurs sont déchargés du navire, puis chargés sur les camions qui prennent la route." },
  { id: 'route', type: 'step', len: 2, photo: 'route', journey: true, life: { tint: '255,245,220', dust: 1 }, rail: 'Sur la route', kicker: 'Étape 5 · Sur la route', title: "Jusqu'au Burkina Faso.",
    lead: "Le dernier tronçon se fait par la route, jusqu'à Ouagadougou, puis jusqu'à votre site." },
  { id: 'a-propos', type: 'about', len: 1.8, photo: 'depot', life: { tint: '255,250,235' }, nav: 'À propos', rail: 'À propos' },
  ...SERVICES.map((s, i) => ({ ...s, type: 'service', len: 1.6, idx: i })),
  { id: 'contact', type: 'contact', len: 1.7, photo: 'contact', nav: 'Contact & devis', rail: 'Contact' },
];
const N = CH.length, GLOBE_END = 2;

/* ═══════════════ Utilitaires ═══════════════ */
const $ = (s, r = document) => r.querySelector(s);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const pad = n => String(n).padStart(2, '0');
const isMobile = () => innerWidth < 900;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/* ═══════════════ Globe 3D ═══════════════ */
const canvas = $('#scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile() ? 1.25 : 1.5)); renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 300);
const S = { globe: new THREE.Group() }; scene.add(S.globe);
scene.add(new THREE.AmbientLight(0x7da2d8, 0.35));
const sunL = new THREE.DirectionalLight(0xfff2e0, 2.6); sunL.position.set(-5.5, 3.2, 8); scene.add(sunL);
{
  const n = 1800, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set(new THREE.Vector3().randomDirection().multiplyScalar(30 + rnd() * 60).toArray(), i * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfdcff, size: 0.1, transparent: true, opacity: 0.8, sizeAttenuation: true })));
}
/* ═══════════════ 1 · GLOBE (espace) ═══════════════ */
const TEX = 'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/textures/planets/';
const SUN_GLOBE = V3(-0.55, 0.32, 0.8).normalize();
const loadMgr = new THREE.LoadingManager();
const texturesReady = new Promise(res => { loadMgr.onLoad = res; });
const texLoader = new THREE.TextureLoader(loadMgr); texLoader.setCrossOrigin('anonymous');
const ltex = (f, srgb = true) => { const t = texLoader.load(TEX + f); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

const world = new THREE.Group(); S.globe.add(world);
const earthMat = new THREE.ShaderMaterial({
  uniforms: { dayMap: { value: ltex('earth_atmos_2048.jpg') }, nightMap: { value: ltex('earth_lights_2048.png') }, specMap: { value: ltex('earth_specular_2048.jpg', false) }, sun: { value: SUN_GLOBE } },
  vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vP;
    void main(){ vUv = uv; vN = normalize(mat3(modelMatrix)*normal); vP = (modelMatrix*vec4(position,1.0)).xyz;
      gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D dayMap,nightMap,specMap; uniform vec3 sun; varying vec2 vUv; varying vec3 vN; varying vec3 vP;
    void main(){
      vec3 n = normalize(vN), V = normalize(cameraPosition - vP);
      float d = dot(n,sun), day = smoothstep(-0.12,0.28,d);
      vec3 dc = texture2D(dayMap,vUv).rgb, nc = texture2D(nightMap,vUv).rgb;
      float sea = texture2D(specMap,vUv).r;
      vec3 col = dc*(0.035+1.05*day);
      col += nc*pow(1.0-day,2.0)*vec3(1.0,0.72,0.38)*1.6;
      vec3 H = normalize(sun+V);
      col += vec3(1.0,0.95,0.85)*pow(max(dot(n,H),0.0),70.0)*sea*day*0.55;
      float rim = pow(1.0-max(dot(n,V),0.0),3.0);
      col += vec3(0.25,0.55,1.0)*rim*(0.25+0.75*day)*0.7;
      float tw = smoothstep(0.0,0.25,d)*(1.0-smoothstep(0.25,0.5,d));
      col += vec3(1.0,0.45,0.15)*tw*0.05;
      gl_FragColor = vec4(col,1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
world.add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 96), earthMat));
const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.012, 64, 64), new THREE.MeshLambertMaterial({ map: ltex('earth_clouds_1024.png'), transparent: true, opacity: 0.55, depthWrite: false }));
world.add(clouds);
S.globe.add(new THREE.Mesh(new THREE.SphereGeometry(1.1, 64, 64), new THREE.ShaderMaterial({
  transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
  vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: 'varying vec3 vN; void main(){ float i = pow(max(0.0, 0.62 - dot(vN, vec3(0.0,0.0,1.0))), 3.2); gl_FragColor = vec4(0.22,0.52,1.0,1.0) * i * 1.5; }' })));

const HUBS = {
  ouaga: { n: 'Ouagadougou', lat: 12.37, lng: -1.52, k: 'dest' }, abidjan: { n: 'Abidjan', lat: 5.30, lng: -4.02, k: 'port' },
  tema: { n: 'Tema', lat: 5.62, lng: 0.02, k: 'port' }, lome: { n: 'Lomé', lat: 6.13, lng: 1.22, k: 'port' },
  dubai: { n: 'Dubaï', lat: 25.20, lng: 55.27, k: 'src' }, istanbul: { n: 'Istanbul', lat: 41.01, lng: 28.98, k: 'src' },
  antwerp: { n: 'Anvers', lat: 51.22, lng: 4.40, k: 'src' }, shanghai: { n: 'Shanghai', lat: 31.23, lng: 121.47, k: 'src' },
  mumbai: { n: 'Mumbai', lat: 19.07, lng: 72.88, k: 'src' }, houston: { n: 'Houston', lat: 29.76, lng: -95.37, k: 'src' },
};
const ROUTES = [['dubai', 'ouaga', 'air'], ['istanbul', 'ouaga', 'air'], ['shanghai', 'tema', 'sea'], ['antwerp', 'abidjan', 'sea'], ['houston', 'lome', 'sea'], ['mumbai', 'lome', 'sea'],
  ['abidjan', 'ouaga', 'road'], ['tema', 'ouaga', 'road'], ['lome', 'ouaga', 'road']];
const ROUTE_COL = { air: 0x6fb5ff, sea: 0x2f7bff, road: 0x4cd417 };
function ll(lat, lng, r = 1) { const phi = (90 - lat) * Math.PI / 180, th = (lng + 180) * Math.PI / 180; return V3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th)); }

const labelsEl = $('#labels'), labels = [], hubMesh = {}, pulses = [];
for (const [key, h] of Object.entries(HUBS)) {
  const size = h.k === 'dest' ? 0.022 : h.k === 'port' ? 0.013 : 0.011;
  const m = new THREE.Mesh(new THREE.SphereGeometry(size, 16, 16), new THREE.MeshBasicMaterial({ color: h.k === 'src' ? 0xbfd8ff : 0x4cd417 }));
  m.position.copy(ll(h.lat, h.lng, 1.006)); world.add(m); hubMesh[key] = m;
  const el = document.createElement('div'); el.className = 'lbl ' + h.k; el.textContent = h.n; labelsEl.appendChild(el); labels.push({ el, obj: m });
  if (h.k === 'dest') for (let i = 0; i < 2; i++) {
    const r = new THREE.Mesh(new THREE.RingGeometry(0.026, 0.03, 48), new THREE.MeshBasicMaterial({ color: 0x4cd417, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    r.position.copy(m.position); r.quaternion.setFromUnitVectors(V3(0, 0, 1), m.position.clone().normalize()); world.add(r); pulses.push({ mesh: r, off: i * 0.5 });
  }
}
function arcPoints(a, b, h, seg = 90) {
  const va = a.clone().normalize(), vb = b.clone().normalize(), ang = va.angleTo(vb), s = Math.sin(ang), pts = [];
  for (let i = 0; i <= seg; i++) { const t = i / seg; pts.push(va.clone().multiplyScalar(Math.sin((1 - t) * ang) / s).add(vb.clone().multiplyScalar(Math.sin(t * ang) / s)).multiplyScalar(1.006 + h * Math.sin(Math.PI * t))); }
  return pts;
}
const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, '#fff'); gr.addColorStop(.35, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const routeObjs = [], movers = [];
for (const [from, to, mode] of ROUTES) {
  const a = hubMesh[from].position, b = hubMesh[to].position, probe = a.clone().normalize().angleTo(b.clone().normalize());
  const h = mode === 'air' ? 0.05 + probe * 0.16 : mode === 'sea' ? 0.012 + probe * 0.03 : 0.008 + probe * 0.05, pts = arcPoints(a, b, h);
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: ROUTE_COL[mode], transparent: true, opacity: mode === 'road' ? 0.85 : 0.55 }));
  world.add(line); routeObjs.push({ line, n: pts.length });
  const n = mode === 'road' ? 1 : 2;
  for (let i = 0; i < n; i++) { const d = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: ROUTE_COL[mode], transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); d.scale.setScalar(0.05); world.add(d); movers.push({ v: d, pts, t: i / n + rnd() * 0.1, speed: mode === 'air' ? 0.07 : mode === 'sea' ? 0.04 : 0.055 }); }
}
function placeMover(m) { const n = m.pts.length - 1, f = m.t * n, i = Math.min(n - 1, Math.floor(f)); m.v.position.copy(m.pts[i]).lerp(m.pts[i + 1], f - i); }
const qFocus = new THREE.Quaternion(), qDrag = new THREE.Quaternion(), qTarget = new THREE.Quaternion(), qId = new THREE.Quaternion(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
function focusQuat(lat, lng, out) {
  const v = ll(lat, lng), psi = Math.atan2(v.x, v.z);
  qa.setFromAxisAngle(V3(0, 1, 0), -psi); qb.setFromAxisAngle(V3(1, 0, 0), lat * Math.PI / 180); return out.copy(qb).multiply(qa);
}


function resize() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

/* ═══════════════ Interface ═══════════════ */
const track = $('#track'), stage = $('#stage'), photosEl = $('#photos'), rail = $('#rail'), fadeEl = $('#fade'), counter = $('#counter');
const href = c => (c.id === 'home' ? '#/' : '#/' + c.id);
rail.innerHTML = CH.map(c => `<a href="${href(c)}" data-id="${c.id}" aria-label="${c.rail}"><i></i><em>${c.rail}</em></a>`).join('');

function copyHTML(c) {
  if (c.type === 'home') return `<p class="kicker">Import · Export · Commerce général</p>
    <h1>Le monde entier, <em>livré au Burkina Faso.</em></h1>
    <p class="lead">KPC achète, expédie et fournit : véhicules, équipements miniers et industriels, informatique, accessoires techniques. Par mer, par air et par route, jusqu'à Ouagadougou.</p>
    <div class="cta"><a class="btn" href="#/mer">Suivre la marchandise</a><a class="btn ghost" href="contact.html">Demander un devis</a></div>
    <p class="hint scrollhint">↓ Faites défiler pour voyager</p>`;
  if (c.type === 'step') return `<p class="kicker">${c.kicker}</p><h2 class="big">${c.title}</h2><p class="lead">${c.lead}</p>`;
  if (c.type === 'about') return `<p class="kicker">Étape 6 · Arrivée</p><h2>Basés à Ouagadougou, ouverts sur le monde.</h2>
    <p class="lead">KPC Import-Export / Commerce Général intervient au Burkina Faso et à l'étranger, pour son compte ou celui de tiers, dans l'achat, l'expédition et la fourniture de marchandises et d'équipements.</p>
    <dl class="facts"><dt>Forme</dt><dd>Société à responsabilité limitée</dd><dt>Siège</dt><dd>Ouagadougou, Burkina Faso</dd><dt>IFU</dt><dd>00199355L</dd><dt>RCCM</dt><dd>BF-OUA-01-2023-B13-03821</dd><dt>Immatriculée</dt><dd>22 mars 2023</dd></dl>
    <div class="cta"><a class="btn" href="a-propos.html">En savoir plus</a><a class="btn ghost" href="services.html">Nos services</a></div>`;
  if (c.type === 'service') return `<p class="kicker">Volet ${pad(c.idx + 1)} / 07</p><h2>${c.nav}</h2><p class="lead">${c.lead}</p>
    <ul class="points">${c.points.map(x => `<li>${x}</li>`).join('')}</ul><div class="cta"><a class="btn" href="${c.id}.html">En savoir plus</a><a class="btn ghost" href="contact.html">Demander un devis</a></div>`;
  return `<p class="kicker">Contact</p><h2>Parlons de votre projet.</h2>
    <dl class="facts"><dt>Téléphone</dt><dd><a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a></dd><dt>WhatsApp</dt><dd><a href="https://wa.me/${WA}" target="_blank" rel="noopener">Écrire sur WhatsApp</a></dd><dt>Adresse</dt><dd>${ADDRESS}</dd></dl>
    <form class="quote" id="quote"><input name="nom" placeholder="Votre nom" required autocomplete="name"><input name="societe" placeholder="Société (facultatif)" autocomplete="organization">
    <select name="volet">${['Autre / je ne sais pas encore', ...SERVICES.map(s => s.nav)].map(v => `<option>${v}</option>`).join('')}</select>
    <textarea name="message" placeholder="Que souhaitez-vous acheter ou expédier ?" required></textarea><button class="btn" type="submit">Envoyer via WhatsApp</button></form>`;
}
stage.innerHTML = CH.map((c, i) => `<article class="copy ${c.type}"><div class="in">${copyHTML(c)}</div></article>`).join('');
track.innerHTML = CH.map(c => `<section class="spacer" style="height:${c.len * 100}vh"></section>`).join('');
photosEl.innerHTML = CH.map(c => c.photo ? `<div class="photo"><div class="ph"><b>Photo à ajouter</b><code>media/${c.photo}.jpg</code></div><img src="media/${c.photo}.jpg" alt="" decoding="async" onerror="this.remove()"><video src="media/${c.photo}.mp4" muted loop playsinline preload="auto" onerror="this.remove()"></video></div>` : '<div class="photo none"></div>').join('');
const copies = [...stage.children], spacers = [...track.children], photos = [...photosEl.children];
photos.forEach(el => { const v = el.querySelector('video'); if (v) { const ok = () => { el._dur = v.duration; v.pause(); }; v.addEventListener('loadedmetadata', ok); if (v.readyState >= 1) ok(); } });
const voyage = $('#voyage'); let voyDur = 0, voyT = null;
if (voyage) { const ok = () => { voyDur = voyage.duration; voyage.pause(); }; voyage.addEventListener('loadedmetadata', ok); if (voyage.readyState >= 1) ok(); }
const VOY_A = 1.9, VOY_B = 6.0;   // la vidéo couvre : en mer → port → chargement → route → arrivée
const lifeOf = c => c.life || (c.id === 'equipements-miniers' ? { tint: '236,200,150', dust: 1 } : c.id === 'informatique-electronique' ? { tint: '140,190,255' } : { tint: '255,255,255' });
const units = copies.map(el => {
  const inner = el.firstElementChild, hs = inner.querySelector('h1,h2'), u = []; if (!hs) return { u, rest: [...inner.children] };
  [...hs.childNodes].forEach(n => {
    if (n.nodeType === 3) { const frag = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(t => { if (!t.trim()) { frag.appendChild(document.createTextNode(t)); return; } const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = t; frag.appendChild(sp); u.push(sp); }); n.replaceWith(frag); }
    else if (n.nodeType === 1) { n.classList.add('w'); u.push(n); }
  });
  return { u, rest: [...inner.children].filter(k => k !== hs) };
});
let tops = [], maxScroll = 1;
const measure = () => { tops = spacers.map(s => s.offsetTop); maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight); };

let pendingVolet = '';
function scrollToId(id, instant) { const i = CH.findIndex(c => c.id === id); if (i < 0) return; scrollTo({ top: i === 0 ? 0 : tops[i] + 2, behavior: instant || reduced ? 'instant' : 'smooth' }); }
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#/"]'); if (!a) return;
  e.preventDefault();
  const v = e.target.closest('[data-volet]'); if (v) pendingVolet = v.dataset.volet;
  scrollToId(a.getAttribute('href').replace('#/', '') || 'home');
});
stage.addEventListener('submit', e => {
  e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`Bonjour KPC, je suis ${d.nom}${d.societe ? ' (' + d.societe + ')' : ''}.\nVolet : ${d.volet}\n${d.message}`)}`, '_blank', 'noopener');
});
addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  const i = Math.min(N - 1, Math.round(state.c));
  if ((e.key === 'ArrowRight' || e.key === 'PageDown') && CH[i + 1]) { e.preventDefault(); scrollToId(CH[i + 1].id); }
  if ((e.key === 'ArrowLeft' || e.key === 'PageUp') && CH[i - 1]) { e.preventDefault(); scrollToId(CH[i - 1].id); }
});
addEventListener('hashchange', () => scrollToId(location.hash.replace(/^#\/?/, '') || 'home'));

const state = { c: 0, cT: 0, drift: 0, dragging: false, sx: 0.3, sy: 0 };
let lastX = 0, lastY = 0;
canvas.addEventListener('pointerdown', e => { state.dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { if (!state.dragging) return; const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY; qDrag.premultiply(qa.setFromEuler(new THREE.Euler(dy * 0.005, dx * 0.005, 0))); });
const endDrag = () => { state.dragging = false; };
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
function readScroll() {
  const y = scrollY; let i = 0; while (i < N - 1 && y >= tops[i + 1] - 1) i++;
  const end = i < N - 1 ? tops[i + 1] : maxScroll + 1; state.cT = i + clamp((y - tops[i]) / Math.max(1, end - tops[i]));
}
addEventListener('scroll', readScroll, { passive: true });
addEventListener('resize', () => { measure(); readScroll(); });

const GLOBE_KEYS = [[0, 14, 18, 3.7], [.42, 15, 24, 3.5], [.7, 26, 58, 2.5], [1, 3.5, 2.5, 1.34]];
let T = 0, last = performance.now(), activeIdx = -1;
const tmp = V3(), tmp2 = V3(), centre = V3();
function updateGlobe(c, dt, vis) {
  const u = clamp(c / GLOBE_END);
  let a = GLOBE_KEYS[0], b = GLOBE_KEYS[1]; for (let i = 0; i < GLOBE_KEYS.length - 1; i++) if (u >= GLOBE_KEYS[i][0]) { a = GLOBE_KEYS[i]; b = GLOBE_KEYS[i + 1]; }
  const t = ease(clamp((u - a[0]) / (b[0] - a[0]))), lat = lerp(a[1], b[1], t), lng = lerp(a[2], b[2], t), d = lerp(a[3], b[3], t);
  const w = 1 - smooth(0.3, 0.5, u); if (w > 0 && !reduced && !state.dragging) state.drift += dt * 2.2;
  focusQuat(lat, lng + state.drift * w, qFocus); if (!state.dragging) qDrag.slerp(qId, 1 - Math.exp(-dt * 0.7)); qTarget.copy(qDrag).multiply(qFocus);
  world.quaternion.slerp(qTarget, 1 - Math.exp(-dt * 7)); clouds.rotation.y += dt * 0.004;
  const prog = smooth(0.36, 0.8, u);
  routeObjs.forEach(r => r.line.geometry.setDrawRange(0, Math.max(0, Math.floor(r.n * prog))));
  movers.forEach(m => { m.v.visible = prog > 0.98; if (m.v.visible) { m.t = (m.t + dt * m.speed) % 1; placeMover(m); } });
  pulses.forEach(p => { const k = (T * 0.6 + p.off) % 1; p.mesh.scale.setScalar(1 + k * 4); p.mesh.material.opacity = (1 - k) * 0.8; });
  camera.position.set(0, 0, d); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
  state.sx += ((isMobile() ? 0 : 0.3) - state.sx) * 0.08; state.sy += ((isMobile() ? 0.34 : 0) - state.sy) * 0.08;
  camera.projectionMatrix.elements[8] = -state.sx; camera.projectionMatrix.elements[9] = -state.sy; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  S.globe.getWorldPosition(centre);
  for (const L of labels) {
    L.obj.getWorldPosition(tmp); tmp2.copy(camera.position).sub(tmp); const facing = tmp.clone().sub(centre).dot(tmp2) > 0.1; tmp.project(camera);
    L.el.style.transform = `translate(${(tmp.x * 0.5 + 0.5) * innerWidth}px,${(-tmp.y * 0.5 + 0.5) * innerHeight}px) translate(-50%,-135%)`;
    L.el.style.opacity = facing && u < 0.88 ? vis : 0;
  }
}

/* ═══════════════ Vie : lumière, poussières, scintillements ═══════════════ */
const lifeCv = $('#life'), lx = lifeCv.getContext('2d'); let LW = 0, LH = 0, lastScroll = 0;
const sizeLife = () => { const dpr = Math.min(devicePixelRatio, 1); LW = innerWidth; LH = innerHeight; lifeCv.width = LW * dpr; lifeCv.height = LH * dpr; lx.setTransform(dpr, 0, 0, dpr, 0, 0); };
sizeLife(); addEventListener('resize', sizeLife);
const PN = isMobile() ? 45 : 90, parts = Array.from({ length: PN }, () => ({ x: rnd(), y: rnd(), z: 0.25 + rnd() * 0.75, ph: rnd() * 6.28, sp: 0.6 + rnd() }));
const glints = [];
function drawLife(c, dt) {
  lx.clearRect(0, 0, LW, LH);
  const sy = scrollY, dsy = sy - lastScroll; lastScroll = sy;
  lx.globalCompositeOperation = 'lighter';
  CH.forEach((ch, i) => {
    const el = photos[i]; if (!el || el.classList.contains('none') || !(el._r > 0.01)) return;
    const nxt = photos[i + 1], w = el._r * (1 - (nxt && nxt._r ? nxt._r : 0)); if (w < 0.01) return;
    const L = lifeOf(ch), z = el._z || 1, cx = LW / 2, cy = LH * 0.55;
    const X = f => cx + (f * LW - cx) * z + (el._px || 0), Y = f => cy + (f * LH - cy) * z + (el._py || 0);
    if (L.sun) { const [fx, fy, rad, col] = L.sun, pulse = 0.85 + 0.15 * Math.sin(T * 1.3 + i), R = rad * LW * z * pulse, g = lx.createRadialGradient(X(fx), Y(fy), 0, X(fx), Y(fy), R);
      g.addColorStop(0, `rgba(${col},${0.55 * w})`); g.addColorStop(0.25, `rgba(${col},${0.22 * w})`); g.addColorStop(1, `rgba(${col},0)`); lx.fillStyle = g; lx.fillRect(0, 0, LW, LH); }
    if (L.water) { const [x0, y0, x1, y1] = L.water; if (rnd() < dt * 38) glints.push({ x: lerp(x0, x1, rnd()), y: lerp(y0, y1, Math.pow(rnd(), 0.7)), t: 0, life: 0.7 + rnd() * 1.1, w: 6 + rnd() * 22, own: i }); }
    // poussières / particules portées par la lumière du lieu
    lx.fillStyle = `rgba(${L.tint},1)`;
    for (const q of parts) {
      q.x += (0.004 + 0.01 * q.z) * dt * q.sp * (L.dust ? 3 : 1); q.y -= (0.006 * q.z) * dt * q.sp + dsy * 0.00008 * q.z; if (q.x > 1.05) q.x = -0.05; if (q.y < -0.05) q.y = 1.05; if (q.y > 1.05) q.y = -0.05;
      const tw = 0.5 + 0.5 * Math.sin(T * q.sp * 1.4 + q.ph), a = (L.dust ? 0.4 : 0.28) * q.z * tw * w;
      lx.globalAlpha = a; lx.beginPath(); lx.arc(q.x * LW, q.y * LH, (0.8 + q.z * 2.4) * (L.dust ? 1.3 : 1), 0, 6.283); lx.fill();
    }
    lx.globalAlpha = 1;
  });
  // scintillements sur l'eau (suivent la photo)
  for (let k = glints.length - 1; k >= 0; k--) {
    const g = glints[k]; g.t += dt; if (g.t > g.life) { glints.splice(k, 1); continue; }
    const el = photos[g.own]; if (!el || !(el._r > 0.01)) continue;
    const nxt = photos[g.own + 1], w = el._r * (1 - (nxt && nxt._r ? nxt._r : 0)), z = el._z || 1, cx = LW / 2, cy = LH * 0.55;
    const x = cx + (g.x * LW - cx) * z + el._px, y = cy + (g.y * LH - cy) * z + el._py, e = Math.sin(Math.PI * g.t / g.life);
    lx.fillStyle = `rgba(255,236,200,${0.85 * e * w})`; lx.fillRect(x - g.w * z / 2, y, g.w * z, 1.6);
  }
  lx.globalCompositeOperation = 'source-over';
}

/* ═══════════════ Fil conducteur : le parcours de la marchandise ═══════════════ */
const JSTOPS = [{ c: 0, n: 'Le monde' }, { c: 2, n: 'En mer' }, { c: 3, n: 'Au port' }, { c: 4, n: 'Chargement' }, { c: 5, n: 'Sur la route' }, { c: 6, n: 'Ouagadougou' }];
const jn = $('#journey');
const ICON = { plane: '<path d="M2 14l8-2 5-9 2 .6-2.4 8.6 6.4-1.6 1.4-3 1.8.4-.9 4.1.9 4.1-1.8.4-1.4-3-6.4-1.6 2.4 8.6-2 .6-5-9-8-2z"/>', ship: '<path d="M2 16l2.2 4h15.6L22 16zM6 15V9h5V6h3v3h4v6z"/>', truck: '<path d="M1 6h12v9H1zM13 9h5l3 3v3h-8zM6 18a2 2 0 100 .01M17 18a2 2 0 100 .01"/>', box: '<path d="M12 2l9 4.5v11L12 22l-9-4.5v-11zM12 4.3L6 7.3l6 3 6-3zM5 8.9v7.4l6 3v-7.4zM13 11.9v7.4l6-3V8.9z"/>', pin: '<path d="M12 2a6.5 6.5 0 016.5 6.5C18.5 14 12 22 12 22S5.5 14 5.5 8.5A6.5 6.5 0 0112 2zm0 4a2.5 2.5 0 100 5 2.5 2.5 0 000-5z"/>' };
jn.innerHTML = `<div class="jline"><i class="jfill"></i></div>` + JSTOPS.map((s, i) => `<a class="jstop" href="${i === 0 ? '#/' : '#/' + CH[s.c].id}" style="left:${i / (JSTOPS.length - 1) * 100}%"><b></b><span>${s.n}</span></a>`).join('') + `<div class="jmark"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">${ICON.plane}</svg></div>`;
const jfill = $('.jfill', jn), jmark = $('.jmark', jn), jsvg = $('svg', jmark), jstops = [...jn.querySelectorAll('.jstop')]; let jicon = 'plane';
function updateJourney(c) {
  let seg = 0; while (seg < JSTOPS.length - 2 && c >= JSTOPS[seg + 1].c) seg++;
  const a = JSTOPS[seg], b = JSTOPS[seg + 1], t = clamp((c - a.c) / (b.c - a.c)), x = clamp((seg + t) / (JSTOPS.length - 1));
  jfill.style.width = (x * 100).toFixed(2) + '%'; jmark.style.left = (x * 100).toFixed(2) + '%';
  const ic = c < 2 ? 'plane' : c < 3.5 ? 'ship' : c < 4.5 ? 'box' : c < 5.95 ? 'truck' : 'pin';
  if (ic !== jicon) { jicon = ic; jsvg.innerHTML = ICON[ic]; }
  jstops.forEach((el, i) => el.classList.toggle('on', c >= JSTOPS[i].c - 0.05));
  jn.style.opacity = (smooth(0.35, 0.8, c) * (1 - smooth(6.5, 7.1, c))).toFixed(3); jn.style.pointerEvents = jn.style.opacity > 0.5 ? 'auto' : 'none';
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
  state.c += (state.cT - state.c) * (1 - Math.exp(-dt * (reduced ? 20 : 5.5))); const c = state.c;

  const gv = 1 - smooth(GLOBE_END - 0.28, GLOBE_END + 0.05, c);
  canvas.style.opacity = gv.toFixed(3); labelsEl.style.opacity = gv.toFixed(3);
  if (gv > 0.002) { updateGlobe(c, dt, 1); renderer.render(scene, camera); }
  const flash = clamp(1 - Math.abs(c - GLOBE_END) / 0.22); fadeEl.style.opacity = (flash * flash * 0.9).toFixed(3);

  photos.forEach((el, i) => {
    if (el.classList.contains('none')) return;
    if (CH[i].journey && voyDur) { el.style.visibility = 'hidden'; el._r = 0; return; }
    const d = c - i, r = smooth(-0.36, 0.16, d), gone = i < N - 1 && d > 1.25, hasVid = !!el._dur;
    el._r = gone ? 0 : r;
    el.style.visibility = r < 0.004 || gone ? 'hidden' : 'visible'; el.style.opacity = r.toFixed(3);
    // on traverse l'image : elle arrive de loin (0.9), puis la caméra avance dedans
    const mv = hasVid ? 0.14 : 0.42, z = (0.9 + 0.1 * r) * (1 + mv * clamp((d + 0.1) / 1.4));
    const px = (i % 2 ? 1 : -1) * (d - 0.4) * 28 + Math.sin(T * 0.35 + i) * 5, py = -d * 52 + Math.cos(T * 0.3 + i) * 4;   // respiration + glisse
    el._z = z; el._px = px; el._py = py;
    el.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) scale(${z.toFixed(4)})`;
    const v = el.querySelector('video');
    if (v && hasVid) {
      const tgt = clamp((d + 0.15) / 1.35); el._vt = (el._vt ?? tgt) + (tgt - (el._vt ?? tgt)) * 0.3;
      const t = el._vt * Math.max(0, el._dur - 0.05); if (r > 0.01 && !gone && Math.abs(v.currentTime - t) > 0.03) v.currentTime = t;
    }
  });
  if (voyage && voyDur) {
    const vis = smooth(1.7, 2.1, c) * (1 - smooth(VOY_B, VOY_B + 0.4, c)), tg = clamp((c - VOY_A) / (VOY_B - VOY_A));
    voyT = voyT === null ? tg : voyT + (tg - voyT) * 0.28;
    voyage.style.opacity = vis.toFixed(3); voyage.style.visibility = vis < 0.005 ? 'hidden' : 'visible';
    const t = voyT * Math.max(0, voyDur - 0.05); if (vis > 0.01 && Math.abs(voyage.currentTime - t) > 0.025) voyage.currentTime = t;
  }
  drawLife(c, dt);
  updateJourney(c);
  // titres construits mot par mot, éléments qui arrivent en cascade
  units.forEach(({ u, rest }, i) => {
    const d = c - i; if (d < -0.6 || d > 1.2) return; const pp = (d + 0.12) * 1.7, base = 0.04 * u.length + 0.12;
    u.forEach((w, k) => { const o = smooth(0.05 + 0.045 * k, 0.35 + 0.045 * k, pp); w.style.opacity = o.toFixed(3); w.style.transform = `translateY(${((1 - o) * 42).toFixed(1)}px)`; });
    rest.forEach((r, j) => { const st = j === 0 ? 0 : base + 0.09 * (j - 1), o = smooth(st, st + 0.3, pp); r.style.opacity = o.toFixed(3); r.style.transform = `translateY(${((1 - o) * 26).toFixed(1)}px)`; });
  });
  copies.forEach((el, i) => {
    const d = c - i, o = smooth(-0.25, -0.05, d) * (i < N - 1 ? 1 - smooth(0.84, 1.02, d) : 1);
    el.style.opacity = o.toFixed(3); el.style.transform = `translateY(${(clamp(d - 0.2, -1, 1.2) * -34).toFixed(1)}px)`;
    el.style.visibility = o < 0.01 ? 'hidden' : 'visible'; el.style.pointerEvents = o > 0.6 ? 'auto' : 'none';
  });
  const idx = Math.min(N - 1, Math.floor(c + 0.35));
  if (idx !== activeIdx) {
    activeIdx = idx; const ch = CH[idx];
    document.querySelectorAll('#rail a').forEach(a => a.classList.toggle('active', a.dataset.id === ch.id));
    counter.innerHTML = `<b>${pad(idx + 1)}</b> / ${pad(N)} · ${ch.rail}`; history.replaceState(null, '', href(ch));
    document.title = (ch.id === 'home' ? '' : ch.rail + ' · ') + 'KPC Import-Export · Commerce Général';
    if (pendingVolet && ch.id === 'contact') { const sel = $('select[name=volet]'); if (sel) sel.value = pendingVolet; pendingVolet = ''; }
  }
  rail.style.setProperty('--p', (c / (N - 1)).toFixed(4)); document.body.classList.toggle('scrolled', c > 0.2);
}
measure();
const startId = location.hash.replace(/^#\/?/, '') || 'home';
if (startId !== 'home') scrollToId(startId, true);
readScroll(); state.c = state.cT;
requestAnimationFrame(t => { last = t; frame(t); });
Promise.race([texturesReady, new Promise(r => setTimeout(r, 4500))]).then(() => setTimeout(() => $('#loader').classList.add('done'), 500));
