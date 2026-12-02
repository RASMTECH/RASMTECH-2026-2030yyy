/* RASM 360 PWA service worker — network-first app shell, no Firebase/API caching. */
'use strict';
const CACHE_NAME='rasm360-app-shell-v1';
const APP_SHELL=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-512-maskable.png'];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);
    await Promise.all(APP_SHELL.map(async url=>{try{await cache.add(new Request(url,{cache:'reload'}));}catch(err){console.warn('RASM 360 shell item not cached:',url,err);}}));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('rasm360-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return; // Firebase and third-party requests stay network-only.
  if(request.mode==='navigate'){
    event.respondWith((async()=>{
      try{
        const response=await fetch(request);
        if(response&&response.ok){const cache=await caches.open(CACHE_NAME);cache.put('./index.html',response.clone()).catch(()=>{});}
        return response;
      }catch(_){return (await caches.match('./index.html'))||Response.error();}
    })());
    return;
  }
  if(APP_SHELL.some(path=>new URL(path,self.location.href).href===url.href)){
    event.respondWith((async()=>{
      const cached=await caches.match(request);if(cached)return cached;
      return fetch(request);
    })());
  }
});
