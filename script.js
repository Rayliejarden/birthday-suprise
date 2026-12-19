'use strict';
// PERSONALIZE: change these messages, captions and gallery entries.
// Add a new photo file under assets/images/gallery/, then add one object here.
const memories = [
  {src:'assets/images/gallery/childhood.webp',caption:'The sweetest little beginning',category:'childhood',alt:'A childhood photo in a yellow dress'},
  {src:'assets/images/gallery/portrait.webp',caption:'Simply, beautifully you',category:'portraits',alt:'A portrait with long dark hair'},
  {src:'assets/images/gallery/playful-selfie.webp',caption:'My silly, lovely girl',category:'portraits',alt:'A playful hand-on-cheek selfie'},
  {src:'assets/images/gallery/sunny-selfie.webp',caption:'A little sunshine',category:'portraits',alt:'An outdoor selfie in the sunlight'},
  {src:'assets/images/gallery/classroom.webp',caption:'Doing your thing',category:'portraits',alt:'Standing in front of a classroom whiteboard'},
  {src:'assets/images/gallery/night-out.webp',caption:'Under the evening sky',category:'adventures',alt:'Standing by a wall under the night sky'},
  {src:'assets/images/main-photo.webp',caption:'A heart full of sunshine',category:'adventures',alt:'Arms open on a sunny hillside'},
  {src:'assets/images/gallery/hillside-view.webp',caption:'Chasing the fresh air',category:'adventures',alt:'Looking across the grassy hillside'},
  {src:'assets/images/gallery/daydreaming.webp',caption:'Taking in the moment',category:'adventures',alt:'Standing among tall grass on a sunny hill'},
  {src:'assets/images/gallery/resting-in-the-grass.webp',caption:'A well-deserved little rest',category:'adventures',alt:'Resting in the grass with a cap over her face'},
  {src:'assets/images/gallery/open-sky.webp',caption:'Here’s to more adventures',category:'adventures',alt:'Looking over green hills and a blue sky'}
];
const reminders = [
  'You are worthy of all the love and goodness in this world.',
  'Your smile is one of my favorite things.',
  'You do not have to be perfect to be deeply loved.',
  'I hope you always find reasons to be proud of yourself.',
  'Keep dreaming, growing, and being your wonderful self.',
  'You make the little moments feel special.',
  'Never forget how precious you are. ♡'
];
const $ = id => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let opened = false, muted = false, currentFilter = 'all', currentGallery = memories, photoIndex = 0, reminderIndex = -1;
const music=$('music'), musicToggle=$('music-toggle');
function syncMusicUI(){const playing=!music.paused&&!music.ended; musicToggle.setAttribute('aria-pressed',String(playing)); musicToggle.setAttribute('aria-label',playing?'Turn music off':'Turn music on'); $('music-label').textContent=playing?'Music on':'Music off';}
function sound(name='chime'){if(muted)return;const s=$(name);try{s.currentTime=0;s.volume=name==='celebration'?.48:.32;s.play().catch(()=>{});}catch(_){/* A blocked audio file never blocks interactions. */}}
function startMusic(){music.volume=.35;music.play().catch(()=>syncMusicUI());syncMusicUI();}
music.addEventListener('play',syncMusicUI);music.addEventListener('pause',syncMusicUI);music.addEventListener('error',syncMusicUI);
musicToggle.addEventListener('click',()=>{if(music.paused){muted=false;startMusic();sound();}else{muted=true;music.pause();$('chime').pause();$('celebration').pause();}syncMusicUI();});
function setExpanded(button,panel,open){button.setAttribute('aria-expanded',String(open));panel.hidden=!open;}
function showMain(){
  if(opened)return; opened=true; muted=$('start-muted').checked;
  if(!muted) {startMusic();sound('celebration');}
  $('birthday-app').hidden=false; $('intro').classList.add('closing'); burst(.5,.45,120);
  window.setTimeout(()=>{$('intro').hidden=true;$('intro').classList.remove('closing');document.body.classList.remove('intro-active');window.scrollTo({top:0,behavior:'instant'});$('birthday-heading').focus({preventScroll:true});},reduced.matches?10:650);
}
$('open-surprise').addEventListener('click',showMain);
syncMusicUI();

