// L'écurie du joueur : un décor de prairie qu'on embellit avec ses carottes.

let uid = 0;

export const FONDS = {
  jour:    { nom: 'Grand soleil',      ciel: ['#9ED8FF', '#EAF7FF'], colline: '#A8D990', sol: '#8CC77A' },
  coucher: { nom: 'Coucher de soleil', ciel: ['#FF9E7A', '#FFE3B8'], colline: '#B5C97E', sol: '#9DBB6C' },
  nuit:    { nom: 'Nuit étoilée',      ciel: ['#22285E', '#4E56A6'], colline: '#3E6B5A', sol: '#2F5446' },
};

export const DECORS = [
  { id: 'fond-coucher', fond: 'coucher', nom: 'Coucher de soleil', prix: 15 },
  { id: 'fond-nuit', fond: 'nuit', nom: 'Nuit étoilée', prix: 20 },
  { id: 'fleurs', nom: 'Fleurs', prix: 8 },
  { id: 'foin', nom: 'Botte de foin', prix: 8 },
  { id: 'barriere', nom: 'Barrière', prix: 10 },
  { id: 'abreuvoir', nom: 'Abreuvoir', prix: 10 },
  { id: 'papillons', nom: 'Papillons', prix: 12 },
  { id: 'arbre', nom: 'Pommier', prix: 15 },
  { id: 'guirlande', nom: 'Guirlande lumineuse', prix: 15 },
  { id: 'arcenciel', nom: 'Arc-en-ciel', prix: 25 },
];

