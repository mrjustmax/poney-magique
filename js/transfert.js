// Transfert des profils d'un appareil à l'autre par QR code (sans serveur ni compte).
// Format du texte du QR code : « PM1 » + base45(deflate(JSON)), ou « PM0 » + base45(JSON) si la compression
// n'est pas disponible. Le base45 n'utilise que les caractères du mode alphanumérique des QR codes (plus dense).

const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';

export function base45Encode(octets) {
  let s = '';
  for (let i = 0; i < octets.length; i += 2) {
    if (i + 1 < octets.length) {
      const n = octets[i] * 256 + octets[i + 1];
      s += ALPHABET[n % 45] + ALPHABET[Math.floor(n / 45) % 45] + ALPHABET[Math.floor(n / 2025)];
    } else {
      const n = octets[i];
      s += ALPHABET[n % 45] + ALPHABET[Math.floor(n / 45)];
    }
  }
  return s;
}

export function base45Decode(texte) {
  const v = [...texte].map((c) => {
    const i = ALPHABET.indexOf(c);
    if (i < 0) throw new Error('Caractère inattendu dans le QR code');
    return i;
  });
  if (v.length % 3 === 1) throw new Error('QR code incomplet');
  const octets = [];
  for (let i = 0; i < v.length; i += 3) {
    if (i + 2 < v.length) {
      const n = v[i] + v[i + 1] * 45 + v[i + 2] * 2025;
      if (n > 0xffff) throw new Error('QR code invalide');
      octets.push(n >> 8, n & 0xff);
    } else {
      const n = v[i] + v[i + 1] * 45;
      if (n > 0xff) throw new Error('QR code invalide');
      octets.push(n);
    }
  }
  return new Uint8Array(octets);
}

const compressionDispo = () => typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';

async function passer(octets, flux) {
  const sortie = new Blob([octets]).stream().pipeThrough(flux);
  return new Uint8Array(await new Response(sortie).arrayBuffer());
}

/** Données à transférer : tous les profils (les dates d'échange restent propres à chaque appareil). */
export async function encoder(donnees) {
  const json = new TextEncoder().encode(JSON.stringify({ v: 1, profils: donnees.profils }));
  if (compressionDispo()) return 'PM1' + base45Encode(await passer(json, new CompressionStream('deflate')));
  return 'PM0' + base45Encode(json);
}

/** Renvoie la liste des profils contenus dans un QR code, ou lève une erreur si ce n'est pas un QR code du jeu. */
export async function decoder(texte) {
  const t = String(texte || '').trim();
  const entete = t.slice(0, 3);
  if (entete !== 'PM1' && entete !== 'PM0') throw new Error('Ce QR code ne vient pas de Poney Magique');
  let octets = base45Decode(t.slice(3));
  if (entete === 'PM1') {
    if (!compressionDispo()) throw new Error('Ce navigateur est trop ancien pour lire ce QR code');
    octets = await passer(octets, new DecompressionStream('deflate'));
  }
  const d = JSON.parse(new TextDecoder().decode(octets));
  if (!d || !Array.isArray(d.profils)) throw new Error('QR code invalide');
  return d.profils;
}

/**
 * Fusionne les profils reçus dans ceux de l'appareil : pour chaque enfant, on garde la version modifiée
 * le plus récemment. Les profils présents d'un seul côté sont conservés.
 * Renvoie { profils, bilan } sans rien modifier ; bilan = [{ nom, quoi: 'nouveau'|'recu'|'garde'|'identique', ici, recu }].
 */
export function fusionner(locaux, recus) {
  const sansDate = (p) => JSON.stringify(p, (k, v) => (k === 'modifie' ? undefined : v));
  const profils = locaux.map((p) => p);
  const bilan = [];
  for (const r of recus) {
    if (!r || typeof r.id !== 'string' || !r.progression) continue;
    const i = profils.findIndex((p) => p.id === r.id);
    if (i < 0) {
      profils.push(r);
      bilan.push({ nom: r.nom, quoi: 'nouveau', ici: null, recu: r });
      continue;
    }
    const l = profils[i];
    if (sansDate(l) === sansDate(r)) {
      bilan.push({ nom: l.nom, quoi: 'identique', ici: l, recu: r });
    } else if (plusRecent(r, l)) {
      profils[i] = r;
      bilan.push({ nom: r.nom, quoi: 'recu', ici: l, recu: r });
    } else {
      bilan.push({ nom: l.nom, quoi: 'garde', ici: l, recu: r });
    }
  }
  return { profils, bilan };
}

/** Le plus récemment modifié ; à date égale (anciens profils sans date), celui qui a battu le plus de monstres. */
function plusRecent(a, b) {
  const da = a.modifie || 0;
  const db = b.modifie || 0;
  if (da !== db) return da > db;
  return (a.victoires || 0) > (b.victoires || 0);
}
