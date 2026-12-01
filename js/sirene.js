// L'espèce « sirène » : une petite sirène dont la queue devient scintillante, puis qui gagne une couronne de coquillages.
// Elle vit dans un lagon sous la mer. Vue de profil, tournée vers la droite (même repère que le poney).
import { accessoireSVG, etoile } from './accessoires.js';
import { ARC, degradeArc, oeilSVG, REF, ancre } from './commun.js';

let uid = 0;

const QUEUES = {
  turquoise: { nom: 'Turquoise',  c: '#3CC8C8', ombre: '#2BA3A6', clair: '#A6EDE9' },
  rose:      { nom: 'Rose',       c: '#FF8FB8', ombre: '#E06E98', clair: '#FFD0E1' },
  violet:    { nom: 'Violet',     c: '#A78BEA', ombre: '#8669D0', clair: '#DCD0FA' },
  vert:      { nom: 'Vert d’eau', c: '#5FCB9A', ombre: '#43AA7C', clair: '#BDEFD6' },
  corail:    { nom: 'Corail',     c: '#FF8A6B', ombre: '#E06A4C', clair: '#FFD0C2' },
  dore:      { nom: 'Doré',       c: '#E9C26A', ombre: '#C9A04A', clair: '#F7E4B0' },
  nuit:      { nom: 'Bleu nuit',  c: '#4A5AA8', ombre: '#34418A', clair: '#A9B3E0' },
  arcenciel: { nom: 'Arc-en-ciel', c: '#7BD389', ombre: '#5DADE2', clair: '#FFFFFF', arc: true },
};

const CHEVEUX = {
  blond:     { nom: 'Blonds',      c: '#F5D77A', ombre: '#D9B653' },
  brun:      { nom: 'Bruns',       c: '#6B4A3A', ombre: '#4F3428' },
  roux:      { nom: 'Roux',        c: '#D9743B', ombre: '#B5592A' },
  noir:      { nom: 'Noirs',       c: '#2B2530', ombre: '#18141C' },
  rose:      { nom: 'Roses',       c: '#FF8FB8', ombre: '#E06E98' },
  bleu:      { nom: 'Bleus',       c: '#5DADE2', ombre: '#3F8CC0' },
  violet:    { nom: 'Violets',     c: '#9B6BE0', ombre: '#7B4FC0' },
  arcenciel: { nom: 'Arc-en-ciel', c: '#FFB347', ombre: '#E0904A', arc: true },
};

const PEAUX = {
  claire: { nom: 'Claire', c: '#FFE0CC', ombre: '#F2C4AA' },
  beige:  { nom: 'Beige',  c: '#F5C9A0', ombre: '#E0AE84' },
  mate:   { nom: 'Mate',   c: '#D9A274', ombre: '#BF8659' },
  foncee: { nom: 'Foncée', c: '#8D5A3B', ombre: '#704429' },
};

