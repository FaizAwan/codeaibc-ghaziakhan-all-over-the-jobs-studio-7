
(function(){var c=document.getElementById('earthCanvas');if(!c)return;var x=c.getContext('2d'),W=c.width,C=W/2,R=178,t=0,paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var blobs=[[0,-70,70,38],[90,-30,55,30],[150,45,62,34],[235,-55,66,36],[300,25,52,30],[40,75,48,26],[190,95,44,24],[330,-95,40,22]];
function draw(){x.clearRect(0,0,W,W);var g=x.createRadialGradient(C-60,C-70,30,C,C,R);g.addColorStop(0,'#7dd3fc');g.addColorStop(.55,'#0284c7');g.addColorStop(1,'#0c2a5e');x.beginPath();x.arc(C,C,R,0,7);x.fillStyle=g;x.fill();x.save();x.beginPath();x.arc(C,C,R,0,7);x.clip();
x.fillStyle='#22c55e';blobs.forEach(function(b){var px=((b[0]+t)%360)-180;var sx=C+px/180*R;var sy=C+b[1];var squeeze=Math.max(.25,Math.cos(px*Math.PI/180));x.beginPath();x.ellipse(sx,sy,b[2]*squeeze,b[3],.3,0,7);x.fill();x.fillStyle='#16a34a';x.beginPath();x.ellipse(sx+12*squeeze,sy+10,b[2]*.55*squeeze,b[3]*.6,-.2,0,7);x.fill();x.fillStyle='#22c55e';});
x.strokeStyle='#ffffff33';x.lineWidth=2;[-90,-45,0,45,90].forEach(function(lat){x.beginPath();x.ellipse(C,C+lat,R*Math.cos(lat*Math.PI/180),18,0,0,7);x.stroke();});
var s=x.createRadialGradient(C-70,C-80,10,C,C,R);s.addColorStop(0,'#ffffff88');s.addColorStop(.45,'#ffffff00');x.fillStyle=s;x.fillRect(0,0,W,W);x.restore();
x.beginPath();x.arc(C,C,R-2,0,7);x.strokeStyle='#bae6fd';x.lineWidth=3;x.stroke();}
function loop(){draw();if(!paused&&!document.hidden){t=(t+.45)%360;}requestAnimationFrame(loop);}loop();
var btn=document.getElementById('orbitPause'),stage=document.getElementById('orbitStage');
function setPause(p){paused=p;stage.classList.toggle('orbit-paused',p);btn.textContent=p?'Play movement':'Pause movement';}
if(paused)setPause(true);
btn.addEventListener('click',function(){setPause(!paused);});})();
