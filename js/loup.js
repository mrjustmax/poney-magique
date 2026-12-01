// L'espèce « loup » : un loup dont le hurlement devient magique, puis dont le pelage brille comme la lune.
// Il vit dans une montagne enneigée sous la lune, dans sa grotte au pied des rochers.
// Vue de profil, tourné vers la droite (même repère que le poney).
import { accessoireSVG, etoile } from './accessoires.js';
import { oeilSVG, REF, ancre } from './commun.js';

let uid = 0;

const PELAGES = {
  gris:   { nom: 'Gris',       c: '#9A9CA8', ombre: '#6E7080', clair: '#ECEDF2' },
  blanc:  { nom: 'Blanc',      c: '#F2F3F8', ombre: '#CDD0DE', clair: '#FFFFFF' },
  noir:   { nom: 'Noir',       c: '#4A4A56', ombre: '#2F2F3A', clair: '#A9AAB8' },
  brun:   { nom: 'Brun',       c: '#8E6A4C', ombre: '#6A4C34', clair: '#EADCCB' },
  argent: { nom: 'Argent',     c: '#C4CCDA', ombre: '#98A2B6', clair: '#F6F8FC' },
  bleu:   { nom: 'Bleu glacier', c: '#8FC3E8', ombre: '#6A9FCB', clair: '#EAF6FF' },
  violet: { nom: 'Violet',     c: '#A68AD8', ombre: '#8468BC', clair: '#F2ECFF' },
  rose:   { nom: 'Rose',       c: '#E9A2C2', ombre: '#CC7FA2', clair: '#FFF0F6' },
};

const MOTIFS = {
  uni:    { nom: 'Uni' },
  masque: { nom: 'Masque' },
  cape:   { nom: 'Dos sombre' },
};

const QUEUE = 'M76 134 C 40 130 12 156 10 190 C 12 204 36 208 48 196 C 58 178 70 162 88 152 Z';

const ANCRES = { tete: ancre(188, 86, 0.85, 0, REF.tete), cou: ancre(172, 124, 0.9, 0, REF.cou), dos: ancre(112, 150, 0.95, 0, REF.dos) };

/**
 * Dessine le loup.
 * pelage, motif : ids ; evolution : { hurlement, lune } ; tete, dos, cou : ids d'accessoires ou null.
 */
