{
const $ = id => document.getElementById(id);
const CATS = ['飲食', '買い物', '観光', 'ホテル'], MARK = ['食', '買', '観', '宿'];
// 絞り込みの項目。同じ項目の中は「どれか」、項目どうしは「すべて」に合うものを出す
const GROUPS = [
  { key: 'area', title: 'エリア', of: p => [p.area], order: ['市内', '近郊', '遠出'], init: ['市内'] },
  { key: 'awards', title: '選出・特徴', of: p => [...p.awards, ...(p.japan ? ['日本の店'] : []), ...(p.jp ? ['日本語対応'] : [])], order: ['ミシュラン', 'ビブグルマン', 'Wongnai', '日本の店', '日本語対応'] },
  { key: 'price', title: '価格（1人あたり・バーツ）', of: p => p.price ? [p.price] : [], order: ['200未満', '200〜600', '600〜2,000', '2,000以上'] },
  { key: 'food', title: '飲食のジャンル', of: p => p.cat === '飲食' ? [p.genre] : [], order: ['タイ料理', '麺', '中華', '寿司・和食', '焼肉・鍋', '洋食', 'インド・その他', 'カフェ・甘味', '屋台・食堂', 'バー'] },
  { key: 'sight', title: '観光・買い物の種類', of: p => ['観光', '買い物'].includes(p.cat) ? [p.genre] : [], order: [] },
];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const gmap = p => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.q);
const km = (a, b) => {
  const r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2), y = Math.sin((b.lng - a.lng) * r / 2);
  return 12742 * Math.asin(Math.sqrt(x * x + Math.cos(a.lat * r) * Math.cos(b.lat * r) * y * y));
};
const dist = d => d < 1 ? `約${Math.max(10, Math.round(d * 100) * 10)}m` : `約${d < 10 ? d.toFixed(1) : Math.round(d)}km`;

const map = L.map('map').setView([13.745, 100.55], 12);
map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

let places = [], here = null, meMark = null, selected = null;
const say = t => { $('msg').textContent = t; $('msg').hidden = !t; };
const checked = key => [...document.querySelectorAll(`input[name="${key}"]:checked`)].map(e => e.value);
const box = (key, v, n, on, extra = '') => `<label><input type="checkbox" name="${key}" value="${esc(v)}"${on ? ' checked' : ''}>${extra}${esc(v)}<small>${n}</small></label>`;

function buildFilters() {
  $('cats').innerHTML = CATS.map((c, i) => box('cat', c, places.filter(p => p.cat === c).length, false, `<span class="dot c${i}" aria-hidden="true">${MARK[i]}</span>`)).join('');
  $('groups').innerHTML = GROUPS.map(g => {
    const n = new Map();
    places.forEach(p => g.of(p).forEach(v => n.set(v, (n.get(v) || 0) + 1)));
    const vals = [...new Set([...g.order, ...n.keys()])].filter(v => n.has(v));
    return vals.length ? `<fieldset><legend>${g.title}</legend><div class="opts">${vals.map(v => box(g.key, v, n.get(v), g.init?.includes(v))).join('')}</div></fieldset>` : '';
  }).join('');
}

function select(p, from) {
  selected = p;
  places.forEach(q => {
    q.marker.getElement()?.querySelector('.pin').classList.toggle('on', q === p);
    q.row?.classList.toggle('on', q === p);
  });
  if (from === 'list') { map.setView([p.lat, p.lng], Math.max(map.getZoom(), 14)); p.marker.openPopup(); }
  else if (matchMedia('(min-width:900px)').matches) p.row?.scrollIntoView({ block: 'nearest' });
}

