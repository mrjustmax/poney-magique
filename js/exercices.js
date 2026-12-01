// Générateurs d'exercices de calcul.
// Fonctions pures, sans accès au DOM : elles sont testées avec Node (tests/exercices.test.mjs).

export const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const OBJETS = [
  { e: '🍎', nom: 'pommes' }, { e: '🐞', nom: 'coccinelles' }, { e: '⭐', nom: 'étoiles' },
  { e: '🍄', nom: 'champignons' }, { e: '🐟', nom: 'poissons' }, { e: '🌸', nom: 'fleurs' },
  { e: '🦋', nom: 'papillons' }, { e: '🍓', nom: 'fraises' }, { e: '🐥', nom: 'poussins' },
  { e: '🎈', nom: 'ballons' },
];

// « 1 dizaine », « 0 dizaine », « 3 dizaines »
const pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;
const chiffres = (n) => ({ c: Math.floor(n / 100), d: Math.floor(n / 10) % 10, u: n % 10 });

/** Réponses proposées : la bonne + des erreurs plausibles, sans doublon, sans négatif. */
export function makeChoices(answer, count, candidates = [], min = 0) {
  const set = new Set([answer]);
  for (const c of shuffle(candidates)) {
    if (set.size >= count) break;
    if (Number.isInteger(c) && c >= min && c !== answer) set.add(c);
  }
  for (let d = 1; set.size < count; d++) {
    if (answer + d >= min) set.add(answer + d);
    if (set.size < count && answer - d >= min) set.add(answer - d);
  }
  return shuffle([...set]);
}

function ex({ prompt, speech, answer, visual = null, hint = [], candidates = [], min = 0, choiceCount = 4 }) {
  return { prompt, speech, answer, visual, hint, choices: makeChoices(answer, choiceCount, candidates, min) };
}

// ---------- Petits (3 ans) et moyens (5 ans) ----------

function compter(min, max, choiceCount) {
  const n = rand(min, max);
  const o = pick(OBJETS);
  const suite = Array.from({ length: n }, (_, i) => i + 1).join(', ');
  return ex({
    prompt: 'Combien ?', speech: `Combien de ${o.nom} ?`, answer: n,
    visual: { kind: 'count', n, emoji: o.e },
    hint: [`On compte avec le doigt : ${suite}.`, `Il y en a ${n}.`],
    candidates: [n - 1, n + 1, n + 2, n - 2].filter((x) => x <= max + 1), min: 1, choiceCount,
  });
}

function trouveChiffre(max) {
  const n = rand(1, max);
  return ex({
    prompt: 'Trouve le même chiffre', speech: `Trouve le chiffre ${n}`, answer: n,
    visual: { kind: 'digit', n }, hint: [`C'est le ${n}.`], min: 1, choiceCount: 3,
  });
}

function suite(max) {
  const n = rand(0, max - 1);
  const debut = Math.max(0, n - 2);
  return ex({
    prompt: `Après ${n}, il y a…`, speech: `Quel nombre vient après ${n} ?`, answer: n + 1,
    visual: { kind: 'line', from: debut, to: n },
    hint: [`On compte : ${Array.from({ length: n - debut + 2 }, (_, i) => debut + i).join(', ')}.`],
    candidates: [n - 1, n + 2, n], min: 0,
  });
}

function additionImages(maxSum) {
  const a = rand(1, maxSum - 1);
  const b = rand(1, maxSum - a);
  const o = pick(OBJETS);
  return ex({
    prompt: `${a} + ${b} = ?`, speech: `${a} plus ${b}, ça fait combien ?`, answer: a + b,
    visual: { kind: 'add', a, b, emoji: o.e },
    hint: [`On compte tous les ${o.nom} ensemble : ${a}, puis encore ${b}.`, `Ça fait ${a + b}.`],
    candidates: [a + b - 1, a + b + 1, a, b], min: 0,
  });
}

function soustractionImages(max) {
  const a = rand(2, max);
  const b = rand(1, a - 1);
  const o = pick(OBJETS);
  return ex({
    prompt: `${a} − ${b} = ?`, speech: `J'avais ${a} ${o.nom}, j'en enlève ${b}. Combien il en reste ?`, answer: a - b,
    visual: { kind: 'sub', a, b, emoji: o.e },
    hint: [`On barre ${b} ${o.nom}.`, `Il en reste ${a - b}.`],
    candidates: [a - b - 1, a - b + 1, a + b, b], min: 0,
  });
}

// ---------- Grands (CE1) ----------

