// L'espèce « dinosaure » : 8 types au choix (stégosaure, T-rex…, voir dino-types.js), qui gagnent une crête colorée puis crachent des étincelles.
// Il vit dans la jungle, près de sa grotte. Vue de profil, tourné vers la droite (même repère que le poney).
import { accessoireSVG, etoile } from './accessoires.js';
import { TYPES } from './dino-types.js';
import { ARC, oeilSVG } from './commun.js';

let uid = 0;

const PEAUX = {
  vert:   { nom: 'Vert',       corps: '#7BC67E', ombre: '#5AA65E', ventre: '#D4EEBD' },
  bleu:   { nom: 'Bleu',       corps: '#7FB8E8', ombre: '#5E98CB', ventre: '#D6EAF9' },
  orange: { nom: 'Orange',     corps: '#F5A35C', ombre: '#D9843F', ventre: '#FCDDB6' },
  violet: { nom: 'Violet',     corps: '#B79CE8', ombre: '#9879CF', ventre: '#E6DBF9' },
  rose:   { nom: 'Rose',       corps: '#F4A7C3', ombre: '#DA85A6', ventre: '#FCDFEA' },
  rouge:  { nom: 'Rouge',      corps: '#E7685E', ombre: '#C64C43', ventre: '#F9C9BF' },
  dore:   { nom: 'Doré',       corps: '#E9C26A', ombre: '#C9A04A', ventre: '#F7E4B0' },
  nuit:   { nom: 'Bleu nuit',  corps: '#5866A8', ombre: '#3F4B86', ventre: '#A9B3E0' },
};

const PLAQUES = {
  jaune:     { nom: 'Jaune',       c: '#FFD54A' },
  orange:    { nom: 'Orange',      c: '#FF9F43' },
  vert:      { nom: 'Vert foncé',  c: '#3E8E4E' },
  blanc:     { nom: 'Blanc',       c: '#FFFFFF' },
  rose:      { nom: 'Rose',        c: '#FF7FB0' },
  violet:    { nom: 'Violet',      c: '#9B6BE0' },
  turquoise: { nom: 'Turquoise',   c: '#3CC8C8' },
  arcenciel: { nom: 'Arc-en-ciel', arc: true },
};


/** Une plaque arrondie posée en (x, y), haute de h, penchée de `angle` degrés. */
const plaque = (x, y, h, fill, trait, angle = 0) =>
  `<path transform="rotate(${angle} ${x} ${y})" d="M${x - 10} ${y + 6} Q ${x - 9} ${y - h} ${x} ${y - h - 2} Q ${x + 9} ${y - h} ${x + 10} ${y + 6} Z" fill="${fill}" ${trait}/>`;

/** La crête colorée (magie), posée sur le haut de la tête en (x, y). */
const creteSVG = (x, y, s) => `<g transform="translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ''}"><g stroke="#FFFFFF" stroke-width="2.5">
      <ellipse cx="-17" cy="-6" rx="9" ry="20" fill="#FF7FB0" transform="rotate(-34 -17 -6)"/>
      <ellipse cx="0" cy="-18" rx="10" ry="24" fill="#FFD54A" transform="rotate(-6 0 -18)"/>
      <ellipse cx="17" cy="-10" rx="9" ry="19" fill="#7FD1E0" transform="rotate(26 17 -10)"/></g>
      <path d="M-17 -18 L-15 0 M0 -34 L0 -8 M19 -20 L16 -4" stroke="#FFFFFF" stroke-width="2" opacity=".7" stroke-linecap="round"/></g>`;

/**
 * Dessine le dinosaure.
 * type, peau, plaques : ids ; evolution : { crete, etincelles } ; tete, dos, cou : ids d'accessoires ou null.
 */
