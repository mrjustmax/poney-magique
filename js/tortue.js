// L'espèce « tortue » : une petite tortue dont la carapace devient dorée, puis qui gagne une fusée de course
// (clin d'œil à la course de la tortue et du lièvre). Elle vit au bord d'une mare.
// Vue de profil, tournée vers la droite (même repère que le poney).
import { accessoireSVG, etoile } from './accessoires.js';
import { ARC, degradeArc, oeilSVG, REF, ancre } from './commun.js';

let uid = 0;

const PEAUX = {
  vert:      { nom: 'Vert',       c: '#8ACB6E', ombre: '#6AAE50' },
  olive:     { nom: 'Olive',      c: '#B5BD6A', ombre: '#949C4C' },
  turquoise: { nom: 'Turquoise',  c: '#7FCFCB', ombre: '#5CB0AC' },
  jaune:     { nom: 'Jaune',      c: '#EBD77A', ombre: '#CDB958' },
  rose:      { nom: 'Rose',       c: '#F4A7C3', ombre: '#DA85A6' },
  violet:    { nom: 'Violet',     c: '#BFA3EC', ombre: '#9F84D2' },
  bleu:      { nom: 'Bleu',       c: '#8DBDEB', ombre: '#6C9ED0' },
  gris:      { nom: 'Gris',       c: '#B9BEC8', ombre: '#9399A5' },
};

const CARAPACES = {
  brune:     { nom: 'Brune',       c: '#A0673A', bord: '#7E4E2A', motif: '#C48A55' },
  verte:     { nom: 'Verte',       c: '#5E9A4A', bord: '#467A36', motif: '#7DB864' },
  orange:    { nom: 'Orange',      c: '#E0913E', bord: '#B9722A', motif: '#F2B068' },
  bleue:     { nom: 'Bleue',       c: '#4A86C0', bord: '#36689A', motif: '#74A8DA' },
  rose:      { nom: 'Rose',        c: '#E57FA8', bord: '#C05E86', motif: '#F4A7C3' },
  violette:  { nom: 'Violette',    c: '#8A64C8', bord: '#6A48A6', motif: '#AE8BE6' },
  nuit:      { nom: 'Étoilée',     c: '#2E3570', bord: '#1E2452', motif: '#4A54A0', etoiles: true },
  arcenciel: { nom: 'Arc-en-ciel', c: '#7BD389', bord: '#4F9A5C', motif: '#FFFFFF', arc: true },
};
const OR = { c: '#F4C430', bord: '#C99A00', motif: '#FFE48A' };

/** Les écailles de la carapace : un hexagone central et des demi-hexagones autour. */
const hexagone = (x, y, r) => Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i;
  return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');

const ANCRES = { tete: ancre(207, 107, 0.72, 0, REF.tete), cou: ancre(192, 144, 0.6, 0, REF.cou) };

/**
 * Dessine la tortue.
 * peau, carapace : ids ; evolution : { doree, fusee } ; tete, cou : ids d'accessoires ou null.
 */
