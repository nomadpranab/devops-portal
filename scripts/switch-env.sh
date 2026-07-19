#!/bin/bash
set -e

CURRENT=$1  # blue or green
TARGET=$2   # blue or green

if [ -z "$CURRENT" ] || [ -z "$TARGET" ]; then
  echo "Usage: ./switch-env.sh <current> <target>"
  echo "Example: ./switch-env.sh blue green"
  exit 1
fi

echo ">>> Starting $TARGET stack..."
docker compose -f /root/devops-portal/docker/docker-compose.${TARGET}.yml up -d

echo ">>> Waiting for $TARGET to be healthy..."
sleep 10

# Health check
HEALTH=$(curl -s -o /dev/null -w "%{http_code}" http://localhost/healthz)
if [ "$HEALTH" != "200" ]; then
  echo ">>> Health check failed. Aborting switch."
  docker compose -f /root/devops-portal/docker/docker-compose.${TARGET}.yml down
  exit 1
fi

echo ">>> Switching Nginx to $TARGET..."
sed -i "s/server frontend-${CURRENT}/server frontend-${TARGET}/g" /root/devops-portal/docker/nginx/nginx.conf
sed -i "s/server backend-${CURRENT}/server backend-${TARGET}/g" /root/devops-portal/docker/nginx/nginx.conf

echo ">>> Reloading Nginx..."
docker exec nginx nginx -s reload

echo ">>> Stopping $CURRENT stack..."
docker compose -f /root/devops-portal/docker/docker-compose.${CURRENT}.yml down

echo ">>> Updating active stack in backend env..."
sed -i "s/ACTIVE_STACK=.*/ACTIVE_STACK=${TARGET}/" /root/devops-portal/backend/.env

echo ">>> Done. Active stack: $TARGET"
