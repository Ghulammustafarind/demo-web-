#!/bin/bash
while true; do
    echo "Starting server..."
    node server/server.js
    echo "Server crashed with exit code $?. Respawning.." >&2
    sleep 1
done
