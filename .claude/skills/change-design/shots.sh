#!/bin/sh
# Builds the site and renders it at desktop, phone and print size into shots/.
# Uses a fresh Chromium in Docker, so nothing gets installed on this machine.
set -eu
cd "$(git rev-parse --show-toplevel)"
node build.mjs
rm -rf shots
mkdir shots
docker run --rm -v "$PWD:/work" mcr.microsoft.com/playwright:v1.64.1-jammy sh -c '
  npm install --silent --prefix /tmp/pw playwright@1.64.1
  shot="/tmp/pw/node_modules/.bin/playwright screenshot --full-page --wait-for-timeout=1500"
  page=file:///work/dist/index.html
  $shot --viewport-size=1440,900 $page /work/shots/desktop.png &
  $shot --viewport-size=390,844 $page /work/shots/phone.png &
  /tmp/pw/node_modules/.bin/playwright pdf --paper-format=A4 $page /work/shots/print.pdf &
  wait' > /dev/null
ls shots/desktop.png shots/phone.png shots/print.pdf
