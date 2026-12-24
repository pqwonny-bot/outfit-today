var V = "of-v14", CORE = ["./", "index.html", "style.css?v=14", "app.js?v=14", "manifest.json", "icon-192.png", "icon-512.png", "trends.json", "guides.json", "looks.json"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(CORE).catch(function () {}); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var r = e.request; if (r.method !== "GET") return;
  var u = new URL(r.url);
  if (u.hostname.indexOf("open-meteo") >= 0 || u.hostname.indexOf("geocoding") >= 0) return;
  var img = u.hostname.indexOf("cloudfront.net") >= 0;
  if (img) { e.respondWith(caches.match(r).then(function (m) { return m || fetch(r).then(function (res) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); return res; }); })); return; }
  if (u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(function (res) { var cp = res.clone(), key = /\.json$/.test(u.pathname) ? u.origin + u.pathname : r; if (res.ok) caches.open(V).then(function (c) { c.put(key, cp); }); return res; }).catch(function () { return caches.match(r, { ignoreSearch: /\.json$/.test(u.pathname) }).then(function (m) { return m || caches.match("index.html"); }); }));
});
