import { TYPES, BANDES, TYPES_PAR_DEFAUT, generer, pick, shuffle } from './exercices.js';
import { especeDe, listeEspeces, tousLesAmis, catalogue, rayons, nouvelAnimal } from './especes.js';
import { EMPLACEMENTS, ARTICLES_ACCESSOIRES } from './accessoires.js';
import { monstreSVG, monstreDe, ZONES, ETAPES_PAR_ZONE } from './monstres.js';
import { charger, enregistrer, memoriser, nouveauProfil, normaliser, exporter, importer } from './sauvegarde.js';
import { dire, sons, voixDisponible } from './son.js';
import { encoder, decoder, fusionner } from './transfert.js';
import qrcode from './vendor/qrcode.mjs';

const app = document.getElementById('app');
const etat = {
  donnees: charger(),
  profilId: null,
  ecran: 'accueil',
  combat: null,
  cat: 'robe',
  selection: null,
  parentId: null,
  confirmSuppr: false,
  formCreation: null,
  retourCreation: 'accueil',
  transfert: null, // { mode: 'envoyer' | 'recevoir' | 'bilan' | 'erreur', ... }
};
etat.donnees.profils.forEach(normaliser);
memoriser(etat.donnees);

const BRAVOS = ['Bravo !', 'Super !', 'Génial !', 'Bien joué !', 'Excellent !', 'Trop fort !', 'Waouh !'];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const majuscule = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const sansBalises = (s) => s.replace(/<[^>]+>/g, '');
const profil = () => etat.donnees.profils.find((p) => p.id === etat.profilId);
const parentProfil = () => etat.donnees.profils.find((x) => x.id === etat.parentId);
const sauver = () => enregistrer(etat.donnees);

// ---------------------------------------------------------------- Espèce, animal, dodo, amis, dessins

/** Fiche de l'espèce de l'animal actuel de l'enfant (voir especes.js). */
const esp = (p) => especeDe(p.espece);
/** L'animal actuel : { apparence, evolution, decor }. */
const anim = (p) => p.animaux[p.espece];
/** Icône de la friandise gagnée (carotte pour le poney…). */
const ico = (p = profil()) => especeDe(p?.espece).friandise.icone;
const article = (id) => catalogue(profil().espece).find((a) => a.id === id);
const evolutionDe = (p, id) => esp(p).evolutions.find((v) => v.id === id);

const nbAmis = (p) => Math.min(tousLesAmis().length, (p.progression.tour || 0) * ZONES.length + p.progression.zone);
const magieDebloquee = (p, id) => p.victoires >= (evolutionDe(p, id)?.seuil ?? Infinity);
const titre = (p) => esp(p).titre(anim(p).evolution, anim(p).apparence);

const aujourdhui = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const combatsDuJour = (p) => (p.dodo.date === aujourdhui() ? p.dodo.combats : 0);
/** L'animal dort quand l'enfant a battu le nombre de monstres prévu pour aujourd'hui. */
const dort = (p) => p.reglages.monstresParJour > 0 && combatsDuJour(p) >= p.reglages.monstresParJour;

/** Dessine l'animal de l'enfant ; extra remplace des éléments (couleur, accessoire, evolution, humeur…). */
function heros(p, extra = {}) {
  const a = anim(p);
  return esp(p).dessiner({ ...a.apparence, evolution: a.evolution, ...extra });
}
/** Dessine un ami, avec les accessoires que l'enfant lui a mis (sauf pour les silhouettes à gagner). */
function amiSVG(a, extra = {}, p = profil()) {
  const tenue = (p && extra.classe !== 'silhouette' && p.tenuesAmis?.[a.id]) || {};
  return especeDe(a.espece).dessiner({ ...a.apparence, ...tenue, evolution: a.evolution, ...extra });
}
const amiDe = (id) => tousLesAmis().find((a) => a.id === id);

function scene(p, { fond = anim(p).decor.fond, actifs = anim(p).decor.actifs, extra = {}, classe = '' } = {}) {
  const ami = amiDe(p.ami);
  const sommeil = dort(p) ? { humeur: 'dodo' } : {};
  return `<div class="scene ${classe}">
    ${esp(p).habitat.dessiner(fond, actifs)}
    <div class="scene-heros">${heros(p, { ...sommeil, ...extra })}</div>
    ${ami ? `<div class="scene-ami">${amiSVG(ami, sommeil, p)}</div>` : ''}
  </div>`;
}

/** Texte lisible par la synthèse vocale (les symboles mathématiques ne sont pas toujours lus). */
const pourVoix = (t) => t.replace(/−/g, ' moins ').replace(/×/g, ' fois ').replace(/\+/g, ' plus ').replace(/=/g, ' égale ').replace(/\?/g, '');
function parler(texte) {
  const p = profil();
  if (!p || p.reglages.voix) dire(pourVoix(texte));
}

function fond(zoneIdx) {
  const z = ZONES[zoneIdx % ZONES.length];
  document.body.style.setProperty('--fond-haut', z.fond[0]);
  document.body.style.setProperty('--fond-bas', z.fond[1]);
}
function fondNeutre() {
  document.body.style.removeProperty('--fond-haut');
  document.body.style.removeProperty('--fond-bas');
}

function aller(ecran) {
  etat.ecran = ecran;
  rendu();
}

function rendu() {
  if ('speechSynthesis' in window && etat.ecran !== 'combat') speechSynthesis.cancel();
  arreterLecture();
  const ecrans = { accueil, creation, maison, combat: ecranCombat, boutique, amis, habiller, animaux, parents, transfert };
  app.innerHTML = (ecrans[etat.ecran] || accueil)();
  window.scrollTo(0, 0);
  if (etat.ecran === 'transfert' && etat.transfert?.mode === 'recevoir') demarrerLecture();
}

const compteur = () => (profil() ? `<span class="carottes" title="${majuscule(esp(profil()).friandise.des)}">${ico()} <b id="nb-carottes">${profil().carottes}</b></span>` : '<span></span>');
const barre = (retour, titre) => `
  <header class="barre">
    <button class="btn-rond" data-action="${retour}" aria-label="Retour">←</button>
    <div class="barre-titre">${titre}</div>
    ${compteur()}
  </header>`;
function majCompteur() {
  const el = document.getElementById('nb-carottes');
  if (el) el.textContent = profil().carottes;
}

// ---------------------------------------------------------------- Accueil

function accueil() {
  fondNeutre();
  const ps = etat.donnees.profils;
  return `<main class="ecran accueil">
    <h1 class="logo">Poney <span>Magique</span></h1>
    <p class="sous-titre">Qui part à l’aventure ?</p>
    <div class="profils">
      ${ps.map((p) => `
        <button class="carte-profil" data-action="choisir" data-id="${p.id}">
          ${heros(p)}
          <span class="nom">${esc(p.nom)}</span>
          <span class="detail">${titre(p)}${dort(p) ? ' · 😴' : ''}</span>
        </button>`).join('')}
    </div>
    <button class="btn-parents" data-maintien="parents"><span class="jauge"></span><span class="txt">🔒 Espace parents <small>appuie longtemps</small></span></button>
  </main>`;
}

// ---------------------------------------------------------------- Création d'un joueur

const NIVEAUX = Object.fromEntries(Object.entries(BANDES).map(([id, b]) => [id, b.nom]));

