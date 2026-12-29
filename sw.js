// 记工本 PWA 离线缓存 v2（构建脚本自动生成，勿手改）
// 设计要点（无损自动更新）：
// 1) 每个版本一个独立 Cache Storage（jgb-v<版本号>），启动壳整包落在本版缓存里，
//    新旧版本绝不共用一个缓存，从根上避免「新 index + 旧 main.dart.js / 旧 wasm」混用。
// 2) install 阶段先把整包启动壳下载完整（含 index.html、主包、引擎 wasm、字体、SQLite），
//    下载不全就不切换；下完只是「待命」，等页面上的用户点「立即更新」才 skipWaiting。
// 3) 只有清 Cache Storage 里的旧版本缓存，绝不碰 IndexedDB / localStorage / OPFS，
//    登录会话、Supabase token、工时账本原样保留。
const VERSION = '0e4a7aaaac';
const CACHE = 'jgb-v' + VERSION;
const CACHE_PREFIXES = ['jgb-v', 'jgb-web'];
const CDN_PATH = '/gh/effct123/jigongben-pwa@';
const CORE = [
  'index.html',
  'flutter_bootstrap.js',
  'main.dart.js',
  'manifest.json',
  'canvaskit/canvaskit.js',
  'canvaskit/chromium/canvaskit.js',
  'canvaskit/canvaskit.wasm',
  'canvaskit/chromium/canvaskit.wasm',
  'assets/assets/fonts/MiSans-Regular.ttf',
  'sqlite3.wasm',
  'drift_worker.js'
];
const WARM = [
  'assets/assets/fonts/MiSans-Regular.ttf',
  'canvaskit/chromium/canvaskit.wasm',
  'canvaskit/canvaskit.wasm',
  'sqlite3.wasm',
  'drift_worker.js',
  'assets/FontManifest.json',
  'assets/AssetManifest.bin.json',
  'assets/AssetManifest.bin',
  'version.json',
  'favicon.png',
  'icons/Icon-180.png',
  'icons/Icon-192.png',
  '.last_build_id',
  'assets/assets/1.5x/icon.png',
  'assets/assets/1.5x/splash_icon.png',
  'assets/assets/2.0x/icon.png',
  'assets/assets/2.0x/splash_icon.png',
  'assets/assets/3.0x/icon.png',
  'assets/assets/3.0x/splash_icon.png',
  'assets/assets/4.0x/icon.png',
  'assets/assets/4.0x/splash_icon.png',
  'assets/assets/icon.png',
  'assets/assets/splash_fullscreen.png',
  'assets/assets/splash_icon.png',
  'assets/assets/splash_mark_flutter.png',
  'assets/fonts/MaterialIcons-Regular.otf',
  'assets/NOTICES',
  'assets/packages/cupertino_icons/assets/CupertinoIcons.ttf',
  'assets/packages/flutter_lucide/lib/fonts/lucide.ttf',
  'assets/packages/liquid_glass_widgets/shaders/interactive_indicator.frag',
  'assets/packages/liquid_glass_widgets/shaders/lightweight_glass.frag',
  'assets/packages/liquid_glass_widgets/shaders/liquid_glass_geometry_blended.frag',
  'assets/packages/liquid_glass_widgets/shaders/liquid_glass_render.frag',
  'assets/packages/liquid_glass_widgets/shaders/progressive_blur.frag',
  'assets/shaders/ink_sparkle.frag',
  'assets/shaders/liquid_lens.frag',
  'assets/shaders/stretch_effect.frag',
  'dbcheck.html',
  'flutter.js',
  'icons/Icon-512.png',
  'icons/Icon-maskable-192.png',
  'icons/Icon-maskable-512.png',
  'main.dart.js_1.part.js',
  'main.dart.js_10.part.js',
  'main.dart.js_11.part.js',
  'main.dart.js_12.part.js',
  'main.dart.js_13.part.js',
  'main.dart.js_14.part.js',
  'main.dart.js_2.part.js',
  'main.dart.js_3.part.js',
  'main.dart.js_4.part.js',
  'main.dart.js_5.part.js',
  'main.dart.js_6.part.js',
  'main.dart.js_7.part.js',
  'main.dart.js_8.part.js',
  'main.dart.js_9.part.js',
  'assets/assets/guide/guide_01_calendar.png',
  'assets/assets/guide/guide_02_entry.png',
  'assets/assets/guide/guide_03_form.png',
  'assets/assets/guide/guide_04_form_bottom.png',
  'assets/assets/guide/guide_05_daydetail.png',
  'assets/assets/guide/guide_06_editdelete.png',
  'assets/assets/guide/guide_07_stats.png',
  'assets/assets/guide/guide_07b_income.png',
  'assets/assets/guide/guide_08_trend.png',
  'assets/assets/guide/guide_09_pie.png',
  'assets/assets/guide/guide_10_ledger.png',
  'assets/assets/guide/guide_11_perf.png',
  'assets/assets/guide/guide_12_holiday.png',
  'assets/assets/guide/guide_13_reminder.png',
  'assets/assets/guide/guide_14_theme.png',
  'assets/assets/guide/guide_15_backup.png',
  'assets/assets/guide/guide_16_settlement.png',
  'assets/assets/guide/guide_live_cal2.png',
  'assets/assets/guide/guide_live_calendar.png',
  'assets/assets/guide/guide_live_calprev.png',
  'assets/assets/guide/guide_live_day.png',
  'assets/assets/guide/guide_live_detail.png',
  'assets/assets/guide/guide_live_dialog.png',
  'assets/assets/guide/guide_live_form_end.png',
  'assets/assets/guide/guide_live_form_top.png',
  'assets/assets/guide/guide_live_holiday1.png',
  'assets/assets/guide/guide_live_holiday2.png',
  'assets/assets/guide/guide_live_holiday_cal.png',
  'assets/assets/guide/guide_live_holiday_dlg.png',
  'assets/assets/guide/guide_live_holiday_dlg2.png',
  'assets/assets/guide/guide_live_ledger1.png',
  'assets/assets/guide/guide_live_ledger_new.png',
  'assets/assets/guide/guide_live_ledger_part.png',
  'assets/assets/guide/guide_live_ledger_switch.png',
  'assets/assets/guide/guide_live_ledger_typed.png',
  'assets/assets/guide/guide_live_longpress.png',
  'assets/assets/guide/guide_live_my.png',
  'assets/assets/guide/guide_live_perf0.png',
  'assets/assets/guide/guide_live_perf_dlg.png',
  'assets/assets/guide/guide_live_perf_done.png',
  'assets/assets/guide/guide_live_perf_typed.png',
  'assets/assets/guide/guide_live_recycle.png',
  'assets/assets/guide/guide_live_recycle_empty.png',
  'assets/assets/guide/guide_live_rem_done.png',
  'assets/assets/guide/guide_live_rem_notif.png',
  'assets/assets/guide/guide_live_rem_off.png',
  'assets/assets/guide/guide_live_rem_on.png',
  'assets/assets/guide/guide_live_rem_pick.png',
  'assets/assets/guide/guide_live_settle_open.png',
  'assets/assets/guide/guide_live_settle_qr.png',
  'assets/assets/guide/guide_live_stats.png',
  'assets/assets/guide/guide_live_stats2.png',
  'assets/assets/guide/guide_live_t_adv.png',
  'assets/assets/guide/guide_live_t_ded.png',
  'assets/assets/guide/guide_live_t_leave.png',
  'assets/assets/guide/guide_live_t_sub.png',
  'assets/assets/guide/guide_live_t_work.png',
  'assets/assets/guide/guide_live_theme_a.png',
  'assets/assets/guide/guide_live_theme_big.png',
  'assets/assets/guide/guide_live_theme_dark.png',
  'assets/assets/guide/guide_live_theme_glass.png',
  'assets/assets/guide/guide_live_theme_glass2.png',
  'assets/assets/guide/guide_live_theme_sheet.png',
  'assets/assets/guide/guide_live_trend.png',
  'assets/assets/guide/guide_sheet_day.png',
  'assets/assets/guide/guide_sheet_form_adv.png',
  'assets/assets/guide/guide_sheet_form_ded.png',
  'assets/assets/guide/guide_sheet_form_end.png',
  'assets/assets/guide/guide_sheet_form_leave.png',
  'assets/assets/guide/guide_sheet_form_sub.png',
  'assets/assets/guide/guide_sheet_form_work.png',
  'assets/assets/guide/guide_sheet_longpress.png',
  'assets/assets/guide/guide_sheet_settle.png',
  'assets/assets/guide/guide_sheet_settle_qr.png'
];

