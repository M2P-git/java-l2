@echo off
rem Compile tous les fichiers de src\ dans bin\.
chcp 65001 > nul
cd /d "%~dp0"
if exist bin rmdir /s /q bin
dir /s /b src\*.java > sources.txt
javac -encoding UTF-8 -d bin -cp "lib/*" @sources.txt
if errorlevel 1 (del sources.txt & exit /b 1)
del sources.txt
echo Compilation réussie : classes dans bin\