function creation() {
  fondNeutre();
  const premiere = etat.donnees.profils.length === 0;
  const f = (etat.formCreation ||= { nom: '', bande: 'grand', espece: 'poney', apparence: { ...especeDe('poney').apparenceDefaut } });
  const e = especeDe(f.espece);
  const plusieurs = listeEspeces().length > 1;
  return `<main class="ecran creation">
    ${premiere ? '' : `<header class="barre"><button class="btn-rond" data-action="${etat.retourCreation}" aria-label="Retour">←</button><div class="barre-titre">Nouveau joueur</div><span></span></header>`}
    <h1 class="titre-ecran">${premiere ? 'Bienvenue ! ' : ''}Choisis ${plusieurs ? 'ton animal' : e.ton}</h1>
    ${plusieurs ? `<div class="choix-especes">${listeEspeces().map((x) => `
      <button class="carte-espece ${x.id === f.espece ? 'actif' : ''}" data-action="espece-creation" data-id="${x.id}">
        ${x.dessiner({ ...x.apparenceDefaut, petit: true })}<b>${esc(x.nom)}</b></button>`).join('')}</div>` : ''}
    <div class="creation-corps">
      <div class="apercu">${e.dessiner({ ...f.apparence })}</div>
      <div class="formulaire">
        <label class="champ"><span>Prénom</span><input id="nom" maxlength="16" value="${esc(f.nom)}" autocomplete="off" placeholder="Prénom"></label>
        <span class="etiquette">Niveau</span>
        <div class="choix-bande">
          ${Object.entries(BANDES).map(([id, b]) => `
            <button class="option ${f.bande === id ? 'actif' : ''}" data-action="bande" data-id="${id}"><b>${NIVEAUX[id]}</b><small>${b.age}</small></button>`).join('')}
        </div>
        ${e.couleurs.map((c) => `
          <span class="etiquette">${esc(c.titre)}</span>
          ${c.vignettes
            ? `<div class="choix-especes">${c.gratuites.map((k) => `<button class="carte-espece ${f.apparence[c.id] === k ? 'actif' : ''}" data-action="couleur-creation" data-slot="${c.id}" data-id="${k}">
                ${e.dessiner({ ...f.apparence, [c.id]: k, petit: true })}<b>${esc(c.options[k].nom)}</b></button>`).join('')}</div>`
            : `<div class="choix-pastilles">
            ${c.gratuites.map((k) => `<button class="pastille ${f.apparence[c.id] === k ? 'actif' : ''}" style="--c:${c.options[k].c}" data-action="couleur-creation" data-slot="${c.id}" data-id="${k}" aria-label="${esc(c.options[k].nom)}"></button>`).join('')}
          </div>`}`).join('')}
        <button class="btn-gros" data-action="creer">C’est parti !</button>
        ${premiere ? '<button class="btn-petit" data-action="transfert-recevoir">Déjà un joueur sur un autre appareil ? Le récupérer par QR code</button>' : ''}
      </div>
    </div>
  </main>`;
}

function creer() {
  const f = etat.formCreation;
  const nom = f.nom.trim() || `Joueur ${etat.donnees.profils.length + 1}`;
  const p = nouveauProfil(nom, f.bande, f.espece, f.apparence);
  etat.donnees.profils.push(p);
  sauver();
  etat.formCreation = null;
  if (etat.retourCreation === 'parents') {
    etat.parentId = p.id;
    aller('parents');
  } else {
    etat.profilId = p.id;
    aller('maison');
  }
}

// ---------------------------------------------------------------- Maison : l'écurie + l'aventure

function maison() {
  const p = profil();
  fond(p.progression.zone);
  const z = ZONES[p.progression.zone % ZONES.length];
  const m = monstreDe(p.progression);
  const etapes = Array.from({ length: ETAPES_PAR_ZONE }, (_, i) => {
    const mi = monstreDe({ ...p.progression, etape: i });
    const cls = i < p.progression.etape ? 'fait' : i === p.progression.etape ? 'actuel' : '';
    return `<li class="etape ${cls} ${mi.chef ? 'chef' : ''}">${monstreSVG(mi.espece, mi.couleur)}${i < p.progression.etape ? '<span class="coche">✓</span>' : ''}${mi.chef ? '<span class="couronne">👑</span>' : ''}</li>`;
  }).join('');
  const limite = p.reglages.monstresParJour;
  const reste = limite - combatsDuJour(p);
  const bouton = dort(p)
    ? `<div class="dodo">😴 <b>${esc(p.nom)}, ${esp(p).ton} fait dodo.</b> À demain !</div>
       <button class="btn-reveil" data-maintien="reveil"><span class="jauge"></span><span class="txt">🔒 Réveiller <small>appui long d’un parent</small></span></button>`
    : `<button class="btn-gros" data-action="combattre">⚔️ À l’aventure !</button>
       ${limite > 0 ? `<p class="reste">Encore ${reste} monstre${reste > 1 ? 's' : ''} avant le dodo</p>` : ''}`;
  return `<main class="ecran maison">
    ${barre('accueil', `${esc(p.nom)} <small>${titre(p)}</small>`)}
    ${scene(p, { classe: 'grande' })}
    <section class="aventure panneau">
      <div class="aventure-info">
        <h2>${z.nom}${p.progression.tour ? ` <small>· tour ${p.progression.tour + 1}</small>` : ''}</h2>
        <ol class="chemin">${etapes}</ol>
        <p class="prochain">${m.chef ? '👑 Le chef :' : 'Prochain :'} <b>${esc(m.nom)}</b></p>
      </div>
      <div class="aventure-boutons">
        ${bouton}
        <div class="boutons-ligne">
          <button class="btn-moyen" data-action="boutique">🛍️ Boutique</button>
          <button class="btn-moyen rose" data-action="amis">💖 Amis <small>${nbAmis(p)}/${tousLesAmis().length}</small></button>
        </div>
        ${listeEspeces().length > 1 ? '<button class="btn-petit" data-action="animaux">🔄 Changer d’animal</button>' : ''}
      </div>
    </section>
  </main>`;
}

// ---------------------------------------------------------------- Amis

function amis() {
  const p = profil();
  fond(p.progression.zone);
  const n = nbAmis(p);
  const ami = amiDe(p.ami);
  return `<main class="ecran amis">
    ${barre('maison', 'Mes amis')}
    <p class="aide-texte centre">Bats le chef de chaque zone pour te faire un nouvel ami. Touche un ami pour qu’il t’accompagne !</p>
    ${ami ? `<div class="centre"><button class="btn-moyen" data-action="habiller">👗 Habiller ${esc(ami.nom)}</button></div>` : ''}
    <div class="amis-grille">
      ${tousLesAmis().map((a, i) => {
        if (i < n) {
          return `<button class="ami-carte ${p.ami === a.id ? 'actif' : ''}" data-action="choisir-ami" data-id="${a.id}">
            ${amiSVG(a)}<b>${esc(a.nom)}</b><span class="etat">${p.ami === a.id ? '✓ Avec toi' : 'Choisir'}</span></button>`;
        }
        const tour = Math.floor(i / ZONES.length);
        return `<div class="ami-carte verrou">${amiSVG(a, { classe: 'silhouette' })}<b>???</b>
          <span class="etat">Chef de : ${ZONES[i % ZONES.length].nom}${tour ? ` (tour ${tour + 1})` : ''}</span></div>`;
      }).join('')}
    </div>
  </main>`;
}

// ---------------------------------------------------------------- Habiller l'ami qui accompagne

