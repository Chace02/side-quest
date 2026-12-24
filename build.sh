#!/bin/bash
# Gathers just the files the website needs, for Firebase Hosting.
set -e
cd "$(dirname "$0")"
rm -rf public && mkdir public
cp index.html config.js peerjs.min.js sw.js manifest.webmanifest *.png *.woff2 public/
echo "Built public/ with $(find public -type f | wc -l) files"
