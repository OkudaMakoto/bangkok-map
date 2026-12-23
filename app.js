{
const $ = id => document.getElementById(id);
const CATS = ['飲食', '買い物', '観光', 'ホテル'];
const COLORS = ['#c5221f', '#1a63c4', '#18794a', '#8430ce'];
// Material Icons（Apache License 2.0）の図形
const ICONS = [
  'M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z',
  'M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3zm0 10c-2.76 0-5-2.24-5-5h2c0 1.66 1.34 3 3 3s3-1.34 3-3h2c0 2.76-2.24 5-5 5z',
  'M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z',
  'M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z',
];
// 絞り込みの項目。同じ項目の中は「どれか」、項目どうしは「すべて」に合うものを出す
const GROUPS = [
  { key: 'area', title: 'エリア', of: p => [p.area], order: ['市内', '近郊', '遠出'], init: ['市内'] },
  { key: 'awards', title: '選出・特徴', of: p => [...p.awards, ...(p.jp ? ['日本語対応'] : [])], order: ['ミシュラン', 'ビブグルマン', 'Wongnai', '日本語対応'] },
  { key: 'price', title: '価格（1人あたり・バーツ）', of: p => p.price ? [p.price] : [], order: ['200未満', '200〜600', '600〜2,000', '2,000以上'] },
  { key: 'food', title: '飲食のジャンル', of: p => p.cat === '飲食' ? [p.genre] : [], order: ['タイ料理', '麺', '中華', '寿司・和食', '焼肉・鍋', '洋食', 'インド・その他', 'カフェ・甘味', '屋台・食堂', 'バー'] },
  { key: 'sight', title: '観光・買い物の種類', of: p => ['観光', '買い物'].includes(p.cat) ? [p.genre] : [], order: [] },
];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const link = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const km = (a, b) => {
  const r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2), y = Math.sin((b.lng - a.lng) * r / 2);
  return 12742 * Math.asin(Math.sqrt(x * x + Math.cos(a.lat * r) * Math.cos(b.lat * r) * y * y));
};
const dist = d => d < 1 ? `約${Math.max(10, Math.round(d * 100) * 10)}m` : `約${d < 10 ? d.toFixed(1) : Math.round(d)}km`;
const wide = matchMedia('(min-width:900px)');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

let places = [], hit = [], here = null, meMark = null, selected = null, map = null, ready = false, timer = 0;
const say = (t, ms) => { clearTimeout(timer); $('msg').textContent = t; $('msg').hidden = !t; if (ms) timer = setTimeout(() => say(''), ms); };
const checked = key => [...document.querySelectorAll(`input[name="${key}"]:checked`)].map(e => e.value);

/* ---- 下から引き上げる一覧（スマホ） ---- */
const snaps = () => [116, Math.round(innerHeight * .46), innerHeight - 68];
let level = 1;
function setLevel(n) {
  level = n;
  document.documentElement.style.setProperty('--sheet', snaps()[n] + 'px');
  $('sheet').classList.toggle('full', n === 2);
}
{
  let y0 = 0, h0 = 0, moved = false;
  $('grip').onpointerdown = e => { y0 = e.clientY; h0 = $('sheet').offsetHeight; moved = false; $('grip').setPointerCapture(e.pointerId); $('sheet').classList.add('drag'); };
  $('grip').onpointermove = e => {
    if (!$('sheet').classList.contains('drag')) return;
    const h = h0 + y0 - e.clientY, s = snaps();
    if (Math.abs(y0 - e.clientY) > 6) moved = true;
    document.documentElement.style.setProperty('--sheet', Math.min(s[2], Math.max(s[0], h)) + 'px');
  };
  const end = e => {
    if (!$('sheet').classList.contains('drag')) return;
    $('sheet').classList.remove('drag');
    if (!moved) return;
    const h = h0 + y0 - e.clientY, s = snaps();
    let n = s.reduce((b, v, i) => Math.abs(v - h) < Math.abs(s[b] - h) ? i : b, 0);
    // 少ししか動かしていなくても、動かした向きの段へ進める
    if (n === level && Math.abs(h - h0) > 40) n = Math.min(2, Math.max(0, level + Math.sign(h - h0)));
    setLevel(n);
  };
  $('grip').onpointerup = end; $('grip').onpointercancel = end;
  $('grip').onclick = () => { if (!moved) setLevel((level + 1) % 3); moved = false; };
  addEventListener('resize', () => setLevel(level));
  setLevel(1);
}