let BASE = '';
let baseKnown = false;
let warmScheduled = false;
let minDone = false;
let warming = false;
let paused = false;
let failed = [];

async function post(payload) {
  const list = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
  for (const c of list) c.postMessage(payload);
}

function progressPayload(state, done, total, silent) {
  return {
    type: 'cache-progress', state: state, done: done, total: total,
    pct: total ? Math.round((done / total) * 100) : 0, failed: failed.length,
    silent: !!silent, version: VERSION,
  };
}

function urlOf(path) {
  return BASE ? BASE + path : path;
}

function isChromium() {
  const ua = (self.navigator && self.navigator.userAgent) || '';
  return /Chrome|Chromium|Edg\//.test(ua) && !/OPR\//.test(ua);
}

// 关键大件只接受「完整」响应：Safari 上出现过半包响应被写进缓存，
// 之后每次启动都拿半个 main.dart.js，表现为永久卡在启动图。
const MIN_BYTES = {
  'main.dart.js': 500000,
  'canvaskit/canvaskit.wasm': 1000000,
  'canvaskit/chromium/canvaskit.wasm': 1000000,
  'assets/assets/fonts/MiSans-Regular.ttf': 200000,
};

function intact(path, res) {
  if (!res) return false;
  if (!(res.ok || res.type === 'opaque')) return false;
  if (res.type === 'opaque') return true;
  const need = MIN_BYTES[path];
  if (!need) return true;
  const len = parseInt(res.headers.get('content-length') || '0', 10);
  return !len || len >= need;
}

