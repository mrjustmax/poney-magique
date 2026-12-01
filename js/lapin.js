// L'espèce « lapin » : un lapin tout rond (oreilles droites, tombantes ou une de chaque) dont les oreilles deviennent
// magiques, puis qui gagne le super-saut. Il vit dans un potager, près de son terrier.
// Vue de profil, tourné vers la droite (même repère que le poney).
import { accessoireSVG, etoile } from './accessoires.js';
import { oeilSVG, REF, ancre } from './commun.js';

let uid = 0;

const PELAGES = {
  blanc:  { nom: 'Blanc',     c: '#FBF8FC', ombre: '#DCD6E4', ventre: '#FFFFFF', oreille: '#FFC2D1' },
  gris:   { nom: 'Gris',      c: '#B9BEC8', ombre: '#9399A5', ventre: '#E4E7EC', oreille: '#F4B4C6' },
  brun:   { nom: 'Brun',      c: '#B58A65', ombre: '#94694A', ventre: '#E9D3BC', oreille: '#F0AFC0' },
  creme:  { nom: 'Crème',     c: '#F1DDB8', ombre: '#D9BF8E', ventre: '#FFF6E6', oreille: '#FFC2D1' },
  noir:   { nom: 'Noir',      c: '#4A4252', ombre: '#332C3A', ventre: '#8E8898', oreille: '#E89AB2' },
  rose:   { nom: 'Rose',      c: '#F8C3D6', ombre: '#E29FB9', ventre: '#FFE6EF', oreille: '#FF8FB8' },
  bleu:   { nom: 'Bleu ciel', c: '#B5DBF7', ombre: '#8DBCE0', ventre: '#E6F3FD', oreille: '#FFC2D1' },
  lilas:  { nom: 'Lilas',     c: '#D2BDF2', ombre: '#B09AD9', ventre: '#F1E9FC', oreille: '#FFC2D1' },
};

const OREILLES = {
  droites:   { nom: 'Droites' },
  tombantes: { nom: 'Tombantes' },
  mixte:     { nom: 'Une de chaque' },
};

/** Oreille dressée (ellipse inclinée) ou tombante ; renvoie aussi la position du bout de l'oreille. */
function oreille(cx, cy, rx, ry, angle, p, bas = false) {
  // Le point (0, ∓ry) tourné de `angle` autour du centre de l'oreille.
  const t = (angle * Math.PI) / 180;
  const d = ry * 0.9;
  const bout = bas ? [cx - d * Math.sin(t), cy + d * Math.cos(t)] : [cx + d * Math.sin(t), cy - d * Math.cos(t)];
  return {
    svg: `<g transform="rotate(${angle} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${p.c}" stroke="${p.ombre}" stroke-width="2"/>
      <ellipse cx="${cx}" cy="${cy + (bas ? 4 : -4)}" rx="${rx * 0.5}" ry="${ry * 0.72}" fill="${p.oreille}"/></g>`,
    bout: bout.map((v) => Math.round(v)),
  };
}

const ANCRES = { tete: ancre(182, 104, 0.9, 0, REF.tete), cou: ancre(162, 138, 0.85, 0, REF.cou), dos: ancre(108, 150, 0.95, 0, REF.dos) };

/**
 * Dessine le lapin.
 * pelage, oreilles : ids ; evolution : { etoiles, saut } ; tete, dos, cou : ids d'accessoires ou null.
 */