/* ---- 地図 ---- */
const pad = () => wide.matches ? { top: 120, right: 90, bottom: 50, left: 460 } : { top: 175, right: 50, bottom: snaps()[Math.min(level, 1)] + 30, left: 44 };
// easeTo の padding は地図に残り、次の fitBounds に足されるため、中心のずらし幅で渡す
const shift = () => { const p = pad(); return [(p.left - p.right) / 2, (p.top - p.bottom) / 2]; };
const move = o => calm ? { ...o, duration: 0 } : { duration: 500, ...o };

function pinImage(i) {
  const c = document.createElement('canvas'); c.width = 72; c.height = 88;
  const g = c.getContext('2d');
  g.beginPath(); g.arc(36, 34, 29, Math.PI * .82, Math.PI * .18); g.lineTo(36, 84); g.closePath();
  g.fillStyle = COLORS[i]; g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.lineJoin = 'round'; g.stroke();
  g.translate(36 - 17, 34 - 17); g.scale(34 / 24, 34 / 24); g.fillStyle = '#fff'; g.fill(new Path2D(ICONS[i]));
  return c.getContext('2d').getImageData(0, 0, 72, 88);
}
const geo = l => ({ type: 'FeatureCollection', features: l.map(p => ({ type: 'Feature', properties: { i: places.indexOf(p), c: 'pin' + CATS.indexOf(p.cat), name: p.name }, geometry: { type: 'Point', coordinates: [p.lng, p.lat] } })) });

