// Sauvegarde locale (sur l'appareil, sans compte).
import { TYPES_PAR_DEFAUT } from './exercices.js';
import { nouvelAnimal, ESPECES } from './especes.js';

const CLE = 'poney-magique-v1';
const QUESTIONS_PAR_DEFAUT = { petit: 3, moyen: 4, grand: 6 };
const MONSTRES_PAR_JOUR_DEFAUT = { petit: 2, moyen: 3, grand: 4 }; // 0 = sans limite

const vide = () => ({ profils: [], version: 1 });

export function charger() {
  try {
    const d = JSON.parse(localStorage.getItem(CLE));
    if (d && Array.isArray(d.profils)) return d;
  } catch { /* stockage indisponible ou corrompu : on repart de zéro */ }
  return vide();
}

// Dernier état connu de chaque profil, pour dater ses modifications (sert à fusionner entre appareils).
const sansDate = (p) => JSON.stringify(p, (k, v) => (k === 'modifie' ? undefined : v));
let connus = new Map();

/** Mémorise l'état des profils tel quel (au chargement ou après un transfert), sans les dater. */
export function memoriser(donnees) {
  connus = new Map(donnees.profils.map((p) => [p.id, sansDate(p)]));
}

export function enregistrer(donnees) {
  for (const p of donnees.profils) {
    const s = sansDate(p);
    if (connus.has(p.id) && connus.get(p.id) !== s) p.modifie = Date.now();
    connus.set(p.id, s);
  }
  try { localStorage.setItem(CLE, JSON.stringify(donnees)); return true; } catch { return false; }
}

export function nouveauProfil(nom, bande, espece = 'poney', apparence = {}) {
  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    nom, bande, carottes: 5,
    modifie: Date.now(),
    achats: [],
    // Animal actuel, et l'état de chaque espèce essayée (couleurs, accessoires, magie, habitat) :
    // en changeant d'animal, l'enfant garde son aventure et ses friandises, et retrouve chaque animal tel qu'il l'a laissé.
    espece,
    animaux: { [espece]: nouvelAnimal(espece, apparence) },
    ami: null,
    tenuesAmis: {}, // accessoires portés par chaque ami : { [id d'ami]: { tete, dos, cou } }
    victoires: 0,
    dodo: { date: '', combats: 0 },
    progression: { zone: 0, etape: 0, tour: 0 },
    reglages: {
      types: [...TYPES_PAR_DEFAUT[bande]],
      questions: QUESTIONS_PAR_DEFAUT[bande],
      monstresParJour: MONSTRES_PAR_JOUR_DEFAUT[bande],
      saisie: 'auto', // auto | choix | clavier
      voix: true,
    },
    stats: {},
  };
}

/** Complète un profil enregistré par une version plus ancienne du jeu. */
export function normaliser(p) {
  p.victoires ??= (p.progression.tour || 0) * 25 + p.progression.zone * 5 + p.progression.etape;
  if (!p.animaux) {
    // Avant les espèces, le profil n'avait qu'un poney, décrit directement dans le profil.
    const poney = nouvelAnimal('poney');
    p.espece = 'poney';
    p.animaux = {
      poney: {
        apparence: { ...poney.apparence, ...p.apparence },
        evolution: { ...poney.evolution, ...p.evolution },
        decor: p.decor || poney.decor,
      },
    };
    delete p.apparence;
    delete p.evolution;
    delete p.decor;
  }
  if (!p.animaux[p.espece]) p.animaux[p.espece] = nouvelAnimal(p.espece);
  // Choix d'apparence ajoutés depuis (par exemple le type de dinosaure) : valeur par défaut de l'espèce.
  for (const [id, a] of Object.entries(p.animaux)) {
    if (ESPECES[id]) a.apparence = { ...ESPECES[id].apparenceDefaut, ...a.apparence };
  }
  p.tenuesAmis ??= {};
  p.dodo ??= { date: '', combats: 0 };
  p.reglages.monstresParJour ??= MONSTRES_PAR_JOUR_DEFAUT[p.bande];
  return p;
}

export function exporter(donnees) {
  return JSON.stringify(donnees);
}

export function importer(texte) {
  const d = JSON.parse(texte);
  if (!d || !Array.isArray(d.profils)) throw new Error('Fichier de sauvegarde invalide');
  return d;
}
