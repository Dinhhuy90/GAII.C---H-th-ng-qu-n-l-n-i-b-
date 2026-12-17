/* GAII.C notification worker. No background push server is configured yet. */
'use strict';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const target=list.find(client=>client.url.includes('nhan-vien.html'));
  if(target){await target.focus();target.postMessage({type:'gaiic-open-notifications'});return}
  await self.clients.openWindow('./nhan-vien.html');
 })());
});
