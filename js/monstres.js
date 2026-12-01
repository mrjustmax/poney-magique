// Monstres (gentiment grognons) et zones de l'aventure.

const yeuxFaches = (x1, x2, y, r = 14) => `
  <circle cx="${x1}" cy="${y}" r="${r}" fill="#FFFFFF"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#FFFFFF"/>
  <circle cx="${x1 + 2}" cy="${y + 3}" r="${r * 0.5}" fill="#2B1D14"/><circle cx="${x2 - 2}" cy="${y + 3}" r="${r * 0.5}" fill="#2B1D14"/>
  <circle cx="${x1 + 4}" cy="${y}" r="${r * 0.18}" fill="#FFFFFF"/><circle cx="${x2}" cy="${y}" r="${r * 0.18}" fill="#FFFFFF"/>
  <path d="M${x1 - r} ${y - r - 4} L${x1 + r} ${y - r + 4}" stroke="#2B1D14" stroke-width="5" stroke-linecap="round"/>
  <path d="M${x2 + r} ${y - r - 4} L${x2 - r} ${y - r + 4}" stroke="#2B1D14" stroke-width="5" stroke-linecap="round"/>`;

const bouche = (x, y, w = 26) =>
  `<path d="M${x - w / 2} ${y + 4} Q ${x} ${y - 8} ${x + w / 2} ${y + 4}" stroke="#2B1D14" stroke-width="5" fill="none" stroke-linecap="round"/>
   <path d="M${x - 5} ${y - 1} l3 6 l3 -6 Z" fill="#FFFFFF"/>`;

const ESPECES = {
  gloubi: {
    nom: 'Gloubi',
    dessin: (c) => `
      <path d="M28 172 C 18 120 50 48 100 48 C 150 48 182 120 172 172 C 150 182 132 172 116 180 C 100 188 70 176 28 172 Z" fill="${c}"/>
      <path d="M150 168 C 152 182 146 190 142 190 C 138 190 136 182 140 170 Z" fill="${c}"/>
      <ellipse cx="70" cy="80" rx="16" ry="10" fill="#FFFFFF55" transform="rotate(-30 70 80)"/>
      ${yeuxFaches(78, 122, 112)}${bouche(100, 148)}`,
  },
  champi: {
    nom: 'Champi',
    dessin: (c) => `
      <rect x="66" y="104" width="68" height="80" rx="26" fill="#F3E6D0"/>
      <path d="M16 118 C 16 40 184 40 184 118 C 150 128 50 128 16 118 Z" fill="${c}"/>
      <circle cx="60" cy="80" r="11" fill="#FFFFFFCC"/><circle cx="108" cy="64" r="14" fill="#FFFFFFCC"/><circle cx="148" cy="92" r="9" fill="#FFFFFFCC"/>
      ${yeuxFaches(86, 114, 142, 10)}${bouche(100, 170, 20)}`,
  },
  fantomou: {
    nom: 'Fantômou',
    dessin: (c) => `
      <path d="M42 184 L42 96 C 42 46 158 46 158 96 L158 184 L139 168 L120 184 L100 168 L80 184 L61 168 Z" fill="${c}" stroke="#00000022" stroke-width="3"/>
      <ellipse cx="78" cy="106" rx="11" ry="16" fill="#2B1D14"/><ellipse cx="122" cy="106" rx="11" ry="16" fill="#2B1D14"/>
      <circle cx="81" cy="100" r="4" fill="#FFFFFF"/><circle cx="125" cy="100" r="4" fill="#FFFFFF"/>
      <ellipse cx="100" cy="142" rx="10" ry="13" fill="#2B1D14"/>
      <ellipse cx="62" cy="128" rx="9" ry="5" fill="#FF8FB1AA"/><ellipse cx="138" cy="128" rx="9" ry="5" fill="#FF8FB1AA"/>`,
  },
  ronchon: {
    nom: 'Ronchon',
    dessin: (c) => `
      <path d="M26 178 L40 96 L84 54 L142 60 L176 108 L172 178 Z" fill="${c}"/>
      <path d="M84 54 L96 84 L86 100 M142 60 L136 80 M40 150 L58 160" stroke="#00000033" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M26 178 L172 178 L176 108 L150 150 Z" fill="#00000018"/>
      ${yeuxFaches(80, 124, 118)}
      <path d="M80 156 L92 150 L104 156 L116 150 L126 156" stroke="#2B1D14" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  bzzz: {
    nom: 'Bzzz',
    dessin: (c) => `
      <ellipse cx="62" cy="70" rx="30" ry="20" fill="#CFEFFFCC" transform="rotate(-25 62 70)" class="aile-bzzz"/>
      <ellipse cx="138" cy="70" rx="30" ry="20" fill="#CFEFFFCC" transform="rotate(25 138 70)" class="aile-bzzz"/>
      <path d="M84 70 C 80 50 70 40 62 36 M116 70 C 120 50 130 40 138 36" stroke="#2B1D14" stroke-width="4" fill="none"/>
      <circle cx="62" cy="36" r="6" fill="#2B1D14"/><circle cx="138" cy="36" r="6" fill="#2B1D14"/>
      <ellipse cx="100" cy="126" rx="62" ry="54" fill="${c}"/>
      <path d="M50 150 C 80 160 120 160 150 150 M44 124 C 60 130 66 130 70 130 M156 124 C 140 130 134 130 130 130" stroke="#2B1D14" stroke-width="8" fill="none" stroke-linecap="round" opacity=".75"/>
      <path d="M92 178 L100 196 L108 178 Z" fill="#2B1D14"/>
      ${yeuxFaches(80, 120, 108, 13)}${bouche(100, 136, 22)}`,
  },
  dragonnet: {
    nom: 'Dragonnet',
    dessin: (c) => `
      <path d="M150 160 C 186 160 192 132 184 116 C 196 140 180 176 140 176 Z" fill="${c}"/>
      <path d="M44 104 C 10 70 6 120 20 130 C 26 112 36 112 44 120 Z" fill="${c}" opacity=".8"/>
      <path d="M156 104 C 190 70 194 120 180 130 C 174 112 164 112 156 120 Z" fill="${c}" opacity=".8"/>
      <ellipse cx="100" cy="140" rx="58" ry="48" fill="${c}"/>
      <ellipse cx="100" cy="152" rx="34" ry="30" fill="#FFE9B8"/>
      <path d="M70 48 L62 22 L82 42 Z M130 48 L138 22 L118 42 Z" fill="#FFE9B8"/>
      <circle cx="100" cy="80" r="44" fill="${c}"/>
      <ellipse cx="100" cy="100" rx="24" ry="14" fill="#FFE9B8"/>
      <circle cx="92" cy="98" r="3" fill="#2B1D14"/><circle cx="108" cy="98" r="3" fill="#2B1D14"/>
      ${yeuxFaches(80, 120, 72, 12)}
      <path d="M90 110 Q100 118 110 110" stroke="#2B1D14" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M78 184 l0 10 M122 184 l0 10" stroke="${c}" stroke-width="14" stroke-linecap="round"/>`,
  },
};

