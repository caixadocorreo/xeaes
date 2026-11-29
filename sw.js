/* Service worker: permite abrir a app sen conexión. Rede primeiro (revisando sempre se hai versión nova) e copia gardada de reserva. */
var VERSION = 'obradoiros-v18';
var ARQUIVOS = ['./', 'index.html', 'config.js', 'datos-exemplo.js', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){ return c.addAll(ARQUIVOS).then(function(){ return Promise.all(['logo.svg','logo-xunta.svg','logo-xacobeo.svg','logo-cfr.svg','logo-cfr-branco.svg','XuntaSans-Regular.woff2','XuntaSans-Bold.woff2','qr-app.svg'].map(function(f){ return c.add(f).catch(function(){}); })); }); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k!==VERSION; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
function rede(req){
  return new Promise(function(ok,ko){
    var t=setTimeout(function(){ ko(new Error('timeout')); },4000);
    fetch(req.url,{cache:'no-cache'}).then(function(r){ clearTimeout(t); ok(r); }, function(er){ clearTimeout(t); ko(er); });
  });
}
self.addEventListener('fetch', function(e){
  var req=e.request, url=new URL(req.url);
  if(req.method!=='GET' || url.origin!==location.origin) return;
  e.respondWith(
    rede(req).then(function(r){
      if(r && r.ok){ var copia=r.clone(); caches.open(VERSION).then(function(c){ c.put(req,copia); }); }
      return r;
    }).catch(function(){
      return caches.match(req, {ignoreSearch:true}).then(function(r){ return r || caches.match('index.html'); });
    })
  );
});
