#!/bin/sh
# Démarre Jupyter (JDK 21 + noyau Java) dans Docker et ouvre le notebook 1.  ./lancer.sh stop : arrêter.
cd "$(dirname "$0")" || exit 1
if [ "$1" = "stop" ]; then docker compose -f docker/compose.yaml down; exit; fi
docker info >/dev/null 2>&1 || { echo "Docker ne répond pas : démarrez Docker, puis relancez."; exit 1; }
docker compose -f docker/compose.yaml up -d --build || exit 1
url="http://127.0.0.1:8888/lab/tree/notebooks/01_classes_et_objets.ipynb"
sleep 4
echo "Jupyter : $url"
(command -v xdg-open >/dev/null && xdg-open "$url") || (command -v open >/dev/null && open "$url") || true
