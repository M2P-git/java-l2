@echo off
rem Télécharge dans lib\ le pilote SQLite et la bibliothèque de journalisation dont il a besoin.
rem À faire une seule fois. Seuls les projets avec une base de données en ont besoin.
cd /d "%~dp0"
if not exist lib mkdir lib
set MAVEN=https://repo1.maven.org/maven2
curl -fsSL -o lib\sqlite-jdbc-3.55.0.0.jar %MAVEN%/org/xerial/sqlite-jdbc/3.55.0.0/sqlite-jdbc-3.55.0.0.jar || goto erreur
curl -fsSL -o lib\slf4j-api-1.7.36.jar %MAVEN%/org/slf4j/slf4j-api/1.7.36/slf4j-api-1.7.36.jar || goto erreur
curl -fsSL -o lib\slf4j-nop-1.7.36.jar %MAVEN%/org/slf4j/slf4j-nop/1.7.36/slf4j-nop-1.7.36.jar || goto erreur
dir lib
exit /b 0
:erreur
echo Le téléchargement a échoué : vérifiez la connexion.
exit /b 1
