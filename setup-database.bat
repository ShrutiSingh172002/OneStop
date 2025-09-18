@echo off
echo ========================================
echo OneStop Events - Database Setup Script
echo ========================================
echo.

echo Step 1: Installing PostgreSQL...
echo Please download PostgreSQL from: https://www.postgresql.org/download/windows/
echo Or use winget: winget install PostgreSQL.PostgreSQL
echo.
echo After installation, please:
echo 1. Remember the password you set for 'postgres' user
echo 2. Note the port (usually 5432)
echo 3. Run this script again after PostgreSQL is installed
echo.

pause
echo.

echo Step 2: Setting up database...
echo Please run these commands in PostgreSQL (psql):
echo.
echo CREATE DATABASE onestop_events;
echo CREATE USER onestop_user WITH PASSWORD 'your_password_here';
echo GRANT ALL PRIVILEGES ON DATABASE onestop_events TO onestop_user;
echo.

echo Step 3: Environment setup...
echo Please create backend/.env file with:
echo DATABASE_URL=postgresql://onestop_user:your_password_here@localhost:5432/onestop_events
echo EMAIL_USER=shrutisin175@gmail.com
echo EMAIL_PASS=your_gmail_app_password
echo PORT=8000
echo FRONTEND_URL=http://localhost:3000
echo.

echo Step 4: Install backend dependencies...
cd backend
npm install
echo.

echo Step 5: Start backend server...
echo Run: npm run dev
echo.

pause
