// Animations du notebook 1 : classes et objets.

function cellule(x, y, w, h, s, o = {}) {
  return R(x, y, w, h, { fill: o.fill ?? '#ffffff', stroke: o.stroke ?? '#64748b', sw: o.sw ?? 1.5, rx: 3, op: o.op, dash: o.dash })
    + T(x + w / 2, y + h / 2 + 5, s, { size: o.size ?? 14, mono: true, anchor: 'middle', fill: o.texte ?? C.encre, op: o.op, weight: o.weight });
}

// 1. Le problème à plat ---------------------------------------------------------------------------------
scene('n1_a_plat', 26, [
  [0, 'Trois tableaux : la case i de chacun décrit la même note. Rien d’autre ne relie ces trois cases.'],
  [3, 'Pour relire la note n° 2, on prend la case 2 de chaque tableau : Hamza, maths, 6.'],
  [7, 'La moyenne de Yassine : la boucle garde les cases où eleve[i] vaut "Yassine" et additionne leurs notes.'],
  [12, 'Une majuscule oubliée : "yassine" n’est pas "Yassine". La note 9 est ignorée, et Java ne dit rien.'],
  [16.5, 'Une note de trop : les tableaux n’ont plus la même longueur. eleve[4] n’existe pas : le programme s’arrête.'],
  [21, 'Avec des objets, chaque étudiant range ensemble son nom et ses notes : plus rien ne peut se décaler.'],
], t => {
  let s = titre('Le problème : des données « à plat »');
  const X0 = 190, CW = 104, CH = 34, Y = [86, 136, 186];
  const eleve = ['Yassine', t >= 12 && t < 16.5 ? 'yassine' : 'Yassine', 'Hamza', 'Hamza'];
  const matiere = ['maths', 'chimie', 'maths', 'chimie'], note = [12, 9, 6, 11];
  const noms = ['String[] eleve', 'String[] matiere', 'double[] note'];
  const finObjets = vu(t, 21, .6);
  const opTab = 1 - .65 * finObjets;
  noms.forEach((n, r) => { s += T(24, Y[r] + 22, n, { size: 14, mono: true, weight: 700, op: opTab }); });
  const n = t >= 16.5 && t < 21 ? 5 : 4;
  for (let i = 0; i < n; i++) {
    s += T(X0 + i * CW + CW / 2, Y[0] - 8, String(i), { size: 12, mono: true, fill: C.doux, anchor: 'middle', op: opTab });
    const neuf = i === 4;
    // la boucle de la moyenne colore les cases retenues
    const iBoucle = t >= 7.5 && t < 12 ? Math.floor((t - 7.5) / .9) : (t >= 12.5 && t < 16.5 ? Math.floor((t - 12.5) / .7) : -1);
    const garde = eleve[i] === 'Yassine' && iBoucle >= i && iBoucle >= 0;
    if (!neuf) {
      s += cellule(X0 + i * CW, Y[0], CW, CH, eleve[i], { op: opTab, texte: eleve[i] === 'yassine' ? C.rouge : C.encre, weight: eleve[i] === 'yassine' ? 700 : 400 });
      s += cellule(X0 + i * CW, Y[1], CW, CH, matiere[i], { op: opTab });
    } else {
      s += cellule(X0 + i * CW, Y[0], CW, CH, '?', { op: vu(t, 18), dash: '5 4', stroke: C.rouge, texte: C.rouge });
      s += cellule(X0 + i * CW, Y[1], CW, CH, '?', { op: vu(t, 18), dash: '5 4', stroke: C.rouge, texte: C.rouge });
    }
    s += cellule(X0 + i * CW, Y[2], CW, CH, neuf ? '15' : String(note[i]), { op: neuf ? vu(t, 16.8) : opTab, fill: garde ? C.vertClair : (neuf ? C.rougeClair : '#ffffff') });
  }
  // la colonne 2
  s += R(X0 + 2 * CW - 5, Y[0] - 5, CW + 10, Y[2] + CH - Y[0] + 10, { stroke: C.bleu, sw: 3, rx: 6, op: entre(t, 3.3, 7) });
  s += T(X0 + 2.5 * CW, Y[2] + CH + 22, 'la case 2 de chaque tableau', { size: 13, fill: C.bleu, weight: 700, anchor: 'middle', op: entre(t, 3.3, 7) });
  // l'état de la boucle
  const boite = (lignes, op, couleur = C.encre) => R(24, 262, 620, 110, { fill: C.boite, stroke: '#94a3b8', op })
    + lignes.map((l, k) => T(40, 292 + k * 26, l, { size: 15, mono: true, op, fill: k === lignes.length - 1 ? couleur : C.encre, weight: k === lignes.length - 1 ? 700 : 400 })).join('');
  if (t >= 7.5 && t < 12) {
    const i = clamp(Math.floor((t - 7.5) / .9), 0, 3), som = [12, 21, 21, 21][i], nb = [1, 2, 2, 2][i];
    s += boite([`i = ${i}   eleve[${i}] = "${eleve[i]}"`, `somme = ${som}   nb = ${nb}`, t > 11 ? 'moyenne = 21 / 2 = 10.5' : ''], vu(t, 7.5));
    s += R(X0 + i * CW - 3, Y[0] - 3, CW + 6, Y[2] + CH - Y[0] + 6, { stroke: C.vert, sw: 2.5, rx: 5, op: vu(t, 7.5) });
  }
  if (t >= 12.5 && t < 16.5) {
    s += boite(['eleve[1].equals("Yassine")  →  false', 'somme = 12   nb = 1', t > 14.5 ? 'moyenne = 12 / 1 = 12   (le 9 a disparu)' : ''], vu(t, 12.5), C.rouge);
  }
  if (t >= 18.6 && t < 21) {
    s += R(X0 + 4 * CW - 3, Y[0] - 3, CW + 6, Y[2] + CH - Y[0] + 6, { stroke: C.rouge, sw: 2.5, rx: 5, op: vu(t, 18.6) });
    s += bandeau(24, 280, 620, 'ArrayIndexOutOfBoundsException : Index 4 out of bounds for length 4', { op: vu(t, 19), mono: true, size: 13.5 });
  }
  // la solution : deux objets
  const op = finObjets;
  s += R(X0 - 4, Y[0] - 6, 2 * CW + 8, Y[2] + CH - Y[0] + 12, { stroke: C.bleu, sw: 2.5, rx: 6, op });
  s += R(X0 + 2 * CW - 4, Y[0] - 6, 2 * CW + 8, Y[2] + CH - Y[0] + 12, { stroke: C.violet, sw: 2.5, rx: 6, op });
  s += F(X0 + CW, Y[2] + CH + 8, 230, 262, prog(t, 21.3, 22.3), { color: C.bleu });
  s += F(X0 + 3 * CW, Y[2] + CH + 8, 590, 262, prog(t, 21.3, 22.3), { color: C.violet });
  s += objet(110, 266, 250, 'un objet Etudiant', ['nom = "Yassine"', 'notes = maths 12, chimie 9'], { op: vu(t, 22), stroke: C.bleu });
  s += objet(470, 266, 250, 'un objet Etudiant', ['nom = "Hamza"', 'notes = maths 6, chimie 11'], { op: vu(t, 22.4), stroke: C.violet, couleur: C.violet });
  return s;
});

