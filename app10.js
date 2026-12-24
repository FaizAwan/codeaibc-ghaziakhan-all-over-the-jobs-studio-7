(function(){
function $(id){return document.getElementById(id)}
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function del(k){try{localStorage.removeItem(k)}catch(e){}}
function session(){try{return JSON.parse(get("aotj_session_v1")||"null")}catch(e){return null}}
function demoUntil(){return Number(get("aotj_demo_until")||0)}
function paidActive(){if(get("aotj_access_type")==="permanent"&&get("aotj_unlocked")==="1")return true;var until=Number(get("aotj_unlock_until")||0);return until>Date.now()&&until>demoUntil()}
function demoFinished(){var d=demoUntil();return (get("aotj_demo_used")==="1"||get("aotj_demo_expired")==="1")&&d&&d<=Date.now()}
function blocked(){return demoFinished()&&!paidActive()}
function esc(v){return String(v||"").replace(/[<>&"]/g,function(c){return{"<":"&lt;",">":"&gt;",">":"&gt;",'"':"&quot;"}[c]})}
function logoutBar(){var bar=$("aotjAccountBar");if(bar)bar.innerHTML='<span class="account-user">👤 You have been logged out. Your 3-day free demo has finished — pay Rs 10,000 one-time permanent to log in again.</span>'}
function autoLogout(){if(session()){del("aotj_session_v1");logoutBar();var m=$("modal");if(m)m.classList.remove("open");var a=$("aotjAccountPage");if(a)a.classList.remove("open");document.body.style.overflow="";return true}return false}
function payGate(){
 var g=$("aotjPayGate");
 if(!g){
  g=document.createElement("div");g.id="aotjPayGate";g.setAttribute("role","dialog");g.setAttribute("aria-modal","true");
  g.style.cssText="position:fixed;inset:0;z-index:300;background:rgba(2,6,23,.88);display:none;overflow:auto;padding:22px 14px";
  var qr=document.querySelector(".aotj-qr-img");var qrSrc=qr?qr.getAttribute("src"):"";
  g.innerHTML='<div style="max-width:520px;margin:3vh auto;background:#fff;border:3px solid #d4af37;border-radius:24px;padding:26px;text-align:center;box-shadow:0 30px 80px #0009">'
  +'<button type="button" class="btn dark" id="payGateClose" style="float:right">Close ✕</button>'
  +'<h2 style="margin:8px 0">⏰ Free Demo Finished</h2>'
  +'<p>You have been <b>logged out</b>. Without payment you cannot log in again.</p>'
  +'<p>Pay <b>Rs 10,000 one-time permanent</b> by scanning this Easypaisa QR code, then email <b>ghaziakhan0525@gmail.com</b> to receive your unlock code. Enter the code below to unlock permanently on this download/browser and log in again. If you delete the app/file or browser data, or download/install it again, payment will be required again.</p>'
  +(qrSrc?'<img src="'+qrSrc+'" alt="Easypaisa payment QR code for ZOREN NAZ" style="width:260px;max-width:85vw;height:auto;display:block;margin:14px auto;border-radius:12px;background:#fff">':'')
  +'<h3 style="margin:8px 0">Scan to pay — Easypaisa · ZOREN NAZ</h3><div class="payment-requirements" style="text-align:left;background:#fff8db;border:1px solid #f5c518;border-radius:12px;padding:12px;margin:10px 0;color:#111827"><b>Payment Requirements</b><ol style="margin:8px 0 0 18px;padding:0;line-height:1.55"><li>Amount: <b>Rs 10,000</b> — one-time permanent payment per software/category. No monthly payment.</li><li>Scan this Easypaisa QR code and pay to <b>ZOREN NAZ</b>.</li><li>After payment, email the payment screenshot to <b>ghaziakhan0525@gmail.com</b> with your full name, email address, and selected software/category name.</li><li>Your unlock code will be sent after payment confirmation. Enter that code here to unlock permanently on this download/browser.</li><li>If you delete the app/file or browser data, or download/install it again on a new browser/device, payment will be required again.</li></ol></div>'
  +'<p><input id="payGateCode" placeholder="Enter unlock code after payment" autocomplete="off" style="width:100%;max-width:360px"></p>'
  +'<p><button type="button" class="btn" id="payGateUnlock">Unlock & Allow Login</button> <a class="btn ghost" href="mailto:ghaziakhan0525@gmail.com?subject=All%20Over%20The%20Jobs%20Payment%20Done">Email After Payment</a></p>'
  +'<p id="payGateMsg" style="font-weight:800;color:#b91c1c"></p></div>';
  document.body.appendChild(g);
  $("payGateClose").addEventListener("click",function(){g.style.display="none";document.body.style.overflow=""});
  $("payGateUnlock").addEventListener("click",function(){
    var code=$("payGateCode").value.trim(),main=$("unlockCode"),btn=$("unlockBtn");
    if(!code){$("payGateMsg").textContent="Please enter the unlock code you received after payment.";return}
    if(main)main.value=code;
    if(btn)btn.click();
    setTimeout(function(){
      if(paidActive()){g.style.display="none";document.body.style.overflow="";var bar=$("aotjAccountBar");if(bar)bar.innerHTML='<span class="account-user">✅ Permanent payment unlocked for this download/browser. Select any category and log in again. If you delete/download again, payment will be required again.</span>';var c=$("categories");if(c)c.scrollIntoView({behavior:"smooth"})}
      else{$("payGateMsg").textContent="Unlock not completed yet. If the QR page opened, tap Continue there, or check your code and try again."}
    },900);
  });
 }
 return g;
}
function showPayGate(){var g=payGate();g.style.display="block";document.body.style.overflow="hidden";var c=$("payGateCode");if(c)setTimeout(function(){c.focus()},80)}
window.__aotjShowPayGate=showPayGate;
var shownFor=0;
function checkExpiry(){
 if(blocked()){
   var wasLoggedIn=autoLogout();
   if(wasLoggedIn&&shownFor!==demoUntil()){shownFor=demoUntil();showPayGate()}
 }
}
document.addEventListener("submit",function(e){
 if(e.target&&e.target.id==="aotjAccountForm"&&blocked()){
   e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
   autoLogout();var a=$("aotjAccountPage");if(a)a.classList.remove("open");
   showPayGate();
 }
},true);
document.addEventListener("click",function(e){
 var card=e.target.closest?e.target.closest(".card"):null;
 if(card&&blocked()){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();autoLogout();showPayGate()}
},true);
checkExpiry();setInterval(checkExpiry,1000);

/* Suggestion + Review boxes */
function loadList(k){try{return JSON.parse(get(k)||"[]")}catch(e){return[]}}
function saveList(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function stars(n){n=Number(n)||5;return "★★★★★".slice(0,n)+"☆☆☆☆☆".slice(0,5-n)}
function renderFeedback(){
 var fb=loadList("aotj_suggestions_v1"),rv=loadList("aotj_reviews_v1");
 var fl=$("fbList"),rl=$("rvList");
 if(fl)fl.innerHTML=fb.length?("<h4>Saved suggestions ("+fb.length+")</h4>"+fb.slice(-5).reverse().map(function(x){return '<p style="border-top:1px solid #e2e8f0;padding:8px 0"><b>'+esc(x.type)+'</b> — '+esc(x.message)+'<br><small>'+esc(x.name||"Anonymous")+' · '+esc(new Date(x.created).toLocaleDateString())+'</small></p>'}).join("")):"";
 if(rl)rl.innerHTML=rv.length?("<h4>Saved reviews ("+rv.length+")</h4>"+rv.slice(-5).reverse().map(function(x){return '<p style="border-top:1px solid #e2e8f0;padding:8px 0"><b style="color:#d97706">'+stars(x.rating)+'</b> '+esc(x.message)+'<br><small>'+esc(x.name||"Anonymous")+' · '+esc(new Date(x.created).toLocaleDateString())+'</small></p>'}).join("")):"";
}
function prefill(){var u=session();if(u){if($("fbName")&&!$("fbName").value)$("fbName").value=u.name||"";if($("fbEmail")&&!$("fbEmail").value)$("fbEmail").value=u.email||"";if($("rvName")&&!$("rvName").value)$("rvName").value=u.name||""}}
function saveSuggestion(emailIt){
 var msg=$("fbMessage").value.trim();
 if(msg.length<5){$("fbMsg").style.color="#b91c1c";$("fbMsg").textContent="Please write your suggestion / problem first.";return}
 var item={name:$("fbName").value.trim(),email:$("fbEmail").value.trim(),type:$("fbType").value,message:msg,created:new Date().toISOString()};
 var list=loadList("aotj_suggestions_v1");list.push(item);saveList("aotj_suggestions_v1",list);renderFeedback();
 $("fbMsg").style.color="#047857";$("fbMsg").textContent="✅ Saved in this browser. Thank you!";
 if(emailIt){window.location.href="mailto:ghaziakhan0525@gmail.com?subject="+encodeURIComponent("All Over The Jobs — "+item.type)+"&body="+encodeURIComponent(item.type+": "+item.message+"\n\nName: "+(item.name||"-")+"\nEmail: "+(item.email||"-"))}
 $("fbMessage").value="";
}
function saveReview(emailIt){
 var msg=$("rvMessage").value.trim();
 if(msg.length<5){$("rvMsg").style.color="#b91c1c";$("rvMsg").textContent="Please write your review first.";return}
 var item={name:$("rvName").value.trim(),rating:Number($("rvRating").value)||5,message:msg,created:new Date().toISOString()};
 var list=loadList("aotj_reviews_v1");list.push(item);saveList("aotj_reviews_v1",list);renderFeedback();
 $("rvMsg").style.color="#047857";$("rvMsg").textContent="✅ Review saved in this browser. Thank you!";
 if(emailIt){window.location.href="mailto:ghaziakhan0525@gmail.com?subject="+encodeURIComponent("All Over The Jobs — Review "+item.rating+"/5")+"&body="+encodeURIComponent("Rating: "+stars(item.rating)+" ("+item.rating+"/5)\nReview: "+item.message+"\n\nName: "+(item.name||"-"))}
 $("rvMessage").value="";
}
if($("fbSave"))$("fbSave").addEventListener("click",function(){saveSuggestion(false)});
if($("fbEmailBtn"))$("fbEmailBtn").addEventListener("click",function(){saveSuggestion(true)});
if($("rvSave"))$("rvSave").addEventListener("click",function(){saveReview(false)});
if($("rvEmailBtn"))$("rvEmailBtn").addEventListener("click",function(){saveReview(true)});
prefill();renderFeedback();setInterval(prefill,3000);
})();