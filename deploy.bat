@echo off
echo Deploying to Firebase...
firebase deploy --only hosting
echo Deployment complete!
pause