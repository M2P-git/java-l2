// Animations du notebook 2 : héritage, interfaces, exceptions.

// Une boîte de classe : son nom, puis ses lignes (attributs et méthodes).
function classeBoite(x, y, w, nom, lignes, o = {}) {
  const op = o.op ?? 1, pas = o.pas ?? 21, h = 34 + lignes.length * pas + 8;
  if (op <= 0) return '';
  let s = R(x, y, w, h, { fill: o.fill ?? C.boite, stroke: o.stroke ?? C.bleu, sw: o.sw ?? 1.8, rx: 8, op });
  if (o.dessus) s += T(x + w / 2, y - 6, o.dessus, { size: 12, mono: true, fill: C.doux, anchor: 'middle', op });
  s += T(x + w / 2, y + 22, nom, { size: 15, weight: 700, fill: o.couleur ?? C.bleu, anchor: 'middle', mono: true, op });
  s += L(x + 6, y + 31, x + w - 6, y + 31, { color: C.trait, op });
  lignes.forEach((l, i) => {
    const yy = y + 34 + i * pas;
    const fond = o.surligne?.[i];
    if (fond) s += R(x + 4, yy + 1, w - 8, pas - 1, { fill: fond, rx: 3, op });
    s += T(x + 10, yy + pas * .74, l, { size: o.size ?? 13, mono: true, op: op * (o.opLigne?.[i] ?? 1), fill: o.couleurs?.[i] ?? C.encre });
  });
  return s;
}
const ligneClasseY = (y, i, pas = 21) => y + 34 + i * pas + pas / 2;
const hauteurClasse = (n, pas = 21) => 34 + n * pas + 8;

// 1. static ---------------------------------------------------------------------------------------------------
scene('n2_static', 26, [
  [0, 'prochainNumero est static : il appartient à la classe. Il en existe UN seul, quel que soit le nombre d’objets.'],
  [3.5, 'new Etudiant("Yassine") : le constructeur prend le numéro du compteur commun (1)…'],
  [6.5, '…puis prochainNumero++ fait avancer le compteur commun : il vaut 2.'],
  [9.5, 'Hamza reçoit 2, le compteur passe à 3. Salma reçoit 3, le compteur passe à 4.'],
  [15, 'Etudiant.combien() s’appelle sur la classe, sans objet : il n’y a donc pas de this. Elle rend 4 - 1 = 3.'],
  [20, 'Sans static, chaque objet aurait SON compteur, toujours à 1 : trois étudiants n° 1.'],
], t => {
  let s = titre('static : ce qui appartient à la classe, pas aux objets');
  const cpt = t < 7 ? 1 : t < 11 ? 2 : t < 13.5 ? 3 : 4;
  s += R(24, 60, 300, 190, { fill: C.boite, stroke: C.bleu, sw: 2, rx: 10 });
  s += T(174, 84, 'la classe Etudiant', { size: 15, weight: 700, fill: C.bleu, anchor: 'middle' });
  s += T(40, 118, 'static int prochainNumero', { size: 13.5, mono: true, fill: C.violet, weight: 700 });
  const flash = (t >= 7 && t < 8) || (t >= 11 && t < 12) || (t >= 13.5 && t < 14.5);
  s += R(110, 128, 130, 40, { fill: flash ? C.vertClair : '#ffffff', stroke: C.violet, sw: 2.5, rx: 6 });
  s += T(175, 155, String(cpt), { size: 22, mono: true, weight: 700, anchor: 'middle', fill: C.violet });
  s += T(40, 200, 'static int combien()', { size: 13.5, mono: true, fill: C.violet });
  s += T(40, 224, '{ return prochainNumero - 1; }', { size: 13, mono: true, fill: C.doux });
  s += R(36, 186, 270, 48, { stroke: C.orange, sw: 2.5, rx: 6, op: entre(t, 15.2, 20) });
  const objs = [['Yassine', 1, 3.6], ['Hamza', 2, 9.7], ['Salma', 3, 12.2]];
  s += zone(350, 60, 586, 260, 'le tas (les objets)', { fill: C.tas });
  objs.forEach(([nom, n, d], i) => {
    const x = 370 + i * 190, y = 110;
    const num = t >= d + 1.2 ? String(n) : '0';
    const sansStatic = t >= 20;
    const rangs = sansStatic ? ['numero = 1', 'nom = "' + nom + '"', 'compteur = 2'] : ['numero = ' + num, 'nom = "' + nom + '"'];
    s += objet(x, y, 176, 'un Etudiant', rangs, { op: vu(t, d), size: 13, surligne: { 0: t >= d + 1.2 && t < d + 2.4 ? C.vertClair : (sansStatic ? C.rougeClair : null), 2: sansStatic ? C.rougeClair : null } });
    const p = prog(t, d + .3, d + 1.2);
    if (p > 0 && p < 1) { const [px, py] = pos([175, 140], [x + 100, rangY(y, 0) - 12], p); s += puce(px, py, String(n), C.violet, { weight: 700 }); }
  });
  s += bulle(370, 250, 520, 'un seul compteur, rangé dans la classe :\nles trois objets s’en servent', { op: entre(t, 1, 3.5) });
  s += code(24, 290, ['Etudiant.combien()   // 3'], { size: 15, op: entre(t, 15, 20), surligne: { 0: C.jaune } });
  s += bulle(370, 250, 520, 'pas d’objet devant le point : pas de this.\nmain est static pour la même raison.', { op: entre(t, 16, 20) });
  s += bandeau(370, 270, 520, 'sans static : trois étudiants n° 1 !', { op: vu(t, 20.5) });
  s += croix(175, 148, { op: vu(t, 20.5), k: 30 });
  return s;
});