function habiller() {
  const p = profil();
  const ami = amiDe(p.ami);
  if (!ami) return amis();
  fond(p.progression.zone);
  const e = especeDe(ami.espece);
  const tenue = p.tenuesAmis[ami.id] || {};
  const rangs = EMPLACEMENTS.filter((x) => e.emplacements.includes(x.id)).map((x) => {
    const possedes = ARTICLES_ACCESSOIRES.filter((a) => a.cat === x.id && p.achats.includes(a.id));
    const porte = x.id in tenue ? tenue[x.id] : ami.apparence[x.id] ?? null;
    const choix = [
      { valeur: null, nom: 'Rien' },
      ...(ami.apparence[x.id] && !possedes.some((a) => a.valeur === ami.apparence[x.id])
        ? [{ valeur: ami.apparence[x.id], nom: 'Le sien' }] : []),
      ...possedes.map((a) => ({ valeur: a.valeur, nom: a.nom })),
    ];
    if (choix.length < 2) return '';
    return `<h3>${x.icone} ${x.nom}</h3><div class="articles">
      ${choix.map((c) => `<button class="article ${porte === c.valeur ? 'actif possede' : ''}" data-action="tenue-ami" data-slot="${x.id}" data-val="${c.valeur ?? ''}">
        ${amiSVG(ami, { [x.id]: c.valeur })}<span class="article-nom">${esc(c.nom)}</span>
        <span class="article-prix">${porte === c.valeur ? '✓ Porté' : ''}</span></button>`).join('')}
    </div>`;
  }).join('');
  return `<main class="ecran habiller">
    ${barre('amis', `Habiller ${esc(ami.nom)}`)}
    <section class="boutique-corps">
      <div class="essayage panneau">${amiSVG(ami)}</div>
      <div class="rayon panneau">
        ${rangs || `<p class="aide-texte">Achète des accessoires dans la boutique : tu pourras aussi les prêter à ${esc(ami.nom)} !</p>`}
      </div>
    </section>
  </main>`;
}

// ---------------------------------------------------------------- Changer d'animal

function animaux() {
  const p = profil();
  fond(p.progression.zone);
  return `<main class="ecran amis">
    ${barre('maison', 'Changer d’animal')}
    <p class="aide-texte centre">Tu gardes ton aventure, tes ${esp(p).friandise.des} et tes amis. Chaque animal garde ses couleurs, ses habits et sa maison.</p>
    <div class="amis-grille">
      ${listeEspeces().map((e) => {
        const a = p.animaux[e.id];
        const dessin = a ? e.dessiner({ ...a.apparence, evolution: a.evolution }) : e.dessiner({ ...e.apparenceDefaut });
        return `<button class="ami-carte ${p.espece === e.id ? 'actif' : ''}" data-action="changer-animal" data-id="${e.id}">
          ${dessin}<b>${esc(a ? e.titre(a.evolution, a.apparence) : e.nom)}</b><span class="etat">${p.espece === e.id ? '✓ Avec toi' : a ? 'Reprendre' : 'Nouveau !'}</span></button>`;
      }).join('')}
    </div>
  </main>`;
}

// ---------------------------------------------------------------- Combat

function demarrerCombat() {
  const p = profil();
  if (dort(p)) { rendu(); return; }
  const m = monstreDe(p.progression);
  const pv = p.reglages.questions + (m.chef ? 2 : 0);
  etat.combat = { monstre: m, pv, pvMax: pv, ex: null, essais: 0, gagnes: 0, aRevoir: [], saisie: '', verrou: false, dernier: null };
  aller('combat');
  questionSuivante();
}

function ecranCombat() {
  const p = profil();
  const c = etat.combat;
  const ami = amiDe(p.ami);
  fond(p.progression.zone);
  return `<main class="ecran combat">
    ${barre('quitter', `<span class="nom-monstre">${esc(c.monstre.nom)}</span><span class="coeurs" id="coeurs"></span>`)}
    <section class="arene" id="arene">
      <div class="cote-heros"><div class="bulle" id="bulle"></div>${ami ? `<div class="ami-combat">${amiSVG(ami)}</div>` : ''}${heros(p)}</div>
      <div class="cote-monstre ${c.monstre.chef ? 'chef' : ''}">${monstreSVG(c.monstre.espece, c.monstre.couleur)}</div>
    </section>
    <section class="question panneau" id="question"></section>
    <section class="reponses" id="reponses"></section>
  </main>`;
}

function modeSaisie(ex) {
  const p = profil();
  if (ex.visual && (ex.visual.kind === 'count' || ex.visual.kind === 'digit')) return 'choix';
  if (p.reglages.saisie === 'choix' || p.reglages.saisie === 'clavier') return p.reglages.saisie;
  return p.bande === 'grand' ? 'clavier' : 'choix';
}

function questionSuivante() {
  const c = etat.combat;
  const p = profil();
  c.aRevoir.forEach((r) => r.dans--);
  const i = c.aRevoir.findIndex((r) => r.dans <= 0);
  let ex;
  if (i >= 0) {
    ex = c.aRevoir.splice(i, 1)[0].ex;
    ex = { ...ex, choices: shuffle(ex.choices) };
  } else {
    let essai = 0;
    do { ex = generer(pick(p.reglages.types)); } while (ex.prompt === c.dernier && !ex.visual && ++essai < 6);
  }
  Object.assign(c, { ex, dernier: ex.prompt, essais: 0, saisie: '', verrou: false });
  majQuestion();
  if (p.reglages.voix && p.bande !== 'grand') dire(ex.speech);
}

function visuel(v) {
  if (!v) return '';
  const objets = (n, e, barres = 0) => `<div class="objets" style="--col:${Math.min(n, 5)}">${Array.from({ length: n }, (_, i) => `<span class="obj ${i >= n - barres ? 'barre' : ''}">${e}</span>`).join('')}</div>`;
  switch (v.kind) {
    case 'count': return objets(v.n, v.emoji);
    case 'digit': return `<div class="gros-chiffre">${v.n}</div>`;
    case 'add': return `<div class="operation-img">${objets(v.a, v.emoji)}<span class="signe">+</span>${objets(v.b, v.emoji)}</div>`;
    case 'sub': return objets(v.a, v.emoji, v.b);
    case 'line': {
      const cases = [];
      for (let k = v.from; k <= v.to; k++) cases.push(`<span class="case">${k}</span>`);
      return `<div class="ligne-nombres">${cases.join('')}<span class="case vide">?</span></div>`;
    }
    default: return '';
  }
}

