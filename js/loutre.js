// L'espèce « loutre » : une loutre (de rivière ou de mer) qui trouve un galet magique, puis qui
// chevauche une vague magique. Elle vit au bord d'une rivière, dans son terrier sous les racines d'un grand arbre.
// Vue de profil, tournée vers la droite (même repère que le poney).
import { accessoireSVG, etoile } from './accessoires.js';
import { oeilSVG, REF, ancre } from './commun.js';

let uid = 0;

const PELAGES = {
  brun:     { nom: 'Brun',       c: '#8A5A3C', ombre: '#6A432C', clair: '#D9BFA6' },
  chocolat: { nom: 'Chocolat',   c: '#5E3E2C', ombre: '#462E20', clair: '#C9AC92' },
  caramel:  { nom: 'Caramel',    c: '#B57A48', ombre: '#935F36', clair: '#EBD2B6' },
  gris:     { nom: 'Gris',       c: '#7E7A80', ombre: '#615D63', clair: '#D8D4DA' },
  dore:     { nom: 'Doré',       c: '#D9A84E', ombre: '#B88A36', clair: '#F6E2B8' },
  rose:     { nom: 'Rose',       c: '#E39AB6', ombre: '#C67896', clair: '#FBE0EA' },
  bleu:     { nom: 'Bleu lagon', c: '#5FA8C8', ombre: '#4588A8', clair: '#D6EEF8' },
  violet:   { nom: 'Violet',     c: '#9A7CCB', ombre: '#7C5EAE', clair: '#E8DEF8' },
};

const STYLES = {
  riviere: { nom: 'Loutre de rivière' },
  mer:     { nom: 'Loutre de mer' },
};

const ANCRES = { tete: ancre(198, 90, 0.75, 0, REF.tete), cou: ancre(186, 132, 0.85, 0, REF.cou), dos: ancre(108, 152, 0.9, 0, REF.dos) };

/**
 * Dessine la loutre.
 * style, pelage : ids ; evolution : { galet, vague } ; tete, dos, cou : ids d'accessoires ou null.
 */