// 2. extends et super -----------------------------------------------------------------------------------------
scene('n2_heritage', 27, [
  [0, 'Evaluation est la mère, Examen la fille : Examen extends Evaluation. La fille reçoit ce que la mère contient.'],
  [4, 'new Examen(maths, 14) fabrique UN SEUL objet, en deux parties : la partie héritée (matiere) et la partie de la fille (note).'],
  [9, 'Première ligne du constructeur de la fille : super(matiere). C’est le constructeur de la mère qui remplit SA partie.'],
  [13.5, 'Ensuite seulement, la fille remplit la sienne : this.note = note.'],
  [17.5, 'partiel.getMatiere() : la méthode n’est pas écrite dans Examen. Java la cherche chez la mère, et la trouve.'],
  [22, 'partiel.surVingt() : la fille a sa propre version (@Override). C’est elle qui s’exécute : 14.'],
], t => {
  let s = titre('extends et super : un objet, deux parties');
  const sur = {};
  if (t >= 17.5 && t < 22) sur[1] = C.jaune;
  s += classeBoite(24, 60, 280, 'Evaluation', ['private Matiere matiere;', 'Matiere getMatiere()', 'double surVingt() { return 0; }'], { surligne: sur, dessus: 'la mère' });
  const surF = {};
  if (t >= 9 && t < 13.5) surF[2] = C.jaune;
  if (t >= 13.5 && t < 17.5) surF[3] = C.jaune;
  if (t >= 22) { surF[5] = C.jaune; surF[6] = C.jaune; }
  s += classeBoite(24, 230, 280, 'Examen extends Evaluation', ['private double note;', 'Examen(Matiere matiere, double note) {', '    super(matiere);', '    this.note = note;', '}', '@Override', 'double surVingt() { return note; }'], { surligne: surF, dessus: 'la fille', couleur: C.violet, stroke: C.violet, size: 12, pas: 19 });
  s += F(164, 230, 164, 60 + hauteurClasse(3) + 2, 1, { color: C.violet, sw: 2.5 });
  s += T(172, 210, 'extends', { size: 12, mono: true, fill: C.violet, weight: 700 });
  s += zone(330, 60, 606, 356, 'le tas', { fill: C.tas });
  const ox = 530, oy = 100, ow = 264;
  const opO = vu(t, 4.2);
  const mat = t >= 11 ? '' : 'null', note = t >= 15 ? '14.0' : '0.0';
  s += R(ox, oy, ow, 170, { fill: '#ffffff', stroke: C.encre, sw: 2.2, rx: 10, op: opO });
  s += T(ox + ow / 2, oy + 22, 'un objet Examen (partiel)', { size: 14, weight: 700, fill: C.violet, anchor: 'middle', op: opO });
  s += R(ox + 12, oy + 36, ow - 24, 56, { fill: C.bleuClair, stroke: C.bleu, sw: 1.5, rx: 6, op: opO });
  s += T(ox + 20, oy + 52, 'partie Evaluation (héritée)', { size: 11.5, fill: C.bleu, weight: 700, op: opO });
  s += T(ox + 20, oy + 78, 'matiere = ' + mat, { size: 14, mono: true, op: opO });
  s += R(ox + 12, oy + 100, ow - 24, 56, { fill: C.violetClair, stroke: C.violet, sw: 1.5, rx: 6, op: opO });
  s += T(ox + 20, oy + 116, 'partie Examen', { size: 11.5, fill: C.violet, weight: 700, op: opO });
  s += T(ox + 20, oy + 142, 'note = ' + note, { size: 14, mono: true, op: opO, weight: t >= 15 && t < 17.5 ? 700 : 400, fill: t >= 15 && t < 17.5 ? C.vert : C.encre });
  s += variable(380, 140, 'Examen', 'partiel', { w: 90, pointe: true, op: opO });
  s += F(425, 156, ox - 2, oy + 30, prog(t, 4.6, 5.4), { courbe: -15 });
  s += objet(806, 110, 124, 'Matiere', ['nom = "maths"'], { size: 12 });
  s += rond(ox + 240, oy + 73, { op: vu(t, 11) });
  s += F(ox + 240, oy + 73, 804, 150, prog(t, 11, 12), { courbe: 10 });
  s += puce(ox + 105, oy + 61, 'super(matiere)', C.bleu, { op: entre(t, 9.3, 13.5), fond: C.jaune, size: 12 });
  s += code(560, 300, ['partiel.getMatiere()'], { size: 14, op: entre(t, 17.5, 22), surligne: { 0: C.jaune }, w: 300 });
  s += F(556, 316, 306, ligneClasseY(60, 1), prog(t, 18.3, 19.3), { color: C.orange, op: entre(t, 17.5, 22), courbe: 30 });
  s += puce(560, 350, 'pas dans Examen → chez la mère ✔', C.orange, { mono: false, op: entre(t, 19, 22), fond: C.jaune });
  s += code(560, 300, ['partiel.surVingt()   // 14.0'], { size: 14, op: vu(t, 22), surligne: { 0: C.jaune }, w: 300 });
  s += F(556, 316, 306, ligneClasseY(230, 6, 19), prog(t, 22.6, 23.4), { color: C.violet, op: vu(t, 22), courbe: -20 });
  s += puce(560, 350, 'la version de la fille gagne', C.violet, { mono: false, op: vu(t, 23.5), fond: C.violetClair });
  return s;
});