function majQuestion() {
  const c = etat.combat;
  const ex = c.ex;
  const mode = modeSaisie(ex);
  let enonce = esc(ex.prompt);
  if (mode === 'clavier') enonce = enonce.replace('?', `<span class="trou" id="trou">?</span>`);
  const long = ex.prompt.length > 16 ? 'long' : '';
  document.getElementById('question').innerHTML = `
    ${visuel(ex.visual)}
    <div class="enonce ${long} ${ex.visual ? 'avec-visuel' : ''}">${enonce}</div>
    <button class="btn-voix" data-action="ecouter" aria-label="Écouter la question">🔊</button>`;
  document.getElementById('reponses').innerHTML = mode === 'clavier'
    ? `<div class="clavier">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button class="touche" data-action="chiffre" data-val="${n}">${n}</button>`).join('')}
        <button class="touche efface" data-action="efface" aria-label="Effacer">⌫</button>
        <button class="touche" data-action="chiffre" data-val="0">0</button>
        <button class="touche valide" data-action="valider" aria-label="Valider">✓</button>
      </div>`
    : `<div class="choix n${ex.choices.length}">${ex.choices.map((v) => `<button class="btn-choix" data-action="repondre" data-val="${v}">${v}</button>`).join('')}</div>`;
  majCoeurs();
}

function majCoeurs() {
  const c = etat.combat;
  const el = document.getElementById('coeurs');
  if (el) el.innerHTML = Array.from({ length: c.pvMax }, (_, i) => `<span class="${i < c.pv ? '' : 'perdu'}">❤️</span>`).join('');
}

function majTrou(classe = '') {
  const t = document.getElementById('trou');
  if (!t) return;
  t.textContent = etat.combat.saisie || '?';
  t.className = `trou ${classe}`;
}

function animer(el, cls, duree = 700) {
  if (!el) return;
  el.classList.remove(cls);
  void el.getBoundingClientRect();
  el.classList.add(cls);
  setTimeout(() => el.classList.remove(cls), duree);
}

function bulle(texte) {
  const b = document.getElementById('bulle');
  if (!b) return;
  b.textContent = texte;
  animer(b, 'visible', 1400);
}

function attaque(fin) {
  const arene = document.getElementById('arene');
  if (!arene) return;
  const h = arene.querySelector('.cote-heros > .poney');
  const m = arene.querySelector('.monstre');
  animer(h, 'attaque');
  const ra = arene.getBoundingClientRect(), rh = h.getBoundingClientRect(), rm = m.getBoundingClientRect();
  const s = document.createElement('div');
  s.className = 'projectile';
  s.textContent = esp(profil()).projectile(anim(profil()).evolution);
  const x0 = rh.left - ra.left + rh.width * 0.85, y0 = rh.top - ra.top + rh.height * 0.3;
  s.style.left = `${x0}px`;
  s.style.top = `${y0}px`;
  s.style.setProperty('--dx', `${rm.left - ra.left + rm.width / 2 - x0}px`);
  s.style.setProperty('--dy', `${rm.top - ra.top + rm.height / 2 - y0}px`);
  arene.appendChild(s);
  setTimeout(() => { s.remove(); animer(m, 'touche'); sons.coup(); }, 450);
  setTimeout(fin, 1000);
}

function repondre(val, bouton) {
  const c = etat.combat;
  if (!c || c.verrou) return;
  const p = profil();
  const ex = c.ex;
  const st = (p.stats[ex.type] ||= { ok: 0, total: 0 });
  if (c.essais === 0) st.total++;
  const arene = document.getElementById('arene');

  if (val === ex.answer) {
    c.verrou = true;
    if (c.essais === 0) {
      st.ok++;
      p.carottes += 1;
      c.gagnes += 1;
      majCompteur();
    }
    sauver();
    sons.bon();
    if (bouton) bouton.classList.add('juste');
    majTrou('juste');
    const bravo = pick(BRAVOS);
    bulle(bravo);
    if (p.bande !== 'grand') parler(bravo);
    attaque(() => {
      if (etat.combat !== c) return; // l'enfant a quitté le combat entre-temps
      c.pv--;
      majCoeurs();
      if (c.pv <= 0) victoire();
      else questionSuivante();
    });
    return;
  }

  c.essais++;
  sauver();
  sons.rate();
  if (bouton) { bouton.classList.add('faux'); bouton.disabled = true; }
  animer(arene.querySelector('.monstre'), 'rigole');
  animer(arene.querySelector('.cote-heros > .poney'), 'oups');
  if (c.essais >= 2) {
    c.verrou = true;
    majTrou('faux');
    setTimeout(() => { if (etat.combat === c) afficherAide(); }, 700);
  } else {
    bulle('Presque ! Essaie encore.');
    parler('Presque ! Essaie encore.');
    majTrou('faux');
    setTimeout(() => { c.saisie = ''; majTrou(); }, 700);
  }
}

function afficherAide() {
  const ex = etat.combat.ex;
  const voile = document.createElement('div');
  voile.className = 'voile';
  voile.innerHTML = `<div class="panneau aide">
    <h2>Regarde bien 🦄</h2>
    <p class="rappel">${esc(ex.prompt)}</p>
    <ol>${ex.hint.map((h, i) => `<li style="animation-delay:${0.3 + i * 0.9}s">${esc(h)}</li>`).join('')}</ol>
    <p class="reponse">La réponse est <b>${ex.answer}</b></p>
    <button class="btn-gros" data-action="compris">J’ai compris !</button>
  </div>`;
  app.appendChild(voile);
  parler(ex.hint.join(' '));
}

function compris() {
  const c = etat.combat;
  document.querySelector('.voile')?.remove();
  c.aRevoir.push({ ex: c.ex, dans: 2 });
  questionSuivante();
}

function avancer(prog) {
  prog.etape++;
  if (prog.etape >= ETAPES_PAR_ZONE) {
    prog.etape = 0;
    prog.zone++;
    if (prog.zone >= ZONES.length) {
      prog.zone = 0;
      prog.tour = (prog.tour || 0) + 1;
    }
    return true;
  }
  return false;
}

function victoire() {
  const c = etat.combat;
  const p = profil();
  const bonus = c.monstre.chef ? 5 : 3;
  p.carottes += bonus;
  c.gagnes += bonus;
  const amisAvant = nbAmis(p);
  const nouvelleZone = avancer(p.progression);
  const nouvelAmi = nbAmis(p) > amisAvant ? tousLesAmis()[nbAmis(p) - 1] : null;
  if (nouvelAmi && !p.ami) p.ami = nouvelAmi.id;
  p.victoires++;
  const e = esp(p);
  const magie = e.evolutions.find((v) => p.victoires === v.seuil && !anim(p).evolution[v.id]);
  const fatigueTexte = `${majuscule(e.ton)} est fatigué${e.il === 'elle' ? 'e' : ''} : ${e.il} va faire dodo ${e.habitat.dans}.`;
  const auj = aujourdhui();
  if (p.dodo.date !== auj) p.dodo = { date: auj, combats: 0 };
  p.dodo.combats++;
  const fatigue = dort(p);
  sauver();
  majCompteur();
  sons.victoire();
  document.querySelector('#arene .monstre')?.classList.add('vaincu');

  const annonces = [];
  if (magie) {
    annonces.push(`<div class="annonce choix-magie" id="choix-magie">${heros(p, { evolution: { ...anim(p).evolution, [magie.id]: true } })}<div>
      <p>✨ Magie ! ${magie.proposition}</p>
      <div class="boutons-ligne"><button class="btn-moyen" data-action="magie-oui" data-quoi="${magie.id}">Oui !</button><button class="btn-petit" data-action="magie-non">Non merci</button></div>
    </div></div>`);
  }
  if (nouvelAmi) annonces.push(`<div class="annonce">${amiSVG(nouvelAmi)}<p>💖 Nouvel ami : <b>${esc(nouvelAmi.nom)}</b> !</p></div>`);
  if (fatigue) annonces.push(`<p class="annonce-dodo">😴 ${fatigueTexte} À demain !</p>`);

  setTimeout(() => {
    if (etat.combat !== c) return;
    const voile = document.createElement('div');
    voile.className = 'voile';
    voile.innerHTML = `<div class="panneau victoire">
      ${annonces.length ? '' : heros(p, { humeur: 'joie' })}
      <h2>Bravo ${esc(p.nom)} !</h2>
      <p>Tu as battu <b>${esc(c.monstre.nom)}</b> !</p>
      <p class="gain">+${c.gagnes} ${e.friandise.icone}</p>
      ${annonces.join('')}
      ${nouvelleZone ? `<p class="zone-debloquee">🎉 En route vers : <b>${ZONES[p.progression.zone].nom}</b></p>` : ''}
      <button class="btn-gros" data-action="apres-victoire">Continuer</button>
    </div>`;
    app.appendChild(voile);
    const phrases = [`Bravo ${p.nom} ! Tu as gagné ${c.gagnes} ${c.gagnes > 1 ? e.friandise.des : e.friandise.une} !`];
    if (magie) phrases.push(`Magie ! ${sansBalises(magie.proposition)}`);
    if (nouvelAmi) phrases.push(`Nouvel ami : ${nouvelAmi.nom} !`);
    if (fatigue) phrases.push(fatigueTexte);
    parler(phrases.join(' '));
  }, 800);
}

// ---------------------------------------------------------------- Boutique

function possede(p, a) {
  if (a.cat === 'magie') return magieDebloquee(p, a.valeur);
  return a.prix === 0 || p.achats.includes(a.id);
}
function porte(p, a) {
  const an = anim(p);
  if (a.cat === 'magie') return !!an.evolution[a.valeur];
  if (a.cat === 'habitat') return a.fond ? an.decor.fond === a.fond : an.decor.actifs.includes(a.id);
  return an.apparence[a.cat] === a.valeur;
}
const combatsManquants = (p, a) => evolutionDe(p, a.valeur).seuil - p.victoires;

function boutique() {
  const p = profil();
  const an = anim(p);
  fond(p.progression.zone);
  const lesRayons = rayons(p.espece);
  if (!lesRayons.some((r) => r.id === etat.cat)) etat.cat = lesRayons[0].id;
  const arts = catalogue(p.espece).filter((a) => a.cat === etat.cat);
  const sel = article(etat.selection);
  const habitat = etat.cat === 'habitat';
  const sansAccessoires = { tete: null, dos: null, cou: null };
  let apercu;
  if (sel && sel.cat === 'habitat') {
    apercu = scene(p, sel.fond ? { fond: sel.fond } : { actifs: [...new Set([...an.decor.actifs, sel.id])] });
  } else if (habitat) {
    apercu = scene(p);
  } else if (sel && sel.cat === 'magie') {
    apercu = heros(p, { evolution: { ...an.evolution, [sel.valeur]: true } });
  } else {
    apercu = heros(p, sel ? { [sel.cat]: sel.valeur } : {});
  }
  return `<main class="ecran boutique">
    ${barre('maison', 'Boutique')}
    <section class="boutique-corps">
      <div class="essayage panneau ${habitat ? 'paysage' : ''}">
        ${apercu}
        <div class="essayage-info">${sel ? `<b>${esc(sel.nom)}</b>` : ''}${actionArticle(p, sel)}</div>
      </div>
      <div class="rayon">
        <nav class="onglets">${lesRayons.map((c) => `<button class="onglet ${etat.cat === c.id ? 'actif' : ''}" data-action="categorie" data-id="${c.id}">${c.icone} <span>${c.nom}</span></button>`).join('')}</nav>
        <div class="articles ${habitat ? 'larges' : ''}">
          ${arts.map((a) => {
            let mini;
            if (a.cat === 'habitat') mini = esp(p).habitat.dessiner(a.fond || an.decor.fond, a.fond ? [] : [a.id]);
            else if (a.cat === 'magie') mini = heros(p, { ...sansAccessoires, evolution: { [a.valeur]: true } });
            else mini = heros(p, { ...sansAccessoires, [a.cat]: a.valeur });
            let etiquette;
            if (porte(p, a)) etiquette = a.cat === 'habitat' ? '✓ Installé' : '✓ Porté';
            else if (possede(p, a)) etiquette = 'À toi';
            else if (a.cat === 'magie') etiquette = `🔒 encore ${combatsManquants(p, a)} combat${combatsManquants(p, a) > 1 ? 's' : ''}`;
            else etiquette = `${a.prix} ${ico(p)}`;
            return `<button class="article ${etat.selection === a.id ? 'actif' : ''} ${possede(p, a) ? 'possede' : ''}" data-action="selection" data-id="${a.id}">
              ${mini}
              <span class="article-nom">${esc(a.nom)}</span>
              <span class="article-prix">${etiquette}</span>
            </button>`;
          }).join('')}
        </div>
      </div>
    </section>
  </main>`;
}

function actionArticle(p, a) {
  if (!a) return '<p class="aide-texte">Touche un article pour l’essayer !</p>';
  const retirable = EMPLACEMENTS.some((x) => x.id === a.cat) || a.cat === 'magie' || (a.cat === 'habitat' && !a.fond);
  if (a.cat === 'magie' && !possede(p, a)) {
    const n = combatsManquants(p, a);
    return `<p class="aide-texte">Encore <b>${n} combat${n > 1 ? 's' : ''}</b> à gagner pour débloquer cette magie !</p>`;
  }
  if (possede(p, a)) {
    if (porte(p, a)) return retirable ? `<button class="btn-moyen" data-action="enlever">${a.cat === 'habitat' ? 'Ranger' : 'Enlever'}</button>` : '<p class="aide-texte">C’est déjà celui-là !</p>';
    return `<button class="btn-gros" data-action="porter">${a.cat === 'habitat' ? 'Installer' : 'Mettre'}</button>`;
  }
  if (p.carottes >= a.prix) return `<button class="btn-gros" data-action="acheter">Acheter pour ${a.prix} ${ico(p)}</button>`;
  return `<p class="aide-texte">Il te manque <b>${a.prix - p.carottes} ${ico(p)}</b>. Bats des monstres pour en gagner !</p>`;
}

function porter(p, a) {
  const an = anim(p);
  if (a.cat === 'magie') {
    an.evolution[a.valeur] = true;
  } else if (a.cat === 'habitat') {
    if (a.fond) an.decor.fond = a.fond;
    else if (!an.decor.actifs.includes(a.id)) an.decor.actifs.push(a.id);
  } else {
    an.apparence[a.cat] = a.valeur;
  }
}

// ---------------------------------------------------------------- Espace parents

function parents() {
  fondNeutre();
  const ps = etat.donnees.profils;
  if (!ps.find((x) => x.id === etat.parentId)) etat.parentId = ps[0]?.id || null;
  const p = ps.find((x) => x.id === etat.parentId);
  const onglets = `<nav class="onglets">
    ${ps.map((x) => `<button class="onglet ${x.id === etat.parentId ? 'actif' : ''}" data-action="parent-profil" data-id="${x.id}">${esc(x.nom)}</button>`).join('')}
    <button class="onglet" data-action="nouveau-profil">＋ Nouveau</button>
  </nav>`;
  if (!p) {
    return `<main class="ecran parents">${barre('accueil', 'Espace parents')}${onglets}
      <div class="parents-grille"><p class="panneau">Aucun joueur pour l’instant.</p><section class="panneau">${blocTransfert()}</section></div></main>`;
  }
  const r = p.reglages;
  const groupes = Object.entries(BANDES).map(([bande, b]) => `
    <fieldset class="groupe-types"><legend>${NIVEAUX[bande]} <small>${b.age}</small></legend>
      ${TYPES.filter((t) => t.bande === bande).map((t) => `
        <label class="case-type"><input type="checkbox" data-type="${t.id}" ${r.types.includes(t.id) ? 'checked' : ''}>
          <span>${esc(t.nom)}</span><small>${esc(t.exemple)}</small></label>`).join('')}
    </fieldset>`).join('');
  const lignesStats = TYPES.filter((t) => p.stats[t.id]?.total).map((t) => {
    const s = p.stats[t.id];
    const pc = Math.round((100 * s.ok) / s.total);
    return `<tr><td>${esc(t.nom)}</td><td>${s.ok} / ${s.total}</td><td><span class="jauge-stat" style="--pc:${pc}%"></span> ${pc} %</td></tr>`;
  }).join('');
  return `<main class="ecran parents">
    ${barre('accueil', 'Espace parents')}
    ${onglets}
    <div class="parents-grille">
      <section class="panneau">
        <h2>Joueur</h2>
        <label class="champ"><span>Prénom</span><input data-reglage="nom" maxlength="16" value="${esc(p.nom)}"></label>
        <label class="champ"><span>Niveau</span><select data-reglage="bande">
          ${Object.entries(BANDES).map(([id, b]) => `<option value="${id}" ${p.bande === id ? 'selected' : ''}>${NIVEAUX[id]} (${b.age})</option>`).join('')}
        </select></label>
        <button class="btn-petit" data-action="types-conseilles">Remettre les exercices conseillés pour ce niveau</button>
        <label class="champ"><span>Calculs pour battre un monstre : <b id="val-questions">${r.questions}</b></span>
          <input type="range" min="2" max="10" value="${r.questions}" data-reglage="questions"></label>
        <label class="champ"><span>Monstres par jour avant le dodo</span><select data-reglage="monstresParJour">
          <option value="0" ${r.monstresParJour === 0 ? 'selected' : ''}>Sans limite</option>
          ${Array.from({ length: 10 }, (_, i) => i + 1).map((n) => `<option value="${n}" ${r.monstresParJour === n ? 'selected' : ''}>${n} monstre${n > 1 ? 's' : ''}</option>`).join('')}
        </select></label>
        <p class="carottes-parent">Aujourd’hui : <b>${combatsDuJour(p)} monstre${combatsDuJour(p) > 1 ? 's' : ''} battu${combatsDuJour(p) > 1 ? 's' : ''}</b>
          ${dort(p) ? `😴 <button class="btn-petit" data-action="reveil">Réveiller ${esp(p).le}</button>` : ''}</p>
        <label class="champ"><span>Réponses</span><select data-reglage="saisie">
          <option value="auto" ${r.saisie === 'auto' ? 'selected' : ''}>Automatique (choix pour les petits, clavier pour le CE1)</option>
          <option value="choix" ${r.saisie === 'choix' ? 'selected' : ''}>Toujours des réponses à choisir</option>
          <option value="clavier" ${r.saisie === 'clavier' ? 'selected' : ''}>Toujours taper la réponse</option>
        </select></label>
        <label class="case-type"><input type="checkbox" data-reglage="voix" ${r.voix ? 'checked' : ''}><span>Lire les questions à voix haute</span>
          <small>${voixDisponible() ? 'Voix française détectée ✓' : 'Aucune voix française trouvée sur cet appareil'}</small></label>
        <p class="carottes-parent">${majuscule(esp(p).friandise.des)} : <b>${p.carottes} ${ico(p)}</b> <button class="btn-petit" data-action="cadeau">Offrir 10 ${ico(p)}</button></p>
      </section>
      <section class="panneau">
        <h2>Exercices</h2>
        <p class="aide-texte">Les monstres poseront des questions au hasard parmi les exercices cochés.</p>
        ${groupes}
      </section>
      <section class="panneau">
        <h2>Résultats</h2>
        <p class="aide-texte">Réponses justes du premier coup.</p>
        ${lignesStats ? `<table class="stats"><tbody>${lignesStats}</tbody></table>` : '<p class="aide-texte">Pas encore de partie jouée.</p>'}
        <p class="aide-texte">Aventure : ${ZONES[p.progression.zone].nom}, étape ${p.progression.etape + 1} / ${ETAPES_PAR_ZONE}${p.progression.tour ? `, tour ${p.progression.tour + 1}` : ''}. ${p.victoires} monstres battus en tout, ${nbAmis(p)} ami(s) sur ${tousLesAmis().length}.
          Animal : ${esc(titre(p))}. Magies : ${esp(p).evolutions.map((v) => `${esc(v.nom.toLowerCase())} à ${v.seuil} victoires`).join(', ')}.</p>
      </section>
      <section class="panneau">
        ${blocTransfert()}
        <p class="aide-texte">Ou garder une copie dans un fichier :</p>
        <button class="btn-petit" data-action="exporter">Télécharger la sauvegarde</button>
        <label class="btn-petit">Restaurer une sauvegarde<input type="file" accept="application/json,.json" data-fichier="importer" hidden></label>
        <hr>
        ${etat.confirmSuppr
          ? `<p><b>Supprimer ${esc(p.nom)} et toute sa progression ?</b></p><button class="btn-danger" data-action="supprimer">Oui, supprimer</button> <button class="btn-petit" data-action="annuler-suppr">Annuler</button>`
          : `<button class="btn-danger" data-action="demander-suppr">Supprimer ce joueur</button>`}
      </section>
    </div>
  </main>`;
}

function telecharger(nom, texte) {
  const url = URL.createObjectURL(new Blob([texte], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nom;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------------------------------------------------------------- Transfert entre appareils (QR code)

function ilYa(t) {
  if (!t) return 'jamais';
  const jours = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 86400000);
  return jours <= 0 ? 'aujourd’hui' : jours === 1 ? 'hier' : `il y a ${jours} jours`;
}

function blocTransfert() {
  const e = etat.donnees.echanges || {};
  return `<h2>Tablette ↔ téléphone</h2>
    <p class="aide-texte">Tout est enregistré sur cet appareil, sans compte. Pour retrouver les joueurs sur un autre appareil
      (et en garder une copie), un appareil affiche un QR code et l’autre le lit avec sa caméra.
      Pour chaque enfant, c’est la partie la plus récente qui est gardée.</p>
    <div class="boutons-transfert">
      ${etat.donnees.profils.length ? '<button class="btn-petit" data-action="transfert-envoyer">📤 Envoyer vers un autre appareil</button>' : ''}
      <button class="btn-petit" data-action="transfert-recevoir">📥 Recevoir d’un autre appareil</button>
    </div>
    <p class="aide-texte">Dernier envoi : <b>${ilYa(e.envoi)}</b> · Dernière réception : <b>${ilYa(e.reception)}</b></p>`;
}

/** Dessine le QR code (SVG) ; correction d'erreur moyenne si possible, sinon faible pour rester lisible. */
function dessinerQR(texte) {
  for (const niveau of ['M', 'L']) {
    try {
      const qr = qrcode(0, niveau);
      qr.addData(texte, 'Alphanumeric');
      qr.make();
      return qr.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
    } catch { /* trop de données pour ce niveau */ }
  }
  return null;
}

function transfert() {
  fondNeutre();
  const t = etat.transfert || { mode: 'erreur', message: '' };
  const retour = etat.donnees.profils.length ? 'parents' : 'creation';
  if (t.mode === 'envoyer') {
    return `<main class="ecran parents transfert">
      ${barre(retour, 'Envoyer les joueurs')}
      <div class="panneau centre">
        <p>Sur l’autre appareil : <b>Espace parents → 📥 Recevoir</b>, puis vise ce QR code avec la caméra.</p>
        <div class="qr">${t.svg}</div>
        <p class="aide-texte">Joueurs envoyés : ${etat.donnees.profils.map((p) => esc(p.nom)).join(', ')}. Si la lecture ne marche pas, monte la luminosité de cet écran.</p>
      </div>
    </main>`;
  }
  if (t.mode === 'recevoir') {
    return `<main class="ecran parents transfert">
      ${barre(retour, 'Recevoir des joueurs')}
      <div class="panneau centre">
        <p>Sur l’autre appareil : <b>Espace parents → 📤 Envoyer</b>, puis vise son QR code.</p>
        <div class="camera"><video id="video" playsinline muted></video><span class="viseur"></span></div>
        <p class="aide-texte" id="etat-camera">Ouverture de la caméra…</p>
      </div>
    </main>`;
  }
  if (t.mode === 'bilan') {
    const textes = {
      nouveau: (b) => `Nouveau sur cet appareil : ${b.recu.victoires} monstre(s) battu(s).`,
      recu: (b) => `Mis à jour : ${b.ici.victoires} → ${b.recu.victoires} monstres battus, ${b.ici.carottes} → ${b.recu.carottes} ${ico(b.recu)}.`,
      garde: (b) => `Sa partie est plus récente ici : on la garde (${b.ici.victoires} monstres battus).`,
      identique: () => 'Déjà à jour.',
    };
    const changements = t.fusion.bilan.some((b) => b.quoi === 'nouveau' || b.quoi === 'recu');
    const autreSensUtile = t.fusion.bilan.some((b) => b.quoi === 'garde')
      || etat.donnees.profils.some((p) => !t.fusion.bilan.find((b) => b.recu.id === p.id));
    return `<main class="ecran parents transfert">
      ${barre(retour, 'Joueurs reçus')}
      <div class="panneau">
        <ul class="bilan">
          ${t.fusion.bilan.map((b) => `<li>${heros(b.quoi === 'garde' ? b.ici : b.recu, { petit: true })}
            <div><b>${esc(b.nom)}</b><br><small>${textes[b.quoi](b)}</small></div></li>`).join('') || '<li>Aucun joueur dans ce QR code.</li>'}
        </ul>
        ${autreSensUtile ? '<p class="aide-texte">Pour que l’autre appareil ait aussi les parties d’ici, fais l’inverse : envoie depuis cet appareil.</p>' : ''}
        ${changements
          ? '<button class="btn-gros" data-action="transfert-valider">✓ Enregistrer sur cet appareil</button><button class="btn-petit" data-action="' + retour + '">Annuler</button>'
          : `<p><b>Tout est déjà à jour.</b></p><button class="btn-petit" data-action="${retour}">Retour</button>`}
      </div>
    </main>`;
  }
  return `<main class="ecran parents transfert">
    ${barre(retour, 'Transfert')}
    <div class="panneau centre"><p><b>${esc(t.message)}</b></p>
      <button class="btn-petit" data-action="transfert-recevoir">Réessayer</button></div>
  </main>`;
}

const camera = { flux: null, minuterie: null };

function arreterLecture() {
  clearTimeout(camera.minuterie);
  camera.flux?.getTracks().forEach((t) => t.stop());
  camera.flux = null;
}

function chargerScript(src) {
  return new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = ok;
    s.onerror = () => ko(new Error(`Impossible de charger ${src}`));
    document.head.appendChild(s);
  });
}

/** Renvoie une fonction qui lit le QR code visible dans la vidéo (ou null). */
async function lecteurQR() {
  if ('BarcodeDetector' in window) {
    try {
      if ((await BarcodeDetector.getSupportedFormats()).includes('qr_code')) {
        const d = new BarcodeDetector({ formats: ['qr_code'] });
        return async (video) => (await d.detect(video))[0]?.rawValue || null;
      }
    } catch { /* on passe à jsQR */ }
  }
  if (!window.jsQR) await chargerScript('js/vendor/jsQR.js');
  const toile = document.createElement('canvas');
  const ctx = toile.getContext('2d', { willReadFrequently: true });
  return async (video) => {
    if (!video.videoWidth) return null;
    const echelle = Math.min(1, 800 / video.videoWidth);
    toile.width = Math.round(video.videoWidth * echelle);
    toile.height = Math.round(video.videoHeight * echelle);
    ctx.drawImage(video, 0, 0, toile.width, toile.height);
    const img = ctx.getImageData(0, 0, toile.width, toile.height);
    return window.jsQR(img.data, img.width, img.height, { inversionAttempts: 'dontInvert' })?.data || null;
  };
}

async function demarrerLecture() {
  const video = document.getElementById('video');
  const message = (m) => { const el = document.getElementById('etat-camera'); if (el) el.textContent = m; };
  const erreur = (m) => { arreterLecture(); etat.transfert = { mode: 'erreur', message: m }; rendu(); };
  if (!navigator.mediaDevices?.getUserMedia) return erreur('Ce navigateur ne donne pas accès à la caméra.');
  let flux;
  try {
    flux = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
  } catch (e) {
    return erreur(e.name === 'NotAllowedError'
      ? 'La caméra est refusée. Autorise-la pour ce site dans les réglages du navigateur, puis réessaie.'
      : 'Impossible d’ouvrir la caméra de cet appareil.');
  }
  // L'écran a pu changer pendant la demande d'autorisation.
  if (etat.ecran !== 'transfert' || etat.transfert?.mode !== 'recevoir' || !video.isConnected) { flux.getTracks().forEach((t) => t.stop()); return; }
  arreterLecture();
  camera.flux = flux;
  video.srcObject = flux;
  await video.play().catch(() => {});
  message('Vise le QR code…');
  let lire;
  try { lire = await lecteurQR(); } catch (e) { return erreur(e.message); }
  const boucle = async () => {
    if (camera.flux !== flux) return;
    const texte = await lire(video).catch(() => null);
    if (camera.flux !== flux) return;
    if (texte) {
      try {
        const recus = await decoder(texte);
        arreterLecture();
        sons.victoire();
        etat.transfert = { mode: 'bilan', fusion: fusionner(etat.donnees.profils, recus.map(normaliser)) };
        rendu();
        return;
      } catch (e) { message(e.message); }
    }
    camera.minuterie = setTimeout(boucle, 200);
  };
  boucle();
}

// ---------------------------------------------------------------- Actions

const actions = {
  accueil: () => { etat.profilId = null; aller('accueil'); },
  choisir: (el) => { etat.profilId = el.dataset.id; aller('maison'); },
  maison: () => aller('maison'),
  bande: (el) => { etat.formCreation.bande = el.dataset.id; rendu(); },
  'espece-creation': (el) => {
    const e = especeDe(el.dataset.id);
    Object.assign(etat.formCreation, { espece: e.id, apparence: { ...e.apparenceDefaut } });
    sons.clic();
    rendu();
  },
  'couleur-creation': (el) => { etat.formCreation.apparence[el.dataset.slot] = el.dataset.id; rendu(); },
  creer,
  combattre: demarrerCombat,
  quitter: () => { etat.combat = null; aller('maison'); },
  ecouter: () => dire(etat.combat.ex.speech),
  repondre: (el) => repondre(Number(el.dataset.val), el),
  chiffre: (el) => {
    const c = etat.combat;
    if (c.verrou || c.saisie.length >= 4) return;
    c.saisie = c.saisie === '0' ? el.dataset.val : c.saisie + el.dataset.val;
    majTrou();
  },
  efface: () => { const c = etat.combat; if (!c.verrou) { c.saisie = c.saisie.slice(0, -1); majTrou(); } },
  valider: () => { const c = etat.combat; if (c.saisie !== '' && !c.verrou) repondre(Number(c.saisie)); },
  compris,
  'apres-victoire': () => { etat.combat = null; aller('maison'); },
  'magie-oui': (el) => {
    const p = profil();
    const v = evolutionDe(p, el.dataset.quoi);
    if (!v) return;
    anim(p).evolution[v.id] = true;
    sauver();
    sons.achat();
    const bloc = document.getElementById('choix-magie');
    if (bloc) bloc.innerHTML = `${heros(p)}<p>✨ Et voilà ! ${v.resultat}</p>`;
    parler(`Et voilà ! ${sansBalises(v.resultat)}`);
  },
  'magie-non': () => {
    const bloc = document.getElementById('choix-magie');
    if (bloc) bloc.innerHTML = `${heros(profil())}<p>D’accord ! Tu pourras changer d’avis dans la boutique, rayon <b>Magie ✨</b>.</p>`;
  },
  reveil: () => {
    const p = etat.ecran === 'parents' ? parentProfil() : profil();
    if (!p) return;
    p.dodo = { date: aujourdhui(), combats: 0 };
    sauver();
    sons.victoire();
    rendu();
    if (etat.ecran !== 'parents') parler('Debout ! On repart à l’aventure !');
  },
  amis: () => aller('amis'),
  'choisir-ami': (el) => { const p = profil(); p.ami = p.ami === el.dataset.id ? null : el.dataset.id; sauver(); sons.clic(); rendu(); },
  habiller: () => aller('habiller'),
  'tenue-ami': (el) => {
    const p = profil();
    const t = (p.tenuesAmis[p.ami] ||= {});
    t[el.dataset.slot] = el.dataset.val || null;
    sauver();
    sons.clic();
    rendu();
  },
  animaux: () => aller('animaux'),
  'changer-animal': (el) => {
    const p = profil();
    const e = especeDe(el.dataset.id);
    if (p.espece !== e.id) {
      p.animaux[e.id] ||= nouvelAnimal(e.id);
      p.espece = e.id;
      sauver();
      sons.victoire();
      parler(`Voici ${e.ton} !`);
    }
    etat.cat = null;
    etat.selection = null;
    aller('maison');
  },
  boutique: () => { etat.selection = null; aller('boutique'); },
  categorie: (el) => { etat.cat = el.dataset.id; etat.selection = null; rendu(); },
  selection: (el) => { etat.selection = el.dataset.id; rendu(); },
  porter: () => { porter(profil(), article(etat.selection)); sauver(); sons.clic(); rendu(); },
  enlever: () => {
    const an = anim(profil());
    const a = article(etat.selection);
    if (a.cat === 'habitat') an.decor.actifs = an.decor.actifs.filter((x) => x !== a.id);
    else if (a.cat === 'magie') an.evolution[a.valeur] = false;
    else an.apparence[a.cat] = null;
    sauver();
    rendu();
  },
  acheter: () => {
    const p = profil();
    const a = article(etat.selection);
    if (!a || p.carottes < a.prix || possede(p, a)) return;
    p.carottes -= a.prix;
    p.achats.push(a.id);
    porter(p, a);
    sauver();
    sons.achat();
    rendu();
    parler(`Tu as acheté : ${a.nom} !`);
  },
  parents: () => aller('parents'),
  'parent-profil': (el) => { etat.parentId = el.dataset.id; etat.confirmSuppr = false; rendu(); },
  'nouveau-profil': () => { etat.formCreation = null; etat.retourCreation = 'parents'; aller('creation'); },
  'types-conseilles': () => { const p = parentProfil(); p.reglages.types = [...TYPES_PAR_DEFAUT[p.bande]]; sauver(); rendu(); },
  cadeau: () => { parentProfil().carottes += 10; sauver(); rendu(); },
  creation: () => aller('creation'),
  'transfert-envoyer': async () => {
    const svg = dessinerQR(await encoder(etat.donnees));
    if (!svg) { alert('Trop de joueurs pour un seul QR code : utilise « Télécharger la sauvegarde ».'); return; }
    etat.transfert = { mode: 'envoyer', svg };
    etat.donnees.echanges = { ...etat.donnees.echanges, envoi: Date.now() };
    sauver();
    aller('transfert');
  },
  'transfert-recevoir': () => { etat.transfert = { mode: 'recevoir' }; aller('transfert'); },
  'transfert-valider': () => {
    etat.donnees.profils = etat.transfert.fusion.profils;
    etat.donnees.echanges = { ...etat.donnees.echanges, reception: Date.now() };
    memoriser(etat.donnees); // les parties reçues gardent leur date d'origine
    sauver();
    etat.transfert = null;
    etat.profilId = null;
    etat.parentId = null;
    sons.achat();
    aller('parents');
  },
  exporter: () => telecharger(`poney-magique-${new Date().toISOString().slice(0, 10)}.json`, exporter(etat.donnees)),
  'demander-suppr': () => { etat.confirmSuppr = true; rendu(); },
  'annuler-suppr': () => { etat.confirmSuppr = false; rendu(); },
  supprimer: () => {
    etat.donnees.profils = etat.donnees.profils.filter((x) => x.id !== etat.parentId);
    etat.parentId = null;
    etat.confirmSuppr = false;
    sauver();
    if (!etat.donnees.profils.length) { etat.retourCreation = 'accueil'; aller('creation'); } else rendu();
  },
};

app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const f = actions[el.dataset.action];
  if (f) f(el);
});

app.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'nom' && etat.formCreation) etat.formCreation.nom = t.value;
  if (t.dataset.reglage === 'questions') document.getElementById('val-questions').textContent = t.value;
});

app.addEventListener('change', async (e) => {
  const t = e.target;
  const p = parentProfil();
  if (t.dataset.fichier === 'importer' && t.files[0]) {
    try {
      etat.donnees = importer(await t.files[0].text());
      etat.donnees.profils.forEach(normaliser);
      memoriser(etat.donnees);
      sauver();
      etat.parentId = null;
      rendu();
      alert('Sauvegarde restaurée.');
    } catch (err) {
      alert(`Impossible de lire ce fichier : ${err.message}`);
    }
    return;
  }
  if (!p) return;
  if (t.dataset.type) {
    const types = new Set(p.reglages.types);
    if (t.checked) types.add(t.dataset.type); else types.delete(t.dataset.type);
    if (!types.size) { t.checked = true; alert('Il faut au moins un exercice coché.'); return; }
    p.reglages.types = TYPES.map((x) => x.id).filter((id) => types.has(id));
    sauver();
    return;
  }
  const r = t.dataset.reglage;
  if (!r) return;
  if (r === 'nom') p.nom = t.value.trim() || p.nom;
  else if (r === 'bande') p.bande = t.value;
  else if (r === 'questions') p.reglages.questions = Number(t.value);
  else if (r === 'monstresParJour') p.reglages.monstresParJour = Number(t.value);
  else if (r === 'saisie') p.reglages.saisie = t.value;
  else if (r === 'voix') p.reglages.voix = t.checked;
  sauver();
  if (r === 'nom' || r === 'bande' || r === 'monstresParJour') rendu();
});

// Appui long pour ouvrir l'espace parents (évite que les enfants y entrent par hasard)
let minuterie = null;
app.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('[data-maintien]');
  if (!el) return;
  el.classList.add('charge');
  minuterie = setTimeout(() => {
    minuterie = null;
    const cible = el.dataset.maintien;
    if (actions[cible] && cible !== 'parents') actions[cible](el); else aller(cible);
  }, 1600);
});
const annulerMaintien = () => {
  if (minuterie) clearTimeout(minuterie);
  minuterie = null;
  document.querySelector('[data-maintien].charge')?.classList.remove('charge');
};
['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => app.addEventListener(ev, annulerMaintien, true));
app.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-maintien]')) e.preventDefault(); });

// Clavier physique (pratique sur ordinateur)
document.addEventListener('keydown', (e) => {
  if (etat.ecran !== 'combat' || !etat.combat || document.querySelector('.voile')) return;
  if (modeSaisie(etat.combat.ex) !== 'clavier') return;
  if (/^[0-9]$/.test(e.key)) actions.chiffre({ dataset: { val: e.key } });
  else if (e.key === 'Backspace') actions.efface();
  else if (e.key === 'Enter') actions.valider();
});

// ---------------------------------------------------------------- Démarrage

if (!etat.donnees.profils.length) etat.ecran = 'creation';
rendu();

// Plein écran à chaque toucher (sauf sur le PC de développement) : cache la barre du navigateur
// pour que l'enfant ne parte pas ailleurs. Il revient si on en sort avec le bouton Retour.
if (location.port !== '5178' && document.documentElement.requestFullscreen) {
  document.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
  }, true);
}

if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
// Pas de cache hors ligne sur le serveur de développement du PC (port 5178), pour voir les modifications tout de suite.
if ('serviceWorker' in navigator && location.port !== '5178') {
  // Quand une nouvelle version vient d'être installée, on recharge pour l'afficher (sauf en plein combat).
  const dejaEnCache = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (dejaEnCache && etat.ecran !== 'combat') location.reload();
  });
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