async function startMap() {
  const style = await fetch('https://tiles.openfreemap.org/styles/liberty').then(r => r.json());
  // 地名は日本語、英語、現地名の順にあるものを使う。立体の建物と細かい施設名は外して見やすくする
  style.layers = style.layers.filter(l => l.type !== 'fill-extrusion' && !['poi_r20', 'poi_r7'].includes(l.id));
  // 交通の印は駅だけ残し、バス停は出さない
  const stop = style.layers.find(l => l.id === 'poi_transit');
  if (stop) stop.filter = ['all', stop.filter, ['==', ['get', 'class'], 'rail']];
  style.layers.forEach(l => {
    if (l.type === 'symbol' && ['place', 'poi', 'water_name', 'waterway', 'aerodrome_label'].includes(l['source-layer'])) l.layout['text-field'] = ['coalesce', ['get', 'name:ja'], ['get', 'name:en'], ['get', 'name:latin'], ['get', 'name']];
    if (l['source-layer'] === 'transportation_name' && !/shield/.test(l.id)) l.layout['text-field'] = ['coalesce', ['get', 'name:en'], ['get', 'name:latin'], ['get', 'name']];
  });
  map = new maplibregl.Map({ container: 'map', style, center: [100.55, 13.745], zoom: 11, attributionControl: false, dragRotate: false, pitchWithRotate: false, locale: { 'NavigationControl.ZoomIn': '拡大', 'NavigationControl.ZoomOut': '縮小', 'AttributionControl.ToggleAttribution': '地図の出典', 'Map.Title': '地図' } });
  map.touchZoomRotate.disableRotation();
  map.addControl(new maplibregl.AttributionControl({ compact: false }), 'bottom-left');
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right');
  map.on('load', () => {
    ICONS.forEach((_, i) => map.addImage('pin' + i, pinImage(i), { pixelRatio: 2 }));
    map.addSource('p', { type: 'geojson', data: geo([]), cluster: true, clusterRadius: 34, clusterMaxZoom: 14 });
    map.addSource('sel', { type: 'geojson', data: geo([]) });
    map.addLayer({ id: 'group', type: 'circle', source: 'p', filter: ['has', 'point_count'], paint: { 'circle-color': '#1f2328', 'circle-radius': ['step', ['get', 'point_count'], 17, 10, 21, 50, 26], 'circle-stroke-width': 3, 'circle-stroke-color': '#fff' } });
    map.addLayer({ id: 'num', type: 'symbol', source: 'p', filter: ['has', 'point_count'], layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-font': ['Noto Sans Bold'], 'text-size': 14, 'text-allow-overlap': true }, paint: { 'text-color': '#fff' } });
    const text = { 'icon-image': ['get', 'c'], 'icon-anchor': 'bottom', 'icon-allow-overlap': true, 'text-field': ['get', 'name'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-variable-anchor': ['left', 'right'], 'text-radial-offset': 1.5, 'text-justify': 'auto', 'text-max-width': 9, 'text-optional': true };
    const paint = { 'text-color': '#1f2328', 'text-halo-color': '#fff', 'text-halo-width': 2, 'text-translate': [0, -22] };
    map.addLayer({ id: 'pin', type: 'symbol', source: 'p', filter: ['!', ['has', 'point_count']], layout: text, paint });
    map.addLayer({ id: 'big', type: 'symbol', source: 'sel', layout: { ...text, 'icon-size': 1.45, 'text-size': 15, 'text-radial-offset': 2, 'text-allow-overlap': true }, paint });
    map.on('click', e => {
      const f = map.queryRenderedFeatures([[e.point.x - 6, e.point.y - 6], [e.point.x + 6, e.point.y + 6]], { layers: ['big', 'pin', 'group'] })[0];
      if (!f) return;
      if (f.layer.id === 'group') map.getSource('p').getClusterExpansionZoom(f.properties.cluster_id).then(z => map.easeTo(move({ center: f.geometry.coordinates, zoom: z + .3, offset: shift() })));
      else open(places[f.properties.i]);
    });
    for (const l of ['pin', 'group']) { map.on('mouseenter', l, () => map.getCanvas().style.cursor = 'pointer'); map.on('mouseleave', l, () => map.getCanvas().style.cursor = ''); }
    ready = true; draw(true, 0);
  });
  // 長押し（スマホ）と右クリック（パソコン）で、その場所を起点にする
  const from = e => setHere(e.lngLat.lat, e.lngLat.lng);
  let hold = 0, last = 0;
  const pinAt = e => { if (Date.now() - last > 900) { last = Date.now(); from(e); } };
  map.on('contextmenu', pinAt);
  map.on('touchstart', e => { clearTimeout(hold); if (e.points.length === 1) hold = setTimeout(() => pinAt(e), 650); });
  for (const n of ['touchend', 'touchcancel', 'movestart']) map.on(n, () => clearTimeout(hold));
}

function draw(fit, ms) {
  if (!ready) return;
  map.getSource('p').setData(geo(hit.filter(p => p !== selected)));
  map.getSource('sel').setData(geo(selected ? [selected] : []));
  if (!fit || !hit.length) return;
  // 現在地があるときは、近い5か所と現在地が入る範囲にする
  const b = new maplibregl.LngLatBounds();
  (here ? [here, ...hit.slice(0, 5)] : hit).forEach(p => b.extend([p.lng, p.lat]));
  map.fitBounds(b, move({ padding: pad(), maxZoom: 15, ...(ms === 0 ? { duration: 0 } : {}) }));
}

/* ---- 一覧と詳細 ---- */
const price = p => p.price ? p.price.replace(/(以上|未満)?$/, 'バーツ$1') : '価格は未確認';
const meta = p => [here && dist(km(here, p)), p.genre, p.cat === '飲食' && price(p), p.area].filter(Boolean).map(esc).join('・');
const label = p => p.cat === '飲食' ? '推し' : '見どころ';
const mark = p => svg(ICONS[CATS.indexOf(p.cat)]);
const credit = p => `${link(p.img.url, p.img.by)}、${link(p.img.licUrl, p.img.lic)}（切り抜き・縮小）`;

function build() {
  $('chips').innerHTML = `<button class="chip" id="filter" type="button">${svg('M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z')}<span></span></button>`
    + `<label class="chip jp"><input type="checkbox" name="jp" value="日本にもある"><i aria-hidden="true"></i>日本にもある</label>`
    + CATS.map((c, i) => `<label class="chip c${i}"><input type="checkbox" name="cat" value="${c}">${svg(ICONS[i])}${c}</label>`).join('');
  $('groups').innerHTML = GROUPS.map(g => {
    const n = new Map();
    places.forEach(p => g.of(p).forEach(v => n.set(v, (n.get(v) || 0) + 1)));
    const vals = [...new Set([...g.order, ...n.keys()])].filter(v => n.has(v));
    return vals.length ? `<fieldset><legend>${g.title}</legend><div class="opts">${vals.map(v => `<label><input type="checkbox" name="${g.key}" value="${esc(v)}"${g.init?.includes(v) ? ' checked' : ''}>${esc(v)}<small>${n.get(v)}</small></label>`).join('')}</div></fieldset>` : '';
  }).join('');
  $('filter').onclick = () => $('dlg').showModal();
}

function render(fit) {
  const cats = checked('cat'), jp = checked('jp').length, word = $('word').value.trim().toLowerCase();
  const picked = GROUPS.map(g => [g, checked(g.key)]).filter(([, v]) => v.length);
  const pass = (p, skip) => (!cats.length || cats.includes(p.cat)) && (!jp || p.japan)
    && picked.every(([g, v]) => g.key === skip || g.of(p).some(x => v.includes(x)))
    && (!word || [p.name, p.kana, p.cat, p.genre, p.pick, p.note, p.award].join(' ').toLowerCase().includes(word));
  hit = places.filter(p => pass(p));
  const out = places.filter(p => pass(p, 'area')).length - hit.length;
  if (here) hit.sort((a, b) => km(here, a) - km(here, b));
  const used = picked.reduce((n, [, v]) => n + v.length, 0);
  $('filter').querySelector('span').textContent = '絞り込み' + (used ? ` ${used}` : '');
  $('filter').classList.toggle('on', used > 0);
  $('show').textContent = `${hit.length}か所を表示`;
  $('count').innerHTML = `${hit.length}か所${here ? '・近い順' : ''}${out ? `<small>選んだエリアの外に、ほか${out}か所</small>` : ''}`;
  $('list').innerHTML = hit.map(p => `<li><div><button type="button">${esc(p.name)}</button>
<p class="meta">${meta(p)}</p>${p.award ? `<p class="award">${esc(p.award)}</p>` : ''}${p.pick ? `<p class="pick">${label(p)}：${esc(p.pick)}</p>` : ''}</div>
${p.img ? `<div class="ph"><img src="${esc(p.img.f)}?v=${esc(p.img.v)}" alt="${esc(p.img.cap)}" loading="lazy">${p.img.tag ? `<small>${esc(p.img.tag)}</small>` : ''}</div>` : `<div class="ph no c${CATS.indexOf(p.cat)}">${mark(p)}<span>写真なし</span></div>`}</li>`).join('') || '<li class="none">合う場所がありません。条件を減らしてください。</li>';
  if (hit.length) hit.forEach((p, i) => { $('list').children[i].querySelector('button').onclick = () => open(p); });
  if (selected) close(false);
  draw(fit);
}

let scroll = 0;
function open(p) {
  if (!selected) scroll = $('body').scrollTop;
  selected = p;
  const dir = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(p.q), g = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.q);
  const rows = [[label(p), p.pick && `<b class="pick">${esc(p.pick)}</b>`], ['メモ', esc(p.note)], ['出典', p.src && link(p.src, p.srcName)], ['地図', p.approx && '印の位置はおおよそ']];
  $('detail').innerHTML = `<div id="hero"${p.img ? '' : ` class="no c${CATS.indexOf(p.cat)}"`}>${p.img ? `<img src="${esc(p.img.f)}?v=${esc(p.img.v)}" alt=""><p>${esc(p.img.cap)}</p>` : mark(p) + '<span>この店の名物が写った写真はまだありません</span>'}<button id="back" type="button">← 一覧</button></div>
<div class="txt"><h2 tabindex="-1">${esc(p.name)}</h2><p class="meta">${esc(p.kana)}</p><p class="meta">${meta(p)}</p>${p.award ? `<p class="award">${esc(p.award)}</p>` : ''}
<p class="acts">${link(g, 'Google マップで見る')}${link(dir, '経路')}</p>
<dl>${rows.filter(r => r[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>${p.img ? `<p class="credit">写真：${credit(p)}</p>` : ''}</div>`;
  $('back').onclick = () => close(true);
  $('listView').hidden = true; $('detail').hidden = false; $('body').scrollTop = 0;
  $('detail').querySelector('h2').focus({ preventScroll: true });
  if (level !== 1) setLevel(1);
  draw(false);
  if (ready) map.easeTo(move({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), 14.5), offset: shift() }));
}
function close(redraw) {
  selected = null; $('detail').hidden = true; $('listView').hidden = false; $('body').scrollTop = redraw ? scroll : 0;
  if (redraw) draw(false);
}

/* ---- 現在地 ---- */
function setHere(lat, lng) {
  here = { lat, lng };
  meMark?.remove();
  if (map) { const e = document.createElement('div'); e.className = 'me'; e.title = '起点'; meMark = new maplibregl.Marker({ element: e }).setLngLat([lng, lat]).addTo(map); }
  $('near').setAttribute('aria-pressed', 'true'); $('order').hidden = false;
  say(''); render(true);
}
$('near').onclick = () => {
  const fail = why => say(`${why}地図を長押し（パソコンは右クリック）すると、その場所から近い順に並びます。`, 9000);
  if (!navigator.geolocation) return fail('このブラウザでは現在地を使えません。');
  say('現在地を調べています…');
  navigator.geolocation.getCurrentPosition(
    r => setHere(r.coords.latitude, r.coords.longitude),
    e => fail(e.code === 1 ? '現在地の利用が許可されていません。' : '現在地を取得できませんでした。'),
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
};
const leave = () => { here = null; meMark?.remove(); meMark = null; $('near').removeAttribute('aria-pressed'); $('order').hidden = true; };
$('order').onclick = () => { leave(); render(true); };

$('chips').onchange = $('groups').onchange = () => render(true);
$('groups').onsubmit = e => e.preventDefault();
$('word').oninput = () => render(false);
$('word').onkeydown = e => { if (e.key === 'Enter') { e.target.blur(); render(true); } };
$('dlgX').onclick = $('show').onclick = () => $('dlg').close();
$('dlg').onclick = e => { if (e.target === $('dlg')) $('dlg').close(); };
$('reset').onclick = () => { $('word').value = ''; leave(); build(); render(true); };

fetch('places.json?v=76b5eee9').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
  places = d; build(); render();
  $('credits').innerHTML = places.filter(p => p.img).map(p => `<li>${esc(p.name)}：${credit(p)}</li>`).join('');
  startMap().catch(e => { console.warn(e); say('地図を表示できませんでした。一覧はそのまま使えます。'); });
}).catch(e => { console.warn(e); say('場所のデータを読み込めませんでした。ページを開き直してください。'); });
}
