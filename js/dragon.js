// L'espèce « dragon » : un petit dragon dodu qui apprend à cracher du feu, puis gagne de grandes ailes.
// Il vit dans une grotte au trésor. Vue de profil, tourné vers la droite (même repère que le poney).
import { accessoireSVG, etoile } from './accessoires.js';
import { ARC, degradeArc, oeilSVG, REF, ancre } from './commun.js';

let uid = 0;

const ECAILLES = {
  rouge:  { nom: 'Rouge',    corps: '#E7685E', ombre: '#C64C43', ventre: '#F9D3A8' },
  vert:   { nom: 'Vert',     corps: '#6CC17A', ombre: '#4FA25E', ventre: '#E8F3B0' },
  bleu:   { nom: 'Bleu',     corps: '#6FA8E8', ombre: '#4E88CB', ventre: '#D6EAF9' },
  violet: { nom: 'Violet',   corps: '#A98BE0', ombre: '#8A6BC6', ventre: '#F0D8F5' },
  rose:   { nom: 'Rose',     corps: '#F4A7C3', ombre: '#DA85A6', ventre: '#FFE3EE' },
  dore:   { nom: 'Doré',     corps: '#E9C26A', ombre: '#C9A04A', ventre: '#FFF1C9' },
  argent: { nom: 'Argent',   corps: '#DCDFEA', ombre: '#B4B9CB', ventre: '#FFFFFF' },
  noir:   { nom: 'Noir',     corps: '#4A4252', ombre: '#332C3A', ventre: '#9A92A6' },
};

const AILES = {
  jaune:     { nom: 'Jaune',       c: '#FFD54A' },
  orange:    { nom: 'Orange',      c: '#FF9F43' },
  violet:    { nom: 'Violet',      c: '#9B6BE0' },
  turquoise: { nom: 'Turquoise',   c: '#3CC8C8' },
  rose:      { nom: 'Rose',        c: '#FF7FB0' },
  bleu:      { nom: 'Bleu',        c: '#5DADE2' },
  rouge:     { nom: 'Rouge',       c: '#E25B4F' },
  arcenciel: { nom: 'Arc-en-ciel', arc: true },
};

const pic = (x, y, h, fill, angle = 0) =>
  `<path transform="rotate(${angle} ${x} ${y})" d="M${x - 8} ${y + 5} Q ${x - 4} ${y - h * 0.6} ${x} ${y - h} Q ${x + 4} ${y - h * 0.6} ${x + 8} ${y + 5} Z" fill="${fill}"/>`;
const jambe = (x, y0, fill) => `<rect x="${x}" y="${y0}" width="22" height="${206 - y0}" rx="9" fill="${fill}"/>
  ${[5, 11, 17].map((d) => `<path d="M${x + d - 2.5} 206 l2.5 -6 l2.5 6 Z" fill="#FFF8EC"/>`).join('')}`;

/** Aile de chauve-souris partant de l'épaule (x, y) ; taille 1 = petite aile de bébé, 2.2 = grande aile. */
function aile(x, y, s, fill, os) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0 C -2 -14 -6 -24 -10 -30 C -20 -34 -32 -38 -46 -42 C -42 -32 -40 -22 -40 -12 C -36 -16 -32 -18 -28 -18 C -28 -10 -26 -4 -22 0 C -18 -6 -14 -8 -10 -8 C -8 -4 -4 -2 0 0 Z" fill="${fill}"/>
    <path d="M0 0 C -2 -14 -6 -24 -10 -30 L-46 -42 M-10 -30 L-40 -12 M-10 -30 L-22 0" stroke="${os}" stroke-width="${3.2 / s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="-10" cy="-30" r="${3 / s}" fill="${os}"/></g>`;
}

const ANCRES = { tete: ancre(188, 72, 0.85, 0, REF.tete), cou: 'translate(12 -14)', dos: 'translate(-2 4)' };

/**
 * Dessine le dragon.
 * ecailles, ailes : ids ; evolution : { feu, grandesAiles } ; tete, dos, cou : ids d'accessoires ou null.
 */
