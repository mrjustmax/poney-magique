// L'espèce « renard » : un renard (classique, fennec ou polaire) dont la queue devient un feu follet,
// puis qui gagne un masque mystère. Il vit dans un sous-bois d'automne, dans sa tanière sous un grand arbre.
// Vue de profil, tourné vers la droite (même repère que le poney).
import { accessoireSVG, etoile } from './accessoires.js';
import { oeilSVG, REF, ancre } from './commun.js';

let uid = 0;

const PELAGES = {
  roux:   { nom: 'Roux',       c: '#E8833A', ombre: '#C4672A', clair: '#FFF6EC' },
  blanc:  { nom: 'Blanc',      c: '#F4F2F8', ombre: '#D4D0DE', clair: '#FFFFFF' },
  argent: { nom: 'Argenté',    c: '#9AA0AE', ombre: '#7A808E', clair: '#EEF0F4' },
  brun:   { nom: 'Brun',       c: '#9C6A44', ombre: '#7A4F30', clair: '#F2E3D2' },
  dore:   { nom: 'Doré',       c: '#E9C26A', ombre: '#C9A04A', clair: '#FFF6E0' },
  rose:   { nom: 'Rose',       c: '#F4A7C3', ombre: '#DA85A6', clair: '#FFF0F6' },
  violet: { nom: 'Violet',     c: '#B79CE8', ombre: '#9879CF', clair: '#F6F0FF' },
  nuit:   { nom: 'Bleu nuit',  c: '#4A5AA8', ombre: '#34418A', clair: '#DDE3FA' },
};

const STYLES = {
  classique: { nom: 'Classique' },
  fennec:    { nom: 'Fennec' },
  polaire:   { nom: 'Polaire' },
};

const ANCRES = { tete: ancre(190, 91, 0.85, 0, REF.tete), cou: ancre(174, 126, 0.85, 0, REF.cou), dos: ancre(112, 154, 0.9, 0, REF.dos) };

/**
 * Dessine le renard.
 * style, pelage : ids ; evolution : { feufollet, masque } ; tete, dos, cou : ids d'accessoires ou null.
 */
