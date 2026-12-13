#!/bin/bash
set -e
echo "===== Workspace ====="
pwd
ls -la
echo "===== Build Docker image ====="
docker build -t netflix-page:$BUILD_NUMBER .
docker tag netflix-page:$BUILD_NUMBER netflix-page:latest
echo "===== Run tests inside container ====="
docker run --rm netflix-page:latest npm test
echo "===== Stop old container ====="
docker rm -f netflix || true
echo "===== Run Netflix container ====="
docker run -d --name netflix -p 8000:8000 --restart unless-stopped netflix-page:latest
echo "===== Verify ====="
sleep 5
docker ps
docker logs netflix
curl -f http://localhost:8000/health
echo "Netflix is live on port 8000"
