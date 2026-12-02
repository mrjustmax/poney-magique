// L'espèce « âne » : un âne (de Provence ou du Poitou) dont les oreilles deviennent étoilées, puis dont
// la crinière devient arc-en-ciel. Il vit en Provence, dans sa petite étable au pied du moulin.
// Vue de profil, tourné vers la droite (même repère que le poney).
import { accessoireSVG, etoile } from './accessoires.js';
import { oeilSVG, REF, ancre, degradeArc } from './commun.js';

let uid = 0;

const PELAGES = {
  gris:   { nom: 'Gris',        c: '#9C9AA0', ombre: '#77757C', crin: '#4A4650' },
  cendre: { nom: 'Gris clair',  c: '#C4C2C8', ombre: '#9E9CA4', crin: '#5E5A64' },
  brun:   { nom: 'Brun',        c: '#8E6448', ombre: '#6E4A34', crin: '#3E2A20' },
  noir:   { nom: 'Noir',        c: '#4E4650', ombre: '#36303A', crin: '#1E1A22' },
  creme:  { nom: 'Crème',       c: '#E6D3B0', ombre: '#C8B28C', crin: '#8E6A48' },
  rose:   { nom: 'Rose',        c: '#E8A9C2', ombre: '#CC88A2', crin: '#9A4E74' },
  lilas:  { nom: 'Lilas',       c: '#B8A4DC', ombre: '#9884C0', crin: '#5E4A8A' },
  ciel:   { nom: 'Bleu ciel',   c: '#9CC8E8', ombre: '#7AA8CC', crin: '#3E6A9A' },
};
const BLANC = '#F4F1EC';

const RACES = {
  provence: { nom: 'Âne de Provence' },
  poitou:   { nom: 'Baudet du Poitou' },
};

const ANCRES = { tete: ancre(186, 84, 0.9, 0, REF.tete), cou: ancre(160, 128, 1, 0, REF.cou), dos: ancre(112, 136, 1, 0, REF.dos) };

/**
 * Dessine l'âne.
 * race, pelage : ids ; evolution : { etoiles, arcenciel } ; tete, dos, cou : ids d'accessoires ou null.
 */
