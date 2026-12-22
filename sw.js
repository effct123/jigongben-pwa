// 记工本 PWA 离线缓存（构建脚本自动生成，勿手改）
const VERSION = 'c85b411695';
const CACHE = 'jgb-web-' + VERSION;
const PRECACHE = [
  'index.html',
  '.last_build_id',
  'assets/AssetManifest.bin',
  'assets/AssetManifest.bin.json',
  'assets/assets/1.5x/icon.png',
  'assets/assets/1.5x/splash_icon.png',
  'assets/assets/2.0x/icon.png',
  'assets/assets/2.0x/splash_icon.png',
  'assets/assets/3.0x/icon.png',
  'assets/assets/3.0x/splash_icon.png',
  'assets/assets/4.0x/icon.png',
  'assets/assets/4.0x/splash_icon.png',
  'assets/assets/fonts/MiSans-Regular.ttf',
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
  'assets/assets/guide/guide_sheet_settle_qr.png',
  'assets/assets/icon.png',
  'assets/assets/splash_fullscreen.png',
  'assets/assets/splash_icon.png',
  'assets/assets/splash_mark_flutter.png',
  'assets/FontManifest.json',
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
  'canvaskit/canvaskit.js',
  'canvaskit/canvaskit.wasm',
  'canvaskit/chromium/canvaskit.js',
  'canvaskit/chromium/canvaskit.wasm',
  'canvaskit/webparagraph/canvaskit.js',
  'canvaskit/webparagraph/canvaskit.wasm',
  'drift_worker.js',
  'favicon.png',
  'flutter.js',
  'flutter_bootstrap.js',
  'flutter_service_worker.js',
  'icons/Icon-180.png',
  'icons/Icon-192.png',
  'icons/Icon-512.png',
  'icons/Icon-maskable-192.png',
  'icons/Icon-maskable-512.png',
  'main.dart.js',
  'manifest.json',
  'sqlite3.wasm',
  'version.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // 逐个加入：个别资源失败（如 CDN 字体）不阻断整体安装
    await Promise.all(PRECACHE.map(async (url) => {
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res.ok || res.type === 'opaque') await cache.put(url, res);
      } catch (e) {
        console.warn('[SW] 预缓存失败', url, e);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('jgb-web-') && k !== CACHE)
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;

  // 导航：优先网络（拿新版），断网回退到缓存的 index.html，保证离线可启动
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(CACHE);
        cache.put('index.html', fresh.clone());
        return fresh;
      } catch (e) {
        const cache = await caches.open(CACHE);
        return (await cache.match('index.html')) || Response.error();
      }
    })());
    return;
  }

  if (!sameOrigin) return;

  // 静态资源：缓存优先，后台静默更新
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) {
      fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); }).catch(() => {});
      return hit;
    }
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (e) {
      return (await cache.match('index.html')) || Response.error();
    }
  })());
});
