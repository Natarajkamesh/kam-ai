#!/bin/bash

echo ""
echo "╔═══════════════════════════════════════╗"
echo "║     KAM AI — Quick Setup Script       ║"
echo "╚═══════════════════════════════════════╝"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js not found. Install from https://nodejs.org"
  exit 1
fi
echo "✅ Node.js $(node -v) found"

# Server setup
echo ""
echo "📦 Installing server dependencies..."
cd server
npm install
if [ ! -f .env ]; then
  cp .env.example .env
  echo "✅ Created server/.env — EDIT IT and add your Gemini API key!"
else
  echo "ℹ️  server/.env already exists"
fi
cd ..

# Client setup
echo ""
echo "📦 Installing client dependencies..."
cd client
npm install
if [ ! -f .env ]; then
  cp .env.example .env
  echo "✅ Created client/.env"
else
  echo "ℹ️  client/.env already exists"
fi
cd ..

echo ""
echo "╔═══════════════════════════════════════╗"
echo "║           SETUP COMPLETE! 🚀          ║"
echo "╠═══════════════════════════════════════╣"
echo "║  1. Edit server/.env (add Gemini key) ║"
echo "║  2. Run MongoDB: mongod               ║"
echo "║  3. Terminal 1: cd server && npm dev  ║"
echo "║  4. Terminal 2: cd client && npm dev  ║"
echo "║  5. Open: http://localhost:5173       ║"
echo "╚═══════════════════════════════════════╝"
echo ""
