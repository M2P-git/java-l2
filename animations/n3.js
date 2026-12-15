// Animations du notebook 3 : le terminal, les fichiers, la base de données.

// Un ruban de caractères (le texte tapé au clavier). ⏎ est l'appui sur Entrée.
function ruban(x, y, texte, o = {}) {
  const cw = o.cw ?? 30, ch = 38;
  let s = '';
  [...texte].forEach((c, i) => {
    const lu = o.lus !== undefined && i < o.lus;
    const surl = o.surligne && i >= o.surligne[0] && i < o.surligne[1];
    s += R(x + i * cw, y, cw - 2, ch, { fill: surl ? (o.couleur ?? C.jaune) : (lu ? '#e2e8f0' : '#ffffff'), stroke: c === '⏎' ? C.orange : '#94a3b8', rx: 3, op: o.op });
    s += T(x + i * cw + cw / 2 - 1, y + 25, c, { size: 16, mono: true, anchor: 'middle', fill: c === '⏎' ? C.orange : (lu ? C.doux : C.encre), op: o.op, weight: c === '⏎' ? 700 : 400 });
  });
  if (o.curseur !== undefined) {
    const cx = x + o.curseur * cw - 2;
    s += L(cx, y - 10, cx, y + ch + 10, { color: C.rouge, sw: 3, op: o.op });
    s += `<path d="M${cx - 7},${y - 16} L${cx + 7},${y - 16} L${cx},${y - 7} Z" fill="${C.rouge}" opacity="${o.op ?? 1}"/>`;
  }
  return s;
}

// 1. Scanner -------------------------------------------------------------------------------------------------
scene('n3_scanner', 26, [
  [0, 'Ce que l’on tape arrive comme une suite de caractères. ⏎ est l’appui sur Entrée. Le Scanner garde un curseur : où il en est.'],
  [3.5, 'nextLine() lit jusqu’au prochain ⏎ et rend la ligne, sans le ⏎ : "Yassine". Le curseur passe après le ⏎.'],
  [7.5, 'nextLine() suivant rend "19". Attention : c’est du TEXTE, deux caractères, pas un nombre.'],
  [11, 'Integer.parseInt("19") convertit le texte en nombre : 19. Avec "dix-neuf", c’est une NumberFormatException.'],
  [16, 'Le piège de nextInt() : il lit 19, mais s’arrête DEVANT le ⏎…'],
  [19.5, '…et le nextLine() suivant lit jusqu’à ce ⏎ : une ligne vide. La règle : toujours lire une ligne, puis convertir.'],
], t => {
  let s = titre('Lire au clavier : Scanner');
  const piege = t >= 16;
  if (!piege) {
    const texte = 'Yassine⏎19⏎';
    const cur = t < 4 ? 0 : t < 8 ? 8 : 11;
    s += T(24, 80, 'le texte tapé :', { size: 14, fill: C.doux });
    s += ruban(150, 60, texte, { curseur: cur, lus: cur, surligne: t >= 3.5 && t < 7.5 ? [0, 8] : (t >= 7.5 && t < 11 ? [8, 11] : null) });
    s += code(24, 140, ['String nom = clavier.nextLine();', 'String texteAge = clavier.nextLine();', 'int age = Integer.parseInt(texteAge);'], { size: 15, pas: 26, w: 470, surligne: { 0: t >= 3.5 && t < 7.5 ? C.jaune : null, 1: t >= 7.5 && t < 11 ? C.jaune : null, 2: t >= 11 ? C.jaune : null }, opLigne: [vu(t, 3.5), vu(t, 7.5), vu(t, 11)] });
    s += variable(560, 160, 'String', 'nom', { w: 130, valeur: '"Yassine"', op: vu(t, 4.5) });
    s += variable(720, 160, 'String', 'texteAge', { w: 110, valeur: '"19"', op: vu(t, 8.5) });
    s += variable(720, 250, 'int', 'age', { w: 110, valeur: '19', op: vu(t, 12.5), grasValeur: true, couleurValeur: C.vert });
    s += F(775, 194, 775, 228, prog(t, 11.5, 12.3), { color: C.vert });
    s += puce(560, 214, 'deux caractères : "1" et "9"', C.orange, { mono: false, op: entre(t, 8.5, 11), fond: C.jaune });
    s += T(768, 216, 'parseInt', { anchor: 'end', size: 13, mono: true, fill: C.vert, op: vu(t, 11.5) });
    s += bandeau(24, 300, 470, 'Integer.parseInt("dix-neuf")  →  NumberFormatException', { op: vu(t, 13.5), mono: true, size: 13 });
    s += bulle(24, 345, 470, 'on l’attrape (try / catch) et on redemande : lireEntier', { op: vu(t, 14.3) });
  } else {
    const texte = '19⏎Yassine⏎';
    const cur = t < 17 ? 0 : t < 20.5 ? 2 : 3;
    s += T(24, 80, 'le texte tapé :', { size: 14, fill: C.doux });
    s += ruban(150, 60, texte, { curseur: cur, lus: cur, surligne: t >= 17 && t < 19.5 ? [0, 2] : (t >= 20.5 ? [2, 3] : null), couleur: t >= 20.5 ? C.rougeClair : C.jaune });
    s += code(24, 140, ['int age = clavier.nextInt();', 'String nom = clavier.nextLine();'], { size: 15, pas: 26, w: 470, surligne: { 0: t < 19.5 ? C.jaune : null, 1: t >= 19.5 ? C.rougeClair : null } });
    s += variable(560, 160, 'int', 'age', { w: 110, valeur: '19', op: vu(t, 17.5) });
    s += variable(720, 160, 'String', 'nom', { w: 110, valeur: '""', op: vu(t, 21), stroke: C.rouge, couleurValeur: C.rouge, grasValeur: true });
    s += puce(150, 112, 'le curseur s’arrête devant ⏎', C.rouge, { mono: false, op: entre(t, 17.5, 20.5), fond: C.rougeClair });
    s += bulle(24, 250, 600, 'ligne vide ! "Yassine" sera lu par la question suivante.\nLa règle : nextLine(), puis Integer.parseInt ou Double.parseDouble.', { op: vu(t, 21.8), size: 15 });
  }
  return s;
});

