#!/bin/sh
# 公開前に実行する。中身が変わったファイルの番号を変え、ブラウザに残った古いファイルが使われるのを防ぐ
set -eu
cd "$(dirname "$0")"
# 写真の基準（README）を満たす記録がそろっているか確かめる
python3 - <<'P'
import hashlib, json, os, sys
places = json.load(open("places.json"))
bad = [p["name"] for p in places if "img" in p and not (all(p["img"].get(k) for k in ("f", "cap", "why", "by", "lic", "licUrl", "url")) and os.path.exists(p["img"]["f"]))]
if bad:
    sys.exit("写真の記録が足りない場所: " + "、".join(bad))
for p in places:
    if "img" in p:
        p["img"]["v"] = hashlib.sha256(open(p["img"]["f"], "rb").read()).hexdigest()[:8]
with open("places.json", "w") as f:
    f.write("[\n" + ",\n".join(json.dumps(p, ensure_ascii=False, separators=(",", ":")) for p in places) + "\n]\n")
P
h() { sha256sum "$1" | cut -c1-8; }
sed -i -E "s/places\.json(\?v=[0-9a-f]+)?'/places.json?v=$(h places.json)'/" app.js
sed -i -E "s/\"style\.css(\?v=[0-9a-f]+)?\"/\"style.css?v=$(h style.css)\"/; s/\"app\.js(\?v=[0-9a-f]+)?\"/\"app.js?v=$(h app.js)\"/" index.html