export function tortueSVG({ peau = 'vert', carapace = 'brune', evolution = {}, tete = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  const id = ++uid;
  const p = PEAUX[peau] || PEAUX.vert;
  const { doree = false, fusee = false } = evolution;
  const ca = doree ? OR : (CARAPACES[carapace] || CARAPACES.brune);
  const fill = !doree && ca.arc ? `url(#cara${id})` : ca.c;
  const jambe = (x, fillJ) => `<rect x="${x}" y="164" width="24" height="42" rx="11" fill="${fillJ}"/>
    ${[6, 12, 18].map((d) => `<circle cx="${x + d}" cy="203" r="2.6" fill="#FFFFFFAA"/>`).join('')}`;

  return `<svg class="poney espece-tortue ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Tortue">
    <defs>${!doree && ca.arc ? degradeArc(`cara${id}`, 40, 184) : ''}<clipPath id="dome${id}"><path d="M40 170 C 40 96 180 92 184 170 Z"/></clipPath></defs>
    <ellipse cx="114" cy="214" rx="86" ry="7" fill="#00000022"/>
    <path d="M42 172 L18 184 L42 186 Z" fill="${p.c}"/>
    ${jambe(64, p.ombre)}${jambe(140, p.ombre)}
    <path d="M172 162 C 180 140 188 128 196 120 L216 132 C 206 142 198 154 192 172 Z" fill="${p.c}"/>
    <path d="M40 170 C 40 96 180 92 184 170 Z" fill="${fill}"/>
    <g clip-path="url(#dome${id})"><polygon points="${hexagone(112, 132, 22)}" fill="${ca.motif}" opacity=".55" stroke="#FFFFFF55" stroke-width="3"/>
    ${[[72, 150, 16], [152, 150, 16], [86, 116, 15], [138, 116, 15], [112, 100, 12], [50, 168, 12], [174, 168, 12]].map(([x, y, r]) => `<polygon points="${hexagone(x, y, r)}" fill="${ca.motif}" opacity=".45" stroke="#FFFFFF44" stroke-width="2.5"/>`).join('')}</g>
    ${!doree && ca.etoiles ? [[78, 132], [112, 116], [146, 134], [100, 152], [128, 150]].map(([x, y]) => etoile(x, y, 5, '#FFE066')).join('') : ''}
    ${doree ? `<path d="M64 128 C 74 108 94 98 112 96" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
      <g class="etincelles">${etoile(60, 104, 7, '#FFFFFF')}${etoile(170, 108, 6, '#FFE066')}${etoile(124, 90, 5, '#FFFFFF')}</g>` : ''}
    <path d="M36 166 C 70 180 150 180 188 166 L188 176 C 150 190 70 190 36 176 Z" fill="${ca.bord}"/>
    ${jambe(48, p.c)}${jambe(154, p.c)}
    ${fusee ? `<g>
      <path d="M66 92 C 56 84 44 86 34 92 C 44 98 56 100 66 92 Z" fill="#FF9F43"/><path d="M64 92 C 58 88 50 89 44 92 C 50 95 58 96 64 92 Z" fill="#FFE066"/>
      <rect x="64" y="80" width="78" height="24" rx="12" fill="#F8F5FB" stroke="#C9C3D6" stroke-width="2"/>
      <path d="M140 80 C 156 82 164 88 166 92 C 164 96 156 102 140 104 Z" fill="#E25B4F"/>
      <path d="M72 80 L62 68 L86 80 Z M72 104 L62 116 L86 104 Z" fill="#E25B4F"/>
      <circle cx="116" cy="92" r="7" fill="#7FD1E0" stroke="#FFFFFF" stroke-width="2.5"/>
      <path d="M92 104 L92 112 M126 104 L126 110" stroke="#8B8B96" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 120 q-10 2 -20 -2 M28 140 q-12 2 -22 -2" stroke="#8FC3EE" stroke-width="4" fill="none" stroke-linecap="round"/></g>` : ''}
    <ellipse cx="206" cy="112" rx="26" ry="22" fill="${p.c}"/>
    <ellipse cx="219" cy="106" rx="2.2" ry="1.6" fill="${p.ombre}"/>
    <path d="M206 124 q10 6 20 -2" stroke="${p.ombre}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="200" cy="120" rx="6" ry="3.5" fill="#FF8FB1" opacity=".5"/>
    ${oeilSVG(208, 104, 0.85, humeur)}
    ${accessoireSVG('cou', cou, ANCRES.cou)}
    ${accessoireSVG('tete', tete, ANCRES.tete)}
  </svg>`;
}

// ---------- La mare ----------

const FONDS = {
  jour:    { nom: 'Grand soleil',      ciel: ['#9ED8FF', '#EAF7FF'], colline: '#A8D990', sol: '#8CC77A', eau: '#6EC3E8', eauBord: '#4FA8D2' },
  coucher: { nom: 'Coucher de soleil', ciel: ['#FF9E7A', '#FFE3B8'], colline: '#B5C97E', sol: '#9DBB6C', eau: '#E8A08A', eauBord: '#C97F6E' },
  nuit:    { nom: 'Nuit étoilée',      ciel: ['#22285E', '#4E56A6'], colline: '#3E6B5A', sol: '#2F5446', eau: '#34478C', eauBord: '#253670' },
};

const nuage = (x, y, s, fill) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><circle cx="0" cy="0" r="26"/><circle cx="30" cy="-12" r="32"/><circle cx="62" cy="0" r="24"/><rect x="0" y="0" width="62" height="24"/></g>`;
const nenuphar = (x, y, r) => `<path d="M${x} ${y} L${x + r} ${y - r * 0.12} A ${r} ${r * 0.45} 0 1 1 ${x + r * 0.9} ${y + r * 0.2} Z" fill="#5FB05A"/>`;
const fleurEau = (x, y) => `${[-30, 0, 30].map((a) => `<ellipse cx="${x}" cy="${y - 7}" rx="4" ry="9" fill="#FFB3D1" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y - 2}" r="3" fill="#FFD54A"/>`;
const roseau = (x, y, h) => `<path d="M${x} ${y} L${x} ${y - h}" stroke="#4E8F41" stroke-width="4"/><rect x="${x - 4}" y="${y - h - 4}" width="8" height="22" rx="4" fill="#8B5E3C"/>
  <path d="M${x} ${y} C ${x - 10} ${y - h * 0.4} ${x - 16} ${y - h * 0.6} ${x - 22} ${y - h * 0.7}" stroke="#5FA052" stroke-width="3" fill="none"/>`;
const canard = (x, y, d, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="papillon" style="animation-delay:${d}s">
  <ellipse cx="0" cy="0" rx="18" ry="11" fill="#FFE066"/><circle cx="14" cy="-12" r="9" fill="#FFE066"/>
  <path d="M22 -12 L30 -10 L22 -8 Z" fill="#FF9F43"/><circle cx="16" cy="-14" r="1.8" fill="#2B1D14"/></g></g>`;
const fraise = (x, y) => `<path d="M${x - 7} ${y - 5} C ${x - 7} ${y + 8} ${x} ${y + 12} ${x} ${y + 12} C ${x} ${y + 12} ${x + 7} ${y + 8} ${x + 7} ${y - 5} Z" fill="#E25B4F"/>
  <path d="M${x - 6} ${y - 6} L${x} ${y - 2} L${x + 6} ${y - 6} L${x} ${y - 9} Z" fill="#5FA052"/>
  ${[[-3, 0], [3, 1], [0, 5]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="0.9" fill="#FFE066"/>`).join('')}`;

const DESSINS = {
  'tortue-arrivee': () => `<rect x="300" y="214" width="8" height="120" fill="#FFFFFF"/><rect x="492" y="214" width="8" height="120" fill="#FFFFFF"/>
    ${Array.from({ length: 24 }, (_, i) => `<rect x="${308 + (i % 12) * 15.3}" y="${214 + Math.floor(i / 12) * 14}" width="15.3" height="14" fill="${(i + Math.floor(i / 12)) % 2 ? '#2B2530' : '#FFFFFF'}"/>`).join('')}
    <text x="400" y="266" text-anchor="middle" font-size="22" font-weight="900" font-family="system-ui, sans-serif" fill="#E25B4F">ARRIVÉE</text>`,
  'tortue-saule': () => `<path d="M720 352 C 716 300 724 250 716 200" stroke="#8B5E3C" stroke-width="22" fill="none" stroke-linecap="round"/>
    <ellipse cx="716" cy="190" rx="80" ry="52" fill="#7FBF5A"/>
    ${[650, 670, 690, 710, 730, 750, 770, 790].map((x, i) => `<path d="M${x} ${196 + (i % 2) * 8} C ${x - 6} ${240} ${x + 4} ${280} ${x - 2} ${312 + (i % 3) * 10}" stroke="#6FAE4C" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}`,
  'tortue-ponton': () => `<path d="M640 372 L800 372 L800 384 L640 384 Z" fill="#B5824C"/>
    ${[648, 680, 712, 744, 776].map((x) => `<path d="M${x} 372 L${x} 384" stroke="#8B5E3C" stroke-width="2"/>`).join('')}
    <rect x="654" y="384" width="8" height="26" fill="#8B5E3C"/><rect x="760" y="384" width="8" height="22" fill="#8B5E3C"/>`,
  'tortue-roseaux': () => roseau(340, 400, 70) + roseau(356, 404, 56) + roseau(774, 398, 80) + roseau(790, 402, 60),
  'tortue-nenuphars': () => `${nenuphar(450, 392, 22)}${nenuphar(560, 410, 26)}${nenuphar(690, 396, 20)}${fleurEau(456, 388)}${fleurEau(694, 392)}`,
  'tortue-grenouille': () => `${nenuphar(612, 384, 28)}<g transform="translate(624 374)">
    <ellipse cx="0" cy="0" rx="16" ry="11" fill="#5FC26A"/><circle cx="-7" cy="-10" r="6" fill="#5FC26A"/><circle cx="7" cy="-10" r="6" fill="#5FC26A"/>
    <circle cx="-7" cy="-11" r="2.8" fill="#2B1D14"/><circle cx="7" cy="-11" r="2.8" fill="#2B1D14"/><path d="M-6 2 q6 5 12 0" stroke="#2E7A3A" stroke-width="2" fill="none"/></g>`,
  'tortue-canards': () => canard(500, 384, 0) + canard(530, 396, 0.7, 0.7) + canard(556, 390, 1.4, 0.65),
  'tortue-fraisiers': () => `${[250, 296, 342].map((x) => `<ellipse cx="${x}" cy="428" rx="22" ry="10" fill="#4E9A4A"/>`).join('')}
    ${[[244, 422], [262, 428], [292, 420], [306, 430], [338, 424], [352, 430]].map(([x, y]) => fraise(x, y)).join('')}`,
};

export function mareSVG(fond = 'jour', actifs = []) {
  const id = ++uid;
  const f = FONDS[fond] || FONDS.jour;
  const a = new Set(actifs);
  const dessin = (k) => (a.has(k) ? DESSINS[k]() : '');
  const astre = fond === 'nuit'
    ? `<circle cx="680" cy="80" r="38" fill="#FFF6C8"/><circle cx="696" cy="70" r="34" fill="${f.ciel[0]}"/>
       ${[[80, 60], [160, 120], [260, 50], [380, 90], [470, 40], [560, 120], [620, 30], [740, 150], [30, 150]].map(([x, y], i) => `<circle class="scintille" style="animation-delay:${i * 0.3}s" cx="${x}" cy="${y}" r="${i % 3 ? 2.5 : 3.5}" fill="#FFF"/>`).join('')}`
    : fond === 'coucher'
      ? `<circle cx="600" cy="260" r="80" fill="#FF7A4A" opacity=".9"/>`
      : `<circle cx="690" cy="80" r="40" fill="#FFD54A"/><circle cx="690" cy="80" r="54" fill="#FFD54A" opacity=".25"/>`;
  const nuageCouleur = fond === 'nuit' ? '#3A4184' : '#FFFFFF';
  return `<svg class="ecurie mare" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Mare">
    <defs><linearGradient id="cielm${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.ciel[0]}"/><stop offset="1" stop-color="${f.ciel[1]}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#cielm${id})"/>
    ${astre}
    ${nuage(160, 90, 0.8, nuageCouleur)}${nuage(440, 60, 0.7, nuageCouleur)}
    <path d="M0 290 C 160 250 330 284 480 262 C 620 240 720 270 800 252 L800 450 L0 450 Z" fill="${f.colline}"/>
    ${dessin('tortue-arrivee')}${dessin('tortue-saule')}
    <path d="M0 340 C 200 322 500 346 800 326 L800 450 L0 450 Z" fill="${f.sol}"/>
    <ellipse cx="600" cy="396" rx="210" ry="40" fill="${f.eauBord}"/>
    <ellipse cx="600" cy="394" rx="198" ry="34" fill="${f.eau}"/>
    <path d="M460 390 q14 -6 28 0 M600 404 q14 -6 28 0 M700 386 q12 -5 24 0" stroke="#FFFFFF88" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${dessin('tortue-ponton')}
    <g>
      <ellipse cx="130" cy="352" rx="112" ry="22" fill="#00000018"/>
      <path d="M24 352 C 20 300 70 270 130 272 C 196 274 240 306 236 352 Z" fill="#9C9AA8"/>
      <path d="M44 300 C 70 282 120 278 160 284" stroke="#B9B7C4" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M40 300 C 60 286 90 280 120 280" stroke="#6FAE4C" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>
      <path d="M88 352 L88 324 C 88 304 172 304 172 324 L172 352 Z" fill="#5A5866"/>
    </g>
    ${dessin('tortue-roseaux')}${dessin('tortue-nenuphars')}${dessin('tortue-grenouille')}${dessin('tortue-canards')}${dessin('tortue-fraisiers')}
  </svg>`;
}

export default {
  id: 'tortue',
  nom: 'Tortue',
  ton: 'ta tortue',
  le: 'la tortue',
  il: 'elle',
  icone: '🐢',
  friandise: { une: 'fraise', des: 'fraises', icone: '🍓' },

  couleurs: [
    {
      id: 'carapace', nom: 'Carapace', icone: '🎨', titre: 'Couleur de la carapace', prefixe: 'tortue-carapace-',
      options: Object.fromEntries(Object.entries(CARAPACES).map(([k, v]) => [k, { nom: v.nom, c: v.arc ? ARC[0] : v.c }])),
      gratuites: ['brune', 'verte', 'orange', 'bleue'],
      prix: (k) => (k === 'arcenciel' ? 35 : k === 'nuit' ? 25 : 20),
    },
    {
      id: 'peau', nom: 'Peau', icone: '🖌️', titre: 'Couleur de la peau', prefixe: 'tortue-peau-',
      options: Object.fromEntries(Object.entries(PEAUX).map(([k, v]) => [k, { nom: v.nom, c: v.c }])),
      gratuites: ['vert', 'olive', 'turquoise', 'jaune'],
      prix: () => 15,
    },
  ],
  apparenceDefaut: { carapace: 'brune', peau: 'vert' },

  evolutions: [
    {
      id: 'doree', seuil: 5, nom: 'Carapace dorée',
      proposition: 'Tu veux que la carapace de ta tortue devienne <b>dorée</b> ?',
      resultat: 'Ta tortue a maintenant une carapace <b>dorée</b> !',
    },
    {
      id: 'fusee', seuil: 10, nom: 'Fusée de course',
      proposition: 'Tu veux offrir une <b>fusée de course</b> à ta tortue ?',
      resultat: 'Ta tortue a maintenant une <b>fusée de course</b> : plus personne ne la rattrape !',
    },
  ],
  titre: ({ doree, fusee } = {}) => (doree && fusee ? 'Tortue championne' : doree ? 'Tortue dorée' : fusee ? 'Tortue fusée' : 'Tortue'),
  projectile: ({ doree, fusee } = {}) => (fusee ? '🚀' : doree ? '✨' : '🍓'),

  emplacements: ['tete', 'cou'],
  dessiner: (o = {}) => tortueSVG(o),

  habitat: {
    nom: 'Mare',
    dans: 'au bord de sa mare',
    icone: '🐸',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'tortue-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      { id: 'tortue-fond-coucher', fond: 'coucher', nom: FONDS.coucher.nom, prix: 15 },
      { id: 'tortue-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 20 },
      { id: 'tortue-nenuphars', nom: 'Nénuphars', prix: 8 },
      { id: 'tortue-roseaux', nom: 'Roseaux', prix: 8 },
      { id: 'tortue-fraisiers', nom: 'Fraisiers', prix: 10 },
      { id: 'tortue-grenouille', nom: 'Grenouille', prix: 10 },
      { id: 'tortue-canards', nom: 'Canetons', prix: 12 },
      { id: 'tortue-ponton', nom: 'Ponton', prix: 15 },
      { id: 'tortue-arrivee', nom: 'Ligne d’arrivée', prix: 18 },
      { id: 'tortue-saule', nom: 'Saule', prix: 22 },
    ],
    dessiner: mareSVG,
  },

  amis: [
    { id: 'bebe-tortue', nom: 'Galet la petite tortue', apparence: { carapace: 'verte', peau: 'turquoise' } },
  ],
};
