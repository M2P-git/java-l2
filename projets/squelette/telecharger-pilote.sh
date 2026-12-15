#!/bin/sh
# Télécharge dans lib/ le pilote SQLite (sqlite-jdbc) et la bibliothèque de journalisation dont il a besoin.
# À faire une seule fois. Seuls les projets avec une base de données en ont besoin.
set -e
cd "$(dirname "$0")"
mkdir -p lib
MAVEN=https://repo1.maven.org/maven2
curl -fsSL -o lib/sqlite-jdbc-3.55.0.0.jar $MAVEN/org/xerial/sqlite-jdbc/3.55.0.0/sqlite-jdbc-3.55.0.0.jar
curl -fsSL -o lib/slf4j-api-1.7.36.jar     $MAVEN/org/slf4j/slf4j-api/1.7.36/slf4j-api-1.7.36.jar
curl -fsSL -o lib/slf4j-nop-1.7.36.jar     $MAVEN/org/slf4j/slf4j-nop/1.7.36/slf4j-nop-1.7.36.jar
ls -l lib