export function renardSVG({ style = 'classique', pelage = 'roux', evolution = {}, tete = null, dos = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  ++uid;
  const p = PELAGES[pelage] || PELAGES.roux;
  const { feufollet = false, masque = false } = evolution;
  const chaussette = style === 'classique' ? '#4A3A36' : null;
  const jambe = (x, y0, fill) => `<rect x="${x}" y="${y0}" width="16" height="${204 - y0}" rx="7" fill="${fill}"/>
    ${chaussette ? `<rect x="${x}" y="186" width="16" height="18" rx="7" fill="${chaussette}"/>` : ''}
    <ellipse cx="${x + 9}" cy="204" rx="11" ry="5" fill="${chaussette || fill}"/>`;
  const oreilles = style === 'fennec'
    ? `<path d="M164 76 L158 18 L188 66 Z" fill="${p.ombre}"/><path d="M168 70 L164 32 L182 64 Z" fill="#FFC2D1"/>
       <path d="M180 66 L196 12 L210 70 Z" fill="${p.c}"/><path d="M186 64 L196 26 L204 66 Z" fill="#FFC2D1"/>`
    : style === 'polaire'
      ? `<ellipse cx="170" cy="68" rx="10" ry="13" fill="${p.ombre}"/><ellipse cx="192" cy="64" rx="11" ry="14" fill="${p.c}"/><ellipse cx="192" cy="66" rx="6" ry="8" fill="#FFC2D1"/>`
      : `<path d="M166 74 L170 38 L188 68 Z" fill="${p.ombre}"/><path d="M182 68 L194 34 L206 70 Z" fill="${p.c}"/>
         <path d="M187 66 L194 44 L201 66 Z" fill="${p.clair}"/><path d="M190 42 L194 34 L198 42 Z" fill="#4A3A36"/>`;
  const boutQueue = feufollet
    ? `<g class="ampoule"><path d="M16 98 C 6 80 16 62 30 58 C 26 70 34 74 40 66 C 48 78 50 92 42 100 C 34 96 24 96 16 98 Z" fill="#7FD1E0"/>
       <path d="M22 94 C 18 82 24 72 32 68 C 32 76 38 78 42 74 C 44 84 42 92 38 96 C 32 94 26 94 22 94 Z" fill="#E6FBFF"/></g>
       ${[[36, 40, 6], [6, 60, 5], [58, 54, 4]].map(([x, y, r], i) => `<g class="scintille" style="animation-delay:${i * 0.4}s"><path d="M${x} ${y - r * 1.6} C ${x + r} ${y - r * 0.4} ${x + r} ${y + r * 0.6} ${x} ${y + r} C ${x - r} ${y + r * 0.6} ${x - r} ${y - r * 0.4} ${x} ${y - r * 1.6} Z" fill="#9FE3F0"/></g>`).join('')}`
    : `<path d="M18 86 C 26 66 50 70 52 92 C 44 90 30 88 18 96 Z" fill="${p.clair}"/>`;

  return `<svg class="poney espece-renard ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Renard">
    <ellipse cx="118" cy="214" rx="82" ry="7" fill="#00000022"/>
    <path d="M70 146 C 30 150 8 120 18 86 C 26 66 50 70 52 92 C 54 112 62 126 80 134 Z" fill="${p.c}"/>
    ${style === 'polaire' ? `<path d="M64 140 C 40 140 22 122 22 100" stroke="${p.ombre}" stroke-width="3" fill="none" opacity=".5"/>` : ''}
    ${boutQueue}
    ${jambe(92, 166, p.ombre)}${jambe(140, 166, p.ombre)}
    <ellipse cx="114" cy="150" rx="52" ry="28" fill="${p.c}"/>
    <ellipse cx="152" cy="156" rx="16" ry="18" fill="${p.clair}"/>
    ${jambe(74, 168, p.c)}${jambe(156, 168, p.c)}
    <path d="M148 134 C 152 118 160 108 170 102 L192 116 C 182 124 174 136 172 152 Z" fill="${p.c}"/>
    ${style === 'polaire' ? [[160, 120, 10], [170, 128, 9], [158, 136, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.clair}"/>`).join('') : ''}
    ${accessoireSVG('dos', dos, ANCRES.dos)}
    ${oreilles}
    <ellipse cx="184" cy="92" rx="28" ry="24" fill="${p.c}"/>
    <path d="M196 84 C 214 86 232 94 236 101 C 230 108 214 112 198 110 Z" fill="${p.c}"/>
    <path d="M178 102 C 196 112 220 110 235 103 C 226 116 204 122 186 116 Z" fill="${p.clair}"/>
    <circle cx="234" cy="101" r="4.5" fill="#2B1D14"/>
    <path d="M214 110 q6 3 12 -1" stroke="${p.ombre}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="200" cy="100" rx="6" ry="3.5" fill="#FF8FB1" opacity=".45"/>
    ${masque ? `<path d="M174 82 C 168 78 160 80 154 76 C 158 84 164 88 172 90 Z" fill="#2B2530"/><path d="M174 84 C 168 88 160 94 156 98" stroke="#2B2530" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M174 80 C 184 72 202 72 212 80 L210 96 C 202 92 186 92 176 96 Z" fill="#2B2530"/>
      <ellipse cx="192" cy="88" rx="10.5" ry="12" fill="${p.clair}"/>` : ''}
    ${oeilSVG(192, 88, 0.85, humeur)}
    ${masque ? `<g class="etincelles">${etoile(214, 72, 5, '#FFD54A')}${etoile(166, 70, 4, '#FFD54A')}</g>` : ''}
    ${accessoireSVG('cou', cou, ANCRES.cou)}
    ${accessoireSVG('tete', tete, ANCRES.tete)}
  </svg>`;
}

// ---------- Le sous-bois d'automne ----------

const FONDS = {
  jour:    { nom: 'Automne doré',      ciel: ['#BDE3F7', '#FFF1D6'], sol: '#C2A45A', solOmbre: '#A88A44', loin: '#D9B36A' },
  coucher: { nom: 'Soir d’automne',    ciel: ['#FF9E7A', '#FFE3B8'], sol: '#B5934E', solOmbre: '#9A7A3C', loin: '#C99A5A' },
  nuit:    { nom: 'Nuit étoilée',      ciel: ['#22285E', '#4E56A6'], sol: '#5A5236', solOmbre: '#4A4329', loin: '#4A4A50' },
};
const AUTOMNE = ['#E8833A', '#E25B4F', '#F4C430', '#C4672A'];

const feuille = (x, y, c, a = 0, s = 1) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 -10 C 8 -6 8 6 0 10 C -8 6 -8 -6 0 -10 Z" fill="${c}"/>`;
const arbreFond = (x, y, r, c) => `<rect x="${x - 8}" y="${y}" width="16" height="${352 - y}" fill="#8B5E3C" opacity=".8"/>
  <circle cx="${x}" cy="${y - r * 0.3}" r="${r}" fill="${c}" opacity=".85"/><circle cx="${x - r * 0.7}" cy="${y + r * 0.2}" r="${r * 0.7}" fill="${c}" opacity=".85"/><circle cx="${x + r * 0.7}" cy="${y + r * 0.2}" r="${r * 0.7}" fill="${c}" opacity=".85"/>`;