// 3. Les quatre niveaux d'accès -------------------------------------------------------------------------------
const ACCES = [
  // [début, ligne de Personne, Secretariat, Surveillant, Visiteur, raison]
  [4, 0, false, false, false, 'private : seulement le code de Personne'],
  [9.5, 1, true, false, false, '(rien) : le même paquet, ecole ; pas les filles d’un autre paquet'],
  [15, 2, true, true, false, 'protected : le même paquet, ET les filles, où qu’elles soient'],
  [20.5, 3, true, true, true, 'public : tout le monde'],
];
scene('n2_acces', 30, [
  [0, 'Deux paquets (des dossiers de classes) : ecole et examens. Personne a un membre par niveau d’accès.'],
  [4, 'private motDePasse : même Secretariat, du même paquet, ne le voit pas. Seul le code de Personne y touche.'],
  [9.5, 'Sans mot (accès de paquet) : Secretariat, du même paquet, voit telephone. Surveillant, fille mais d’un autre paquet, non.'],
  [15, 'protected nom : le paquet, plus les filles. Surveillant le voit ; Visiteur, ni du paquet ni fille, non.'],
  [20.5, 'public getNom() : tout le monde.'],
  [25, 'Chaque ✘ est une erreur de compilation. En pratique : attributs private, méthodes offertes public.'],
], t => {
  let s = titre('Qui voit quoi : les quatre niveaux d’accès');
  s += zone(24, 56, 440, 330, 'paquet ecole', { fill: C.bleuClair });
  s += zone(490, 56, 446, 330, 'paquet examens', { fill: C.violetClair });
  let actif = -1; ACCES.forEach((a, i) => { if (t >= a[0]) actif = i; });
  if (t >= 25) actif = -1;
  const sur = {};
  if (actif >= 0) sur[ACCES[actif][1]] = C.jaune;
  const px = 44, py = 96;
  s += classeBoite(px, py, 300, 'Personne', ['private String motDePasse;', 'String telephone;', 'protected String nom;', 'public String getNom()'], { surligne: sur, pas: 24, size: 13.5 });
  const cibles = [[44, 300, 'Secretariat', C.bleu, 200], [520, 96, 'Surveillant extends Personne', C.violet, 300], [520, 300, 'Visiteur', C.violet, 200]];
  cibles.forEach(([x, y, nom, c, w]) => { s += classeBoite(x, y, w, nom, [], { stroke: c, couleur: c }); });
  s += F(520, 116, 346, 116, 1, { color: C.violet, dash: '6 4', sw: 1.8 });
  s += T(388, 108, 'extends', { size: 11.5, mono: true, fill: C.violet });
  if (actif >= 0) {
    const [d, li, ...vus] = ACCES[actif];
    const ly = ligneClasseY(py, li, 24);
    const departs = [[144, 300], [670, 138], [620, 300]];
    const marques = [[240, 262], [470, 200], [470, 290]];
    departs.forEach(([x, y], k) => {
      const ok = vus[k];
      const p = prog(t, d + .4 + k * .5, d + 1 + k * .5);
      const c = ok ? C.vert : C.rouge;
      s += F(x, y, k === 0 ? 200 : 346, ly, p, { color: c, courbe: k === 0 ? -30 : 20, sw: 2.4, dash: ok ? null : '6 4' });
      if (p >= 1) s += ok ? coche(...marques[k]) : croix(...marques[k]);
    });
    s += bandeau(24, 394, 912, ACCES[actif][5], { fond: '#ffffff', color: C.encre, op: vu(t, d + .2), size: 14.5 });
  }
  if (t >= 25) {
    const op = vu(t, 25);
    s += R(140, 150, 680, 200, { fill: '#ffffff', stroke: C.encre, sw: 1.5, rx: 8, op });
    const ent = ['', 'la classe', 'le paquet', 'une fille', 'tout le monde'];
    const lig = [['private', 1, 0, 0, 0], ['(rien)', 1, 1, 0, 0], ['protected', 1, 1, 1, 0], ['public', 1, 1, 1, 1]];
    ent.forEach((e, j) => { s += T(j ? 160 + j * 130 + 40 : 160, 178, e, { size: 13.5, weight: 700, anchor: j ? 'middle' : 'start', op }); });
    lig.forEach((l, i) => {
      s += T(160, 216 + i * 34, l[0], { size: 14, mono: true, weight: 700, op });
      for (let j = 1; j < 5; j++) s += l[j] ? coche(160 + j * 130 + 40, 211 + i * 34, { op, k: 8 }) : T(160 + j * 130 + 40, 216 + i * 34, '·', { anchor: 'middle', op, fill: C.doux });
    });
  }
  return s;
});