function addition20() {
  if (Math.random() < 0.65) {
    // Avec passage de la dizaine : 8 + 5
    const a = rand(2, 9);
    const b = rand(Math.max(2, 11 - a), 9);
    const vers10 = 10 - a;
    return ex({
      prompt: `${a} + ${b} = ?`, speech: `${a} plus ${b}`, answer: a + b,
      hint: [`On va d'abord jusqu'à 10 : ${a} + ${vers10} = 10.`, `Il reste ${b - vers10} à ajouter : 10 + ${b - vers10} = ${a + b}.`],
      candidates: [a + b - 1, a + b + 1, a + b - 10, a + b + 10],
    });
  }
  const a = rand(11, 18);
  const b = rand(1, 19 - a);
  return ex({
    prompt: `${a} + ${b} = ?`, speech: `${a} plus ${b}`, answer: a + b,
    hint: [`${a}, c'est 10 et ${a - 10}.`, `${a - 10} + ${b} = ${a - 10 + b}, donc ${a} + ${b} = ${a + b}.`],
    candidates: [a + b - 1, a + b + 1, a + b + 10, a + b - 10],
  });
}

function soustraction20() {
  if (Math.random() < 0.65) {
    // Avec passage de la dizaine : 13 − 5
    const a = rand(11, 18);
    const b = rand(a - 9, 9);
    const vers10 = a - 10;
    return ex({
      prompt: `${a} − ${b} = ?`, speech: `${a} moins ${b}`, answer: a - b,
      hint: [`On descend d'abord à 10 : ${a} − ${vers10} = 10.`, `Il reste ${b - vers10} à enlever : 10 − ${b - vers10} = ${a - b}.`],
      candidates: [a - b - 1, a - b + 1, a - b + 10, a + b],
    });
  }
  const a = rand(12, 19);
  const b = rand(1, a - 10);
  return ex({
    prompt: `${a} − ${b} = ?`, speech: `${a} moins ${b}`, answer: a - b,
    hint: [`${a}, c'est 10 et ${a - 10}.`, `${a - 10} − ${b} = ${a - 10 - b}, donc ${a} − ${b} = ${a - b}.`],
    candidates: [a - b - 1, a - b + 1, a - b - 10, a + b],
  });
}

function complements() {
  if (Math.random() < 0.6) {
    const a = rand(1, 9);
    return ex({
      prompt: `${a} + ? = 10`, speech: `${a} plus combien font 10 ?`, answer: 10 - a,
      hint: [`On compte de ${a} jusqu'à 10 sur les doigts.`, `${a} + ${10 - a} = 10.`],
      candidates: [9 - a, 11 - a, a],
    });
  }
  const a = rand(1, 9) * 10;
  return ex({
    prompt: `${a} + ? = 100`, speech: `${a} plus combien font 100 ?`, answer: 100 - a,
    hint: [`${a}, c'est ${pl(a / 10, 'dizaine')}. Il faut 10 dizaines pour faire 100.`, `${a / 10} + ${10 - a / 10} = 10 dizaines, donc ${a} + ${100 - a} = 100.`],
    candidates: [110 - a, 90 - a, 10 - a / 10, a],
  });
}

function doublesMoities() {
  const grand = Math.random() < 0.35;
  if (Math.random() < 0.5) {
    const n = grand ? rand(1, 5) * 10 : rand(1, 10);
    return ex({
      prompt: `Le double de ${n} = ?`, speech: `Quel est le double de ${n} ?`, answer: 2 * n,
      hint: [`Le double, c'est 2 fois le même nombre.`, `${n} + ${n} = ${2 * n}.`],
      candidates: [2 * n + 1, 2 * n - 1, n + 2, n],
    });
  }
  const m = grand ? rand(1, 5) * 10 : rand(1, 10);
  const n = 2 * m;
  return ex({
    prompt: `La moitié de ${n} = ?`, speech: `Quelle est la moitié de ${n} ?`, answer: m,
    hint: [`La moitié, c'est couper en 2 parts égales.`, `${n} = ${m} + ${m}, donc la moitié de ${n} est ${m}.`],
    candidates: [m + 1, m - 1, n, m + 10],
  });
}

