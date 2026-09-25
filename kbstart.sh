#!/usr/bin/env bash

# EduRAG KB Extractor Workstation Startup Script
# Pure Frontend Standalone Mode (No Backend Required)

set -e

echo "=================================================="
echo "    EduRAG KB Extractor Workstation (Frontend)    "
echo "=================================================="
echo ""

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$DIR"

# Ensure dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "[+] Installing project dependencies via npm..."
    npm install
fi

# Use port 3001 for the dedicated KB extractor (keeps port 3000 free for main app)
PORT=3001

echo "[+] Starting Dedicated KB Extractor on http://localhost:${PORT}/extractor.html ..."
echo "[+] Pure Frontend Mode: Standalone simulation engine & sample datasets active."
echo "[+] Zero backend required (No Ollama or Python service needed)."
echo ""

# Launch Vite dev server specifically on port 3001 opening /extractor.html
exec npx vite --port $PORT --open /extractor.html --host 0.0.0.0
