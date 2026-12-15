@echo off
rem Démarre Jupyter (JDK 21 + noyau Java) dans Docker et ouvre le notebook 1 dans le navigateur.
rem   lancer.bat         démarrer
rem   lancer.bat stop    arrêter
cd /d "%~dp0"
if /i "%1"=="stop" (
  docker compose -f docker\compose.yaml down
  exit /b
)
docker info >nul 2>&1 || (
  echo Docker ne repond pas : demarrez Docker Desktop, puis relancez lancer.bat.
  exit /b 1
)
docker compose -f docker\compose.yaml up -d --build || exit /b 1
echo Jupyter demarre sur http://127.0.0.1:8888 ...
timeout /t 4 /nobreak >nul
start "" "http://127.0.0.1:8888/lab/tree/notebooks/01_classes_et_objets.ipynb"
