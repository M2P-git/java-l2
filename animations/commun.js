// Briques communes des animations. Une scène est une fonction pure du temps t (en secondes) qui renvoie le
// dessin SVG à cet instant : le lecteur l'appelle à chaque image, en avant comme en arrière.
const W = 960, H = 480;
const C = {
  encre: '#1f2937', doux: '#6b7280', trait: '#cbd5e1', boite: '#f8fafc', fond: '#ffffff',
  bleu: '#1d4ed8', vert: '#15803d', rouge: '#dc2626', orange: '#c2410c', violet: '#7c3aed', cyan: '#0e7490',
  jaune: '#fef3c7', vertClair: '#dcfce7', rougeClair: '#fee2e2', bleuClair: '#dbeafe', violetClair: '#ede9fe',
  pile: '#f1f5f9', tas: '#fffbeb', disque: '#ecfdf5',
};
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const prog = (t, a, b) => clamp((t - a) / (b - a), 0, 1);           // 0 avant a, 1 après b
const ease = p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
const lerp = (a, b, p) => a + (b - a) * p;
const vu = (t, a, d = .4) => prog(t, a, a + d);                        // fondu d'apparition à partir de a
const entre = (t, a, b, d = .3) => Math.min(prog(t, a, a + d), 1 - prog(t, b, b + d));   // visible de a à b
const pos = (a, b, p) => [lerp(a[0], b[0], ease(p)), lerp(a[1], b[1], ease(p))];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const MONO = 'Consolas, "DejaVu Sans Mono", "Courier New", monospace';
const SANS = '"Segoe UI", Arial, "DejaVu Sans", sans-serif';