function neededCore() {
  const ch = isChromium();
  return CORE.filter((p) => (ch
    ? !/^canvaskit\/canvaskit\.wasm$/.test(p)
    : !/^canvaskit\/chromium\/canvaskit\.wasm$/.test(p)));
}

// 新 index.html 里的 CDN 固定 sha 决定这一版资源从哪取；
// 取不到就退回同源，宁可慢一点也绝不把两套资源混进同一个缓存。
async function fetchNewIndex() {
  const res = await fetch('index.html', { cache: 'no-store' });
  if (!res || !res.ok) return null;
  const text = await res.text();
  const m = text.match(/https:\/\/cdn\.jsdelivr\.net\/gh\/[A-Za-z0-9._\-\/]+?@[0-9a-f]{7,40}\//);
  return { text: text, base: m ? m[0] : '' };
}

// 只下「小件壳」的场景：真·首次安装（本机还没有任何旧缓存），
// 这时没有可丢的东西，保持老的「首帧后再补大件」策略，不和新用户的首屏抢带宽。
const LITE_SHELL = ['index.html', 'flutter_bootstrap.js', 'manifest.json',
  'canvaskit/canvaskit.js', 'canvaskit/chromium/canvaskit.js'];

async function precacheShell(mode) {
  const cache = await caches.open(CACHE);
  const idx = await fetchNewIndex();
  if (!idx) throw new Error('index.html 获取失败，放弃本次切换');
  BASE = idx.base;
  baseKnown = true;
  await cache.put('index.html', new Response(idx.text, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  }));
  await cache.put('__base__', new Response(BASE));
  const all = neededCore();
  const need = (mode === 'full' ? all : all.filter((p) => LITE_SHELL.indexOf(p) !== -1))
    .filter((p) => p !== 'index.html');
  const bad = [];
  await Promise.all(need.map(async (path) => {
    const url = urlOf(path);
    try {
      const hit = await cache.match(url, { ignoreSearch: true });
      if (hit) return;
      let res = null;
      for (let i = 0; i < 2 && !intact(path, res); i += 1) {
        res = await fetch(new Request(url, { mode: BASE ? 'cors' : 'same-origin' }));
        if (!intact(path, res) && i === 0) await new Promise((r) => setTimeout(r, 800));
      }
      if (intact(path, res)) await cache.put(url, res);
      else bad.push(path);
    } catch (e) { bad.push(path); }
  }));
  if (mode === 'full' && bad.indexOf('main.dart.js') !== -1) throw new Error('主包未取全，放弃本次切换');
  console.log('[SW] v' + VERSION + ' 启动壳(' + mode + ')就绪'
    + (bad.length ? '（缺 ' + bad.join(',') + '）' : '') + ' base=' + (BASE || 'origin'));
}

