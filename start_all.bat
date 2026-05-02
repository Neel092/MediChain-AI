@echo off
echo 🚀 Starting MediChain AI (Frontend + Backend)...

start powershell -NoExit -Command "npm run dev"
start powershell -NoExit -Command "cd backend; npm run dev"

echo ✅ Both services are starting.
echo 📱 Frontend: http://localhost:3000
echo 🔌 Backend: http://localhost:5001