const coquille = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 0 L-12 -14 Q 0 -26 12 -14 Z" fill="${fill}" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M0 0 L-6 -19 M0 0 L0 -21 M0 0 L6 -19" stroke="#FFFFFFAA" stroke-width="1.5"/></g>`;

const ANCRES = { tete: ancre(160, 68, 0.92, 0, REF.tete), cou: ancre(150, 108, 0.62, 0, REF.cou) };

/**
 * Dessine la sirène.
 * queue, cheveux, peau : ids ; evolution : { paillettes, coquillages } ; tete, cou : ids d'accessoires ou null.
 */
export function sireneSVG({ queue = 'turquoise', cheveux = 'blond', peau = 'claire', evolution = {}, tete = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  const id = ++uid;
  const q = QUEUES[queue] || QUEUES.turquoise;
  const ch = CHEVEUX[cheveux] || CHEVEUX.blond;
  const pe = PEAUX[peau] || PEAUX.claire;
  const fillQueue = q.arc ? `url(#queue${id})` : q.c;
  const fillCheveux = ch.arc ? `url(#chev${id})` : ch.c;
  const { paillettes = false, coquillages = false } = evolution;
  const ecailles = [[150, 158], [136, 172], [156, 178], [122, 186], [142, 192], [104, 194], [124, 200], [86, 194], [68, 188]];

  return `<svg class="poney espece-sirene ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Sirène">
    ${q.arc || ch.arc ? `<defs>${q.arc ? degradeArc(`queue${id}`, 10, 180) : ''}${ch.arc ? degradeArc(`chev${id}`, 96, 190) : ''}</defs>` : ''}
    <ellipse cx="112" cy="214" rx="80" ry="7" fill="#00000022"/>
    <path d="M128 48 C 102 62 98 100 106 128 C 110 146 102 162 92 176 C 116 174 130 158 134 140 L142 96 Z" fill="${fillCheveux}"/>
    <path d="M138 108 C 132 116 128 126 126 136" stroke="${pe.ombre}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M134 104 C 132 120 134 134 138 144 L166 144 C 170 132 170 118 166 104 Z" fill="${pe.c}"/>
    <path d="M134 114 C 144 109 158 109 168 114 L168 125 C 158 121 144 121 134 125 Z" fill="${fillQueue}"/>
    <path d="M54 182 C 40 170 26 160 10 158 C 16 172 26 182 40 190 C 26 194 16 202 6 214 C 24 212 40 204 52 194 Z" fill="${q.ombre}"/>
    <path d="M24 166 L44 184 M18 206 L42 194" stroke="${q.clair}" stroke-width="2" opacity=".7" stroke-linecap="round"/>
    <path d="M132 138 L170 138 C 176 170 160 202 124 208 C 96 212 66 204 46 190 L54 180 C 74 190 98 192 114 184 C 132 176 136 160 132 138 Z" fill="${fillQueue}"/>
    ${ecailles.map(([x, y]) => `<path d="M${x - 6} ${y} q6 6 12 0" stroke="${q.clair}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>`).join('')}
    <path d="M132 139 C 144 144 158 144 170 139" stroke="${q.ombre}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${paillettes ? `<g class="etincelles">${[[150, 166, 8], [118, 192, 7], [88, 198, 7], [60, 184, 6], [140, 186, 6], [24, 176, 7], [20, 200, 6]]
      .map(([x, y, r], i) => etoile(x, y, r, i % 2 ? '#FFFFFF' : '#FFE066')).join('')}
      ${[[160, 152], [128, 180], [100, 186], [74, 192], [112, 204]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#FFFFFF"/>`).join('')}</g>` : ''}
    <rect x="144" y="90" width="13" height="18" rx="5" fill="${pe.c}"/>
    <circle cx="152" cy="68" r="32" fill="${pe.c}"/>
    <path d="M182 74 q4 4 0 8" stroke="${pe.ombre}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="176" cy="84" rx="6" ry="3.5" fill="#FF8FB1" opacity="${peau === 'foncee' ? '.35' : '.5'}"/>
    <path d="M168 90 q6 4 11 -1" stroke="#C0607A" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M120 76 C 114 46 134 30 156 32 C 178 34 190 48 186 62 C 172 54 154 52 140 60 C 130 66 124 72 122 84 Z" fill="${fillCheveux}"/>
    <path d="M140 40 C 150 36 164 36 172 40" stroke="#FFFFFF66" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${oeilSVG(166, 70, 0.9, humeur)}
    <path d="M164 108 C 174 120 182 124 190 122" stroke="${pe.c}" stroke-width="11" fill="none" stroke-linecap="round"/>
    <circle cx="192" cy="121" r="6.5" fill="${pe.c}"/>
    ${accessoireSVG('cou', cou, ANCRES.cou)}
    ${coquillages ? `<g>${coquille(130, 46, 1.15, '#FFC2D1')}${coquille(152, 38, 1.4, '#FFE0B2')}${coquille(174, 44, 1.15, '#C9F0FF')}
      <circle cx="141" cy="38" r="4.5" fill="#FFFFFF" stroke="#E6DDF0"/><circle cx="163" cy="37" r="4.5" fill="#FFFFFF" stroke="#E6DDF0"/></g>` : ''}
    ${accessoireSVG('tete', tete, ANCRES.tete)}
  </svg>`;
}

// ---------- Le lagon ----------

const FONDS = {
  jour:    { nom: 'Lagon ensoleillé', eau: ['#7FD8F5', '#2E8ACB'], sable: '#F2DDA4', sableOmbre: '#E3C885', loin: '#4AA3C8', rayons: true },
  coucher: { nom: 'Mer du soir',      eau: ['#F7B08B', '#5A6FB5'], sable: '#E6C79A', sableOmbre: '#D1AF80', loin: '#6C7DB8', rayons: true },
  nuit:    { nom: 'Mer étoilée',      eau: ['#22306E', '#0D1642'], sable: '#8C7F67', sableOmbre: '#766A54', loin: '#1E2C66', rayons: false },
};

const poisson = (x, y, c, d, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="papillon" style="animation-delay:${d}s">
  <path d="M-16 0 L-26 -9 L-26 9 Z" fill="${c}"/><ellipse cx="0" cy="0" rx="18" ry="11" fill="${c}"/>
  <circle cx="9" cy="-3" r="3" fill="#2B1D14"/><path d="M-4 -8 q4 8 0 16" stroke="#FFFFFF88" stroke-width="2.5" fill="none"/></g></g>`;
const meduse = (x, y, c, d) => `<g transform="translate(${x} ${y})"><g class="papillon" style="animation-delay:${d}s">
  <path d="M-22 0 C -22 -30 22 -30 22 0 Z" fill="${c}" opacity=".85"/>
  ${[-14, -5, 5, 14].map((dx) => `<path d="M${dx} 0 q-5 12 0 22 q5 10 0 20" stroke="${c}" stroke-width="3" fill="none" opacity=".75"/>`).join('')}
  <circle cx="-6" cy="-12" r="3" fill="#FFFFFF99"/></g></g>`;
const etoileDeMer = (x, y, r, c) => `<g transform="translate(${x} ${y})">${etoile(0, 0, r, c)}<circle cx="0" cy="0" r="${r * 0.18}" fill="#FFFFFF88"/></g>`;
const algue = (x, y, h, c) => `<path d="M${x} ${y} C ${x - 14} ${y - h * 0.3} ${x + 14} ${y - h * 0.55} ${x - 4} ${y - h * 0.8} C ${x - 12} ${y - h * 0.9} ${x + 2} ${y - h} ${x + 2} ${y - h}"
  stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
const corail = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round">
  <path d="M0 0 L0 -40 M0 -22 L-16 -42 M0 -30 L14 -54 M-16 -42 L-24 -56 M14 -54 L24 -62"/></g>`;

const DESSINS = {
  'sirene-palais': () => `<g opacity=".9">
    <rect x="470" y="200" width="150" height="130" rx="8" fill="#FFB3C7"/>
    ${[470, 520, 570, 600].map((x, i) => `<rect x="${x}" y="${170 - (i % 2) * 20}" width="${i === 3 ? 30 : 34}" height="${60 + (i % 2) * 20}" rx="6" fill="#FF9FB9"/>
      <path d="M${x - 4} ${170 - (i % 2) * 20} L${x + (i === 3 ? 15 : 17)} ${140 - (i % 2) * 20} L${x + (i === 3 ? 34 : 38)} ${170 - (i % 2) * 20} Z" fill="#B07FE0"/>`).join('')}
    <path d="M528 330 L528 284 C 528 262 562 262 562 284 L562 330 Z" fill="#7A4FA8"/>
    ${[[500, 232], [590, 232], [545, 222]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#FFF3B0"/>`).join('')}</g>`,
  'sirene-algues': () => [[300, 350, 120, '#3FA66B'], [326, 352, 90, '#5BC27F'], [760, 350, 140, '#3FA66B'], [736, 352, 100, '#5BC27F'], [420, 352, 70, '#4FB476']]
    .map(([x, y, h, c]) => algue(x, y, h, c)).join(''),
  'sirene-coraux': () => corail(650, 352, 1.3, '#FF7F7F') + corail(690, 356, 1, '#FFB347') + corail(380, 360, 0.9, '#FF8FB8'),
  'sirene-etoiles': () => etoileDeMer(270, 400, 14, '#FF9F43') + etoileDeMer(520, 420, 11, '#FF7FB0') + etoileDeMer(720, 404, 13, '#FFD54A'),
  'sirene-coffre': () => `
    <path d="M580 392 L660 392 L660 430 L580 430 Z" fill="#9C6B3C"/>
    <path d="M576 392 C 576 360 664 360 664 392 Z" fill="#B5824C" transform="rotate(-18 576 392)"/>
    <rect x="580" y="404" width="80" height="7" fill="#F4C430"/><rect x="614" y="398" width="12" height="16" rx="3" fill="#F4C430"/>
    ${[[596, 392], [612, 388], [630, 390], [646, 393]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#FFD54A"/>`).join('')}
    <circle cx="622" cy="380" r="5" fill="#FFFFFF"/>`,
  'sirene-poissons': () => poisson(330, 170, '#FFB347', 0) + poisson(560, 120, '#FF7FB0', 0.8, 0.8) + poisson(690, 220, '#7FD1E0', 1.6, 0.9),
  'sirene-bulles': () => [[260, 300, 8], [270, 250, 5], [254, 210, 7], [440, 280, 6], [452, 230, 9], [700, 300, 7], [712, 240, 5], [690, 190, 8]]
    .map(([x, y, r], i) => `<circle class="scintille" style="animation-delay:${i * 0.3}s" cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF33" stroke="#FFFFFFCC" stroke-width="2"/>`).join(''),
  'sirene-meduses': () => meduse(420, 120, '#D9B8FF', 0.4) + meduse(640, 90, '#FFC2E0', 1.2),
};

export function lagonSVG(fond = 'jour', actifs = []) {
  const id = ++uid;
  const f = FONDS[fond] || FONDS.jour;
  const a = new Set(actifs);
  const dessin = (k) => (a.has(k) ? DESSINS[k]() : '');
  const lumiere = f.rayons
    ? [[120, 60], [330, 80], [560, 70], [720, 60]].map(([x, w]) => `<path d="M${x} -10 L${x + w} -10 L${x + w * 2.2} 340 L${x + w * 0.6} 340 Z" fill="#FFFFFF" opacity=".10"/>`).join('')
    : [[80, 60], [200, 120], [330, 50], [460, 100], [600, 40], [740, 110], [380, 180]].map(([x, y], i) => `<circle class="scintille" style="animation-delay:${i * 0.35}s" cx="${x}" cy="${y}" r="${i % 2 ? 2.5 : 3.5}" fill="#B8F3FF"/>`).join('');
  return `<svg class="ecurie lagon" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Lagon">
    <defs><linearGradient id="eau${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.eau[0]}"/><stop offset="1" stop-color="${f.eau[1]}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#eau${id})"/>
    <path d="M0 14 Q 50 4 100 14 T 200 14 T 300 14 T 400 14 T 500 14 T 600 14 T 700 14 T 800 14" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".35"/>
    ${lumiere}
    ${dessin('sirene-meduses')}
    <path d="M0 330 C 100 290 200 312 320 296 C 460 278 600 304 800 286 L800 450 L0 450 Z" fill="${f.loin}" opacity=".7"/>
    ${dessin('sirene-palais')}
    ${dessin('sirene-poissons')}
    <g>
      <path d="M14 350 C 0 250 50 150 130 146 C 210 150 260 250 246 350 Z" fill="#FFC2D1"/>
      ${[-70, -50, -30, -10, 10, 30, 50, 70].map((a) => {
        const t = ((a - 90) * Math.PI) / 180;
        return `<path d="M130 350 L${(130 + 104 * Math.cos(t)).toFixed(0)} ${(350 + 186 * Math.sin(t)).toFixed(0)}" stroke="#FF9FB9" stroke-width="5" stroke-linecap="round"/>`;
      }).join('')}
      ${[-80, -60, -40, -20, 0, 20, 40, 60, 80].map((a) => {
        const t = ((a - 90) * Math.PI) / 180;
        return `<circle cx="${(130 + 118 * Math.cos(t)).toFixed(0)}" cy="${(350 + 204 * Math.sin(t)).toFixed(0)}" r="12" fill="#FFC2D1"/>`;
      }).join('')}
      <path d="M100 354 L118 326 L142 326 L160 354 Z" fill="#FFB3C7"/>
      <path d="M96 350 L96 300 C 96 272 164 272 164 300 L164 350 Z" fill="#8E4F7A"/>
      <circle cx="130" cy="214" r="11" fill="#FFFFFF" stroke="#FF9FB9" stroke-width="3"/>
    </g>
    <path d="M0 344 C 200 326 500 350 800 330 L800 450 L0 450 Z" fill="${f.sable}"/>
    ${[[160, 400], [340, 380], [470, 430], [640, 392], [780, 420], [60, 420]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="3" fill="${f.sableOmbre}"/>`).join('')}
    ${dessin('sirene-algues')}${dessin('sirene-coraux')}${dessin('sirene-etoiles')}${dessin('sirene-coffre')}${dessin('sirene-bulles')}
  </svg>`;
}

export default {
  id: 'sirene',
  nom: 'Sirène',
  ton: 'ta sirène',
  le: 'la sirène',
  il: 'elle',
  icone: '🧜',
  friandise: { une: 'coquillage', des: 'coquillages', icone: '🐚' },

  couleurs: [
    {
      id: 'queue', nom: 'Queue', icone: '🎨', titre: 'Couleur de la queue', prefixe: 'sirene-queue-',
      options: Object.fromEntries(Object.entries(QUEUES).map(([k, v]) => [k, { nom: v.nom, c: v.arc ? ARC[0] : v.c }])),
      gratuites: ['turquoise', 'rose', 'violet', 'vert'],
      prix: (k) => (k === 'arcenciel' ? 35 : k === 'dore' || k === 'nuit' ? 25 : 20),
    },
    {
      id: 'cheveux', nom: 'Cheveux', icone: '💇', titre: 'Couleur des cheveux', prefixe: 'sirene-cheveux-',
      options: Object.fromEntries(Object.entries(CHEVEUX).map(([k, v]) => [k, { nom: v.nom, c: v.arc ? ARC[1] : v.c }])),
      gratuites: ['blond', 'brun', 'roux', 'noir'],
      prix: (k) => (k === 'arcenciel' ? 35 : 15),
    },
    {
      id: 'peau', nom: 'Peau', icone: '🤚', titre: 'Couleur de peau', prefixe: 'sirene-peau-',
      options: Object.fromEntries(Object.entries(PEAUX).map(([k, v]) => [k, { nom: v.nom, c: v.c }])),
      gratuites: Object.keys(PEAUX),
      prix: () => 0,
    },
  ],
  apparenceDefaut: { queue: 'turquoise', cheveux: 'blond', peau: 'claire' },

  evolutions: [
    {
      id: 'paillettes', seuil: 5, nom: 'Queue scintillante',
      proposition: 'Tu veux que la queue de ta sirène devienne <b>scintillante</b> ?',
      resultat: 'Ta sirène a maintenant une queue <b>scintillante</b> !',
    },
    {
      id: 'coquillages', seuil: 10, nom: 'Couronne de coquillages',
      proposition: 'Tu veux offrir une <b>couronne de coquillages</b> à ta sirène ?',
      resultat: 'Ta sirène porte maintenant une <b>couronne de coquillages</b> !',
    },
  ],
  titre: ({ paillettes, coquillages } = {}) => (paillettes && coquillages ? 'Reine des mers' : coquillages ? 'Sirène princesse' : paillettes ? 'Sirène scintillante' : 'Sirène'),
  projectile: ({ paillettes, coquillages } = {}) => (paillettes || coquillages ? '✨' : '💧'),

  emplacements: ['tete', 'cou'],
  dessiner: (o = {}) => sireneSVG(o),

  habitat: {
    nom: 'Lagon',
    dans: 'dans son coquillage',
    icone: '🌊',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'sirene-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      { id: 'sirene-fond-coucher', fond: 'coucher', nom: FONDS.coucher.nom, prix: 15 },
      { id: 'sirene-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 20 },
      { id: 'sirene-algues', nom: 'Algues', prix: 8 },
      { id: 'sirene-etoiles', nom: 'Étoiles de mer', prix: 8 },
      { id: 'sirene-coraux', nom: 'Coraux', prix: 10 },
      { id: 'sirene-bulles', nom: 'Bulles', prix: 10 },
      { id: 'sirene-poissons', nom: 'Poissons', prix: 12 },
      { id: 'sirene-meduses', nom: 'Méduses', prix: 15 },
      { id: 'sirene-coffre', nom: 'Coffre au trésor', prix: 18 },
      { id: 'sirene-palais', nom: 'Palais de corail', prix: 25 },
    ],
    dessiner: lagonSVG,
  },

  amis: [
    { id: 'bebe-sirene', nom: 'Nacre la petite sirène', apparence: { queue: 'rose', cheveux: 'roux', peau: 'mate' } },
  ],
};