export function lapinSVG({ pelage = 'blanc', oreilles = 'droites', evolution = {}, tete = null, dos = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  ++uid;
  const p = PELAGES[pelage] || PELAGES.blanc;
  const { etoiles = false, saut = false } = evolution;
  const arriereDroite = oreille(158, 52, 11, 32, -18, p);
  const avantDroite = oreille(184, 48, 12, 34, 8, p);
  const arriereTombante = oreille(150, 112, 11, 30, 28, p, true);
  const avantTombante = oreille(160, 120, 12, 32, 14, p, true);
  const [derriere, devant] = oreilles === 'tombantes' ? [[arriereTombante], [avantTombante]]
    : oreilles === 'mixte' ? [[arriereDroite], [avantTombante]]
      : [[arriereDroite, avantDroite], []];
  const bouts = [...derriere, ...devant].map((o) => o.bout);
  const moustache = pelage === 'noir' ? '#9A92A6' : '#7D6680';

  return `<svg class="poney espece-lapin ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Lapin">
    <ellipse cx="114" cy="214" rx="78" ry="7" fill="#00000022"/>
    ${saut ? `<path d="M40 150 q-16 10 -30 6 M36 172 q-18 6 -30 0 M44 192 q-14 6 -26 2" stroke="#8FC3EE" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>` : ''}
    <circle cx="60" cy="158" r="16" fill="${p.ventre}" stroke="${p.ombre}" stroke-width="2"/><circle cx="54" cy="152" r="6" fill="#FFFFFF" opacity=".7"/>
    ${derriere.map((o) => o.svg).join('')}
    <ellipse cx="110" cy="160" rx="54" ry="44" fill="${p.c}" stroke="${p.ombre}" stroke-width="2"/>
    <ellipse cx="132" cy="170" rx="28" ry="30" fill="${p.ventre}"/>
    <ellipse cx="88" cy="168" rx="30" ry="28" fill="${p.ombre}" opacity=".35"/>
    <ellipse cx="96" cy="200" rx="34" ry="11" fill="${p.c}"/><ellipse cx="96" cy="200" rx="34" ry="11" fill="none" stroke="${p.ombre}" stroke-width="2"/>
    ${saut ? `<g><path d="M66 196 C 52 182 40 184 36 190 C 46 190 52 196 58 202 Z" fill="#FFE9A8" stroke="#E8B84A" stroke-width="2"/>
      <path d="M62 202 C 48 194 38 198 36 204 C 46 202 52 206 58 208 Z" fill="#FFE9A8" stroke="#E8B84A" stroke-width="2"/></g>` : ''}
    <ellipse cx="150" cy="198" rx="13" ry="9" fill="${p.c}"/><ellipse cx="170" cy="200" rx="13" ry="8" fill="${p.c}"/>
    <path d="M144 202 l0 -5 M150 203 l0 -6 M164 204 l0 -5 M170 205 l0 -6" stroke="${p.ombre}" stroke-width="2" stroke-linecap="round"/>
    ${accessoireSVG('dos', dos, ANCRES.dos)}
    <circle cx="174" cy="104" r="35" fill="${p.c}" stroke="${p.ombre}" stroke-width="2"/>
    <ellipse cx="202" cy="118" rx="14" ry="10" fill="${p.ventre}"/>
    <path d="M206 108 L214 108 L210 114 Z" fill="#FF8FB1"/>
    <path d="M210 114 l0 5 q-4 4 -8 2 M210 119 q4 4 8 2" stroke="${p.ombre === '#332C3A' ? '#8E8898' : p.ombre}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <rect x="206" y="122" width="8" height="7" rx="2" fill="#FFFFFF" stroke="#E6DDF0" stroke-width="1"/>
    <ellipse cx="188" cy="120" rx="7" ry="4" fill="#FF8FB1" opacity=".45"/>
    <path d="M214 116 L238 110 M214 120 L238 122 M212 124 L234 132" stroke="${moustache}" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>
    ${oeilSVG(186, 98, 0.9, humeur)}
    ${devant.map((o) => o.svg).join('')}
    ${accessoireSVG('cou', cou, ANCRES.cou)}
    ${accessoireSVG('tete', tete, ANCRES.tete)}
    ${etoiles ? `<g class="etincelles">${bouts.map(([x, y]) => etoile(x, y, 9, '#FFD54A')).join('')}
      ${bouts.map(([x, y], i) => `<circle cx="${x + (i ? 10 : -10)}" cy="${y + 12}" r="2.5" fill="#FFFFFF"/><circle cx="${x + (i ? -8 : 8)}" cy="${y + 22}" r="2" fill="#FFE066"/>`).join('')}</g>` : ''}
  </svg>`;
}

// ---------- Le potager ----------

const FONDS = {
  jour:    { nom: 'Grand soleil',      ciel: ['#9ED8FF', '#EAF7FF'], colline: '#8ECF7A', sol: '#7FBF6A', terre: '#9B6B45' },
  coucher: { nom: 'Coucher de soleil', ciel: ['#FF9E7A', '#FFE3B8'], colline: '#A4BF72', sol: '#93B062', terre: '#8E6040' },
  nuit:    { nom: 'Nuit étoilée',      ciel: ['#22285E', '#4E56A6'], colline: '#3E6B5A', sol: '#2F5446', terre: '#5A3E2C' },
};

const nuage = (x, y, s, fill) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><circle cx="0" cy="0" r="26"/><circle cx="30" cy="-12" r="32"/><circle cx="62" cy="0" r="24"/><rect x="0" y="0" width="62" height="24"/></g>`;
const carotte = (x, y) => `<path d="M${x - 5} ${y} L${x + 5} ${y} L${x} ${y + 12} Z" fill="#FF9F43"/>
  ${[-24, 0, 24].map((a) => `<ellipse cx="${x}" cy="${y - 10}" rx="4" ry="11" fill="#5FB05A" transform="rotate(${a} ${x} ${y})"/>`).join('')}`;
const chou = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#8FD18A"/><circle cx="${x - 9}" cy="${y + 3}" r="11" fill="#6FBF6A"/><circle cx="${x + 9}" cy="${y + 3}" r="11" fill="#6FBF6A"/>
  <path d="M${x} ${y - 12} L${x} ${y + 10}" stroke="#B9E8B4" stroke-width="2"/>`;
const citrouille = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-12" cy="0" rx="14" ry="18" fill="#F08A2C"/><ellipse cx="12" cy="0" rx="14" ry="18" fill="#F08A2C"/>
  <ellipse cx="0" cy="0" rx="14" ry="20" fill="#FF9F43"/><rect x="-3" y="-26" width="6" height="10" rx="2" fill="#5FA052"/></g>`;
const tulipe = (x, y, c) => `<path d="M${x} ${y} L${x} ${y - 30}" stroke="#4E9A4A" stroke-width="3"/><ellipse cx="${x - 6}" cy="${y - 14}" rx="4" ry="9" fill="#5FB05A" transform="rotate(-30 ${x - 6} ${y - 14})"/>
  <path d="M${x - 9} ${y - 30} L${x - 9} ${y - 42} L${x - 4} ${y - 36} L${x} ${y - 44} L${x + 4} ${y - 36} L${x + 9} ${y - 42} L${x + 9} ${y - 30} C ${x + 9} ${y - 22} ${x - 9} ${y - 22} ${x - 9} ${y - 30} Z" fill="${c}"/>`;
const tournesol = (x, y, h) => `<path d="M${x} ${y} L${x} ${y - h}" stroke="#4E9A4A" stroke-width="5"/><ellipse cx="${x + 12}" cy="${y - h * 0.5}" rx="5" ry="12" fill="#5FB05A" transform="rotate(50 ${x + 12} ${y - h * 0.5})"/>
  ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="${x}" cy="${y - h - 16}" rx="5" ry="11" fill="#FFD54A" transform="rotate(${i * 30} ${x} ${y - h})"/>`).join('')}
  <circle cx="${x}" cy="${y - h}" r="11" fill="#8B5E3C"/>`;

const DESSINS = {
  'lapin-tournesols': () => tournesol(720, 352, 130) + tournesol(760, 352, 110) + tournesol(680, 352, 100),
  'lapin-epouvantail': () => `<path d="M590 352 L590 240" stroke="#8B5E3C" stroke-width="7"/><path d="M550 272 L630 272" stroke="#8B5E3C" stroke-width="6"/>
    <path d="M572 268 L608 268 L612 320 L568 320 Z" fill="#5DADE2"/><path d="M578 280 l8 8 M596 300 l8 8" stroke="#3F8CC0" stroke-width="3"/>
    <circle cx="590" cy="236" r="18" fill="#F5D77A"/><circle cx="584" cy="234" r="2.5" fill="#2B1D14"/><circle cx="596" cy="234" r="2.5" fill="#2B1D14"/>
    <path d="M582 242 q8 5 16 0" stroke="#2B1D14" stroke-width="2" fill="none"/>
    <path d="M566 222 L614 222 L604 200 L576 200 Z" fill="#B5784A"/><path d="M558 224 L622 224" stroke="#A0673A" stroke-width="6" stroke-linecap="round"/>
    <path d="M552 270 l-8 6 M628 270 l8 6" stroke="#F5D77A" stroke-width="4" stroke-linecap="round"/>`,
  'lapin-champignons': () => [[220, 286, 1], [250, 300, 0.7], [40, 330, 0.9]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-5" y="-4" width="10" height="16" rx="4" fill="#FFF3E0"/><path d="M-16 -2 C -16 -22 16 -22 16 -2 Z" fill="#E25B4F"/>
    <circle cx="-7" cy="-10" r="3" fill="#FFFFFF"/><circle cx="5" cy="-13" r="2.5" fill="#FFFFFF"/><circle cx="9" cy="-6" r="2" fill="#FFFFFF"/></g>`).join(''),
  'lapin-tulipes': () => [[270, 418, '#FF7FB0'], [292, 424, '#FFD54A'], [314, 416, '#E25B4F'], [336, 424, '#B07FE0'], [358, 418, '#FF7FB0']]
    .map(([x, y, c]) => tulipe(x, y, c)).join(''),
  'lapin-arrosoir': () => `<path d="M376 396 L376 424 L424 424 L424 396 Z" fill="#5DADE2"/><path d="M424 404 L452 386 L456 392 L428 412 Z" fill="#5DADE2"/>
    <ellipse cx="456" cy="388" rx="6" ry="9" fill="#3F8CC0" transform="rotate(-40 456 388)"/><path d="M380 396 C 380 374 420 374 420 396" stroke="#3F8CC0" stroke-width="5" fill="none"/>`,
  'lapin-carottes': () => [460, 500, 540, 580, 620, 660, 700, 740].map((x) => carotte(x, 376)).join(''),
  'lapin-choux': () => [470, 530, 590].map((x) => chou(x, 422)).join(''),
  'lapin-citrouilles': () => citrouille(680, 424) + citrouille(740, 430, 0.8),
};

export function potagerSVG(fond = 'jour', actifs = []) {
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
  return `<svg class="ecurie potager" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Potager">
    <defs><linearGradient id="cielp${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.ciel[0]}"/><stop offset="1" stop-color="${f.ciel[1]}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#cielp${id})"/>
    ${astre}
    ${nuage(380, 70, 0.8, nuageCouleur)}${nuage(120, 110, 0.6, nuageCouleur)}
    <path d="M300 320 C 420 270 560 280 800 262 L800 450 L300 450 Z" fill="${f.colline}" opacity=".7"/>
    ${dessin('lapin-tournesols')}${dessin('lapin-epouvantail')}
    <path d="M0 352 C 0 230 110 190 230 236 C 280 256 300 300 310 352 Z" fill="${f.colline}"/>
    <ellipse cx="130" cy="318" rx="62" ry="44" fill="${f.terre}"/>
    <ellipse cx="130" cy="322" rx="48" ry="36" fill="#3B2A22"/>
    <path d="M70 352 C 90 336 170 336 190 352 Z" fill="${f.terre}"/>
    ${dessin('lapin-champignons')}
    <path d="M0 340 C 200 322 500 346 800 326 L800 450 L0 450 Z" fill="${f.sol}"/>
    <path d="M430 360 L800 356 L800 450 L430 450 Z" fill="${f.terre}" opacity=".85"/>
    ${[386, 432].map((y) => `<path d="M440 ${y} L800 ${y - 2}" stroke="#7A5233" stroke-width="3" opacity=".5"/>`).join('')}
    ${dessin('lapin-tulipes')}${dessin('lapin-arrosoir')}${dessin('lapin-carottes')}${dessin('lapin-choux')}${dessin('lapin-citrouilles')}
  </svg>`;
}

export default {
  id: 'lapin',
  nom: 'Lapin',
  ton: 'ton lapin',
  le: 'le lapin',
  il: 'il',
  icone: '🐰',
  friandise: { une: 'carotte', des: 'carottes', icone: '🥕' },

  couleurs: [
    {
      id: 'pelage', nom: 'Pelage', icone: '🎨', titre: 'Couleur du lapin', prefixe: 'lapin-pelage-',
      options: Object.fromEntries(Object.entries(PELAGES).map(([k, v]) => [k, { nom: v.nom, c: v.c }])),
      gratuites: ['blanc', 'gris', 'brun', 'creme'],
      prix: (k) => (k === 'noir' ? 15 : 20),
    },
    {
      id: 'oreilles', nom: 'Oreilles', icone: '👂', titre: 'Oreilles', prefixe: 'lapin-oreilles-', vignettes: true,
      options: Object.fromEntries(Object.entries(OREILLES).map(([k, v]) => [k, { nom: v.nom }])),
      gratuites: Object.keys(OREILLES),
      prix: () => 0,
    },
  ],
  apparenceDefaut: { pelage: 'blanc', oreilles: 'droites' },

  evolutions: [
    {
      id: 'etoiles', seuil: 5, nom: 'Oreilles magiques',
      proposition: 'Tu veux que ton lapin ait des <b>oreilles magiques</b> ?',
      resultat: 'Ton lapin a maintenant des <b>oreilles magiques</b> !',
    },
    {
      id: 'saut', seuil: 10, nom: 'Super-saut',
      proposition: 'Tu veux que ton lapin apprenne le <b>super-saut</b> ?',
      resultat: 'Ton lapin sait maintenant faire le <b>super-saut</b> !',
    },
  ],
  titre: ({ etoiles, saut } = {}) => (etoiles && saut ? 'Super lapin' : etoiles ? 'Lapin magique' : saut ? 'Lapin sauteur' : 'Lapin'),
  projectile: ({ etoiles } = {}) => (etoiles ? '💫' : '🥕'),

  emplacements: ['tete', 'dos', 'cou'],
  dessiner: (o = {}) => lapinSVG(o),

  habitat: {
    nom: 'Potager',
    dans: 'dans son terrier',
    icone: '🥬',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'lapin-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      { id: 'lapin-fond-coucher', fond: 'coucher', nom: FONDS.coucher.nom, prix: 15 },
      { id: 'lapin-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 20 },
      { id: 'lapin-carottes', nom: 'Rang de carottes', prix: 8 },
      { id: 'lapin-choux', nom: 'Choux', prix: 8 },
      { id: 'lapin-tulipes', nom: 'Tulipes', prix: 10 },
      { id: 'lapin-arrosoir', nom: 'Arrosoir', prix: 10 },
      { id: 'lapin-champignons', nom: 'Champignons', prix: 12 },
      { id: 'lapin-citrouilles', nom: 'Citrouilles', prix: 15 },
      { id: 'lapin-tournesols', nom: 'Tournesols', prix: 18 },
      { id: 'lapin-epouvantail', nom: 'Épouvantail', prix: 22 },
    ],
    dessiner: potagerSVG,
  },

  amis: [
    { id: 'bebe-lapin', nom: 'Noisette le lapereau', apparence: { pelage: 'brun', oreilles: 'tombantes' } },
  ],
};