function plusMoins10_100() {
  const op = pick(['+10', '-10', '+100', '-100']);
  let n;
  do { n = rand(100, 899); } while (
    (op === '+10' && chiffres(n).d === 9) || (op === '-10' && chiffres(n).d === 0)
  );
  const { c, d } = chiffres(n);
  const val = op.endsWith('100') ? 100 : 10;
  const plus = op.startsWith('+');
  const answer = plus ? n + val : n - val;
  const signe = plus ? '+' : '−';
  const mot = plus ? 'plus' : 'moins';
  const quoi = val === 10 ? 'dizaines' : 'centaines';
  const avant = val === 10 ? d : c;
  const apres = plus ? avant + 1 : avant - 1;
  return ex({
    prompt: `${n} ${signe} ${val} = ?`, speech: `${n} ${mot} ${val}`, answer,
    hint: [
      `${signe} ${val}, c'est une ${val === 10 ? 'dizaine' : 'centaine'} ${plus ? 'de plus' : 'de moins'}.`,
      `Le chiffre des ${quoi} passe de ${avant} à ${apres}.`,
      `${n} ${signe} ${val} = ${answer}.`,
    ],
    candidates: [plus ? n + 1 : n - 1, plus ? answer + val : answer - val, val === 10 ? (plus ? n + 100 : n - 100) : (plus ? n + 10 : n - 10), answer + 1],
  });
}

function plusDizaines() {
  const c = rand(1, 8), d = rand(0, 8), u = rand(0, 9);
  const n = c * 100 + d * 10 + u;
  const k = rand(1, 9 - d);
  const answer = n + k * 10;
  return ex({
    prompt: `${n} + ${k * 10} = ?`, speech: `${n} plus ${k * 10}`, answer,
    hint: [
      `${k * 10}, c'est ${pl(k, 'dizaine')}.`,
      `Dans ${n}, le chiffre des dizaines est ${d}.`,
      `${d} + ${k} = ${d + k} : le chiffre des dizaines devient ${d + k}.`,
      `Les centaines et les unités ne bougent pas : ${n} + ${k * 10} = ${answer}.`,
    ],
    candidates: [answer + 10, answer - 10, n + k, n + k * 100, answer + 1],
  });
}

function moinsDizaines() {
  const c = rand(1, 9), d = rand(1, 9), u = rand(0, 9);
  const n = c * 100 + d * 10 + u;
  const k = rand(1, d);
  const answer = n - k * 10;
  return ex({
    prompt: `${n} − ${k * 10} = ?`, speech: `${n} moins ${k * 10}`, answer,
    hint: [
      `${k * 10}, c'est ${pl(k, 'dizaine')}.`,
      `Dans ${n}, le chiffre des dizaines est ${d}.`,
      `${d} − ${k} = ${d - k} : le chiffre des dizaines devient ${d - k}.`,
      `Les centaines et les unités ne bougent pas : ${n} − ${k * 10} = ${answer}.`,
    ],
    candidates: [answer + 10, answer - 10, n - k, n + k * 10, n - k * 100],
  });
}

function dizainesAvecPassage() {
  if (Math.random() < 0.5) {
    const c = rand(1, 8), d = rand(1, 9), u = rand(0, 9);
    const n = c * 100 + d * 10 + u;
    const k = rand(10 - d, 9);
    const answer = n + k * 10;
    return ex({
      prompt: `${n} + ${k * 10} = ?`, speech: `${n} plus ${k * 10}`, answer,
      hint: [
        `Chiffre des dizaines : ${d} + ${k} = ${d + k}.`,
        `${d + k} dizaines, c'est 1 centaine et ${pl(d + k - 10, 'dizaine')} !`,
        `Les centaines passent de ${c} à ${c + 1} : ${n} + ${k * 10} = ${answer}.`,
      ],
      candidates: [answer - 100, answer + 10, answer - 10, n + k],
    });
  }
  const c = rand(1, 9), d = rand(0, 8), u = rand(0, 9);
  const n = c * 100 + d * 10 + u;
  const k = rand(d + 1, 9);
  const answer = n - k * 10;
  return ex({
    prompt: `${n} − ${k * 10} = ?`, speech: `${n} moins ${k * 10}`, answer,
    hint: [
      `On ne peut pas enlever ${pl(k, 'dizaine')} à ${pl(d, 'dizaine')}.`,
      `On casse 1 centaine : ${n}, c'est ${pl(c - 1, 'centaine')}, ${d + 10} dizaines et ${pl(u, 'unité')}.`,
      `${d + 10} − ${k} = ${d + 10 - k} dizaines, donc ${n} − ${k * 10} = ${answer}.`,
    ],
    candidates: [answer + 100, answer + 10, answer - 10, n - k],
  });
}