self.addEventListener('install', (event) => {
  // 已有旧缓存 → 先把整包启动壳下完整，等用户点「立即更新」再切换（无损更新）
  // 真·首次安装 → 只下小件壳，保持老的「首帧后再补大件」，不抢首屏带宽
  event.waitUntil((async () => {
    let keys = [];
    try { keys = await caches.keys(); } catch (e) {}
    const hasVersioned = keys.some((k) => k.startsWith('jgb-v'));
    const hasAny = keys.some((k) => k.startsWith('jgb-v') || k.startsWith('jgb-web'));
    await precacheShell(hasAny ? 'full' : 'lite');
    // 旧方案（jgb-web-*）迁过来的第一次：旧页面的「立即更新」只会刷新、不发切换指令，
    // 必须立刻接管，否则用户永远换不到新逻辑；已在本方案上的后续版本一律等用户确认。
    if (!hasVersioned) {
      console.log('[SW] 首次版本化切换，立即接管');
      await self.skipWaiting();
    }
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.clients.claim();
    // 只清「旧版本缓存」，业务数据（IndexedDB / localStorage / OPFS）一律不碰
    const removed = [];
    try {
      const keys = await caches.keys();
      for (const k of keys) {
        if (k === CACHE) continue;
        if (CACHE_PREFIXES.some((p) => k.startsWith(p))) {
          if (await caches.delete(k)) removed.push(k);
        }
      }
    } catch (e) { console.warn('[SW] 清理旧缓存异常', e); }
    const cache = await caches.open(CACHE);
    try {
      const hit = await cache.match('__base__');
      if (hit) { BASE = (await hit.text()) || ''; baseKnown = true; }
    } catch (e) {}
    console.log('[SW] 激活 v' + VERSION + '，清理旧版本缓存: ' + (removed.join(',') || '无'));
    await post({ type: 'sw-activated', version: VERSION, removed: removed });
    try { post(progressPayload('idle', 0, WARM.length, true)); } catch (e) {}
  })());
});

async function primeMin() {
  const cache = await caches.open(CACHE);
  const min = ['main.dart.js', isChromium() ? 'canvaskit/chromium/canvaskit.wasm' : 'canvaskit/canvaskit.wasm',
    'assets/assets/fonts/MiSans-Regular.ttf'];
  await Promise.all(min.map(async (path) => {
    const url = urlOf(path);
    try {
      const hit = await cache.match(url, { ignoreSearch: true });
      if (hit) return;
      const res = await fetch(new Request(url, { mode: BASE ? 'cors' : 'same-origin' }));
      if (intact(path, res)) await cache.put(url, res);
    } catch (e) { console.warn('[SW] 关键件缓存失败', url, e); }
  }));
  try { post(progressPayload('min-ready', 0, WARM.length, true)); } catch (e) {}
}

const SMALL_SHELL = ['index.html', 'flutter_bootstrap.js', 'manifest.json',
  'canvaskit/canvaskit.js', 'canvaskit/chromium/canvaskit.js'];

async function primeSmall() {
  const cache = await caches.open(CACHE);
  await Promise.all(SMALL_SHELL.map(async (path) => {
    const url = path === 'index.html' ? 'index.html' : urlOf(path);
    try {
      const hit = await cache.match(url, { ignoreSearch: true });
      if (hit) return;
      const res = await fetch(new Request(url, { mode: path === 'index.html' || !BASE ? 'same-origin' : 'cors' }));
      if (res && res.ok) await cache.put(url, res);
    } catch (e) {}
  }));
}

async function cacheOne(cache, path) {
  const url = urlOf(path);
  const hit = await cache.match(url, { ignoreSearch: true });
  if (hit) return true;
  const res = await fetch(new Request(url, { mode: BASE ? 'cors' : 'same-origin' }));
  if (intact(path, res)) {
    await cache.put(url, res);
    return true;
  }
  return false;
}

