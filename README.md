# Java L2 : la programmation orientée objet en notebooks

Des notebooks Jupyter **en Java** pour apprendre la programmation orientée objet, pas à pas :

1. **Classes et objets** : du texte d'un besoin aux classes, `new` et le constructeur, `this`, les références,
   `private` et `public`.
2. **Héritage, interfaces, exceptions** : `static`, `extends` et `super`, les niveaux d'accès, `toString` et
   `equals`, `abstract` et le polymorphisme, les interfaces, les exceptions.
3. **Terminal, fichiers, base de données** : un menu au clavier, des fichiers CSV, une base SQLite avec JDBC.
   C'est la préparation directe des projets.

Ce qui ne se voit pas en lisant le code (ce que fait `new` dans la mémoire, ce que désigne `this`, comment une
exception remonte…) est montré par des **animations**, jouées directement dans le notebook : lecture, pause à
chaque étape, retour en arrière.

## Démarrer

1. Récupérez le dépôt : `git clone https://github.com/M2P-git/java-l2.git`, ou, sur GitHub, le bouton vert
   **Code → Download ZIP** (puis décompressez).
2. Installez **Docker Desktop** et démarrez-le.
3. Dans le dossier du dépôt, lancez `lancer.bat` (Windows, double-clic) ou `./lancer.sh` (macOS, Linux).

Jupyter s'ouvre dans le navigateur, sur le notebook 1. Tout est expliqué, avec les autres façons de faire (sans
Docker, avec VS Code) et les problèmes fréquents, dans **[INSTALLATION.md](INSTALLATION.md)**.

## Contenu

| | Contenu | Animations |
|:--|:--|:--|
| [Notebook 1 : classes et objets](notebooks/01_classes_et_objets.ipynb) | données « à plat », du texte aux concepts, la classe, `new` et le constructeur, un objet dans un objet, `ArrayList`, appeler une méthode, `this`, les références, `private`/`public`, une petite base d'étudiants | 11 |
| [Notebook 2 : héritage, interfaces, exceptions](notebooks/02_heritage_interfaces_exceptions.ipynb) | `static`, `extends`/`super`, `protected` et les paquets, `toString`/`equals` et `@Override`, `abstract` et polymorphisme, `Comparable`, une interface à nous, exceptions | 9 |
| [Notebook 3 : terminal, fichiers, base de données](notebooks/03_terminal_fichiers_base_de_donnees.ipynb) | `Scanner` et un menu robuste, fichiers CSV, JDBC et SQLite, l'injection SQL, une interface et deux façons d'enregistrer, du notebook au projet | 6 |
| [Sujets de projets (PDF)](projets/projets.pdf) | 15 sujets en trois niveaux (terminal + CSV, terminal + SQLite, fenêtre Swing + SQLite), contraintes, barème, aide-mémoire | |
| [Squelette de projet](projets/squelette/README.md) | une application complète à copier pour démarrer : modèle, enregistrement CSV et SQLite, menu, fenêtre | |

## Comment travailler

* Ouvrez un notebook et exécutez les cellules **dans l'ordre** : **Maj + Entrée** exécute la cellule et passe à la
  suivante.
* Une animation s'affiche en exécutant sa cellule `animer("…");`, à tout moment, même sans avoir exécuté ce qui
  précède. (Sans Docker, voir [INSTALLATION.md](INSTALLATION.md) : il y a une étape de plus.)
* Une animation se joue sous sa cellule : **▶ Lecture**. Elle s'arrête à la fin de chaque étape, le temps de lire
  la légende ; **◀ ▶** passent d'une étape à l'autre ; le curseur permet de revenir en arrière.
* 📘 annonce une **définition** : chaque terme (classe, encapsulation, polymorphisme, interface…) est défini au
  moment où il apparaît : ce que c'est, comment on l'écrit en Java, à quoi ça sert. Le **lexique**, à la fin de
  chaque notebook, les reprend en une phrase.
* ⚠️ annonce une cellule qui **doit** échouer : elle montre une erreur que l'on veut voir.
* ✏️ annonce un exercice. Écrivez votre réponse dans la cellule et exécutez-la. Les solutions sont dans
  **`notebooks/annexes/`** : les mêmes notebooks, exercices résolus. Cherchez d'abord, comparez ensuite.
* Vos modifications sont enregistrées dans le dossier du dépôt (**Ctrl + S**). Pour garder une version propre
  d'un notebook, dupliquez-le d'abord (clic droit sur le fichier → *Duplicate*).

## Organisation du dépôt

```
notebooks/      les trois notebooks ; annexes/ : les mêmes, exercices résolus
animations/     les animations des notebooks (le lecteur et les scènes, en JavaScript)
demo-acces/     un petit projet en deux paquets, compilé par le notebook 2 (protected et l'accès de paquet)
projets/        projets.pdf : les sujets ; squelette/ : l'application modèle
docker/         la machine Jupyter : JDK 21, JupyterLab, noyau Java (JJava)
lancer.bat      démarre Jupyter dans Docker (Windows) ; lancer.sh : la même chose sous macOS et Linux
```

## Une particularité à connaître

Le noyau Java de Jupyter s'appuie sur **JShell**, l'interpréteur fourni avec le JDK. On y écrit des instructions
directement, sans `public static void main`, et une classe redéfinie remplace la précédente. JShell ne connaît pas
les **paquets** : c'est pourquoi `protected` et l'accès de paquet sont montrés avec le petit projet `demo-acces/`.
Les projets, eux, sont de vrais programmes Java, avec des paquets et un `main` : le notebook 3 explique le passage.