// 2. Le menu -------------------------------------------------------------------------------------------------
const TOURS_MENU = [
  // [début, choix, ce qui se passe, inscrits après]
  [3, '1', 'case 1 : lire un nom, l’ajouter', ['Yassine']],
  [7.5, '1', 'case 1 : Hamza ajouté', ['Yassine', 'Hamza']],
  [11.5, '7', 'default : « Choix inconnu : 7 »', ['Yassine', 'Hamza']],
  [15.5, '2', 'case 2 : afficher les inscrits', ['Yassine', 'Hamza']],
  [19.5, '0', 'case 0 : continuer = false', ['Yassine', 'Hamza']],
];
scene('n3_menu', 27, [
  [0, 'Presque toute application en terminal tourne autour de la même boucle : afficher le menu, lire le choix, agir, recommencer.'],
  [3, 'Choix 1 : le switch va au case 1, qui lit un nom et l’ajoute. Puis on revient en haut de la boucle.'],
  [7.5, 'Deuxième tour, choix 1 encore : Hamza est inscrit.'],
  [11.5, 'Choix 7 : aucun case ne correspond, c’est le default. Le programme ne tombe pas : il réaffiche le menu.'],
  [15.5, 'Choix 2 : on liste les inscrits.'],
  [19.5, 'Choix 0 : continuer devient false. La condition du while est fausse : on sort de la boucle, « Au revoir. ».'],
], t => {
  let s = titre('Un menu : la boucle de toute application en terminal');
  let tour = -1; TOURS_MENU.forEach((m, i) => { if (t >= m[0]) tour = i; });
  const fini = t >= 22.5;
  const ph = tour < 0 ? -1 : (t - TOURS_MENU[tour][0]);
  // les boîtes de la boucle
  const B = { menu: [70, 70], lire: [70, 170], sw: [70, 270] };
  const boite = (k, txt, actif) => R(B[k][0], B[k][1], 300, 56, { fill: actif ? C.jaune : '#ffffff', stroke: C.bleu, sw: 2, rx: 10 }) + T(B[k][0] + 150, B[k][1] + 34, txt, { size: 15, mono: true, anchor: 'middle' });
  const enMenu = !fini && (tour < 0 || ph < 1), enLire = !fini && tour >= 0 && ph >= 1 && ph < 2, enSw = !fini && tour >= 0 && ph >= 2;
  s += R(40, 52, 360, 300, { stroke: '#94a3b8', sw: 1.5, rx: 14, dash: '6 5' });
  s += T(56, 344, fini ? 'while (continuer) : faux, on sort' : 'while (continuer) { … }', { size: 13, mono: true, fill: fini ? C.rouge : C.doux });
  s += boite('menu', 'afficher le menu', enMenu) + boite('lire', 'choix = lireEntier(…)', enLire) + boite('sw', 'switch (choix) { … }', enSw);
  s += F(220, 126, 220, 168, 1) + F(220, 226, 220, 268, 1);
  s += `<path d="M370,298 C 420,298 420,98 372,98" fill="none" stroke="${C.encre}" stroke-width="2"/>` + tete(372, 98, Math.PI, C.encre, 1);
  s += F(220, 326, 220, 400, fini ? 1 : 0, { color: C.rouge });
  s += T(234, 396, 'System.out.println("Au revoir.");', { size: 13.5, mono: true, op: vu(t, 22.8), fill: C.rouge });
  // l'entrée
  const entree = '1⏎Yassine⏎1⏎Hamza⏎7⏎2⏎0⏎';
  const posCur = [[0, 2, 10], [10, 12, 18], [18, 20, 20], [20, 22, 22], [22, 24, 24]];
  const cur = tour < 0 ? 0 : posCur[tour][ph < 1 ? 0 : ph < 2 ? 1 : 2];
  s += T(440, 60, 'le texte tapé :', { size: 13, fill: C.doux });
  s += ruban(440, 84, entree, { cw: 19, curseur: Math.min(cur, entree.length), lus: cur });
  // ce qui se passe
  if (tour >= 0 && !fini) {
    const [, ch, quoi] = TOURS_MENU[tour];
    s += puce(440, 150, 'choix = ' + ch, C.orange, { op: vu(t, TOURS_MENU[tour][0] + 1), size: 15, weight: 700, fond: C.jaune });
    s += bandeau(440, 190, 496, quoi, { op: vu(t, TOURS_MENU[tour][0] + 2), fond: ch === '7' ? C.rougeClair : C.vertClair, color: ch === '7' ? C.rouge : C.vert, size: 14.5 });
  }
  // la liste
  const ins = tour >= 0 && (ph >= 2.4 || tour > 1) ? TOURS_MENU[tour][3] : (tour > 0 ? TOURS_MENU[tour - 1][3] : []);
  s += T(440, 264, 'inscrits :', { size: 14, weight: 700 });
  ins.forEach((n, i) => { s += cellule3(530 + i * 120, 244, 112, 30, n); });
  s += code(440, 300, ['Inscrits : [Yassine, Hamza]'], { size: 14, op: entre(t, 17.8, 19.5), titre: 'affiché', w: 330 });
  return s;
});
function cellule3(x, y, w, h, txt) {
  return R(x, y, w, h, { fill: '#ffffff', stroke: '#64748b', rx: 4 }) + T(x + w / 2, y + h / 2 + 5, txt, { size: 14, mono: true, anchor: 'middle' });
}