const champignon = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-4" width="10" height="16" rx="4" fill="#FFF3E0"/>
  <path d="M-16 -2 C -16 -22 16 -22 16 -2 Z" fill="#E25B4F"/><circle cx="-7" cy="-10" r="3" fill="#FFFFFF"/><circle cx="5" cy="-13" r="2.5" fill="#FFFFFF"/><circle cx="9" cy="-6" r="2" fill="#FFFFFF"/></g>`;
const gland = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse cx="0" cy="3" rx="6" ry="8" fill="#C48A55"/><path d="M-7 -1 C -7 -8 7 -8 7 -1 Z" fill="#7A4F30"/><rect x="-1" y="-11" width="2" height="5" fill="#7A4F30"/></g>`;
const lanterne = (x, y, c) => `<path d="M${x} ${y - 16} L${x} ${y - 10}" stroke="#3B2A1E" stroke-width="2"/><ellipse class="ampoule" cx="${x}" cy="${y}" rx="11" ry="13" fill="${c}"/>
  <rect x="${x - 6}" y="${y - 14}" width="12" height="4" rx="1" fill="#3B2A1E"/><rect x="${x - 6}" y="${y + 11}" width="12" height="4" rx="1" fill="#3B2A1E"/>`;

const DESSINS = {
  'renard-lanternes': () => {
    const y = (x) => 80 + 34 * Math.abs(Math.sin((x / 560) * Math.PI));
    return `<polyline points="${Array.from({ length: 29 }, (_, i) => `${240 + i * 20},${y(i * 20).toFixed(1)}`).join(' ')}" stroke="#3B2A1E" stroke-width="2" fill="none"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => lanterne(280 + i * 90, y(40 + i * 90) + 18, ['#FF9F43', '#E25B4F', '#FFD54A'][i % 3])).join('')}`;
  },
  'renard-vigne': () => `<path d="M690 352 L690 220 M770 352 L770 220 M690 236 L770 236 M690 290 L770 290" stroke="#8B5E3C" stroke-width="6"/>
    <path d="M690 236 C 710 250 740 226 770 240" stroke="#5FA052" stroke-width="4" fill="none"/>
    ${[[704, 254], [736, 250], [758, 304]].map(([x, y]) => [[0, 0], [-6, 6], [6, 6], [0, 12], [-3, 18], [3, 18], [0, 24]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="5" fill="#8E5FC8"/>`).join('')).join('')}
    ${[[716, 236], [748, 238], [766, 292]].map(([x, y]) => `<path d="M${x} ${y} l-10 -10 l10 -4 l10 4 Z" fill="#6FAE4C"/>`).join('')}`,
  'renard-hibou': () => `<path d="M560 168 L640 160" stroke="#8B5E3C" stroke-width="8" stroke-linecap="round"/>
    <g transform="translate(610 136)"><ellipse cx="0" cy="0" rx="18" ry="22" fill="#A07A5A"/><ellipse cx="0" cy="6" rx="11" ry="14" fill="#E9D3BC"/>
    <circle cx="-7" cy="-8" r="7" fill="#FFFFFF"/><circle cx="7" cy="-8" r="7" fill="#FFFFFF"/><circle cx="-7" cy="-8" r="3.5" fill="#2B1D14"/><circle cx="7" cy="-8" r="3.5" fill="#2B1D14"/>
    <path d="M-3 -2 L0 3 L3 -2 Z" fill="#F4C430"/><path d="M-14 -18 L-10 -26 L-6 -20 M14 -18 L10 -26 L6 -20" stroke="#A07A5A" stroke-width="4" fill="#A07A5A"/></g>`,
  'renard-ecureuil': () => `<path d="M150 150 L250 136" stroke="#7A4F30" stroke-width="10" stroke-linecap="round"/>
    <g transform="translate(224 118)"><path d="M-10 10 C -30 6 -32 -22 -16 -26 C -8 -16 -14 -2 -4 6 Z" fill="#6E4A2E"/>
    <ellipse cx="2" cy="6" rx="10" ry="12" fill="#9C6A44"/><ellipse cx="4" cy="9" rx="5" ry="7" fill="#E9D3BC"/><circle cx="8" cy="-8" r="8" fill="#9C6A44"/><path d="M4 -16 L6 -22 L10 -15 Z" fill="#9C6A44"/>
    <circle cx="11" cy="-9" r="2" fill="#2B1D14"/>${gland(14, 6, 10)}</g>`,
  'renard-ruisseau': () => `<path d="M480 450 C 500 420 560 410 620 400 C 680 390 740 392 800 380 L800 410 C 740 420 690 424 640 432 C 590 440 560 446 540 450 Z" fill="#7FCDF5"/>
    <path d="M580 428 q14 -5 28 0 M680 412 q14 -5 28 0" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".8"/>
    ${[[600, 420, 12], [650, 412, 10], [720, 402, 11]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r * 0.7}" fill="#A9A7B4"/>`).join('')}`,
  'renard-champignons': () => champignon(214, 344, 1) + champignon(240, 352, 0.7) + champignon(460, 418, 0.9),
  'renard-glands': () => [[300, 410, 20], [330, 422, -30], [420, 430, 10], [540, 404, -15], [360, 398, 40]].map(([x, y, a]) => gland(x, y, a)).join(''),
  'renard-feuilles': () => [[300, 120, 0], [420, 80, 0.7], [520, 160, 1.4], [660, 100, 2.1], [380, 220, 0.4], [600, 240, 1.1]]
    .map(([x, y, d], i) => `<g transform="translate(${x} ${y})"><g class="papillon" style="animation-delay:${d}s">${feuille(0, 0, AUTOMNE[i % 4], i * 40, 1.4)}</g></g>`).join(''),
};

