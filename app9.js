(function(){
var DAY=86400000,lastSig="",lastCard="";
function $(id){return document.getElementById(id)}
function fmt(t){return new Date(t).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})}
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,String(v))}catch(e){}}
function del(k){try{localStorage.removeItem(k)}catch(e){}}
function session(){try{return JSON.parse(get("aotj_session_v1")||"null")}catch(e){return null}}
function users(){try{return JSON.parse(get("aotj_users_v1")||"[]")}catch(e){return[]}}
function saveUsers(u){set("aotj_users_v1",JSON.stringify(u))}
function userRec(){var u=session();if(!u)return null;return users().find(function(x){return x.email===u.email})||null}
function demoUntil(){var r=userRec();if(r&&r.demoUntil)return Number(r.demoUntil)||0;return Number(get("aotj_demo_until")||0)}
function demoUsed(){var r=userRec();return !!((r&&r.demoUsed)||get("aotj_demo_used")==="1")}
function paidUntil(){if(get("aotj_access_type")==="permanent"&&get("aotj_unlocked")==="1")return 4102444800000;var until=Number(get("aotj_unlock_until")||0);var d=demoUntil();return until>d?until:0}
function leftText(until){var ms=until-Date.now();if(ms<=0)return"0 days left";var d=Math.ceil(ms/DAY);var h=Math.floor(ms/3600000);if(d>1)return d+" day(s) left";return "1 day left ("+h+" hour(s))"}
function banner(){var el=$("demoStatus");if(!el){el=document.createElement("div");el.id="demoStatus";el.setAttribute("role","status");el.style.cssText="max-width:900px;margin:14px auto;padding:14px 16px;border:2px solid #d4af37;border-radius:14px;background:#111827;color:#fff;font-weight:700;text-align:center";var pur=$("purchase");if(pur&&pur.parentNode)pur.parentNode.insertBefore(el,pur.nextSibling);else document.body.insertBefore(el,document.body.firstChild)}return el}
function setUnlocked(v){try{unlocked=v}catch(e){}if(typeof render==="function")render();else if(typeof applyLock==="function")applyLock()}
function expireDemo(){del("aotj_unlocked");del("aotj_access_type");set("aotj_demo_expired","1");setUnlocked(false);var p=$("purchase");if(p)p.style.display="block"}
function startDemo(fromPreview){
 var u=session(),msg=$("demoOfferMsg");
 if(!u){if(msg)msg.textContent="First create your account: open any folder below, select a category, and create your account — then start the free demo.";var c=$("categories");if(c)c.scrollIntoView({behavior:"smooth"});return false}
 if(paidUntil()>Date.now()){if(msg)msg.textContent="Your permanent one-time payment is already active for this download/browser.";update(true);return false}
 var d=demoUntil();
 if(d>Date.now()){update(true);return true}
 if(demoUsed()){if(msg)msg.textContent="Your 3-day free demo has finished. Please pay Rs 10,000 one-time permanent using the Easypaisa QR code above, then enter your unlock code.";update(true);return false}
 var now=Date.now(),until=now+3*DAY;
 var list=users(),r=list.find(function(x){return x.email===u.email});
 if(r){r.demoUsed=true;r.demoStart=now;r.demoUntil=until;saveUsers(list)}
 set("aotj_demo_used","1");set("aotj_demo_email",u.email);set("aotj_demo_start",now);set("aotj_demo_until",until);
 set("aotj_unlocked","1");set("aotj_unlock_start",now);set("aotj_unlock_until",until);set("aotj_access_type","demo");del("aotj_expired");del("aotj_demo_expired");
 setUnlocked(true);update(true);
 if(fromPreview&&lastCard&&typeof DATA!=="undefined"&&typeof openDetail==="function"){var x=DATA.find(function(d){return d.name===lastCard});if(x){openDetail(x);return true}}
 var c=$("categories");if(c)c.scrollIntoView({behavior:"smooth"});
 return true;
}
window.__aotjStartDemo=startDemo;
function update(force){
 var now=Date.now(),u=session(),d=demoUntil(),p=paidUntil(),until=Number(get("aotj_unlock_until")||0);
 var demoActive=d>now&&get("aotj_access_type")==="demo";
 var paidActive=p>now;
 if(!demoActive&&d&&d<=now&&get("aotj_access_type")==="demo"&&!paidActive){expireDemo();d=demoUntil()}
 if(!paidActive&&p&&p<=now&&get("aotj_access_type")==="subscription"){del("aotj_unlocked");del("aotj_access_type");set("aotj_expired","1");setUnlocked(false)}
 var sig=[u?u.email:"",demoActive?Math.ceil((d-now)/3600000):0,paidActive?Math.ceil((p-now)/DAY):0,demoUsed()?"used":"",get("aotj_demo_expired")||"",get("aotj_expired")||""].join("|");
 if(!force&&sig===lastSig)return;lastSig=sig;
 var el=banner(),btn=$("startDemoBtn"),msg=$("demoOfferMsg");
 if(paidActive){el.innerHTML="✅ Permanent payment active for this download/browser — no monthly payment and no expiry. If you delete the app/file or browser data, or download/install it again on a new browser/device, payment will be required again.";if(btn)btn.style.display="none";if(msg)msg.textContent="Permanent one-time payment active for this download/browser."}
 else if(demoActive){el.innerHTML="🎁 FREE DEMO active — "+leftText(d)+". All 85 categories are unlocked until "+fmt(d)+". After that they lock again — then pay Rs 10,000 one-time permanent by scanning the Easypaisa QR code.";if(btn)btn.style.display="none";if(msg)msg.textContent="Free demo active — "+leftText(d)+"."}
 else if(demoUsed()||get("aotj_demo_expired")==="1"){el.innerHTML="⏰ Your 3-day free demo has finished and categories are locked again. Pay <b>Rs 10,000 one-time permanent</b> by scanning the Easypaisa QR code in the purchase section above, email ghaziakhan0525@gmail.com, then enter your unlock code. Permanent for this download/browser only — payment again if you delete/download again.";if(btn){btn.style.display="";btn.disabled=true;btn.textContent="Free Demo Finished — Pay Rs 10,000 One-Time Permanent"}if(msg)msg.textContent="Demo finished. Scan the Easypaisa QR code above to pay Rs 10,000 one-time permanent for this download/browser."}
 else if(get("aotj_expired")==="1"&&until&&until<=now){el.innerHTML="⏰ Access locked. Please pay Rs 10,000 one-time permanent using the Easypaisa QR code above, then enter your unlock code. Permanent for this download/browser only — payment again if you delete/download again.";if(btn)btn.style.display="none"}
 else{el.innerHTML=u?("🎁 <b>3-Day FREE Demo ready</b> for "+String(u.name||"you").replace(/[<>&\"]/g,"")+" — tap Start 3-Day Free Demo above to unlock all 85 categories for 3 days."):("🎁 <b>3-Day FREE Demo:</b> create your account first (open a folder and select any category), then start the demo to unlock all 85 categories for 3 days. After the demo, Rs 10,000 one-time permanent by Easypaisa QR for this download/browser; payment again if you delete/download again.");
  if(btn){btn.style.display="";btn.disabled=false;btn.textContent="🎁 Start 3-Day Free Demo"}if(msg&&!u)msg.textContent="Create your account first, then start the free demo.";else if(msg)msg.textContent=""}
 // locked-preview demo button
 var pv=$("previewUnlock");
 if(pv&&!$("previewDemoBtn")&&!demoActive&&!paidActive&&!demoUsed()){
   var b=document.createElement("button");b.type="button";b.className="btn";b.id="previewDemoBtn";b.textContent="🎁 Start 3-Day Free Demo";b.style.marginRight="8px";
   pv.parentNode.insertBefore(b,pv);
   b.addEventListener("click",function(){startDemo(true)});
 }
}
document.addEventListener("click",function(e){var card=e.target.closest?e.target.closest(".card"):null;if(card&&card.dataset)lastCard=card.dataset.name;if(e.target&&e.target.id==="startDemoBtn")startDemo(false);setTimeout(function(){update(true)},350)},true);
var form=$("aotjAccountForm");if(form)form.addEventListener("submit",function(){setTimeout(function(){update(true)},400)});
var ub=$("unlockBtn");if(ub)ub.addEventListener("click",function(){setTimeout(function(){update(true)},400)});
if(window.MutationObserver){new MutationObserver(function(){update(false)}).observe(document.body,{childList:true,subtree:true})}
update(true);setInterval(function(){update(false)},30000);setInterval(function(){update(false)},2000);
})();