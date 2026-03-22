@echo off
echo.
echo ==========================================
echo     KAM AI -- Quick Setup (Windows)
echo ==========================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo ERROR: Node.js not found. Get it at https://nodejs.org
  pause
  exit /b 1
)
echo [OK] Node.js found

echo.
echo [1/2] Installing server dependencies...
cd server
call npm install
if not exist .env (
  copy .env.example .env
  echo [OK] Created server\.env -- ADD YOUR GEMINI KEY!
)
cd ..

echo.
echo [2/2] Installing client dependencies...
cd client
call npm install
if not exist .env (
  copy .env.example .env
  echo [OK] Created client\.env
)
cd ..

echo.
echo ==========================================
echo           SETUP DONE!
echo ==========================================
echo.
echo NEXT STEPS:
echo  1. Edit server\.env and add your Gemini API key
echo  2. Open a terminal: mongod   (start MongoDB)
echo  3. Open a terminal: cd server ^&^& npm run dev
echo  4. Open a terminal: cd client ^&^& npm run dev
echo  5. Open browser:  http://localhost:5173
echo.
pause