// 3. Ce qui disparaît, ce qui reste ------------------------------------------------------------------------
scene('n3_persistance', 30, [
  [0, 'Deux étudiants vivent dans le tas, en mémoire vive. Tant que le programme tourne, tout va bien.'],
  [3.5, 'Pour les enregistrer, versLigne() traduit chaque objet en une ligne de texte, écrite dans etudiants.csv sur le disque.'],
  [8.5, 'Les notes vont dans notes.csv. Le numéro de l’étudiant, répété dans chaque note, relie les deux fichiers : c’est une clé.'],
  [13, 'Le programme s’arrête : la mémoire vive est rendue au système, les objets disparaissent. Les fichiers, eux, restent.'],
  [17, 'Au lancement suivant, on relit chaque ligne et depuisLigne() la retransforme en objet, avec new.'],
  [22.5, 'Une base de données range les mêmes informations en tables, fait respecter des règles, et sait chercher (SQL).'],
], t => {
  let s = titre('Ce qui disparaît, ce qui reste');
  const arret = t >= 13 && t < 17;
  s += zone(24, 52, 400, 360, arret ? 'mémoire vive : programme arrêté' : 'mémoire vive (le tas)', { fill: arret ? '#f1f5f9' : C.tas });
  s += zone(536, 52, 400, 360, 'le disque (les fichiers)', { fill: '#ecfeff' });
  const opObj = t < 13 ? 1 : t < 14 ? 1 - prog(t, 13, 14) : 0;
  const opNeuf = vu(t, 18);
  const objets = [['12', 'Yassine', ['maths 12.0', 'chimie 9.0']], ['15', 'Hamza', ['maths 6.0']]];
  objets.forEach(([num, nom, notes], i) => {
    const y = 100 + i * 150;
    const op = Math.max(opObj, t >= 17 ? vu(t, 18 + i * 1.2) : 0);
    s += objet(60, y, 230, 'un Etudiant', ['numero = ' + num, 'nom = "' + nom + '"', 'notes = ' + notes.join(', ')], { op, size: 12.5, stroke: t >= 17 ? C.vert : C.encre });
  });
  // les fichiers
  const fichier = (x, y, nom, lignes, opL) => R(x, y, 360, 30 + lignes.length * 24 + 10, { fill: '#ffffff', stroke: C.cyan, sw: 2, rx: 6 })
    + T(x + 10, y + 20, nom, { size: 13, weight: 700, fill: C.cyan, mono: true })
    + lignes.map((l, i) => T(x + 14, y + 50 + i * 24, l, { size: 14, mono: true, op: i === 0 ? 1 : opL[i - 1] })).join('');
  s += fichier(556, 90, 'etudiants.csv', ['numero;nom', '12;Yassine', '15;Hamza'], [vu(t, 5), vu(t, 6.3)]);
  s += fichier(556, 230, 'notes.csv', ['numero;matiere;valeur', '12;maths;12.0', '12;chimie;9.0', '15;maths;6.0'], [vu(t, 9.3), vu(t, 9.8), vu(t, 10.3)]);
  // les vols
  [[4, 0, 132], [5.3, 1, 156]].forEach(([d, i, ly]) => {
    const p = prog(t, d, d + 1);
    if (p > 0 && p < 1) { const [x, y] = pos([180, 120 + i * 150], [600, ly - 18], p); s += puce(x, y, objets[i][0] + ';' + objets[i][1], C.cyan); }
  });
  s += R(560, 304, 26, 72, { stroke: C.orange, sw: 2.5, rx: 4, op: entre(t, 10.5, 13) });
  s += R(560, 124, 26, 50, { stroke: C.orange, sw: 2.5, rx: 4, op: entre(t, 10.5, 13) });
  s += puce(556, 384, 'le numéro relie la note à l’étudiant : une clé', C.orange, { mono: false, op: entre(t, 10.8, 13), fond: C.jaune });
  s += puce(150, 230, 'les objets ont disparu', C.rouge, { mono: false, op: arret ? vu(t, 13.8) : 0, fond: C.rougeClair, size: 15 });
  [[17.4, 0, 132], [18.6, 1, 156]].forEach(([d, i, ly]) => {
    const p = prog(t, d, d + 1);
    if (p > 0 && p < 1) { const [x, y] = pos([600, ly - 18], [180, 120 + i * 150], p); s += puce(x, y, objets[i][0] + ';' + objets[i][1], C.vert); }
  });
  s += puce(60, 370, 'Etudiant.depuisLigne("12;Yassine")  →  new Etudiant(12, "Yassine")', C.vert, { op: entre(t, 19, 22.5), size: 12.5, fond: C.vertClair });
  // vers la base
  if (t >= 22.5) {
    const op = vu(t, 22.7);
    s += R(140, 120, 680, 250, { fill: '#ffffff', stroke: C.encre, rx: 10, op });
    const lig = [['Java (en mémoire)', 'fichier CSV', 'base de données'], ['une classe', 'un fichier', 'une table'], ['un objet', 'une ligne', 'une ligne'], ['un attribut', 'un champ entre deux ;', 'une colonne'], ['numero', 'le premier champ', 'la clé primaire']];
    lig.forEach((l, i) => l.forEach((c, j) => { s += T(170 + j * 220, 156 + i * 44, c, { size: 15, op, weight: i === 0 ? 700 : 400, fill: i === 0 ? C.bleu : C.encre }); }));
  }
  return s;
});