// 2. Du texte aux concepts ------------------------------------------------------------------------------
const TEXTE_BESOIN = [
  "L'[école|c] [enregistre|v] ses [étudiants|c].",
  "Chaque [étudiant|c] a un [numéro|a], un [nom|a] et des [notes|l].",
  "Une [note|c] porte sur une [matière|c] et [vaut|va] [de 0 à 20|r].",
  "On [ajoute|v] une note à un étudiant et on [calcule|v] sa [moyenne|m].",
];
const COULEUR_CAT = { c: C.bleu, a: C.violet, l: C.cyan, m: C.violet, v: C.vert, va: C.vert, r: C.orange };
// Découpe une ligne balisée en morceaux, chacun avec sa position (en caractères).
function morceaux(ligne) {
  const res = []; let i = 0, col = 0;
  const re = /\[([^|\]]+)\|(\w+)\]/g; let m;
  while ((m = re.exec(ligne)) !== null) {
    if (m.index > i) { const s = ligne.slice(i, m.index); res.push({ s, col }); col += s.length; }
    res.push({ s: m[1], cat: m[2], col }); col += m[1].length; i = re.lastIndex;
  }
  if (i < ligne.length) res.push({ s: ligne.slice(i), col });
  return res;
}
const FICHES = [
  { nom: 'Ecole', x: 24, a: ['liste d’étudiants'], m: ['inscrire(…)'], r: [] },
  { nom: 'Etudiant', x: 258, a: ['numero', 'nom', 'notes : une liste'], m: ['ajouterNote(…)', 'moyenne()'], r: [] },
  { nom: 'Note', x: 492, a: ['matiere', 'valeur'], m: [], r: ['0 ≤ valeur ≤ 20'] },
  { nom: 'Matiere', x: 726, a: ['nom'], m: [], r: [] },
];
const VOLS = [['école', 0, 't'], ['enregistre', 0, 'm', 0], ['étudiants', 0, 'a', 0], ['étudiant', 1, 't'],
  ['numéro', 1, 'a', 0], ['nom', 1, 'a', 1], ['notes', 1, 'a', 2], ['note', 2, 't'], ['matière', 2, 'a', 0],
  ['matière', 3, 't'], ['vaut', 2, 'a', 1], ['de 0 à 20', 2, 'r', 0], ['ajoute', 1, 'm', 0], ['moyenne', 1, 'm', 1]];
function placeFiche(f, genre, k) {
  const y0 = 222, x = f.x + 14;
  if (genre === 't') return [f.x + 105, y0 + 24];
  if (genre === 'a') return [x, y0 + 66 + k * 19];
  const ya = y0 + 66 + f.a.length * 19 + 8;
  if (genre === 'm') return [x, ya + 18 + k * 19];
  return [x, ya + 18 + f.m.length * 19 + (f.m.length ? 8 : 0) + 18 + k * 19];
}
scene('n1_texte_concepts', 29, [
  [0, 'Le besoin arrive en français. Avant d’écrire du code, on cherche ce qu’il faut représenter.'],
  [3, 'On souligne les noms : ce sont des candidats, pour devenir des classes ou des attributs.'],
  [8, 'On souligne les verbes : ce sont des actions. Elles deviendront des méthodes.'],
  [11, '« de 0 à 20 » n’est pas une donnée mais une règle : le code devra la faire respecter.'],
  [14, 'On trie : chaque mot va sur une fiche. Une fiche = une classe : ce qu’elle a (attributs), ce qu’elle fait (méthodes).'],
  [21.5, 'La moyenne se calcule à partir des notes : c’est une méthode, pas un attribut que l’on rangerait.'],
  [25, '« des notes » annonce une liste. Une seule école, mais elle garde la liste des étudiants : c’est une classe quand même.'],
], t => {
  let s = titre('Du texte aux concepts : souligner, puis trier');
  const X = 40, Y = 76, PAS = 28, taille = 17, av = taille * .58;
  const positions = [];
  let rang = { nom: 0, verbe: 0 };
  TEXTE_BESOIN.forEach((ligne, li) => {
    const y = Y + li * PAS;
    for (const m of morceaux(ligne)) {
      const x = X + m.col * av;
      s += T(x, y, m.s, { size: taille, mono: true, op: vu(t, .2 + li * .3), longueur: (m.s.length * av).toFixed(1) });
      if (!m.cat) continue;
      positions.push({ s: m.s, x, y });
      let debut;
      if (m.cat === 'r') debut = 11.3;
      else if (m.cat === 'v' || m.cat === 'va') debut = 8.3 + .45 * rang.verbe++;
      else debut = 3.3 + .4 * rang.nom++;
      const p = prog(t, debut, debut + .4), w = m.s.length * av;
      s += L(x, y + 5, x + w * p, y + 5, { color: COULEUR_CAT[m.cat], sw: 3, op: p > 0 ? 1 : 0 });
    }
  });
  // légende des couleurs
  const leg = [['classe', C.bleu], ['attribut', C.violet], ['liste', C.cyan], ['action', C.vert], ['règle', C.orange]];
  leg.forEach(([n, c], k) => { s += L(780, 64 + k * 22, 806, 64 + k * 22, { color: c, sw: 3, op: vu(t, 3) }) + T(814, 69 + k * 22, n, { size: 13, op: vu(t, 3) }); });
  // les fiches
  const opF = vu(t, 14);
  FICHES.forEach(f => {
    s += R(f.x, 222, 210, 190, { fill: C.boite, stroke: C.bleu, sw: 1.8, rx: 10, op: opF });
    s += T(f.x + 14, 268, 'a :', { size: 12, fill: C.doux, weight: 700, op: opF });
    if (f.m.length) s += T(f.x + 14, placeFiche(f, 'm', 0)[1] - 17, 'fait :', { size: 12, fill: C.doux, weight: 700, op: opF });
    if (f.r.length) s += T(f.x + 14, placeFiche(f, 'r', 0)[1] - 17, 'règle :', { size: 12, fill: C.doux, weight: 700, op: opF });
  });
  // les vols : un mot souligné part vers sa place dans une fiche
  const dejaVus = {};
  VOLS.forEach(([mot, fi, genre, k], i) => {
    const n = dejaVus[mot] = (dejaVus[mot] ?? -1) + 1;
    const occ = positions.filter(p => p.s === mot);
    const src = occ[Math.min(n, occ.length - 1)];
    const f = FICHES[fi], [cx, cy] = placeFiche(f, genre, k ?? 0);
    const d = 14.5 + i * .45, p = prog(t, d, d + .9);
    const texte = genre === 't' ? f.nom : (f[genre][k]);
    if (p > 0 && p < 1) {
      const [x, y] = pos([src.x, src.y - 16], [cx - (genre === 't' ? 40 : 0), cy - 16], p);
      s += puce(x, y, mot, C.orange, { size: 13 });
    }
    const opT = vu(t, d + .9, .3);
    if (genre === 't') s += T(cx, cy, texte, { size: 17, weight: 700, fill: C.bleu, anchor: 'middle', op: opT, mono: true });
    else s += T(cx, cy, texte, { size: 13.5, mono: true, op: opT, fill: genre === 'r' ? C.orange : C.encre });
  });
  s += T(FICHES[3].x + 14, placeFiche(FICHES[3], 'a', 0)[1], 'nom', { size: 13.5, mono: true, op: vu(t, 21) });
  // la moyenne
  const [mx, my] = placeFiche(FICHES[1], 'm', 1);
  s += R(mx - 4, my - 15, 100, 21, { stroke: C.rouge, sw: 2.5, rx: 4, op: entre(t, 21.6, 25) });
  s += bulle(290, 178, 380, 'moyenne se calcule : une méthode, pas un attribut', { op: entre(t, 21.8, 25), size: 13.5 });
  s += bulle(24, 178, 420, 'une seule école, mais elle garde la liste : une classe', { op: vu(t, 25.2), size: 13.5 });
  s += bulle(470, 178, 220, '« des notes » : une liste', { op: vu(t, 25.8), size: 13.5 });
  return s;
});

