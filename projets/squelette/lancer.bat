@echo off
rem Lance lapplication : lancer.bat csv ^| sqlite ^| fenetre
chcp 65001 > nul
cd /d "%~dp0"
java -Dstdout.encoding=UTF-8 -cp "bin;lib/*" ecole.Main %*