// 4. JDBC ----------------------------------------------------------------------------------------------------
const LIGNES_TABLE = [['12', 'Yassine'], ['15', 'Hamza'], ['20', 'Salma']];
scene('n3_jdbc', 34, [
  [0, 'DriverManager.getConnection("jdbc:sqlite:donnees/ecole.db") ouvre une connexion : un tuyau entre le programme et le fichier de la base.'],
  [4, 'prepareStatement prépare une requête SQL avec des trous, les ? . La base la reçoit sans les valeurs.'],
  [8, 'setInt(1, 12) remplit le 1er trou, setString(2, "Yassine") le 2e. Les valeurs restent des valeurs, jamais du SQL.'],
  [12.5, 'executeUpdate() exécute : la base ajoute une ligne à la table etudiant, après avoir vérifié ses règles (clé unique).'],
  [16.5, 'executeQuery("SELECT … ORDER BY nom") rend un ResultSet : un curseur posé AVANT la première ligne trouvée.'],
  [20.5, 'while (lignes.next()) : le curseur avance d’une ligne ; getInt et getString lisent ses colonnes ; new en fait un objet.'],
  [27.5, 'next() rend false : plus de ligne. À la fin du try ( … ), le ResultSet, la requête et la connexion sont refermés.'],
], t => {
  let s = titre('JDBC : du programme à la base, et retour');
  const fermer = t >= 29;
  const opCx = vu(t, .5) * (fermer ? 1 - prog(t, 29.5, 30.5) * .8 : 1);
  // le programme
  s += zone(24, 52, 420, 362, 'le programme Java');
  s += zone(600, 52, 336, 362, 'donnees/ecole.db (SQLite)', { fill: '#ecfeff' });
  // la connexion
  s += R(444, 210, 156, 30, { fill: '#e0f2fe', stroke: C.cyan, sw: 2, rx: 14, op: opCx });
  s += T(522, 230, 'Connection', { size: 13, mono: true, anchor: 'middle', fill: C.cyan, weight: 700, op: opCx });
  // la table
  const tx = 620, ty = 108;
  s += T(tx, ty - 8, 'table etudiant', { size: 13, weight: 700, fill: C.cyan });
  s += cellule3(tx, ty, 120, 30, 'numero') + cellule3(tx + 120, ty, 170, 30, 'nom');
  const nbLignes = t < 13.5 ? 2 : 3;
  // ordre déjà en base : Yassine (inséré maintenant), Hamza et Salma déjà là
  const enBase = [['15', 'Hamza'], ['20', 'Salma'], ['12', 'Yassine']];
  const tri = [['15', 'Hamza'], ['20', 'Salma'], ['12', 'Yassine']];
  for (let i = 0; i < nbLignes; i++) {
    const [n, nm] = enBase[i];
    const neuf = i === 2;
    const fond = neuf && t < 16.5 ? C.vertClair : '#ffffff';
    s += R(tx, ty + 30 + i * 30, 120, 30, { fill: fond, stroke: '#64748b', rx: 0, op: neuf ? vu(t, 13.5) : 1 }) + T(tx + 60, ty + 50 + i * 30, n, { size: 14, mono: true, anchor: 'middle', op: neuf ? vu(t, 13.5) : 1 });
    s += R(tx + 120, ty + 30 + i * 30, 170, 30, { fill: fond, stroke: '#64748b', rx: 0, op: neuf ? vu(t, 13.5) : 1 }) + T(tx + 205, ty + 50 + i * 30, nm, { size: 14, mono: true, anchor: 'middle', op: neuf ? vu(t, 13.5) : 1 });
  }
  // la requête préparée
  if (t >= 4 && t < 16.5) {
    const v1 = t >= 8.5 ? '12' : '?', v2 = t >= 10 ? '"Yassine"' : '?';
    s += code(40, 80, ['INSERT INTO etudiant(numero, nom)', 'VALUES (' + v1 + ', ' + v2 + ')'], { size: 14, pas: 22, titre: 'PreparedStatement', w: 390, surligne: { 1: t >= 8 && t < 12.5 ? C.jaune : null } });
    s += code(40, 170, ['ins.setInt(1, e.getNumero());', 'ins.setString(2, e.getNom());', 'ins.executeUpdate();'], { size: 13.5, pas: 21, w: 390, op: vu(t, 8), opLigne: [vu(t, 8.3), vu(t, 9.8), vu(t, 12.5)] });
    const p = prog(t, 12.6, 13.5);
    if (p > 0 && p < 1) { const [x, y] = pos([300, 105], [tx + 20, ty + 92], p); s += puce(x, y, '12 | Yassine', C.vert); }
    s += puce(60, 270, 'clé 12 déjà prise ? non : la ligne entre', C.vert, { mono: false, op: entre(t, 13.6, 16.5), fond: C.vertClair });
  }
  // la lecture
  if (t >= 16.5) {
    s += code(40, 80, ['SELECT numero, nom FROM etudiant', 'ORDER BY nom'], { size: 14, pas: 22, titre: 'executeQuery', w: 390 });
    s += code(40, 170, ['while (lignes.next()) {', '    depuisBase.add(new Etudiant(', '        lignes.getInt("numero"),', '        lignes.getString("nom")));', '}'], { size: 13, pas: 20, w: 390, surligne: { 0: t >= 20.5 && t < 29 ? C.jaune : null, 2: t >= 21 && t < 27.5 ? C.jaune : null, 3: t >= 21 && t < 27.5 ? C.jaune : null } });
    // le ResultSet
    const rx = 620, ry = 270;
    s += T(rx, ry - 8, 'ResultSet (trié par nom)', { size: 13, weight: 700, fill: C.violet, op: vu(t, 17) });
    tri.forEach(([n, nm], i) => { s += cellule3(rx + 20, ry + i * 30, 100, 30, n) + cellule3(rx + 120, ry + i * 30, 150, 30, nm); });
    const ligne = t < 21 ? -1 : t < 23.3 ? 0 : t < 25.6 ? 1 : t < 27.5 ? 2 : 3;
    const cy = ry - 15 + (ligne + 1) * 30;
    s += F(rx - 20, cy, rx + 16, cy, 1, { color: C.rouge, sw: 3, op: vu(t, 17) });
    s += T(rx - 22, cy - 8, ligne < 0 ? 'avant' : ligne > 2 ? 'fin' : '', { size: 11.5, fill: C.rouge, anchor: 'end', op: vu(t, 17) });
    if (ligne >= 0 && ligne < 3) s += R(rx + 20, ry + ligne * 30, 250, 30, { stroke: C.rouge, sw: 2.5, rx: 2 });
    // les objets fabriqués
    for (let k = 0; k < Math.min(ligne + (t >= 22 + ligne * 2.3 ? 1 : 0), 3); k++) {
      s += objet(40 + k * 135, 300, 128, 'Etudiant', [tri[k][0] + ' ' + tri[k][1]], { size: 12.5, stroke: C.vert, couleur: C.vert });
    }
    s += puce(40, 390 - 4, 'next() → false : la boucle s’arrête', C.rouge, { mono: false, op: entre(t, 27.6, 29), fond: C.rougeClair });
    s += puce(40, 386, 'try ( … ) : tout est refermé automatiquement', C.cyan, { mono: false, op: vu(t, 29.3), fond: '#e0f2fe' });
  }
  return s;
});