// 3. Du concept à la classe --------------------------------------------------------------------------------
const CODE_ETUDIANT = ['class Etudiant {', '    int numero;', '    String nom;', '    ArrayList<Note> notes;', '',
  '    void ajouterNote(Note n) { … }', '    double moyenne() { … }', '}'];
scene('n1_concept_classe', 26, [
  [0, 'La fiche Etudiant, trouvée dans le texte. On la traduit en Java, ligne par ligne.'],
  [2.5, 'Le nom de la fiche devient le nom de la classe : un nom commun, au singulier, avec une majuscule.'],
  [6, 'Un attribut devient une ligne « Type nom; ». Java veut connaître le type : int, c’est un nombre entier.'],
  [9.5, 'String : du texte. (double : un nombre à virgule ; boolean : vrai ou faux.)'],
  [12.5, 'Plusieurs notes : une liste, ArrayList<Note>. Le type d’un attribut peut être une autre classe : Note.'],
  [16, 'Une méthode : « TypeRendu verbe(paramètres) { … } ». void : elle ne rend rien ; elle reçoit une Note.'],
  [19.5, 'moyenne() ne reçoit rien et rend un double : le résultat du calcul.'],
  [22.5, 'Une classe est un plan : elle décrit les objets Etudiant, mais n’en crée encore aucun.'],
], t => {
  let s = titre('Du concept à la classe Java');
  // la fiche
  const fx = 40, fy = 90;
  s += R(fx, fy, 250, 250, { fill: C.boite, stroke: C.bleu, sw: 1.8, rx: 10 });
  s += T(fx + 125, fy + 28, 'Etudiant', { size: 18, weight: 700, fill: C.bleu, anchor: 'middle', mono: true });
  s += T(fx + 16, fy + 60, 'a :', { size: 12, fill: C.doux, weight: 700 });
  const fl = [['un numéro', 78], ['un nom', 102], ['des notes', 126], ['ajouter une note', 182], ['calculer sa moyenne', 206]];
  s += T(fx + 16, fy + 160, 'fait :', { size: 12, fill: C.doux, weight: 700 });
  fl.forEach(([l, y]) => { s += T(fx + 16, fy + y, l, { size: 15 }); });
  // le code, ligne par ligne
  const cx = 420, cy = 90, pas = 30;
  const debuts = [2.7, 6.2, 9.7, 12.7, 99, 16.2, 19.7, 2.7];
  const opL = debuts.map(d => vu(t, d, .5));
  const surl = {};
  const actif = [[2.5, 6, [0, 7]], [6, 9.5, [1]], [9.5, 12.5, [2]], [12.5, 16, [3]], [16, 19.5, [5]], [19.5, 22.5, [6]]];
  for (const [a, b, ls] of actif) if (t >= a && t < b) ls.forEach(i => { surl[i] = C.jaune; });
  s += code(cx, cy, CODE_ETUDIANT, { size: 17, pas, opLigne: opL, surligne: surl, w: 440 });
  // flèches de la fiche vers le code
  const liens = [[fy + 28, 0, 2.7], [fy + 78, 1, 6.2], [fy + 102, 2, 9.7], [fy + 126, 3, 12.7], [fy + 182, 5, 16.2], [fy + 206, 6, 19.7]];
  liens.forEach(([y, i, d]) => {
    s += F(fx + 252, y - 5, cx - 4, codeY(cy, i, { pas }) + pas / 2, prog(t, d, d + .6), { color: C.orange, op: d + 3.4 > t ? 1 : .25, sw: 1.8 });
  });
  // les explications de types
  const notes = [[2.9, 6, 'class + le nom de la fiche ; le contenu entre { et }'], [6.6, 9.5, 'int : un nombre entier'], [10, 12.5, 'String : du texte'],
    [13, 16, 'ArrayList<Note> : une liste de Note (une autre classe)'], [16.6, 19.5, 'void : ne rend rien ; (Note n) : ce qu’elle reçoit'],
    [20, 22.5, 'double : elle rend un nombre à virgule ; () : ne reçoit rien']];
  notes.forEach(([a, b, txt]) => { s += bulle(420, 360, 440, txt, { op: entre(t, a, b), size: 14.5 }); });
  s += bulle(420, 360, 440, 'un plan, pas un objet : 0 étudiant créé pour l’instant', { op: vu(t, 22.7), size: 15 });
  return s;
});

// 4. new, temps par temps ---------------------------------------------------------------------------------
const CODE_CONSTRUCTEUR = ['class Etudiant {', '    int numero;', '    String nom;', '', '    Etudiant(int numero, String nom) {',
  '        this.numero = numero;', '        this.nom = nom;', '    }', '}'];
scene('n1_new', 33, [
  [0, 'Etudiant yassine = new Etudiant(12, "Yassine"); se lit de droite à gauche, en quatre temps.'],
  [3, '1. new réserve dans le tas la place d’un objet neuf. Ses attributs ont leur valeur par défaut : 0 et null.'],
  [7.5, '2. new appelle le constructeur. 12 et "Yassine" deviennent ses paramètres ; this contient l’adresse de l’objet neuf.'],
  [12.5, '3. Le constructeur remplit l’objet : this.numero (l’attribut de l’objet) reçoit numero (le paramètre).'],
  [18.5, 'Le constructeur est fini : ses paramètres disparaissent de la pile. L’objet, lui, reste dans le tas.'],
  [21.5, '4. new rend l’adresse de l’objet (@A1), et le = la range dans la variable yassine.'],
  [25.5, 'La variable ne contient pas l’objet : elle contient son adresse, que l’on dessine comme une flèche (une référence).'],
  [29, 'yassine.nom : suivre la flèche, puis lire l’attribut nom de l’objet.'],
], t => {
  let s = titre('Ce que fait new, temps par temps');
  const etapeNum = t < 3 ? '' : t < 7.5 ? '1' : t < 18.5 ? (t < 12.5 ? '2' : '3') : t < 21.5 ? '3' : '4';
  s += code(24, 48, ['Etudiant yassine = new Etudiant(12, "Yassine");'], { size: 15, surligne: { 0: t >= 3 && t < 25.5 ? C.jaune : null }, w: 470 });
  if (etapeNum) s += puce(510, 52, 'temps ' + etapeNum, C.orange, { mono: false, size: 14, fond: C.jaune, weight: 700 });
  // la classe
  const sur = {};
  if (t >= 7.5 && t < 12.5) sur[4] = C.jaune;
  if (t >= 12.5 && t < 15.5) sur[5] = C.jaune;
  if (t >= 15.5 && t < 18.5) sur[6] = C.jaune;
  s += code(24, 100, CODE_CONSTRUCTEUR, { size: 13.5, pas: 22, surligne: sur, titre: 'la classe', w: 310 });
  s += zone(350, 100, 210, 316, 'la pile (variables)');
  s += zone(578, 100, 358, 316, 'le tas (objets)', { fill: C.tas });
  // l'objet
  const ox = 640, oy = 160, ow = 240;
  const num = t >= 14 ? '12' : '0', nom = t >= 17 ? '"Yassine"' : 'null';
  const flash = { 0: entre(t, 14, 18.5) > 0 ? C.vertClair : null, 1: entre(t, 17, 18.5) > 0 ? C.vertClair : null };
  if (t >= 29) flash[1] = C.jaune;
  s += objet(ox, oy, ow, 'un objet Etudiant', ['numero = ' + num, 'nom = ' + nom], { op: vu(t, 3.2), adresse: '@A1', surligne: flash });
  // le cadre du constructeur
  const opC = entre(t, 7.6, 18.6, .4);
  s += R(364, 130, 182, 248, { fill: '#ffffff', stroke: C.violet, sw: 2, rx: 8, op: opC });
  s += T(455, 149, 'Etudiant(…) en cours', { size: 12.5, weight: 700, fill: C.violet, anchor: 'middle', op: opC });
  s += variable(410, 188, 'Etudiant', 'this', { w: 90, pointe: true, op: opC });
  s += variable(410, 252, 'int', 'numero', { w: 90, valeur: '12', op: opC });
  s += variable(410, 316, 'String', 'nom', { w: 90, valeur: '"Yassine"', op: opC });
  s += F(455, 204, ox - 2, oy + 20, prog(t, 8.5, 9.5), { color: C.violet, op: opC, courbe: -20 });
  // les valeurs qui passent du paramètre à l'attribut
  const v1 = prog(t, 13, 14), v2 = prog(t, 16, 17);
  if (v1 > 0 && v1 < 1) { const [x, y] = pos([440, 258], [ox + 100, rangY(oy, 0) - 11], v1); s += puce(x, y, '12', C.vert); }
  if (v2 > 0 && v2 < 1) { const [x, y] = pos([420, 322], [ox + 70, rangY(oy, 1) - 11], v2); s += puce(x, y, '"Yassine"', C.vert); }
  // temps 4 : l'adresse revient et va dans yassine
  const va = prog(t, 22, 23.5);
  if (va > 0 && va < 1) { const [x, y] = pos([ox + 170, oy - 22], [415, 362], va); s += puce(x, y, '@A1', C.orange, { size: 14, weight: 700 }); }
  const opV = vu(t, 21.6);
  s += variable(410, 364, 'Etudiant', 'yassine', { w: 90, op: opV, pointe: t >= 23.5, valeur: t >= 23.5 && t < 25.5 ? '@A1' : undefined, tailleValeur: 12, couleurValeur: C.doux, opPointe: vu(t, 25.5) });
  if (t >= 23.5 && t < 25.5) s += T(455, 377, '', {});
  s += F(455, 380, ox - 2, rangY(oy, 1) + 10, prog(t, 25.6, 26.6), { courbe: 25, color: C.bleu, sw: 2.6 });
  // yassine.nom
  s += bandeau(600, 330, 316, 'yassine.nom  →  "Yassine"', { op: vu(t, 30), fond: C.vertClair, color: C.vert, mono: true });
  s += R(398, 352, 114, 56, { stroke: C.orange, sw: 3, rx: 8, op: entre(t, 29.2, 30.2) });
  return s;
});

