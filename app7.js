
(function(){
var pendingCategory=null,mode="create";
function $(id){return document.getElementById(id)}
function users(){try{return JSON.parse(localStorage.getItem("aotj_users_v1")||"[]")}catch(e){return[]}}
function saveUsers(u){try{localStorage.setItem("aotj_users_v1",JSON.stringify(u))}catch(e){}}
function session(){try{return JSON.parse(localStorage.getItem("aotj_session_v1")||"null")}catch(e){return null}}
function setSession(u){try{localStorage.setItem("aotj_session_v1",JSON.stringify({name:u.name,phone:u.phone,email:u.email}))}catch(e){}renderBar()}
function hash(v){var h=5381;for(var i=0;i<v.length;i++){h=((h<<5)+h+v.charCodeAt(i))>>>0}return "demo_"+h.toString(36)+"_"+v.length}
function renderBar(){var u=session(),bar=$("aotjAccountBar");if(!bar)return;if(u){bar.innerHTML='<span class="account-user">👤 Logged in as '+String(u.name).replace(/[<>&"]/g,"")+' ('+String(u.email).replace(/[<>&"]/g,"")+') <button type="button" class="btn dark" id="aotjLogout">Logout</button></span>';$("aotjLogout").addEventListener("click",function(){try{localStorage.removeItem("aotj_session_v1")}catch(e){}renderBar()})}else{bar.innerHTML='<span class="account-user">👤 Select any category — first create account / login, then it will open.</span>'}}
function setMode(m){mode=m;$("aotjTabCreate").classList.toggle("on",m==="create");$("aotjTabLogin").classList.toggle("on",m==="login");$("aotjNameWrap").style.display=m==="create"?"block":"none";$("aotjPhoneWrap").style.display=m==="create"?"block":"none";$("aotjAccountTitle").textContent=m==="create"?"Create Your Account":"Welcome Back — Login";$("aotjAccountSubmit").textContent=m==="create"?"Create Account & Open Category →":"Login & Open Category →";$("aotjPassword").autocomplete=m==="create"?"new-password":"current-password";$("aotjAccountError").textContent=""}
function showAccount(x){pendingCategory=x;$("aotjSelectedCategory").textContent="Selected: "+x.name+" · "+x.group+" Folder";$("aotjAccountPage").classList.add("open");document.body.style.overflow="hidden";setTimeout(function(){(mode==="create"?$("aotjName"):$("aotjEmail")).focus()},50)}
function hideAccount(){$("aotjAccountPage").classList.remove("open");document.body.style.overflow=""}
$("aotjTabCreate").addEventListener("click",function(){setMode("create")});
$("aotjTabLogin").addEventListener("click",function(){setMode("login")});
$("aotjAccountClose").addEventListener("click",hideAccount);
$("aotjShowPass").addEventListener("change",function(){$("aotjPassword").type=this.checked?"text":"password"});
$("aotjAccountForm").addEventListener("submit",function(e){e.preventDefault();var name=$("aotjName").value.trim(),phone=$("aotjPhone").value.trim(),email=$("aotjEmail").value.trim().toLowerCase(),pass=$("aotjPassword").value,err=$("aotjAccountError");
if(mode==="create"&&name.length<3){err.textContent="Please enter your full name.";return}
if(mode==="create"&&phone.replace(/[^0-9]/g,"").length<10){err.textContent="Please enter a valid phone / WhatsApp number.";return}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent="Please enter a valid email address.";return}
if(pass.length<6){err.textContent="Password must be at least 6 characters. Do not use a real important password.";return}
var list=users(),found=list.find(function(u){return u.email===email});
if(mode==="create"){if(found){err.textContent="This email already has an account. Please tap Login above.";setMode("login");$("aotjEmail").value=email;return}
var nu={name:name,phone:phone,email:email,passHash:hash(pass),created:new Date().toISOString()};list.push(nu);saveUsers(list);setSession(nu)}
else{if(!found){err.textContent="No account found with this email. Please tap Create Account.";return}
if(found.passHash!==hash(pass)){err.textContent="Wrong password. Please try again.";return}
setSession(found)}
hideAccount();var x=pendingCategory;pendingCategory=null;if(x&&window.__aotjOpenCategory)window.__aotjOpenCategory(x)});
if(typeof openDetail==="function"&&!window.__aotjAccountGate){window.__aotjAccountGate=true;var originalOpen=openDetail;window.__aotjOpenCategory=originalOpen;openDetail=function(x){if(!x)return;if(session()){originalOpen(x)}else{showAccount(x)}}}
renderBar();
})();
