#!/usr/bin/env bash

# EduRAG Frontend Workspace Startup Script
# Smart India Hackathon (SIH)

set -e

echo "=================================================="
echo "      EduRAG Frontend Workspace (Vite + React)    "
echo "=================================================="
echo ""

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$DIR"

# Ensure dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "[+] Installing project dependencies via npm..."
    npm install
fi

echo "[+] Starting EduRAG Frontend Server on http://localhost:3000 ..."
echo "[+] Network access available on your local IP"
echo ""

# Launch Vite dev server in foreground
exec npm run dev