// 5. L'injection SQL ---------------------------------------------------------------------------------------
scene('n3_injection', 26, [
  [0, 'Au lieu d’un nom, l’utilisateur tape : x\' OR \'1\'=\'1 . Une saisie comme une autre… en apparence.'],
  [3.5, 'Si on COLLE la saisie dans la requête, son apostrophe ferme la chaîne SQL : la suite devient du code SQL.'],
  [8, 'La base lit : nom = \'x\' OR \'1\'=\'1\'. Or \'1\'=\'1\' est toujours vrai : la condition est vraie pour TOUTES les lignes.'],
  [13, 'Avec un ?, la requête part d’abord, sans la saisie : son sens est fixé.'],
  [16.5, 'Puis la saisie remplit le trou, en entier, comme une simple valeur. Personne ne s’appelle ainsi : 0 ligne.'],
  [21, 'La règle : toute valeur qui vient de l’utilisateur passe par un ?, jamais par un +.'],
], t => {
  let s = titre('Pourquoi des ? : l’injection SQL');
  s += variable(40, 80, 'String', 'saisie', { w: 260, valeur: 'x\' OR \'1\'=\'1', couleurValeur: C.rouge, grasValeur: true });
  const colle = t < 13;
  const tx = 620, ty = 120;
  s += T(tx, ty - 10, 'table etudiant', { size: 13, weight: 700, fill: C.cyan });
  s += cellule3(tx, ty, 300, 30, 'nom');
  const noms = ['Yassine', 'Hamza', 'Salma'];
  if (colle) {
    s += code(24, 150, ['"SELECT nom FROM etudiant WHERE nom = \'" + saisie + "\'"'], { size: 13.5, titre: 'collée avec +', w: 560, op: vu(t, 3.5) });
    // la requête obtenue, morceau par morceau
    const y = 250, x0 = 40, cw = 9.6;
    const morceauxSQL = [['SELECT nom FROM etudiant WHERE nom = \'', C.encre], ['x', C.rouge], ['\'', C.rouge], [' OR \'1\'=\'1', C.rouge], ['\'', C.encre]];
    let col = 0;
    s += T(x0, y - 16, 'ce que reçoit la base :', { size: 13, fill: C.doux, op: vu(t, 4.5) });
    for (const [m, c] of morceauxSQL) {
      s += T(x0 + col * cw, y + 8, m, { size: 16, mono: true, fill: t >= 5 ? c : C.encre, op: vu(t, 4.5), longueur: (m.length * cw).toFixed(1) });
      col += m.length;
    }
    s += R(x0 + 39 * cw - 2, y - 12, cw + 4, 28, { stroke: C.rouge, sw: 2.5, rx: 3, op: entre(t, 5.5, 8, .3) });
    s += puce(x0 + 30 * cw, y + 26, 'l’apostrophe de la saisie ferme la chaîne', C.rouge, { mono: false, op: entre(t, 5.5, 8), fond: C.rougeClair });
    s += R(x0 + 40 * cw - 3, y - 12, 11 * cw + 6, 28, { stroke: C.rouge, sw: 2.5, rx: 3, op: vu(t, 8.3) });
    s += puce(x0 + 34 * cw, y + 26, 'OR \'1\'=\'1\' : toujours vrai', C.rouge, { op: vu(t, 8.5), fond: C.rougeClair });
    noms.forEach((n, i) => { s += cellule3(tx, ty + 30 + i * 30, 300, 30, n); s += R(tx, ty + 30 + i * 30, 300, 30, { fill: C.rougeClair, rx: 0, op: vu(t, 9.5 + i * .4) * .7 }) + T(tx + 150, ty + 50 + i * 30, n, { size: 14, mono: true, anchor: 'middle', op: vu(t, 9.5 + i * .4) }); });
    s += bandeau(tx, 250, 300, '3 lignes : tout le monde !', { op: vu(t, 11) });
  } else {
    s += code(24, 150, ['"SELECT nom FROM etudiant WHERE nom = ?"'], { size: 13.5, titre: 'avec un ?', w: 560 });
    s += code(24, 230, ['requete.setString(1, saisie);'], { size: 14, w: 560, op: vu(t, 16.5) });
    // la saisie entre en entier dans le trou
    const p = prog(t, 17, 18.3);
    const [x, y] = pos([70, 86], [430, 166], p);
    if (t >= 16.5) s += puce(x, y, 'x\' OR \'1\'=\'1', C.vert, { fond: C.vertClair, size: 14 });
    s += puce(40, 300, 'la requête est déjà comprise : le ? n’est qu’une place pour une valeur', C.bleu, { mono: false, op: entre(t, 13.5, 21), fond: C.bleuClair });
    noms.forEach((n, i) => { s += cellule3(tx, ty + 30 + i * 30, 300, 30, n); });
    s += T(tx, 260, 'nom = "x\' OR \'1\'=\'1" ?', { size: 14, mono: true, op: vu(t, 18.5) });
    noms.forEach((n, i) => { s += croix(tx + 280, ty + 45 + i * 30, { k: 7, op: vu(t, 19 + i * .3) }); });
    s += bandeau(tx, 280, 300, '0 ligne : personne ne s’appelle ainsi', { op: vu(t, 20), fond: C.vertClair, color: C.vert });
    s += bulle(24, 350, 560, 'toute valeur qui vient de l’utilisateur passe par un ?', { op: vu(t, 21.3), size: 16 });
  }
  return s;
});