export function dinoSVG({ type = 'stego', peau = 'vert', plaques = 'jaune', evolution = {}, tete = null, dos = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  const id = ++uid;
  const t = TYPES[type] || TYPES.stego;
  const p = PEAUX[peau] || PEAUX.vert;
  const pl = PLAQUES[plaques] || PLAQUES.jaune;
  const acc = pl.arc ? `url(#plaq${id})` : pl.c;
  const trait = plaques === 'blanc' ? 'stroke="#DCD6E4" stroke-width="2"' : '';
  const { crete = false, etincelles = false } = evolution;
  const brillant = etincelles ? '<path d="M-4 0 Q 0 -10 4 0" stroke="#FFFFFFAA" stroke-width="2.5" fill="none" stroke-linecap="round"/>' : '';
  const c = {
    corps: p.corps, ombre: p.ombre, ventre: p.ventre, acc, trait,
    pic: (x, y, h, a = 0) => `${plaque(x, y, h, acc, trait, a)}${brillant ? `<g transform="translate(${x} ${y - h / 2}) rotate(${a})">${brillant}</g>` : ''}`,
    jambe: (x, y0, fill, w = 22) => `<rect x="${x}" y="${y0}" width="${w}" height="${206 - y0}" rx="9" fill="${fill}"/>
    ${[5, 11, 17].map((d) => `<circle cx="${x + Math.round((d * w) / 22)}" cy="203" r="3" fill="#FFFFFFAA"/>`).join('')}`,
    taches: (l) => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.ombre}" opacity=".55"/>`).join(''),
  };
  const [bx, by] = t.bouche;
  const [qx, qy] = t.queue;

  return `<svg class="poney espece-dino type-${type} ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="${t.nom}">
    ${pl.arc ? `<defs><linearGradient id="plaq${id}" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="190" y2="0">
      ${ARC.map((col, i) => `<stop offset="${(i / (ARC.length - 1)).toFixed(2)}" stop-color="${col}"/>`).join('')}</linearGradient></defs>` : ''}
    <ellipse cx="116" cy="214" rx="84" ry="7" fill="#00000022"/>
    ${t.arriere(c)}
    ${t.corps(c)}
    ${accessoireSVG('dos', dos, t.ancres.dos)}
    ${crete ? creteSVG(...t.crete) : ''}
    ${t.tete(c)}
    ${oeilSVG(...t.oeil, humeur)}
    ${accessoireSVG('cou', cou, t.ancres.cou)}
    ${accessoireSVG('tete', tete, t.ancres.tete)}
    ${etincelles ? `<g class="etincelles">${etoile(bx, by, 11, '#FFD54A')}${etoile(bx + 7, by - 20, 6, '#FF9F43')}${etoile(bx - 12, by + 16, 6, '#FFE066')}
      ${etoile(qx, qy, 12, '#FFD54A')}${etoile(qx + 16, qy - 16, 5, '#FFE066')}</g>` : ''}
  </svg>`;
}

// ---------- La jungle ----------

const FONDS = {
  jour:    { nom: 'Grand soleil',      ciel: ['#9ED8FF', '#EAF7FF'], loin: '#8CC79B', sol: '#7DBE6A', feuille: '#4E9A4A' },
  coucher: { nom: 'Coucher de soleil', ciel: ['#FF9E7A', '#FFE3B8'], loin: '#B3A97C', sol: '#94B163', feuille: '#5E8A3E' },
  nuit:    { nom: 'Nuit étoilée',      ciel: ['#22285E', '#4E56A6'], loin: '#3D5D6A', sol: '#2F5446', feuille: '#24493A' },
};

const fougere = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">
  ${[-50, -25, 0, 25, 50].map((a) => `<path transform="rotate(${a})" d="M0 0 C -8 -20 -6 -40 0 -56 C 6 -40 8 -20 0 0 Z" fill="${c}"/>`).join('')}</g>`;
const libellule = (x, y, c, d) => `<g transform="translate(${x} ${y})"><g class="papillon" style="animation-delay:${d}s">
  <ellipse cx="-10" cy="-5" rx="12" ry="5" fill="${c}" opacity=".75"/><ellipse cx="10" cy="-5" rx="12" ry="5" fill="${c}" opacity=".75"/>
  <ellipse cx="-9" cy="4" rx="10" ry="4" fill="${c}" opacity=".6"/><ellipse cx="9" cy="4" rx="10" ry="4" fill="${c}" opacity=".6"/>
  <rect x="-2" y="-10" width="4" height="30" rx="2" fill="#3B5B8C"/></g></g>`;
const nuage = (x, y, s, fill) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><circle cx="0" cy="0" r="26"/><circle cx="30" cy="-12" r="32"/><circle cx="62" cy="0" r="24"/><rect x="0" y="0" width="62" height="24"/></g>`;

