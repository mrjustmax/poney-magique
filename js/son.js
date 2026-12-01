// Voix (synthèse vocale du système) et petits bruitages générés, sans fichier audio.

let voix = null;
function choisirVoix() {
  if (!('speechSynthesis' in window)) return;
  const toutes = speechSynthesis.getVoices();
  voix = toutes.find((v) => v.lang === 'fr-FR') || toutes.find((v) => v.lang && v.lang.startsWith('fr')) || null;
}
if ('speechSynthesis' in window) {
  choisirVoix();
  speechSynthesis.onvoiceschanged = choisirVoix;
}

export const voixDisponible = () => 'speechSynthesis' in window && !!voix;

export function dire(texte) {
  if (!('speechSynthesis' in window) || !texte) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte);
    u.lang = 'fr-FR';
    if (voix) u.voice = voix;
    u.rate = 0.9;
    u.pitch = 1.1;
    speechSynthesis.speak(u);
  } catch { /* pas de voix : le jeu reste jouable */ }
}

let ctx = null;
function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function note(freq, debut, duree, type = 'sine', volume = 0.18) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + debut;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(volume, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + duree + 0.05);
}

export const sons = {
  bon: () => { note(660, 0, 0.15); note(880, 0.1, 0.25); },
  rate: () => { note(260, 0, 0.18, 'triangle'); note(200, 0.14, 0.25, 'triangle'); },
  coup: () => { note(180, 0, 0.12, 'square', 0.08); note(120, 0.05, 0.15, 'square', 0.06); },
  victoire: () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.12, 0.3)),
  achat: () => { note(988, 0, 0.1); note(1319, 0.08, 0.2); },
  clic: () => note(520, 0, 0.06, 'sine', 0.08),
};
