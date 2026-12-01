// Petits éléments de dessin partagés par les espèces (même style partout).

export const ARC = ['#FF6B6B', '#FFB347', '#FFE066', '#7BD389', '#5DADE2', '#9B7BE0'];

/** Dégradé arc-en-ciel horizontal (pour une couleur « arc-en-ciel »), à mettre dans <defs>. */
export const degradeArc = (id, x1 = 20, x2 = 190) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="0" x2="${x2}" y2="0">
  ${ARC.map((c, i) => `<stop offset="${(i / (ARC.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;

/** L'œil (normal, joyeux ou endormi avec ses « z »), centré en (x, y), à l'échelle s, regard vers la droite. */
export function oeilSVG(x, y, s, humeur) {
  const g = (contenu) => `<g transform="translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ''}">${contenu}</g>`;
  if (humeur === 'joie') return g('<path d="M-8 2 q8 -10 16 0" stroke="#2B1D14" stroke-width="4" fill="none" stroke-linecap="round"/>');
  if (humeur === 'dodo') {
    const zx = Math.min(x + 10, 205); // les « z » ne doivent pas sortir du dessin (240 de large)
    const zy = Math.max(y - 20, 44);
    return `${g('<path d="M-8 0 q8 7 16 0" stroke="#2B1D14" stroke-width="4" fill="none" stroke-linecap="round"/>')}
         <g class="zzz" fill="#8E6CCB" font-family="system-ui, sans-serif" font-weight="900">
           <text x="${zx}" y="${zy}" font-size="15">z</text><text x="${zx + 8}" y="${zy - 14}" font-size="19">z</text><text x="${zx + 15}" y="${zy - 30}" font-size="24">Z</text></g>`;
  }
  return g(`<g class="oeil"><ellipse cx="0" cy="0" rx="9" ry="11" fill="#2B1D14"/><circle cx="3" cy="-5" r="3.6" fill="#FFF"/><circle cx="-3" cy="5" r="1.6" fill="#FFF"/></g>
         <path d="M7 -9 l6 -5 M9 -4 l7 -2" stroke="#2B1D14" stroke-width="2.5" stroke-linecap="round"/>`);
}

/** Les accessoires sont dessinés pour le poney : ces points de référence (centre de la tête, du collier,
 * de la couverture) servent à les replacer sur une autre espèce avec ancre(). */
export const REF = { tete: [182, 80], cou: [160, 126], dos: [112, 137] };
export const ancre = (x, y, s, r, [rx, ry]) => `translate(${x} ${y}) rotate(${r}) scale(${s}) translate(${-rx} ${-ry})`;