$('blow-candles').addEventListener('click',()=>{
  const cake=document.querySelector('.cake');const blown=!cake.classList.contains('blown');
  cake.classList.toggle('blown',blown);
  cake.setAttribute('aria-label',blown?'Birthday cake with extinguished candles':'Birthday cake with three lit candles');
  $('wish-result').hidden=!blown;$('blow-candles').textContent=blown?'Light the candles again 🎂':'Blow out the candles 🕯️';
  sound(blown?'celebration':'chime');if(blown)burstAt($('blow-candles'),100);
});
$('gift-button').addEventListener('click',()=>{
  const b=$('gift-button'),p=$('gift-message'),isOpen=p.hidden;
  setExpanded(b,p,isOpen);document.querySelector('.gift-card').classList.toggle('open',isOpen);
  b.textContent=isOpen?'Close your gift ♡':'Unwrap your gift 🎁';sound(isOpen?'celebration':'chime');if(isOpen)burstAt(b,80);
});
$('secret-button').addEventListener('click',()=>{
  const b=$('secret-button'),p=$('secret-message'),isOpen=p.hidden;setExpanded(b,p,isOpen);b.textContent=isOpen?'Keep our little secret ♡':'Click Me, Pretty Girl 💌';sound();if(isOpen)burstAt(b,40);
});
$('reason-button').addEventListener('click',()=>{
  reminderIndex=(reminderIndex+1)%reminders.length;
  const p=$('reason-message');p.querySelector('p').textContent=reminders[reminderIndex];p.hidden=false;$('reason-button').textContent='Another reminder 🌷';sound();burstAt($('reason-button'),24);
});

function renderGallery(){
  currentGallery=currentFilter==='all'?memories:memories.filter(m=>m.category===currentFilter);
  const fragment=document.createDocumentFragment();
  currentGallery.forEach((m,i)=>{
    const b=document.createElement('button');b.className='gallery-card';b.type='button';b.setAttribute('aria-label','View photo: '+m.caption);
    const wrap=document.createElement('span');wrap.className='gallery-image-wrap';
    const img=document.createElement('img');img.src=m.src;img.alt=m.alt;img.loading='lazy';img.decoding='async';wrap.append(img);
    const caption=document.createElement('span');caption.className='gallery-caption';const t=document.createElement('span');t.textContent=m.caption;const heart=document.createElement('span');heart.textContent='♡';heart.setAttribute('aria-hidden','true');caption.append(t,heart);b.append(wrap,caption);b.addEventListener('click',()=>openPhoto(i));fragment.append(b);
  });
  $('gallery').replaceChildren(fragment);
}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{
  currentFilter=b.dataset.filter;document.querySelectorAll('.filter').forEach(f=>{const active=f===b;f.classList.toggle('active',active);f.setAttribute('aria-pressed',String(active));});renderGallery();sound();
}));
function updatePhoto(){
  const m=currentGallery[photoIndex];$('lightbox-image').src=m.src;$('lightbox-image').alt=m.alt;$('lightbox-caption').textContent=m.caption;$('photo-count').textContent=(photoIndex+1)+' / '+currentGallery.length;
  $('previous-photo').disabled=currentGallery.length<=1;$('next-photo').disabled=currentGallery.length<=1;
}
let returnFocus=null;
function openPhoto(i){photoIndex=i;returnFocus=document.activeElement;updatePhoto();$('lightbox').showModal();sound();}
function movePhoto(delta){photoIndex=(photoIndex+delta+currentGallery.length)%currentGallery.length;updatePhoto();sound();}
$('close-photo').addEventListener('click',()=>$('lightbox').close());$('previous-photo').addEventListener('click',()=>movePhoto(-1));$('next-photo').addEventListener('click',()=>movePhoto(1));
$('lightbox').addEventListener('click',e=>{if(e.target===$('lightbox'))$('lightbox').close();});
$('lightbox').addEventListener('close',()=>{returnFocus?.focus();});
document.addEventListener('keydown',e=>{if(!$('lightbox').open)return;if(e.key==='ArrowLeft'){e.preventDefault();movePhoto(-1);}if(e.key==='ArrowRight'){e.preventDefault();movePhoto(1);}});
let touchX=0;
$('lightbox-image').addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;},{passive:true});
$('lightbox-image').addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-touchX;if(Math.abs(delta)>50)movePhoto(delta>0?-1:1);},{passive:true});
renderGallery();

