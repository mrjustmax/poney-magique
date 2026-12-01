// L'espèce « poney » : le poney (qui devient licorne, puis licorne ailée), ses couleurs, ses amis et son écurie.
// Vue de profil, tourné vers la droite (vers les monstres). Voir especes.js pour le format d'une espèce.
import { accessoireSVG } from './accessoires.js';
import { ecurieSVG, FONDS, DECORS } from './ecurie.js';

let uid = 0;

export const ROBES = {
  alezan:   { nom: 'Alezan',      corps: '#C8794A', ombre: '#A55F36', museau: '#E9B48E' },
  blanc:    { nom: 'Blanc',       corps: '#F8F5FB', ombre: '#D9D3E3', museau: '#FFE6EE' },
  gris:     { nom: 'Gris pommelé', corps: '#BCC1CB', ombre: '#979DA9', museau: '#DDE0E6', taches: '#D8DCE3' },
  noir:     { nom: 'Noir',        corps: '#3E3745', ombre: '#2B2531', museau: '#5D5464' },
  palomino: { nom: 'Doré',        corps: '#E9C26A', ombre: '#C9A04A', museau: '#F6E0A8' },
  rose:     { nom: 'Rose',        corps: '#F6B8CF', ombre: '#DE94B1', museau: '#FCD9E6' },
  ciel:     { nom: 'Bleu ciel',   corps: '#A9D4F5', ombre: '#84B5DD', museau: '#D3EAFB' },
  violet:   { nom: 'Lilas',       corps: '#C7ABEE', ombre: '#A688D5', museau: '#E3D5F8' },
};

export const CRINIERES = {
  blonde:    { nom: 'Blonde',      c: '#F5D77A' },
  brune:     { nom: 'Brune',       c: '#6B4A3A' },
  noire:     { nom: 'Noire',       c: '#2B2530' },
  blanche:   { nom: 'Blanche',     c: '#FFFFFF' },
  rose:      { nom: 'Rose',        c: '#FF7FB0' },
  violette:  { nom: 'Violette',    c: '#9B6BE0' },
  bleue:     { nom: 'Bleue',       c: '#4FA3E2' },
  arcenciel: { nom: 'Arc-en-ciel', arc: true },
};

const ARC = ['#FF6B6B', '#FFB347', '#FFE066', '#7BD389', '#5DADE2', '#9B7BE0'];

function aile(x, y, fill, trait) {
  return `<g transform="translate(${x} ${y}) scale(.72) rotate(-12)"><path d="M0 0 C -30 -18 -46 -54 -36 -84 C -26 -64 -16 -56 -6 -52 C -12 -70 -10 -88 2 -100 C 8 -78 12 -62 14 -50 C 20 -64 30 -72 44 -76 C 42 -48 28 -18 0 0 Z"
    fill="${fill}" stroke="${trait}" stroke-width="3" stroke-linejoin="round"/></g>`;
}

/**
 * Dessine le poney.
 * robe, criniere : ids ; corne, ailes : booléens (évolution) ; tete, dos, cou : ids d'accessoires ou null.
 */
