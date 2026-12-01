// Accessoires à porter (tête, dos, cou), communs à toutes les espèces et à leurs amis.
// Ils sont dessinés dans le repère du poney (viewBox 0 -10 240 236, tourné vers la droite) ;
// chaque espèce les place sur son propre corps grâce à ses « ancres » (une transformation SVG par emplacement).

export const etoile = (x, y, r, fill) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}"/>`;
};
export const coeur = (x, y, s, fill) =>
  `<path d="M${x} ${y + s * 0.9} C ${x - s * 1.4} ${y - s * 0.1} ${x - s * 0.7} ${y - s * 1.1} ${x} ${y - s * 0.35} C ${x + s * 0.7} ${y - s * 1.1} ${x + s * 1.4} ${y - s * 0.1} ${x} ${y + s * 0.9} Z" fill="${fill}"/>`;
export const fleur = (x, y, r, petale, centre = '#FFC93C') =>
  [0, 72, 144, 216, 288].map((a) => {
    const t = (a * Math.PI) / 180;
    return `<circle cx="${(x + r * Math.cos(t)).toFixed(1)}" cy="${(y + r * Math.sin(t)).toFixed(1)}" r="${r * 0.8}" fill="${petale}"/>`;
  }).join('') + `<circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="${centre}"/>`;

const TETE = {
  noeud: () => `<path d="M150 80 L134 68 L136 92 Z" fill="#FF6F9C"/><path d="M150 80 L164 66 L166 90 Z" fill="#FF6F9C"/><circle cx="150" cy="80" r="6" fill="#E04F80"/>`,
  fleur: () => fleur(160, 54, 7, '#FFF3F7'),
  lunettes: () => `<circle cx="186" cy="76" r="14" fill="#FFFFFF33" stroke="#3B2A1E" stroke-width="3.5"/><path d="M172 72 L158 66" stroke="#3B2A1E" stroke-width="3.5" stroke-linecap="round"/>`,
  diademe: () => `<path d="M162 60 Q 180 42 200 58" stroke="#D8DEE9" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="180" cy="49" r="5" fill="#FF6F9C"/><circle cx="168" cy="54" r="3.5" fill="#7FD1E0"/><circle cx="193" cy="52" r="3.5" fill="#7FD1E0"/>`,
  cowboy: () => `<path d="M160 52 C 160 26 200 26 200 52 Z" fill="#B5784A"/><rect x="160" y="44" width="40" height="7" fill="#7A4A2A"/>
    <ellipse cx="180" cy="53" rx="34" ry="8" fill="#A0673A"/>`,
  couronne: () => `<path d="M166 52 L164 30 L175 40 L182 24 L189 40 L200 30 L198 52 Z" fill="#F4C430" stroke="#C99A00" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="182" cy="44" r="4" fill="#E25B4F"/><circle cx="170" cy="46" r="2.5" fill="#4FA3E2"/><circle cx="194" cy="46" r="2.5" fill="#4FA3E2"/>`,
};

const couverture = (fond, bord, motif = '') => `
  <path d="M70 118 C 90 104 138 104 154 118 L150 164 C 130 170 92 170 74 164 Z" fill="${fond}"/>
  <path d="M74 164 C 92 170 130 170 150 164" stroke="${bord}" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${motif}`;

const DOS = {
  selle: () => `
    <path d="M90 118 C 94 102 134 102 138 118 C 134 128 94 128 90 118 Z" fill="#8B4A2B"/>
    <path d="M130 108 C 134 98 142 100 140 110 Z" fill="#6E3820"/>
    <path d="M112 124 L112 152" stroke="#6E3820" stroke-width="4"/>
    <path d="M106 152 L118 152 L116 160 L108 160 Z" fill="none" stroke="#C9A227" stroke-width="3"/>`,
  'couv-coeurs': () => couverture('#FF9EBB', '#FF6F9C', [[94, 130], [118, 140], [136, 126], [102, 152], [128, 156]].map(([x, y]) => coeur(x, y, 6, '#FFFFFF')).join('')),
  'couv-etoiles': () => couverture('#2B2F6B', '#F4C430', [[92, 128], [116, 138], [138, 126], [100, 154], [130, 154]].map(([x, y]) => etoile(x, y, 7, '#FFD54A')).join('')),
  'couv-royale': () => couverture('#7B4FB5', '#F4C430', `<path d="M74 118 L150 118" stroke="#F4C430" stroke-width="4"/>${etoile(112, 140, 12, '#F4C430')}`),
};

