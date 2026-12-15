# Squelette : gestion des notes d'une école

Une petite application complète, qui sert de **modèle** aux projets. Elle fait ce que les projets demandent :
un menu dans le terminal, l'enregistrement dans des fichiers CSV **ou** dans une base SQLite, et (niveau 3)
une fenêtre Swing. Lisez-la, lancez-la, puis copiez sa structure pour votre propre sujet.

## L'organisation : un paquet par rôle

```
src/ecole/
├── Main.java                  le point d'entrée : choisit le dépôt et l'interface
├── modele/                    LE MÉTIER : ne lit pas le clavier, n'écrit pas de fichier
│   ├── Personne.java          classe abstraite : numéro (la clé) + nom, méthode abstraite fiche()
│   ├── Etudiant.java          extends Personne, implements Comparable : ses notes, sa moyenne
│   ├── Note.java              une matière et une valeur ; refuse une note hors de 0..20
│   ├── Promotion.java         tous les étudiants : inscrire, chercher, noter, classement
│   └── EcoleException.java    l'exception du métier : une demande refusée
├── depot/                     L'ENREGISTREMENT
│   ├── DepotEtudiants.java    l'interface : sauvegarder(promotion), charger()
│   ├── DepotCsv.java          deux fichiers : etudiants.csv, notes.csv
│   ├── DepotSqlite.java       une base : tables etudiant et note
│   └── DepotException.java    un problème d'enregistrement
└── ui/                        LE DIALOGUE AVEC L'UTILISATEUR
    ├── MenuTerminal.java      le menu (Scanner)
    └── FenetreEtudiants.java  la fenêtre (Swing)
```

La règle qui rend tout cela simple : **le modèle ne sait pas comment il est affiché ni enregistré**. Le menu et la
fenêtre utilisent les mêmes classes du modèle ; `DepotCsv` et `DepotSqlite` tiennent le même contrat. Changer de
dépôt ou d'interface ne change qu'une ligne de `Main`.

## Compiler et lancer

Il faut un JDK 21 (voir `INSTALLATION.md` à la racine du dépôt). Dans ce dossier :

| | Windows | Linux, macOS, Docker |
|:--|:--|:--|
| 1. le pilote SQLite (une fois, seulement pour une base) | `telecharger-pilote.bat` | `sh telecharger-pilote.sh` |
| 2. compiler | `compiler.bat` | `sh compiler.sh` |
| 3. lancer avec des fichiers CSV | `lancer.bat csv` | `sh lancer.sh csv` |
| 3. lancer avec SQLite | `lancer.bat sqlite` | `sh lancer.sh sqlite` |
| 3. lancer la fenêtre (SQLite) | `lancer.bat fenetre` | `sh lancer.sh fenetre` |

Les données vont dans `donnees/` : ouvrez `etudiants.csv` avec un éditeur de texte, et `ecole.db` avec
[DB Browser for SQLite](https://sqlitebrowser.org/) pour voir les tables.

`telecharger-pilote` récupère trois fichiers `.jar` sur Maven Central, dans `lib/` :
`sqlite-jdbc-3.55.0.0.jar` (le pilote), `slf4j-api-1.7.36.jar` et `slf4j-nop-1.7.36.jar` (la journalisation
dont le pilote a besoin, rendue silencieuse). Sans connexion, téléchargez-les à la main aux mêmes adresses.

## Une session dans le terminal

```
=== Gestion des notes : 0 étudiant(s) chargé(s) ===
1. Inscrire un étudiant
2. Ajouter une note
3. Afficher un bulletin
4. Classement
5. Enregistrer
0. Enregistrer et quitter
Votre choix : 1
Nom : Yassine
Inscrit : n° 1  Yassine       0 note(s), moyenne 0.00
...
Votre choix : 2
Numéro de l'étudiant : 1
Matière : maths
Note sur 20 : 25
Refusé : note hors de 0..20 : 25.0
...
Votre choix : 3
Numéro de l'étudiant : 1
Bulletin de Yassine
  maths        12.00
  chimie        9.50
  moyenne      10.75
```

Une saisie fausse ne fait jamais tomber le programme : le menu affiche la raison du refus et continue.

## La fenêtre

![La fenêtre Swing du squelette](fenetre.png)

Fermer la fenêtre enregistre, comme le choix 0 du menu.