const nuage = (x, y, s, fill) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><circle cx="0" cy="0" r="26"/><circle cx="30" cy="-12" r="32"/><circle cx="62" cy="0" r="24"/><rect x="0" y="0" width="62" height="24"/></g>`;

const fleurette = (x, y, c) =>
  [0, 72, 144, 216, 288].map((a) => {
    const t = (a * Math.PI) / 180;
    return `<circle cx="${(x + 7 * Math.cos(t)).toFixed(1)}" cy="${(y + 7 * Math.sin(t)).toFixed(1)}" r="5.5" fill="${c}"/>`;
  }).join('') + `<circle cx="${x}" cy="${y}" r="4.5" fill="#FFC93C"/>`;

const papillon = (x, y, c, d) => `<g transform="translate(${x} ${y})"><g class="papillon" style="animation-delay:${d}s">
  <ellipse cx="-8" cy="-4" rx="9" ry="12" fill="${c}"/><ellipse cx="8" cy="-4" rx="9" ry="12" fill="${c}"/>
  <ellipse cx="-6" cy="9" rx="6" ry="7" fill="${c}"/><ellipse cx="6" cy="9" rx="6" ry="7" fill="${c}"/>
  <rect x="-1.5" y="-12" width="3" height="26" rx="1.5" fill="#3B2A1E"/></g></g>`;

const DESSINS = {
  arcenciel: () => ['#FF6B6B', '#FFB347', '#FFE066', '#7BD389', '#5DADE2', '#9B7BE0']
    .map((c, i) => `<path d="M${90 + i * 18} 330 A ${330 - i * 18} ${300 - i * 18} 0 0 1 ${750 - i * 18} 330" stroke="${c}" stroke-width="18" fill="none" opacity=".85"/>`).join(''),
  arbre: () => `<rect x="688" y="200" width="26" height="140" rx="8" fill="#8B5E3C"/>
    <circle cx="700" cy="180" r="62" fill="#5FA052"/><circle cx="652" cy="214" r="42" fill="#5FA052"/><circle cx="748" cy="214" r="42" fill="#5FA052"/>
    ${[[672, 170], [716, 150], [736, 206], [664, 222], [700, 210]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#E25B4F"/>`).join('')}`,
  barriere: () => `<g stroke="#C9B79E" stroke-width="2">
    <rect x="236" y="300" width="430" height="10" rx="4" fill="#FFF8EC"/><rect x="236" y="324" width="430" height="10" rx="4" fill="#FFF8EC"/>
    ${[240, 320, 400, 480, 560, 640].map((x) => `<rect x="${x}" y="288" width="14" height="66" rx="4" fill="#FFF8EC"/>`).join('')}</g>`,
  foin: () => `<rect x="226" y="338" width="96" height="58" rx="18" fill="#E9C46A"/>
    <path d="M240 352 L306 352 M236 368 L312 368 M240 384 L306 384" stroke="#C9A04A" stroke-width="4" stroke-linecap="round"/>
    <rect x="262" y="338" width="10" height="58" fill="#B5823C"/>`,
  abreuvoir: () => `<path d="M560 360 L660 360 L652 396 L568 396 Z" fill="#8B5E3C"/><rect x="566" y="356" width="88" height="10" rx="4" fill="#5DADE2"/>
    <rect x="572" y="394" width="10" height="14" fill="#6E4A2E"/><rect x="640" y="394" width="10" height="14" fill="#6E4A2E"/>`,
  fleurs: () => [[60, 410, '#FF7FB0'], [110, 425, '#FFFFFF'], [330, 420, '#B07FE0'], [380, 432, '#FF7FB0'], [470, 418, '#FFFFFF'], [520, 434, '#FFD54A'], [710, 412, '#FF7FB0'], [760, 428, '#B07FE0'], [250, 430, '#FFD54A']]
    .map(([x, y, c]) => `<path d="M${x} ${y} l0 18" stroke="#4E8F41" stroke-width="3"/>${fleurette(x, y, c)}`).join(''),
  papillons: () => papillon(300, 150, '#FF9EBB', 0) + papillon(520, 110, '#9FD8F5', 0.8) + papillon(610, 200, '#FFD966', 1.6),
  guirlande: () => {
    // Deux festons : y = 20 + 40·|sin|
    const y = (x) => 20 + 40 * Math.abs(Math.sin((x / 800) * 2 * Math.PI));
    const fil = Array.from({ length: 41 }, (_, i) => `${i * 20},${y(i * 20).toFixed(1)}`).join(' ');
    return `<polyline points="${fil}" stroke="#3B2A1E" stroke-width="2" fill="none"/>
      ${Array.from({ length: 15 }, (_, i) => {
        const x = 26 + i * 53;
        return `<circle class="ampoule" style="animation-delay:${(i % 4) * 0.4}s" cx="${x}" cy="${(y(x) + 9).toFixed(1)}" r="8" fill="${['#FFD54A', '#FF7FB0', '#7FD1E0', '#9BE07F'][i % 4]}"/>`;
      }).join('')}`;
  },
};

export function ecurieSVG(fond = 'jour', actifs = []) {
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
  return `<svg class="ecurie" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Écurie">
    <defs><linearGradient id="ciel${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.ciel[0]}"/><stop offset="1" stop-color="${f.ciel[1]}"/></linearGradient></defs>
    <rect width="800" height="450" fill="url(#ciel${id})"/>
    ${astre}
    ${nuage(120, 90, 1, nuageCouleur)}${nuage(430, 60, 0.8, nuageCouleur)}
    ${dessin('arcenciel')}
    <path d="M0 290 C 160 230 330 280 480 250 C 620 225 720 260 800 240 L800 450 L0 450 Z" fill="${f.colline}"/>
    <g>
      <path d="M14 200 L120 124 L226 200 Z" fill="#8E3029"/>
      <rect x="30" y="196" width="180" height="150" fill="#C94A3E"/>
      <path d="M14 200 L120 124 L226 200" stroke="#FFF8EC" stroke-width="8" fill="none" stroke-linejoin="round"/>
      <circle cx="120" cy="170" r="17" fill="#FFF8EC"/><circle cx="120" cy="170" r="11" fill="#5A3B22"/>
      <rect x="82" y="250" width="76" height="96" fill="#FFF8EC"/>
      <path d="M86 254 L154 342 M154 254 L86 342" stroke="#C94A3E" stroke-width="7"/>
      <rect x="82" y="250" width="76" height="96" fill="none" stroke="#FFF8EC" stroke-width="6"/>
    </g>
    ${dessin('arbre')}
    ${dessin('guirlande')}
    ${dessin('barriere')}
    <path d="M0 340 C 200 320 500 345 800 325 L800 450 L0 450 Z" fill="${f.sol}"/>
    ${dessin('foin')}${dessin('abreuvoir')}${dessin('fleurs')}${dessin('papillons')}
  </svg>`;
}