// 5. Un objet dans un objet --------------------------------------------------------------------------------
scene('n1_objet_dans_objet', 24, [
  [0, 'Une matière, maths, est créée : un objet Matiere dans le tas, une flèche dans la variable maths.'],
  [3.5, 'new Note(maths, 12) : l’attribut matiere de la note reçoit la flèche de maths. Pas une copie de la matière !'],
  [8, 'Deuxième note : elle aussi désigne LE MÊME objet maths. Il n’existe qu’une fois en mémoire.'],
  [12, 'n1.matiere.nom : deux points, donc deux flèches à suivre…'],
  [16, '…de n1 vers la note, puis de son attribut matiere vers la matière, où on lit nom.'],
  [19.5, 'Si on renomme la matière, les deux notes voient le changement : elles désignent le même objet.'],
], t => {
  let s = titre('Un objet dans un objet');
  const lignes = ['Matiere maths = new Matiere("maths");', 'Note n1 = new Note(maths, 12);', 'Note n2 = new Note(maths, 15);',
    'System.out.println(n1.matiere.nom);', 'maths.nom = "algèbre";'];
  const actif = t < 3.5 ? 0 : t < 8 ? 1 : t < 12 ? 2 : t < 19.5 ? 3 : 4;
  s += code(24, 50, lignes, { size: 14, surligne: { [actif]: C.jaune }, opLigne: lignes.map((_, i) => i <= actif ? 1 : .35) });
  s += zone(24, 180, 180, 236, 'la pile');
  s += zone(220, 180, 716, 236, 'le tas', { fill: C.tas });
  // objets
  const mx = 700, my = 300;
  const nomM = t >= 20 ? '"algèbre"' : '"maths"';
  s += objet(mx, my, 210, 'un objet Matiere', ['nom = ' + nomM], { op: vu(t, .3), adresse: '@M1', surligne: { 0: t >= 16.5 && t < 19.5 ? C.jaune : (t >= 20 ? C.vertClair : null) } });
  s += objet(300, 218, 230, 'un objet Note (n1)', ['matiere = ', 'valeur = 12.0'], { op: vu(t, 3.7) });
  s += objet(300, 320, 230, 'un objet Note (n2)', ['matiere = ', 'valeur = 15.0'], { op: vu(t, 8.2) });
  s += rond(400, rangY(218, 0), { op: vu(t, 4.5) }) + rond(400, rangY(320, 0), { op: vu(t, 9) });
  const fort1 = t >= 16 && t < 19.5 ? C.orange : C.encre;
  s += F(400, rangY(218, 0), mx - 2, my + 18, prog(t, 4.6, 5.6), { courbe: -30, color: fort1, sw: fort1 === C.orange ? 3.2 : 2.2 });
  s += F(400, rangY(320, 0), mx - 2, my + 30, prog(t, 9.1, 10.1), { courbe: 10 });
  // variables
  s += variable(80, 232, 'Matiere', 'maths', { pointe: true, op: vu(t, .3) });
  s += variable(80, 300, 'Note', 'n1', { pointe: true, op: vu(t, 3.7) });
  s += variable(80, 366, 'Note', 'n2', { pointe: true, op: vu(t, 8.2) });
  s += F(115, 248, mx - 2, my + 8, prog(t, .6, 1.6), { courbe: -170, color: '#94a3b8', sw: 1.8 });
  const fort0 = t >= 12.5 && t < 19.5 ? C.orange : C.encre;
  s += F(115, 316, 298, 240, prog(t, 4, 5), { courbe: -10, color: fort0, sw: fort0 === C.orange ? 3.2 : 2.2 });
  s += F(115, 382, 298, 340, prog(t, 8.5, 9.5), { courbe: -10 });
  s += puce(258, 280, '1re flèche', C.orange, { mono: false, op: entre(t, 12.5, 19.5), fond: C.jaune });
  s += puce(560, 214, '2e flèche', C.orange, { mono: false, op: entre(t, 16, 19.5), fond: C.jaune });
  s += bandeau(560, 132, 376, 'n1.matiere.nom  →  "maths"', { op: entre(t, 17, 19.5), fond: C.vertClair, color: C.vert, mono: true });
  s += bandeau(560, 132, 376, 'n1 et n2 voient "algèbre"', { op: vu(t, 20.5), fond: C.vertClair, color: C.vert });
  return s;
});

