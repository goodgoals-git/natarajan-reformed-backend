#!/bin/bash

# 1. Start the internal Python FastAPI worker on local loopback port 5000 in the background (&)
echo "⚡ Launching Python computational engine on internal port 5000..."
cd /home/user/app/python-worker
python -m uvicorn app.main:app --host 127.0.0.1 --port 5000 &

# 2. Wait a moment to ensure Python is up and responsive
sleep 3

# 3. Start the Node.js Express Gateway on the mandatory public Hugging Face port 7860
echo "🚀 Launching Node.js Express gateway on public port 7860..."
cd /home/user/app/node-gateway
node src/server.js