// L'espèce « chien » : un chien (labrador, berger, dalmatien ou caniche) qui gagne un foulard de héros,
// puis une cape volante. Il vit dans un jardin avec sa niche. Vue de profil, tourné vers la droite (même repère que le poney).
import { accessoireSVG } from './accessoires.js';
import { oeilSVG, REF, ancre } from './commun.js';

let uid = 0;

const PELAGES = {
  fauve:  { nom: 'Fauve',     c: '#E3B06B', ombre: '#C48F4B', clair: '#F6DDB2' },
  marron: { nom: 'Marron',    c: '#9C6A44', ombre: '#7A4F30', clair: '#D9B48E' },
  noir:   { nom: 'Noir',      c: '#4A4252', ombre: '#332C3A', clair: '#8E8898' },
  blanc:  { nom: 'Blanc',     c: '#F8F5FB', ombre: '#D9D3E3', clair: '#FFFFFF' },
  gris:   { nom: 'Gris',      c: '#B3B8C2', ombre: '#8F95A1', clair: '#E1E4EA' },
  creme:  { nom: 'Crème',     c: '#F3DDB5', ombre: '#D9BE8C', clair: '#FFF3DE' },
  rose:   { nom: 'Rose',      c: '#F6B8CF', ombre: '#DE94B1', clair: '#FCE0EA' },
  bleu:   { nom: 'Bleu ciel', c: '#A9D4F5', ombre: '#84B5DD', clair: '#DCEEFC' },
};

const RACES = {
  labrador:  { nom: 'Labrador' },
  berger:    { nom: 'Berger' },
  dalmatien: { nom: 'Dalmatien' },
  caniche:   { nom: 'Caniche' },
};

const ANCRES = { tete: ancre(188, 88, 0.9, 0, REF.tete), cou: ancre(172, 126, 0.9, 0, REF.cou), dos: ancre(110, 152, 0.95, 0, REF.dos) };

const pompon = (x, y, r, c, trait) => `<g fill="${c}" stroke="${trait}" stroke-width="1.5">
  <circle cx="${x - r * 0.55}" cy="${y + r * 0.2}" r="${r * 0.7}"/><circle cx="${x + r * 0.55}" cy="${y + r * 0.2}" r="${r * 0.7}"/><circle cx="${x}" cy="${y - r * 0.35}" r="${r * 0.75}"/></g>`;

/**
 * Dessine le chien.
 * pelage, race : ids ; evolution : { foulard, cape } ; tete, dos, cou : ids d'accessoires ou null.
 */