// 6. ArrayList ----------------------------------------------------------------------------------------------
scene('n1_arraylist', 27, [
  [0, 'new ArrayList<>() fabrique une liste vide. La variable notes contient une flèche vers elle.'],
  [3, 'add ajoute à la fin : la note est créée par new, puis la liste range une flèche vers elle dans la case 0.'],
  [7.5, 'Chaque add ajoute une case : la liste grandit (un tableau, lui, a une taille fixe).'],
  [11.5, 'size() : le nombre d’éléments, ici 3. get(0) : l’élément de la case 0 (les cases commencent à 0).'],
  [16, 'for (Note n : notes) : à chaque tour, la variable n désigne l’élément suivant de la liste.'],
  [23.5, 'La liste ne contient pas les notes elles-mêmes : elle contient des flèches vers elles.'],
], t => {
  let s = titre('Une liste qui grandit : ArrayList');
  const lignes = ['ArrayList<Note> notes = new ArrayList<>();', 'notes.add(new Note(maths, 12));', 'notes.add(new Note(maths, 15));',
    'notes.add(new Note(chimie, 9));', 'notes.size()   // 3', 'notes.get(0)   // la note 12', 'for (Note n : notes) { … }'];
  const actif = t < 3 ? 0 : t < 7.5 ? 1 : t < 9.5 ? 2 : t < 11.5 ? 3 : t < 14 ? 4 : t < 16 ? 5 : 6;
  s += code(24, 50, lignes, { size: 13.5, pas: 21, surligne: { [actif]: C.jaune }, opLigne: lignes.map((_, i) => i <= actif ? 1 : .35), w: 360 });
  s += zone(24, 222, 150, 194, 'la pile');
  s += zone(400, 50, 536, 366, 'le tas', { fill: C.tas });
  // la liste
  const lx = 430, ly = 100;
  const nb = (t >= 3.6 ? 1 : 0) + (t >= 8 ? 1 : 0) + (t >= 10 ? 1 : 0);
  s += R(lx, ly, 150, 50 + 40 * 3, { fill: '#ffffff', stroke: C.encre, sw: 2, rx: 8 });
  s += T(lx + 75, ly + 20, 'un ArrayList', { size: 14, weight: 700, fill: C.bleu, anchor: 'middle' });
  s += T(lx + 75, ly + 38, 'size = ' + nb, { size: 13, mono: true, anchor: 'middle', fill: actif === 4 ? C.orange : C.doux, weight: actif === 4 ? 700 : 400 });
  const notes = [['maths', '12.0', 3.6], ['maths', '15.0', 8], ['chimie', '9.0', 10]];
  // la boucle : quel élément n désigne
  const tour = t >= 16.5 && t < 23.5 ? clamp(Math.floor((t - 16.5) / 2.2), 0, 2) : -1;
  notes.forEach(([m, v, d], i) => {
    const cy = ly + 48 + 40 * i, nx = 680, ny = 86 + i * 108;
    const fond = (actif === 5 && i === 0) || tour === i ? C.jaune : '#ffffff';
    s += R(lx + 14, cy, 122, 32, { fill: fond, stroke: '#64748b', rx: 4, op: vu(t, d + .4) });
    s += T(lx + 26, cy + 21, '[' + i + ']', { size: 13, mono: true, fill: C.doux, op: vu(t, d + .4) });
    s += rond(lx + 100, cy + 16, { op: vu(t, d + .4) });
    s += objet(nx, ny, 220, 'un objet Note', ['matiere = ' + m, 'valeur = ' + v], { op: vu(t, d - .4), surligne: { 1: tour === i ? C.jaune : null } });
    s += F(lx + 100, cy + 16, nx - 2, ny + 30, prog(t, d + .5, d + 1.3), { courbe: i === 1 ? 0 : (i === 0 ? -15 : 15) });
  });
  // variables
  s += variable(64, 290, 'ArrayList<Note>', 'notes', { pointe: true });
  s += F(99, 306, lx - 2, ly + 20, prog(t, .4, 1.2), { courbe: -30 });
  const opN = entre(t, 16.2, 23.5);
  s += variable(64, 364, 'Note', 'n', { pointe: true, op: opN });
  if (tour >= 0) {
    const ny = 86 + tour * 108;
    s += F(99, 380, 678, ny + 50, 1, { courbe: 40, color: C.orange, op: opN, sw: 2.6 });
    s += puce(200, 236, 'tour ' + (tour + 1) + ' : n.valeur = ' + notes[tour][1], C.orange, { op: opN, fond: C.jaune });
  }
  s += bandeau(430, 330, 240, 'notes.get(0)  →  la note 12', { op: entre(t, 14, 16), fond: C.vertClair, color: C.vert, mono: true, size: 13 });
  s += bandeau(430, 330, 240, 'notes.size()  →  3', { op: entre(t, 11.7, 14), fond: C.vertClair, color: C.vert, mono: true, size: 13 });
  s += bulle(420, 340, 240, 'des flèches,\npas des copies', { op: vu(t, 23.7) });
  return s;
});

// 7. Appeler une méthode : yassine.moyenne() ----------------------------------------------------------------
scene('n1_moyenne', 26, [
  [0, 'yassine.moyenne() : Java suit la flèche de yassine, et exécute la méthode moyenne POUR CET OBJET.'],
  [4, 'Un cadre s’ouvre dans la pile pour la méthode : this désigne l’objet de Yassine, somme vaut 0.'],
  [8, 'La boucle parcourt this.notes : n désigne la première note, somme devient 12…'],
  [12, '…puis la deuxième : somme devient 21. La liste est finie, la boucle s’arrête.'],
  [16, 'return somme / notes.size() : la méthode rend 21 / 2 = 10.5, et son cadre disparaît.'],
  [20.5, 'La valeur rendue remplace l’appel : println affiche 10.5. Le calcul a été fait par l’objet, pas par main.'],
], t => {
  let s = titre('Appeler une méthode : yassine.moyenne()');
  const meth = ['double moyenne() {', '    double somme = 0;', '    for (Note n : notes) {', '        somme += n.valeur;', '    }',
    '    return somme / notes.size();', '}'];
  const sur = {};
  if (t >= 4 && t < 8) sur[1] = C.jaune;
  if (t >= 8 && t < 16) sur[t % 4 < 2 ? 2 : 3] = C.jaune;
  if (t >= 16 && t < 20.5) sur[5] = C.jaune;
  s += code(24, 50, ['System.out.println(yassine.moyenne());'], { size: 14.5, surligne: { 0: C.jaune }, w: 380 });
  s += code(24, 108, meth, { size: 13.5, pas: 21, surligne: sur, titre: 'dans la classe Etudiant', w: 330 });
  s += zone(370, 50, 200, 366, 'la pile');
  s += zone(588, 50, 348, 366, 'le tas', { fill: C.tas });
  // l'objet et ses notes
  s += objet(640, 80, 250, 'un objet Etudiant', ['nom = "Yassine"', 'notes = '], {});
  s += rond(740, rangY(80, 1));
  const n1y = 210, n2y = 310;
  s += objet(620, n1y, 140, 'Note', ['valeur = 12'], { size: 13.5, surligne: { 0: t >= 8.5 && t < 12 ? C.jaune : null } });
  s += objet(780, n2y, 140, 'Note', ['valeur = 9'], { size: 13.5, surligne: { 0: t >= 12.5 && t < 16 ? C.jaune : null } });
  s += F(740, rangY(80, 1), 690, n1y - 2, 1, { courbe: 10 });
  s += F(740, rangY(80, 1), 850, n2y - 2, 1, { courbe: -20 });
  // main
  s += variable(400, 110, 'Etudiant', 'yassine', { w: 90, pointe: true });
  s += F(445, 126, 638, 110, 1, { courbe: -10 });
  // le cadre de la méthode
  const opC = entre(t, 4, 20.5, .4);
  s += R(384, 162, 172, 248, { fill: '#ffffff', stroke: C.violet, sw: 2, rx: 8, op: opC });
  s += T(470, 181, 'moyenne() en cours', { size: 12.5, weight: 700, fill: C.violet, anchor: 'middle', op: opC });
  s += variable(425, 218, 'Etudiant', 'this', { w: 90, pointe: true, op: opC });
  s += F(470, 234, 638, 96, prog(t, 4.5, 5.5), { color: C.violet, op: opC, courbe: 20 });
  const somme = t < 9 ? '0' : t < 13 ? '12' : '21';
  s += variable(425, 282, 'double', 'somme', { w: 90, valeur: somme, op: opC, grasValeur: true, couleurValeur: (t >= 9 && t < 10) || (t >= 13 && t < 14) ? C.vert : C.encre });
  const opN = entre(t, 8.2, 16);
  s += variable(425, 346, 'Note', 'n', { w: 90, pointe: true, op: opN });
  if (t >= 8.2 && t < 16) s += F(470, 362, t < 12 ? 618 : 778, t < 12 ? n1y + 30 : n2y + 30, prog(t, t < 12 ? 8.4 : 12.2, t < 12 ? 9 : 12.8), { color: C.orange, op: opN, courbe: t < 12 ? 10 : 30 });
  // le retour
  const pr = prog(t, 18, 19.5);
  if (pr > 0 && pr < 1) { const [x, y] = pos([440, 300], [190, 58], pr); s += puce(x, y, '10.5', C.vert, { size: 15, weight: 700 }); }
  s += bandeau(40, 420 - 30, 300, 'affiché : 10.5', { op: vu(t, 20.6), fond: C.vertClair, color: C.vert, mono: true });
  s += bulle(140, 340, 220, '21 / 2 = 10.5', { op: entre(t, 16.4, 20.5), mono: true });
  return s;
});

