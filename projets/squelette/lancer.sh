#!/bin/sh
# Lance l'application : ./lancer.sh csv | sqlite | fenetre
cd "$(dirname "$0")"
java -cp "bin:lib/*" ecole.Main "$@"
