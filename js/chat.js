// L'espèce « chat » : un chat dodu (pelage et motif au choix) qui gagne une cape magique, puis des bottes magiques.
// Il vit dans un salon douillet. Vue de profil, tourné vers la droite (même repère que le poney).
import { accessoireSVG, etoile, coeur } from './accessoires.js';
import { oeilSVG, REF, ancre } from './commun.js';

let uid = 0;

const PELAGES = {
  roux:   { nom: 'Roux',      c: '#F2A65A', ombre: '#D9853A', motif: '#C46A24' },
  gris:   { nom: 'Gris',      c: '#B3B8C2', ombre: '#9399A5', motif: '#6E7480' },
  noir:   { nom: 'Noir',      c: '#4A4252', ombre: '#332C3A', motif: '#24202A' },
  blanc:  { nom: 'Blanc',     c: '#F8F5FB', ombre: '#DCD6E4', motif: '#B9B2C4' },
  creme:  { nom: 'Crème',     c: '#F3DDB5', ombre: '#DCC08E', motif: '#B9935A' },
  rose:   { nom: 'Rose',      c: '#F6B8CF', ombre: '#DE94B1', motif: '#C46A8E' },
  bleu:   { nom: 'Bleu ciel', c: '#A9D4F5', ombre: '#84B5DD', motif: '#5B8FBF' },
  violet: { nom: 'Lilas',     c: '#C7ABEE', ombre: '#A688D5', motif: '#7F5FB5' },
};

const MOTIFS = {
  uni:         { nom: 'Uni' },
  rayures:     { nom: 'Rayures' },
  taches:      { nom: 'Taches' },
  chaussettes: { nom: 'Chaussettes blanches' },
  etoiles:     { nom: 'Étoiles' },
  coeurs:      { nom: 'Cœurs' },
};

const ANCRES = { tete: ancre(186, 94, 0.95, 0, REF.tete), cou: ancre(168, 130, 0.9, 0, REF.cou), dos: ancre(108, 150, 0.95, 0, REF.dos) };

/**
 * Dessine le chat.
 * pelage, motif : ids ; evolution : { cape, bottes } ; tete, dos, cou : ids d'accessoires ou null.
 */
