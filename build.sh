#!/bin/bash
# Gathers just the files the website needs, for Firebase Hosting.
set -e
cd "$(dirname "$0")"
mkdir -p public/models
cp index.html app.js part-net.js part-chunk.js config.js sw.js manifest.webmanifest *.png head-600.woff2 body-400.woff2 body-700.woff2 public/
cp models/*.glb public/models/
echo "Built public/ with $(find public -type f | wc -l) files"