function centaines() {
  const reste = rand(0, 99);
  if (Math.random() < 0.5) {
    const c = rand(1, 8);
    const m = rand(1, 9 - c);
    const n = c * 100 + reste;
    const answer = n + m * 100;
    return ex({
      prompt: `${n} + ${m * 100} = ?`, speech: `${n} plus ${m * 100}`, answer,
      hint: [`${m * 100}, c'est ${pl(m, 'centaine')}.`, `${c} + ${m} = ${c + m} centaines.`, `Les dizaines et les unités ne bougent pas : ${answer}.`],
      candidates: [answer + 100, answer - 100, n + m * 10, n + m],
    });
  }
  const c = rand(2, 9);
  const m = rand(1, c);
  const n = c * 100 + reste;
  const answer = n - m * 100;
  return ex({
    prompt: `${n} − ${m * 100} = ?`, speech: `${n} moins ${m * 100}`, answer,
    hint: [`${m * 100}, c'est ${pl(m, 'centaine')}.`, `${c} − ${m} = ${pl(c - m, 'centaine')}.`, `Les dizaines et les unités ne bougent pas : ${answer}.`],
    candidates: [answer + 100, answer - 100, n - m * 10, n - m],
  });
}

function addition2chiffres() {
  const retenue = Math.random() < 0.5;
  let a, b;
  do {
    a = rand(10, 89);
    b = rand(10, 99 - a);
  } while (((a % 10) + (b % 10) >= 10) !== retenue);
  const answer = a + b;
  const dz = Math.floor(a / 10) * 10 + Math.floor(b / 10) * 10;
  const un = (a % 10) + (b % 10);
  return ex({
    prompt: `${a} + ${b} = ?`, speech: `${a} plus ${b}`, answer,
    hint: [`Les dizaines : ${Math.floor(a / 10) * 10} + ${Math.floor(b / 10) * 10} = ${dz}.`, `Les unités : ${a % 10} + ${b % 10} = ${un}.`, `${dz} + ${un} = ${answer}.`],
    candidates: [answer - 10, answer + 10, answer + 1, answer - 1],
  });
}

function soustraction2chiffres() {
  const a = rand(20, 99);
  const b = rand(10, a - 1);
  const answer = a - b;
  const dz = Math.floor(b / 10) * 10;
  return ex({
    prompt: `${a} − ${b} = ?`, speech: `${a} moins ${b}`, answer,
    hint: [`On enlève d'abord les dizaines : ${a} − ${dz} = ${a - dz}.`, `Puis les unités : ${a - dz} − ${b % 10} = ${answer}.`],
    candidates: [answer + 10, answer - 10, answer + 1, answer - 1, a + b],
  });
}

function tables(liste) {
  const t = pick(liste);
  const n = rand(1, 10);
  const [x, y] = Math.random() < 0.5 ? [t, n] : [n, t];
  const answer = x * y;
  const fois = Math.min(x, y), valeur = Math.max(x, y);
  const somme = fois === 1 ? `${valeur}` : Array(fois).fill(valeur).join(' + ');
  return ex({
    prompt: `${x} × ${y} = ?`, speech: `${x} fois ${y}`, answer,
    hint: [`${x} × ${y}, c'est ${fois} fois ${valeur}.`, `${somme} = ${answer}.`],
    candidates: [answer + valeur, answer - valeur, answer + 1, x + y, answer - 1],
  });
}

function decomposer() {
  const c = rand(1, 9), d = rand(0, 9), u = rand(0, 9);
  const answer = c * 100 + d * 10 + u;
  const texte = `${pl(c, 'centaine')}, ${pl(d, 'dizaine')}, ${pl(u, 'unité')}`;
  return ex({
    prompt: `${texte} = ?`, speech: `${texte}. Quel est ce nombre ?`, answer,
    hint: [`${pl(c, 'centaine')} = ${c * 100}, ${pl(d, 'dizaine')} = ${d * 10}, ${pl(u, 'unité')} = ${u}.`, `${c * 100} + ${d * 10} + ${u} = ${answer}.`],
    candidates: [c * 100 + u * 10 + d, d * 100 + c * 10 + u, u * 100 + d * 10 + c, c * 100 + d + u],
  });
}

// ---------- Catalogue ----------

export const BANDES = {
  petit: { nom: 'Petit poney', age: 'vers 3 ans' },
  moyen: { nom: 'Poney malin', age: 'vers 5 ans' },
  grand: { nom: 'Grand poney', age: '7-8 ans (CE1)' },
};

