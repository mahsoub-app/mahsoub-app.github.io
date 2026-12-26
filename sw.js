self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){e.waitUntil(self.registration.showNotification('المحسوب',{body:'عندك جديد على السيستم. دوس وشوفه.',icon:'/icon-192.png',dir:'rtl',lang:'ar',tag:'mhs',renotify:true,vibrate:[200,100,200]}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++)if('focus' in l[i]){l[i].postMessage({mhs:'open'});return l[i].focus()}return self.clients.openWindow('/?app=1')}))});