export function poneySVG({ robe = 'alezan', criniere = 'blonde', corne = false, ailes = false, tete = null, dos = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  const id = ++uid;
  const r = ROBES[robe] || ROBES.alezan;
  const cr = CRINIERES[criniere] || CRINIERES.blonde;
  const crin = cr.arc ? `url(#crin${id})` : cr.c;
  const traitCrin = criniere === 'blanche' ? 'stroke="#E2DCEB" stroke-width="2"' : '';

  const jambe = (x, y0, fill, sabot) =>
    `<rect x="${x}" y="${y0}" width="17" height="${206 - y0}" rx="7" fill="${fill}"/><rect x="${x - 1}" y="200" width="19" height="12" rx="4" fill="${sabot}"/>`;
  const touffes = [[160, 58, 14], [152, 73, 14], [146, 89, 14], [140, 104, 13], [133, 118, 11]]
    .map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${crin}" ${traitCrin}/>`).join('');
  const taches = r.taches ? [[92, 136, 7], [120, 150, 6], [78, 156, 5], [134, 136, 5], [104, 160, 4]].map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${r.taches}"/>`).join('') : '';
  const oeil = humeur === 'joie'
    ? `<path d="M176 78 q8 -10 16 0" stroke="#2B1D14" stroke-width="4" fill="none" stroke-linecap="round"/>`
    : humeur === 'dodo'
      ? `<path d="M176 76 q8 7 16 0" stroke="#2B1D14" stroke-width="4" fill="none" stroke-linecap="round"/>
         <path d="M178 82 l-3 4 M184 84 l0 5 M190 82 l3 4" stroke="#2B1D14" stroke-width="2" stroke-linecap="round"/>
         <g class="zzz" fill="#8E6CCB" font-family="system-ui, sans-serif" font-weight="900">
           <text x="200" y="46" font-size="15">z</text><text x="210" y="30" font-size="19">z</text><text x="219" y="12" font-size="24">Z</text></g>`
      : `<g class="oeil"><ellipse cx="184" cy="76" rx="9" ry="11" fill="#2B1D14"/><circle cx="187" cy="71" r="3.6" fill="#FFF"/><circle cx="181" cy="81" r="1.6" fill="#FFF"/></g>
       <path d="M191 67 l6 -5 M193 72 l7 -2" stroke="#2B1D14" stroke-width="2.5" stroke-linecap="round"/>`;

  return `<svg class="poney espece-poney ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Poney">
    ${cr.arc ? `<defs><linearGradient id="crin${id}" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="205">
      ${ARC.map((c, i) => `<stop offset="${(i / (ARC.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>` : ''}
    <ellipse cx="118" cy="214" rx="78" ry="7" fill="#00000022"/>
    ${ailes ? aile(104, 114, '#ECEAF7', '#C9B8F0') : ''}
    <path d="M58 132 C 30 126 18 160 26 194 C 34 178 40 170 50 162 C 44 180 48 198 58 206 C 60 182 62 162 64 146 Z" fill="${crin}" ${traitCrin}/>
    ${jambe(96, 160, r.ombre, '#5A4036')}${jambe(146, 160, r.ombre, '#5A4036')}
    <ellipse cx="112" cy="146" rx="62" ry="38" fill="${r.corps}"/>
    ${taches}
    ${jambe(70, 160, r.corps, '#6B4A3A')}${jambe(160, 158, r.corps, '#6B4A3A')}
    <path d="M136 126 C 138 100 148 80 160 68 L192 86 C 182 100 174 120 170 140 Z" fill="${r.corps}"/>
    ${accessoireSVG('dos', dos)}
    <path d="M156 62 L158 32 L174 56 Z" fill="${r.corps}"/><path d="M160 56 L161 40 L169 55 Z" fill="#FFB3C7"/>
    <ellipse cx="182" cy="80" rx="36" ry="30" fill="${r.corps}"/>
    <ellipse cx="206" cy="96" rx="22" ry="17" fill="${r.museau}"/>
    <ellipse cx="216" cy="91" rx="3.2" ry="2.4" fill="${r.ombre}"/>
    <path d="M203 106 q8 5 15 -1" stroke="${r.ombre}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="196" cy="92" rx="7" ry="4" fill="#FF8FB1" opacity=".45"/>
    ${touffes}
    <path d="M168 54 C 180 48 192 54 190 66 C 184 61 176 61 170 66 Z" fill="${crin}" ${traitCrin}/>
    ${oeil}
    ${accessoireSVG('cou', cou)}
    ${accessoireSVG('tete', tete)}
    ${corne ? `<path d="M176 52 L192 8 L190 54 Z" fill="#FFE08A" stroke="#E8B84A" stroke-width="2" stroke-linejoin="round"/>
      <path d="M180 44 L191 40 M183 33 L191 30 M186 22 L191 20" stroke="#E8B84A" stroke-width="2.5" stroke-linecap="round"/>` : ''}
    ${ailes ? aile(94, 122, '#FFFFFF', '#C9B8F0') : ''}
  </svg>`;
}

export default {
  id: 'poney',
  nom: 'Poney',
  ton: 'ton poney',
  le: 'le poney',
  il: 'il',
  icone: '🐴',
  friandise: { une: 'carotte', des: 'carottes', icone: '🥕' },

  couleurs: [
    {
      id: 'robe', nom: 'Robe', icone: '🎨', titre: 'Couleur du poney', prefixe: 'robe-',
      options: Object.fromEntries(Object.entries(ROBES).map(([k, v]) => [k, { nom: v.nom, c: v.corps }])),
      gratuites: ['alezan', 'blanc', 'gris', 'noir'],
      prix: (k) => (k === 'palomino' ? 25 : 20),
    },
    {
      id: 'criniere', nom: 'Crinière', icone: '💇', titre: 'Couleur de la crinière', prefixe: 'crin-',
      options: Object.fromEntries(Object.entries(CRINIERES).map(([k, v]) => [k, { nom: v.nom, c: v.c || ARC[0] }])),
      gratuites: ['blonde', 'brune', 'noire', 'blanche'],
      prix: (k) => (k === 'arcenciel' ? 35 : 15),
    },
  ],
  apparenceDefaut: { robe: 'alezan', criniere: 'blonde' },

  evolutions: [
    {
      id: 'corne', seuil: 5, nom: 'Corne de licorne',
      proposition: 'Tu veux ajouter une <b>corne</b> à ton poney ? Il deviendra une licorne !',
      resultat: 'Ton poney est maintenant une <b>licorne</b> !',
    },
    {
      id: 'ailes', seuil: 10, nom: 'Ailes',
      proposition: 'Tu veux ajouter des <b>ailes</b> à ton poney ?',
      resultat: 'Ton poney a maintenant des <b>ailes</b> !',
    },
  ],
  titre: ({ corne, ailes } = {}) => (corne && ailes ? 'Licorne ailée' : corne ? 'Licorne' : ailes ? 'Pégase' : 'Poney'),
  projectile: ({ corne } = {}) => (corne ? '🌈' : '✨'),

  emplacements: ['tete', 'dos', 'cou'],
  dessiner: ({ evolution = {}, ...o } = {}) => poneySVG({ ...o, corne: !!evolution.corne, ailes: !!evolution.ailes }),

  habitat: {
    nom: 'Écurie',
    dans: 'dans l’écurie',
    icone: '🏡',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      ...DECORS,
    ],
    dessiner: ecurieSVG,
  },

  // Amis à gagner contre les chefs (dans l'ordre). Les autres espèces ajouteront leurs bébés à la suite.
  amis: [
    { id: 'poulain', nom: 'Caramel le poulain', apparence: { robe: 'alezan', criniere: 'brune' } },
    { id: 'shetland', nom: 'Pompon le shetland', apparence: { robe: 'noir', criniere: 'blanche' } },
    { id: 'pegase', nom: 'Plume le pégase', apparence: { robe: 'blanc', criniere: 'bleue' }, evolution: { ailes: true } },
    { id: 'arcenciel', nom: 'Iris la licorne arc-en-ciel', apparence: { robe: 'blanc', criniere: 'arcenciel' }, evolution: { corne: true } },
    { id: 'etoile', nom: 'Comète, cheval des étoiles', apparence: { robe: 'ciel', criniere: 'violette', dos: 'couv-etoiles' }, evolution: { corne: true, ailes: true } },
  ],
};
