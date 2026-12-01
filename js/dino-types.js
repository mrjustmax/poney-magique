// Les types de dinosaures (stégosaure, T-rex, diplodocus…), tous dans le repère du poney :
// viewBox 0 -10 240 236, tourné vers la droite, pattes au sol vers y = 206.
//
// Chaque type donne :
//   nom ; oeil: [x, y, échelle] ; crete: [x, y, échelle] (haut de la tête, pour la magie « crête ») ;
//   bouche: [x, y] et queue: [x, y] (pour les étincelles) ;
//   ancres: { tete, cou, dos } : transformations SVG qui posent les accessoires du poney sur ce corps ;
//   arriere(c), corps(c), tete(c) : les trois couches du dessin (les accessoires du dos vont entre corps et tête).
// c = { corps, ombre, ventre, acc, trait, pic(x, y, h, angle), jambe(x, y0, fill, largeur), taches(liste) }.

import { REF, ancre } from './commun.js';

const { tete: TETE, cou: COU, dos: DOS } = REF;

const blush = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${7 * s}" ry="${4 * s}" fill="#FF8FB1" opacity=".45"/>`;
const narine = (x, y, c) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="2" fill="${c.ombre}"/>`;
const dents = (pts) => pts.map(([x, y]) => `<path d="M${x} ${y} l3 6 l3 -6 Z" fill="#FFFFFF"/>`).join('');

export const TYPES = {
  stego: {
    nom: 'Stégosaure',
    oeil: [194, 66, 1], crete: [187, 48, 1], bouche: [226, 106], queue: [12, 188],
    ancres: { tete: 'translate(8 -6)', cou: 'translate(12 -14)', dos: 'translate(0 4)' },
    arriere: (c) => `${c.pic(52, 150, 10, -55)}${c.pic(36, 162, 8, -60)}
      <path d="M70 136 C 42 142 22 164 6 194 C 30 184 54 178 78 174 Z" fill="${c.corps}"/>
      ${c.jambe(88, 160, c.ombre)}${c.jambe(138, 160, c.ombre)}
      ${c.pic(70, 118, 16, -24)}${c.pic(88, 111, 22, -12)}${c.pic(108, 108, 26, 0)}${c.pic(128, 109, 22, 12)}${c.pic(146, 114, 16, 22)}
      ${c.pic(158, 104, 12, 36)}${c.pic(168, 90, 10, 40)}`,
    corps: (c) => `<ellipse cx="112" cy="150" rx="64" ry="42" fill="${c.corps}"/>
      <ellipse cx="120" cy="168" rx="44" ry="18" fill="${c.ventre}"/>
      ${c.taches([[84, 136, 6], [100, 126, 4], [132, 130, 5], [76, 156, 4]])}
      ${c.jambe(72, 164, c.corps)}${c.jambe(152, 162, c.corps)}
      <path d="M140 134 C 146 110 158 92 172 82 L200 94 C 188 106 178 126 174 152 Z" fill="${c.corps}"/>`,
    tete: (c) => `<ellipse cx="190" cy="74" rx="32" ry="26" fill="${c.corps}"/>
      <ellipse cx="212" cy="84" rx="20" ry="16" fill="${c.corps}"/>
      ${blush(200, 88)}${narine(223, 78, c)}
      <path d="M206 94 q9 6 18 -2" stroke="${c.ombre}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  },

  trex: {
    nom: 'T-rex',
    oeil: [190, 66, 1], crete: [184, 48, 1], bouche: [226, 118], queue: [8, 146],
    ancres: { tete: ancre(186, 74, 0.95, 0, TETE), cou: ancre(178, 110, 0.95, 0, COU), dos: ancre(118, 134, 0.9, -22, DOS) },
    arriere: (c) => `${c.pic(62, 118, 8, -75)}${c.pic(36, 126, 6, -70)}
      <path d="M92 118 C 60 112 28 122 4 144 C 30 146 62 150 94 160 Z" fill="${c.corps}"/>
      <ellipse cx="104" cy="160" rx="18" ry="24" fill="${c.ombre}"/>${c.jambe(96, 166, c.ombre, 18)}
      ${c.pic(85, 116, 10, -30)}${c.pic(106, 102, 12, -15)}${c.pic(131, 97, 12, 0)}${c.pic(153, 102, 9, 15)}${c.pic(168, 88, 8, 30)}`,
    corps: (c) => `<ellipse cx="120" cy="136" rx="50" ry="38" fill="${c.corps}" transform="rotate(-22 120 136)"/>
      <ellipse cx="136" cy="150" rx="28" ry="20" fill="${c.ventre}" transform="rotate(-22 136 150)"/>
      ${c.taches([[100, 124, 5], [118, 112, 4], [92, 142, 4]])}
      <ellipse cx="122" cy="164" rx="24" ry="28" fill="${c.corps}"/>${c.jambe(114, 174, c.corps, 24)}
      <path d="M146 112 C 156 96 168 86 180 80 L200 100 C 188 110 176 122 166 138 Z" fill="${c.corps}"/>
      <path d="M160 128 C 170 128 178 134 178 142 C 176 147 171 147 170 142 C 169 138 165 136 160 136 Z" fill="${c.corps}" stroke="${c.ombre}" stroke-width="1.5"/>`,
    tete: (c) => `<ellipse cx="186" cy="74" rx="34" ry="28" fill="${c.corps}"/>
      <path d="M190 62 C 214 58 234 66 236 82 C 238 98 224 106 202 106 L190 104 Z" fill="${c.corps}"/>
      ${dents([[204, 97], [214, 98], [224, 96]])}
      <path d="M194 97 Q 214 101 234 92" stroke="${c.ombre}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${blush(196, 88)}${narine(228, 72, c)}`,
  },

  diplo: {
    nom: 'Diplodocus',
    oeil: [199, 37, 0.75], crete: [196, 26, 0.7], bouche: [224, 62], queue: [6, 170],
    ancres: { tete: ancre(196, 42, 0.62, 0, TETE), cou: ancre(178, 70, 0.6, 0, COU), dos: ancre(100, 148, 1, 0, DOS) },
    arriere: (c) => `<path d="M58 140 C 36 138 16 148 2 170 C 4 176 10 176 14 170 C 26 158 42 158 60 162 Z" fill="${c.corps}"/>
      ${c.jambe(76, 160, c.ombre, 20)}${c.jambe(134, 160, c.ombre, 20)}
      ${c.pic(64, 124, 6, -30)}${c.pic(82, 115, 7, -15)}${c.pic(100, 112, 7, 0)}${c.pic(118, 114, 7, 10)}
      ${c.pic(140, 104, 6, -38)}${c.pic(155, 84, 6, -38)}${c.pic(169, 64, 5, -38)}`,
    corps: (c) => `<ellipse cx="100" cy="146" rx="58" ry="34" fill="${c.corps}"/>
      <ellipse cx="104" cy="162" rx="40" ry="14" fill="${c.ventre}"/>
      ${c.taches([[78, 134, 5], [96, 126, 4], [120, 130, 5]])}
      ${c.jambe(58, 164, c.corps, 20)}${c.jambe(118, 164, c.corps, 20)}
      <path d="M124 124 C 146 98 164 70 184 44 L204 52 C 186 78 170 110 160 146 Z" fill="${c.corps}"/>`,
    tete: (c) => `<ellipse cx="196" cy="42" rx="22" ry="17" fill="${c.corps}"/>
      <ellipse cx="214" cy="48" rx="14" ry="11" fill="${c.corps}"/>
      ${blush(202, 52, 0.7)}${narine(222, 44, c)}
      <path d="M208 55 q6 4 12 -1" stroke="${c.ombre}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  },

  trice: {
    nom: 'Tricératops',
    oeil: [186, 112, 0.85], crete: [158, 66, 0.8], bouche: [230, 146], queue: [8, 178],
    ancres: { tete: ancre(186, 118, 0.8, 0, TETE), cou: ancre(166, 138, 0.8, 10, COU), dos: ancre(100, 150, 1, 0, DOS) },
    arriere: (c) => `<path d="M50 142 C 30 146 16 160 6 178 C 24 176 40 170 58 168 Z" fill="${c.corps}"/>
      ${c.jambe(78, 162, c.ombre, 24)}${c.jambe(126, 162, c.ombre, 24)}`,
    corps: (c) => `<ellipse cx="100" cy="148" rx="62" ry="40" fill="${c.corps}"/>
      <ellipse cx="106" cy="166" rx="42" ry="16" fill="${c.ventre}"/>
      ${c.taches([[70, 136, 6], [90, 124, 4], [118, 128, 5]])}
      ${c.jambe(60, 166, c.corps, 24)}${c.jambe(112, 166, c.corps, 24)}
      <g transform="rotate(-25 162 106)">
        <ellipse cx="162" cy="106" rx="34" ry="42" fill="${c.acc}" ${c.trait}/>
        <ellipse cx="164" cy="110" rx="22" ry="30" fill="#FFFFFF33"/>
        ${[-70, -35, 0, 35, 70, 105].map((a) => {
          const t = ((a - 90) * Math.PI) / 180;
          return `<circle cx="${(162 + 34 * Math.cos(t)).toFixed(1)}" cy="${(106 + 42 * Math.sin(t)).toFixed(1)}" r="5" fill="${c.ombre}"/>`;
        }).join('')}
      </g>`,
    tete: (c) => `<path d="M166 102 C 170 86 180 74 196 66 C 188 80 182 92 180 106 Z" fill="#EFE2C2" stroke="#D8C79E" stroke-width="2"/>
      <ellipse cx="186" cy="118" rx="30" ry="24" fill="${c.corps}"/>
      <path d="M196 106 C 218 104 234 116 234 128 C 228 136 212 138 198 132 Z" fill="${c.corps}"/>
      <path d="M226 118 C 232 122 236 128 234 132 C 230 134 226 132 224 128 Z" fill="${c.ombre}"/>
      <path d="M176 102 C 182 86 194 72 212 64 C 202 78 194 90 190 104 Z" fill="#FFF3D6" stroke="#E8D9B0" stroke-width="2"/>
      <path d="M220 110 C 222 102 226 96 231 92 C 231 100 229 107 227 113 Z" fill="#FFF3D6" stroke="#E8D9B0" stroke-width="2"/>
      ${blush(196, 128, 0.85)}
      <path d="M206 134 q8 3 16 -2" stroke="${c.ombre}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  },

  ptero: {
    nom: 'Ptérodactyle',
    oeil: [165, 90, 0.7], crete: [158, 78, 0.6], bouche: [222, 122], queue: [76, 186],
    ancres: { tete: ancre(162, 96, 0.6, 0, TETE), cou: ancre(148, 118, 0.55, -10, COU), dos: ancre(120, 148, 0.55, 0, DOS) },
    arriere: (c) => `<path d="M112 126 C 90 90 54 54 16 40 C 30 70 40 100 46 132 C 62 122 82 122 100 136 Z" fill="${c.acc}" ${c.trait} opacity=".85"/>
      <path d="M112 126 C 90 90 54 54 16 40" stroke="${c.ombre}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M96 160 C 86 168 80 176 74 188 C 84 182 92 178 102 172 Z" fill="${c.corps}"/>
      <rect x="108" y="170" width="10" height="36" rx="5" fill="${c.ombre}"/>`,
    corps: (c) => `<ellipse cx="120" cy="150" rx="30" ry="32" fill="${c.corps}"/>
      <ellipse cx="126" cy="158" rx="18" ry="20" fill="${c.ventre}"/>
      <rect x="124" y="172" width="10" height="34" rx="5" fill="${c.corps}"/>
      <path d="M120 204 l-8 3 M130 205 l10 2 M129 205 l2 4" stroke="${c.ombre}" stroke-width="3" stroke-linecap="round"/>
      <path d="M128 130 C 110 96 80 62 44 46 C 56 74 66 104 70 136 C 84 128 104 128 122 142 Z" fill="${c.acc}" ${c.trait}/>
      <path d="M128 130 C 110 96 80 62 44 46" stroke="${c.corps}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M130 126 C 136 112 142 104 150 98 L168 110 C 158 116 150 124 146 136 Z" fill="${c.corps}"/>`,
    tete: (c) => `<path d="M152 92 C 138 80 122 70 104 64 C 122 62 142 68 160 82 Z" fill="${c.ombre}"/>
      <ellipse cx="162" cy="96" rx="24" ry="19" fill="${c.corps}"/>
      <path d="M176 88 C 200 90 222 96 238 104 C 220 109 198 111 176 108 Z" fill="#F2C46B"/>
      <path d="M178 100 L232 104" stroke="#D9A24A" stroke-width="2.5" stroke-linecap="round"/>
      ${blush(168, 104, 0.7)}`,
  },

  ankylo: {
    nom: 'Ankylosaure',
    oeil: [202, 141, 0.78], crete: [198, 126, 0.65], bouche: [232, 172], queue: [16, 148],
    ancres: { tete: ancre(200, 148, 0.75, 0, TETE), cou: ancre(188, 160, 0.6, 0, COU), dos: ancre(110, 146, 1.25, 0, DOS) },
    arriere: (c) => `<path d="M46 160 C 36 156 26 152 18 148 C 22 158 32 168 46 176 Z" fill="${c.corps}"/>
      <ellipse cx="16" cy="148" rx="17" ry="14" fill="${c.ombre}"/>
      ${c.pic(8, 136, 7, -40)}${c.pic(22, 136, 7, 30)}
      ${c.jambe(66, 170, c.ombre, 24)}${c.jambe(132, 170, c.ombre, 24)}`,
    corps: (c) => `<path d="M30 178 C 28 80 186 74 188 178 Z" fill="${c.corps}"/>
      <path d="M34 172 C 80 186 140 186 186 172 L188 182 C 140 194 80 194 32 182 Z" fill="${c.ventre}"/>
      ${[[76, 112], [100, 108], [124, 108], [148, 114],
        [56, 132], [82, 128], [108, 126], [134, 128], [160, 134],
        [44, 154], [70, 150], [96, 148], [122, 148], [148, 150], [172, 156]]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c.acc}" ${c.trait}/><circle cx="${x - 2.5}" cy="${y - 2.5}" r="2.2" fill="#FFFFFF88"/>`).join('')}
      ${c.pic(34, 168, 9, -80)}${c.pic(186, 166, 9, 80)}
      ${c.jambe(50, 176, c.corps, 24)}${c.jambe(150, 176, c.corps, 24)}
      <path d="M170 146 C 178 142 188 140 194 140 L198 168 C 190 170 180 172 172 174 Z" fill="${c.corps}"/>`,
    tete: (c) => `${c.pic(182, 136, 8, -60)}${c.pic(190, 130, 7, -20)}
      <ellipse cx="200" cy="148" rx="28" ry="22" fill="${c.corps}"/>
      <ellipse cx="220" cy="154" rx="15" ry="12" fill="${c.corps}"/>
      ${blush(208, 160, 0.75)}${narine(229, 150, c)}
      <path d="M213 164 q7 4 14 -1" stroke="${c.ombre}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  },

  raptor: {
    nom: 'Vélociraptor',
    oeil: [186, 78, 0.72], crete: [184, 66, 0.6], bouche: [228, 106], queue: [10, 108],
    ancres: { tete: ancre(184, 84, 0.66, 0, TETE), cou: ancre(174, 104, 0.6, 0, COU), dos: ancre(120, 130, 0.7, -15, DOS) },
    arriere: (c) => `<path d="M88 122 C 60 116 30 112 6 108 C 28 122 58 134 86 142 Z" fill="${c.corps}"/>
      ${[[12, 108, -10], [18, 116, 10], [10, 100, -30]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="4" fill="${c.acc}" ${c.trait} transform="rotate(${a} ${x} ${y})"/>`).join('')}
      <ellipse cx="110" cy="150" rx="14" ry="18" fill="${c.ombre}"/>
      <rect x="102" y="156" width="12" height="48" rx="6" fill="${c.ombre}"/><ellipse cx="112" cy="206" rx="12" ry="4" fill="${c.ombre}"/>
      ${c.pic(98, 116, 6, -30)}${c.pic(116, 108, 7, -10)}${c.pic(134, 106, 6, 10)}`,
    corps: (c) => `<ellipse cx="120" cy="132" rx="38" ry="26" fill="${c.corps}" transform="rotate(-15 120 132)"/>
      <ellipse cx="130" cy="142" rx="22" ry="13" fill="${c.ventre}" transform="rotate(-15 130 142)"/>
      <ellipse cx="124" cy="152" rx="16" ry="20" fill="${c.corps}"/>
      <rect x="118" y="160" width="12" height="44" rx="6" fill="${c.corps}"/><ellipse cx="130" cy="206" rx="14" ry="5" fill="${c.corps}"/>
      <path d="M119 202 q-7 -6 -2 -13" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M142 116 C 152 100 162 90 174 84 L190 98 C 178 106 168 118 160 134 Z" fill="${c.corps}"/>
      <path d="M156 128 C 164 128 172 134 172 142 L168 146 C 166 140 162 136 156 136 Z" fill="${c.corps}"/>
      <ellipse cx="164" cy="140" rx="9" ry="3.5" fill="${c.acc}" ${c.trait} transform="rotate(40 164 140)"/>`,
    tete: (c) => `${[[164, 74, -50], [160, 82, -30], [170, 66, -70]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="4" fill="${c.acc}" ${c.trait} transform="rotate(${a + 180} ${x} ${y})"/>`).join('')}
      <ellipse cx="184" cy="84" rx="24" ry="19" fill="${c.corps}"/>
      <path d="M192 76 C 214 74 232 80 232 88 C 232 96 216 98 196 96 Z" fill="${c.corps}"/>
      ${dents([[208, 92], [218, 92]])}
      <path d="M198 92 Q 214 94 230 90" stroke="${c.ombre}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      ${blush(194, 92, 0.7)}${narine(227, 82, c)}`,
  },

  para: {
    nom: 'Parasaurolophus',
    oeil: [186, 76, 0.8], crete: [190, 62, 0.65], bouche: [230, 112], queue: [8, 180],
    ancres: { tete: ancre(186, 82, 0.78, 0, TETE), cou: ancre(180, 110, 0.75, 0, COU), dos: ancre(106, 148, 1, 0, DOS) },
    arriere: (c) => `<path d="M56 138 C 34 142 18 158 6 180 C 26 176 44 170 64 168 Z" fill="${c.corps}"/>
      ${c.jambe(84, 160, c.ombre)}${c.jambe(136, 166, c.ombre, 18)}`,
    corps: (c) => `<ellipse cx="106" cy="146" rx="58" ry="38" fill="${c.corps}"/>
      <ellipse cx="114" cy="162" rx="40" ry="15" fill="${c.ventre}"/>
      ${c.taches([[80, 134, 6], [98, 124, 4], [124, 128, 5]])}
      ${c.jambe(66, 162, c.corps, 24)}${c.jambe(148, 170, c.corps, 18)}
      <path d="M146 128 C 154 108 164 94 176 86 L198 98 C 186 108 176 124 170 146 Z" fill="${c.corps}"/>`,
    tete: (c) => `<path d="M178 68 C 160 50 136 40 114 38" stroke="${c.ombre}" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M178 68 C 160 50 136 40 114 38" stroke="${c.acc}" stroke-width="13" fill="none" stroke-linecap="round"/>
      <path d="M172 60 C 158 48 140 42 122 40" stroke="#FFFFFF66" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="184" cy="82" rx="28" ry="22" fill="${c.corps}"/>
      <path d="M196 80 C 218 76 236 84 236 94 C 236 102 220 104 200 100 Z" fill="${c.ventre}"/>
      <path d="M204 96 Q 220 98 234 94" stroke="${c.ombre}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      ${blush(194, 94, 0.8)}${narine(228, 86, c)}`,
  },
};