// 6. Une interface, deux dépôts ------------------------------------------------------------------------------
scene('n3_deux_depots', 30, [
  [0, 'lancement(depot, nom) ne connaît que l’interface DepotEtudiants : charger, ajouter, sauvegarder.'],
  [3.5, 'Premier lancement avec un DepotCsv : le fichier n’existe pas encore, charger() rend une liste vide. On ajoute Yassine, on sauvegarde.'],
  [9, 'Deuxième lancement : charger() relit le fichier et retrouve Yassine. On ajoute Hamza : 2 lignes.'],
  [14, 'Même fonction, même code, avec un DepotSqlite : les étudiants vont cette fois dans une table.'],
  [21, 'Et le deuxième lancement les retrouve aussi. Pour passer des fichiers à la base, seul le new a changé.'],
], t => {
  let s = titre('Une interface, deux façons d’enregistrer');
  const sqlite = t >= 14;
  const base = sqlite ? 14 : 3.5;
  const lanc = t < base + (sqlite ? 7 : 5.5) ? 1 : 2;
  const d0 = sqlite ? (lanc === 1 ? 14 : 21) : (lanc === 1 ? 3.5 : 9);
  const ph = t - d0;
  if (t >= 3.5) {
    s += puce(24, 172, 'lancement ' + lanc + ' : ' + (sqlite ? 'new DepotSqlite("donnees/depot.db")' : 'new DepotCsv(Path.of("donnees/depot.csv"))'), C.vert, { op: 1, fond: C.vertClair, size: 13 });
  }
  const ligneActive = t < 3.5 ? -1 : ph < 1.5 ? 1 : ph < 3 ? 2 : 3;
  s += code(24, 52, ['void lancement(DepotEtudiants depot, String nouveau) {', '    List<Etudiant> etudiants = depot.charger();', '    etudiants.add(new Etudiant(…, nouveau));', '    depot.sauvegarder(etudiants);', '}'], { size: 13, pas: 20, w: 470, surligne: { [ligneActive]: C.jaune } });
  // en mémoire
  s += zone(24, 214, 470, 200, 'en mémoire : la liste etudiants');
  const avant = lanc === 1 ? [] : ['Yassine'];
  const apres = lanc === 1 ? ['Yassine'] : ['Yassine', 'Hamza'];
  const liste = t < 3.5 ? [] : ph < 1.5 ? (ph < .8 ? [] : avant) : apres;
  liste.forEach((n, i) => { s += objet(44 + i * 150, 260, 140, 'Etudiant', [(i + 1) + ' ' + n], { size: 13, stroke: i === liste.length - 1 && ph >= 1.5 && ph < 3 ? C.vert : C.encre }); });
  if (t >= 3.5 && ph >= .8 && liste.length === 0) s += T(60, 300, 'charger() → liste vide (rien sur le disque)', { size: 14, fill: C.doux });
  // le disque
  s += zone(520, 52, 416, 362, 'le disque', { fill: '#ecfeff' });
  const surDisque = t < 3.5 ? 0 : ph < 3 ? avant.length : apres.length;
  const opCsv = sqlite ? .35 : 1;
  s += R(540, 90, 376, 120, { fill: '#ffffff', stroke: C.cyan, sw: 2, rx: 6, op: opCsv });
  s += T(552, 110, 'depot.csv', { size: 13, weight: 700, fill: C.cyan, mono: true, op: opCsv });
  const csv = sqlite ? ['1;Yassine', '2;Hamza'] : apres.slice(0, surDisque).map((n, i) => (i + 1) + ';' + n);
  csv.forEach((l, i) => { s += T(560, 138 + i * 24, l, { size: 14, mono: true, op: opCsv }); });
  s += T(728, 240, 'depot.db : table etudiant', { size: 13, weight: 700, fill: C.cyan, anchor: 'middle', op: sqlite ? 1 : .35 });
  s += cellule3(560, 252, 120, 30, 'numero') + cellule3(680, 252, 200, 30, 'nom');
  if (sqlite) apres.slice(0, surDisque).forEach((n, i) => { s += cellule3(560, 282 + i * 30, 120, 30, String(i + 1)) + cellule3(680, 282 + i * 30, 200, 30, n); });
  // les flèches charger / sauvegarder
  const yCible = sqlite ? 300 : 140;
  s += F(540, yCible, 500, 280, t >= 3.5 ? prog(ph, .1, .7) : 0, { color: C.bleu, op: t >= 3.5 && ph < 1.5 ? 1 : 0, courbe: 20 });
  s += puce(398, 190, 'charger()', C.bleu, { op: t >= 3.5 && ph < 1.5 ? 1 : 0, size: 12.5 });
  s += F(500, 330, 540, yCible + 20, t >= 3.5 ? prog(ph, 3, 3.6) : 0, { color: C.vert, op: t >= 3.5 && ph >= 3 && ph < 5 ? 1 : 0, courbe: 20 });
  s += puce(380, 380, 'sauvegarder(…)', C.vert, { op: t >= 3.5 && ph >= 3 && ph < 5 ? 1 : 0, size: 12.5 });
  s += bulle(520, 380 - 20, 416, 'seul le new a changé : lancement est identique', { op: vu(t, 26), size: 14 });
  return s;
});
