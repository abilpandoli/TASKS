@echo off
REM Backend setup script for Windows

cd /d "%~dp0"

REM Install backend dependencies
echo Installing backend dependencies...
call npm install

REM Setup database
echo Setting up database...
call npm run setup-db

REM Install frontend dependencies
cd client
echo Installing frontend dependencies...
call npm install

echo.
echo Setup complete!
echo.
echo To run the application:
echo Terminal 1 (Backend): cd "%~dp0" ^&^& npm run dev
echo Terminal 2 (Frontend): cd "%~dp0client" ^&^& npm run dev