// 4. Object, toString, equals --------------------------------------------------------------------------------
scene('n2_tostring_equals', 28, [
  [0, 'Groupe n’écrit pas extends : il hérite quand même, d’Object. Deux objets Groupe, tous deux "TD1".'],
  [3.5, 'println(g1) appelle g1.toString(). Groupe n’en a pas : Java remonte chez Object, qui affiche la classe et un numéro.'],
  [8, 'g1.equals(g2) : la version d’Object compare les flèches, comme ==. Deux objets différents : false.'],
  [12.5, 'On redéfinit toString et equals dans Groupe (@Override). Java cherche d’abord dans la classe de l’objet : il les trouve là.'],
  [17.5, 'Le nouvel equals compare le contenu : "TD1" et "TD1", donc true. Mais g1 == g2 reste false : deux objets.'],
  [22.5, '@Override vérifie que la méthode remplace bien une méthode de la mère : tostring (faute de frappe) est refusé.'],
], t => {
  let s = titre('La mère de toutes les classes : Object');
  const redef = t >= 12.5;
  const surO = {};
  if (t >= 3.5 && t < 8) surO[0] = C.jaune;
  if (t >= 8 && t < 12.5) surO[1] = C.jaune;
  s += classeBoite(24, 60, 330, 'Object', ['String toString()  → "Groupe@1b6d…"', 'boolean equals(Object o)  → ==', '…'], { surligne: surO, stroke: '#64748b', couleur: C.doux });
  const lignesG = redef ? ['private String nom;', '@Override String toString()', '@Override boolean equals(Object o)'] : ['private String nom;'];
  const surG = {};
  if (t >= 13 && t < 17.5) surG[1] = C.jaune;
  if (t >= 17.5 && t < 22.5) surG[2] = C.jaune;
  s += classeBoite(24, 250, 330, 'Groupe', lignesG, { surligne: surG });
  s += F(189, 250, 189, 60 + hauteurClasse(3) + 2, 1, { color: '#64748b', sw: 2 });
  s += T(196, 225, 'extends Object', { size: 12, mono: true, fill: C.doux });
  s += T(196, 241, '(sans l’écrire)', { size: 11.5, fill: C.doux });
  s += zone(380, 60, 556, 230, 'le tas', { fill: C.tas });
  s += objet(480, 100, 170, 'un Groupe', ['nom = "TD1"'], { adresse: '@A1' });
  s += objet(740, 100, 170, 'un Groupe', ['nom = "TD1"'], { adresse: '@A2' });
  s += variable(400, 230, 'Groupe', 'g1', { w: 100, pointe: true });
  s += variable(660, 230, 'Groupe', 'g2', { w: 100, pointe: true });
  s += F(450, 246, 520, 166, 1, { courbe: -20 });
  s += F(710, 246, 780, 166, 1, { courbe: -20 });
  const cherche = (a, b, ligneO) => {
    const p1 = prog(t, a, a + .7), p2 = prog(t, a + .9, a + 1.6);
    const op = entre(t, a, b);
    return R(28, 250, 322, hauteurClasse(lignesG.length), { stroke: C.orange, sw: 3, rx: 8, op: op * p1 })
      + F(26, 268, 26, ligneClasseY(60, ligneO), p2, { color: C.orange, op, courbe: 40, sw: 2.6 });
  };
  if (t < 12.5) {
    s += cherche(3.8, 8, 0) + cherche(8.3, 12.5, 1);
    s += bandeau(380, 300, 556, 'println(g1)  →  Groupe@1b6d3586', { op: entre(t, 5.5, 8), fond: '#f1f5f9', color: C.encre, mono: true, size: 13.5 });
    s += bandeau(380, 300, 556, 'g1.equals(g2)  →  false   (deux flèches différentes)', { op: entre(t, 10, 12.5), mono: true, size: 13.5 });
  } else {
    s += bandeau(380, 300, 556, 'println(g1)  →  groupe TD1', { op: entre(t, 14, 17.5), fond: C.vertClair, color: C.vert, mono: true, size: 13.5 });
    s += bandeau(380, 300, 556, 'g1.equals(g2)  →  true      g1 == g2  →  false', { op: entre(t, 18.5, 22.5), fond: C.vertClair, color: C.vert, mono: true, size: 13.5 });
    s += puce(390, 345, 'trouvé dans Groupe : on ne monte pas plus haut', C.orange, { mono: false, op: entre(t, 13.5, 22.5), fond: C.jaune });
  }
  s += code(380, 300, ['@Override', 'public String tostring() { … }'], { size: 14, op: vu(t, 22.7), w: 320, surligne: { 1: C.rougeClair } });
  s += bulle(712, 300, 224, 'error: method does not\noverride or implement a\nmethod from a supertype', { op: vu(t, 23.5), fond: C.rougeClair, color: C.rouge, size: 12.5, mono: true });
  return s;
});

