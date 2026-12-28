@echo off
title Friendlystay Public Subdomain Tunnel
echo ===================================================================
echo     Launching Friendlystay Public Subdomain Tunnel
echo     URL: https://friendlystay-havens.loca.lt
echo ===================================================================
echo When prompted in the browser for the "Tunnel Password", enter your IP:
curl -s https://localtunnel.me/mytunnelpassword
echo.
echo ===================================================================
set PATH=C:\Users\Dell\AppData\Local\Microsoft\WinGet\Packages\OpenJS.NodeJS.LTS_Microsoft.Winget.Source_8wekyb3d8bbwe\node-v24.20.0-win-x64;%PATH%
cd /d "c:\Users\Dell\realestate website"
npx.cmd localtunnel --port 5173 --subdomain friendlystay-havens
pause