const COU = {
  'collier-fleurs': () => [[144, 120, '#FF7FB0'], [150, 130, '#FFD54A'], [159, 135, '#7FD1E0'], [168, 132, '#FF7FB0'], [175, 124, '#B07FE0']]
    .map(([x, y, c]) => fleur(x, y, 4.5, c, '#FFFFFF')).join(''),
  echarpe: () => `<path d="M140 116 C 150 130 170 132 180 120 L184 130 C 170 144 148 142 136 126 Z" fill="#E25B4F"/>
    <path d="M150 132 L144 160 L156 158 L160 134 Z" fill="#E25B4F"/><path d="M146 150 L156 148 M145 156 L155 154" stroke="#FFFFFF" stroke-width="3"/>`,
  clochette: () => `<path d="M140 118 C 150 132 170 134 180 122" stroke="#4FA3E2" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M154 134 C 154 124 168 124 168 134 L170 140 L152 140 Z" fill="#F4C430"/><circle cx="161" cy="142" r="3" fill="#C99A00"/>`,
  papillon: () => `<path d="M176 120 L164 112 L164 130 Z" fill="#4FA3E2"/><path d="M176 120 L188 112 L188 130 Z" fill="#4FA3E2"/><circle cx="176" cy="121" r="4" fill="#2E6FA8"/>`,
};

const DESSINS = { tete: TETE, dos: DOS, cou: COU };

/** Les emplacements où l'on peut porter un accessoire (rayons de la boutique). */
export const EMPLACEMENTS = [
  { id: 'tete', nom: 'Tête', icone: '👑' },
  { id: 'dos', nom: 'Dos', icone: '🏇' },
  { id: 'cou', nom: 'Cou', icone: '🎀' },
];

/** Dessin d'un accessoire, éventuellement déplacé par la transformation (ancre) propre à l'espèce. */
export function accessoireSVG(emplacement, id, transform = '') {
  const f = id && DESSINS[emplacement]?.[id];
  if (!f) return '';
  return transform ? `<g transform="${transform}">${f()}</g>` : f();
}

/** Accessoires en vente. Achetés une fois, ils servent pour tous les animaux de l'enfant et pour ses amis. */
export const ARTICLES_ACCESSOIRES = [
  { id: 'noeud', cat: 'tete', valeur: 'noeud', nom: 'Nœud rose', prix: 6 },
  { id: 'fleur', cat: 'tete', valeur: 'fleur', nom: 'Fleur', prix: 6 },
  { id: 'lunettes', cat: 'tete', valeur: 'lunettes', nom: 'Lunettes', prix: 10 },
  { id: 'diademe', cat: 'tete', valeur: 'diademe', nom: 'Diadème', prix: 18 },
  { id: 'cowboy', cat: 'tete', valeur: 'cowboy', nom: 'Chapeau de cow-boy', prix: 20 },
  { id: 'couronne', cat: 'tete', valeur: 'couronne', nom: 'Couronne', prix: 35 },
  { id: 'selle', cat: 'dos', valeur: 'selle', nom: 'Selle', prix: 12 },
  { id: 'couv-coeurs', cat: 'dos', valeur: 'couv-coeurs', nom: 'Couverture cœurs', prix: 16 },
  { id: 'couv-etoiles', cat: 'dos', valeur: 'couv-etoiles', nom: 'Couverture étoilée', prix: 22 },
  { id: 'couv-royale', cat: 'dos', valeur: 'couv-royale', nom: 'Couverture royale', prix: 30 },
  { id: 'collier-fleurs', cat: 'cou', valeur: 'collier-fleurs', nom: 'Collier de fleurs', prix: 8 },
  { id: 'papillon', cat: 'cou', valeur: 'papillon', nom: 'Nœud papillon', prix: 8 },
  { id: 'clochette', cat: 'cou', valeur: 'clochette', nom: 'Clochette', prix: 12 },
  { id: 'echarpe', cat: 'cou', valeur: 'echarpe', nom: 'Écharpe', prix: 14 },
];
