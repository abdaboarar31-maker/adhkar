var W="https://adhkar-push.abdcode.workers.dev",V="BAOAcp9wpG9eMNft_BFzXL3rvb6jD0ZoaPYYfLbHMjOzjmecMUrQnOGlnBRGlxs5JY0cOvBVhUsl7PuEFkr_fsk";
var VER="1.4",NOTE="تذكير واحد بدل الأذكار، وعمل أفضل بدون إنترنت، وتحسينات بالشكل.",SITE="https://abdcode.pages.dev",CH="";
var WEL="اللهم اجعل هذا العمل خالصًا لوجهك الكريم، وأجره عنّي وعن جميع أموات المسلمين.\nنسأل الله أن ينفع به، ولا تنسونا من صالح دعائكم.",WSIGN="عبد أبو عرار";
var HAD=false,K=["morning","evening","sleep"],c="morning",i=0,n=0,S={},T="auto",dev="x",mq=matchMedia("(prefers-color-scheme:dark)");
function $(x){return document.getElementById(x)}
try{S=JSON.parse(localStorage.getItem("adhkar")||"{}");T=localStorage.getItem("adhkar-theme")||"auto";dev=localStorage.getItem("adhkar-dev");HAD=!!dev;if(!dev){dev=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem("adhkar-dev",dev)}}catch(e){S=S||{};dev=dev||"x"}
K.forEach(function(k){S[k]=S[k]||{t:D[k].t,on:true}});
var q=location.search.match(/c=(\w+)/);if(q&&D[q[1]])c=q[1];else{var nb=1e9,nw=new Date(),nm=nw.getHours()*60+nw.getMinutes();K.forEach(function(k){var p=S[k].t.split(":"),d=Math.abs(nm-(+p[0]*60+ +p[1]));d=Math.min(d,1440-d);if(d<nb){nb=d;c=k}})}
function st(t){var e=$("st");e.textContent=t;e.classList.add("on");clearTimeout(st.t);st.t=setTimeout(function(){e.classList.remove("on")},3500)}
function save(){try{localStorage.setItem("adhkar",JSON.stringify(S))}catch(e){}sync()}
function show(){var d=D[c].l[i];document.body.dataset.c=c;$("tx").textContent=d[0];$("sr").textContent="يُقال "+d[2];$("cn").textContent=ar(n);$("ct").textContent="من "+ar(d[1]);$("ix").textContent=ar(i+1)+" / "+ar(D[c].l.length);$("wt").style.transform="translateY("+(120-130*(n/d[1]))+"px)";$("tx").parentNode.scrollTop=0;
Array.prototype.forEach.call(document.querySelectorAll(".tab"),function(b){b.setAttribute("aria-selected",b.dataset.k==c)})}
var HR={morning:[3,4,5,6,7,8,9,10,11],evening:[12,13,14,15,16,17,18,19,20,21],sleep:[20,21,22,23,0,1,2,3]};
function p2(n){return (n<10?"0":"")+n}
function hl(h){return ((h%12)||12)+" "+(h<12?"ص":"م")}
function rs(){var k=c,t=S[k].t.split(":"),hh=+t[0],mm=+t[1];if(HR[k].indexOf(hh)<0){hh=HR[k][0];mm=0;S[k].t=p2(hh)+":00"}
var ho=HR[k].map(function(h){return '<option value="'+h+'"'+(h==hh?" selected":"")+'>'+hl(h)+'</option>'}).join(""),mo="";for(var m=0;m<60;m++)mo+='<option value="'+m+'"'+(m==mm?" selected":"")+'>'+p2(m)+'</option>';
$("set").innerHTML='<div class="row"><span>تنبيه '+D[k].n+'</span><div class="tp"><select id="hs" aria-label="الساعة">'+ho+'</select><b>:</b><select id="ms" aria-label="الدقيقة">'+mo+'</select></div><label class="sw"><input type="checkbox" id="on"'+(S[k].on?" checked":"")+' aria-label="تفعيل"><i></i></label></div>';
function ch(){S[k].t=p2(+$("hs").value)+":"+p2(+$("ms").value);save()}
$("hs").onchange=ch;$("ms").onchange=ch;$("on").onchange=function(){S[k].on=this.checked;save()}}
$("tabs").innerHTML=K.map(function(k){return '<button class="tab" role="tab" data-k="'+k+'">'+D[k].n+'</button>'}).join("");
$("tabs").onclick=function(e){var k=e.target.dataset.k;if(k){c=k;i=0;n=0;show();rs()}};
$("ring").onpointerdown=function(){var d=D[c].l[i];if(n<d[1])n++;if(navigator.vibrate)navigator.vibrate(15);show();if(n>=d[1]&&i<D[c].l.length-1)setTimeout(function(){i++;n=0;show()},450)};
$("nx").onclick=function(){if(i<D[c].l.length-1){i++;n=0;show()}};
$("pv").onclick=function(){if(i>0){i--;n=0;show()}};
var R=document.documentElement,TI={auto:"◐",light:"☀",dark:"☾"},TL={auto:"تلقائي حسب الهاتف",light:"الوضع النهاري",dark:"الوضع الليلي"};
function th(){R.dataset.theme=T;$("th").textContent=TI[T]}
$("th").onclick=function(){T=T=="auto"?"light":T=="light"?"dark":"auto";try{localStorage.setItem("adhkar-theme",T)}catch(e){}th();st(TL[T])};
if(mq.addEventListener)mq.addEventListener("change",th);else mq.addListener(th);
document.addEventListener("gesturestart",function(e){e.preventDefault()});
function ok(){$("en").classList.add("done");$("en").setAttribute("aria-label","الإشعارات مفعّلة")}
function b64(s){var p="=".repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(r,function(x){return x.charCodeAt(0)})}
function sync(){if(!navigator.serviceWorker)return;
try{caches.open("adhkar-set").then(function(x){x.put("/adhkar-settings",new Response(JSON.stringify(S)))})}catch(e){}
navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription()}).then(function(s){
if(s&&W.indexOf("YOUR")<0)fetch(W+"/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({dev:dev,sub:s,settings:S,tz:Intl.DateTimeFormat().resolvedOptions().timeZone})}).catch(function(){})}).catch(function(){})}
$("en").onclick=async function(){
var b=$("en");b.classList.remove("go");void b.offsetWidth;b.classList.add("go");
if(!("Notification" in window)||!("PushManager" in window)){st("أضف البرنامج إلى الشاشة الرئيسية ثم افتحه من الأيقونة لتفعيل الإشعارات.");return}
if(V.indexOf("YOUR")>=0||W.indexOf("YOUR")>=0){st("لم يُضبط عنوان الخادم ومفتاح الإشعارات بعد.");return}
try{var p=await Notification.requestPermission();if(p!=="granted"){st("لم يُسمح بالإشعارات. يمكنك السماح بها من إعدادات الجهاز.");return}
var r=await navigator.serviceWorker.ready;var s=await r.pushManager.getSubscription()||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(V)});
await sync();ok();st("تم تفعيل الإشعارات بنجاح.")}catch(e){st("تعذّر تفعيل الإشعارات. حاول مرة أخرى.")}};
if("serviceWorker" in navigator){if(navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener("controllerchange",function(){location.reload()});navigator.serviceWorker.register("sw.js").then(function(r){r.update();sync()}).catch(function(){})}
if(!(matchMedia("(display-mode: standalone)").matches||navigator.standalone))$("hint").hidden=false;
$("vr").textContent="الإصدار "+VER;
$("lk").innerHTML=[["موقعي",SITE,'<img src="logo.png" alt="">'],["قناتي",CH,'<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5 3-5 3z"/></svg>']].filter(function(x){return x[1]}).map(function(x){return '<a class="tl" href="'+x[1]+'" target="_blank" rel="noopener">'+x[2]+'<span>'+x[0]+'</span></a>'}).join("");
$("inf").onclick=function(){$("sh").classList.add("on");$("sh").setAttribute("aria-hidden","false")};
function cl(){$("sh").classList.remove("on");$("sh").setAttribute("aria-hidden","true")}
$("sx").onclick=cl;$("sh").onclick=function(e){if(e.target===this)cl()};
var RV=0,RT=null;
try{RT=JSON.parse(localStorage.getItem("adhkar-rating")||"null")}catch(e){}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function sp(v){Array.prototype.forEach.call($("stars").children,function(b){b.classList.toggle("on",+b.dataset.v<=v)})}
$("stars").innerHTML=[1,2,3,4,5].map(function(i){return '<button data-v="'+i+'" aria-label="'+i+' من 5">★</button>'}).join("");
function rl(){if(!RT)return;RV=RT.s;sp(RV);$("stars").classList.add("fx");$("rm").hidden=$("rn").hidden=$("rb").hidden=true;
var rem=(RT.c||0)+1800000-Date.now();if(rem<=0){$("rd").hidden=true;$("rsg").textContent="";return}
$("rd").innerHTML='<b>شكرًا لتقييمك'+(RT.m?' يا '+esc(RT.m):'')+'</b>'+(RT.n?'<br>«'+esc(RT.n)+'»':'')+(RT.e?'':'<br><button id="re">تعديل التقييم</button>');$("rd").hidden=false;
if($("re"))$("re").onclick=function(){$("rsg").textContent="";$("stars").classList.remove("fx");$("rd").hidden=true;$("rm").hidden=$("rn").hidden=$("rb").hidden=false;$("rm").value=RT.m||"";$("rn").value=RT.n||""};
clearTimeout(rl.t);rl.t=setTimeout(rl,rem+500)}
$("stars").onclick=function(e){var v=+e.target.dataset.v;if(!v)return;RV=v;sp(v);$("rm").hidden=$("rn").hidden=$("rb").hidden=false};
$("rb").onclick=function(){if(!RV)return;var b=$("rb"),g=$("rsg"),ed=!!RT,m=$("rm").value.trim().slice(0,40),n=$("rn").value.trim().slice(0,300);
b.disabled=true;b.textContent="جارٍ الإرسال...";g.className="rsg";g.textContent="";
fetch(W+"/rate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({dev:dev,s:RV,m:m,n:n,v:VER})}).then(function(r){
if(r.status==429)throw "انتظر بضع ثوانٍ ثم أعد المحاولة.";
if(r.status==403){if(RT){RT.e=1;try{localStorage.setItem("adhkar-rating",JSON.stringify(RT))}catch(e){}rl()}throw "لا يمكن تعديل التقييم بعد الآن."}
if(!r.ok)throw "تعذّر إرسال التقييم، حاول مرة أخرى.";
RT={s:RV,m:m,n:n,c:(RT&&RT.c)||Date.now(),e:ed?1:0};try{localStorage.setItem("adhkar-rating",JSON.stringify(RT))}catch(e){}
rl();g.className="rsg ok";g.textContent=ed?"✓ تم تعديل تقييمك":"✓ تم إرسال تقييمك"}).catch(function(e){g.className="rsg er";g.textContent=typeof e=="string"?e:"تعذّر الاتصال، تحقق من الإنترنت."}).then(function(){b.disabled=false;b.textContent="إرسال التقييم"})};
rl();
document.addEventListener("visibilitychange",function(){if(!document.hidden)sync()});
th();show();rs();
if("Notification" in window&&Notification.permission==="granted")ok();
function showUp(){var o=null;try{o=localStorage.getItem("adhkar-ver")}catch(e){}
if(o===VER)return;
if(o||HAD){$("un").textContent=NOTE;$("uv").textContent="الإصدار "+VER;$("up").classList.add("on");$("up").setAttribute("aria-hidden","false");$("uo").onclick=function(){try{localStorage.setItem("adhkar-ver",VER)}catch(e){}$("up").classList.remove("on");$("up").setAttribute("aria-hidden","true")}}
else{try{localStorage.setItem("adhkar-ver",VER)}catch(e){}}}
var wd=null;try{wd=localStorage.getItem("adhkar-welcome")}catch(e){}
if(!wd){$("wm").textContent=WEL;$("sg").textContent=WSIGN;$("wl").classList.add("on");$("wl").setAttribute("aria-hidden","false");$("wo").onclick=function(){try{localStorage.setItem("adhkar-welcome","1")}catch(e){}$("wl").classList.remove("on");$("wl").setAttribute("aria-hidden","true");showUp()}}else showUp();