function render(fit) {
  const cats = checked('cat'), word = $('word').value.trim().toLowerCase();
  const picked = GROUPS.map(g => [g, checked(g.key)]).filter(([, v]) => v.length);
  const pass = (p, skip) => (!cats.length || cats.includes(p.cat))
    && picked.every(([g, v]) => g.key === skip || g.of(p).some(x => v.includes(x)))
    && (!word || [p.name, p.kana, p.genre, p.pick, p.note, p.award].join(' ').toLowerCase().includes(word));
  const hit = places.filter(p => pass(p));
  const out = places.filter(p => pass(p, 'area')).length - hit.length;
  if (here) hit.sort((a, b) => km(here, a) - km(here, b));

  $('count').textContent = `${hit.length}か所` + (out ? `（エリア外に${out}か所）` : '');
  const used = picked.reduce((n, [, v]) => n + v.length, 0);
  $('used').textContent = used ? `${used}件選択中` : '';
  $('list').innerHTML = hit.map(p => {
    const i = CATS.indexOf(p.cat);
    return `<li><span class="dot c${i}" aria-hidden="true">${MARK[i]}</span><div>
<h2><button type="button">${esc(p.name)}</button><small>${esc(p.kana)}</small></h2>
<p class="meta">${[here && dist(km(here, p)), p.genre, p.cat === '飲食' && (p.price ? p.price.replace(/(以上|未満)?$/, 'バーツ$1') : '価格は未確認'), p.area].filter(Boolean).map(esc).join('・')}</p>
${p.award ? `<p class="award">${esc(p.award)}</p>` : ''}
${p.pick ? `<p class="pick">${p.cat === '飲食' ? '推し' : '見どころ'}：${esc(p.pick)}</p>` : ''}
<p class="note">${esc(p.note)}${p.approx ? '（地図の位置はおおよそ）' : ''}</p>
<p class="links"><a href="${esc(gmap(p))}" target="_blank" rel="noopener">Google マップで見る</a>${p.src ? `<a href="${esc(p.src)}" target="_blank" rel="noopener">出典：${esc(p.srcName)}</a>` : ''}</p></div></li>`;
  }).join('') || '<li><span></span><p>合う場所がありません。条件を減らしてください。</p></li>';

  places.forEach(p => { p.row = null; if (!hit.includes(p)) p.marker.remove(); });
  hit.forEach((p, i) => {
    p.row = $('list').children[i];
    p.row.querySelector('button').onclick = () => select(p, 'list');
    p.marker.addTo(map);
  });
  if (selected && !hit.includes(selected)) selected = null;
  if (selected) select(selected);
  if (fit && hit.length) {
    // 現在地があるときは、近い5か所と現在地が入る範囲にする
    const pts = (here ? [here, ...hit.slice(0, 5)] : hit).map(p => [p.lat, p.lng]);
    map.fitBounds(pts, { padding: [36, 36], maxZoom: 15 });
  }
}

function setHere(lat, lng) {
  here = { lat, lng };
  meMark?.remove();
  meMark = L.marker([lat, lng], { icon: L.divIcon({ className: '', html: '<div class="me"></div>', iconSize: [20, 20] }), title: '現在地', alt: '現在地', zIndexOffset: 1000 }).addTo(map);
  $('near').setAttribute('aria-pressed', 'true');
  $('near').textContent = '現在地を取り直す';
  render(true);
}

$('near').onclick = () => {
  const fail = why => say(`${why}地図を長押し（パソコンは右クリック）すると、その場所から近い順に並びます。`);
  if (!navigator.geolocation) return fail('このブラウザでは現在地を使えません。');
  say('現在地を調べています…');
  navigator.geolocation.getCurrentPosition(
    r => { say(''); setHere(r.coords.latitude, r.coords.longitude); },
    e => fail(e.code === 1 ? '現在地の利用が許可されていません。' : '現在地を取得できませんでした。'),
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
};
map.on('contextmenu', e => { say(''); setHere(e.latlng.lat, e.latlng.lng); });

$('filters').onsubmit = e => e.preventDefault();
$('filters').onchange = () => render(true);
$('word').oninput = () => render(false);
$('reset').onclick = () => {
  $('word').value = ''; here = null; meMark?.remove(); meMark = null; selected = null; say('');
  $('near').textContent = '現在地から近い順'; $('near').removeAttribute('aria-pressed');
  map.closePopup(); buildFilters(); render(true);
};

fetch('places.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(data => {
  places = data;
  places.forEach(p => {
    const i = CATS.indexOf(p.cat);
    p.marker = L.marker([p.lat, p.lng], { title: p.name, alt: p.name, icon: L.divIcon({ className: '', html: `<div class="pin c${i}">${MARK[i]}</div>`, iconSize: [32, 32], popupAnchor: [0, -14] }) })
      .bindPopup(`<b>${esc(p.name)}</b>${p.pick ? esc(p.pick) + '<br>' : ''}<a href="${esc(gmap(p))}" target="_blank" rel="noopener">Google マップで見る</a>`)
      .on('click', () => select(p));
  });
  buildFilters(); render(true);
}).catch(() => say('場所のデータを読み込めませんでした。ページを開き直してください。'));
}
