
/* AOTJ inventive tools */
(function(){
function $(id){return document.getElementById(id)} function safe(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
// Dark mode
var darkBtn=document.createElement('button');darkBtn.type='button';darkBtn.className='dark-toggle';darkBtn.id='darkToggle';
function setDark(on){document.body.classList.toggle('dark',on);darkBtn.textContent=on?'☀️ Light':'🌙 Dark';try{localStorage.setItem('aotj_dark',on?'1':'0')}catch(e){}}
var nav=document.querySelector('.nav');if(nav)nav.appendChild(darkBtn);
try{setDark(localStorage.getItem('aotj_dark')==='1')}catch(e){setDark(false)}
darkBtn.addEventListener('click',function(){setDark(!document.body.classList.contains('dark'))});
// Nav link
var links=document.querySelector('.navlinks');if(links){var a=document.createElement('a');a.href='#smartTools';a.textContent='Smart Tools';links.appendChild(a)}
// Trending
var trending=['Clinic','Restaurant','Solar installer','Online store','Hotel and guest house','Car workshop','School','Salon and beauty parlour','CCTV installer','Real estate agency','Bakery','Gym'];
var trendEl=$('trendingJobs');
if(trendEl){trendEl.innerHTML=trending.map(function(n,i){return '<button type="button" class="trend-card" data-name="'+safe(n)+'"><span>🔥 Trending #'+(i+1)+'</span><b>'+safe(n)+'</b>Tap to open demo →</button>'}).join('');
trendEl.querySelectorAll('.trend-card').forEach(function(b){b.addEventListener('click',function(){if(typeof unlocked!=='undefined'&&!unlocked){document.getElementById('purchase').scrollIntoView({behavior:'smooth'});alert('Please unlock first with your code after payment.');return}var x=DATA.find(function(d){return d.name===b.dataset.name});if(x)openDetail(x)})})}
// Salary job options
var salJob=$('salJob');if(salJob&&typeof DATA!=='undefined'){salJob.innerHTML=DATA.map(function(x){return '<option>'+safe(x.name)+'</option>'}).join('')}
// Quiz
var skillBoost={people:['Restaurant','Hotel and guest house','Real estate agency','Salon and beauty parlour'],hands:['Car workshop','Electrician service','Plumbing service','Tailor shop'],computer:['Online store','eCommerce store','Digital services agency','Computer shop'],creative:['Fashion','Interior designer','Photography studio','Boutique'],care:['Clinic','School','Pharmacy','Montessori and preschool']};
$('quizBtn').addEventListener('click',function(){var g=$('qInterest').value,skill=$('qSkill').value,country=$('qCountry').value;
var picks=[];(skillBoost[skill]||[]).forEach(function(n){var x=DATA.find(function(d){return d.name===n});if(x&&picks.indexOf(x)<0)picks.push(x)});
DATA.filter(function(x){return x.group===g}).forEach(function(x){if(picks.length<3&&picks.indexOf(x)<0)picks.push(x)});
picks=picks.slice(0,3);var score=88+Math.min(10,Number($('qExp').value)*2);
$('quizResult').innerHTML='<b>Your match score: '+score+'%</b><br>Best jobs for you in '+safe(country)+':<ol>'+picks.map(function(x){return '<li><b>'+safe(x.name)+'</b> ('+safe(x.group)+')</li>'}).join('')+'</ol>'+(typeof jobLinksHTML==='function'?jobLinksHTML(picks[0].name):'');
});
// Salary calculator
$('salBtn').addEventListener('click',function(){var c=$('salCountry').value,job=$('salJob').value,exp=Math.max(0,Number($('salExp').value)||0),hours=Math.max(5,Number($('salHours').value)||40);
var base={US:{cur:'$',rate:18,pkr:280},AE:{cur:'AED ',rate:28,pkr:76},AU:{cur:'A$',rate:26,pkr:185},UK:{cur:'£',rate:14,pkr:355},PK:{cur:'Rs ',rate:450,pkr:1},IN:{cur:'₹',rate:180,pkr:3.2},LK:{cur:'LKR ',rate:650,pkr:0.93},BR:{cur:'R$',rate:22,pkr:51}}[c];
var premium=/clinic|doctor|dental|pharmacy|computer|software|solar|cctv|real estate|builder/i.test(job)?1.45:/restaurant|hotel|salon|gym|bakery|retail|store|shop/i.test(job)?1.12:1;
var hourly=base.rate*premium*(1+Math.min(exp,15)*0.045);var monthly=hourly*hours*4.33;var yearly=monthly*12;
function fmt(n){return base.cur+Math.round(n).toLocaleString()}
$('salResult').innerHTML='<b>'+safe(job)+'</b><br>Estimated hourly: <b>'+fmt(hourly)+'</b><br>Monthly estimate: <b>'+fmt(monthly)+'</b><br>Yearly estimate: <b>'+fmt(yearly)+'</b><br>Approx. in PKR: <b>Rs '+Math.round(monthly*base.pkr).toLocaleString()+' / month</b><br><span class="muted">Sample estimate only — not a job or salary guarantee.</span>'});
// CV builder
function cvHTML(){return '<h1>'+safe($('bName').value||'Your Name')+'</h1><h3>'+safe($('bTitle').value||'Job Title')+'</h3><p>'+safe($('bEmail').value)+' · '+safe($('bPhone').value)+'</p><h3>Skills</h3><p>'+safe($('bSkills').value).replace(/\n/g,'<br>')+'</p><h3>Experience</h3><p>'+safe($('bExp').value).replace(/\n/g,'<br>')+'</p><p><i>CV made with All Over The Jobs</i></p>'}
$('cvPreviewBtn').addEventListener('click',function(){$('cvPreview').innerHTML=cvHTML()});
$('cvDownload').addEventListener('click',function(){var doc='<!DOCTYPE html><html><head><meta charset="utf-8"><title>CV</title><style>body{font-family:Arial,sans-serif;max-width:760px;margin:40px auto;line-height:1.6;color:#111827}h1{color:#b45309;margin-bottom:0}h3{border-bottom:2px solid #f5c518;padding-bottom:5px}</style></head><body>'+cvHTML()+'</body></html>';
var blob=new Blob([doc],{type:'text/html'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='My-CV-All-Over-The-Jobs.html';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000);$('cvPreview').innerHTML=cvHTML()+'<p><b>Downloaded.</b> Open it and print / save as PDF, then attach to your email.</p>'});
// Favorites
function getFavs(){try{return JSON.parse(localStorage.getItem('aotj_favs')||'[]')}catch(e){return[]}}
function setFavs(f){try{localStorage.setItem('aotj_favs',JSON.stringify(f))}catch(e){}renderFavs()}
function renderFavs(){var f=getFavs(),el=$('favList');if(!el)return;el.innerHTML=f.length?f.map(function(n){return '<div class="favitem"><b>❤️ '+safe(n)+'</b><span><button type="button" class="btn ghost favopen" data-n="'+safe(n)+'">Open</button> <button type="button" class="btn dark favdel" data-n="'+safe(n)+'">Remove</button></span></div>'}).join(''):'<p class="muted">No favorites yet.</p>';
el.querySelectorAll('.favopen').forEach(function(b){b.addEventListener('click',function(){if(typeof unlocked!=='undefined'&&!unlocked){alert('Please unlock first.');return}var x=DATA.find(function(d){return d.name===b.dataset.n});if(x)openDetail(x)})});
el.querySelectorAll('.favdel').forEach(function(b){b.addEventListener('click',function(){setFavs(getFavs().filter(function(n){return n!==b.dataset.n}))})})}
renderFavs();
// Add favorite + share buttons inside detail modal
if(typeof openDetail==='function'){var prevOpen=openDetail;openDetail=function(x){prevOpen(x);if(typeof unlocked!=='undefined'&&!unlocked)return;var body=document.querySelector('#modalContent .modal-body');if(!body||!x)return;
var div=document.createElement('div');var favs=getFavs(),isFav=favs.indexOf(x.name)>=0;
div.innerHTML='<p><button type="button" class="btn" id="favToggle">'+(isFav?'❤️ Saved Favorite':'🤍 Save Favorite')+'</button> <a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent('All Over The Jobs — '+x.name+' website and jobs: '+location.href)+'">Share on WhatsApp</a></p>';
body.appendChild(div);div.querySelector('#favToggle').addEventListener('click',function(){var f=getFavs();if(f.indexOf(x.name)>=0)f=f.filter(function(n){return n!==x.name});else f.push(x.name);setFavs(f);this.textContent=f.indexOf(x.name)>=0?'❤️ Saved Favorite':'🤍 Save Favorite'})}}
// Interview daily tip
var tips=['Smile, maintain eye contact, and answer with real examples.','Prepare 3 achievements with numbers: sales, customers, or time saved.','Ask one smart question at the end: “What does success look like in 90 days?”','Never pay an unknown agent before verifying the company and job offer.','Keep your CV to one page and match keywords from the job advert.'];
$('dailyTip').innerHTML='<b>Tip of the day:</b> '+tips[new Date().getDate()%tips.length];
// Share
var shareText='All Over The Jobs — 85 business websites, jobs for USA, UAE, Australia, UK, Pakistan, India, Sri Lanka & Brazil, CV by email: ';
$('shareWa').href='https://wa.me/?text='+encodeURIComponent(shareText+location.href);
$('shareEmail').href='mailto:?subject='+encodeURIComponent('All Over The Jobs')+'&body='+encodeURIComponent(shareText+location.href);
$('copyLink').addEventListener('click',function(){var done=function(){$('copyMsg').textContent='Link copied.'};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(location.href).then(done,function(){$('copyMsg').textContent=location.href});else $('copyMsg').textContent=location.href});
// Reveal animations
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('show')})},{threshold:.08});document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)})}else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('show')})}
})();
