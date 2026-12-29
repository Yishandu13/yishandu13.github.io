const $=s=>document.querySelector(s),nav=$('nav'),menu=$('#menu'),panel=$('article'),grid=$('.grid');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)};
document.querySelectorAll('.study').forEach((b,i)=>{
const c=b.firstChild.getContext('2d'),tau=2*Math.PI;
function draw(t){c.fillStyle=['#fbecef','#e6f4f4','#edf1fa'][i];c.fillRect(0,0,880,410);
for(let j=0;j<55;j++){let u=j/54;c.strokeStyle=(j<28?['#b34768','#158486','#4d66ac'][i]:['#a66489','#26789b','#45879e'][i])+'85';c.lineWidth=1.6;c.beginPath();
if(i===0){for(let x=0;x<=880;x+=3)c.lineTo(x,210+105*Math.sin(x/136+u*2+t)+65*Math.cos(x/88-u*3)+60*(u-.5))}
if(i===1){c.ellipse(440+135*Math.cos(tau*u),205+32*Math.sin(tau*u+t),168,88,Math.sin(tau*u+t)*.95,0,tau)}
if(i===2){c.ellipse(440,205,205+42*Math.sin(4*u+t),66+68*u,Math.PI*u+t*.35,0,tau)}
c.stroke()}}
draw(0);});
const stage=$('.stage'),list=$('#eventList'),play=$('#play');
let current=0,timer,startX,paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
events.forEach(({photo,title,caption},i)=>{
 const f=document.createElement('figure'),img=new Image(),cap=document.createElement('figcaption'),head=document.createElement('strong'),button=document.createElement('button');
 img.src='events/'+photo;img.alt='';head.textContent=title;cap.append(head,caption);f.append(img,cap);stage.append(f);
 button.append(img.cloneNode(),title);button.onclick=()=>show(i);list.append(button)
});
function schedule(){
 clearInterval(timer);play.textContent=paused?'Play':'Pause';
 if(!paused&&!document.hidden&&events.length>1)timer=setInterval(()=>show(current+1),4500)
}
function show(n){
 current=(n+events.length)%events.length;
 [...stage.children].forEach((f,i)=>{f.style.transform='translateX('+100*(i-current)+'%)';f.setAttribute('aria-hidden',i!==current);list.children[i].setAttribute('aria-current',i===current)});
 $('#count').textContent=(current+1)+' / '+events.length;
 const active=list.children[current];if(list.scrollWidth>list.clientWidth)list.scrollLeft=active.offsetLeft-list.firstChild.offsetLeft-(list.clientWidth-active.clientWidth)/2;else list.scrollTop=active.offsetTop-list.firstChild.offsetTop-(list.clientHeight-active.clientHeight)/2;
 schedule()
}
$('#prev').onclick=()=>show(current-1);$('#next').onclick=()=>show(current+1);
play.onclick=()=>{paused=!paused;schedule()};
stage.ontouchstart=e=>{startX=e.touches[0].clientX;clearInterval(timer)};
stage.ontouchend=e=>{const change=e.changedTouches[0].clientX-startX;if(Math.abs(change)>36)show(current-Math.sign(change));else schedule()};
stage.ontouchcancel=schedule;document.addEventListener('visibilitychange',schedule);
if(events.length)show(0);else $('#events').hidden=true;

document.querySelectorAll('.outputs a[href^="#"]').forEach(a=>a.onclick=()=>{const t=document.querySelector(a.hash);const d=t.closest('details');if(d)d.open=true;});
list.onmouseenter=()=>clearInterval(timer);
list.onmouseleave=schedule;
stage.tabIndex=0;
stage.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1))}};
