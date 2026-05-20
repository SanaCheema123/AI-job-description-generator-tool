#!/bin/bash

echo ""
echo "  ╔═══════════════════════════════════════════╗"
echo "  ║     AIVONEX — JD Generator Startup        ║"
echo "  ╚═══════════════════════════════════════════╝"
echo ""

# Start backend
echo "  → Starting FastAPI backend on :8000..."
cd backend
source venv/bin/activate 2>/dev/null || python -m venv venv && source venv/bin/activate
pip install -r requirements.txt -q
uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!
cd ..

# Wait for backend
sleep 3

# Start frontend
echo "  → Starting React frontend on :5173..."
cd frontend
npm install -q
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "  ✅ App running at: http://localhost:5173"
echo "  ✅ API docs at:    http://localhost:8000/docs"
echo ""
echo "  Press Ctrl+C to stop all services"
echo ""

# Wait and cleanup
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; echo 'Stopped.'" EXIT
wait
