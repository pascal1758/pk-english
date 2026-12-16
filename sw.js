const CACHE='pk-english-v20-fix';
const FILES=["./", "style.css", "app.js","extra.js","ref.js","prem.js","premium.js", "enhancements.js", "dictionary.js", "pk-pro.js", "pk-enterprise.js", "notifications.js", "quality.js", "reading-course.js", "assessment-pro.js", "supabase-config.js", "account-system.js", "games-locks.js", "phrase-game-data.js", "v13.js", "v16.css", "content-30j.js", "content-6m.js", "content-5m.js", "content-debrouille.js", "content-bridge.js", "verbs-extra.js", "skills-pro.js", "daily-pro.js", "library.js", "community.js", "v13-config.js", "data.js", "manifest.json", "favicon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "img/semaine-01.jpg", "img/semaine-02.jpg", "img/semaine-03.jpg", "img/semaine-04.jpg", "img/semaine-05.jpg", "img/semaine-06.jpg", "img/semaine-07.jpg", "img/semaine-08.jpg", "img/semaine-09.jpg", "img/semaine-10.jpg", "img/semaine-11.jpg", "img/semaine-12.jpg", "img/semaine-13.jpg", "img/semaine-14.jpg", "img/semaine-15.jpg", "img/semaine-16.jpg", "img/semaine-17.jpg", "img/semaine-18.jpg", "img/semaine-19.jpg", "img/semaine-20.jpg", "img/semaine-21.jpg", "img/semaine-22.jpg", "img/semaine-23.jpg", "img/semaine-24.jpg"];
// Une réponse issue d'une redirection ne peut pas servir une navigation : on la reconstruit proprement.
async function clean(r){
  if(!r.redirected) return r;
  const b=await r.blob();
  return new Response(b,{status:r.status,statusText:r.statusText,headers:r.headers});
}
self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await Promise.all(FILES.map(async f=>{
      try{
        const r=await fetch(new Request(f,{cache:'reload',redirect:'follow'}));
        if(r.ok) await c.put(f==='./'?'./':f,await clean(r));
      }catch(_){}
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==location.origin) return;
  if(req.mode==='navigate'){
    e.respondWith((async()=>{
      try{
        const r=await fetch(req.url,{redirect:'follow'});
        const ok=await clean(r);
        if(r.ok){const c=await caches.open(CACHE);c.put('./',ok.clone())}
        return ok;
      }catch(_){
        const c=await caches.match('./');
        return c||new Response('Hors ligne',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});
      }
    })());
    return;
  }
  e.respondWith(caches.match(req).then(async hit=>{
    if(hit) return hit;
    const r=await fetch(req);
    if(r.ok){const c=await caches.open(CACHE);c.put(req,(await clean(r)).clone())}
    return r;
  }));
});


self.addEventListener('notificationclick',event=>{
  event.notification.close();
  const target=(event.notification.data&&event.notification.data.url)||'./#/';
  event.waitUntil((async()=>{
    const list=await clients.matchAll({type:'window',includeUncontrolled:true});
    for(const client of list){
      if('focus' in client){
        await client.focus();
        if('navigate' in client) await client.navigate(new URL(target,self.registration.scope).href);
        return;
      }
    }
    if(clients.openWindow) await clients.openWindow(new URL(target,self.registration.scope).href);
  })());
});