export function chienSVG({ pelage = 'fauve', race = 'labrador', evolution = {}, tete = null, dos = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  ++uid;
  const p = PELAGES[pelage] || PELAGES.fauve;
  const { foulard = false, cape = false } = evolution;
  const caniche = race === 'caniche';
  const tache = pelage === 'noir' ? '#F8F5FB' : '#2B2530';
  const jambe = (x, y0, fill) => `<rect x="${x}" y="${y0}" width="19" height="${204 - y0}" rx="8" fill="${fill}"/>
    ${caniche ? pompon(x + 9.5, 198, 15, fill, p.ombre) : `<ellipse cx="${x + 11}" cy="204" rx="12" ry="6" fill="${fill}"/>`}`;
  const taches = race === 'dalmatien'
    ? [[86, 140, 6], [108, 130, 5], [130, 150, 7], [78, 160, 4], [150, 138, 4], [98, 162, 5], [172, 76, 4], [162, 130, 3.5]]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${tache}"/>`).join('')
    : race === 'berger' ? `<ellipse cx="104" cy="134" rx="42" ry="16" fill="${p.ombre}"/>` : '';
  const oreillesArriere = race === 'berger'
    ? `<path d="M156 72 L160 34 L178 62 Z" fill="${p.ombre}"/><path d="M174 62 L184 26 L196 62 Z" fill="${p.c}"/><path d="M178 58 L184 38 L191 58 Z" fill="#FFB3C7"/>`
    : caniche ? `${pompon(172, 60, 18, p.c, p.ombre)}${pompon(192, 58, 15, p.c, p.ombre)}` : '';
  const oreilleAvant = race === 'berger' ? ''
    : caniche ? `${pompon(160, 100, 16, p.c, p.ombre)}${pompon(158, 118, 14, p.c, p.ombre)}`
      : `<path d="M162 66 C 150 72 146 98 154 114 C 162 118 170 104 174 80 C 172 72 168 66 162 66 Z" fill="${race === 'dalmatien' ? tache : p.ombre}"/>`;

  return `<svg class="poney espece-chien ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Chien">
    <ellipse cx="116" cy="214" rx="80" ry="7" fill="#00000022"/>
    ${cape ? `<path d="M168 116 C 130 98 76 94 22 116 C 38 128 30 144 44 152 C 30 160 40 172 54 172 C 86 152 124 146 154 142 Z" fill="#E25B4F"/>
      <path d="M150 124 C 110 116 70 118 40 132" stroke="#C0392B" stroke-width="4" fill="none" stroke-linecap="round"/>` : ''}
    <path d="M62 142 C 44 130 40 110 48 92" stroke="${p.c}" stroke-width="13" fill="none" stroke-linecap="round"/>
    ${caniche ? pompon(48, 88, 18, p.c, p.ombre) : ''}
    ${jambe(90, 166, p.ombre)}${jambe(140, 166, p.ombre)}
    <ellipse cx="112" cy="150" rx="56" ry="32" fill="${p.c}"/>
    <ellipse cx="148" cy="158" rx="18" ry="18" fill="${p.clair}"/>
    ${taches}
    ${jambe(70, 168, p.c)}${jambe(154, 168, p.c)}
    <path d="M146 132 C 150 116 158 106 168 100 L190 116 C 180 124 172 136 170 152 Z" fill="${p.c}"/>
    ${accessoireSVG('dos', dos, ANCRES.dos)}
    ${oreillesArriere}
    <ellipse cx="182" cy="88" rx="30" ry="28" fill="${p.c}"/>
    <ellipse cx="208" cy="104" rx="21" ry="15" fill="${p.clair}"/>
    <ellipse cx="226" cy="97" rx="7.5" ry="6" fill="#2B1D14"/><ellipse cx="224" cy="95" rx="2.5" ry="1.8" fill="#FFFFFF88"/>
    <path d="M212 112 q7 6 15 -1" stroke="${p.ombre}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    ${humeur === 'joie' ? '<ellipse cx="219" cy="118" rx="5" ry="7" fill="#FF8FB1"/>' : ''}
    <ellipse cx="194" cy="106" rx="7" ry="4" fill="#FF8FB1" opacity=".45"/>
    ${oeilSVG(190, 84, 0.9, humeur)}
    ${oreilleAvant}
    ${foulard ? `<path d="M158 116 C 170 128 186 128 198 116 L196 126 L180 152 L164 128 Z" fill="#E25B4F"/>
      ${[[172, 130], [182, 136], [178, 144], [188, 126]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#FFFFFF"/>`).join('')}
      <circle cx="160" cy="118" r="5" fill="#C0392B"/>` : ''}
    ${cape ? '<circle cx="168" cy="118" r="6" fill="#F4C430" stroke="#C99A00" stroke-width="2"/>' : ''}
    ${accessoireSVG('cou', cou, ANCRES.cou)}
    ${accessoireSVG('tete', tete, ANCRES.tete)}
  </svg>`;
}

// ---------- Le jardin ----------

const FONDS = {
  jour:    { nom: 'Grand soleil',      ciel: ['#9ED8FF', '#EAF7FF'], colline: '#A8D990', sol: '#8CC77A', haie: '#5FA052' },
  coucher: { nom: 'Coucher de soleil', ciel: ['#FF9E7A', '#FFE3B8'], colline: '#B5C97E', sol: '#9DBB6C', haie: '#6E8E44' },
  nuit:    { nom: 'Nuit étoilée',      ciel: ['#22285E', '#4E56A6'], colline: '#3E6B5A', sol: '#2F5446', haie: '#24493A' },
};

const nuage = (x, y, s, fill) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><circle cx="0" cy="0" r="26"/><circle cx="30" cy="-12" r="32"/><circle cx="62" cy="0" r="24"/><rect x="0" y="0" width="62" height="24"/></g>`;
const balle = (x, y, c) => `<circle cx="${x}" cy="${y}" r="10" fill="${c}"/><path d="M${x - 9} ${y - 4} q9 8 18 0 M${x - 9} ${y + 4} q9 -8 18 0" stroke="#FFFFFF" stroke-width="2" fill="none"/>`;
const fleur = (x, y, c) => [0, 72, 144, 216, 288].map((a) => {
  const t = (a * Math.PI) / 180;
  return `<circle cx="${(x + 7 * Math.cos(t)).toFixed(1)}" cy="${(y + 7 * Math.sin(t)).toFixed(1)}" r="5.5" fill="${c}"/>`;
}).join('') + `<circle cx="${x}" cy="${y}" r="4.5" fill="#FFC93C"/>`;
const os = (x, y, s, c = '#FFF8EC') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" stroke="#E6D8C0" stroke-width="2">
  <rect x="-30" y="-7" width="60" height="14" rx="6"/><circle cx="-32" cy="-8" r="9"/><circle cx="-32" cy="8" r="9"/><circle cx="32" cy="-8" r="9"/><circle cx="32" cy="8" r="9"/></g>`;

const DESSINS = {
  'chien-barriere': () => `<g stroke="#C9B79E" stroke-width="2">
    <rect x="250" y="292" width="550" height="10" rx="4" fill="#FFF8EC"/><rect x="250" y="316" width="550" height="10" rx="4" fill="#FFF8EC"/>
    ${Array.from({ length: 12 }, (_, i) => 260 + i * 46).map((x) => `<path d="M${x} 340 L${x} 284 L${x + 8} 274 L${x + 16} 284 L${x + 16} 340 Z" fill="#FFF8EC"/>`).join('')}</g>`,
  'chien-arbre': () => `<rect x="696" y="190" width="28" height="160" rx="8" fill="#8B5E3C"/>
    <circle cx="710" cy="170" r="66" fill="#5FA052"/><circle cx="660" cy="206" r="44" fill="#5FA052"/><circle cx="760" cy="206" r="44" fill="#5FA052"/>
    <path d="M664 214 L664 280" stroke="#6E4A2E" stroke-width="3"/><ellipse cx="664" cy="292" rx="18" ry="12" fill="none" stroke="#3B2A22" stroke-width="7"/>`,
  'chien-parcours': () => `<g>
    <rect x="452" y="296" width="8" height="52" fill="#FFFFFF"/><rect x="540" y="296" width="8" height="52" fill="#FFFFFF"/>
    <rect x="452" y="316" width="96" height="8" rx="4" fill="#E25B4F"/><rect x="452" y="300" width="96" height="6" rx="3" fill="#FFD54A"/>
    <circle cx="610" cy="314" r="28" fill="none" stroke="#5DADE2" stroke-width="8"/><rect x="606" y="342" width="8" height="10" fill="#FFFFFF"/></g>`,
  'chien-fleurs': () => [[300, 420, '#FF7FB0'], [330, 432, '#FFFFFF'], [520, 426, '#B07FE0'], [560, 436, '#FF7FB0'], [760, 424, '#FFD54A'], [730, 436, '#FFFFFF']]
    .map(([x, y, c]) => `<path d="M${x} ${y} l0 16" stroke="#4E8F41" stroke-width="3"/>${fleur(x, y, c)}`).join(''),
  'chien-piscine': () => `<ellipse cx="640" cy="404" rx="80" ry="24" fill="#FF9EBB"/><ellipse cx="640" cy="400" rx="66" ry="16" fill="#7FCDF5"/>
    <path d="M600 398 q10 -6 20 0 q10 6 20 0 q10 -6 20 0" stroke="#FFFFFF" stroke-width="3" fill="none"/>${balle(668, 396, '#FFD54A')}`,
  'chien-os': () => os(470, 418, 1),
  'chien-gamelle': () => `<path d="M236 402 L300 402 L292 424 L244 424 Z" fill="#E25B4F"/><ellipse cx="268" cy="402" rx="32" ry="7" fill="#C0392B"/>
    ${[[256, 400], [266, 398], [276, 400], [262, 403], [272, 403]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#A0673A"/>`).join('')}
    <text x="252" y="419" font-size="11" font-family="system-ui, sans-serif" font-weight="900" fill="#FFFFFF">♥</text>`,
  'chien-balles': () => balle(380, 412, '#C9E55A') + balle(410, 430, '#FF7FB0') + balle(580, 432, '#5DADE2'),
};

export function jardinSVG(fond = 'jour', actifs = []) {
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
  return `<svg class="ecurie jardin" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Jardin">
    <defs><linearGradient id="cielc${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.ciel[0]}"/><stop offset="1" stop-color="${f.ciel[1]}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#cielc${id})"/>
    ${astre}
    ${nuage(140, 90, 0.9, nuageCouleur)}${nuage(430, 60, 0.7, nuageCouleur)}
    <path d="M0 290 C 160 240 330 280 480 256 C 620 236 720 266 800 250 L800 450 L0 450 Z" fill="${f.colline}"/>
    ${[[330, 300], [400, 296], [820, 290]].map(([x, y]) => `<g transform="translate(${x} ${y})" fill="${f.haie}"><circle cx="-22" cy="6" r="18"/><circle cx="0" cy="-4" r="24"/><circle cx="22" cy="6" r="18"/><rect x="-36" y="6" width="72" height="20"/></g>`).join('')}
    ${dessin('chien-arbre')}${dessin('chien-barriere')}${dessin('chien-parcours')}
    <path d="M0 340 C 200 322 500 346 800 326 L800 450 L0 450 Z" fill="${f.sol}"/>
    <g>
      <rect x="40" y="226" width="170" height="128" fill="#5DADE2"/>
      ${[250, 274, 298, 322].map((y) => `<path d="M40 ${y} L210 ${y}" stroke="#4A94C8" stroke-width="3"/>`).join('')}
      <path d="M22 236 L125 160 L228 236 Z" fill="#E25B4F"/><path d="M22 236 L125 160 L228 236" stroke="#C0392B" stroke-width="10" fill="none" stroke-linejoin="round"/>
      <path d="M86 354 L86 298 C 86 266 164 266 164 298 L164 354 Z" fill="#3B2A2A"/>
      <rect x="98" y="188" width="54" height="22" rx="6" fill="#FFF8EC" stroke="#C9B79E" stroke-width="2"/>
      ${os(125, 199, 0.32, '#E3B06B')}
    </g>
    ${dessin('chien-gamelle')}${dessin('chien-fleurs')}${dessin('chien-piscine')}${dessin('chien-os')}${dessin('chien-balles')}
  </svg>`;
}

export default {
  id: 'chien',
  nom: 'Chien',
  ton: 'ton chien',
  le: 'le chien',
  il: 'il',
  icone: '🐶',
  friandise: { une: 'os', des: 'os', icone: '🦴' },

  couleurs: [
    {
      id: 'race', nom: 'Style', icone: '🐕', titre: 'Style de chien', prefixe: 'chien-race-', vignettes: true,
      options: Object.fromEntries(Object.entries(RACES).map(([k, v]) => [k, { nom: v.nom }])),
      gratuites: Object.keys(RACES),
      prix: () => 0,
    },
    {
      id: 'pelage', nom: 'Pelage', icone: '🎨', titre: 'Couleur du chien', prefixe: 'chien-pelage-',
      options: Object.fromEntries(Object.entries(PELAGES).map(([k, v]) => [k, { nom: v.nom, c: v.c }])),
      gratuites: ['fauve', 'marron', 'noir', 'blanc'],
      prix: (k) => (k === 'gris' || k === 'creme' ? 15 : 20),
    },
  ],
  apparenceDefaut: { race: 'labrador', pelage: 'fauve' },

  evolutions: [
    {
      id: 'foulard', seuil: 5, nom: 'Foulard de héros',
      proposition: 'Tu veux offrir un <b>foulard de héros</b> à ton chien ?',
      resultat: 'Ton chien porte maintenant un <b>foulard de héros</b> !',
    },
    {
      id: 'cape', seuil: 10, nom: 'Cape volante',
      proposition: 'Tu veux offrir une <b>cape volante</b> à ton chien ?',
      resultat: 'Ton chien a maintenant une <b>cape volante</b> !',
    },
  ],
  titre: ({ foulard, cape } = {}) => (foulard && cape ? 'Super chien' : foulard ? 'Chien héros' : cape ? 'Chien volant' : 'Chien'),
  projectile: ({ foulard, cape } = {}) => (foulard || cape ? '💥' : '🦴'),

  emplacements: ['tete', 'dos', 'cou'],
  dessiner: (o = {}) => chienSVG(o),

  habitat: {
    nom: 'Jardin',
    dans: 'dans sa niche',
    icone: '🏠',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'chien-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      { id: 'chien-fond-coucher', fond: 'coucher', nom: FONDS.coucher.nom, prix: 15 },
      { id: 'chien-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 20 },
      { id: 'chien-balles', nom: 'Balles', prix: 8 },
      { id: 'chien-gamelle', nom: 'Gamelle', prix: 8 },
      { id: 'chien-fleurs', nom: 'Fleurs', prix: 10 },
      { id: 'chien-barriere', nom: 'Barrière', prix: 10 },
      { id: 'chien-os', nom: 'Os géant', prix: 12 },
      { id: 'chien-piscine', nom: 'Piscine', prix: 15 },
      { id: 'chien-arbre', nom: 'Arbre et balançoire', prix: 18 },
      { id: 'chien-parcours', nom: 'Parcours d’agilité', prix: 22 },
    ],
    dessiner: jardinSVG,
  },

  amis: [
    { id: 'bebe-chien', nom: 'Biscuit le chiot', apparence: { race: 'labrador', pelage: 'creme' } },
  ],
};
