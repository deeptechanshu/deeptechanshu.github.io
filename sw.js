const C="ks-v9",F=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./p-face.jpg","./p-square.jpg","./p-banner.jpg","./p-pune.jpg","./p-infosys.jpg","./p-teacher.jpg","./p-desk.jpg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