export function aneSVG({ race = 'provence', pelage = 'gris', evolution = {}, tete = null, dos = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  const id = ++uid;
  const p = PELAGES[pelage] || PELAGES.gris;
  const { etoiles = false, arcenciel = false } = evolution;
  const poitou = race === 'poitou';
  const crin = arcenciel ? `url(#crina${id})` : p.crin;
  const jambe = (x, y0, fill) => `<rect x="${x}" y="${y0}" width="16" height="${206 - y0}" rx="7" fill="${fill}"/>
    <rect x="${x - 1}" y="200" width="18" height="12" rx="4" fill="#4A3A36"/>`;
  // Les poils longs et bouclés du baudet du Poitou.
  const boucles = (pts, c) => pts.map(([x, y]) => `<path d="M${x} ${y} q5 8 0 14 q-5 6 0 12" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('');

  return `<svg class="poney espece-ane ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Âne">
    ${arcenciel ? `<defs>${degradeArc(`crina${id}`, 20, 200)}</defs>` : ''}
    <ellipse cx="118" cy="214" rx="78" ry="7" fill="#00000022"/>
    <path d="M56 132 C 44 150 40 168 42 184" stroke="${p.c}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M42 178 C 32 186 32 202 40 210 C 48 202 52 190 46 178 Z" fill="${crin}"/>
    ${jambe(96, 160, p.ombre)}${jambe(144, 160, p.ombre)}
    <ellipse cx="112" cy="146" rx="60" ry="36" fill="${p.c}"/>
    ${poitou ? boucles([[66, 130], [84, 140], [102, 128], [120, 142], [138, 130], [80, 162], [112, 164], [146, 156]], p.ombre)
      : `<path d="M70 166 C 96 180 132 180 160 166" stroke="${BLANC}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/>
         <path d="M64 116 C 100 108 130 108 156 112 M150 112 C 152 126 150 140 146 152" stroke="${p.crin}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>`}
    ${jambe(70, 160, p.c)}${jambe(158, 158, p.c)}
    ${poitou ? boucles([[74, 176], [162, 174], [100, 176], [148, 176]], p.ombre) : ''}
    <path d="M136 126 C 138 100 148 80 160 68 L190 86 C 180 100 172 120 170 140 Z" fill="${p.c}"/>
    ${accessoireSVG('dos', dos, ANCRES.dos)}
    <path d="M139 112 C 144 92 152 78 164 64" stroke="${crin}" stroke-width="12" fill="none" stroke-dasharray="4 2"/>
    <path d="M160 62 C 150 44 140 24 134 6 C 150 10 170 34 178 54 Z" fill="${p.ombre}"/>
    <path d="M172 58 C 168 40 164 20 164 2 C 180 6 194 32 196 56 Z" fill="${p.c}"/>
    <path d="M177 52 C 174 38 171 24 170 12 C 180 18 188 36 190 52 Z" fill="#FFB3C7"/>
    <path d="M164 2 C 168 3 173 5 176 9 L166 12 Z" fill="${p.crin}"/>
    ${etoiles ? `<circle cx="166" cy="2" r="12" fill="#FFE27A" opacity=".45"/><circle cx="136" cy="8" r="10" fill="#FFE27A" opacity=".45"/>
      <g class="etincelles">${etoile(166, 2, 9, '#FFD54A')}${etoile(136, 8, 7, '#FFD54A')}${etoile(200, 20, 4, '#FFD54A')}${etoile(120, 26, 3.5, '#FFD54A')}</g>` : ''}
    <ellipse cx="182" cy="82" rx="30" ry="26" fill="${p.c}"/>
    ${poitou ? `<path d="M164 64 C 170 52 186 52 194 62 C 188 60 186 66 190 72 C 182 66 176 70 176 76 C 172 70 166 70 164 64 Z" fill="${crin}"/>` : `<circle cx="186" cy="78" r="13" fill="${BLANC}" opacity=".7"/>`}
    <ellipse cx="208" cy="98" rx="22" ry="17" fill="${poitou ? p.ombre : BLANC}"/>
    <ellipse cx="220" cy="92" rx="3.2" ry="2.4" fill="#4A3A36"/>
    <path d="M205 108 q8 5 15 -1" stroke="#4A3A36" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="196" cy="94" rx="7" ry="4" fill="#FF8FB1" opacity=".45"/>
    ${oeilSVG(186, 78, 0.85, humeur)}
    ${accessoireSVG('cou', cou, ANCRES.cou)}
    ${accessoireSVG('tete', tete, ANCRES.tete)}
  </svg>`;
}

// ---------- La Provence et son moulin ----------

const FONDS = {
  jour:    { nom: 'Été en Provence', ciel: ['#9FD6FA', '#EAF7FF'], sol: '#B7C46A', solOmbre: '#9CAA52', loin: '#C9B98A', pierre: '#E8DCC4' },
  coucher: { nom: 'Soleil couchant', ciel: ['#FFA07A', '#FFE0B8'], sol: '#B0A85E', solOmbre: '#968E4C', loin: '#C99A7A', pierre: '#E8C8AE' },
  nuit:    { nom: 'Nuit étoilée',    ciel: ['#1F2A5C', '#46508F'], sol: '#566040', solOmbre: '#464E34', loin: '#4A4A6A', pierre: '#8A86A0' },
};

const tournesol = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V60" stroke="#5E9A44" stroke-width="5"/><path d="M0 30 q-14 -4 -18 6 q12 4 18 -6 Z" fill="#6FB04C"/>
  ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="0" cy="-16" rx="5" ry="10" fill="#FFC928" transform="rotate(${i * 30})"/>`).join('')}<circle cx="0" cy="0" r="10" fill="#7A4F2A"/></g>`;
const poule = (x, y, c) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="14" ry="11" fill="${c}"/><circle cx="12" cy="-10" r="7" fill="${c}"/>
  <path d="M10 -18 l3 -5 l3 5 Z" fill="#E25B4F"/><path d="M19 -10 l6 2 l-6 2 Z" fill="#F4A340"/><circle cx="14" cy="-11" r="1.5" fill="#2B1D14"/>
  <path d="M-4 10 v6 M4 10 v6" stroke="#F4A340" stroke-width="2"/><path d="M-14 -4 q-8 -6 -6 -14 q6 4 8 10 Z" fill="${c}"/></g>`;

const DESSINS = {
  'ane-lavande': (f) => `${[0, 1, 2, 3].map((i) => `<path d="M${430 + i * 10} ${300 + i * 14} L800 ${292 + i * 16}" stroke="#9B7BE0" stroke-width="9" stroke-linecap="round"/>`).join('')}
    <path d="M430 296 L800 286 L800 352 L470 352 Z" fill="${f.sol}" opacity=".25"/>`,
  'ane-tournesols': () => tournesol(600, 360, 1) + tournesol(640, 372, 0.9) + tournesol(680, 358, 1.05) + tournesol(722, 370, 0.95),
  'ane-charrette': () => `<g transform="translate(520 380)"><path d="M-60 -36 H40 L32 0 H-52 Z" fill="#B5793F"/><path d="M-56 -26 H36 M-54 -14 H34" stroke="#8B5A2B" stroke-width="3"/>
    <path d="M40 -20 L90 -6" stroke="#8B5A2B" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-30" cy="6" r="20" fill="none" stroke="#6A4228" stroke-width="5"/><path d="M-30 -14 V26 M-50 6 H-10 M-44 -8 L-16 20 M-44 20 L-16 -8" stroke="#6A4228" stroke-width="2.5"/>
    <path d="M-50 -40 q10 -14 24 -4 q8 -14 22 -2 q10 -10 22 2" fill="#E9C26A"/></g>`,
  'ane-poules': () => poule(330, 420, '#FFFFFF') + poule(372, 430, '#C47A45') + poule(700, 424, '#FFFFFF'),
  'ane-epouvantail': () => `<g transform="translate(560 220)"><path d="M0 0 V130 M-40 30 H40" stroke="#8B5E3C" stroke-width="6" stroke-linecap="round"/>
    <path d="M-26 22 H26 L30 76 H-30 Z" fill="#5FA8C8"/><rect x="-6" y="30" width="12" height="10" fill="#E25B4F"/><circle cx="0" cy="4" r="16" fill="#F4E3B8"/>
    <path d="M-24 -6 H24 L14 -12 L10 -28 H-10 L-14 -12 Z" fill="#B5793F"/><circle cx="-6" cy="4" r="2.5" fill="#2B1D14"/><circle cx="6" cy="4" r="2.5" fill="#2B1D14"/>
    <path d="M-6 12 q6 4 12 0" stroke="#2B1D14" stroke-width="2" fill="none"/><path d="M-40 30 l-8 6 M-40 30 l-8 -4 M40 30 l8 6 M40 30 l8 -4" stroke="#E9C26A" stroke-width="3"/></g>`,
  'ane-foin': () => `<g transform="translate(740 360)"><rect x="-44" y="-40" width="88" height="56" rx="10" fill="#E9C26A"/>
    <path d="M-44 -24 H44 M-44 0 H44" stroke="#C9A04A" stroke-width="3"/><path d="M-20 -40 V16 M20 -40 V16" stroke="#B5793F" stroke-width="4"/>
    <path d="M-40 -40 l-6 -8 M-20 -42 l-2 -10 M10 -42 l4 -10 M36 -40 l8 -8" stroke="#E9C26A" stroke-width="3" stroke-linecap="round"/></g>`,
  'ane-puits': (f) => `<g transform="translate(250 330)"><ellipse cx="0" cy="0" rx="40" ry="12" fill="#3B2A22"/><path d="M-40 0 V40 C -40 52 40 52 40 40 V0 C 40 12 -40 12 -40 0 Z" fill="${f.pierre}"/>
    <path d="M-40 20 C -20 28 20 28 40 20" stroke="#BFAF92" stroke-width="3" fill="none"/><path d="M-34 0 V-60 M34 0 V-60" stroke="#8B5E3C" stroke-width="6"/>
    <path d="M-46 -56 L0 -84 L46 -56 Z" fill="#C9553E"/><path d="M0 -60 V-20" stroke="#6A4228" stroke-width="2"/><rect x="-8" y="-22" width="16" height="14" rx="2" fill="#8B5E3C"/></g>`,
  'ane-cerfvolant': () => `<path d="M420 260 C 460 200 470 150 520 110" stroke="#6A6070" stroke-width="1.5" fill="none"/>
    <g transform="translate(520 92)"><g class="papillon"><path d="M0 -26 L20 0 L0 26 L-20 0 Z" fill="#FF6B6B"/><path d="M0 -26 L0 26 M-20 0 L20 0" stroke="#FFFFFF" stroke-width="2"/>
    <path d="M0 26 q-6 10 0 18 q6 8 0 16" stroke="#9B7BE0" stroke-width="3" fill="none"/></g></g>`,
};

export function provenceSVG(fond = 'jour', actifs = []) {
  const id = ++uid;
  const f = FONDS[fond] || FONDS.jour;
  const a = new Set(actifs);
  const dessin = (k) => (a.has(k) ? DESSINS[k](f) : '');
  const astre = fond === 'nuit'
    ? `<circle cx="680" cy="70" r="30" fill="#FFF6C8"/>${[[300, 50], [420, 90], [520, 40], [600, 120], [760, 40], [180, 70]].map(([x, y], i) => `<circle class="scintille" style="animation-delay:${i * 0.3}s" cx="${x}" cy="${y}" r="2.5" fill="#FFF"/>`).join('')}`
    : fond === 'coucher' ? '<circle cx="600" cy="230" r="66" fill="#FF8A5A" opacity=".85"/>' : '<circle cx="690" cy="72" r="38" fill="#FFD54A"/>';
  return `<svg class="ecurie provence" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Provence">
    <defs><linearGradient id="ciela${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.ciel[0]}"/><stop offset="1" stop-color="${f.ciel[1]}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#ciela${id})"/>
    ${astre}
    ${dessin('ane-cerfvolant')}
    <path d="M0 270 C 120 230 260 250 400 226 C 540 204 680 240 800 222 L800 450 L0 450 Z" fill="${f.loin}"/>
    <g transform="translate(330 150)">
      <path d="M-26 110 L-18 0 L18 0 L26 110 Z" fill="${f.pierre}"/><path d="M-22 4 C -20 -24 20 -24 22 4 Z" fill="#B5793F"/>
      <rect x="-7" y="70" width="14" height="40" rx="7" fill="#6A4A34"/><circle cx="0" cy="34" r="6" fill="#6A4A34"/>
      <g transform="translate(0 0)"><g class="tourne">${[0, 90, 180, 270].map((r) => `<g transform="rotate(${r})"><rect x="-3" y="-70" width="6" height="64" fill="#8B5E3C"/><rect x="3" y="-66" width="18" height="52" fill="#FFFFFF" stroke="#8B5E3C" stroke-width="2"/></g>`).join('')}
        <circle cx="0" cy="0" r="7" fill="#6A4A34"/></g></g>
    </g>
    ${dessin('ane-lavande')}${dessin('ane-epouvantail')}
    <path d="M0 340 C 200 324 500 348 800 330 L800 450 L0 450 Z" fill="${f.sol}"/>
    <g>
      <rect x="40" y="250" width="170" height="110" fill="${f.pierre}"/>
      ${[[52, 270], [96, 262], [150, 276], [70, 320], [180, 314], [120, 338]].map(([x, y]) => `<rect x="${x}" y="${y}" width="26" height="12" rx="4" fill="#00000012"/>`).join('')}
      <path d="M26 256 L125 206 L224 256 Z" fill="#C9553E"/><path d="M26 256 H224" stroke="#A8432F" stroke-width="6"/>
      <path d="M96 360 V300 C 96 284 154 284 154 300 V360 Z" fill="#6A4A34"/><path d="M125 290 V360" stroke="#4E3424" stroke-width="3"/>
      <rect x="168" y="282" width="26" height="26" fill="#5FA8C8"/><path d="M181 282 V308 M168 295 H194" stroke="#FFFFFF" stroke-width="3"/>
    </g>
    ${dessin('ane-puits')}${dessin('ane-charrette')}${dessin('ane-tournesols')}${dessin('ane-foin')}${dessin('ane-poules')}
  </svg>`;
}

export default {
  id: 'ane',
  nom: 'Âne',
  ton: 'ton âne',
  le: 'l’âne',
  il: 'il',
  icone: '🐴', // 🫏 (l'emoji âne) n'existe pas sous Android 12
  friandise: { une: 'pomme', des: 'pommes', icone: '🍎' },

  couleurs: [
    {
      id: 'race', nom: 'Race', icone: '🏷️', titre: 'Race de l’âne', prefixe: 'ane-race-', vignettes: true,
      options: Object.fromEntries(Object.entries(RACES).map(([k, v]) => [k, { nom: v.nom }])),
      gratuites: Object.keys(RACES),
      prix: () => 0,
    },
    {
      id: 'pelage', nom: 'Pelage', icone: '🎨', titre: 'Couleur de l’âne', prefixe: 'ane-pelage-',
      options: Object.fromEntries(Object.entries(PELAGES).map(([k, v]) => [k, { nom: v.nom, c: v.c }])),
      gratuites: ['gris', 'cendre', 'brun', 'noir'],
      prix: (k) => (k === 'creme' ? 15 : 20),
    },
  ],
  apparenceDefaut: { race: 'provence', pelage: 'gris' },

  evolutions: [
    {
      id: 'etoiles', seuil: 5, nom: 'Oreilles étoilées',
      proposition: 'Tu veux que les oreilles de ton âne brillent comme des <b>étoiles</b> ?',
      resultat: 'Les oreilles de ton âne brillent maintenant comme des <b>étoiles</b> !',
    },
    {
      id: 'arcenciel', seuil: 10, nom: 'Crinière arc-en-ciel',
      proposition: 'Tu veux offrir une <b>crinière arc-en-ciel</b> à ton âne ?',
      resultat: 'Ton âne a maintenant une <b>crinière arc-en-ciel</b> !',
    },
  ],
  titre: ({ etoiles, arcenciel } = {}) => (etoiles && arcenciel ? 'Âne merveilleux' : etoiles ? 'Âne étoilé' : arcenciel ? 'Âne arc-en-ciel' : 'Âne'),
  projectile: ({ etoiles } = {}) => (etoiles ? '⭐' : '🍎'),

  emplacements: ['tete', 'dos', 'cou'],
  dessiner: (o = {}) => aneSVG(o),

  habitat: {
    nom: 'Provence',
    dans: 'dans son étable',
    icone: '🌻',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'ane-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      { id: 'ane-fond-coucher', fond: 'coucher', nom: FONDS.coucher.nom, prix: 15 },
      { id: 'ane-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 20 },
      { id: 'ane-poules', nom: 'Poules', prix: 8 },
      { id: 'ane-tournesols', nom: 'Tournesols', prix: 8 },
      { id: 'ane-lavande', nom: 'Champ de lavande', prix: 10 },
      { id: 'ane-foin', nom: 'Botte de foin', prix: 10 },
      { id: 'ane-cerfvolant', nom: 'Cerf-volant', prix: 12 },
      { id: 'ane-epouvantail', nom: 'Épouvantail', prix: 15 },
      { id: 'ane-puits', nom: 'Puits', prix: 18 },
      { id: 'ane-charrette', nom: 'Charrette de foin', prix: 22 },
    ],
    dessiner: provenceSVG,
  },

  amis: [
    { id: 'bebe-ane', nom: 'Caramel l’ânon', apparence: { race: 'provence', pelage: 'brun' } },
  ],
};
