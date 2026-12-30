var F=["index.html","style.css","data.js","app.js","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open("tt1").then(function(c){return c.addAll(F)}))});
self.addEventListener("fetch",function(e){e.respondWith(fetch(e.request).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