export function sousBoisSVG(fond = 'jour', actifs = []) {
  const id = ++uid;
  const f = FONDS[fond] || FONDS.jour;
  const a = new Set(actifs);
  const dessin = (k) => (a.has(k) ? DESSINS[k]() : '');
  const astre = fond === 'nuit'
    ? `<circle cx="680" cy="70" r="34" fill="#FFF6C8"/><circle cx="694" cy="62" r="30" fill="${f.ciel[0]}"/>
       ${[[300, 50], [420, 100], [520, 40], [600, 130], [760, 40]].map(([x, y], i) => `<circle class="scintille" style="animation-delay:${i * 0.3}s" cx="${x}" cy="${y}" r="3" fill="#FFF"/>`).join('')}`
    : fond === 'coucher'
      ? `<circle cx="620" cy="240" r="70" fill="#FF7A4A" opacity=".9"/>`
      : `<circle cx="690" cy="70" r="36" fill="#FFD54A"/>`;
  return `<svg class="ecurie sous-bois" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Sous-bois">
    <defs><linearGradient id="cielr${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.ciel[0]}"/><stop offset="1" stop-color="${f.ciel[1]}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#cielr${id})"/>
    ${astre}
    <path d="M0 300 C 160 262 330 290 480 270 C 620 252 720 276 800 262 L800 450 L0 450 Z" fill="${f.loin}"/>
    ${arbreFond(360, 200, 56, fond === 'nuit' ? '#7A4A3A' : '#E8833A')}${arbreFond(520, 180, 64, fond === 'nuit' ? '#6A3A36' : '#E25B4F')}${arbreFond(660, 210, 50, fond === 'nuit' ? '#7A6A3A' : '#F4C430')}
    ${dessin('renard-hibou')}${dessin('renard-lanternes')}${dessin('renard-vigne')}
    <path d="M0 340 C 200 322 500 346 800 326 L800 450 L0 450 Z" fill="${f.sol}"/>
    ${[[160, 400, 0], [280, 430, 1], [380, 380, 2], [520, 436, 3], [700, 420, 0], [760, 380, 1], [450, 400, 2]].map(([x, y, i]) => feuille(x, y, AUTOMNE[i], i * 50, 1.1)).join('')}
    <g>
      <path d="M70 352 C 80 280 90 200 84 120 L176 120 C 170 200 180 280 196 352 Z" fill="#7A4F30"/>
      <path d="M100 140 C 104 200 100 260 110 320 M150 150 C 146 210 152 270 160 330" stroke="#6A4228" stroke-width="5" fill="none" opacity=".7"/>
      <path d="M40 352 C 56 336 70 336 84 344 M196 352 C 210 338 226 340 240 352" stroke="#7A4F30" stroke-width="14" fill="none" stroke-linecap="round"/>
      <ellipse cx="134" cy="340" rx="40" ry="26" fill="#3B2A22"/>
      <circle cx="130" cy="90" r="86" fill="${fond === 'nuit' ? '#6A3A2E' : '#C4672A'}"/><circle cx="56" cy="128" r="56" fill="${fond === 'nuit' ? '#7A4A36' : '#E8833A'}"/><circle cx="206" cy="124" r="56" fill="${fond === 'nuit' ? '#7A4A36' : '#E8833A'}"/>
    </g>
    ${dessin('renard-ecureuil')}${dessin('renard-ruisseau')}${dessin('renard-champignons')}${dessin('renard-glands')}${dessin('renard-feuilles')}
  </svg>`;
}