export function chatSVG({ pelage = 'roux', motif = 'uni', evolution = {}, tete = null, dos = null, cou = null, humeur = 'normal', classe = '', petit = false } = {}) {
  ++uid;
  const p = PELAGES[pelage] || PELAGES.roux;
  const { cape = false, bottes = false } = evolution;
  const blanc = pelage === 'blanc' ? '#FFFFFF' : '#FFF8F2';
  const chaussettes = motif === 'chaussettes';
  const jambe = (x, y0, fill) => `<rect x="${x}" y="${y0}" width="19" height="${204 - y0}" rx="8" fill="${fill}"/>
    ${chaussettes ? `<rect x="${x}" y="186" width="19" height="18" rx="7" fill="${blanc}"/>` : ''}
    <ellipse cx="${x + 11}" cy="204" rx="12" ry="6" fill="${chaussettes ? blanc : fill}"/>
    ${bottes ? `<path d="M${x - 1} 182 L${x + 20} 182 L${x + 20} 200 C ${x + 26} 200 ${x + 26} 208 ${x + 20} 208 L${x - 1} 208 Z" fill="#E25B4F"/>
      <rect x="${x - 3}" y="179" width="25" height="7" rx="3" fill="#F4C430"/>` : ''}`;

  const dessinMotif = {
    uni: '',
    rayures: `<g stroke="${p.motif}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7">
      <path d="M84 122 q-4 12 0 22 M102 118 q-4 14 0 26 M120 118 q-4 14 0 26 M138 122 q-4 12 0 22"/></g>`,
    taches: `<g fill="${p.motif}" opacity=".6"><ellipse cx="88" cy="140" rx="16" ry="12"/><ellipse cx="128" cy="130" rx="12" ry="9"/><ellipse cx="112" cy="166" rx="10" ry="7"/></g>`,
    chaussettes: `<ellipse cx="146" cy="160" rx="18" ry="22" fill="${blanc}"/>`,
    etoiles: `<g>${[[86, 136], [110, 126], [132, 140], [100, 160]].map(([x, y]) => etoile(x, y, 7, '#FFD54A')).join('')}</g>`,
    coeurs: `<g>${[[86, 136], [110, 126], [132, 140], [100, 160]].map(([x, y]) => coeur(x, y, 6, '#FF7FB0')).join('')}</g>`,
  }[motif] || '';
  const queueMotif = motif === 'rayures'
    ? `<path d="M44 108 l10 4 M40 92 l12 0 M46 78 l10 -4" stroke="${p.motif}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`
    : motif === 'chaussettes' ? `<circle cx="50" cy="72" r="8" fill="${blanc}"/>` : '';
  const teteMotif = motif === 'rayures'
    ? `<path d="M170 64 l2 10 M180 62 l0 10 M190 64 l-2 10" stroke="${p.motif}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`
    : motif === 'taches' ? `<ellipse cx="166" cy="78" rx="12" ry="10" fill="${p.motif}" opacity=".6"/>` : '';

  return `<svg class="poney espece-chat ${petit ? 'petit' : ''} ${classe}" viewBox="0 -10 240 236" xmlns="http://www.w3.org/2000/svg" aria-label="Chat">
    <ellipse cx="116" cy="214" rx="80" ry="7" fill="#00000022"/>
    ${cape ? `<path d="M160 118 C 128 110 76 120 48 182 C 76 172 104 178 130 168 C 144 158 154 140 166 130 Z" fill="#5E3C99"/>` : ''}
    <path d="M62 150 C 32 142 26 104 50 72" stroke="${p.c}" stroke-width="15" fill="none" stroke-linecap="round"/>
    ${queueMotif}
    ${jambe(90, 168, p.ombre)}${jambe(140, 168, p.ombre)}
    <ellipse cx="110" cy="152" rx="56" ry="34" fill="${p.c}"/>
    ${dessinMotif}
    ${jambe(70, 170, p.c)}${jambe(154, 170, p.c)}
    ${cape ? `<path d="M164 120 C 134 112 92 120 62 168 C 88 160 112 162 132 154 C 146 146 156 134 168 128 Z" fill="#7B4FB5"/>
      ${[[92, 150], [118, 142], [140, 132], [104, 160]].map(([x, y]) => etoile(x, y, 6, '#FFD54A')).join('')}
      <circle cx="164" cy="124" r="6" fill="#F4C430" stroke="#C99A00" stroke-width="2"/>` : ''}
    ${accessoireSVG('dos', dos, ANCRES.dos)}
    <path d="M152 70 L158 30 L182 58 Z" fill="${p.c}"/><path d="M158 62 L161 42 L174 58 Z" fill="#FFB3C7"/>
    <path d="M182 56 L204 30 L212 66 Z" fill="${p.c}"/><path d="M188 58 L202 40 L206 62 Z" fill="#FFB3C7"/>
    <circle cx="180" cy="96" r="37" fill="${p.c}"/>
    ${teteMotif}
    <ellipse cx="204" cy="112" rx="17" ry="12" fill="${chaussettes ? blanc : p.c}"/>
    <path d="M208 102 L218 102 L213 109 Z" fill="#FF8FB1"/>
    <path d="M213 109 q-4 6 -9 4 M213 109 q4 6 9 4" stroke="${p.ombre === '#332C3A' ? '#8E8898' : p.ombre}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <ellipse cx="190" cy="112" rx="7" ry="4" fill="#FF8FB1" opacity=".45"/>
    <path d="M212 112 L238 106 M212 116 L238 118 M210 120 L234 128" stroke="${pelage === 'noir' ? '#9A92A6' : '#7D6680'}" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
    ${oeilSVG(194, 90, 0.9, humeur)}
    ${accessoireSVG('cou', cou, ANCRES.cou)}
    ${accessoireSVG('tete', tete, ANCRES.tete)}
    ${bottes ? `<g class="etincelles">${etoile(66, 196, 5, '#FFD54A')}${etoile(182, 194, 5, '#FFD54A')}${etoile(128, 200, 4, '#FFE066')}</g>` : ''}
  </svg>`;
}

// ---------- Le salon ----------

const FONDS = {
  jour:    { nom: 'Salon ensoleillé',  mur: '#FFE9D6', motifMur: '#FBD9BC', sol: '#C98E5A', lame: '#B07A4A', ciel: ['#9ED8FF', '#EAF7FF'] },
  coucher: { nom: 'Soirée douce',      mur: '#F7D2C4', motifMur: '#EFC0AE', sol: '#BC8152', lame: '#A26E44', ciel: ['#FF9E7A', '#FFE3B8'] },
  nuit:    { nom: 'Nuit étoilée',      mur: '#5E5384', motifMur: '#544A78', sol: '#7A5638', lame: '#674830', ciel: ['#22285E', '#4E56A6'] },
};