// 5. Le polymorphisme ----------------------------------------------------------------------------------------
const EVALS = [
  { classe: 'Examen', rangs: ['note = 12'], ligne: 'return note;', calc: '12', coef: 2, c: C.bleu },
  { classe: 'Qcm', rangs: ['bonnes = 30', 'questions = 40'], ligne: 'bonnes*20.0/questions', calc: '30 × 20 / 40 = 15', coef: 1, c: C.vert },
  { classe: 'Projet', rangs: ['rapport = 16', 'soutenance = 14'], ligne: '(rapport+soutenance)/2', calc: '(16 + 14) / 2 = 15', coef: 3, c: C.violet },
];
const DEBUTS_TOURS = [4, 9.5, 14];
scene('n2_polymorphisme', 30, [
  [0, 'Une seule liste, de type ArrayList<Evaluation>, contient un Examen, un Qcm et un Projet : ce sont tous des évaluations.'],
  [4, 'Tour 1 : e désigne l’Examen. À l’appel e.surVingt(), Java suit la flèche et regarde la classe RÉELLE de l’objet : Examen.'],
  [9.5, 'Tour 2 : la même ligne e.surVingt() exécute cette fois la méthode de Qcm.'],
  [14, 'Tour 3 : celle de Projet. Une ligne de code, trois comportements : c’est le polymorphisme.'],
  [18.5, 'Le type de la variable (Evaluation) dit ce qu’on a le DROIT d’appeler. L’objet réel décide QUELLE méthode s’exécute.'],
  [23.5, 'surVingt est abstract dans Evaluation : une promesse sans corps. new Evaluation(…) est refusé : il n’y aurait rien à exécuter.'],
], t => {
  let s = titre('Le polymorphisme : une ligne, trois comportements');
  s += code(24, 52, ['for (Evaluation e : evaluations) {', '    somme += e.surVingt() * e.getCoefficient();', '}'], { size: 13.5, surligne: { 1: t >= 4 && t < 18.5 ? C.jaune : null }, w: 410 });
  s += classeBoite(480, 52, 300, 'abstract Evaluation', ['abstract double surVingt();'], { size: 13, surligne: { 0: t >= 23.5 ? C.jaune : null } });
  const tour = t >= 4 && t < 18.5 ? (t < 9.5 ? 0 : t < 14 ? 1 : 2) : -1;
  EVALS.forEach((e, i) => {
    const x = 330 + i * 205, y = 160;
    s += classeBoite(x, y, 190, e.classe, ['double surVingt() {', '  ' + e.ligne], { size: 11.5, pas: 19, stroke: e.c, couleur: e.c, surligne: { 0: tour === i ? C.jaune : null, 1: tour === i ? C.jaune : null } });
    s += L(x + 95, y, 630, 52 + hauteurClasse(1), { color: e.c, sw: 1.5, op: .6 });
  });
  s += zone(24, 150, 290, 270, 'le tas', { fill: C.tas });
  s += variable(44, 220, 'Evaluation', 'e', { w: 70, pointe: tour >= 0 });
  const yObj = i => [170, 248, 334][i];
  EVALS.forEach((e, i) => {
    s += objet(150, yObj(i), 150, 'un ' + e.classe, e.rangs, { size: 12, stroke: e.c, couleur: e.c, sw: tour === i ? 3.2 : 2 });
  });
  if (tour >= 0) {
    const e = EVALS[tour], d = DEBUTS_TOURS[tour], y = yObj(tour) + 30;
    s += F(79, 236, 148, y, prog(t, d + .2, d + .8), { color: C.orange, sw: 2.6, courbe: -10 });
    s += F(300, y - 10, 330 + tour * 205 + 95, 160 + hauteurClasse(2), prog(t, d + 1.2, d + 2), { color: e.c, courbe: -20, sw: 2.4 });
    s += bandeau(330, 290, 606, 'e.surVingt()  →  ' + e.calc + '   (coef ' + e.coef + ')', { op: vu(t, d + 2.2), fond: '#ffffff', color: e.c, mono: true, size: 14 });
  }
  const somme = t < 7 ? '' : t < 12.5 ? '12 × 2 = 24' : t < 17 ? '24 + 15 × 1 = 39' : '39 + 15 × 3 = 84';
  if (somme) s += T(330, 368, 'somme : ' + somme, { size: 14.5, mono: true });
  if (t >= 17) s += T(330, 394, 'coefficients : 2 + 1 + 3 = 6   →   moyenne : 84 / 6 = 14.00', { size: 14.5, mono: true, op: vu(t, 17) });
  s += bulle(330, 290, 606, 'Evaluation e  : ce qu’on a le droit d’appeler (surVingt, getCoefficient)\nl’objet réel  : quelle version de surVingt s’exécute', { op: entre(t, 18.7, 23.5), size: 14 });
  s += bandeau(330, 290, 606, 'new Evaluation(maths, 1)  →  is abstract; cannot be instantiated', { op: vu(t, 24), mono: true, size: 13 });
  return s;
});

