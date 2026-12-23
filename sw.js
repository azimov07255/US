const C='chat-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','config.js','manifest.json','icon.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'])).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&u.host!=='cdn.jsdelivr.net'))return;
  const net=fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(net.catch(()=>caches.match(e.request)));
});
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('Ikkimiz',{body:'Yangi xabar',icon:'icon.png'})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