export default {
  id: 'renard',
  nom: 'Renard',
  ton: 'ton renard',
  le: 'le renard',
  il: 'il',
  icone: '🦊',
  friandise: { une: 'grappe de raisin', des: 'grappes de raisin', icone: '🍇' },

  couleurs: [
    {
      id: 'style', nom: 'Style', icone: '🦊', titre: 'Style de renard', prefixe: 'renard-style-', vignettes: true,
      options: Object.fromEntries(Object.entries(STYLES).map(([k, v]) => [k, { nom: v.nom }])),
      gratuites: Object.keys(STYLES),
      prix: () => 0,
    },
    {
      id: 'pelage', nom: 'Pelage', icone: '🎨', titre: 'Couleur du renard', prefixe: 'renard-pelage-',
      options: Object.fromEntries(Object.entries(PELAGES).map(([k, v]) => [k, { nom: v.nom, c: v.c }])),
      gratuites: ['roux', 'blanc', 'argent', 'brun'],
      prix: (k) => (k === 'dore' || k === 'nuit' ? 25 : 20),
    },
  ],
  apparenceDefaut: { style: 'classique', pelage: 'roux' },

  evolutions: [
    {
      id: 'feufollet', seuil: 5, nom: 'Queue de feu follet',
      proposition: 'Tu veux que la queue de ton renard devienne un <b>feu follet</b> magique ?',
      resultat: 'La queue de ton renard brille maintenant comme un <b>feu follet</b> !',
    },
    {
      id: 'masque', seuil: 10, nom: 'Masque mystère',
      proposition: 'Tu veux offrir un <b>masque mystère</b> à ton renard ?',
      resultat: 'Ton renard porte maintenant un <b>masque mystère</b> !',
    },
  ],
  titre: ({ feufollet, masque } = {}) => (feufollet && masque ? 'Renard enchanté' : feufollet ? 'Renard magique' : masque ? 'Renard mystère' : 'Renard'),
  projectile: ({ feufollet } = {}) => (feufollet ? '🔮' : '🍇'),

  emplacements: ['tete', 'dos', 'cou'],
  dessiner: (o = {}) => renardSVG(o),

  habitat: {
    nom: 'Sous-bois',
    dans: 'dans sa tanière',
    icone: '🍂',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'renard-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      { id: 'renard-fond-coucher', fond: 'coucher', nom: FONDS.coucher.nom, prix: 15 },
      { id: 'renard-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 20 },
      { id: 'renard-feuilles', nom: 'Feuilles qui volent', prix: 8 },
      { id: 'renard-glands', nom: 'Glands', prix: 8 },
      { id: 'renard-champignons', nom: 'Champignons', prix: 10 },
      { id: 'renard-lanternes', nom: 'Lanternes', prix: 12 },
      { id: 'renard-ecureuil', nom: 'Écureuil', prix: 12 },
      { id: 'renard-hibou', nom: 'Hibou', prix: 15 },
      { id: 'renard-ruisseau', nom: 'Ruisseau', prix: 18 },
      { id: 'renard-vigne', nom: 'Vigne', prix: 22 },
    ],
    dessiner: sousBoisSVG,
  },

  amis: [
    { id: 'bebe-renard', nom: 'Roussette le renardeau', apparence: { style: 'classique', pelage: 'roux' } },
  ],
};
