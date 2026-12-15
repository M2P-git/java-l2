# Installation

Il y a deux façons d'exécuter les notebooks :

* **avec Docker** : c'est la plus simple. On installe un seul logiciel, et tout le reste (Java 21, Jupyter, le
  noyau Java) est préparé automatiquement, identique pour tout le monde ;
* **sur son poste, sans Docker** : on installe soi-même Java, Python, JupyterLab et le noyau Java.

Les **projets**, eux, se font sur votre poste avec le JDK 21 (partie 4).

---

## 1. Récupérer le dépôt

**Avec git** (recommandé : `git pull` récupère ensuite les mises à jour) :

```sh
git clone https://github.com/M2P-git/java-l2.git
cd java-l2
```

**Sans git** : sur <https://github.com/M2P-git/java-l2>, bouton vert **Code → Download ZIP**, puis
décompressez le fichier (clic droit → *Extraire tout* sous Windows). Travaillez dans le dossier décompressé, pas
dans le ZIP.

> Évitez un dossier synchronisé (OneDrive, Google Drive…) : un dossier simple comme `C:\cours\java-l2` ou
> `~/cours/java-l2` évite bien des soucis.

---

## 2. Avec Docker (recommandé)

### Installer Docker Desktop

1. Téléchargez **Docker Desktop** : <https://www.docker.com/products/docker-desktop/> (Windows, macOS, Linux).
2. Installez-le. Sous Windows, acceptez l'installation de **WSL 2** s'il la propose, puis redémarrez l'ordinateur.
3. Lancez Docker Desktop et attendez qu'il indique qu'il est démarré (*Engine running*). Il doit rester ouvert
   pendant que vous travaillez.

Pour vérifier, dans un terminal :

```sh
docker --version
docker compose version
```

### Lancer Jupyter

Dans le dossier du dépôt :