export function loupSVG({ pelage = 'gris', motif = 'masque', evolution = {}, tete = null, dos = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  const id = ++uid;
  const p = PELAGES[pelage] || PELAGES.gris;
  const { hurlement = false, lune = false } = evolution;
  const jambe = (x, y0, fill) => `<rect x="${x}" y="${y0}" width="17" height="${204 - y0}" rx="7" fill="${fill}"/>
    <ellipse cx="${x + 10}" cy="204" rx="12" ry="5" fill="${fill}"/>`;
  const boutQueue = lune ? '#CFE3FF' : (motif === 'uni' ? p.ombre : '#3A3A44');
  const scintilles = lune
    ? `<g class="etincelles">${[[96, 142, 5], [128, 160, 4], [62, 152, 4], [44, 182, 5], [150, 120, 3.5]].map(([x, y, r]) => etoile(x, y, r, '#FFF6C8')).join('')}</g>`
    : '';

  return `<svg class="poney espece-loup ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Loup">
    <ellipse cx="118" cy="214" rx="86" ry="7" fill="#00000022"/>
    ${lune ? `<ellipse cx="118" cy="130" rx="108" ry="84" fill="#CFE3FF" opacity=".28"/>` : ''}
    <defs><clipPath id="queuew${id}"><path d="${QUEUE}"/></clipPath></defs>
    <path d="${QUEUE}" fill="${p.c}"/>
    <ellipse cx="18" cy="198" rx="24" ry="22" fill="${boutQueue}" clip-path="url(#queuew${id})"/>
    ${jambe(90, 164, p.ombre)}${jambe(142, 164, p.ombre)}
    <ellipse cx="116" cy="148" rx="56" ry="30" fill="${p.c}"/>
    ${motif === 'cape' ? `<path d="M64 140 C 70 118 100 112 130 116 C 150 118 160 126 164 136 C 140 128 110 126 80 140 Z" fill="${p.ombre}"/>` : ''}
    ${jambe(72, 166, p.c)}${jambe(158, 166, p.c)}
    <path d="M150 132 C 154 116 162 104 172 98 L194 112 C 184 120 176 134 174 152 Z" fill="${p.c}"/>
    <path d="M162 126 C 172 118 186 116 194 112 C 186 128 182 142 180 158 L174 150 L169 160 L164 150 L158 158 C 156 146 156 134 162 126 Z" fill="${p.clair}"/>
    ${accessoireSVG('dos', dos, ANCRES.dos)}
    ${scintilles}
    <path d="M164 74 L166 34 L188 64 Z" fill="${p.ombre}"/>
    <path d="M180 66 L190 26 L206 68 Z" fill="${p.c}"/><path d="M186 64 L190 40 L200 66 Z" fill="${motif === 'uni' ? p.clair : p.ombre}"/>
    <ellipse cx="182" cy="90" rx="28" ry="25" fill="${p.c}"/>
    <path d="M194 80 C 212 82 232 90 238 98 C 234 108 214 112 196 110 Z" fill="${p.c}"/>
    <path d="M168 98 C 176 112 210 114 236 104 C 228 116 204 122 184 118 C 174 114 168 108 168 98 Z" fill="${p.clair}"/>
    ${motif === 'masque' ? `<path d="M160 96 C 166 108 178 112 188 110 C 180 104 176 96 178 86 C 172 92 166 96 160 96 Z" fill="${p.clair}"/>
      <path d="M180 80 C 186 72 200 74 210 84 C 200 84 192 86 186 92 Z" fill="${p.ombre}"/>` : ''}
    ${lune ? `<path d="M170 70 C 162 74 162 86 170 90 C 166 84 166 76 170 70 Z" fill="#FFF6C8" stroke="#F4D35E" stroke-width="1.5"/>` : ''}
    <ellipse cx="236" cy="98" rx="5" ry="4.5" fill="#2B1D14"/>
    <path d="M212 110 q8 3 16 -2" stroke="${p.ombre}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="198" cy="100" rx="6" ry="3.5" fill="#FF8FB1" opacity=".4"/>
    ${oeilSVG(190, 86, 0.85, humeur)}
    ${hurlement ? `<g fill="none" stroke="#9FD8FF" stroke-width="4" stroke-linecap="round">
      ${[10, 18, 26].map((r, i) => {
        const a1 = (-115 * Math.PI) / 180, a2 = (-35 * Math.PI) / 180, cx = 212, cy = 72;
        return `<path class="scintille" style="animation-delay:${i * 0.3}s" opacity="${1 - i * 0.2}" d="M${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)} A ${r} ${r} 0 0 1 ${(cx + r * Math.cos(a2)).toFixed(1)} ${(cy + r * Math.sin(a2)).toFixed(1)}"/>`;
      }).join('')}</g>
      <g class="etincelles">${etoile(230, 50, 4, '#9FD8FF')}${etoile(196, 42, 3.5, '#9FD8FF')}</g>` : ''}
    ${accessoireSVG('cou', cou, ANCRES.cou)}
    ${accessoireSVG('tete', tete, ANCRES.tete)}
  </svg>`;
}

// ---------- La montagne sous la lune ----------

const FONDS = {
  nuit:   { nom: 'Pleine lune',     ciel: ['#1B2150', '#3E4A8E'], neige: '#DDE6F5', neigeOmbre: '#B8C4DC', loin: '#3A4478', proche: '#4E5890', roche: '#5A5F78' },
  jour:   { nom: 'Matin d’hiver',   ciel: ['#BFE3FA', '#F2F8FF'], neige: '#FFFFFF', neigeOmbre: '#D6E4F2', loin: '#9BB0CF', proche: '#7F94B8', roche: '#8A8FA4' },
  aurore: { nom: 'Aurore boréale',  ciel: ['#0E2340', '#1F4A6A'], neige: '#D6EEF0', neigeOmbre: '#AFCFD6', loin: '#26405E', proche: '#345474', roche: '#4A5468' },
};

const flocon = (x, y, r) => `<g transform="translate(${x} ${y})" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round">
  <path d="M0 ${-r} V${r} M${-r * 0.87} ${-r / 2} L${r * 0.87} ${r / 2} M${-r * 0.87} ${r / 2} L${r * 0.87} ${-r / 2}"/></g>`;
const sapin = (x, y, s, neige) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-6" width="10" height="16" fill="#6A4A34"/>
  <path d="M0 -70 L-26 -24 L-14 -24 L-34 4 L34 4 L14 -24 L26 -24 Z" fill="#2E6B57"/>
  <path d="M0 -70 L-12 -48 C -4 -44 4 -50 12 -48 Z M-20 -24 C -10 -20 6 -26 20 -24 L14 -32 C 4 -28 -6 -30 -14 -32 Z" fill="${neige}"/></g>`;
const cristal = (x, y, h, a) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0 L-8 -${h * 0.7} L0 -${h} L8 -${h * 0.7} Z" fill="#BFE8FF" stroke="#FFFFFF" stroke-width="1.5" opacity=".95"/>`;
const louveteauOmbre = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}">
  <path d="M-16 0 C -20 -14 -14 -28 -4 -34 L-4 -44 L-8 -56 L0 -48 L14 -64 L15 -55 L8 -44 C 12 -30 14 -14 12 0 Z"/>
  <path d="M-16 0 C -28 0 -34 -6 -32 -14 C -26 -6 -20 -4 -14 -4 Z"/></g>`;

const DESSINS = {
  'loup-sapins': (f) => sapin(300, 330, 0.9, f.neige) + sapin(350, 340, 1.1, f.neige) + sapin(560, 334, 1, f.neige) + sapin(760, 344, 1.3, f.neige),
  'loup-cristaux': () => cristal(470, 420, 40, -12) + cristal(486, 424, 56, 4) + cristal(504, 422, 34, 18) + cristal(270, 430, 30, -8) + cristal(282, 432, 42, 10),
  'loup-feu': () => `<g transform="translate(400 404)">
    <path d="M-28 10 L28 -2 M-28 -2 L28 10" stroke="#7A4F30" stroke-width="9" stroke-linecap="round"/>
    <path class="ampoule" d="M0 -48 C 14 -30 22 -18 16 0 C 8 6 -8 6 -16 0 C -22 -16 -10 -24 -6 -36 C -2 -28 2 -26 0 -48 Z" fill="#FF9F43"/>
    <path d="M0 -26 C 8 -16 10 -8 6 0 C 2 2 -4 2 -6 0 C -8 -8 -4 -14 0 -26 Z" fill="#FFE066"/></g>`,
  'loup-etoile': () => `<path d="M260 40 L380 92" stroke="#FFF6C8" stroke-width="4" stroke-linecap="round" opacity=".5"/>
    <path d="M330 70 L380 92" stroke="#FFF6C8" stroke-width="6" stroke-linecap="round" opacity=".8"/>
    <g class="scintille">${etoile(386, 95, 12, '#FFE066')}</g>`,
  'loup-lac': (f) => `<ellipse cx="610" cy="410" rx="150" ry="26" fill="#A9D8F0"/><ellipse cx="610" cy="406" rx="134" ry="18" fill="#CBEAFA"/>
    <path d="M520 404 l40 -6 M620 414 l50 -4 M680 402 l30 -2" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="610" cy="434" rx="150" ry="6" fill="${f.neigeOmbre}"/>`,
  'loup-meute': (f) => `<path d="M420 300 C 470 262 560 258 640 280 L640 300 Z" fill="${f.proche}"/>
    ${louveteauOmbre(470, 286, 0.9, '#22264A')}${louveteauOmbre(520, 276, 1, '#22264A')}${louveteauOmbre(580, 280, 0.8, '#22264A')}`,
  'loup-rocher': (f) => `<path d="M610 360 L640 250 L690 214 L730 232 L760 290 L790 360 Z" fill="${f.roche}"/>
    <path d="M640 250 L690 214 L730 232 L716 242 L690 230 L660 250 Z" fill="${f.neige}"/>
    <path d="M680 300 l20 -30 M720 320 l14 -24" stroke="#00000022" stroke-width="5" stroke-linecap="round"/>`,
  'loup-flocons': () => [[260, 60, 0], [340, 150, 0.6], [460, 90, 1.2], [560, 190, 0.3], [640, 140, 0.9], [740, 210, 1.5], [420, 230, 1.8], [300, 260, 2.1]]
    .map(([x, y, d], i) => `<g transform="translate(${x} ${y})"><g class="papillon" style="animation-delay:${d}s">${flocon(0, 0, 6 + (i % 3) * 2)}</g></g>`).join(''),
};

export function montagneSVG(fond = 'nuit', actifs = []) {
  const id = ++uid;
  const f = FONDS[fond] || FONDS.nuit;
  const a = new Set(actifs);
  const dessin = (k) => (a.has(k) ? DESSINS[k](f) : '');
  const etoiles = [[60, 40], [180, 80], [300, 30], [420, 70], [500, 30], [760, 60], [240, 140], [700, 160]]
    .map(([x, y], i) => `<circle class="scintille" style="animation-delay:${i * 0.3}s" cx="${x}" cy="${y}" r="2.5" fill="#FFF"/>`).join('');
  const ciel = fond === 'jour'
    ? `<circle cx="650" cy="90" r="40" fill="#FFF3C0"/><circle cx="650" cy="90" r="56" fill="#FFF3C0" opacity=".35"/>`
    : fond === 'aurore'
      ? `${etoiles}
         <path d="M0 150 C 140 80 260 170 400 110 C 540 50 660 140 800 80 L800 130 C 660 190 540 100 400 160 C 260 220 140 130 0 200 Z" fill="#5CE0A8" opacity=".35"/>
         <path d="M0 110 C 160 60 300 120 440 70 C 580 30 700 90 800 50 L800 80 C 700 120 580 70 440 110 C 300 150 160 100 0 150 Z" fill="#B48CF0" opacity=".3"/>
         <circle cx="680" cy="60" r="26" fill="#FFF6C8"/>`
      : `${etoiles}<circle cx="620" cy="110" r="90" fill="#FFF6C8" opacity=".15"/><circle cx="620" cy="110" r="62" fill="#FFF6C8"/>
         <circle cx="600" cy="96" r="10" fill="#E8DEB0" opacity=".7"/><circle cx="640" cy="128" r="14" fill="#E8DEB0" opacity=".6"/><circle cx="628" cy="84" r="6" fill="#E8DEB0" opacity=".6"/>`;
  return `<svg class="ecurie montagne" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Montagne">
    <defs><linearGradient id="cielw${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.ciel[0]}"/><stop offset="1" stop-color="${f.ciel[1]}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#cielw${id})"/>
    ${ciel}
    ${dessin('loup-etoile')}
    <path d="M0 300 L120 170 L200 240 L330 130 L460 250 L560 180 L680 260 L800 190 L800 450 L0 450 Z" fill="${f.loin}"/>
    <path d="M120 170 L96 196 L120 190 L140 204 L160 206 Z M330 130 L296 166 L322 158 L340 172 L370 168 Z M560 180 L536 204 L560 198 L580 210 L596 212 Z M800 190 L772 220 L792 214 L800 222 Z" fill="${f.neige}" opacity=".9"/>
    ${dessin('loup-meute')}
    <path d="M0 340 C 160 300 300 330 440 312 C 580 294 700 320 800 304 L800 450 L0 450 Z" fill="${f.neigeOmbre}"/>
    <path d="M0 360 C 200 336 480 362 800 340 L800 450 L0 450 Z" fill="${f.neige}"/>
    ${dessin('loup-sapins')}${dessin('loup-rocher')}
    <g>
      <path d="M20 364 C 24 300 50 230 110 200 C 160 176 220 196 250 250 C 266 290 270 330 262 364 Z" fill="${f.roche}"/>
      <path d="M60 230 C 90 200 140 184 190 196 C 160 196 120 206 92 232 Z M210 214 C 230 230 244 250 250 270 C 238 256 226 244 210 236 Z" fill="${f.neige}"/>
      <path d="M100 364 C 100 312 116 280 142 280 C 168 280 186 312 186 364 Z" fill="#232338"/>
      <path d="M40 300 l18 -10 M222 300 l16 8" stroke="#00000022" stroke-width="6" stroke-linecap="round"/>
      <path d="M10 368 C 60 352 220 352 280 368 L280 380 L10 380 Z" fill="${f.neige}"/>
    </g>
    ${dessin('loup-lac')}${dessin('loup-feu')}${dessin('loup-cristaux')}${dessin('loup-flocons')}
  </svg>`;
}

export default {
  id: 'loup',
  nom: 'Loup',
  ton: 'ton loup',
  le: 'le loup',
  il: 'il',
  icone: '🐺',
  friandise: { une: 'myrtille', des: 'myrtilles', icone: '🫐' },

  couleurs: [
    {
      id: 'pelage', nom: 'Pelage', icone: '🎨', titre: 'Couleur du loup', prefixe: 'loup-pelage-',
      options: Object.fromEntries(Object.entries(PELAGES).map(([k, v]) => [k, { nom: v.nom, c: v.c }])),
      gratuites: ['gris', 'blanc', 'noir', 'brun'],
      prix: (k) => (k === 'argent' || k === 'bleu' ? 25 : 20),
    },
    {
      id: 'motif', nom: 'Motif', icone: '🐺', titre: 'Motif du pelage', prefixe: 'loup-motif-', vignettes: true,
      options: Object.fromEntries(Object.entries(MOTIFS).map(([k, v]) => [k, { nom: v.nom }])),
      gratuites: Object.keys(MOTIFS),
      prix: () => 0,
    },
  ],
  apparenceDefaut: { pelage: 'gris', motif: 'masque' },

  evolutions: [
    {
      id: 'hurlement', seuil: 5, nom: 'Hurlement magique',
      proposition: 'Tu veux que ton loup apprenne le <b>hurlement magique</b> ?',
      resultat: 'Ton loup sait maintenant pousser un <b>hurlement magique</b> !',
    },
    {
      id: 'lune', seuil: 10, nom: 'Pelage de lune',
      proposition: 'Tu veux que le pelage de ton loup brille comme <b>la lune</b> ?',
      resultat: 'Le pelage de ton loup brille maintenant comme <b>la lune</b> !',
    },
  ],
  titre: ({ hurlement, lune } = {}) => (hurlement && lune ? 'Loup des étoiles' : hurlement ? 'Loup hurleur' : lune ? 'Loup de lune' : 'Loup'),
  projectile: ({ hurlement } = {}) => (hurlement ? '🌙' : '❄️'),

  emplacements: ['tete', 'dos', 'cou'],
  dessiner: (o = {}) => loupSVG(o),

  habitat: {
    nom: 'Montagne',
    dans: 'dans sa montagne',
    icone: '🏔️',
    decorDefaut: { fond: 'nuit', actifs: [] },
    articles: [
      { id: 'loup-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 0 },
      { id: 'loup-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 15 },
      { id: 'loup-fond-aurore', fond: 'aurore', nom: FONDS.aurore.nom, prix: 20 },
      { id: 'loup-flocons', nom: 'Neige qui tombe', prix: 8 },
      { id: 'loup-sapins', nom: 'Sapins enneigés', prix: 10 },
      { id: 'loup-cristaux', nom: 'Cristaux de glace', prix: 10 },
      { id: 'loup-feu', nom: 'Feu de camp', prix: 12 },
      { id: 'loup-etoile', nom: 'Étoile filante', prix: 12 },
      { id: 'loup-lac', nom: 'Lac gelé', prix: 15 },
      { id: 'loup-meute', nom: 'Meute au loin', prix: 18 },
      { id: 'loup-rocher', nom: 'Rocher du hurlement', prix: 22 },
    ],
    dessiner: montagneSVG,
  },

  amis: [
    { id: 'bebe-loup', nom: 'Flocon le louveteau', apparence: { pelage: 'blanc', motif: 'uni' } },
  ],
};