async function warmAll() {
  if (warming) return;
  if (!baseKnown) return;
  warming = true;
  const ch = isChromium();
  const list = WARM.filter((p) => (ch
    ? !/^canvaskit\/canvaskit\./.test(p)
    : !/^canvaskit\/chromium\//.test(p)))
    .filter((p) => p !== 'assets/NOTICES');
  const total = list.length;
  let done = 0;
  failed = [];
  const queue = list.slice();
  const cache = await caches.open(CACHE);
  let pre = 0;
  for (const p of list) { if (await cache.match(urlOf(p), { ignoreSearch: true })) pre += 1; }
  const silent = pre >= Math.max(1, Math.floor(total * 0.5));
  await post(progressPayload('running', pre, total, silent));
  done = 0;

  const worker = async () => {
    while (queue.length) {
      if (paused) return;
      const path = queue.shift();
      try { await cacheOne(cache, path); } catch (e) { failed.push(path); }
      done += 1;
      if (done % 3 === 0 || queue.length === 0) {
        await post(progressPayload(paused ? 'paused' : 'running', pre + done, total, silent));
      }
    }
  };

  await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
  warming = false;
  if (paused) await post(progressPayload('paused', pre + done, total));
  else if (failed.length) await post(progressPayload('failed', total - failed.length, total, silent));
  else await post(progressPayload('done', total, total, silent));
  suffixMap = null;
}

function scheduleWarm(delay) {
  if (warming || warmScheduled) return;
  warmScheduled = true;
  setTimeout(() => { warmScheduled = false; warmAll(); }, delay);
}

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'skip-waiting') { self.skipWaiting(); return; }
  if (data.type === 'get-version') { post({ type: 'sw-version', version: VERSION }); return; }
  if (data.type === 'cache-base') {
    BASE = data.base || BASE;
    baseKnown = true;
    suffixMap = null;
    caches.open(CACHE).then((c) => c.put('__base__', new Response(BASE))).catch(() => {});
    setTimeout(() => { primeSmall(); }, 8000);
    return;
  }
  if (data.type === 'cache-min') {
    if (!minDone) { minDone = true; primeMin(); }
    return;
  }
  if (data.type === 'cache-start') { paused = false; failed = []; warmAll(); }
  else if (data.type === 'cache-pause') { paused = true; post(progressPayload('paused', 0, WARM.length)); }
  else if (data.type === 'cache-resume') { paused = false; if (!warming) warmAll(); }
  else if (data.type === 'cache-retry') { paused = false; failed = []; warmAll(); }
  else if (data.type === 'cache-progress-query') {
    caches.open(CACHE).then(async (cache) => {
      let cached = 0;
      for (const p of WARM) { if (await cache.match(urlOf(p), { ignoreSearch: true })) cached += 1; }
      const state = cached >= WARM.length ? 'done' : (paused ? 'paused' : 'running');
      post(progressPayload(state, cached, WARM.length));
    });
  }
});

let suffixMap = null;

async function suffixIndex(cache) {
  if (suffixMap) return suffixMap;
  const map = new Map();
  const keys = await cache.keys();
  for (const k of keys) {
    const u = k.url || '';
    let tail = '';
    const i = u.indexOf(CDN_PATH);
    if (i !== -1) tail = u.slice(i + CDN_PATH.length);
    else {
      const scope = self.registration.scope;
      tail = u.startsWith(scope) ? u.slice(scope.length) : u.replace(/^https?:\/\/[^/]+\//, '');
    }
    tail = tail.split('?')[0];
    if (tail && !map.has(tail)) map.set(tail, u);
  }
  suffixMap = map;
  return map;
}

const CDN_HOST_RE = /^(cdn|fastly|gcore)\.jsdelivr\.net$/;

function cacheable(url) {
  if (url.origin === self.location.origin) return true;
  return CDN_HOST_RE.test(url.hostname) && url.pathname.indexOf(CDN_PATH) !== -1;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!cacheable(url)) return;

  // 导航：本版缓存里的 index.html 就是「本版」的壳，命中即一体化启动；
  // 不再后台覆盖成线上新版，避免同一个缓存里混进另一版的壳。
  if (req.mode === 'navigate') {
    const p = url.pathname;
    if (!(p.endsWith('/') || p.endsWith('/index.html'))) return;
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match('index.html');
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res && res.ok) await cache.put('index.html', res.clone());
        return res;
      } catch (e) {
        return Response.error();
      }
    })());
    return;
  }

  async function matchBySuffix(cache, pathname) {
    const tail = pathname.charAt(0) === '/' ? pathname.slice(1) : pathname;
    if (!tail) return null;
    const idx = await suffixIndex(cache);
    const u = idx.get(tail);
    if (!u) return null;
    return cache.match(u, { ignoreSearch: true });
  }

  // 静态资源：本版缓存优先；未命中再联网补进本版缓存（补进来的仍是本版文件）
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (url.origin === self.location.origin) {
      const alt = await matchBySuffix(cache, url.pathname);
      if (alt) return alt;
    }
    try {
      const res = await fetch(req);
      if (res) {
        const tail = url.pathname.charAt(0) === '/' ? url.pathname.slice(1) : url.pathname;
        if (intact(tail, res)) {
          const key = url.search ? url.origin + url.pathname : req;
          await cache.put(key, res.clone());
        }
      }
      return res;
    } catch (e) {
      return (await cache.match('index.html')) || Response.error();
    }
  })());
});