export function monstreSVG(espece, couleur, classe = '') {
  const e = ESPECES[espece] || ESPECES.gloubi;
  return `<svg class="monstre ${classe}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-label="${e.nom}">
    <ellipse cx="100" cy="194" rx="62" ry="6" fill="#00000022"/>${e.dessin(couleur)}</svg>`;
}

const SURNOMS = ['le Grognon', 'le Gluant', 'le Farceur', 'le Têtu', 'le Bougon', 'le Chatouilleux', 'le Rouspéteur', 'le Boudeur', 'le Gourmand', 'le Ronfleur'];

export const ZONES = [
  {
    nom: 'Prairie des Pâquerettes', fond: ['#E4F4D9', '#9FCF8E'],
    monstres: [['gloubi', '#7BC96F'], ['champi', '#E25B4F'], ['bzzz', '#F2C14E'], ['gloubi', '#5DADE2']],
    chef: ['champi', '#9B59B6', 'Le Grand Champi'],
  },
  {
    nom: 'Forêt Enchantée', fond: ['#DDF1EC', '#7FBFB2'],
    monstres: [['gloubi', '#4FB09A'], ['bzzz', '#A3C94F'], ['fantomou', '#E6F6F1'], ['ronchon', '#8C9A72']],
    chef: ['gloubi', '#2E8B57', 'Gloubi Géant'],
  },
  {
    nom: 'Lac Scintillant', fond: ['#E3EEFB', '#8EB5E6'],
    monstres: [['ronchon', '#8E8AA8'], ['fantomou', '#EFE8FC'], ['gloubi', '#B07FE0'], ['bzzz', '#7FD1E0']],
    chef: ['ronchon', '#5E548E', 'Roc le Roi des Cailloux'],
  },
  {
    nom: 'Montagnes Arc-en-ciel', fond: ['#F1E8FA', '#B9A3DE'],
    monstres: [['fantomou', '#FFFFFF'], ['ronchon', '#A9C4D6'], ['champi', '#5DADE2'], ['gloubi', '#9FE2F2']],
    chef: ['dragonnet', '#5DADE2', 'Dragonnet des Glaces'],
  },
  {
    nom: 'Château des Nuages', fond: ['#FCEAF1', '#EBA9C6'],
    monstres: [['bzzz', '#F48FB1'], ['champi', '#F6C26B'], ['fantomou', '#FDEFF5'], ['gloubi', '#F28C28']],
    chef: ['dragonnet', '#E25B4F', 'Dragonnet Flamboyant'],
  },
];

export const ETAPES_PAR_ZONE = 5; // 4 monstres + 1 chef

/** Le monstre à affronter pour une progression { zone, etape, tour }. */
export function monstreDe(progression) {
  const zone = ZONES[progression.zone % ZONES.length];
  if (progression.etape >= ETAPES_PAR_ZONE - 1) {
    const [espece, couleur, nom] = zone.chef;
    return { espece, couleur, nom, chef: true };
  }
  const [espece, couleur] = zone.monstres[progression.etape];
  const surnom = SURNOMS[(progression.zone * 4 + progression.etape + (progression.tour || 0) * 3) % SURNOMS.length];
  return { espece, couleur, nom: `${ESPECES[espece].nom} ${surnom}`, chef: false };
}
