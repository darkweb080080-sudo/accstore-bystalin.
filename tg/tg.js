(function(){
var tg = window.Telegram && Telegram.WebApp;
try{ if(tg){ tg.ready(); tg.expand(); try{ tg.disableVerticalSwipes(); }catch(x){} } }catch(e){}
var SVG = {
 uc:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#FFD23F" stroke="#E8960E" stroke-width="4"/><text x="32" y="40" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="22" fill="#B96A00">UC</text></svg>',
 rent:'<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="22" fill="#fff"/><path d="M32 20v15l10 6" stroke="#FF8A00" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M24 8h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>',
 market:'<svg viewBox="0 0 64 64"><path d="M10 22h44l-4 32H14L10 22z" fill="#FFD23F" stroke="#E8960E" stroke-width="4" stroke-linejoin="round"/><path d="M22 22a10 10 0 0120 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
 sell:'<svg viewBox="0 0 64 64"><circle cx="32" cy="22" r="11" fill="#fff"/><path d="M10 54c2-12 11-18 22-18s20 6 22 18" fill="#fff"/><circle cx="46" cy="44" r="12" fill="#2ED47A"/><path d="M40 44l4 4 8-9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 pp:'<svg viewBox="0 0 64 64"><ellipse cx="32" cy="46" rx="20" ry="8" fill="#E8960E"/><ellipse cx="32" cy="40" rx="20" ry="8" fill="#FFD23F"/><ellipse cx="32" cy="32" rx="20" ry="8" fill="#E8960E"/><ellipse cx="32" cy="26" rx="20" ry="8" fill="#FFD23F"/><text x="32" y="30" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="12" fill="#B96A00">PP</text></svg>',
 earn:'<svg viewBox="0 0 64 64"><rect x="8" y="16" width="48" height="34" rx="6" fill="#2ED47A"/><circle cx="32" cy="33" r="10" fill="#FFD23F" stroke="#E8960E" stroke-width="3"/><text x="32" y="38" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="13" fill="#B96A00">$</text></svg>',
 top:'<svg viewBox="0 0 64 64"><path d="M18 10h28v14a14 14 0 01-28 0V10z" fill="#FFD23F" stroke="#E8960E" stroke-width="4"/><path d="M18 14H8v6a10 10 0 0010 10M46 14h10v6a10 10 0 01-10 10" fill="none" stroke="#E8960E" stroke-width="4"/><rect x="26" y="38" width="12" height="10" fill="#E8960E"/><rect x="18" y="48" width="28" height="7" rx="2" fill="#FFD23F"/></svg>',
 mysell:'<svg viewBox="0 0 64 64"><rect x="10" y="12" width="34" height="42" rx="6" fill="#fff"/><path d="M18 24h18M18 33h18M18 42h10" stroke="#6C5CFF" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="44" r="12" fill="#FFD23F" stroke="#E8960E" stroke-width="3"/><text x="46" y="49" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="14" fill="#B96A00">$</text></svg>',
 garant:'<svg viewBox="0 0 64 64"><path d="M32 6l20 8v16c0 14-9 22-20 27C21 52 12 44 12 30V14z" fill="#2ED47A" stroke="#13935a" stroke-width="3"/><path d="M22 32l7 7 14-15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 admin:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="10" fill="#fff"/><path d="M32 6v10M32 48v10M6 32h10M48 32h10M14 14l7 7M43 43l7 7M50 14l-7 7M21 43l-7 7" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>'
};
var COL = {uc:'linear-gradient(135deg,#FFB02E,#FF7A00)',rent:'linear-gradient(135deg,#4FA3FF,#2F6BFF)',market:'linear-gradient(135deg,#9A7BFF,#6C3FE8)',sell:'linear-gradient(135deg,#34D399,#10A56B)',pp:'linear-gradient(135deg,#FF7AA8,#E8408A)',earn:'linear-gradient(135deg,#2FD6B4,#0E9F8A)',top:'linear-gradient(135deg,#FFC93C,#F59E0B)',mysell:'linear-gradient(135deg,#FF8A5B,#F0455A)',garant:'linear-gradient(135deg,#5EE0A0,#16A36A)',admin:'linear-gradient(135deg,#7C86A8,#4B5478)'};
var ITEMS = [["uc","UC XIZMATI","uc"],["rent","IJARA AKKAUNT","rent"],["market","AKKAUNT BOZOR","market"],["sell","SOTUVCHI BO'LISH","sell"],["pp","PP SAVDO","pp"],["earn","PUL ISHLASH","earn",1],["top","TOP SOTUVCHILAR","top"],["garant","GARANDLAR","garant"]];
ITEMS.splice(4,0,["mysell","AKKAUNTIMNI SOTISH","mysell"]);
var IC = {h:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',m:'<path d="M4 7h16l-1 12H5L4 7z"/><path d="M9 7a3 3 0 016 0"/>',c:'<path d="M21 12a8 8 0 01-11.6 7.1L3 21l1.9-6.2A8 8 0 1121 12z"/>',d:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14h2"/>',p:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'};
function ico(k){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[k]+'</svg>'; }
var BAR = [["home","Xizmatlar","h"],["market","Bozor","m"],["chat","Chat","c"],["deals","Bitimlarim","d"],["profile","Profil","p"]];

var home = document.createElement("div"); home.id = "tghome";
var view = document.getElementById("view"); view.parentNode.insertBefore(home, view);
var bar = document.createElement("div"); bar.id = "tgbar";
bar.innerHTML = BAR.map(function(b){ return '<a href="#/'+b[0]+'" data-k="'+b[0]+'">'+ico(b[2])+b[1]+'</a>'; }).join("");
document.body.appendChild(bar);

function user(){ var u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user; return u || null; }
function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function staff(){ try{ return !!(window.OX && OX.staff()); }catch(e){ return false; } }
function myEmail(){ try{ var s = OX.sess(); return s ? (s.user.email||"") : null; }catch(e){ return null; } }
var last = "";
function paintHome(){
  var me = (window.OX && OX.me()) || null, u = user();
  var name = (me && (me.nick||me.name)) || (u && [u.first_name,u.last_name].filter(Boolean).join(" ")) || "Mehmon";
  var pic = (me && me.avatar) || (u && u.photo_url) || "";
  var items = ITEMS.slice(); if(staff()) items.push(["admin","ADMIN PANEL","admin"]);
  var em = myEmail(), lg = em===null ? '<div class="lgc"><p>Hisobga kiring yoki ro\'yxatdan o\'ting</p><button class="y" type="button" data-act="auth" data-id="in">Kirish</button></div>' : (/@telegram\.oxygen$/.test(em) ? '<div class="lgc"><p>Admin yoki mavjud akkauntingiz bormi? Email bilan kiring.</p><button class="y" type="button" id="tgem">Email bilan kirish</button></div>' : '');
  var html = lg+'<div class="hd"><div class="av">'+(pic?'<img alt="" src="'+esc(pic)+'">':esc(name.charAt(0).toUpperCase()))+'</div><div><div class="hi">Xush kelibsiz 👋</div><div class="nm">'+esc(name)+'</div></div></div>'+
   '<a class="ban" href="#/earn"><span>PUL ISHLASH</span><h2>Har 1K tomosha uchun pul oling</h2><p>Reklama videoni joylang, tomosha yig\'ing, daromad qiling.</p><b>Boshlash →</b></a>'+
   '<div class="sec">Xizmatlar</div><div class="tl">'+items.map(function(i,k){ return '<a class="t" style="--i:'+k+';--c:'+(COL[i[0]]||"")+'" href="#/'+i[2]+'">'+(i[3]?'<span class="nw">Yangi</span>':"")+'<div class="ic">'+SVG[i[0]]+'</div><div class="lb">'+i[1]+'</div></a>'; }).join("")+'</div>';
  if(html!==last){ home.innerHTML = html; last = html; }
}
function isHome(){ var h = location.hash.replace(/^#\/?/,""); return h==="" || h==="home"; }
function sync(){
  var hm = isHome();
  document.body.classList.toggle("tghome", hm);
  if(hm) paintHome();
  var k = location.hash.replace(/^#\/?/,"").split("/")[0] || "home";
  Array.prototype.forEach.call(bar.querySelectorAll("a"),function(a){ a.classList.toggle("on", a.getAttribute("data-k")===k); });
  try{ if(tg && tg.BackButton){ if(hm) tg.BackButton.hide(); else tg.BackButton.show(); } }catch(e){}
  try{ window.scrollTo(0,0); }catch(e){}
}
window.addEventListener("hashchange",sync);
try{ if(tg && tg.BackButton) tg.BackButton.onClick(function(){ location.hash = "#/home"; }); }catch(e){}
document.addEventListener("click",async function(e){ if(e.target && e.target.id==="tgem"){ try{ sessionStorage.setItem("tgtry","1"); await OX.sb.auth.signOut(); }catch(x){} location.reload(); } });
document.querySelector(".logo").setAttribute("href","#/home");
sync(); setInterval(function(){ if(isHome()) paintHome(); },1500);
/* Telegram yuqori paneli sayt mavzusiga mos */
function themeSync(){ try{ var l = document.documentElement.getAttribute("data-theme")==="light"; if(tg){ tg.setHeaderColor(l?"#F2F3FB":"#0E0F1E"); tg.setBackgroundColor(l?"#F2F3FB":"#0E0F1E"); } }catch(e){} }
new MutationObserver(themeSync).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]}); themeSync();

/* ---- Telegram orqali avtomatik kirish (Edge Function: tg-auth) ---- */
(async function(){
  try{
    var X = window.OX; if(!tg || !tg.initData || !X) return; var sb = X.sb, SB_URL = X.SB_URL, SB_KEY = X.SB_KEY;
    var FN = SB_URL + "/functions/v1/tg-auth";
    var H = {"Content-Type":"application/json", apikey:SB_KEY};
    var u = user(); var key = "tglink:"+(u&&u.id);
    var ss = await sb.auth.getSession(); var sess = ss && ss.data && ss.data.session;
    if(!sess){
      if(sessionStorage.getItem("tgtry")) return;            // cheksiz qayta yuklashdan saqlanish
      sessionStorage.setItem("tgtry","1");
      var r = await fetch(FN,{method:"POST",headers:Object.assign({Authorization:"Bearer "+SB_KEY},H),body:JSON.stringify({initData:tg.initData})});
      var j = await r.json(); if(!r.ok || !j.token_hash) return;
      var v = await sb.auth.verifyOtp({token_hash:j.token_hash,type:"magiclink"});
      if(!v.error) location.reload();
      return;
    }
    // Email bilan kirgan bo'lsa, shu akkauntni Telegramga bir marta ulaymiz (admin ham saqlanadi)
    var em = (sess.user.email||"");
    if(!/@telegram\.oxygen$/.test(em) && localStorage.getItem(key)!==sess.user.id){
      var r2 = await fetch(FN,{method:"POST",headers:Object.assign({Authorization:"Bearer "+sess.access_token},H),body:JSON.stringify({initData:tg.initData,link:true})});
      if(r2.ok) localStorage.setItem(key,sess.user.id);
    }
    askPhone(sess.user.id);
  }catch(e){}
})();

/* ---- Telefon raqamini so'rash (foydalanuvchi o'zi ruxsat beradi; raqam botga boradi) ---- */
async function askPhone(uid){
  try{ var sb = window.OX.sb;
    if(!tg || !tg.requestContact || localStorage.getItem("tgphone_no")) return;
    var r = await sb.from("profiles").select("tg_phone").eq("id",uid).maybeSingle();
    if(r.data && r.data.tg_phone) return;
    var b = document.createElement("div"); b.id = "tgphone"; b.className = "on";
    b.innerHTML = '<p>📱 Telefon raqamingizni ulashing: bitimlar va xavfsizlik uchun.</p><div class="r"><button class="y" type="button">Ulashish</button><button class="n" type="button">Keyinroq</button></div>';
    document.body.appendChild(b);
    b.querySelector(".n").onclick = function(){ try{ localStorage.setItem("tgphone_no","1"); }catch(e){} b.remove(); };
    b.querySelector(".y").onclick = function(){ try{ tg.requestContact(function(ok){ if(ok){ b.querySelector("p").textContent = "✅ Rahmat! Raqam saqlanmoqda…"; setTimeout(function(){ b.remove(); },1800); } else { b.remove(); } }); }catch(e){ b.remove(); } };
  }catch(e){}
}
})();