// 6. Comparable et le tri ------------------------------------------------------------------------------------
const ELEVES = [['Yassine', 12], ['Hamza', 15], ['Salma', 18]];
const ETATS_TRI = [[0, 0, [0, 1, 2]], [1, 7, [1, 0, 2]], [2, 12, [1, 2, 0]], [3, 17, [2, 1, 0]]];
const COMPARAISONS = [
  [4, 1, 0, 'hamza.compareTo(yassine)', 'Double.compare(12, 15)  →  -1', 'négatif : Hamza vient avant Yassine'],
  [9.2, 2, 0, 'salma.compareTo(yassine)', 'Double.compare(12, 18)  →  -1', 'négatif : Salma vient avant Yassine'],
  [14.2, 2, 1, 'salma.compareTo(hamza)', 'Double.compare(15, 18)  →  -1', 'négatif : Salma vient avant Hamza'],
];
scene('n2_interface_tri', 26, [
  [0, 'Collections.sort ne connaît pas Eleve. Il sait seulement qu’Eleve a signé le contrat Comparable : il peut appeler compareTo.'],
  [4, 'sort compare deux élèves : hamza.compareTo(yassine). Résultat négatif : Hamza doit venir avant. Il les échange.'],
  [9, 'Salma comparée à Yassine : négatif encore, Salma passe devant Yassine…'],
  [14, '…puis devant Hamza. Chaque décision vient de compareTo, écrit dans Eleve.'],
  [18.5, 'La liste est triée, meilleure moyenne d’abord. Toute classe qui signe Comparable peut être triée de la même façon.'],
], t => {
  let s = titre('Une interface : le contrat Comparable');
  s += classeBoite(24, 66, 340, 'interface Comparable<Eleve>', ['int compareTo(Eleve autre);'], { stroke: C.orange, couleur: C.orange, dessus: 'le contrat' });
  s += classeBoite(24, 186, 340, 'Eleve implements Comparable<Eleve>', ['public int compareTo(Eleve autre) {', '  return Double.compare(autre.moyenne(),', '                        this.moyenne());', '}'], { size: 12, surligne: t >= 4 && t < 18.5 ? { 1: C.jaune, 2: C.jaune } : {} });
  s += F(194, 186, 194, 66 + hauteurClasse(1) + 2, 1, { color: C.orange, dash: '6 4' });
  s += T(202, 168, 'implements : signe le contrat', { size: 12, fill: C.orange });
  s += code(24, 350, ['Collections.sort(classe);'], { size: 15, surligne: { 0: t < 18.5 ? C.jaune : null } });
  let etat = ETATS_TRI[0];
  for (const e of ETATS_TRI) if (t >= e[1]) etat = e;
  const prev = ETATS_TRI[Math.max(0, etat[0] - 1)];
  const p = prog(t, etat[1], etat[1] + 1);
  const xCarte = k => 420 + k * 170;
  const cmp = COMPARAISONS.find(c => t >= c[0] && t < c[0] + 4.8);
  ELEVES.forEach(([nom, moy], i) => {
    const k1 = prev[2].indexOf(i), k2 = etat[2].indexOf(i);
    const x = lerp(xCarte(k1), xCarte(k2), ease(p));
    const bouge = k1 !== k2 && p > 0 && p < 1;
    const y = 80 - (bouge ? Math.sin(p * Math.PI) * (k2 < k1 ? 30 : -30) : 0);
    const actif = cmp && (cmp[1] === i || cmp[2] === i);
    s += R(x, y, 150, 70, { fill: actif ? C.jaune : '#ffffff', stroke: t >= 18.5 ? C.vert : C.encre, sw: 2, rx: 8 });
    s += T(x + 75, y + 30, nom, { size: 16, weight: 700, anchor: 'middle', fill: C.bleu });
    s += T(x + 75, y + 54, 'moyenne ' + moy, { size: 14, mono: true, anchor: 'middle' });
  });
  for (let k = 0; k < 3; k++) s += T(xCarte(k) + 75, 172, 'case ' + k, { size: 12, fill: C.doux, anchor: 'middle', mono: true });
  COMPARAISONS.forEach(([d, , , appel, calc, conclusion]) => {
    const op = entre(t, d, d + 4.8);
    s += code(420, 200, [appel, calc], { size: 14.5, op, w: 490, surligne: { 1: C.jaune } });
    s += bandeau(420, 280, 490, conclusion, { op: op * vu(t, d + 1.5), fond: C.vertClair, color: C.vert });
  });
  s += bandeau(420, 200, 490, 'triée : Salma 18, Hamza 15, Yassine 12', { op: vu(t, 19.5), fond: C.vertClair, color: C.vert });
  s += bulle(420, 250, 490, 'sort ne sait rien des élèves : il appelle compareTo,\nque la classe Eleve a promis d’écrire.', { op: vu(t, 20.5) });
  return s;
});

// 7. Une interface à nous : le contrat DepotEleves ----------------------------------------------------------
scene('n2_contrat', 26, [
  [0, 'Une interface est un contrat : deux méthodes promises, sauvegarder et charger, sans aucun code.'],
  [4, 'DepotMemoire implements DepotEleves : elle écrit les deux méthodes. Le compilateur vérifie qu’aucune ne manque.'],
  [8.5, 'DepotEleves depot = new DepotMemoire(); la variable a pour type le contrat ; l’objet est un DepotMemoire.'],
  [13, 'depot.sauvegarder(classe) : le programme ne connaît que le contrat. C’est la version de DepotMemoire qui s’exécute.'],
  [18, 'Au notebook 3 : DepotCsv et DepotSqlite tiennent le même contrat. On change une ligne, new …, et rien d’autre.'],
], t => {
  let s = titre('Une interface à nous : un contrat, plusieurs façons de le tenir');
  s += classeBoite(320, 66, 320, 'interface DepotEleves', ['void sauvegarder(List<Eleve> eleves);', 'List<Eleve> charger();'], { stroke: C.orange, couleur: C.orange, size: 12.5, dessus: 'le contrat' });
  const impl = [['DepotMemoire', 4.2, 'garde une copie en mémoire'], ['DepotCsv', 18.2, 'des fichiers (notebook 3)'], ['DepotSqlite', 18.8, 'une base SQLite (notebook 3)']];
  const choix = t >= 20.5 ? 1 : 0;
  impl.forEach(([nom, d, role], i) => {
    const x = 24 + i * 310, y = 210, op = vu(t, d);
    const vert = i === choix && t >= 8.5;
    s += classeBoite(x, y, 290, nom, ['sauvegarder(…) { … }', 'charger() { … }'], { op, size: 12.5, stroke: vert ? C.vert : C.bleu, sw: vert ? 3 : 1.8, dessus: 'implements DepotEleves' });
    s += T(x + 145, y + hauteurClasse(2) + 18, role, { size: 13, fill: C.doux, anchor: 'middle', op });
    s += F(x + 145, y - 18, 480, 66 + hauteurClasse(2) + 2, prog(t, d + .2, d + .8), { color: C.orange, dash: '6 4', op });
    if (i === 0) s += coche(x + 262, ligneClasseY(y, 0), { op: vu(t, 5.5) }) + coche(x + 262, ligneClasseY(y, 1), { op: vu(t, 6) });
  });
  const ligne = choix ? 'DepotEleves depot = new DepotCsv();' : 'DepotEleves depot = new DepotMemoire();';
  s += code(24, 345, [ligne, 'depot.sauvegarder(classe);', 'depot.charger();'], { size: 14, op: vu(t, 8.5), w: 420, surligne: { 0: t >= 20.5 && t < 25 ? C.vertClair : (t >= 8.5 && t < 13 ? C.jaune : null), 1: t >= 13 && t < 18 ? C.jaune : null } });
  s += F(330, 360, 169 + choix * 310, 210 + hauteurClasse(2) + 26, prog(t, 9.3, 10), { color: C.vert, courbe: 20, sw: 2.6 });
  s += bulle(470, 352, 466, 'seule cette ligne change :\nle reste du programme ne connaît que le contrat', { op: vu(t, 21) });
  s += puce(470, 370, 'exécute DepotMemoire.sauvegarder', C.vert, { mono: false, op: entre(t, 13.5, 18), fond: C.vertClair });
  return s;
});