* **Windows** : double-cliquez sur `lancer.bat` (ou tapez `.\lancer.bat` dans PowerShell) ;
* **macOS, Linux** : `./lancer.sh` dans un terminal (si besoin, `chmod +x lancer.sh` d'abord).

La **première fois**, Docker construit la machine : il télécharge Java 21, Jupyter et le noyau Java. Comptez 5 à
10 minutes et une connexion internet. Les fois suivantes, le démarrage prend quelques secondes.

Jupyter s'ouvre alors dans le navigateur, sur le notebook 1 : <http://127.0.0.1:8888>. Si la page ne s'ouvre pas
toute seule, ouvrez cette adresse vous-même (attendez quelques secondes si elle ne répond pas encore).

Vos modifications sont enregistrées **dans le dossier du dépôt**, sur votre ordinateur : rien n'est perdu quand on
arrête la machine.

### Arrêter

* Windows : `lancer.bat stop` ;
* macOS, Linux : `./lancer.sh stop`.

### Les mêmes commandes, sans les scripts

Depuis le dossier du dépôt (PowerShell, ou un terminal sous macOS et Linux) :

```sh
docker compose -f docker/compose.yaml up -d --build     # démarrer (construit la machine la première fois)
docker compose -f docker/compose.yaml logs -f           # voir ce qui se passe (Ctrl + C pour sortir)
docker compose -f docker/compose.yaml down              # arrêter
```

---

## 3. Sur son poste, sans Docker

### Ce qu'il faut installer

| Outil | Version | Où le trouver |
|:--|:--|:--|
| JDK (Temurin) | 21 | <https://adoptium.net> : choisissez *Temurin 21 (LTS)* et, sous Windows, cochez *Set JAVA_HOME* et *Add to PATH* |
| Python | 3.10 ou plus | <https://www.python.org/downloads/> : sous Windows, cochez *Add python.exe to PATH* |
| JupyterLab | 4 | avec `pip`, ci-dessous |
| JJava | 1.0-a8 | le noyau Java de Jupyter : <https://github.com/dflib/jjava/releases/tag/1.0-a8> |

Vérifiez dans un **nouveau** terminal :

```sh
java -version        # doit afficher 21
python --version     # 3.10 ou plus (sous macOS, Linux : python3 --version)
```

### Installer JupyterLab

**Windows (PowerShell)** :

```powershell
python -m pip install --user jupyterlab
```

**macOS, Linux** :

```sh
python3 -m pip install --user jupyterlab
```

(Si votre système refuse `pip install --user`, créez d'abord un environnement : `python3 -m venv ~/.venv-jupyter`,
puis `~/.venv-jupyter/bin/pip install jupyterlab`, et utilisez `~/.venv-jupyter/bin/jupyter` dans la suite.)

### Installer le noyau Java (JJava)

1. Sur la page <https://github.com/dflib/jjava/releases/tag/1.0-a8>, téléchargez
   `jjava-1.0-a8-kernelspec.zip`.
2. Décompressez-le dans un dossier nommé `jjava`.
3. Dans un terminal ouvert **à côté** de ce dossier :

   ```sh
   jupyter kernelspec install jjava --name=java --user
   jupyter kernelspec list
   ```

   La liste doit contenir `java`. (Si la commande `jupyter` est introuvable sous Windows, remplacez-la par
   `python -m jupyter`.)

Le noyau lance la commande `java` : le JDK 21 doit être dans le `PATH` (c'est le cas si `java -version` répond 21).

### Ouvrir les notebooks

**Avec JupyterLab** : dans le dossier du dépôt, lancez Jupyter en lui indiquant le fichier des outils des
animations (`animations/outils.jshell`) : le noyau Java le chargera à chaque démarrage, et la fonction `animer`
sera toujours disponible.

Windows (PowerShell) :

```powershell
$env:JJAVA_STARTUP_SCRIPTS_PATH = "$PWD\animations\outils.jshell"; jupyter lab
```

macOS, Linux :

```sh
JJAVA_STARTUP_SCRIPTS_PATH="$PWD/animations/outils.jshell" jupyter lab
```

Si vous lancez Jupyter autrement (sans cette variable), exécutez au début de chaque notebook la cellule **repliée**
(on n'en voit que la première ligne, suivie de `⋯`) : elle définit les mêmes outils.

Ouvrez ensuite `notebooks/01_classes_et_objets.ipynb`. Si on vous demande un noyau, choisissez **Java (jjava)**.

**Avec VS Code** : installez les extensions *Jupyter* et *Extension Pack for Java*, ouvrez le **dossier** du dépôt
(*Fichier → Ouvrir le dossier*), puis un notebook ; en haut à droite, *Select Kernel → Jupyter Kernel →
Java (jjava)*. Les animations sont faites pour JupyterLab : si l'une d'elles ne s'affiche pas dans VS Code,
ouvrez le notebook dans JupyterLab.

---

## 4. Pour les projets

Les projets sont de vrais programmes Java, qui se compilent et se lancent **hors de Jupyter**, sur votre poste.

| Outil | Pour quoi faire |
|:--|:--|
| **JDK 21** (voir partie 3) | indispensable : `javac` compile, `java` lance |
| VS Code + *Extension Pack for Java*, ou IntelliJ IDEA Community | écrire le code |
| le pilote **sqlite-jdbc** | parler à une base SQLite : `telecharger-pilote.bat` (ou `.sh`) du squelette le met dans `lib/` |
| [DB Browser for SQLite](https://sqlitebrowser.org/) | voir les tables de la base, essayer des requêtes SQL |

Le squelette (`projets/squelette/`) explique tout dans son `README.md`. Dans son dossier :

```sh
telecharger-pilote.bat     # une fois (macOS, Linux : ./telecharger-pilote.sh)
compiler.bat               # ./compiler.sh
lancer.bat                 # ./lancer.sh
```

**Swing** (les fenêtres du niveau 3) est livré avec le JDK : rien à installer. Une fenêtre ne peut pas s'ouvrir
dans la machine Docker, qui n'a pas d'écran : lancez les projets à fenêtre sur votre poste.

---

## 5. Vérifier que tout fonctionne

1. Ouvrez `notebooks/01_classes_et_objets.ipynb`.
2. Exécutez la cellule « Vérifions que Java répond » : elle doit afficher `Java 21… est prêt.`
3. Descendez jusqu'à la première animation (🎬), exécutez sa cellule `animer(...)`, puis cliquez sur **▶ Lecture**.

Si ces trois étapes marchent, vous êtes prêt.

---

## 6. Problèmes fréquents

| Ce que l'on voit | Que faire |
|:--|:--|
| `Docker ne répond pas`, ou `error during connect` | Docker Desktop n'est pas démarré : lancez-le, attendez *Engine running*, recommencez. |
| `port is already allocated` (port 8888) | un autre Jupyter tourne déjà : fermez-le, ou arrêtez l'ancienne machine (`lancer.bat stop`). |
| La page <http://127.0.0.1:8888> ne répond pas | attendez quelques secondes après le lancement ; la première fois, la construction peut être longue. |
| Une cellule `animer(...)` donne `cannot find symbol` | sans Docker : lancez Jupyter comme indiqué en partie 3 (avec `JJAVA_STARTUP_SCRIPTS_PATH`), ou exécutez la cellule repliée du début du notebook. Avec Docker : arrêtez puis relancez (`lancer.bat stop`, puis `lancer.bat`). |
| `Dossier animations/ introuvable` | le notebook a été ouvert hors du dépôt : ouvrez-le depuis le dossier du dépôt, sans le déplacer. |
| L'animation reste blanche | rechargez la page (F5), puis réexécutez la cellule `animer(...)`. |
| Le notebook 3 échoue sur `%maven` | il télécharge le pilote SQLite : il faut une connexion internet la première fois. |
| `lancer.sh: Permission denied` | `chmod +x lancer.sh`, puis relancez. |
| Le noyau `Java (jjava)` n'apparaît pas (sans Docker) | `jupyter kernelspec list` doit montrer `java` ; sinon, refaites l'installation du noyau (partie 3). |
| Des cellules échouent alors qu'elles ne sont pas marquées ⚠️ | exécutez les cellules **dans l'ordre** depuis le début : menu *Kernel → Restart Kernel and Run All Cells*. |
