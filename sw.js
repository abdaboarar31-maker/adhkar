importScripts("adhkar.js");
var C="adhkar-v10",FC="adhkar-fonts",F=["./","index.html","style.css","app.js","adhkar.js","manifest.json","icon-192.png","icon-512.png","logo.png","mark.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(x){return x.addAll(F.map(function(u){return new Request(u,{cache:"reload"})}))}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x!==FC&&x!=="adhkar-set"}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){var q=e.request;if(q.method!=="GET")return;var u=new URL(q.url);
if(u.hostname.indexOf("fonts.g")==0){e.respondWith(caches.open(FC).then(function(c){return c.match(q).then(function(r){return r||fetch(q).then(function(t){c.put(q,t.clone());return t})})}));return}
if(u.origin!==location.origin)return;
e.respondWith(caches.match(q,{ignoreSearch:true}).then(function(r){
var net=fetch(q,{cache:"no-cache"}).then(function(t){if(t.ok){var k=t.clone();caches.open(C).then(function(c){c.put(q,k)})}return t}).catch(function(){return null});
return r||net.then(function(t){return t||caches.match("./")||caches.match("index.html")})}))});
function pick(){return caches.open("adhkar-set").then(function(x){return x.match("/adhkar-settings")}).then(function(r){return r?r.json():{}}).then(function(S){
var n=new Date(),m=n.getHours()*60+n.getMinutes(),best="morning",bd=1e9;
Object.keys(D).forEach(function(k){if(S[k]&&S[k].on===false)return;var t=(S[k]&&S[k].t)||D[k].t,p=t.split(":"),d=Math.abs(m-(+p[0]*60+ +p[1]));d=Math.min(d,1440-d);if(d<bd){bd=d;best=k}});return best}).catch(function(){return "morning"})}
var RM={morning:"حان وقت أذكار الصباح. اضغط لقراءتها.",evening:"حان وقت أذكار المساء. اضغط لقراءتها.",sleep:"حان وقت أذكار النوم. اضغط لقراءتها."};
function remind(k){return self.registration.showNotification("أذكاري",{body:RM[k],tag:"adhkar-"+k,lang:"ar",dir:"rtl",icon:"icon-192.png",badge:"icon-192.png",data:{k:k}})}
self.addEventListener("push",function(e){var p=null;try{p=e.data&&e.data.json()}catch(x){}e.waitUntil(p&&D[p.k]?remind(p.k):pick().then(remind))});
self.addEventListener("notificationclick",function(e){e.notification.close();var k=(e.notification.data||{}).k||"morning";
e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){var d=e.notification.data||{},u=d.u||"./?c="+k;if(l.length){l[0].navigate(u);return l[0].focus()}return clients.openWindow(u)}))});
