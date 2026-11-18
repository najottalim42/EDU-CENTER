@echo off
chcp 65001 > nul
title EduCRM Pro - O'quv Markazi Tizimini Ishga Tushirish
color 0b

echo ========================================================
echo        🎓 EduCRM Pro - EduPro IT Academy ERP 🎓
echo ========================================================
echo.

cd /d "C:\Users\abdia\.gemini\antigravity\scratch\edupro-crm"

echo [1/3] Node.js tekshirilmoqda...
where node >nul 2>nul
if %errorlevel% neq 0 (
    color 0c
    echo.
    echo [XATOLIK] Kompyuteringizda Node.js o'rnatilmagan!
    echo Iltimos, https://nodejs.org saytidan Node.js (LTS) versiyasini yuklab oling va o'rnating.
    echo O'rnatgandan so'ng, ushbu faylni qayta bosing.
    echo.
    pause
    exit /b
)

echo [OK] Node.js topildi.
echo.

echo [2/3] Kerakli kutubxonalar tekshirilmoqda (npm install)...
if not exist "node_modules\" (
    echo Paketlar birinchi marta o'rnatilmoqda, biroz kuting...
    call npm install
)

echo.
echo [3/3] Server ishga tushirilmoqda (http://localhost:3000)...
echo.
echo ========================================================
echo  Sayt ochilmoqda: http://localhost:3000/login
echo  Iltimos, ushbu qora oynani YOPMANG!
echo ========================================================
echo.

start "" "http://localhost:3000/login"
call npm run dev

pause