export function loutreSVG({ style = 'riviere', pelage = 'brun', evolution = {}, tete = null, dos = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  ++uid;
  const p = PELAGES[pelage] || PELAGES.brun;
  const { galet = false, vague = false } = evolution;
  const mer = style === 'mer';
  const teteC = mer ? p.clair : p.c;
  const jambe = (x, y0, fill) => `<rect x="${x}" y="${y0}" width="18" height="${204 - y0}" rx="8" fill="${fill}"/>
    <ellipse cx="${x + 11}" cy="204" rx="12" ry="5" fill="${p.ombre}"/>`;

  return `<svg class="poney espece-loutre ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Loutre">
    <ellipse cx="116" cy="214" rx="92" ry="7" fill="#00000022"/>
    ${vague ? `<g class="scintille"><path d="M0 214 C 10 180 40 168 60 186 C 70 196 86 194 92 182 C 102 196 122 200 140 190 C 150 204 180 206 200 196 L210 220 L0 220 Z" fill="#7FCFF0" opacity=".85"/>
      <path d="M8 190 C 24 176 44 178 56 190 M100 190 C 112 198 128 198 138 192" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g class="etincelles">${etoile(30, 160, 5, '#BFF3FF')}${etoile(150, 176, 4, '#BFF3FF')}${etoile(70, 150, 3.5, '#BFF3FF')}</g>` : ''}
    <path d="M52 146 C 30 154 10 172 0 198 C 22 196 46 184 66 170 Z" fill="${p.c}"/>
    ${jambe(64, 170, p.ombre)}${jambe(114, 170, p.ombre)}
    <ellipse cx="110" cy="156" rx="78" ry="30" fill="${p.c}"/>
    <path d="M60 178 C 100 190 150 188 182 170" stroke="${p.clair}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>
    ${jambe(44, 172, p.c)}${jambe(150, 170, p.c)}
    ${accessoireSVG('dos', dos, ANCRES.dos)}
    <path d="M158 140 C 166 118 180 104 194 98 L216 118 C 206 130 194 148 190 168 C 178 170 164 160 158 140 Z" fill="${mer ? p.clair : p.c}"/>
    ${mer ? '' : `<path d="M184 116 C 196 120 206 130 212 140 C 204 150 196 160 192 168 C 186 150 184 134 184 116 Z" fill="${p.clair}"/>`}
    <circle cx="178" cy="86" r="8" fill="${mer ? p.c : p.ombre}"/><circle cx="178" cy="87" r="3.5" fill="#E7A08C"/>
    <ellipse cx="198" cy="104" rx="28" ry="24" fill="${teteC}"/>
    <ellipse cx="220" cy="114" rx="17" ry="12" fill="${p.clair}"/>
    <ellipse cx="231" cy="106" rx="6" ry="4.5" fill="#2B1D14"/>
    <path d="M222 120 q6 4 12 -1" stroke="${p.ombre}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M214 112 l-14 -3 M214 116 l-14 2 M226 116 l12 -3 M226 119 l12 2" stroke="${mer ? p.ombre : '#FFFFFF'}" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>
    <ellipse cx="208" cy="112" rx="6" ry="3.5" fill="#FF8FB1" opacity=".4"/>
    ${oeilSVG(200, 98, 0.72, humeur)}
    ${galet ? `<circle cx="206" cy="152" r="18" fill="#B9A6FF" opacity=".35"/>
      <ellipse cx="206" cy="152" rx="13" ry="10" fill="#8C7BE8"/><ellipse cx="202" cy="148" rx="5" ry="3" fill="#E2DAFF"/>
      <ellipse cx="196" cy="160" rx="8" ry="6" fill="${teteC}"/><ellipse cx="216" cy="160" rx="8" ry="6" fill="${teteC}"/>
      <g class="etincelles">${etoile(226, 138, 4, '#FFD54A')}${etoile(186, 140, 3.5, '#FFD54A')}</g>` : ''}
    ${accessoireSVG('cou', cou, ANCRES.cou)}
    ${accessoireSVG('tete', tete, ANCRES.tete)}
  </svg>`;
}

// ---------- La rivière ----------

const FONDS = {
  jour:    { nom: 'Rivière ensoleillée', ciel: ['#BDE6FA', '#F2FBFF'], sol: '#8CC46E', solOmbre: '#74AA58', loin: '#A6D08A', eau: '#6FC3E8', eauClair: '#A8E0F7' },
  coucher: { nom: 'Soleil couchant',     ciel: ['#FFA98A', '#FFE3C2'], sol: '#93B566', solOmbre: '#7C9C52', loin: '#B7B47A', eau: '#E8A88E', eauClair: '#F6CDB8' },
  nuit:    { nom: 'Nuit étoilée',        ciel: ['#1F2A5C', '#46508F'], sol: '#4A6A4E', solOmbre: '#3C5840', loin: '#3E5260', eau: '#3E6496', eauClair: '#6C8EC0' },
};

const roseau = (x, h) => `<path d="M${x} 360 Q${x + 4} ${360 - h / 2} ${x + 2} ${360 - h}" stroke="#5E9A44" stroke-width="4" fill="none"/>
  <rect x="${x - 3}" y="${370 - h}" width="9" height="24" rx="4.5" fill="#8A5A3C"/>`;

const DESSINS = {
  'loutre-roseaux': () => [560, 576, 594, 740, 756, 774, 260, 276].map((x, i) => roseau(x, 70 + (i % 3) * 20)).join(''),
  'loutre-nenuphars': () => [[420, 322], [520, 330], [660, 318]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="7" fill="#5FA052"/><path d="M${x} ${y} l18 -4 l-4 6 Z" fill="${'#6FC3E8'}"/>
    <circle cx="${x - 6}" cy="${y - 5}" r="6" fill="#FFB3CC"/><circle cx="${x - 6}" cy="${y - 6}" r="2.5" fill="#FFE066"/>`).join(''),
  'loutre-tronc': () => `<g transform="translate(600 316)"><rect x="-60" y="-10" width="120" height="20" rx="10" fill="#8B5E3C"/>
    <ellipse cx="60" cy="0" rx="7" ry="10" fill="#C49A6C"/><circle cx="60" cy="0" r="4" fill="none" stroke="#8B5E3C" stroke-width="1.5"/>
    <path d="M-30 -10 q6 -12 14 -10" stroke="#5FA052" stroke-width="4" fill="none"/></g>`,
  'loutre-poissons': () => [[360, 300, 0], [480, 296, 1]].map(([x, y, i]) => `<path d="M${x - 30} ${y + 14} Q${x} ${y - 40} ${x + 30} ${y + 14}" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="4 6" fill="none" opacity=".8"/>
    <g transform="translate(${x} ${y - 14}) rotate(${i ? 20 : -20})"><ellipse cx="0" cy="0" rx="14" ry="7" fill="${i ? '#FF9F43' : '#7FC8F8'}"/><path d="M-12 0 l-10 -7 v14 Z" fill="${i ? '#FF9F43' : '#7FC8F8'}"/><circle cx="7" cy="-2" r="1.8" fill="#2B1D14"/></g>`).join(''),
  'loutre-galets': () => [[300, 420, '#C9B8F0'], [324, 428, '#FFC2D1'], [346, 418, '#A8E0F7'], [540, 430, '#FFE08A'], [566, 424, '#B4E5CF'], [700, 432, '#C9B8F0']]
    .map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="8" fill="${c}"/><ellipse cx="${x - 4}" cy="${y - 3}" rx="4" ry="2" fill="#FFFFFF" opacity=".6"/>`).join(''),
  'loutre-martin': () => `<path d="M640 160 L780 150" stroke="#7A4F3A" stroke-width="8" stroke-linecap="round"/>
    <g transform="translate(700 136)"><ellipse cx="0" cy="0" rx="14" ry="10" fill="#2E8BD0"/><circle cx="12" cy="-8" r="9" fill="#2E8BD0"/>
    <path d="M20 -8 l18 3 l-18 3 Z" fill="#2B1D14"/><ellipse cx="4" cy="4" rx="9" ry="6" fill="#FF9F43"/><circle cx="14" cy="-10" r="2" fill="#2B1D14"/>
    <path d="M-12 2 l-14 6 l2 -10 Z" fill="#1F6FAE"/></g>`,
  'loutre-toboggan': (f) => `<path d="M640 240 C 700 236 760 250 800 260 L800 300 C 740 290 690 300 660 330 L600 336 C 610 300 620 260 640 240 Z" fill="#8E6A4A"/>
    <path d="M650 250 C 680 270 650 300 630 330" stroke="${f.eauClair}" stroke-width="10" fill="none" stroke-linecap="round"/>`,
  'loutre-libellules': () => [[300, 200, 0], [470, 170, 0.8], [620, 220, 1.6]]
    .map(([x, y, d]) => `<g transform="translate(${x} ${y}) scale(1.7)"><g class="papillon" style="animation-delay:${d}s">
      <rect x="-14" y="-2" width="28" height="4" rx="2" fill="#4E7FD8"/><ellipse cx="-4" cy="-8" rx="9" ry="4" fill="#FFFFFF" stroke="#7FB2E8" stroke-width="1.2" opacity=".95"/><ellipse cx="6" cy="-8" rx="9" ry="4" fill="#FFFFFF" stroke="#7FB2E8" stroke-width="1.2" opacity=".95"/>
      <circle cx="15" cy="0" r="3.5" fill="#4E7FD8"/></g></g>`).join(''),
};

export function riviereSVG(fond = 'jour', actifs = []) {
  const id = ++uid;
  const f = FONDS[fond] || FONDS.jour;
  const a = new Set(actifs);
  const dessin = (k) => (a.has(k) ? DESSINS[k](f) : '');
  const astre = fond === 'nuit'
    ? `<circle cx="680" cy="70" r="30" fill="#FFF6C8"/>${[[300, 50], [420, 90], [520, 40], [600, 120], [760, 40], [180, 70]].map(([x, y], i) => `<circle class="scintille" style="animation-delay:${i * 0.3}s" cx="${x}" cy="${y}" r="2.5" fill="#FFF"/>`).join('')}`
    : fond === 'coucher' ? '<circle cx="600" cy="230" r="66" fill="#FF8A5A" opacity=".85"/>' : '<circle cx="690" cy="72" r="34" fill="#FFE27A"/>';
  return `<svg class="ecurie riviere" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Rivière">
    <defs><linearGradient id="cielo${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.ciel[0]}"/><stop offset="1" stop-color="${f.ciel[1]}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#cielo${id})"/>
    ${astre}
    <path d="M0 280 C 150 240 320 270 470 246 C 620 224 720 256 800 240 L800 450 L0 450 Z" fill="${f.loin}"/>
    ${dessin('loutre-martin')}${dessin('loutre-toboggan')}
    <path d="M0 290 C 200 280 500 296 800 282 L800 366 C 500 380 200 362 0 370 Z" fill="${f.eau}"/>
    <path d="M80 330 q20 -6 40 0 M300 342 q20 -6 40 0 M520 334 q20 -6 40 0 M700 326 q20 -6 40 0 M200 310 q20 -6 40 0 M620 304 q20 -6 40 0" stroke="${f.eauClair}" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${dessin('loutre-tronc')}${dessin('loutre-nenuphars')}${dessin('loutre-poissons')}
    <path d="M0 366 C 200 360 500 376 800 362 L800 450 L0 450 Z" fill="${f.sol}"/>
    <g>
      <rect x="96" y="120" width="70" height="200" fill="#7A4F3A"/>
      <circle cx="130" cy="100" r="80" fill="${fond === 'nuit' ? '#3E6A46' : '#5FA052'}"/><circle cx="66" cy="140" r="52" fill="${fond === 'nuit' ? '#355E3E' : '#4E9044'}"/><circle cx="196" cy="136" r="54" fill="${fond === 'nuit' ? '#355E3E' : '#4E9044'}"/>
      <path d="M40 370 C 50 330 80 300 110 300 L150 300 C 182 300 214 330 224 370 Z" fill="#7A4F3A"/>
      <path d="M86 370 C 90 340 108 324 130 324 C 152 324 170 340 174 370 Z" fill="#3B2A22"/>
      <path d="M44 368 C 30 360 20 364 12 372 M220 368 C 236 360 246 364 254 372" stroke="#7A4F3A" stroke-width="10" fill="none" stroke-linecap="round"/>
    </g>
    ${dessin('loutre-roseaux')}${dessin('loutre-galets')}${dessin('loutre-libellules')}
  </svg>`;
}

export default {
  id: 'loutre',
  nom: 'Loutre',
  ton: 'ta loutre',
  le: 'la loutre',
  il: 'elle',
  icone: '🦦',
  friandise: { une: 'petit crabe', des: 'petits crabes', icone: '🦀' },

  couleurs: [
    {
      id: 'style', nom: 'Style', icone: '🦦', titre: 'Style de loutre', prefixe: 'loutre-style-', vignettes: true,
      options: Object.fromEntries(Object.entries(STYLES).map(([k, v]) => [k, { nom: v.nom }])),
      gratuites: Object.keys(STYLES),
      prix: () => 0,
    },
    {
      id: 'pelage', nom: 'Pelage', icone: '🎨', titre: 'Couleur de la loutre', prefixe: 'loutre-pelage-',
      options: Object.fromEntries(Object.entries(PELAGES).map(([k, v]) => [k, { nom: v.nom, c: v.c }])),
      gratuites: ['brun', 'chocolat', 'caramel', 'gris'],
      prix: (k) => (k === 'dore' || k === 'bleu' ? 25 : 20),
    },
  ],
  apparenceDefaut: { style: 'riviere', pelage: 'brun' },

  evolutions: [
    {
      id: 'galet', seuil: 5, nom: 'Galet magique',
      proposition: 'Tu veux que ta loutre trouve un <b>galet magique</b> ?',
      resultat: 'Ta loutre tient maintenant un <b>galet magique</b> !',
    },
    {
      id: 'vague', seuil: 10, nom: 'Vague magique',
      proposition: 'Tu veux que ta loutre surfe sur une <b>vague magique</b> ?',
      resultat: 'Ta loutre surfe maintenant sur une <b>vague magique</b> !',
    },
  ],
  titre: ({ galet, vague } = {}) => (galet && vague ? 'Loutre enchantée' : galet ? 'Loutre au galet' : vague ? 'Loutre des vagues' : 'Loutre'),
  projectile: ({ galet } = {}) => (galet ? '💫' : '🦀'),

  emplacements: ['tete', 'dos', 'cou'],
  dessiner: (o = {}) => loutreSVG(o),

  habitat: {
    nom: 'Rivière',
    dans: 'dans son terrier',
    icone: '🏞️',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'loutre-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      { id: 'loutre-fond-coucher', fond: 'coucher', nom: FONDS.coucher.nom, prix: 15 },
      { id: 'loutre-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 20 },
      { id: 'loutre-galets', nom: 'Galets colorés', prix: 8 },
      { id: 'loutre-roseaux', nom: 'Roseaux', prix: 8 },
      { id: 'loutre-nenuphars', nom: 'Nénuphars', prix: 10 },
      { id: 'loutre-libellules', nom: 'Libellules', prix: 10 },
      { id: 'loutre-poissons', nom: 'Poissons qui sautent', prix: 12 },
      { id: 'loutre-tronc', nom: 'Tronc flottant', prix: 15 },
      { id: 'loutre-martin', nom: 'Martin-pêcheur', prix: 18 },
      { id: 'loutre-toboggan', nom: 'Toboggan de boue', prix: 22 },
    ],
    dessiner: riviereSVG,
  },

  amis: [
    { id: 'bebe-loutre', nom: 'Plouf le loutron', apparence: { style: 'riviere', pelage: 'caramel' } },
  ],
};