function toggleLetter(){const open=$('letter-content').hidden;setExpanded($('letter-button'),$('letter-content'),open);$('envelope-button').classList.toggle('open',open);$('envelope-button').setAttribute('aria-expanded',String(open));$('envelope-button').setAttribute('aria-label',open?'Close my birthday letter':'Open my birthday letter');$('letter-button').textContent=open?'Close my letter ♡':'Open my letter ♡';sound(open?'celebration':'chime');if(open){burstAt($('envelope-button'),48);setTimeout(()=>{if(!$('letter-content').hidden&&$('letter-content').getBoundingClientRect().top>innerHeight*.68)$('letter-content').scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});},650);}}
$('letter-button').addEventListener('click',toggleLetter);$('envelope-button').addEventListener('click',toggleLetter);
$('final-button').addEventListener('click',()=>{const open=$('final-message').hidden;setExpanded($('final-button'),$('final-message'),open);$('final-button').textContent=open?'Close this little surprise ♡':'One last surprise ❤️';if(open){sound('celebration');burst(.5,.4,155);setTimeout(()=>burst(.2,.45,55),250);setTimeout(()=>burst(.8,.45,55),450);setTimeout(()=>{if(!$('final-message').hidden)$('final-message').scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});},350);}else sound();});
$('replay').addEventListener('click',()=>{burst(.5,.5,150);sound('celebration');});

// Small, CSS-animated ambient particles. No animation runs if reduced motion is preferred.
const ambient=document.querySelector('.ambient');
function makeAmbient(){ambient.replaceChildren();if(reduced.matches)return;const count=innerWidth<640?11:21;const tokens=['♡','✦','♥','🌸','🦋','petal'];for(let i=0;i<count;i++){const item=document.createElement('span');const token=tokens[i%tokens.length];item.className='petal'+(token==='petal'?' petal-shape':'');if(token!=='petal')item.textContent=token;item.style.setProperty('--left',(Math.random()*100)+'%');item.style.setProperty('--duration',(15+Math.random()*18)+'s');item.style.setProperty('--delay',(-Math.random()*28)+'s');item.style.setProperty('--size',(10+Math.random()*12)+'px');item.style.setProperty('--drift',(-60+Math.random()*120)+'px');item.style.setProperty('--color',['#c57596','#cea3d6','#e4a1bb'][i%3]);ambient.append(item);}}
makeAmbient();reduced.addEventListener?.('change',makeAmbient);

// Confetti is drawn only during celebrations, with a capped particle count.
const canvas=$('confetti'), ctx=canvas.getContext('2d');let particles=[], raf=0, last=0,w=0,h=0;
const palette=['#d96b9b','#f5bbd3','#ba94db','#ffe0a9','#f7eff7','#ba6b8f'];
function resizeCanvas(){w=innerWidth;h=innerHeight;const scale=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);ctx.setTransform(scale,0,0,scale,0,0);}
resizeCanvas();window.addEventListener('resize',resizeCanvas,{passive:true});
function burst(x,y,amount){if(reduced.matches)return;const count=Math.min(amount,250-particles.length);for(let i=0;i<count;i++){const angle=Math.random()*Math.PI*2,speed=3+Math.random()*8;particles.push({x:x*w,y:y*h,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-2,g:.13+Math.random()*.07,life:115+Math.random()*50,color:palette[i%palette.length],r:4+Math.random()*5,rot:Math.random()*6,spin:(Math.random()-.5)*.21,heart:i%5===0});}if(!raf){last=performance.now();raf=requestAnimationFrame(draw);}}
function burstAt(el,amount){const r=el.getBoundingClientRect();burst((r.left+r.width/2)/w,(r.top+r.height/2)/h,amount);}
function draw(now){const dt=Math.min((now-last)/16.67,2);last=now;ctx.clearRect(0,0,w,h);particles=particles.filter(p=>p.life>0&&p.y<h+45);for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.vx*=.995;p.rot+=p.spin*dt;p.life-=dt;ctx.save();ctx.globalAlpha=Math.min(1,p.life/30);ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.color;if(p.heart){ctx.beginPath();ctx.moveTo(0,p.r*.8);ctx.bezierCurveTo(-p.r*2,-p.r*.25,-p.r,-p.r*1.6,0,-p.r*.4);ctx.bezierCurveTo(p.r,-p.r*1.6,p.r*2,-p.r*.25,0,p.r*.8);ctx.fill();}else ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*.7);ctx.restore();}if(particles.length){raf=requestAnimationFrame(draw);}else{ctx.clearRect(0,0,w,h);raf=0;}}
