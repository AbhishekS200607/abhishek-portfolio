@echo off
echo ========================================
echo   Firebase Deployment - Public Folder Only
echo ========================================
echo.
echo Make sure you've run 'firebase login' first!
echo.
pause
echo Deploying public folder to Firebase...
firebase deploy --only hosting
echo.
echo ========================================
echo   Deployment Complete!
echo ========================================
pause