function R(x, y, w, h, o = {}) {
  if ((o.op ?? 1) <= 0) return '';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 6}" fill="${o.fill ?? 'none'}"`
    + ` stroke="${o.stroke ?? 'none'}" stroke-width="${o.sw ?? 1.5}" opacity="${o.op ?? 1}"`
    + (o.dash ? ` stroke-dasharray="${o.dash}"` : '') + '/>';
}
function T(x, y, s, o = {}) {
  if ((o.op ?? 1) <= 0) return '';
  return `<text style="white-space:pre" x="${x}" y="${y}" font-size="${o.size ?? 14}" fill="${o.fill ?? C.encre}"`
    + ` font-weight="${o.weight ?? 400}" text-anchor="${o.anchor ?? 'start'}" opacity="${o.op ?? 1}"`
    + (o.italic ? ' font-style="italic"' : '')
    + (o.longueur ? ` textLength="${o.longueur}" lengthAdjust="spacing"` : '')
    + ` font-family='${o.mono ? MONO : SANS}'>${esc(s)}</text>`;
}
// Plusieurs lignes de texte (séparées par \n).
function TL(x, y, s, o = {}) {
  return String(s).split('\n').map((l, i) => T(x, y + i * (o.pas ?? (o.size ?? 14) * 1.35), l, o)).join('');
}
function L(x1, y1, x2, y2, o = {}) {
  if ((o.op ?? 1) <= 0) return '';
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.color ?? C.trait}" stroke-width="${o.sw ?? 1.5}"`
    + ` opacity="${o.op ?? 1}"` + (o.dash ? ` stroke-dasharray="${o.dash}"` : '') + '/>';
}
function tete(x, y, a, c, op, k = 10) {
  return `<path d="M${x},${y} L${x - k * Math.cos(a - .42)},${y - k * Math.sin(a - .42)} `
    + `L${x - k * Math.cos(a + .42)},${y - k * Math.sin(a + .42)} Z" fill="${c}" opacity="${op}"/>`;
}
// Flèche qui se dessine de (x1,y1) vers (x2,y2) quand p va de 0 à 1. courbe : creux de la courbe, en pixels.
function F(x1, y1, x2, y2, p = 1, o = {}) {
  if (p <= 0 || (o.op ?? 1) <= 0) return '';
  const c = o.color ?? C.encre, op = o.op ?? 1, k = o.courbe ?? 0;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, d = Math.hypot(x2 - x1, y2 - y1) || 1;
  const cx = mx - (y2 - y1) / d * k, cy = my + (x2 - x1) / d * k;
  const pt = u => [(1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * cx + u * u * x2, (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * cy + u * u * y2];
  const n = 24, pts = [];
  for (let i = 0; i <= n; i++) pts.push(pt(p * i / n));
  const [xe, ye] = pts[n], [xa, ya] = pts[n - 1];
  return `<path d="M${pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' L')}" fill="none" stroke="${c}"`
    + ` stroke-width="${o.sw ?? 2.2}" opacity="${op}"` + (o.dash ? ` stroke-dasharray="${o.dash}"` : '') + '/>'
    + tete(xe, ye, Math.atan2(ye - ya, xe - xa), c, op);
}
function rond(x, y, o = {}) {
  if ((o.op ?? 1) <= 0) return '';
  return `<circle cx="${x}" cy="${y}" r="${o.r ?? 5}" fill="${o.fill ?? C.encre}" opacity="${o.op ?? 1}"/>`;
}
function croix(x, y, o = {}) {
  const k = o.k ?? 11, c = o.color ?? C.rouge, op = o.op ?? 1;
  return L(x - k, y - k, x + k, y + k, { color: c, sw: 4, op }) + L(x - k, y + k, x + k, y - k, { color: c, sw: 4, op });
}
function coche(x, y, o = {}) {
  if ((o.op ?? 1) <= 0) return '';
  const k = o.k ?? 10;
  return `<path d="M${x - k},${y} L${x - k / 3},${y + k * .7} L${x + k},${y - k * .8}" fill="none"`
    + ` stroke="${o.color ?? C.vert}" stroke-width="4" stroke-linecap="round" opacity="${o.op ?? 1}"/>`;
}
function titre(s) { return T(24, 34, s, { size: 21, weight: 700 }); }
// Une étiquette en forme de puce.
function puce(x, y, s, couleur, o = {}) {
  const taille = o.size ?? 13, w = o.w ?? (String(s).length * taille * .6 + 16), h = o.h ?? 24;
  return R(x, y, w, h, { fill: o.fond ?? '#ffffff', stroke: couleur, sw: 1.6, rx: 5, op: o.op })
    + T(x + w / 2, y + h / 2 + taille * .36, s, { size: taille, mono: o.mono ?? true, anchor: 'middle', fill: o.texte ?? C.encre, op: o.op, weight: o.weight });
}
// Une bulle d'explication (plusieurs lignes possibles).
function bulle(x, y, w, s, o = {}) {
  const lignes = String(s).split('\n'), taille = o.size ?? 14, h = o.h ?? (lignes.length * taille * 1.4 + 14);
  return R(x, y, w, h, { fill: o.fond ?? C.jaune, stroke: o.color ?? C.orange, sw: 1.5, rx: 8, op: o.op })
    + TL(x + 10, y + taille + 5, s, { size: taille, fill: o.texte ?? C.encre, op: o.op, mono: o.mono, weight: o.weight });
}
// Un bandeau d'alerte (erreur du compilateur, exception…).
function bandeau(x, y, w, s, o = {}) {
  return R(x, y, w, o.h ?? 30, { fill: o.fond ?? C.rougeClair, stroke: o.color ?? C.rouge, sw: 2, op: o.op })
    + T(x + w / 2, y + (o.h ?? 30) / 2 + 5, s, { size: o.size ?? 14, weight: 700, fill: o.color ?? C.rouge, anchor: 'middle', op: o.op, mono: o.mono });
}
// Un bloc de code. o.surligne : {indice de ligne: couleur de fond}. Les lignes vides comptent.
function codeY(y, i, o = {}) { return y + (o.titre ? 24 : 8) + i * (o.pas ?? 20); }
function code(x, y, lignes, o = {}) {
  const taille = o.size ?? 14, pas = o.pas ?? 20, op = o.op ?? 1;
  if (op <= 0) return '';
  const w = o.w ?? (Math.max(...lignes.map(l => l.length)) * taille * .55 + 24);
  const h = lignes.length * pas + (o.titre ? 30 : 14);
  let s = R(x, y, w, h, { fill: o.fond ?? '#ffffff', stroke: o.stroke ?? '#94a3b8', sw: 1.5, rx: 8, op });
  if (o.titre) s += T(x + 10, y + 17, o.titre, { size: 12, fill: C.doux, weight: 700, op });
  for (const [i, couleur] of Object.entries(o.surligne ?? {})) {
    if (couleur) s += R(x + 4, codeY(y, +i, o) - 1, w - 8, pas, { fill: couleur, rx: 3, op });
  }
  lignes.forEach((l, i) => {
    s += T(x + 12, codeY(y, i, o) + pas * .72, l, { size: taille, mono: true, op: op * (o.opLigne?.[i] ?? 1), fill: o.couleurs?.[i] ?? C.encre });
  });
  return s;
}
// Une zone de la mémoire (pile, tas, disque…).
function zone(x, y, w, h, nom, o = {}) {
  return R(x, y, w, h, { fill: o.fill ?? C.pile, stroke: o.stroke ?? '#94a3b8', sw: 1.2, rx: 10, op: o.op })
    + T(x + w / 2, y + 20, nom, { size: 14, weight: 700, fill: C.doux, anchor: 'middle', op: o.op });
}
// Une variable : son type et son nom au-dessus, sa case. valeur : un texte dans la case (sinon vide).
// Le centre de la case, (x + w/2, y + 16), est le départ d'une flèche de référence.
function variable(x, y, type, nom, o = {}) {
  const w = o.w ?? 70, op = o.op ?? 1;
  if (op <= 0) return '';
  let s = T(x + w / 2, y - 20, type, { size: 11.5, mono: true, fill: C.doux, anchor: 'middle', op })
    + T(x + w / 2, y - 5, nom, { size: 15, mono: true, weight: 700, fill: o.couleur ?? C.bleu, anchor: 'middle', op })
    + R(x, y, w, 32, { fill: '#ffffff', stroke: o.stroke ?? C.encre, sw: o.sw ?? 1.8, rx: 4, op });
  if (o.valeur !== undefined) s += T(x + w / 2, y + 21, o.valeur, { size: o.tailleValeur ?? 14, mono: true, anchor: 'middle', op, fill: o.couleurValeur ?? C.encre, weight: o.grasValeur ? 700 : 400 });
  if (o.pointe) s += rond(x + w / 2, y + 16, { op: op * (o.opPointe ?? 1) });
  return s;
}
// Un objet du tas. rangs : liste de textes « nom = valeur ». Ligne i : centre vertical rangY(y, i).
const rangY = (y, i) => y + 30 + 24 * i + 12;
const hauteurObjet = n => 30 + 24 * n + 8;
function objet(x, y, w, classe, rangs, o = {}) {
  const op = o.op ?? 1;
  if (op <= 0) return '';
  let s = R(x, y, w, hauteurObjet(rangs.length), { fill: o.fill ?? '#ffffff', stroke: o.stroke ?? C.encre, sw: o.sw ?? 2, rx: 8, op });
  s += T(x + w / 2, y + 20, classe, { size: 14, weight: 700, fill: o.couleur ?? C.bleu, anchor: 'middle', op });
  if (o.adresse) s += T(x + w - 6, y - 5, o.adresse, { size: 11.5, mono: true, fill: C.doux, anchor: 'end', op });
  s += L(x + 6, y + 28, x + w - 6, y + 28, { color: C.trait, op });
  rangs.forEach((r, i) => {
    const fond = o.surligne?.[i];
    if (fond) s += R(x + 4, rangY(y, i) - 11, w - 8, 22, { fill: fond, rx: 3, op });
    s += T(x + 10, rangY(y, i) + 5, r, { size: o.size ?? 14, mono: true, op: op * (o.opRang?.[i] ?? 1), fill: o.couleurs?.[i] ?? C.encre });
  });
  return s;
}
// Retour à la ligne automatique d'une légende.
function couper(s, max) {
  const mots = String(s).split(' '), lignes = [''];
  for (const m of mots) {
    const l = lignes[lignes.length - 1];
    if ((l + ' ' + m).trim().length > max) lignes.push(m); else lignes[lignes.length - 1] = (l + ' ' + m).trim();
  }
  return lignes;
}
// La légende du bas : la dernière étape commencée, en fondu.
function legende(t, etapes) {
  let choix = null;
  for (const e of etapes) if (t >= e[0]) choix = e;
  let s = R(0, H - 56, W, 56, { rx: 0, fill: '#f1f5f9' }) + L(0, H - 56, W, H - 56, { color: '#cbd5e1' });
  if (!choix) return s;
  const lignes = couper(choix[1], 112), op = choix[0] === 0 ? 1 : prog(t, choix[0], choix[0] + .4);
  const y0 = lignes.length > 1 ? H - 33 : H - 22;
  lignes.slice(0, 2).forEach((l, i) => { s += T(24, y0 + i * 21, l, { size: 15.5, op }); });
  return s;
}
const SCENES = {};
// Déclare une scène : sa durée, ses étapes [[début, légende], …] et son dessin (sans la légende).
function scene(nom, duree, etapes, dessin) {
  SCENES[nom] = { duree, etapes, draw: t => `<rect width="${W}" height="${H}" fill="#ffffff"/>` + dessin(t) + legende(t, etapes) };
}
