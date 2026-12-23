#!/bin/sh
# 公開前に実行する。中身が変わったファイルの番号を変え、ブラウザに残った古いファイルが使われるのを防ぐ
set -eu
cd "$(dirname "$0")"
h() { sha256sum "$1" | cut -c1-8; }
sed -i -E "s/places\.json(\?v=[0-9a-f]+)?'/places.json?v=$(h places.json)'/" app.js
sed -i -E "s/\"style\.css(\?v=[0-9a-f]+)?\"/\"style.css?v=$(h style.css)\"/; s/\"app\.js(\?v=[0-9a-f]+)?\"/\"app.js?v=$(h app.js)\"/" index.html