// 8. this ---------------------------------------------------------------------------------------------------
scene('n1_this', 32, [
  [0, 'La méthode ajouterNote est écrite une seule fois, dans la classe. Deux objets Etudiant existent.'],
  [3.5, 'yassine.ajouterNote(15) : pendant l’appel, this contient l’adresse de l’objet de Yassine.'],
  [7.5, 'this.notes.add(v) : la note va dans la liste de CET objet, celui de Yassine.'],
  [11, 'hamza.ajouterNote(12) : la même méthode s’exécute, mais this désigne maintenant l’objet de Hamza.'],
  [15, 'La note va chez Hamza. Les notes de Yassine n’ont pas bougé : this change à chaque appel.'],
  [19, 'Le piège : dans le constructeur de Livre, « titre = titre; ». Les deux titre désignent le PARAMÈTRE, le plus proche.'],
  [24, 'Le paramètre est recopié sur lui-même ; l’attribut de l’objet reste null. Aucune erreur, aucun avertissement.'],
  [28, 'La réparation : this.titre = titre; à gauche l’attribut de l’objet, à droite le paramètre.'],
], t => {
  let s = titre('this : l’objet sur lequel la méthode travaille');
  const partie2 = t >= 19;
  if (!partie2) {
    const sur = {};
    if (t >= 7.5 && t < 11 || t >= 15 && t < 19) sur[1] = C.jaune;
    s += code(24, 50, ['void ajouterNote(double v) {', '    this.notes.add(v);', '}'], { size: 14, surligne: sur, titre: 'dans la classe Etudiant (simplifiée)' });
    const appel = t < 3.5 ? '' : t < 11 ? 'yassine.ajouterNote(15);' : 'hamza.ajouterNote(12);';
    s += code(24, 160, [appel || ' '], { size: 14.5, surligne: { 0: appel ? C.jaune : null }, w: 300, op: vu(t, 3.5) });
    s += zone(340, 50, 220, 366, 'la pile');
    s += zone(578, 50, 358, 366, 'le tas', { fill: C.tas });
    const ny1 = t >= 8 ? '[15]' : '[ ]', ny2 = t >= 15.5 ? '[12]' : '[ ]';
    s += objet(640, 92, 250, 'objet de Yassine', ['nom = "Yassine"', 'notes = ' + ny1], { surligne: { 1: t >= 8 && t < 11 ? C.vertClair : (t >= 16 && t < 19 ? C.bleuClair : null) } });
    s += objet(640, 262, 250, 'objet de Hamza', ['nom = "Hamza"', 'notes = ' + ny2], { surligne: { 1: t >= 15.5 && t < 19 ? C.vertClair : null } });
    s += variable(370, 108, 'Etudiant', 'yassine', { w: 90, pointe: true });
    s += variable(370, 176, 'Etudiant', 'hamza', { w: 90, pointe: true });
    s += F(415, 124, 638, 110, 1, { courbe: -12 });
    s += F(415, 192, 638, 290, 1, { courbe: 18 });
    // le cadre de l'appel
    const op1 = entre(t, 3.6, 10.8), op2 = entre(t, 11.2, 18.8);
    for (const [op, cible, val] of [[op1, 120, '15'], [op2, 290, '12']]) {
      s += R(356, 230, 188, 166, { fill: '#ffffff', stroke: C.violet, sw: 2, rx: 8, op });
      s += T(450, 250, 'ajouterNote en cours', { size: 12.5, weight: 700, fill: C.violet, anchor: 'middle', op });
      s += variable(400, 290, 'Etudiant', 'this', { w: 100, pointe: true, op });
      s += variable(400, 352, 'double', 'v', { w: 100, valeur: val, op });
      s += F(450, 306, 638, cible + 10, 1, { color: C.violet, sw: 3, op, courbe: cible > 200 ? 20 : -40 });
    }
    s += bulle(64, 236, 250, 'this = celui qui est\ndevant le point', { op: entre(t, 4.5, 19) });
  } else {
    const fixe = t >= 28;
    const sur = { 3: fixe ? C.vertClair : C.rougeClair };
    s += code(24, 50, ['class Livre {', '    String titre;', '    Livre(String titre) {', fixe ? '        this.titre = titre;' : '        titre = titre;', '    }', '}'], { size: 14.5, surligne: sur, w: 330 });
    s += code(24, 210, ['Livre livre = new Livre("Le Petit Prince");'], { size: 14, w: 390 });
    s += zone(430, 50, 200, 366, 'la pile');
    s += zone(648, 50, 288, 366, 'le tas', { fill: C.tas });
    const val = fixe && t >= 29.5 ? '"Le Petit Prince"' : 'null';
    s += objet(668, 130, 250, 'un objet Livre', ['titre = ' + val], { surligne: { 0: fixe && t >= 29.5 ? C.vertClair : (t >= 24 ? C.rougeClair : null) }, size: 13 });
    s += R(444, 110, 172, 170, { fill: '#ffffff', stroke: C.violet, sw: 2, rx: 8 });
    s += T(530, 130, 'Livre(…) en cours', { size: 12.5, weight: 700, fill: C.violet, anchor: 'middle' });
    s += variable(470, 176, 'Livre', 'this', { w: 120, pointe: true });
    s += variable(470, 232, 'String', 'titre', { w: 120, valeur: '"Le Petit…"', tailleValeur: 12.5 });
    s += F(530, 192, 666, 150, 1, { color: C.violet, courbe: -20 });
    // titre = titre : le paramètre retombe sur lui-même
    if (!fixe) {
      const p = prog(t, 21, 23);
      s += `<path d="M590,240 C 640,200 640,290 592,258" fill="none" stroke="${C.rouge}" stroke-width="3" opacity="${p}"/>`;
      s += tete(592, 258, Math.PI * 1.1, C.rouge, p);
      s += bulle(444, 300, 470, 'titre = titre : de titre (le paramètre)\nvers titre (le paramètre) ! L’objet n’est pas touché.', { op: vu(t, 21.5), fond: C.rougeClair, color: C.rouge });
    } else {
      const p = prog(t, 28.4, 29.5);
      if (p > 0 && p < 1) { const [x, y] = pos([500, 240], [760, 148], p); s += puce(x, y, '"Le Petit Prince"', C.vert); }
      s += bulle(444, 300, 470, 'this.titre (l’attribut de l’objet)\nreçoit titre (le paramètre)', { op: vu(t, 28.5), fond: C.vertClair, color: C.vert });
    }
  }
  return s;
});

