// 记工本 PWA 离线缓存（构建脚本自动生成，勿手改）
// 首屏不等缓存；缓存进度可见可暂停；二次打开走本地（或 CDN）缓存。
const VERSION = 'cb1954cb25';
// 固定缓存名：发版只做增量补齐，不再让用户整包重下
const CACHE = 'jgb-web-static';
const LEGACY = 'jgb-web-';
const MANIFEST = '__manifest__';
// 允许 jsDelivr 的三个官方镜像域，镜像竞速选谁都能命中缓存
const CDN_HOST_RE = /^(cdn|fastly|gcore)\.jsdelivr\.net$/;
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
  'assets/assets/fonts/MiSans-Regular.ttf'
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
    silent: !!silent,
  };
}

function urlOf(path) {
  return BASE ? BASE + path : path;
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
  if (res.type === 'opaque') return true; // 不透明响应读不到长度，只能信任
  const need = MIN_BYTES[path];
  if (!need) return true;
  const len = parseInt(res.headers.get('content-length') || '0', 10);
  return !len || len >= need;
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

// 启动壳也按 base 取（index.html 例外：永远缓存本站的那一份，导航回退要用它）
// 最小可用集：只下「下次启动秒开」必需的 3 件（主包 + 引擎 wasm + 首屏字体）。
// 先完成它，用户下次进来就命中缓存，不必等 15MB 全下完。
async function primeMin() {
  const cache = await caches.open(CACHE);
  const ua1 = (self.navigator && self.navigator.userAgent) || '';
  const ch1 = /Chrome|Chromium|Edg\//.test(ua1) && !/OPR\//.test(ua1);
  const min = [
    'main.dart.js',
    ch1 ? 'canvaskit/chromium/canvaskit.wasm' : 'canvaskit/canvaskit.wasm',
    'assets/assets/fonts/MiSans-Regular.ttf',
  ];
  await Promise.all(min.map(async (path) => {
    const url = urlOf(path);
    try {
      const hit = await cache.match(url, { ignoreSearch: true });
      if (hit) return;
      const res = await fetch(new Request(url, { mode: BASE ? 'cors' : 'same-origin' }));
      if (intact(path, res)) await cache.put(url, res);
    } catch (e) {
      console.warn('[SW] 关键件缓存失败', url, e);
    }
  }));
  try { post(progressPayload('min-ready', 0, WARM.length, true)); } catch (e) {}
}

async function primeCore() {
  const cache = await caches.open(CACHE);
  const ua0 = (self.navigator && self.navigator.userAgent) || '';
  const chromium0 = /Chrome|Chromium|Edg\//.test(ua0) && !/OPR\//.test(ua0);
  const core = CORE.filter((p) => (chromium0
    ? !/^canvaskit\/canvaskit\.wasm$/.test(p)
    : !/^canvaskit\/chromium\/canvaskit\.wasm$/.test(p)));
  await Promise.all(core.map(async (path) => {
    const url = path === 'index.html' ? 'index.html' : urlOf(path);
    try {
      const hit = await cache.match(url, { ignoreSearch: true });
      if (hit) return;
      const res = await fetch(new Request(url, { mode: path === 'index.html' || !BASE ? 'same-origin' : 'cors' }));
      if (intact(path, res)) await cache.put(url, res);
    } catch (e) {
      console.warn('[SW] 启动壳缓存失败', url, e);
    }
  }));
}

// 只补小件（几百 KB 级），不碰主包/wasm/字体，避免和首帧抢带宽
const SMALL_SHELL = [
  'index.html',
  'flutter_bootstrap.js',
  'manifest.json',
  'canvaskit/canvaskit.js',
  'canvaskit/chromium/canvaskit.js',
];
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

async function warmAll() {
  if (warming) return;
  // base 未知时先不下手：否则会把同源和 CDN 两套 URL 都缓存一遍
  if (!baseKnown) return;
  warming = true;
  await primeCore();
  // 只预热当前内核真正会用的那套 CanvasKit（两套都缓存会白占 ~7 MB）
  const ua = (self.navigator && self.navigator.userAgent) || '';
  const isChromium = /Chrome|Chromium|Edg\//.test(ua) && !/OPR\//.test(ua);
  const list = WARM.filter((p) => (isChromium
    ? !/^canvaskit\/canvaskit\./.test(p)
    : !/^canvaskit\/chromium\//.test(p)))
    .filter((p) => p !== 'assets/NOTICES');
  const total = list.length;
  let done = 0;
  failed = [];
  const queue = list.slice();
  const cache = await caches.open(CACHE);
  // 增量判断：已有一半以上就不用再让用户盯着进度条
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
  // 清掉上一版遗留（旧 pin 的同一文件），避免条目越滚越多
  try {
    const scopeUrl = self.registration.scope;
    const expect = new Set();
    for (const p of CORE) {
      if (p === 'index.html') continue;
      expect.add(new URL(urlOf(p), scopeUrl).href);
    }
    for (const p of WARM) expect.add(new URL(urlOf(p), scopeUrl).href);
    expect.add(new URL('index.html', scopeUrl).href);
    let removed = 0;
    for (const k of await cache.keys()) {
      const u = (k.url || '').split('?')[0];
      if (u.indexOf('__base__') !== -1) continue;
      if (expect.has(u)) continue;
      await cache.delete(k);
      removed += 1;
    }
    if (removed) suffixMap = null;
  } catch (e) {}
  suffixMap = null;
}

async function readBase() {
  const cache = await caches.open(CACHE);
  const hit = await cache.match('__base__');
  if (hit) { BASE = (await hit.text()) || ''; baseKnown = true; }
}

function scheduleWarm(delay) {
  if (warming || warmScheduled) return;
  warmScheduled = true;
  setTimeout(() => { warmScheduled = false; warmAll(); }, delay);
}

self.addEventListener('install', (event) => {
  // 不等任何下载：安装完成立刻接管，避免首次访问被缓存拖住
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.clients.claim();
    const cache = await caches.open(CACHE);
    // 版本升级：把旧缓存里的文件本地搬过来（不重新下载），再删旧库
    try {
      const keys = await caches.keys();
      const olds = keys.filter((k) => k.startsWith(LEGACY) && k !== CACHE);
      for (const k of olds) {
        try {
          const oc = await caches.open(k);
          const reqs = await oc.keys();
          for (const r of reqs) {
            const u = r.url || '';
            if (u.indexOf(MANIFEST) !== -1) continue;
            const exist = await cache.match(u, { ignoreSearch: true });
            if (exist) continue;
            const res = await oc.match(r);
            if (res) await cache.put(u, res.clone());
          }
        } catch (e) { console.warn('[SW] 迁移旧缓存失败', k, e); }
        await caches.delete(k);
      }
    } catch (e) { console.warn('[SW] 缓存迁移异常', e); }
    await readBase();
    // 不再自动全量预热：129 个文件 32.8MB 逐个小请求会被限速，
    // 用户看到的就是「正在缓存」慢慢爬。改为按需缓存（用到才下载）。
    try { post(progressPayload('idle', 0, WARM.length, true)); } catch (e) {}
  })());
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'cache-base') {
    BASE = data.base || '';
    baseKnown = true;
    suffixMap = null;
    caches.open(CACHE).then((c) => c.put('__base__', new Response(BASE))).catch(() => {});
    // 启动壳延后补：首帧正在抢带宽（main.dart.js + canvaskit ≈14MB），
    // 立刻并发下载会让首屏从 8 秒拖到 20 秒以上，用户看到的就是「卡在 logo」。
    // 这里只补「小件」；主包/引擎 wasm/字体这些大件一律等首帧后的 cache-min，
    // 绝不在首帧还没出来时并发重下（弱网下那是雪上加霜）。
    setTimeout(() => { primeSmall(); }, 8000);
    return;
  }
  if (data.type === 'cache-min') {
    // 首帧已出现：此刻主包/wasm 已在浏览器 HTTP 缓存里，搬到 Cache Storage 几乎不花流量。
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

// 路径后缀 -> 缓存 URL 的内存索引（只建一次，缓存变动时置空重建）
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

function cacheable(url) {
  if (url.origin === self.location.origin) return true;
  return CDN_HOST_RE.test(url.hostname) && url.pathname.indexOf(CDN_PATH) !== -1;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!cacheable(url)) return;

  // 导航：只有「启动壳」路径（站点根 / index.html）才用缓存秒开，
  // 其余页面（如 dbcheck.html）必须走网络，否则任何页面都会被换成 App 首页。
  if (req.mode === 'navigate') {
    const p = url.pathname;
    if (!(p.endsWith('/') || p.endsWith('/index.html'))) return;
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match('index.html');
      const refresh = fetch(req).then(async (res) => {
        if (res && res.ok) await cache.put('index.html', res.clone());
        return res;
      }).catch(() => null);
      return hit || (await refresh) || Response.error();
    })());
    return;
  }

  // 同源请求若命中不到，按路径后缀回查 CDN 地址的缓存条目
  // （首次安装从 CDN 下载，之后页面走同源，由这里复用缓存，避免每次都重下 6MB 主包）
  async function matchBySuffix(cache, pathname) {
    const tail = pathname.charAt(0) === '/' ? pathname.slice(1) : pathname;
    if (!tail) return null;
    const idx = await suffixIndex(cache);
    const url = idx.get(tail);
    if (!url) return null;
    return cache.match(url, { ignoreSearch: true });
  }

  // 静态资源：缓存优先。CDN 带 sha 的资源内容永不变，命中后不做后台重下
  // （弱网下那次「静默更新」会和首屏抢带宽，把主包白下两遍）；
  // 只有同源资源（回退线路，文件名不带 sha）才后台刷新保证不发陈旧版。
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) {
      if (url.origin === self.location.origin) {
        fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); }).catch(() => {});
      }
      return hit;
    }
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
