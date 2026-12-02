// L'espèce « capybara » : un capybara tout calme, entouré de bulles magiques, puis accompagné d'une
// mandarine magique qui flotte au-dessus de lui. Il vit au bord d'une source chaude, dans sa cabane en bambou.
// Vue de profil, tourné vers la droite (même repère que le poney).
import { accessoireSVG, etoile } from './accessoires.js';
import { oeilSVG, REF, ancre } from './commun.js';

let uid = 0;

const PELAGES = {
  brun:     { nom: 'Brun',      c: '#A8754A', ombre: '#87593A', clair: '#C9956A' },
  roux:     { nom: 'Roux',      c: '#C27A45', ombre: '#9E5F33', clair: '#DD9A66' },
  sable:    { nom: 'Sable',     c: '#CFA77A', ombre: '#AD865C', clair: '#E6C49C' },
  chocolat: { nom: 'Chocolat',  c: '#7A5136', ombre: '#5E3D28', clair: '#966A4C' },
  dore:     { nom: 'Doré',      c: '#E3B75C', ombre: '#C0953E', clair: '#F2D188' },
  rose:     { nom: 'Rose',      c: '#EDA7BE', ombre: '#CF859E', clair: '#F8C6D6' },
  lilas:    { nom: 'Lilas',     c: '#B8A2E0', ombre: '#9682C4', clair: '#D2C2F0' },
  menthe:   { nom: 'Menthe',    c: '#8FD1B5', ombre: '#6AB497', clair: '#B4E5CF' },
};

const ANCRES = { tete: ancre(186, 76, 0.85, 0, REF.tete), cou: ancre(164, 124, 0.9, 0, REF.cou), dos: ancre(108, 128, 1, 0, REF.dos) };

const mandarine = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FF9A2E"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.3}" fill="#FFC27A"/>
  <path d="M${x} ${y - r} c 2 -6 8 -8 14 -6 c -4 4 -8 6 -14 6 Z" fill="#5FA052"/>`;

/**
 * Dessine le capybara.
 * pelage : id ; evolution : { bulles, mandarine } ; tete, dos, cou : ids d'accessoires ou null.
 */
export function capybaraSVG({ pelage = 'brun', evolution = {}, tete = null, dos = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  ++uid;
  const p = PELAGES[pelage] || PELAGES.brun;
  const { bulles = false, mandarine: agrume = false } = evolution;
  const jambe = (x, y0, fill) => `<rect x="${x}" y="${y0}" width="20" height="${204 - y0}" rx="8" fill="${fill}"/>
    <ellipse cx="${x + 11}" cy="204" rx="13" ry="5" fill="${p.ombre}"/>`;
  const lesBulles = bulles
    ? [[30, 96, 11, 0], [58, 66, 8, 0.4], [214, 30, 9, 0.8], [228, 150, 7, 1.2], [18, 150, 7, 1.6], [140, 50, 6, 2]]
      .map(([x, y, r, d]) => `<g class="scintille" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="${r}" fill="#CDEBFF" fill-opacity=".35" stroke="#8FD0FF" stroke-width="2.5"/>
        <circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.25}" fill="#FFFFFF"/></g>`).join('')
    : '';

  return `<svg class="poney espece-capybara ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Capybara">
    <ellipse cx="118" cy="214" rx="90" ry="7" fill="#00000022"/>
    ${agrume ? `<circle cx="104" cy="44" r="30" fill="#FFD27A" opacity=".35"/>${mandarine(104, 44, 17)}
      <g class="etincelles">${etoile(76, 30, 5, '#FFD54A')}${etoile(132, 26, 4, '#FFD54A')}${etoile(128, 66, 3.5, '#FFD54A')}</g>` : ''}
    ${jambe(80, 166, p.ombre)}${jambe(136, 166, p.ombre)}
    <rect x="30" y="100" width="164" height="86" rx="43" fill="${p.c}"/>
    <path d="M44 128 C 60 108 100 102 140 106" stroke="${p.ombre}" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>
    <path d="M60 178 C 90 186 140 186 170 176" stroke="${p.clair}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>
    ${jambe(52, 168, p.c)}${jambe(160, 168, p.c)}
    ${accessoireSVG('dos', dos, ANCRES.dos)}
    <circle cx="160" cy="62" r="10" fill="${p.ombre}"/><circle cx="160" cy="63" r="5" fill="#E7A08C"/>
    <path d="M146 104 C 144 74 164 58 194 58 C 222 58 238 74 238 94 C 238 114 226 128 204 130 C 180 132 158 126 146 104 Z" fill="${p.c}"/>
    <circle cx="176" cy="58" r="9" fill="${p.c}"/><circle cx="176" cy="59" r="4.5" fill="#E7A08C"/>
    <path d="M220 74 C 232 76 238 86 238 98 C 228 98 220 90 220 74 Z" fill="${p.ombre}"/>
    <ellipse cx="231" cy="84" rx="3" ry="4" fill="#3B2A22"/>
    <path d="M214 112 q8 4 16 -2" stroke="${p.ombre}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="200" cy="100" rx="7" ry="4" fill="#FF8FB1" opacity=".4"/>
    ${oeilSVG(192, 80, 0.72, humeur)}
    ${lesBulles}
    ${accessoireSVG('cou', cou, ANCRES.cou)}
    ${accessoireSVG('tete', tete, ANCRES.tete)}
  </svg>`;
}

