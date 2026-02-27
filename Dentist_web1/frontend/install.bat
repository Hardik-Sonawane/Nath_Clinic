@echo off
echo Starting npm install... > install_log.txt
npm install >> install_log.txt 2>&1
echo Exit code: %ERRORLEVEL% >> install_log.txt
echo npm install finished >> install_log.txt