// 9. Les références -----------------------------------------------------------------------------------------
scene('n1_references', 30, [
  [0, 'a = new Etudiant(20, "Salma") : un objet dans le tas, son adresse (@A1) dans la variable a.'],
  [3.5, 'Etudiant b = a; ne copie pas l’objet : b reçoit la même adresse. Un seul objet, deux chemins pour y aller.'],
  [7.5, 'b.nom = "Salma B." change l’objet… que a désigne aussi : a.nom donne maintenant "Salma B.".'],
  [11.5, 'c = new Etudiant(20, "Salma B.") : un deuxième objet, avec les mêmes valeurs, à une autre adresse (@A2).'],
  [15, 'a == b compare les adresses (les flèches) : @A1 et @A1, c’est vrai.'],
  [18.5, 'a == c : @A1 et @A2, c’est faux, même si les deux objets contiennent les mêmes valeurs.'],
  [22, 'Etudiant d = null; : une variable sans flèche. Elle ne désigne aucun objet.'],
  [25.5, 'd.nom : il n’y a pas de flèche à suivre. Le programme s’arrête : NullPointerException.'],
], t => {
  let s = titre('Les références : copier une flèche, pas un objet');
  const lignes = ['Etudiant a = new Etudiant(20, "Salma");', 'Etudiant b = a;', 'b.nom = "Salma B.";', 'Etudiant c = new Etudiant(20, "Salma B.");',
    'a == b      // ?', 'a == c      // ?', 'Etudiant d = null;', 'd.nom'];
  const bornes = [0, 3.5, 7.5, 11.5, 15, 18.5, 22, 25.5, 99];
  let actif = 0; bornes.forEach((b, i) => { if (t >= b) actif = i; });
  const textes = lignes.slice();
  if (t >= 16) textes[4] = 'a == b      // true';
  if (t >= 19.5) textes[5] = 'a == c      // false';
  s += code(24, 50, textes, { size: 13.5, pas: 21, surligne: { [actif]: C.jaune }, opLigne: textes.map((_, i) => i <= actif ? 1 : .3), w: 380 });
  s += zone(420, 50, 170, 366, 'la pile');
  s += zone(608, 50, 328, 366, 'le tas', { fill: C.tas });
  const nomA = t >= 8.5 ? '"Salma B."' : '"Salma"';
  s += objet(660, 92, 240, 'un objet Etudiant', ['numero = 20', 'nom = ' + nomA], { adresse: '@A1', surligne: { 1: t >= 8.5 && t < 11.5 ? C.vertClair : null }, stroke: (t >= 15 && t < 18.5) ? C.vert : C.encre, sw: (t >= 15 && t < 18.5) ? 3 : 2 });
  s += objet(660, 252, 240, 'un objet Etudiant', ['numero = 20', 'nom = "Salma B."'], { adresse: '@A2', op: vu(t, 11.7) });
  const adr = (x, y, txt, op, c = C.doux) => T(x, y, txt, { size: 11, mono: true, fill: c, op, anchor: 'middle' });
  const compare = t >= 15 && t < 22;
  s += variable(470, 92, 'Etudiant', 'a', { pointe: true, stroke: compare ? C.orange : C.encre, sw: compare ? 3 : 1.8 });
  s += variable(470, 162, 'Etudiant', 'b', { pointe: t >= 4.5, op: vu(t, 3.6), stroke: t >= 15 && t < 18.5 ? C.orange : C.encre, sw: t >= 15 && t < 18.5 ? 3 : 1.8 });
  s += variable(470, 232, 'Etudiant', 'c', { pointe: true, op: vu(t, 11.7), stroke: t >= 18.5 && t < 22 ? C.orange : C.encre, sw: t >= 18.5 && t < 22 ? 3 : 1.8 });
  s += variable(470, 330, 'Etudiant', 'd', { valeur: 'null', op: vu(t, 22.2), couleurValeur: C.doux, stroke: t >= 25.5 ? C.rouge : C.encre });
  s += adr(505, 140, '@A1', compare ? 1 : 0, C.orange) + adr(505, 210, '@A1', t >= 15 && t < 18.5 ? 1 : 0, C.orange) + adr(505, 280, '@A2', t >= 18.5 && t < 22 ? 1 : 0, C.orange);
  s += F(505, 108, 658, 110, prog(t, .4, 1.2), { courbe: -10 });
  const pb = prog(t, 4, 5);
  if (pb > 0 && pb < 1) { const [x, y] = pos([505, 120], [490, 170], pb); s += puce(x, y, '@A1', C.orange); }
  s += F(505, 178, 658, 128, prog(t, 4.8, 5.6), { courbe: 15 });
  s += F(505, 248, 658, 270, prog(t, 12, 12.8), { courbe: -10 });
  s += bandeau(620, 410 - 50, 300, 'a == b  →  true', { op: entre(t, 15.6, 18.5), fond: C.vertClair, color: C.vert, mono: true });
  s += bandeau(620, 410 - 50, 300, 'a == c  →  false', { op: entre(t, 19, 22), mono: true });
  s += bandeau(608, 360, 328, 'NullPointerException', { op: vu(t, 26.3), mono: true });
  s += croix(560, 346, { op: vu(t, 26) });
  s += bulle(608, 200, 328, 'deux chemins vers le même objet', { op: entre(t, 5.5, 11.5) });
  return s;
});