export function dragonSVG({ ecailles = 'rouge', ailes = 'jaune', evolution = {}, tete = null, dos = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  const id = ++uid;
  const p = ECAILLES[ecailles] || ECAILLES.rouge;
  const a = AILES[ailes] || AILES.jaune;
  const acc = a.arc ? `url(#ailes${id})` : a.c;
  const { feu = false, grandesAiles = false } = evolution;
  const taille = grandesAiles ? 2.1 : 1.05;

  return `<svg class="poney espece-dragon ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Dragon">
    ${a.arc ? `<defs>${degradeArc(`ailes${id}`, 10, 190)}</defs>` : ''}
    <ellipse cx="114" cy="214" rx="84" ry="7" fill="#00000022"/>
    ${aile(104, 118, taille, acc, p.ombre)}
    ${pic(46, 154, 12, acc, -50)}${pic(32, 172, 10, acc, -62)}
    <path d="M66 140 C 40 146 26 170 20 190 C 30 184 44 178 76 172 Z" fill="${p.corps}"/>
    <path d="M24 184 L6 196 L20 200 L16 214 L34 196 Z" fill="${acc}"/>
    ${jambe(88, 162, p.ombre)}${jambe(138, 162, p.ombre)}
    ${pic(70, 118, 12, acc, -24)}${pic(90, 110, 15, acc, -10)}${pic(110, 108, 16, acc, 0)}${pic(130, 110, 14, acc, 12)}${pic(148, 116, 11, acc, 24)}
    ${pic(160, 100, 10, acc, 36)}${pic(170, 86, 9, acc, 40)}
    <ellipse cx="110" cy="150" rx="58" ry="38" fill="${p.corps}"/>
    <ellipse cx="118" cy="166" rx="40" ry="16" fill="${p.ventre}"/>
    <path d="M90 160 q28 6 56 0 M88 168 q30 6 60 0 M94 176 q24 4 48 0" stroke="#00000018" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    ${jambe(70, 166, p.corps)}${jambe(150, 164, p.corps)}
    <path d="M138 136 C 146 112 158 94 172 84 L200 96 C 188 108 178 126 174 152 Z" fill="${p.corps}"/>
    ${aile(128, 120, taille * 0.92, acc, p.ombre)}
    ${accessoireSVG('dos', dos, ANCRES.dos)}
    <path d="M176 56 C 170 40 162 32 150 28 C 158 40 162 50 166 62 Z" fill="#FFF3D6" stroke="#E8D9B0" stroke-width="2"/>
    <path d="M190 52 C 188 36 182 26 172 20 C 178 34 180 44 182 56 Z" fill="#FFF3D6" stroke="#E8D9B0" stroke-width="2"/>
    <ellipse cx="188" cy="74" rx="30" ry="25" fill="${p.corps}"/>
    <path d="M168 64 L150 58 L158 76 Z" fill="${acc}"/>
    <ellipse cx="212" cy="86" rx="20" ry="15" fill="${p.corps}"/>
    <ellipse cx="199" cy="90" rx="7" ry="4" fill="#FF8FB1" opacity=".45"/>
    <ellipse cx="224" cy="80" rx="2.6" ry="2" fill="${p.ombre}"/><ellipse cx="217" cy="78" rx="2.2" ry="1.8" fill="${p.ombre}"/>
    <path d="M205 95 q9 5 18 -2" stroke="${p.ombre}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${oeilSVG(193, 68, 0.95, humeur)}
    ${accessoireSVG('cou', cou, ANCRES.cou)}
    ${accessoireSVG('tete', tete, ANCRES.tete)}
    ${feu ? `<g class="flamme">
      <path d="M222 96 C 226 82 236 84 236 70 C 246 88 242 106 228 108 C 223 107 220 102 222 96 Z" fill="#FF7A3D"/>
      <path d="M225 98 C 229 90 234 91 235 82 C 240 94 236 103 229 104 Z" fill="#FFD54A"/>
      <path d="M220 104 C 226 112 234 112 238 118 C 230 122 220 118 218 110 Z" fill="#FF9F43"/>
      ${etoile(232, 128, 4, '#FFD54A')}${etoile(238, 60, 3.5, '#FF9F43')}</g>` : ''}
  </svg>`;
}

// ---------- La grotte au trésor ----------

const FONDS = {
  jour:    { nom: 'Grotte éclairée',  mur: ['#8A6A55', '#4E3A30'], roche: '#6E5444', sol: '#8A6E5A', solOmbre: '#6E5646', jour: '#BFE6FF', lueur: '#FFC46B' },
  coucher: { nom: 'Grotte de cristal', mur: ['#5A5E9E', '#2A2C5A'], roche: '#444880', sol: '#5E6096', solOmbre: '#4A4C7E', jour: '#D7E6FF', lueur: '#9FD8FF' },
  nuit:    { nom: 'Grotte de lave',   mur: ['#6A3430', '#2E1414'], roche: '#4E2622', sol: '#4A2A26', solOmbre: '#3A1E1A', jour: '#FFB38A', lueur: '#FF6B3D' },
};

const piece = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F4C430" stroke="#C99A00" stroke-width="2"/>`;
const gemme = (x, y, c, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10 L9 -2 L0 10 L-9 -2 Z" fill="${c}" stroke="#FFFFFF88" stroke-width="1.5"/>`;
const tas = (cx, cy, l, h) => {
  // Un monticule doré couvert de rangées de pièces, plus étroites vers le sommet.
  const out = [`<path d="M${cx - l} ${cy} C ${cx - l * 0.7} ${cy - h * 1.3} ${cx + l * 0.7} ${cy - h * 1.3} ${cx + l} ${cy} Z" fill="#E0AE2C"/>`];
  for (let rang = 0; rang < 4; rang++) {
    const y = cy - 8 - rang * h * 0.22;
    const demi = l * (0.88 - rang * 0.2);
    const n = 6 - rang;
    for (let i = 0; i < n; i++) out.push(piece((cx - demi + (2 * demi * (i + 0.5)) / n + (rang % 2 ? 5 : 0)).toFixed(0), y.toFixed(0), 8 + ((i + rang) % 3)));
  }
  return out.join('');
};
const chauveSouris = (x, y, d) => `<g transform="translate(${x} ${y})"><g class="papillon" style="animation-delay:${d}s">
  <path d="M0 0 C -10 -12 -24 -10 -32 -2 C -24 -4 -20 4 -14 2 C -10 8 -4 4 0 6 C 4 4 10 8 14 2 C 20 4 24 -4 32 -2 C 24 -10 10 -12 0 0 Z" fill="#3B2F4A"/>
  <circle cx="-3" cy="-1" r="1.6" fill="#FFD54A"/><circle cx="3" cy="-1" r="1.6" fill="#FFD54A"/></g></g>`;
const torche = (x, y) => `<rect x="${x - 5}" y="${y}" width="10" height="46" rx="3" fill="#6E4A2E"/>
  <path d="M${x - 9} ${y} L${x + 9} ${y} L${x + 6} ${y + 8} L${x - 6} ${y + 8} Z" fill="#8B8B96"/>
  <g class="ampoule"><path d="M${x} ${y - 34} C ${x + 14} ${y - 18} ${x + 12} ${y - 2} ${x} ${y} C ${x - 12} ${y - 2} ${x - 14} ${y - 18} ${x} ${y - 34} Z" fill="#FF9F43"/>
  <path d="M${x} ${y - 20} C ${x + 7} ${y - 12} ${x + 6} ${y - 3} ${x} ${y - 2} C ${x - 6} ${y - 3} ${x - 7} ${y - 12} ${x} ${y - 20} Z" fill="#FFE066"/></g>
  <circle cx="${x}" cy="${y - 14}" r="40" fill="#FFC46B" opacity=".14"/>`;
const cristal = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-18 0 L-24 -36 L-12 -50 L-6 0 Z" fill="${c}" opacity=".85"/><path d="M-6 0 L0 -70 L10 -76 L14 0 Z" fill="${c}"/>
  <path d="M14 0 L20 -40 L30 -34 L28 0 Z" fill="${c}" opacity=".8"/><path d="M2 -66 L4 -10" stroke="#FFFFFF99" stroke-width="3"/></g>`;

const DESSINS = {
  'dragon-stalactites': (f) => [[60, 70], [140, 50], [250, 90], [330, 60], [440, 80], [520, 50], [760, 74]]
    .map(([x, h]) => `<path d="M${x - 16} 40 L${x + 16} 40 L${x} ${40 + h} Z" fill="${f.roche}"/>`).join(''),
  'dragon-chauvesouris': () => chauveSouris(300, 90, 0) + chauveSouris(470, 60, 0.9) + chauveSouris(380, 140, 1.7),
  'dragon-lave': () => `<path d="M720 110 C 736 160 726 230 744 340 L790 340 C 780 230 792 160 776 110 Z" fill="#FF7A3D"/>
    <path d="M738 130 C 748 180 742 240 752 330" stroke="#FFD54A" stroke-width="5" fill="none" opacity=".8"/>
    <ellipse cx="760" cy="350" rx="60" ry="12" fill="#FF9F43"/><ellipse cx="760" cy="348" rx="36" ry="6" fill="#FFE066"/>`,
  'dragon-torches': () => torche(250, 196) + torche(560, 186),
  'dragon-cristaux': () => cristal(700, 346, 1.1, '#7FD1E0') + cristal(290, 356, 0.8, '#C29BF5'),
  'dragon-epee': () => `<path d="M400 352 C 400 326 480 326 480 352 Z" fill="#8F8F9A"/>
    <rect x="436" y="250" width="9" height="84" fill="#DCE3EA" stroke="#A9B3C2" stroke-width="2"/>
    <rect x="422" y="244" width="37" height="8" rx="3" fill="#C99A00"/><rect x="435" y="222" width="11" height="24" rx="4" fill="#8B4A2B"/>
    <circle cx="440" cy="218" r="6" fill="#E25B4F"/>`,
  'dragon-oeuf': () => `<g transform="translate(60 0)"><ellipse cx="470" cy="384" rx="40" ry="10" fill="#B5823C"/>
    <ellipse cx="470" cy="360" rx="22" ry="28" fill="#B9E7C3"/>
    ${[[462, 346, 5], [478, 360, 4], [464, 372, 4], [482, 344, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5FB05A"/>`).join('')}
    <path d="M458 340 q6 -8 14 -10" stroke="#FFFFFFAA" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
  'dragon-tresor': () => `${tas(640, 360, 90, 70)}
    <path d="M610 296 L606 276 L618 286 L626 270 L634 286 L646 276 L642 296 Z" fill="#F4C430" stroke="#C99A00" stroke-width="2"/>
    ${gemme(600, 330, '#E25B4F')}${gemme(660, 318, '#5DADE2')}${gemme(690, 340, '#7BD389', 0.8)}${gemme(570, 346, '#B07FE0', 0.8)}`,
};

export function grotteSVG(fond = 'jour', actifs = []) {
  const id = ++uid;
  const f = FONDS[fond] || FONDS.jour;
  const a = new Set(actifs);
  const dessin = (k) => (a.has(k) ? DESSINS[k](f) : '');
  return `<svg class="ecurie grotte" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Grotte au trésor">
    <defs><linearGradient id="mur${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.mur[0]}"/><stop offset="1" stop-color="${f.mur[1]}"/></linearGradient>
      <radialGradient id="jour${id}"><stop offset="0" stop-color="${f.jour}" stop-opacity=".9"/><stop offset="1" stop-color="${f.jour}" stop-opacity="0"/></radialGradient>
      <radialGradient id="lueur${id}"><stop offset="0" stop-color="${f.lueur}" stop-opacity=".45"/><stop offset="1" stop-color="${f.lueur}" stop-opacity="0"/></radialGradient></defs>
    <rect width="800" height="450" fill="url(#mur${id})"/>
    ${[[110, 150, 60], [300, 230, 40], [470, 170, 50], [690, 230, 46], [210, 90, 36]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.6}" fill="${f.roche}" opacity=".55"/>`).join('')}
    <path d="M0 -2 L800 -2 L800 40 C 760 56 720 44 690 30 L520 30 C 470 60 420 40 360 56 C 280 74 210 40 140 62 C 90 76 40 60 0 74 Z" fill="${f.roche}"/>
    <ellipse cx="605" cy="40" rx="170" ry="120" fill="url(#jour${id})"/>
    <path d="M520 30 C 540 70 660 74 690 30 C 660 18 560 18 520 30 Z" fill="${f.jour}"/>
    <path d="M0 450 L0 260 C 40 230 70 240 90 270 L100 450 Z" fill="${f.roche}"/>
    <path d="M800 450 L800 110 C 768 150 756 250 776 340 L756 450 Z" fill="${f.roche}"/>
    ${dessin('dragon-stalactites')}${dessin('dragon-chauvesouris')}${dessin('dragon-lave')}${dessin('dragon-torches')}
    <path d="M0 344 C 200 326 500 350 800 330 L800 450 L0 450 Z" fill="${f.sol}"/>
    ${[[160, 404], [340, 384], [470, 430], [640, 400], [780, 424]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="6" fill="${f.solOmbre}"/>`).join('')}
    <ellipse cx="135" cy="320" rx="170" ry="130" fill="url(#lueur${id})"/>
    ${tas(135, 356, 100, 80)}
    ${gemme(110, 312, '#E25B4F')}${gemme(160, 304, '#5DADE2')}${gemme(135, 290, '#7BD389', 0.8)}
    ${dessin('dragon-cristaux')}${dessin('dragon-epee')}${dessin('dragon-oeuf')}${dessin('dragon-tresor')}
  </svg>`;
}

export default {
  id: 'dragon',
  nom: 'Dragon',
  ton: 'ton dragon',
  le: 'le dragon',
  il: 'il',
  icone: '🐉',
  friandise: { une: 'pierre précieuse', des: 'pierres précieuses', icone: '💎' },

  couleurs: [
    {
      id: 'ecailles', nom: 'Écailles', icone: '🎨', titre: 'Couleur du dragon', prefixe: 'dragon-ecailles-',
      options: Object.fromEntries(Object.entries(ECAILLES).map(([k, v]) => [k, { nom: v.nom, c: v.corps }])),
      gratuites: ['rouge', 'vert', 'bleu', 'violet'],
      prix: (k) => (k === 'dore' || k === 'argent' || k === 'noir' ? 25 : 20),
    },
    {
      id: 'ailes', nom: 'Ailes', icone: '🔺', titre: 'Couleur des ailes et des pics', prefixe: 'dragon-ailes-',
      options: Object.fromEntries(Object.entries(AILES).map(([k, v]) => [k, { nom: v.nom, c: v.c || ARC[0] }])),
      gratuites: ['jaune', 'orange', 'violet', 'turquoise'],
      prix: (k) => (k === 'arcenciel' ? 35 : 15),
    },
  ],
  apparenceDefaut: { ecailles: 'rouge', ailes: 'jaune' },

  evolutions: [
    {
      id: 'feu', seuil: 5, nom: 'Souffle de feu',
      proposition: 'Tu veux que ton dragon apprenne à <b>cracher du feu</b> ?',
      resultat: 'Ton dragon crache maintenant du <b>feu</b> !',
    },
    {
      id: 'grandesAiles', seuil: 10, nom: 'Grandes ailes',
      proposition: 'Tu veux donner de <b>grandes ailes</b> à ton dragon ?',
      resultat: 'Ton dragon a maintenant de <b>grandes ailes</b> !',
    },
  ],
  titre: ({ feu, grandesAiles } = {}) => (feu && grandesAiles ? 'Dragon légendaire' : feu ? 'Dragon de feu' : grandesAiles ? 'Dragon volant' : 'Dragon'),
  projectile: ({ feu } = {}) => (feu ? '🔥' : '✨'),

  emplacements: ['tete', 'dos', 'cou'],
  dessiner: (o = {}) => dragonSVG(o),

  habitat: {
    nom: 'Grotte',
    dans: 'sur son trésor',
    icone: '💰',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'dragon-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      { id: 'dragon-fond-coucher', fond: 'coucher', nom: FONDS.coucher.nom, prix: 15 },
      { id: 'dragon-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 20 },
      { id: 'dragon-torches', nom: 'Torches', prix: 8 },
      { id: 'dragon-stalactites', nom: 'Stalactites', prix: 8 },
      { id: 'dragon-chauvesouris', nom: 'Chauves-souris', prix: 10 },
      { id: 'dragon-cristaux', nom: 'Cristaux', prix: 12 },
      { id: 'dragon-oeuf', nom: 'Œuf de dragon', prix: 12 },
      { id: 'dragon-epee', nom: 'Épée magique', prix: 15 },
      { id: 'dragon-lave', nom: 'Cascade de lave', prix: 18 },
      { id: 'dragon-tresor', nom: 'Montagne de trésor', prix: 25 },
    ],
    dessiner: grotteSVG,
  },

  amis: [
    { id: 'bebe-dragon', nom: 'Braise le bébé dragon', apparence: { ecailles: 'vert', ailes: 'orange' } },
  ],
};
