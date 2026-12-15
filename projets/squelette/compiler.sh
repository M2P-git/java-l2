#!/bin/sh
# Compile tous les fichiers de src/ dans bin/.
set -e
cd "$(dirname "$0")"
rm -rf bin
find src -name "*.java" > sources.txt
javac -encoding UTF-8 -d bin -cp "lib/*" @sources.txt
rm sources.txt
echo "Compilation réussie : classes dans bin/"
