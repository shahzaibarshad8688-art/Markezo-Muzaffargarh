/* Markezo service worker: fast repeat visits and offline browsing */
var V="965c2fbb5e";
var SHELL="mz-shell-"+V,IMG="mz-img-v1";
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(SHELL).then(function(c){return c.addAll(["./","site.webmanifest","icon-192.png","icon-512.png"])}).catch(function(){}).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf("mz-shell-")===0&&k!==SHELL}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET")return;
  var u=new URL(r.url);if(u.origin!==location.origin)return;
  if(u.pathname.indexOf("/img/")>=0){
    /* images have a content hash in the URL, so a cached copy is always right */
    e.respondWith(caches.open(IMG).then(function(c){return c.match(r).then(function(hit){
      return hit||fetch(r).then(function(res){if(res.ok)c.put(r,res.clone());return res});
    })}));
    return;
  }
  /* pages: network first, fall back to the saved copy when offline */
  e.respondWith(fetch(r).then(function(res){
    if(res.ok){var cp=res.clone();caches.open(SHELL).then(function(c){c.put(r,cp)})}
    return res;
  }).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(hit){return hit||caches.match("./")})}));
});