// 10. private et public ------------------------------------------------------------------------------------
scene('n1_private', 28, [
  [0, 'private met un mur autour de l’attribut valeur : seul le code écrit DANS la classe peut le lire ou le changer.'],
  [3.5, 'public ouvre des portes : des méthodes que tout le monde peut appeler, mais dont la classe décide ce qu’elles font.'],
  [7, 'note.valeur = 25; se heurte au mur. C’est le compilateur (javac) qui refuse : le programme ne démarre même pas.'],
  [12, 'note.setValeur(25) passe par la porte. Le setter vérifie la règle (de 0 à 20) et refuse.'],
  [17, 'note.setValeur(18) : la règle est respectée, le setter range 18 dans l’attribut.'],
  [21.5, 'note.getValeur() : une porte de lecture. On obtient la valeur sans pouvoir la changer.'],
  [25, 'Une porte n’est ouverte que si le besoin le demande : pas de setter pour un numéro d’étudiant, qui ne change jamais.'],
], t => {
  let s = titre('private et public : le mur et les portes');
  // l'objet et son mur
  const bx = 470, by = 70, bw = 440, bh = 330;
  s += R(bx, by, bw, bh, { fill: C.tas, stroke: '#94a3b8', rx: 14 });
  s += T(bx + bw / 2, by + 24, 'un objet NoteSur20', { size: 15, weight: 700, fill: C.bleu, anchor: 'middle' });
  const mx = bx + 150, my = by + 130, mw = 220, mh = 80;
  s += R(mx, my, mw, mh, { fill: '#ffffff', stroke: C.rouge, sw: 6, rx: 6, dash: '14 6' });
  s += T(mx + mw / 2, my - 10, 'private', { size: 14, mono: true, weight: 700, fill: C.rouge, anchor: 'middle' });
  const val = t >= 18.5 ? '18.0' : '15.0';
  s += T(mx + mw / 2, my + 48, 'valeur = ' + val, { size: 18, mono: true, anchor: 'middle', weight: 700, fill: t >= 18.5 && t < 21.5 ? C.vert : C.encre });
  // les portes
  const portes = [['setValeur(v)', by + 270], ['getValeur()', by + 60]];
  portes.forEach(([n, y]) => {
    s += R(bx - 8, y, 16, 46, { fill: C.vert, rx: 3, op: vu(t, 3.6) });
    s += T(bx + 16, y + 28, 'public ' + n, { size: 13.5, mono: true, fill: C.vert, weight: 700, op: vu(t, 3.6) });
  });
  s += code(bx + 20, by + 220, ['if (v < 0 || v > 20) refuser;', 'this.valeur = v;'], { size: 12.5, pas: 18, op: vu(t, 3.6), surligne: { 0: t >= 13 && t < 17 ? C.rougeClair : (t >= 17.5 && t < 21 ? C.vertClair : null), 1: t >= 18 && t < 21 ? C.vertClair : null }, w: 270, fond: '#ffffff' });
  // le code extérieur
  const appels = [[7, 'note.valeur = 25;'], [12, 'note.setValeur(25);'], [17, 'note.setValeur(18);'], [21.5, 'note.getValeur()']];
  let actif = -1; appels.forEach(([d], i) => { if (t >= d) actif = i; });
  s += code(24, 70, appels.map(a => a[1]), { size: 15, pas: 26, surligne: actif >= 0 ? { [actif]: C.jaune } : {}, opLigne: appels.map((a, i) => t >= a[0] ? 1 : .3), titre: 'ailleurs dans le programme', w: 250 });
  // 1 : contre le mur
  const p1 = prog(t, 7.4, 8.6);
  s += F(270, 108, lerp(270, mx - 6, p1), lerp(108, my + 40, p1), p1 > 0 ? 1 : 0, { color: C.rouge, op: entre(t, 7.4, 12) });
  s += croix(mx - 18, my + 40, { op: entre(t, 8.6, 12) });
  s += bulle(24, 250, 420, 'javac : valeur has private access in NoteSur20\n→ erreur de compilation, rien ne s’exécute', { op: entre(t, 9, 12), fond: C.rougeClair, color: C.rouge, size: 13.5 });
  // 2 et 3 : par la porte
  const porte = by + 293;
  s += F(270, 134, bx - 10, porte, prog(t, 12.3, 13.2), { op: entre(t, 12.3, 17), color: C.orange, courbe: 30 });
  s += bulle(24, 250, 420, 'Note refusée : 25.0\n(la règle est vérifiée par la porte)', { op: entre(t, 14, 17), fond: C.rougeClair, color: C.rouge });
  s += F(270, 160, bx - 10, porte, prog(t, 17.3, 18.2), { op: entre(t, 17.3, 21.5), color: C.vert, courbe: 20 });
  s += F(bx + 140, by + 250, mx + 40, my + mh + 2, prog(t, 18, 18.6), { op: entre(t, 18, 21.5), color: C.vert });
  // 4 : lecture
  s += F(mx + 20, my, bx + 8, by + 90, prog(t, 22, 22.8), { op: entre(t, 22, 25), color: C.bleu, courbe: 20 });
  s += F(bx - 10, by + 80, 274, 186, prog(t, 22.8, 23.6), { op: entre(t, 22.8, 25), color: C.bleu, courbe: -20 });
  s += puce(300, 200, '18.0', C.bleu, { op: entre(t, 23.4, 25), size: 15, weight: 700 });
  s += bulle(24, 250, 420, 'mur (private) : les données\nportes (public) : ce qu’on choisit d’offrir', { op: vu(t, 25.2) });
  return s;
});

// 11. La promotion : une table en mémoire ------------------------------------------------------------------
scene('n1_promotion', 30, [
  [0, 'La promotion garde la liste des étudiants : comme une table, une ligne par étudiant. Le numéro est la clé.'],
  [3.5, 'chercher(15) parcourt la liste : 12 ? non. 15 ? oui : la méthode rend cet étudiant.'],
  [8.5, 'chercher(99) parcourt toute la liste sans trouver : la méthode rend null.'],
  [13.5, 'inscrire un autre étudiant n° 12 : chercher(12) le trouve déjà. Une clé est unique : l’inscription est refusée.'],
  [19, 'meilleur() parcourt la liste en gardant le meilleur vu jusqu’ici : 10.5, puis 8.5 (moins bien), puis 17.'],
  [25, 'Une table et ses requêtes, mais en mémoire. Au notebook 3, la même chose ira sur le disque : fichiers, puis SQLite.'],
], t => {
  let s = titre('La promotion : une table d’étudiants, en mémoire');
  const lignes = [['12', 'Yassine', '10.5'], ['15', 'Hamza', '8.5'], ['20', 'Salma', '17.0']];
  const tx = 300, ty = 100, cw = [130, 150, 110], rh = 40;
  s += T(tx, ty - 14, 'promotion (la liste etudiants)', { size: 14, weight: 700, fill: C.bleu });
  const ent = ['numero (clé)', 'nom', 'moyenne()'];
  let x = tx;
  ent.forEach((e, j) => { s += cellule(x, ty, cw[j], 32, e, { fill: C.bleuClair, size: 13, weight: 700 }); x += cw[j]; });
  // curseur de parcours
  let cur = -1, trouve = -1, couleurCur = C.orange;
  if (t >= 4 && t < 8.5) { cur = clamp(Math.floor((t - 4) / 1.2), 0, 1); if (t >= 5.5) trouve = 1; }
  if (t >= 9 && t < 13.5) cur = clamp(Math.floor((t - 9) / 1), 0, 2);
  if (t >= 14.5 && t < 19) { cur = 0; if (t >= 15.3) { trouve = 0; couleurCur = C.rouge; } }
  if (t >= 19.5 && t < 25) cur = clamp(Math.floor((t - 19.5) / 1.5), 0, 2);
  lignes.forEach((l, i) => {
    let xx = tx;
    const fond = trouve === i ? (couleurCur === C.rouge ? C.rougeClair : C.vertClair) : (cur === i ? C.jaune : '#ffffff');
    l.forEach((v, j) => { s += cellule(xx, ty + 32 + i * rh, cw[j], rh, v, { fill: fond }); xx += cw[j]; });
  });
  if (cur >= 0) s += F(tx - 70, ty + 52 + cur * rh, tx - 6, ty + 52 + cur * rh, 1, { color: couleurCur });
  // les appels
  const appels = [[3.5, 'chercher(15)', 'rend l’étudiant Hamza', C.vert], [8.5, 'chercher(99)', 'rend null', C.doux],
    [13.5, 'inscrire(new Etudiant(12, "Yasmine"))', 'refusé : le numéro 12 est déjà pris', C.rouge], [19, 'meilleur()', 'rend Salma (17.0)', C.vert]];
  appels.forEach(([d, a, r, c], k) => {
    const fin = k < 3 ? appels[k + 1][0] : 25;
    s += code(24, 290, [a], { size: 15, op: entre(t, d, fin), w: 420, surligne: { 0: C.jaune } });
    s += bandeau(470, 290, 440, r, { op: entre(t, d + 2.2, fin), fond: c === C.rouge ? C.rougeClair : (c === C.doux ? '#f1f5f9' : C.vertClair), color: c });
  });
  if (t >= 19.5 && t < 25) {
    const best = t < 21 ? 'Yassine 10.5' : t < 22.5 ? 'Yassine 10.5 (8.5 < 10.5)' : 'Salma 17.0';
    s += puce(24, 340, 'meilleur jusqu’ici : ' + best, C.orange, { fond: C.jaune, size: 14 });
  }
  const corr = [['une table', 'la liste de la promotion'], ['une ligne', 'un objet Etudiant'], ['la clé', 'numero, unique'], ['une requête', 'une méthode : chercher(15)']];
  corr.forEach(([a, b], k) => {
    s += T(30 + (k % 2) * 460, 300 + Math.floor(k / 2) * 30, a + '  ↔  ' + b, { size: 15, op: vu(t, 25.3 + k * .3) });
  });
  return s;
});