const DESSINS = {
  'dino-arcenciel': () => ARC.map((c, i) => `<path d="M${90 + i * 18} 330 A ${330 - i * 18} ${300 - i * 18} 0 0 1 ${750 - i * 18} 330" stroke="${c}" stroke-width="18" fill="none" opacity=".85"/>`).join(''),
  'dino-volcan': () => `
    <circle cx="560" cy="96" r="22" fill="#B9B3B0" opacity=".8"/><circle cx="586" cy="70" r="28" fill="#C9C3C0" opacity=".75"/><circle cx="560" cy="44" r="20" fill="#D9D4D1" opacity=".7"/>
    <path d="M440 300 L530 132 L604 132 L700 300 Z" fill="#8A6F64"/>
    <path d="M530 132 L604 132 L596 146 L538 146 Z" fill="#FF7A3D"/>
    <path d="M552 146 C 548 176 560 196 552 226 L 566 226 C 572 196 562 172 572 146 Z" fill="#FF9F43"/>
    <path d="M590 146 C 600 170 594 186 604 206 L 612 200 C 604 182 610 166 600 146 Z" fill="#FF9F43"/>`,
  'dino-cascade': () => `
    <path d="M452 340 C 446 296 458 246 484 222 C 506 202 548 204 568 226 C 584 254 584 304 576 340 Z" fill="#8F8F9A"/>
    <path d="M484 222 C 506 202 548 204 568 226 C 540 216 506 216 484 236 Z" fill="#A9A9B4"/>
    <path d="M498 214 C 496 262 494 304 488 346 L 542 346 C 536 304 534 262 532 214 Z" fill="#7FCDF5"/>
    <path d="M506 226 C 505 270 503 306 500 336 M516 220 L516 340 M526 226 C 527 270 529 306 532 336" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/>
    <ellipse cx="515" cy="350" rx="62" ry="13" fill="#7FCDF5"/>
    ${[[482, 344, 9], [498, 340, 8], [534, 340, 8], [550, 345, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" opacity=".85"/>`).join('')}`,
  'dino-palmier': () => `
    <path d="M700 352 C 706 300 696 250 712 200" stroke="#8B5E3C" stroke-width="18" fill="none" stroke-linecap="round"/>
    <path d="M700 330 l18 -4 M702 300 l16 -4 M704 270 l14 -4 M708 240 l12 -4" stroke="#6E4A2E" stroke-width="3"/>
    ${[[-150, '#5FA052'], [-110, '#4E9A4A'], [-60, '#5FA052'], [-20, '#4E9A4A'], [20, '#5FA052']]
      .map(([a, c]) => `<path transform="translate(712 200) rotate(${a})" d="M0 0 C 30 -18 70 -14 96 8 C 64 0 30 4 0 0 Z" fill="${c}"/>`).join('')}
    <circle cx="704" cy="208" r="8" fill="#8B5E3C"/><circle cx="718" cy="210" r="8" fill="#8B5E3C"/>`,
  'dino-fougeres': () => [[40, 420, 1, 0], [330, 432, 0.8, 1], [450, 426, 0.9, 0], [760, 430, 1.1, 1], [600, 440, 0.7, 0]]
    .map(([x, y, s, k]) => fougere(x, y, s, k ? '#3E8E4E' : '#5FB05A')).join(''),
  'dino-oeufs': () => `
    <ellipse cx="300" cy="404" rx="54" ry="16" fill="#B5823C"/>
    <path d="M250 400 C 270 412 330 412 350 400" stroke="#8B5E3C" stroke-width="4" fill="none"/>
    <ellipse cx="284" cy="388" rx="14" ry="18" fill="#FFF6E6"/><ellipse cx="314" cy="386" rx="14" ry="19" fill="#E6F4FF"/><ellipse cx="300" cy="380" rx="13" ry="17" fill="#FFE6F0"/>
    <circle cx="280" cy="384" r="3" fill="#7BC67E"/><circle cx="318" cy="380" r="3" fill="#FF9F43"/><circle cx="304" cy="374" r="2.5" fill="#B79CE8"/>`,
  'dino-fossile': () => `
    <ellipse cx="610" cy="418" rx="50" ry="14" fill="#C9A66B" opacity=".7"/>
    <path d="M576 414 L644 414" stroke="#FFF8EC" stroke-width="8" stroke-linecap="round"/>
    ${[586, 600, 614, 628].map((x) => `<path d="M${x} 414 q4 -12 0 -18 M${x} 414 q4 12 0 16" stroke="#FFF8EC" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
    <circle cx="650" cy="412" r="9" fill="#FFF8EC"/>`,
  'dino-libellules': () => libellule(330, 140, '#9FD8F5', 0) + libellule(540, 100, '#B9F5C9', 0.8) + libellule(640, 190, '#F5C9F0', 1.6),
};

export function jungleSVG(fond = 'jour', actifs = []) {
  const id = ++uid;
  const f = FONDS[fond] || FONDS.jour;
  const a = new Set(actifs);
  const dessin = (k) => (a.has(k) ? DESSINS[k]() : '');
  const astre = fond === 'nuit'
    ? `<circle cx="680" cy="80" r="38" fill="#FFF6C8"/><circle cx="696" cy="70" r="34" fill="${f.ciel[0]}"/>
       ${[[80, 60], [160, 120], [260, 50], [380, 90], [470, 40], [560, 120], [620, 30], [740, 150], [30, 150]].map(([x, y], i) => `<circle class="scintille" style="animation-delay:${i * 0.3}s" cx="${x}" cy="${y}" r="${i % 3 ? 2.5 : 3.5}" fill="#FFF"/>`).join('')}`
    : fond === 'coucher'
      ? `<circle cx="640" cy="250" r="80" fill="#FF7A4A" opacity=".9"/>`
      : `<circle cx="690" cy="80" r="40" fill="#FFD54A"/><circle cx="690" cy="80" r="54" fill="#FFD54A" opacity=".25"/>`;
  const nuageCouleur = fond === 'nuit' ? '#3A4184' : '#FFFFFF';
  return `<svg class="ecurie jungle" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Jungle">
    <defs><linearGradient id="cielj${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.ciel[0]}"/><stop offset="1" stop-color="${f.ciel[1]}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#cielj${id})"/>
    ${astre}
    ${nuage(330, 80, 0.8, nuageCouleur)}
    ${dessin('dino-arcenciel')}
    ${dessin('dino-volcan')}
    <path d="M0 300 C 120 250 220 290 340 262 C 460 236 600 280 800 250 L800 450 L0 450 Z" fill="${f.loin}"/>
    ${[[300, 284, 1], [430, 270, 0.8], [640, 276, 1.1], [790, 262, 1.2]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${f.feuille}">
      <circle cx="-26" cy="8" r="20"/><circle cx="0" cy="-6" r="28"/><circle cx="28" cy="8" r="20"/><rect x="-40" y="8" width="80" height="24"/></g>`).join('')}
    ${dessin('dino-cascade')}
    ${dessin('dino-palmier')}
    <g>
      <path d="M0 360 L0 190 C 30 150 90 136 150 150 C 210 162 250 200 262 250 L270 360 Z" fill="#9C8B7A"/>
      <path d="M0 190 C 30 150 90 136 150 150 C 120 160 60 170 0 214 Z" fill="#B3A393"/>
      <path d="M58 352 L58 280 C 58 236 168 236 168 280 L168 352 Z" fill="#4A3B33"/>
      <path d="M40 160 C 60 138 110 134 140 146" stroke="${f.feuille}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="200" cy="200" r="6" fill="#8A7A6A"/><circle cx="30" cy="250" r="8" fill="#8A7A6A"/>
    </g>
    <path d="M0 340 C 200 322 500 346 800 326 L800 450 L0 450 Z" fill="${f.sol}"/>
    ${dessin('dino-fougeres')}${dessin('dino-oeufs')}${dessin('dino-fossile')}${dessin('dino-libellules')}
  </svg>`;
}

export default {
  id: 'dino',
  nom: 'Dinosaure',
  ton: 'ton dinosaure',
  le: 'le dinosaure',
  il: 'il',
  icone: '🦕',
  friandise: { une: 'feuille', des: 'feuilles', icone: '🍃' },

  couleurs: [
    {
      // Le type de dinosaure : gratuit, au choix à la création, et changeable à tout moment dans la boutique.
      id: 'type', nom: 'Type', icone: '🦖', titre: 'Type de dinosaure', prefixe: 'dino-type-', vignettes: true,
      options: Object.fromEntries(Object.entries(TYPES).map(([k, v]) => [k, { nom: v.nom }])),
      gratuites: Object.keys(TYPES),
      prix: () => 0,
    },
    {
      id: 'peau', nom: 'Peau', icone: '🎨', titre: 'Couleur du dinosaure', prefixe: 'dino-peau-',
      options: Object.fromEntries(Object.entries(PEAUX).map(([k, v]) => [k, { nom: v.nom, c: v.corps }])),
      gratuites: ['vert', 'bleu', 'orange', 'violet'],
      prix: (k) => (k === 'dore' || k === 'nuit' ? 25 : 20),
    },
    {
      // Plaques du stégosaure, pics, collerette du tricératops, ailes du ptérodactyle, plumes du raptor…
      id: 'plaques', nom: 'Motifs', icone: '🔺', titre: 'Couleur des motifs', prefixe: 'dino-plaques-',
      options: Object.fromEntries(Object.entries(PLAQUES).map(([k, v]) => [k, { nom: v.nom, c: v.c || ARC[0] }])),
      gratuites: ['jaune', 'orange', 'vert', 'blanc'],
      prix: (k) => (k === 'arcenciel' ? 35 : 15),
    },
  ],
  apparenceDefaut: { type: 'stego', peau: 'vert', plaques: 'jaune' },

  evolutions: [
    {
      id: 'crete', seuil: 5, nom: 'Crête colorée',
      proposition: 'Tu veux une <b>crête colorée</b> sur la tête de ton dinosaure ?',
      resultat: 'Ton dinosaure a maintenant une <b>crête colorée</b> !',
    },
    {
      id: 'etincelles', seuil: 10, nom: 'Souffle d’étincelles',
      proposition: 'Tu veux que ton dinosaure crache des <b>étincelles</b> magiques ?',
      resultat: 'Ton dinosaure crache maintenant des <b>étincelles</b> !',
    },
  ],
  titre: ({ crete, etincelles } = {}, { type } = {}) => {
    const nom = TYPES[type]?.nom || 'Dinosaure';
    return crete && etincelles ? `${nom} des étoiles` : crete ? `${nom} à crête` : etincelles ? `${nom} étincelant` : nom;
  },
  projectile: ({ etincelles } = {}) => (etincelles ? '🌟' : '🍃'),

  emplacements: ['tete', 'dos', 'cou'],
  dessiner: (o = {}) => dinoSVG(o),

  habitat: {
    nom: 'Jungle',
    dans: 'dans sa grotte',
    icone: '🌴',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'dino-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      { id: 'dino-fond-coucher', fond: 'coucher', nom: FONDS.coucher.nom, prix: 15 },
      { id: 'dino-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 20 },
      { id: 'dino-fougeres', nom: 'Fougères', prix: 8 },
      { id: 'dino-oeufs', nom: 'Nid d’œufs', prix: 10 },
      { id: 'dino-fossile', nom: 'Fossile', prix: 10 },
      { id: 'dino-libellules', nom: 'Libellules', prix: 12 },
      { id: 'dino-palmier', nom: 'Palmier', prix: 15 },
      { id: 'dino-cascade', nom: 'Cascade', prix: 18 },
      { id: 'dino-volcan', nom: 'Volcan', prix: 22 },
      { id: 'dino-arcenciel', nom: 'Arc-en-ciel', prix: 25 },
    ],
    dessiner: jungleSVG,
  },

  amis: [
    { id: 'bebe-dino', nom: 'Pistache le bébé T-rex', apparence: { type: 'trex', peau: 'vert', plaques: 'orange' } },
  ],
};
