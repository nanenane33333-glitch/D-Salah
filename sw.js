const CACHE_NAME = 'dsalah-offline-v3';
const OFFLINE_HTML = '<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#020617;color:#fff;font-family:sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;text-align:center;padding:20px;"><div style="font-size:54px;margin-bottom:16px;">&#128225;</div><div style="font-size:20px;font-weight:bold;color:#38bdf8;margin-bottom:10px;">\u0646\u0638\u0627\u0645 \u062F\u0643\u062A\u0648\u0631 \u0635\u0644\u0627\u062D \u0644\u0627 \u064A\u0639\u0645\u0644</div><div style="font-size:16px;color:#cbd5e1;margin-bottom:24px;">\u0627\u0644\u0631\u062C\u0627\u0621 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A</div><button onclick="location.reload()" style="padding:12px 28px;background:#0284c7;color:#fff;border:none;border-radius:12px;font-size:15px;font-weight:bold;">&#128260; \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629</button></body></html>'.replace(/\\u([0-9a-fA-F]{4})/g,(_,g)=>String.fromCharCode(parseInt(g,16)));

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(['./', './index.html', './icon.png', './bg.jpg']).catch(() => {})));
});
self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', e => {
  if (e.request.url.includes('icon.png') || e.request.url.includes('bg.jpg')) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const cl = res.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, cl)); return res; }))); return; } if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
        return res;
      }).catch(() => caches.match('./index.html').then(r => r || new Response(OFFLINE_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })))
    );
  }
});