// ---------- La source chaude ----------

const FONDS = {
  jour:    { nom: 'Après-midi tranquille', ciel: ['#BDE6FA', '#F4FBFF'], sol: '#9BCB7A', solOmbre: '#82B262', loin: '#A9C7DE', eau: '#8FD8E8' },
  coucher: { nom: 'Soleil couchant',       ciel: ['#FFA98A', '#FFE3C2'], sol: '#9DB86E', solOmbre: '#83A058', loin: '#C49AA6', eau: '#F2B8A0' },
  nuit:    { nom: 'Nuit étoilée',          ciel: ['#1F2A5C', '#46508F'], sol: '#4E6A50', solOmbre: '#3F5741', loin: '#3E4A7A', eau: '#4E78A8' },
};

const vapeur = (x, y, d) => `<path class="scintille" style="animation-delay:${d}s" d="M${x} ${y} c -10 -14 10 -22 0 -36 c -10 -14 10 -22 0 -36" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
const bambou = (x, h, c) => `<rect x="${x}" y="${352 - h}" width="12" height="${h}" rx="5" fill="${c}"/>
  ${Array.from({ length: Math.floor(h / 40) }, (_, i) => `<rect x="${x - 1}" y="${352 - 40 * (i + 1)}" width="14" height="4" rx="2" fill="#4E8A3A"/>`).join('')}
  <path d="M${x + 12} ${372 - h} q14 -6 24 4 q-14 2 -24 -4 Z M${x} ${392 - h} q-14 -6 -24 4 q14 2 24 -4 Z" fill="#6FB04C"/>`;
const lanterne = (x, y) => `<path d="M${x} ${y - 20} V${y - 12}" stroke="#3B2A1E" stroke-width="2"/>
  <ellipse class="ampoule" cx="${x}" cy="${y}" rx="12" ry="14" fill="#FF6B5A"/><path d="M${x - 11} ${y - 4} H${x + 11} M${x - 11} ${y + 4} H${x + 11}" stroke="#E04A3A" stroke-width="2"/>
  <rect x="${x - 7}" y="${y - 16}" width="14" height="4" rx="1" fill="#3B2A1E"/><rect x="${x - 7}" y="${y + 12}" width="14" height="4" rx="1" fill="#3B2A1E"/>`;

const DESSINS = {
  'capy-bambous': () => bambou(560, 220, '#8BC46A') + bambou(584, 260, '#7DB65C') + bambou(612, 200, '#8BC46A') + bambou(770, 240, '#7DB65C'),
  'capy-cerisier': () => `<path d="M700 352 C 704 300 694 250 710 210 M706 270 C 730 250 746 240 762 236 M702 240 C 680 224 664 220 650 222" stroke="#7A4F3A" stroke-width="12" fill="none" stroke-linecap="round"/>
    ${[[710, 190, 44], [664, 210, 32], [760, 216, 36], [728, 150, 30]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFC2D6"/>`).join('')}
    ${[[690, 180], [736, 200], [712, 150], [670, 214], [764, 226]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#FF8FB1"/>`).join('')}`,
  'capy-lanternes': () => {
    const y = (x) => 90 + 26 * Math.abs(Math.sin((x / 560) * Math.PI));
    return `<polyline points="${Array.from({ length: 29 }, (_, i) => `${240 + i * 20},${y(i * 20).toFixed(1)}`).join(' ')}" stroke="#3B2A1E" stroke-width="2" fill="none"/>
      ${[0, 1, 2, 3, 4].map((i) => lanterne(290 + i * 110, y(50 + i * 110) + 22)).join('')}`;
  },
  'capy-pont': () => `<path d="M600 330 C 640 290 720 290 760 330" stroke="#E04A3A" stroke-width="12" fill="none"/>
    <path d="M610 300 C 650 270 710 270 750 300" stroke="#E04A3A" stroke-width="6" fill="none"/>
    ${[620, 652, 680, 708, 740].map((x) => `<rect x="${x - 3}" y="${x === 680 ? 280 : 290}" width="6" height="40" fill="#C23A2C"/>`).join('')}`,
  'capy-cascade': () => `<path d="M250 352 L270 230 L340 220 L350 352 Z" fill="#8E8A9A"/>
    <path d="M286 228 C 290 280 300 320 296 352 L326 352 C 330 310 322 270 318 226 Z" fill="#BDEBFA"/>
    <path d="M296 250 V300 M310 240 V330" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".8"/>`,
  'capy-oiseaux': () => [[300, 150, 0], [380, 110, 0.7], [460, 160, 1.4]]
    .map(([x, y, d], i) => `<g transform="translate(${x} ${y})"><g class="papillon" style="animation-delay:${d}s">
      <ellipse cx="0" cy="0" rx="10" ry="8" fill="${['#FFD54A', '#7FC8F8', '#FF9FB8'][i]}"/><circle cx="8" cy="-6" r="6" fill="${['#FFD54A', '#7FC8F8', '#FF9FB8'][i]}"/>
      <path d="M13 -6 l6 2 l-6 2 Z" fill="#F4A340"/><circle cx="10" cy="-7" r="1.5" fill="#2B1D14"/><path d="M-4 -2 q-6 -10 -12 -4 q6 6 12 4 Z" fill="#FFFFFF" opacity=".8"/></g></g>`).join(''),
  'capy-canard': () => `<g transform="translate(560 404)"><ellipse cx="0" cy="0" rx="18" ry="11" fill="#FFD54A"/><circle cx="12" cy="-12" r="9" fill="#FFD54A"/>
    <path d="M20 -12 l9 2 l-9 4 Z" fill="#FF9F43"/><circle cx="14" cy="-14" r="1.8" fill="#2B1D14"/><path d="M-6 -2 q8 6 14 -2" stroke="#F2B829" stroke-width="3" fill="none"/></g>`,
  'capy-mandarines': () => [[620, 412, 11], [668, 420, 9], [700, 404, 10], [740, 418, 8]].map(([x, y, r]) => mandarine(x, y, r)).join(''),
};

export function sourceSVG(fond = 'jour', actifs = []) {
  const id = ++uid;
  const f = FONDS[fond] || FONDS.jour;
  const a = new Set(actifs);
  const dessin = (k) => (a.has(k) ? DESSINS[k]() : '');
  const astre = fond === 'nuit'
    ? `<circle cx="680" cy="70" r="30" fill="#FFF6C8"/>${[[300, 50], [420, 90], [520, 40], [600, 120], [760, 40], [180, 70]].map(([x, y], i) => `<circle class="scintille" style="animation-delay:${i * 0.3}s" cx="${x}" cy="${y}" r="2.5" fill="#FFF"/>`).join('')}`
    : fond === 'coucher' ? '<circle cx="600" cy="230" r="66" fill="#FF8A5A" opacity=".85"/>' : '<circle cx="690" cy="72" r="34" fill="#FFE27A"/>';
  return `<svg class="ecurie source-chaude" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Source chaude">
    <defs><linearGradient id="cielc${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.ciel[0]}"/><stop offset="1" stop-color="${f.ciel[1]}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#cielc${id})"/>
    ${astre}
    <path d="M0 290 L140 180 L230 250 L380 150 L520 260 L640 200 L800 280 L800 450 L0 450 Z" fill="${f.loin}"/>
    <path d="M380 150 L346 178 L370 172 L388 184 L412 176 Z M140 180 L116 200 L138 196 L152 206 Z" fill="#FFFFFF" opacity=".9"/>
    ${dessin('capy-lanternes')}${dessin('capy-bambous')}${dessin('capy-cerisier')}${dessin('capy-pont')}${dessin('capy-cascade')}
    <path d="M0 340 C 200 324 500 348 800 330 L800 450 L0 450 Z" fill="${f.sol}"/>
    <g>
      <rect x="40" y="226" width="160" height="126" fill="#D9B77A"/>
      ${[56, 80, 104, 128, 152, 176].map((x) => `<rect x="${x}" y="226" width="6" height="126" fill="#BF9A5C"/>`).join('')}
      <path d="M24 234 L120 170 L216 234 Z" fill="#7DB65C"/><path d="M24 234 L216 234" stroke="#5E9A44" stroke-width="6"/>
      <rect x="96" y="276" width="48" height="76" rx="6" fill="#6A4A34"/>
    </g>
    <ellipse cx="660" cy="410" rx="150" ry="34" fill="#9C98A8"/>
    <ellipse cx="660" cy="406" rx="134" ry="26" fill="${f.eau}"/>
    <path d="M580 404 q14 -5 28 0 M690 396 q14 -5 28 0" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".7"/>
    ${vapeur(590, 392, 0)}${vapeur(660, 384, 0.7)}${vapeur(730, 392, 1.4)}
    ${dessin('capy-mandarines')}${dessin('capy-canard')}${dessin('capy-oiseaux')}
  </svg>`;
}

export default {
  id: 'capybara',
  nom: 'Capybara',
  ton: 'ton capybara',
  le: 'le capybara',
  il: 'il',
  icone: '🦫',
  friandise: { une: 'mandarine', des: 'mandarines', icone: '🍊' },

  couleurs: [
    {
      id: 'pelage', nom: 'Pelage', icone: '🎨', titre: 'Couleur du capybara', prefixe: 'capy-pelage-',
      options: Object.fromEntries(Object.entries(PELAGES).map(([k, v]) => [k, { nom: v.nom, c: v.c }])),
      gratuites: ['brun', 'roux', 'sable', 'chocolat'],
      prix: (k) => (k === 'dore' ? 25 : 20),
    },
  ],
  apparenceDefaut: { pelage: 'brun' },

  evolutions: [
    {
      id: 'bulles', seuil: 5, nom: 'Bulles magiques',
      proposition: 'Tu veux que ton capybara soit entouré de <b>bulles magiques</b> ?',
      resultat: 'Ton capybara est maintenant entouré de <b>bulles magiques</b> !',
    },
    {
      id: 'mandarine', seuil: 10, nom: 'Mandarine magique',
      proposition: 'Tu veux qu’une <b>mandarine magique</b> flotte au-dessus de ton capybara ?',
      resultat: 'Une <b>mandarine magique</b> flotte maintenant au-dessus de ton capybara !',
    },
  ],
  titre: ({ bulles, mandarine: agrume } = {}) => (bulles && agrume ? 'Capybara magique' : bulles ? 'Capybara pétillant' : agrume ? 'Capybara zen' : 'Capybara'),
  projectile: ({ bulles } = {}) => (bulles ? '💧' : '🍊'),

  emplacements: ['tete', 'dos', 'cou'],
  dessiner: (o = {}) => capybaraSVG(o),

  habitat: {
    nom: 'Source chaude',
    dans: 'dans sa cabane en bambou',
    icone: '♨️',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'capy-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      { id: 'capy-fond-coucher', fond: 'coucher', nom: FONDS.coucher.nom, prix: 15 },
      { id: 'capy-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 20 },
      { id: 'capy-mandarines', nom: 'Mandarines dans l’eau', prix: 8 },
      { id: 'capy-canard', nom: 'Petit canard', prix: 8 },
      { id: 'capy-oiseaux', nom: 'Petits oiseaux', prix: 10 },
      { id: 'capy-bambous', nom: 'Bambous', prix: 10 },
      { id: 'capy-lanternes', nom: 'Lanternes', prix: 12 },
      { id: 'capy-cascade', nom: 'Cascade', prix: 15 },
      { id: 'capy-cerisier', nom: 'Cerisier en fleurs', prix: 18 },
      { id: 'capy-pont', nom: 'Petit pont rouge', prix: 22 },
    ],
    dessiner: sourceSVG,
  },

  amis: [
    { id: 'bebe-capybara', nom: 'Yuzu le bébé capybara', apparence: { pelage: 'sable' } },
  ],
};
