const C='morfova-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.url.includes('script.google'))return;
e.respondWith(fetch(q).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(q,c));return r}).catch(()=>caches.match(q)))});