// 8. Une exception remonte la pile ---------------------------------------------------------------------------
scene('n2_exceptions', 32, [
  [0, 'main appelle saisir(25), dans un try. saisir appelle verifier(25). Chaque appel ajoute un étage à la pile.'],
  [5, 'verifier voit que 25 dépasse 20 : throw crée un objet exception et le lance.'],
  [9, 'L’exception remonte : verifier est abandonnée, puis saisir. notes.add(v) ne s’exécutera jamais.'],
  [14, 'Elle arrive dans main, à l’intérieur du try. Le catch attend une IllegalArgumentException : c’est elle, il l’attrape.'],
  [19, 'Le catch affiche e.getMessage(). Puis le programme continue normalement, après le catch.'],
  [23.5, 'Sans try / catch : l’exception sort de main, le programme s’arrête et affiche la trace, le chemin qu’elle a suivi.'],
], t => {
  let s = titre('Une exception remonte la pile des appels');
  const sansCatch = t >= 23.5;
  const main = sansCatch ? ['saisir(25);', 'System.out.println("La saisie continue.");'] : ['try {', '    saisir(25);', '} catch (IllegalArgumentException e) {', '    System.out.println("refusée : " + e.getMessage());', '}', 'System.out.println("La saisie continue.");'];
  const surM = {};
  if (!sansCatch) {
    if (t < 5) surM[1] = C.jaune;
    if (t >= 14 && t < 19) surM[2] = C.vertClair;
    if (t >= 19 && t < 21) surM[3] = C.vertClair;
    if (t >= 21 && t < 23.5) surM[5] = C.vertClair;
  } else { surM[0] = C.rougeClair; surM[1] = '#e2e8f0'; }
  s += code(24, 52, main, { size: 12, pas: 17, titre: 'main', w: 420, surligne: surM });
  s += code(24, 192, ['void saisir(double v) {', '    verifier(v);', '    notes.add(v);', '}'], { size: 12, pas: 17, titre: 'saisir', w: 420, surligne: { 1: t >= 2 && t < 9 ? C.jaune : null, 2: t >= 9.5 && t < 14 ? C.rougeClair : null } });
  s += code(24, 298, ['void verifier(double v) {', '    if (v < 0 || v > 20)', '        throw new IllegalArgumentException(', '              "note hors de 0..20 : " + v);'], { size: 12, pas: 17, titre: 'verifier', w: 420, surligne: { 2: t >= 5 && t < 9 ? C.rougeClair : null, 3: t >= 5 && t < 9 ? C.rougeClair : null } });
  s += zone(466, 52, 220, 372, 'la pile des appels');
  const etages = [['main', 0, 99], ['saisir(25)', 1.2, 11.5], ['verifier(25)', 2.6, 9.6]];
  const yEtage = k => 340 - k * 100;
  const fini = sansCatch && t >= 26;
  etages.forEach(([n, a, b], k) => {
    const op = Math.min(vu(t, a), 1 - prog(t, b, b + .5)) * (fini ? .3 : 1);
    s += R(486, yEtage(k), 180, 70, { fill: '#ffffff', stroke: k === 0 && t >= 14 && !sansCatch ? C.vert : C.violet, sw: 2, rx: 8, op });
    s += T(576, yEtage(k) + 32, n, { size: 15, mono: true, weight: 700, anchor: 'middle', fill: C.violet, op });
    if (k === 0 && !sansCatch) s += T(576, yEtage(k) + 54, 'try { … } catch', { size: 12, mono: true, anchor: 'middle', fill: C.vert, op });
  });
  let by = null;
  if (!sansCatch && t >= 5.5 && t < 19) {
    by = lerp(lerp(yEtage(2) + 35, yEtage(1) + 35, ease(prog(t, 9, 10.5))), yEtage(0) + 35, ease(prog(t, 11.5, 13)));
  }
  if (sansCatch && t >= 24) by = lerp(yEtage(0) + 35, 80, ease(prog(t, 24, 25.5)));
  if (by !== null) {
    s += `<circle cx="706" cy="${by}" r="16" fill="${C.rouge}"/>`;
    s += T(706, by + 6, '!', { size: 18, weight: 700, fill: '#ffffff', anchor: 'middle' });
    s += T(728, by - 3, 'IllegalArgument-', { size: 12, mono: true, fill: C.rouge });
    s += T(728, by + 13, 'Exception', { size: 12, mono: true, fill: C.rouge });
  }
  s += puce(700, yEtage(1) + 60, 'notes.add(v) sauté', C.rouge, { mono: false, op: entre(t, 10, 14), fond: C.rougeClair });
  s += bandeau(700, 270, 236, 'attrapée par le catch', { op: entre(t, 14.5, 19), fond: C.vertClair, color: C.vert });
  s += code(700, 260, ['refusée : note hors', '  de 0..20 : 25.0', 'La saisie continue.'], { size: 12.5, pas: 19, op: entre(t, 19.5, 23.5), w: 236, opLigne: [1, 1, vu(t, 21)], titre: 'affiché' });
  if (sansCatch) {
    s += code(700, 150, ['Exception in thread "main"', 'IllegalArgumentException:', ' note hors de 0..20 : 25.0', '  at verifier(…)', '  at saisir(…)', '  at main(…)'], { size: 11.5, pas: 18, op: vu(t, 25.8), w: 236, titre: 'la trace', fond: C.rougeClair, couleurs: [C.rouge, C.rouge, C.rouge, C.encre, C.encre, C.encre] });
  }
  return s;
});