const pelote = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>
  <path d="M${x - r * 0.7} ${y - r * 0.4} q${r * 0.7} ${r * 0.6} ${r * 1.4} 0 M${x - r * 0.8} ${y + r * 0.2} q${r * 0.8} ${r * 0.5} ${r * 1.6} 0 M${x - r * 0.2} ${y - r * 0.9} q${r * 0.5} ${r * 0.9} 0 ${r * 1.8}" stroke="#FFFFFF88" stroke-width="2.5" fill="none"/>`;
const coussin = (x, y, c) => `<rect x="${x - 34}" y="${y - 18}" width="68" height="36" rx="16" fill="${c}"/><circle cx="${x}" cy="${y}" r="4" fill="#FFFFFF99"/>`;

const DESSINS = {
  'chat-tapis': () => `<ellipse cx="420" cy="404" rx="190" ry="32" fill="#B07FE0" opacity=".85"/><ellipse cx="420" cy="404" rx="150" ry="22" fill="none" stroke="#FFD54A" stroke-width="5" stroke-dasharray="14 10"/>`,
  'chat-tableau': () => `<rect x="280" y="60" width="110" height="84" rx="6" fill="#C99A00"/><rect x="290" y="70" width="90" height="64" fill="#BFE6FF"/>
    <path d="M314 104 L300 94 L300 114 Z" fill="#FF9F43"/><ellipse cx="330" cy="104" rx="20" ry="12" fill="#FF9F43"/><circle cx="340" cy="100" r="2.5" fill="#2B1D14"/>
    <circle cx="360" cy="86" r="4" fill="#FFFFFFAA"/><circle cx="366" cy="78" r="2.5" fill="#FFFFFFAA"/>`,
  'chat-cheminee': () => `<rect x="250" y="190" width="160" height="160" fill="#C9705A"/>
    <rect x="240" y="180" width="180" height="18" rx="4" fill="#8B4A2B"/>
    ${[0, 1, 2, 3].map((r) => (r % 2 ? [0, 1] : [0, 1, 2]).map((c) => `<rect x="${252 + c * 52 + (r % 2) * 26}" y="${202 + r * 36}" width="48" height="32" fill="#D98670" opacity=".6"/>`).join('')).join('')}
    <path d="M282 350 L282 270 C 282 238 378 238 378 270 L378 350 Z" fill="#3B2A2A"/>
    <g class="ampoule"><path d="M330 348 C 300 340 304 300 318 288 C 318 306 328 306 330 290 C 340 304 350 300 348 284 C 364 300 362 340 330 348 Z" fill="#FF9F43"/>
    <path d="M330 346 C 316 340 318 318 326 310 C 328 322 334 322 336 312 C 344 322 344 340 330 346 Z" fill="#FFE066"/></g>
    <rect x="300" y="340" width="60" height="8" rx="3" fill="#6E4A2E"/>`,
  'chat-plante': () => `<path d="M500 224 L496 196 L524 196 L520 224 Z" fill="#E07B5A"/>
    ${[[-30, '#5FA052'], [0, '#4E9A4A'], [30, '#5FA052']].map(([a, c]) => `<ellipse cx="510" cy="176" rx="8" ry="22" fill="${c}" transform="rotate(${a} 510 196)"/>`).join('')}`,
  'chat-aquarium': () => `<ellipse cx="628" cy="200" rx="28" ry="26" fill="#BFE6FF" opacity=".8" stroke="#FFFFFF" stroke-width="3"/>
    <rect x="606" y="172" width="44" height="6" rx="3" fill="#FFFFFF"/>
    <path d="M622 204 L612 196 L612 212 Z" fill="#FF9F43"/><ellipse cx="632" cy="204" rx="11" ry="7" fill="#FF9F43"/><circle cx="638" cy="202" r="1.8" fill="#2B1D14"/>
    <path d="M616 222 q6 -8 12 0 q6 -8 12 0" stroke="#5FA052" stroke-width="3" fill="none"/>`,
  'chat-griffoir': () => `<rect x="712" y="190" width="18" height="160" fill="#D9B37A"/>
    ${[200, 230, 260, 290, 320].map((y) => `<path d="M712 ${y} L730 ${y + 8}" stroke="#B5823C" stroke-width="3"/>`).join('')}
    <rect x="680" y="176" width="90" height="16" rx="6" fill="#B07FE0"/><rect x="694" y="270" width="70" height="14" rx="6" fill="#B07FE0"/>
    <rect x="676" y="340" width="96" height="16" rx="6" fill="#8E5FC8"/>
    <path d="M760 192 L760 214" stroke="#F4C430" stroke-width="2"/>${pelote(760, 222, 9, '#FF7FB0')}`,
  'chat-coussins': () => coussin(620, 404, '#FF9EBB') + coussin(690, 412, '#7FD1E0') + coussin(654, 382, '#FFD54A'),
  'chat-pelote': () => `${pelote(470, 412, 16, '#FF7FB0')}${pelote(560, 424, 13, '#7FD1E0')}
    <path d="M486 414 C 510 430 530 410 548 422" stroke="#FF7FB0" stroke-width="2.5" fill="none"/>`,
};

export function salonSVG(fond = 'jour', actifs = []) {
  const id = ++uid;
  const f = FONDS[fond] || FONDS.jour;
  const a = new Set(actifs);
  const dessin = (k) => (a.has(k) ? DESSINS[k]() : '');
  const dehors = fond === 'nuit'
    ? `<circle cx="618" cy="96" r="18" fill="#FFF6C8"/><circle cx="626" cy="90" r="16" fill="${f.ciel[0]}"/>
       ${[[500, 80], [540, 120], [580, 70], [650, 150], [520, 170]].map(([x, y], i) => `<circle class="scintille" style="animation-delay:${i * 0.4}s" cx="${x}" cy="${y}" r="2.5" fill="#FFF"/>`).join('')}`
    : fond === 'coucher'
      ? `<circle cx="570" cy="190" r="36" fill="#FF7A4A" opacity=".9"/>`
      : `<circle cx="620" cy="90" r="22" fill="#FFD54A"/><g fill="#FFFFFF"><circle cx="520" cy="130" r="14"/><circle cx="538" cy="124" r="18"/><circle cx="556" cy="132" r="12"/></g>`;
  return `<svg class="ecurie salon" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Salon">
    <defs><linearGradient id="vitre${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.ciel[0]}"/><stop offset="1" stop-color="${f.ciel[1]}"/></linearGradient>
      <pattern id="papier${id}" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="4" fill="${f.motifMur}"/><circle cx="0" cy="0" r="4" fill="${f.motifMur}"/><circle cx="40" cy="0" r="4" fill="${f.motifMur}"/><circle cx="0" cy="40" r="4" fill="${f.motifMur}"/><circle cx="40" cy="40" r="4" fill="${f.motifMur}"/></pattern></defs>
    <rect width="800" height="450" fill="${f.mur}"/>
    <rect width="800" height="340" fill="url(#papier${id})"/>
    <rect x="480" y="50" width="180" height="170" rx="6" fill="url(#vitre${id})"/>
    ${dehors}
    <path d="M570 50 L570 220 M480 135 L660 135" stroke="#FFFFFF" stroke-width="8"/>
    <rect x="480" y="50" width="180" height="170" rx="6" fill="none" stroke="#FFFFFF" stroke-width="10"/>
    <rect x="466" y="218" width="208" height="12" rx="4" fill="#FFFFFF"/>
    <path d="M462 40 C 476 90 470 160 486 230 L452 230 C 448 160 450 90 448 40 Z" fill="#FF9EBB"/>
    <path d="M678 40 C 664 90 670 160 654 230 L688 230 C 692 160 690 90 692 40 Z" fill="#FF9EBB"/>
    <rect x="440" y="32" width="260" height="10" rx="5" fill="#B5824C"/>
    ${dessin('chat-tableau')}${dessin('chat-plante')}${dessin('chat-aquarium')}
        <rect x="0" y="330" width="800" height="14" fill="#FFFFFF" opacity=".7"/>
    <rect x="0" y="344" width="800" height="106" fill="${f.sol}"/>
    ${[372, 402, 432].map((y) => `<path d="M0 ${y} L800 ${y}" stroke="${f.lame}" stroke-width="2"/>`).join('')}
    ${[[120, 344, 372], [380, 372, 402], [610, 344, 372], [250, 402, 432], [700, 402, 432], [480, 432, 450]].map(([x, y1, y2]) => `<path d="M${x} ${y1} L${x} ${y2}" stroke="${f.lame}" stroke-width="2"/>`).join('')}
    ${dessin('chat-cheminee')}${dessin('chat-tapis')}
    <g>
      <ellipse cx="130" cy="380" rx="112" ry="30" fill="#B5823C"/>
      <path d="M18 380 C 22 330 238 330 242 380 C 230 404 30 404 18 380 Z" fill="#C99A5A"/>
      ${[40, 70, 100, 130, 160, 190, 220].map((x) => `<path d="M${x} ${352 + Math.abs(x - 130) * 0.15} L${x} 396" stroke="#B5823C" stroke-width="3"/>`).join('')}
      <ellipse cx="130" cy="356" rx="92" ry="18" fill="#FF9EBB"/>
      <ellipse cx="130" cy="352" rx="70" ry="10" fill="#FFC2D1"/>
    </g>
    ${dessin('chat-griffoir')}${dessin('chat-coussins')}${dessin('chat-pelote')}
  </svg>`;
}

export default {
  id: 'chat',
  nom: 'Chat',
  ton: 'ton chat',
  le: 'le chat',
  il: 'il',
  icone: '🐱',
  friandise: { une: 'poisson', des: 'poissons', icone: '🐟' },

  couleurs: [
    {
      id: 'pelage', nom: 'Pelage', icone: '🎨', titre: 'Couleur du chat', prefixe: 'chat-pelage-',
      options: Object.fromEntries(Object.entries(PELAGES).map(([k, v]) => [k, { nom: v.nom, c: v.c }])),
      gratuites: ['roux', 'gris', 'noir', 'blanc'],
      prix: (k) => (k === 'creme' ? 15 : 20),
    },
    {
      id: 'motif', nom: 'Motif', icone: '🐾', titre: 'Motif du pelage', prefixe: 'chat-motif-', vignettes: true,
      options: Object.fromEntries(Object.entries(MOTIFS).map(([k, v]) => [k, { nom: v.nom }])),
      gratuites: ['uni', 'rayures', 'taches', 'chaussettes'],
      prix: () => 25,
    },
  ],
  apparenceDefaut: { pelage: 'roux', motif: 'rayures' },

  evolutions: [
    {
      id: 'cape', seuil: 5, nom: 'Cape magique',
      proposition: 'Tu veux offrir une <b>cape magique</b> à ton chat ?',
      resultat: 'Ton chat porte maintenant une <b>cape magique</b> !',
    },
    {
      id: 'bottes', seuil: 10, nom: 'Bottes magiques',
      proposition: 'Tu veux offrir des <b>bottes magiques</b> à ton chat ?',
      resultat: 'Ton chat a maintenant des <b>bottes magiques</b> !',
    },
  ],
  titre: ({ cape, bottes } = {}) => (cape && bottes ? 'Super chat' : cape ? 'Chat magicien' : bottes ? 'Chat voyageur' : 'Chat'),
  projectile: ({ cape } = {}) => (cape ? '⭐' : '🧶'),

  emplacements: ['tete', 'dos', 'cou'],
  dessiner: (o = {}) => chatSVG(o),

  habitat: {
    nom: 'Salon',
    dans: 'dans son panier',
    icone: '🛋️',
    decorDefaut: { fond: 'jour', actifs: [] },
    articles: [
      { id: 'chat-fond-jour', fond: 'jour', nom: FONDS.jour.nom, prix: 0 },
      { id: 'chat-fond-coucher', fond: 'coucher', nom: FONDS.coucher.nom, prix: 15 },
      { id: 'chat-fond-nuit', fond: 'nuit', nom: FONDS.nuit.nom, prix: 20 },
      { id: 'chat-pelote', nom: 'Pelotes de laine', prix: 8 },
      { id: 'chat-coussins', nom: 'Coussins', prix: 8 },
      { id: 'chat-plante', nom: 'Plante', prix: 10 },
      { id: 'chat-tableau', nom: 'Tableau', prix: 10 },
      { id: 'chat-tapis', nom: 'Tapis', prix: 12 },
      { id: 'chat-aquarium', nom: 'Bocal à poisson', prix: 15 },
      { id: 'chat-griffoir', nom: 'Arbre à chat', prix: 18 },
      { id: 'chat-cheminee', nom: 'Cheminée', prix: 25 },
    ],
    dessiner: salonSVG,
  },

  amis: [
    { id: 'bebe-chat', nom: 'Moustache le chaton', apparence: { pelage: 'gris', motif: 'chaussettes' } },
  ],
};
