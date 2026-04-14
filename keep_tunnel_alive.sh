#!/usr/bin/env bash

set -u

WORKDIR="/Users/sheikarzuman/Documents/anu bday/anu"
LOG_FILE="$WORKDIR/tunnel.log"
URL_FILE="$WORKDIR/public_url.txt"

mkdir -p "$WORKDIR"
touch "$LOG_FILE"

echo "[$(date '+%Y-%m-%d %H:%M:%S')] tunnel supervisor started" >> "$LOG_FILE"

while true; do
  ssh \
    -o ExitOnForwardFailure=yes \
    -o StrictHostKeyChecking=no \
    -o ServerAliveInterval=30 \
    -R 80:localhost:8000 \
    nokey@localhost.run 2>&1 | while IFS= read -r line; do
      printf '%s\n' "$line" >> "$LOG_FILE"

      if [[ "$line" =~ https://([a-zA-Z0-9.-]+\.lhr\.life) ]]; then
        printf 'https://%s\n' "${BASH_REMATCH[1]}" > "$URL_FILE"
      fi
    done

  echo "[$(date '+%Y-%m-%d %H:%M:%S')] tunnel disconnected, reconnecting in 3s" >> "$LOG_FILE"
  sleep 3
done