export const TYPES = [
  { id: 'compter-3', bande: 'petit', nom: 'Compter jusqu’à 3', exemple: '🍎🍎 → 2', gen: () => compter(1, 3, 3) },
  { id: 'compter-5', bande: 'petit', nom: 'Compter jusqu’à 5', exemple: '🐞🐞🐞🐞 → 4', gen: () => compter(1, 5, 3) },
  { id: 'chiffre-5', bande: 'petit', nom: 'Reconnaître les chiffres 1 à 5', exemple: 'Trouve le 3', gen: () => trouveChiffre(5) },
  { id: 'chiffre-9', bande: 'moyen', nom: 'Reconnaître les chiffres 1 à 9', exemple: 'Trouve le 7', gen: () => trouveChiffre(9) },
  { id: 'compter-10', bande: 'moyen', nom: 'Compter jusqu’à 10', exemple: '⭐ × 8 → 8', gen: () => compter(3, 10, 4) },
  { id: 'compter-20', bande: 'moyen', nom: 'Compter jusqu’à 20', exemple: '🐟 × 14 → 14', gen: () => compter(8, 20, 4) },
  { id: 'suite-20', bande: 'moyen', nom: 'Le nombre qui vient après', exemple: 'Après 7 → 8', gen: () => suite(20) },
  { id: 'add-5-img', bande: 'moyen', nom: 'Additions jusqu’à 5 (images)', exemple: '2 + 3', gen: () => additionImages(5) },
  { id: 'add-10-img', bande: 'moyen', nom: 'Additions jusqu’à 10 (images)', exemple: '4 + 5', gen: () => additionImages(10) },
  { id: 'sub-5-img', bande: 'moyen', nom: 'Soustractions jusqu’à 5 (images)', exemple: '5 − 2', gen: () => soustractionImages(5) },
  { id: 'add-20', bande: 'grand', nom: 'Additions jusqu’à 20', exemple: '8 + 5', gen: addition20 },
  { id: 'sub-20', bande: 'grand', nom: 'Soustractions jusqu’à 20', exemple: '13 − 5', gen: soustraction20 },
  { id: 'complements', bande: 'grand', nom: 'Compléments à 10 et à 100', exemple: '7 + ? = 10', gen: complements },
  { id: 'doubles', bande: 'grand', nom: 'Doubles et moitiés', exemple: 'Double de 7', gen: doublesMoities },
  { id: 'plus-moins-10-100', bande: 'grand', nom: '+10, −10, +100, −100', exemple: '264 + 10', gen: plusMoins10_100 },
  { id: 'plus-dizaines', bande: 'grand', nom: 'Ajouter des dizaines', exemple: '264 + 30', gen: plusDizaines },
  { id: 'moins-dizaines', bande: 'grand', nom: 'Enlever des dizaines', exemple: '264 − 30', gen: moinsDizaines },
  { id: 'dizaines-passage', bande: 'grand', nom: 'Dizaines avec passage de la centaine', exemple: '264 + 50, 234 − 50', gen: dizainesAvecPassage },
  { id: 'centaines', bande: 'grand', nom: 'Ajouter / enlever des centaines', exemple: '264 + 300', gen: centaines },
  { id: 'add-2-chiffres', bande: 'grand', nom: 'Additions à 2 chiffres', exemple: '34 + 27', gen: addition2chiffres },
  { id: 'sub-2-chiffres', bande: 'grand', nom: 'Soustractions à 2 chiffres', exemple: '72 − 25', gen: soustraction2chiffres },
  { id: 'decomposer', bande: 'grand', nom: 'Centaines, dizaines, unités', exemple: '2 c, 6 d, 4 u → 264', gen: decomposer },
  { id: 'tables-2-5-10', bande: 'grand', nom: 'Tables de 2, 5 et 10', exemple: '5 × 7', gen: () => tables([2, 5, 10]) },
  { id: 'tables-3-4', bande: 'grand', nom: 'Tables de 3 et 4', exemple: '4 × 6', gen: () => tables([3, 4]) },
];

export const TYPES_PAR_ID = Object.fromEntries(TYPES.map((t) => [t.id, t]));

export const TYPES_PAR_DEFAUT = {
  petit: ['compter-3', 'chiffre-5'],
  moyen: ['compter-10', 'suite-20', 'add-5-img'],
  grand: ['plus-moins-10-100', 'plus-dizaines', 'moins-dizaines'],
};

export function generer(typeId) {
  const t = TYPES_PAR_ID[typeId] || TYPES[0];
  return { ...t.gen(), type: t.id };
}
