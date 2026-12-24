

function jobLinksHTML(term){var q=encodeURIComponent(term);return '<h4>Jobs for '+esc(term)+'</h4><p class="muted">Open original job pages and apply there:</p>'+
'<p><a class="btn ghost" target="_blank" rel="noopener" href="https://www.indeed.com/jobs?q='+q+'">🇺🇸 Indeed USA Jobs ↗</a> '+
'<a class="btn ghost" target="_blank" rel="noopener" href="https://www.bayt.com/en/uae/jobs/?q='+q+'">🇦🇪 Bayt UAE Jobs ↗</a> '+
'<a class="btn ghost" target="_blank" rel="noopener" href="https://www.seek.com.au/jobs?keywords='+q+'">🇦🇺 SEEK Australia Jobs ↗</a> '+
'<a class="btn ghost" target="_blank" rel="noopener" href="https://uk.indeed.com/jobs?q='+q+'">🇬🇧 Indeed UK Jobs ↗</a> '+
'<a class="btn ghost" target="_blank" rel="noopener" href="https://www.rozee.pk/job/jsearch/q/'+q+'">🇵🇰 Rozee.pk Pakistan Jobs ↗</a> '+
'<a class="btn ghost" target="_blank" rel="noopener" href="https://in.indeed.com/jobs?q='+q+'">🇮🇳 Indeed India Jobs ↗</a> '+
'<a class="btn ghost" target="_blank" rel="noopener" href="https://www.topjobs.lk/">🇱🇰 TopJobs Sri Lanka ↗</a> '+
'<a class="btn ghost" target="_blank" rel="noopener" href="https://br.indeed.com/jobs?q='+q+'">🇧🇷 Indeed Brazil Jobs ↗</a></p>'+
'<p><a class="btn" href="mailto:ghaziakhan0525@gmail.com?subject='+encodeURIComponent('CV Submission - '+term)+'&body='+encodeURIComponent('Hello, I want to apply for '+term+' jobs. My CV is attached.')+'">Send CV by Email</a></p><p class="muted">Attach your CV file in your email app before sending.</p>';}

// related categories inside detail modal
(function(){var orig=openDetail;openDetail=function(x){orig(x);if(typeof unlocked!=='undefined'&&!unlocked)return;var body=document.querySelector('#modalContent .modal-body');if(!body)return;
var rel=(x.name==='Fashion')?["Gents clothing store", "Ladies clothing store", "Fabric store", "Boutique", "Tailor shop", "Shoe store", "Cosmetics shop", "Jewellery shop", "Perfume and attar shop", "Bed sheets and home textiles shop"]:DATA.filter(function(d){return d.group===x.group&&d.name!==x.name}).slice(0,8).map(function(d){return d.name});
var div=document.createElement('div');div.innerHTML='<h3>Related Categories</h3><p class="muted">Click a related category to see its job links and CV option.</p><div class="subs">'+rel.map(function(n){return '<button type="button" class="sub relcat" data-n="'+esc(n)+'">'+esc(n)+'</button>'}).join('')+'</div><div class="subdetail" id="relDetail">Select a related category above.</div>';
body.insertBefore(div,body.children[3]||null);
div.querySelectorAll('.relcat').forEach(function(b){b.addEventListener('click',function(){var n=b.dataset.n;document.getElementById('relDetail').innerHTML=jobLinksHTML(n)+'<p><a class="btn ghost" href="'+slug(n)+'/index.html">Open '+esc(n)+' Folder</a></p>';});});
// sub-category click also shows jobs
document.querySelectorAll('#modalContent .sub[data-i]').forEach(function(b){b.addEventListener('click',function(){setTimeout(function(){var d=document.getElementById('subDetail');if(d&&!d.dataset.jobs){d.dataset.jobs=1;d.innerHTML+=jobLinksHTML(x.name+' '+b.textContent);}},0);});});
};})();
// QR before unlock / CV submit
(function(){var pending=null,confirmed=false;
try{localStorage.removeItem('aotj_qr');var saved=localStorage.getItem('aotj_qr_easypaisa_v1');if(saved){document.querySelectorAll('.aotj-qr-img').forEach(function(im){im.src=saved;});}}catch(e){}
function showPay(fn){pending=fn;document.getElementById('payModal').classList.add('open');}
document.getElementById('payClose').addEventListener('click',function(){document.getElementById('payModal').classList.remove('open');pending=null;});
document.getElementById('payContinue').addEventListener('click',function(){document.getElementById('payModal').classList.remove('open');confirmed=true;if(pending)pending();pending=null;setTimeout(function(){confirmed=false},500);});
var ub=document.getElementById('unlockBtn');
if(ub)ub.addEventListener('click',function(e){if(!confirmed&&!unlocked){e.stopImmediatePropagation();e.preventDefault();showPay(function(){ub.click();});}},true);
var cv=document.getElementById('cvForm');
if(cv)cv.addEventListener('submit',function(e){if(!confirmed){e.preventDefault();e.stopImmediatePropagation();showPay(function(){cv.requestSubmit();});}},true);
// admin QR replace
var ab=document.getElementById('adminBox');
if(ab){var d=document.createElement('div');d.innerHTML='<p class="muted">Easypaisa QR (ZOREN NAZ) is installed. Replace it only if you want a different payment QR image:</p><input type="file" id="qrFile" accept="image/*">';ab.appendChild(d);
d.querySelector('#qrFile').addEventListener('change',function(ev){var f=ev.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){document.querySelectorAll('.aotj-qr-img').forEach(function(im){im.src=r.result;});try{localStorage.setItem('aotj_qr_easypaisa_v1',r.result)}catch(e){}alert('QR updated');};r.readAsDataURL(f);});}
})();
