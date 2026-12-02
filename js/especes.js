// Les espèces que l'enfant peut choisir comme héros (poney, puis dinosaure, sirène, dragon…).
//
// Chaque espèce est un module qui exporte par défaut une fiche :
//   id, nom ('Poney'), ton ('ton poney'), le ('le poney'), il ('il' ou 'elle'), icone,
//   friandise : { une, des, icone } (monnaie du jeu, affichée selon l'animal ; le compteur reste p.carottes),
//   couleurs : [{ id, nom, icone, titre, prefixe, options: { cle: { nom, c } }, gratuites: [cle], prix(cle) }]
//              (rayons de la boutique ; prefixe + cle = id d'article, unique entre espèces ;
//               vignettes: true pour choisir sur des dessins plutôt que des pastilles, ex. le type de dinosaure),
//   apparenceDefaut : { [id de couleur]: cle },
//   evolutions : [{ id, seuil, nom, proposition, resultat }] (magies débloquées après `seuil` monstres battus),
//   titre(evolution, apparence) : nom affiché ('Licorne ailée', 'T-rex à crête'…), projectile(evolution) : emoji d'attaque,
//   emplacements : accessoires portables parmi 'tete', 'dos', 'cou' (voir accessoires.js),
//   dessiner({ ...apparence, evolution, humeur, classe, petit }) : <svg class="poney …"> tourné vers la droite,
//   habitat : { nom, dans ('dans l’écurie'), icone, decorDefaut: { fond, actifs }, articles: [{ id, nom, prix, fond? }],
//               dessiner(fond, actifs) : <svg class="ecurie …"> en 800 × 450 },
//   amis : [{ id, nom, apparence, evolution }] (bébés à gagner contre les chefs, dans l'ordre).
// La classe CSS « poney » sert à toutes les espèces (taille, animations), « ecurie » à tous les habitats.
import poney from './poney.js';
import dino from './dinosaure.js';
import sirene from './sirene.js';
import dragon from './dragon.js';
import chat from './chat.js';
import lapin from './lapin.js';
import chien from './chien.js';
import tortue from './tortue.js';
import renard from './renard.js';
import loup from './loup.js';
import capybara from './capybara.js';
import loutre from './loutre.js';
import ane from './ane.js';
import { ARTICLES_ACCESSOIRES, EMPLACEMENTS } from './accessoires.js';

export const ESPECES = {};
export function ajouterEspece(e) { ESPECES[e.id] = e; }
[poney, dino, sirene, dragon, chat, lapin, chien, tortue, renard, loup, capybara, loutre, ane].forEach(ajouterEspece);

export const listeEspeces = () => Object.values(ESPECES);
export const especeDe = (id) => ESPECES[id] || ESPECES.poney;

/** Tous les amis à gagner, dans l'ordre : ceux du poney, puis les bébés des autres espèces. */
export const tousLesAmis = () => listeEspeces().flatMap((e) => e.amis.map((a) => ({ evolution: {}, ...a, espece: e.id })));

/** Un animal neuf de cette espèce : couleurs gratuites par défaut, pas d'accessoire, pas de magie, habitat de base. */
export function nouvelAnimal(id, apparence = {}) {
  const e = especeDe(id);
  return {
    apparence: { ...e.apparenceDefaut, tete: null, dos: null, cou: null, ...apparence },
    evolution: Object.fromEntries(e.evolutions.map((v) => [v.id, false])),
    decor: JSON.parse(JSON.stringify(e.habitat.decorDefaut)),
  };
}

/** Articles de la boutique pour cette espèce. cat = id de couleur, 'magie', emplacement d'accessoire ou 'habitat'. */
export function catalogue(id) {
  const e = especeDe(id);
  return [
    ...e.couleurs.flatMap((c) => Object.entries(c.options).map(([k, o]) => ({
      id: c.prefixe + k, cat: c.id, valeur: k, nom: o.nom, prix: c.gratuites.includes(k) ? 0 : c.prix(k),
    }))),
    ...e.evolutions.map((v) => ({ id: `magie-${v.id}`, cat: 'magie', valeur: v.id, nom: v.nom, prix: 0 })),
    ...ARTICLES_ACCESSOIRES.filter((a) => e.emplacements.includes(a.cat)),
    ...e.habitat.articles.map((a) => ({ ...a, cat: 'habitat' })),
  ];
}

/** Rayons de la boutique pour cette espèce. */
export function rayons(id) {
  const e = especeDe(id);
  return [
    ...e.couleurs.map((c) => ({ id: c.id, nom: c.nom, icone: c.icone })),
    { id: 'magie', nom: 'Magie', icone: '✨' },
    ...EMPLACEMENTS.filter((x) => e.emplacements.includes(x.id)),
    { id: 'habitat', nom: e.habitat.nom, icone: e.habitat.icone },
  ];
}
