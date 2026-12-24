
/*AOTJ-PRO-UX-V1*/
(function(){
function $(id){return document.getElementById(id)}
function toast(msg){var t=$('proToast');if(!t)return;t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2600)}
window.addEventListener('load',function(){setTimeout(function(){var l=$('proLoader');if(l)l.classList.add('hide')},450)});
setTimeout(function(){var l=$('proLoader');if(l)l.classList.add('hide')},1800);
// Trust strip after hero
var hero=document.querySelector('.hero'),tpl=$('proTrustTpl');
if(hero&&tpl&&tpl.content.firstElementChild)hero.insertAdjacentElement('afterend',tpl.content.firstElementChild.cloneNode(true));
// Extra sections before footer
var foot=document.querySelector('footer'),extra=$('proExtraTpl');
if(foot&&extra)foot.before(extra.content.cloneNode(true));
// Nav additions
var nav=document.querySelector('.navlinks');
if(nav&&!nav.querySelector('[href="#proFaq"]')){var a=document.createElement('a');a.href='#proFaq';a.textContent='FAQ';a.title='Frequently asked questions';nav.appendChild(a)}
// Accessibility + tooltips
var q=$('q');
if(q){q.setAttribute('aria-label','Search 85 business categories');q.setAttribute('autocomplete','off');q.title='Type a business name, for example clinic, bakery or fabric'}
var rc=$('resultCount');if(rc)rc.setAttribute('aria-live','polite');
document.querySelectorAll('a[target="_blank"]').forEach(function(a){a.rel='noopener noreferrer';if(!a.title)a.title='Opens the original website in a new tab'});
document.querySelectorAll('input,select,textarea').forEach(function(el){if(!el.getAttribute('aria-label')&&el.placeholder)el.setAttribute('aria-label',el.placeholder)});
// Search suggestions + popular + sort/clear
if(q&&typeof DATA!=='undefined'){
 var dl=document.createElement('datalist');dl.id='proSuggestions';
 dl.innerHTML=DATA.map(function(x){return '<option value="'+x.name.replace(/"/g,'&quot;')+'">'+x.group+'</option>'}).join('')+
 ['Clinic','Restaurant','Fashion','School','Solar installer','Fabric store','Gym','Hotel and guest house'].map(function(n){return '<option value="'+n+'">Popular</option>'}).join('');
 q.setAttribute('list','proSuggestions');q.insertAdjacentElement('afterend',dl);
 var bar=document.createElement('div');bar.className='pro-helpbar';
 bar.innerHTML='<div class="pro-popular"><span>Popular:</span>'+['Clinic','Restaurant','Fashion','School','Solar','Fabric'].map(function(n){return '<button type="button" class="pro-pop" data-pro-search="'+n+'" title="Search '+n+'">'+n+'</button>'}).join('')+'</div>'+
 '<div class="pro-tools"><label for="proSort"><b>Sort</b></label><select id="proSort" title="Sort categories"><option value="default">Recommended</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option><option value="group">Group</option></select><button type="button" id="proClear" title="Clear search and filters">Clear</button></div>';
 var toolbar=$('toolbar');if(toolbar)toolbar.appendChild(bar);
 bar.querySelectorAll('[data-pro-search]').forEach(function(b){b.addEventListener('click',function(){q.value=b.dataset.proSearch;q.dispatchEvent(new Event('input',{bubbles:true}));toast('Showing results for '+b.dataset.proSearch)})});
 var sort=$('proSort');
 function applySort(){var grid=$('grid');if(!grid)return;var cards=Array.from(grid.children);var mode=sort.value;
  if(mode==='az')cards.sort(function(a,b){return (a.dataset.name||'').localeCompare(b.dataset.name||'')});
  if(mode==='za')cards.sort(function(a,b){return (b.dataset.name||'').localeCompare(a.dataset.name||'')});
  if(mode==='group')cards.sort(function(a,b){return a.textContent.localeCompare(b.textContent)});
  cards.forEach(function(c){grid.appendChild(c)})}
 if(sort)sort.addEventListener('change',function(){applySort();toast('Categories sorted')});
 var grid=$('grid');if(grid&&window.MutationObserver){var mo=new MutationObserver(function(){if(sort&&sort.value!=='default')applySort()});mo.observe(grid,{childList:true})}
 var clear=$('proClear');if(clear)clear.addEventListener('click',function(){q.value='';q.dispatchEvent(new Event('input',{bubbles:true}));var all=document.querySelector('.chip[data-g="All"]');if(all)all.click();if(sort)sort.value='default';toast('Search cleared')});
}
// Onboarding / help
var modal=$('proOnboard'),lastFocus=null;
function openHelp(){lastFocus=document.activeElement;modal.classList.add('open');var b=$('proStart');if(b)b.focus()}
function closeHelp(){modal.classList.remove('open');try{localStorage.setItem('aotj_onboarded','1')}catch(e){}if(lastFocus)lastFocus.focus()}
var help=$('proHelp');if(help)help.addEventListener('click',openHelp);
var start=$('proStart');if(start)start.addEventListener('click',function(){closeHelp();var c=$('categories');if(c)c.scrollIntoView({behavior:'smooth'})});
var later=$('proLater');if(later)later.addEventListener('click',closeHelp);
if(modal)modal.addEventListener('click',function(e){if(e.target===modal)closeHelp()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal&&modal.classList.contains('open'))closeHelp()});
try{if(!localStorage.getItem('aotj_onboarded'))setTimeout(openHelp,900)}catch(e){}
// Friendly loading feedback on major actions
['unlockBtn','quizBtn','salBtn','cvDownload'].forEach(function(id){var b=$(id);if(!b)return;b.addEventListener('click',function(){var old=b.textContent;b.textContent='Please wait…';b.disabled=true;setTimeout(function(){b.textContent=old;b.disabled=false},650)})});
})();
