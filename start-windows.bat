@echo off
cd /d "%~dp0"
echo.
echo  Beautiful Wooden Temple Vale - local server
echo  (pehli baar 1-2 minute lagte hain)
echo.
if not exist node_modules (call npm install)
set ADMIN_PASSWORD=admin123
start "" http://localhost:3000
echo  Dukaan: http://localhost:3000    Admin: http://localhost:3000/admin   Password: admin123
echo  Band karne ke liye ye window band kar dein.
node server.js
pause