// 9. Exception vérifiée : le compilateur veille ---------------------------------------------------------------
scene('n2_verifiee', 26, [
  [0, 'Les exceptions forment une famille. Les filles de RuntimeException sont « non vérifiées » : le compilateur ne dit rien.'],
  [5, 'NoteInvalideException hérite directement de Exception : elle est « vérifiée ». lire doit l’annoncer avec throws.'],
  [9.5, 'Oubli.saisir() appelle lire sans rien prévoir. Le compilateur a vu que l’exception pouvait passer : il refuse.'],
  [14.5, 'Première réponse : la traiter ici, avec try / catch.'],
  [19.5, 'Seconde réponse : la laisser remonter, en l’annonçant à son tour avec throws. C’est l’appelant qui devra la traiter.'],
], t => {
  let s = titre('Exceptions vérifiées : le compilateur veille');
  const n = (x, y, w, nom, c, op = 1) => R(x, y, w, 34, { fill: '#ffffff', stroke: c, sw: 2, rx: 6, op }) + T(x + w / 2, y + 22, nom, { size: 13, mono: true, weight: 700, anchor: 'middle', fill: c, op });
  s += L(119, 140, 190, 90, { color: C.encre }) + L(119, 226, 119, 174, { color: C.doux });
  s += L(355, 140, 240, 90, { color: C.rouge, op: vu(t, 5) });
  s += n(130, 56, 140, 'Exception', C.encre);
  s += n(24, 140, 190, 'RuntimeException', C.doux);
  s += n(24, 226, 220, 'IllegalArgumentException', C.doux);
  s += n(240, 140, 230, 'NoteInvalideException', C.rouge, vu(t, 5));
  s += bulle(24, 280, 220, 'non vérifiées :\nle compilateur ne dit rien', { op: vu(t, 1.5), fond: '#f1f5f9', color: C.doux, size: 13 });
  s += bulle(254, 190, 220, 'vérifiée : catch ou\nthrows obligatoire', { op: vu(t, 5.8), fond: C.rougeClair, color: C.rouge, size: 13 });
  s += code(500, 56, ['static Note lire(String texte)', '        throws NoteInvalideException {', '    …', '}'], { size: 12.5, pas: 19, titre: 'Saisie', w: 436, op: vu(t, 5), surligne: { 1: t >= 6 && t < 9.5 ? C.jaune : null } });
  const etat = t < 14.5 ? 0 : t < 19.5 ? 1 : 2;
  const versions = [
    ['static void saisir() {', '    Note n = Saisie.lire("15");', '}'],
    ['static void saisir() {', '    try {', '        Note n = Saisie.lire("15");', '    } catch (NoteInvalideException e) {', '        System.out.println(e.getMessage());', '    }', '}'],
    ['static void saisir() throws NoteInvalideException {', '    Note n = Saisie.lire("15");', '}'],
  ];
  const sur = etat === 0 ? { 1: t >= 10 ? C.rougeClair : null } : etat === 1 ? { 1: C.vertClair, 3: C.vertClair, 4: C.vertClair, 5: C.vertClair } : { 0: C.vertClair };
  s += code(500, 170, versions[etat], { size: 12.5, pas: 19, titre: 'Oubli', w: 436, op: vu(t, 9.5), surligne: sur });
  s += bulle(500, 340, 436, 'unreported exception NoteInvalideException;\nmust be caught or declared to be thrown', { op: entre(t, 11, 14.5), mono: true, size: 12.5, fond: C.rougeClair, color: C.rouge });
  s += bandeau(500, 340 + (etat === 1 ? 40 : 0), 436, 'accepté : l’exception est traitée ici', { op: entre(t, 15.5, 19.5), fond: C.vertClair, color: C.vert });
  s += bandeau(500, 340, 436, 'accepté : l’appelant devra la traiter', { op: vu(t, 20.5), fond: C.vertClair, color: C.vert });
  return s;
});
