# Démonstration des niveaux d'accès

Deux paquets, quatre classes. Chaque ligne marquée ✘ est refusée par le compilateur. Le notebook 2 compile ce
dossier et affiche les erreurs ; on peut aussi le faire à la main :

```sh
javac -d /tmp/demo-acces src/ecole/*.java src/examens/*.java
```

Résultat attendu : 5 erreurs, exactement sur les 5 lignes marquées ✘.
