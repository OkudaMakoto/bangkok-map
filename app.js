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
// 種類ごとの絵。一覧・詳細・絞り込み・地図の印で共通に使う
const EMOJI = {
  '日本料理': '🍣', '寿司・海鮮丼': '🍣', 'ラーメン・餃子': '🍜', 'うどん・そば': '🥢', '焼肉': '🥩', 'しゃぶしゃぶ・すき焼き': '🍲', 'とんかつ・天ぷら・から揚げ': '🍤', '定食・丼・うなぎ・その他': '🍱', '居酒屋・焼き鳥': '🍢', 'お好み焼き・たこ焼き': '🐙', 'カレー・ハンバーグ': '🍛', '会席・おまかせ': '🎏',
  'タイ料理': '🌶️', 'レストラン': '🌶️', 'イサーン料理・ソムタム': '🥗', '海鮮': '🦐', '麺': '🍜', 'カオマンガイ・ご飯もの': '🍚', 'お粥・雑炊': '🥣', 'タイスキ・ムーガタ': '🍲', '高級コース': '🍽️',
  '中華': '🥟', '点心・北京ダック': '🥟', '食堂・一品料理': '🥡', '火鍋': '🔥', '韓国料理': '🥘', '麺・鍋・チキン': '🥘',
  '洋食': '🍝', 'イタリアン・ピザ': '🍕', 'ステーキ': '🥩', 'ハンバーガー': '🍔', 'フレンチ・高級コース': '🍽️', 'カフェ飯・その他': '🍳',
  'インド・中東・ベトナム': '🫓', 'インド': '🍛', '中東': '🧆', 'ベトナム・ラオス': '🌿',
  'カフェ・甘味': '🍰', 'コーヒー': '☕', 'お茶・抹茶・ジュース': '🍵', 'パン': '🥐', 'ケーキ・焼き菓子・チョコ': '🍰', 'アイス・かき氷': '🍨', 'タイの甘味': '🥭', '和菓子・かき氷': '🍡', 'バー': '🍸',
  '寺院・教会': '🙏', '宮殿・史跡・橋': '👑', '博物館・美術館': '🏛️', '市場・夜市': '🏮', '街歩き・展望': '🚶', '自然・公園・海': '🌳', '動物・水族館': '🐘', '遊園地・プール': '🎡', 'ショー・体験': '🎭',
  '百貨店・モール・市場': '🏬', '服・靴・小物': '👗', '雑貨・家具': '🛋️', '食品・日用品': '🛒', '本・アニメ': '📚', '中古品': '♻️',
  // 観光・買い物の細かい種類（kind）
  '寺院': '🙏', '公園': '🌳', '水族館': '🐟', '温泉': '♨️', 'テーマパーク': '🎡', '街歩き': '🚶', '美術館': '🖼️', '邸宅': '🏰', '宮殿': '👑', 'ワイナリー': '🍇', 'ウォーターパーク': '🌊', 'ビーチ': '🏖️', '国立公園': '🏞️', '洞窟': '🔦', '島': '🏝️', '動物園': '🦛', 'ショー': '🎭', '山': '⛰️', '動物保護施設': '🐘', '橋': '🌉', '巨木': '🌲', '滝': '💦', '墓地': '🪦', '博物館': '🏛️', '史跡': '🧱', 'ダム': '🚰', '牧場': '🐑', '陶芸工房': '🏺', '教会': '⛪', 'モスク': '🕌', '文化施設': '🎎', 'アニメ・玩具': '🧸', '古着': '👕', 'リサイクルショップ': '♻️', 'ファッション': '👗', 'バッグ': '👜', '腕時計': '⌚', 'スポーツ用品': '👟', '眼鏡': '👓', '書店': '📚', 'カラオケ': '🎤', '百貨店': '🏬', '食品': '🛒', 'ディスカウントストア': '🛍️', 'ドラッグストア': '💊', '生活雑貨': '✏️', 'コンビニ': '🏪', '家具・インテリア': '🛋️', '展望台': '🗼', 'サイクリング': '🚴', 'ムエタイ': '🥊', 'ホテル': '🏨',
  // 絞り込みの特徴
  '辛さ控えめ': '🙂', 'MRT チャトゥチャック〜ラプラオ沿線': '🚇', '日本語対応': '💬', '要確認': '❓'
};
// 一覧と地図の印には、いちばん細かい種類を出す
const fine = p => p.sub || p.kind || p.genre;
// 一覧では大分類の名前が見えないので、小分類だけでは国が分からないものを言い換える
const SHORT = { 'タイ料理/レストラン': 'タイ料理', 'タイ料理/麺': 'タイの麺', 'タイ料理/海鮮': 'タイの海鮮', 'タイ料理/高級コース': 'タイ料理の高級コース', '中華/食堂・一品料理': '中華', '韓国料理/焼肉': '韓国焼肉', '韓国料理/麺・鍋・チキン': '韓国料理', '洋食/カフェ飯・その他': '洋食・カフェ飯', 'インド・中東・ベトナム/インド': 'インド料理', 'インド・中東・ベトナム/中東': '中東料理', 'インド・中東・ベトナム/ベトナム・ラオス': 'ベトナム・ラオス料理' };
const label = p => SHORT[`${p.genre}/${p.sub}`] || fine(p);
const PRICES = ['200未満', '200〜600', '600〜2,000', '2,000以上'];
const emoji = v => EMOJI[v] ? `<i class="e" aria-hidden="true">${EMOJI[v]}</i>` : '';
const baht = v => `<b class="b" aria-hidden="true">${'฿'.repeat(PRICES.indexOf(v) + 1)}<i>${'฿'.repeat(3 - PRICES.indexOf(v))}</i></b>`;
// 上の1段目のボタン。選ぶ理由で分ける。いくつか押すと、どれかに当てはまる場所を全部出す
const WHY = [
  ['日本にもある店', '<i class="hi" aria-hidden="true"></i>', p => p.japan],
  ['ビブグルマン', '😋', p => p.awards.includes('ビブグルマン')],
  ['ミシュラン星', '⭐', p => p.awards.includes('ミシュラン')],
  ['Wongnai 受賞', '🏆', p => p.awards.includes('Wongnai')],
  ['有名店', '👍', p => p.famous && p.cat === '飲食'],
  ['現地の日本料理', '🏮', p => p.genre === '日本料理' && !p.japan],
  ['観光', 2, p => p.cat === '観光'],
  ['買い物', 1, p => p.cat === '買い物'],
];
// 2段目のボタン。1段目で選んだ中（選んでいなければ全部）を、料理の種類で絞る
const FOODS = ['日本料理', 'タイ料理', '中華', '韓国料理', '洋食', 'インド・中東・ベトナム', 'カフェ・甘味', 'バー'];
// 絞り込み画面の項目。項目の中は「どれか」（all があれば「すべて」）、項目どうしは「すべて」に合うものを出す
const GROUPS = [
  { key: 'price', title: '価格（1人あたり・バーツ）', of: p => p.price ? [p.price] : [], order: PRICES },
  { key: 'mark', title: '特徴（選んだ全部に合うもの）', all: true, of: p => [...(p.mild ? ['辛さ控えめ'] : []), ...(p.line ? ['MRT チャトゥチャック〜ラプラオ沿線'] : []), ...(p.jp ? ['日本語対応'] : []), ...(p.check ? ['要確認'] : []), ...(p.cat === 'ホテル' ? ['ホテル'] : [])], order: ['辛さ控えめ', 'MRT チャトゥチャック〜ラプラオ沿線', '日本語対応', '要確認', 'ホテル'] },
  { key: 'area', title: 'エリア', of: p => [p.area], order: ['市内', '近郊', '遠出'], init: ['市内'] },
  { key: 'sight', title: '観光の種類', of: p => p.cat === '観光' ? [p.genre] : [], order: ['寺院・教会', '宮殿・史跡・橋', '博物館・美術館', '市場・夜市', '街歩き・展望', '自然・公園・海', '動物・水族館', '遊園地・プール', 'ショー・体験'] },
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

/* ---- 左の欄（パソコン）。「一覧」のつまみを押したとき、店を選んだとき、近い順にしたときに開く ---- */
let shown = false;
function panel(on) {
  shown = on;
  document.body.classList.toggle('shut', !on);
  $('tab').setAttribute('aria-expanded', on);
  tabText();
}
function tabText() { $('tab').querySelector('span').textContent = shown ? '閉じる' : `一覧を開く ${hit.length}か所`; }
$('tab').onclick = () => panel(!shown);
panel(false);

/* ---- 地図 ---- */
const pad = () => wide.matches ? { top: $('top').offsetHeight + 60, right: 90, bottom: 50, left: shown ? 460 : 90 } : { top: $('top').offsetHeight + 53, right: 50, bottom: snaps()[Math.min(level, 1)] + 30, left: 44 };
// easeTo の padding は地図に残り、次の fitBounds に足されるため、中心のずらし幅で渡す
const shift = () => { const p = pad(); return [(p.left - p.right) / 2, (p.top - p.bottom) / 2]; };
const move = o => calm ? { ...o, duration: 0 } : { duration: 500, ...o };

// 通常の印。種類の絵を丸の中に描き、丸の中心を店の位置に合わせる
function dotImage(color, mark) {
  const c = document.createElement('canvas'); c.width = c.height = 68;
  const g = c.getContext('2d');
  for (const [r, f] of [[33, '#fff'], [29, color], [23, '#fff']]) { g.beginPath(); g.arc(34, 34, r, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
  g.font = '31px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(mark, 34, 37);
  return g.getImageData(0, 0, 68, 68);
}
// 選んだ店の印。しずく形にして、ほかの印と見分ける
function pinImage(color, mark) {
  const c = document.createElement('canvas'); c.width = 80; c.height = 96;
  const g = c.getContext('2d');
  g.beginPath(); g.arc(40, 38, 33, Math.PI * .82, Math.PI * .18); g.lineTo(40, 92); g.closePath();
  g.fillStyle = color; g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.lineJoin = 'round'; g.stroke();
  g.beginPath(); g.arc(40, 38, 26, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill();
  g.font = '34px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(mark, 40, 41);
  return g.getImageData(0, 0, 80, 96);
}
const pinId = p => CATS.indexOf(p.cat) + fine(p);
const geo = l => ({ type: 'FeatureCollection', features: l.map((p, n) => ({ type: 'Feature', properties: { i: places.indexOf(p), n, c: pinId(p), k: COLORS[CATS.indexOf(p.cat)], name: p.name }, geometry: { type: 'Point', coordinates: [p.lng, p.lat] } })) });

async function startMap() {
  const style = await fetch('https://tiles.openfreemap.org/styles/liberty').then(r => r.json());
  // 地名は日本語、英語、現地名の順にあるものを使う。立体の建物と細かい施設名は外して見やすくする
  style.layers = style.layers.filter(l => l.type !== 'fill-extrusion' && !['poi_r20', 'poi_r7'].includes(l.id));
  // 店の印が先に目に入るよう、道路と地面の色を薄くする
  const ROAD = [[/motorway.*casing/, '#dcc17a'], [/motorway/, '#f5dfa3'], [/(link|secondary_tertiary|trunk_primary)_casing/, '#c5cad0'], [/casing/, '#dde1e5'], [/link|secondary_tertiary|trunk_primary/, '#ffffff']];
  style.layers.forEach(l => {
    if (l.type === 'background') l.paint['background-color'] = '#f2f3f5';
    if (l.id === 'landuse_residential') l.paint['fill-color'] = '#eceef1';
    const c = l.type === 'line' && l['source-layer'] === 'transportation' && ROAD.find(([r]) => r.test(l.id));
    if (c) l.paint['line-color'] = c[1];
  });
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
  // 背景地図の素材にない施設の絵（料金所など）は、透明な画像で補う。施設の名前はそのまま出る
  map.on('styleimagemissing', e => { if (!map.hasImage(e.id)) map.addImage(e.id, { width: 1, height: 1, data: new Uint8Array(4) }); });
  map.on('load', () => {
    places.forEach(p => {
      if (map.hasImage(pinId(p))) return;
      const a = [COLORS[CATS.indexOf(p.cat)], EMOJI[fine(p)] || EMOJI[p.genre] || '📍'];
      map.addImage(pinId(p), dotImage(...a), { pixelRatio: 2 });
      map.addImage('big' + pinId(p), pinImage(...a), { pixelRatio: 2 });
    });
    map.addSource('p', { type: 'geojson', data: geo([]), cluster: true, clusterRadius: 44, clusterMaxZoom: 14 });
    map.addSource('sel', { type: 'geojson', data: geo([]) });
    // 混み合って印を出せない店も、小さな点で場所を示す
    map.addLayer({ id: 'dot', type: 'circle', source: 'p', filter: ['!', ['has', 'point_count']], paint: { 'circle-color': ['get', 'k'], 'circle-radius': 5, 'circle-stroke-width': 2, 'circle-stroke-color': '#fff' } });
    const text = { 'icon-image': ['get', 'c'], 'icon-padding': 2, 'symbol-sort-key': ['get', 'n'], 'text-field': ['get', 'name'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-variable-anchor': ['left', 'right', 'top', 'bottom'], 'text-radial-offset': 1.4, 'text-justify': 'auto', 'text-max-width': 8, 'text-optional': true };
    const paint = { 'text-color': '#1f2328', 'text-halo-color': '#fff', 'text-halo-width': 2 };
    map.addLayer({ id: 'pin', type: 'symbol', source: 'p', filter: ['!', ['has', 'point_count']], layout: text, paint });
    // 上の層から先に場所を取るため、まとまりの丸を店の印より上に置き、店名が丸を避けるようにする
    map.addLayer({ id: 'group', type: 'circle', source: 'p', filter: ['has', 'point_count'], paint: { 'circle-color': '#1f2328', 'circle-radius': ['step', ['get', 'point_count'], 15, 10, 18, 50, 22], 'circle-stroke-width': 2, 'circle-stroke-color': '#fff' } });
    map.addLayer({ id: 'num', type: 'symbol', source: 'p', filter: ['has', 'point_count'], layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-allow-overlap': true, 'text-padding': 12 }, paint: { 'text-color': '#fff' } });
    map.addLayer({ id: 'big', type: 'symbol', source: 'sel', layout: { ...text, 'icon-image': ['concat', 'big', ['get', 'c']], 'icon-anchor': 'bottom', 'icon-allow-overlap': true, 'icon-size': 1.45, 'text-variable-anchor': ['left', 'right'], 'text-size': 15, 'text-radial-offset': 2, 'text-allow-overlap': true }, paint: { ...paint, 'text-translate': [0, -30] } });
    map.on('click', e => {
      // 押した所に印があればそれを、なければ前後16pxでいちばん近い点を開く
      const far = f => { const q = map.project(f.geometry.coordinates); return Math.hypot(q.x - e.point.x, q.y - e.point.y); };
      const f = map.queryRenderedFeatures(e.point, { layers: ['big', 'pin', 'group'] })[0]
        || map.queryRenderedFeatures([[e.point.x - 16, e.point.y - 16], [e.point.x + 16, e.point.y + 16]], { layers: ['pin', 'dot', 'group'] }).sort((a, b) => far(a) - far(b))[0];
      if (!f) return;
      if (f.layer.id === 'group') map.getSource('p').getClusterExpansionZoom(f.properties.cluster_id).then(z => map.easeTo(move({ center: f.geometry.coordinates, zoom: z + .3, offset: shift() })));
      else open(places[f.properties.i]);
    });
    for (const l of ['pin', 'dot', 'group']) { map.on('mouseenter', l, () => map.getCanvas().style.cursor = 'pointer'); map.on('mouseleave', l, () => map.getCanvas().style.cursor = ''); }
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
  (here ? [here, ...[...hit].sort(near).slice(0, 5)] : hit).forEach(p => b.extend([p.lng, p.lat]));
  map.fitBounds(b, move({ padding: pad(), maxZoom: 15, ...(ms === 0 ? { duration: 0 } : {}) }));
}

/* ---- 一覧と詳細 ---- */
const price = p => p.price.replace(/(以上|未満)?$/, 'バーツ$1');
const PIN = 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z';
const WALK = 'M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7z';
const CUP = 'M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z';
// 選出の印。星は数だけ並べ、ほかはカップの絵と名前で示す
const badge = (p, full) => {
  if (!p.award) return '';
  const n = { '三つ星': 3, '二つ星': 2, '一つ星': 1 }[p.award.match(/[一二三]つ星/)?.[0]];
  return `<span class="award" title="${esc(p.award)}"><span class="sr">${esc(p.award)}</span><span aria-hidden="true">${n ? `<b class="st">${'★'.repeat(n)}</b>${full ? esc(p.award) : 'ミシュラン'}` : svg(CUP) + esc(full ? p.award : p.awards[0])}</span></span>`;
};
const facts = p => [
  here && `<span class="far">${svg(WALK)}${dist(km(here, p))}</span>`,
  `<span class="kind">${emoji(fine(p))}<span>${esc(label(p))}</span></span>`,
  p.price && `<span title="${esc(price(p))}">${baht(p.price)}<span class="sr">${esc(price(p))}</span></span>`,
  !here && p.area !== '市内' && `<span>${svg(PIN)}${esc(p.area)}</span>`,
  p.check && '<span>❓ 要確認</span>',
].filter(Boolean).join('');
const info = p => [
  [emoji(fine(p)), label(p)], p.price && [baht(p.price), price(p)], here && [svg(WALK), dist(km(here, p))], [svg(PIN), p.area],
  p.japan && ['<i class="hi"></i>', '日本にもある'], p.jp && ['<b>あ</b>', '日本語対応'], p.famous && ['👍', '有名店'], p.mild && ['🙂', '辛さ控えめ'], p.check && ['❓', '要確認'],
].filter(Boolean).map(([i, t]) => `<li><span aria-hidden="true">${i}</span>${esc(t)}</li>`).join('');
const credit = p => `${link(p.img.url, p.img.by)}、${link(p.img.licUrl, p.img.lic)}（切り抜き・縮小）`;

const near = (a, b) => km(here, a) - km(here, b);
// 並び順。価格が分からない場所は、安い順でも高い順でも最後に置く。同じ価格帯の中は、起点があれば近い順
let order = '';
function sortHit() {
  if (order === 'near') return hit.sort(near);
  if (!order) return;
  const v = p => p.price ? PRICES.indexOf(p.price) * (order === 'cheap' ? 1 : -1) : 9;
  hit.sort((a, b) => v(a) - v(b) || (here ? near(a, b) : 0));
}

function build() {
  const chip = (name, v, icon, c = '') => `<label class="chip ${c}"><input type="checkbox" name="${name}" value="${esc(v)}">${icon}${esc(v)}`;
  $('chips').innerHTML = `<button class="chip" id="filter" type="button">${svg('M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z')}<span></span></button>`
    + WHY.map(([v, i]) => (typeof i === 'number' ? chip('why', v, svg(ICONS[i]), 'c' + i) : chip('why', v, i[0] === '<' ? i : `<i class="e" aria-hidden="true">${i}</i>`)) + '</label>').join('');
  $('kinds').innerHTML = FOODS.map(v => chip('food', v, emoji(v)) + '<small></small></label>').join('');
  $('groups').innerHTML = GROUPS.map(g => {
    const n = new Map();
    places.forEach(p => g.of(p).forEach(v => n.set(v, (n.get(v) || 0) + 1)));
    const vals = [...new Set([...g.order, ...n.keys()])].filter(v => n.has(v));
    return vals.length ? `<fieldset><legend>${g.title}</legend><div class="opts">${vals.map(v => `<label><input type="checkbox" name="${g.key}" value="${esc(v)}"${g.init?.includes(v) ? ' checked' : ''}>${g.key === 'price' ? baht(v) : emoji(v)}${esc(v)}<small>${n.get(v)}</small></label>`).join('')}</div></fieldset>` : '';
  }).join('');
  $('filter').onclick = () => { $('dlg').showModal(); $('groups').scrollTop = 0; $('dlgT').focus(); };
}

function render(fit) {
  const why = WHY.filter(([v]) => checked('why').includes(v)), foods = checked('food'), sights = checked('sight'), word = $('word').value.trim().toLowerCase();
  const picked = GROUPS.filter(g => g.key !== 'sight').map(g => [g, checked(g.key)]).filter(([, v]) => v.length);
  const base = (p, skip) => (!why.length || why.some(([, , f]) => f(p)))
    && picked.every(([g, v]) => g.key === skip || (g.all ? v.every(x => g.of(p).includes(x)) : g.of(p).some(x => v.includes(x))))
    && (!word || [p.name, p.kana, p.cat, p.genre, p.sub, p.kind, p.pick, p.note, p.award].join(' ').toLowerCase().includes(word));
  // 料理の種類は飲食だけ、観光の種類は観光だけを絞る。種類を選んでいない側は、1段目でそのボタンを押しているときだけ残す
  const kindOk = p => {
    if (!foods.length && !sights.length) return true;
    const v = { '飲食': foods, '観光': sights }[p.cat] || [];
    return v.length ? v.includes(p.genre) : why.some(([w]) => w === p.cat) || (p.cat === '飲食' && why.some(([w]) => w !== '観光' && w !== '買い物'));
  };
  const pass = (p, skip) => base(p, skip) && kindOk(p);
  hit = places.filter(p => pass(p));
  const out = places.filter(p => pass(p, 'area')).length - hit.length;
  // 2段目には、いま選んでいる中での件数を出す。0件の種類は、選んでいるもの以外は隠す
  const n = new Map();
  places.forEach(p => { if (p.cat === '飲食' && base(p)) n.set(p.genre, (n.get(p.genre) || 0) + 1); });
  document.querySelectorAll('#kinds .chip').forEach(e => {
    const i = e.querySelector('input'), c = n.get(i.value) || 0;
    e.hidden = !c && !i.checked; e.querySelector('small').textContent = c;
  });
  $('kinds').hidden = !n.size && !foods.length;
  sortHit();
  // 最初から付いている条件（市内）は数えない
  const used = GROUPS.reduce((n, g) => { const v = checked(g.key); return n + (g.init ? +(v.join() !== g.init.join()) : v.length); }, 0);
  $('filter').querySelector('span').textContent = '絞り込み' + (used ? ` ${used}` : '');
  $('filter').classList.toggle('on', used > 0);
  $('show').textContent = `${hit.length}か所を表示`;
  $('count').innerHTML = `${hit.length}か所${out ? `<small>選んだエリアの外に、ほか${out}か所</small>` : ''}`;
  tabText();
  const first = order === 'cheap' || order === 'dear' ? hit.findIndex(p => !p.price) : -1;
  $('list').innerHTML = hit.map((p, i) => `${i === first ? `<li class="sep">価格不明 ${hit.length - first}か所</li>` : ''}<li${p.img ? '' : ' class="bare"'}><div><button type="button">${esc(p.name)}</button>
<p class="facts">${facts(p)}</p>${p.pick ? `<p class="pick">${esc(p.pick)}</p>` : ''}${p.japan || p.award ? `<div class="marks">${p.japan ? '<span class="award home"><span><i class="hi" aria-hidden="true"></i>日本にもある</span></span>' : ''}${badge(p)}</div>` : ''}</div>
${p.img ? `<div class="ph"><img src="${esc(p.img.f)}?v=${esc(p.img.v)}" alt="${esc(p.img.cap)}" loading="lazy">${p.img.tag ? `<small>${esc(p.img.tag)}</small>` : ''}</div>` : ''}</li>`).join('') || '<li class="none">合う場所がありません。条件を減らしてください。</li>';
  $('list').querySelectorAll('button').forEach((b, i) => { b.onclick = () => open(hit[i]); });
  if (selected) close(false);
  draw(fit);
}

let scroll = 0;
function open(p) {
  if (!selected) scroll = $('body').scrollTop;
  selected = p;
  const dir = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(p.q), g = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.q);
  $('detail').innerHTML = `<div id="hero"${p.img ? '' : ' class="bare"'}>${p.img ? `<img src="${esc(p.img.f)}?v=${esc(p.img.v)}" alt=""><p>${esc(p.img.cap)}</p>` : ''}<button id="back" type="button">← 一覧</button></div>
<div class="txt"><h2 tabindex="-1">${esc(p.name)}</h2>${p.pick ? `<p class="pick">${esc(p.pick)}</p>` : ''}
<p class="acts">${link(g, 'Google マップで見る')}${link(dir, '経路')}${!p.img && p.photo ? link(p.photo, '写真を見る') : ''}</p>
<ul class="info">${info(p)}</ul>${badge(p, true)}
<p class="note">${esc(p.note)}${p.approx ? '。印の位置はおおよそ' : ''}</p>
<p class="meta">${esc(p.kana)}</p>
<p class="credit">${p.src ? `情報：${link(p.src, p.srcName)}` : ''}${p.src && p.img ? '<br>' : ''}${p.img ? `写真：${credit(p)}` : ''}</p></div>`;
  $('back').onclick = () => close(true);
  $('listView').hidden = true; $('detail').hidden = false; $('body').scrollTop = 0;
  $('detail').querySelector('h2').focus({ preventScroll: true });
  if (level !== 1) setLevel(1);
  panel(true);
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
  $('near').setAttribute('aria-pressed', 'true'); $('order').value = order = 'near'; panel(true);
  say(''); render(true);
}
$('near').onclick = () => {
  $('order').value = order;
  const fail = why => say(`${why}地図を長押し（パソコンは右クリック）すると、その場所から近い順に並びます。`, 9000);
  if (!navigator.geolocation) return fail('このブラウザでは現在地を使えません。');
  say('現在地を調べています…');
  navigator.geolocation.getCurrentPosition(
    r => setHere(r.coords.latitude, r.coords.longitude),
    e => fail(e.code === 1 ? '現在地の利用が許可されていません。' : '現在地を取得できませんでした。'),
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
};
const leave = () => { here = null; meMark?.remove(); meMark = null; $('near').removeAttribute('aria-pressed'); };
$('order').onchange = () => {
  const v = $('order').value;
  // 起点がまだないときは現在地を調べる。取れなければ元の並びのまま
  if (v === 'near' && !here) return $('near').click();
  order = v;
  if (!v) leave();
  render(false);
};

$('chips').onchange = $('kinds').onchange = $('groups').onchange = () => render(true);
$('groups').onsubmit = e => e.preventDefault();
$('word').oninput = () => render(false);
$('word').onkeydown = e => { if (e.key === 'Enter') { e.target.blur(); panel(true); render(true); } };
$('dlgX').onclick = $('show').onclick = () => $('dlg').close();
$('dlg').onclick = e => { if (e.target === $('dlg')) $('dlg').close(); };
$('reset').onclick = () => { $('word').value = ''; leave(); $('order').value = order = ''; build(); render(true); };

fetch('places.json?v=1b8b8b18').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
  places = d; build(); render();
  $('credits').innerHTML = places.filter(p => p.img).map(p => `<li>${esc(p.name)}：${credit(p)}</li>`).join('');
  startMap().catch(e => { console.warn(e); say('地図を表示できませんでした。一覧はそのまま使えます。'); });
}).catch(e => { console.warn(e); say('場所のデータを読み込めませんでした。ページを開き直してください。'); });
}
