const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('go')));

/* spring: damping ratio z, response (seconds) */
function Spring(z,resp,x0,onTick){const k=Math.pow(2*Math.PI/resp,2),c=2*z*Math.sqrt(k);let x=x0,v=0,t=x0,raf=0,last=0;
 const step=n=>{const dt=Math.min((n-last)/1000,.032);last=n;const a=-k*(x-t)-c*v;v+=a*dt;x+=v*dt;onTick(x);
  if(Math.abs(v)<.05&&Math.abs(x-t)<.1){x=t;onTick(x);raf=0}else raf=requestAnimationFrame(step)};
 return{get x(){return x},set x(n){x=n},get v(){return v},set v(n){v=n},to(n,vel){t=n;if(vel!=null)v=vel;if(RM){x=n;v=0;onTick(x);return}if(!raf){last=performance.now();raf=requestAnimationFrame(step)}},stop(){cancelAnimationFrame(raf);raf=0}}}



const P=[
{"t":"EventPass","k":"Android event management","w":"2026","d":"An Android app for creating events, issuing guest passes, and checking people in by QR, Morse, or manual code entry.","m":[["~1,000","check-ins at one event"],["~1 sec","per check-in at that event"]],"b":["At a live event, barcode scans failed for some attendees. I added a Morse fallback and manual entry so staff had another way to check in guests.","Organizers sign in with Firebase Authentication. Sign-up can send an email verification link, and password reset also happens by email.","Organizers can add or import guests, review passes, and dispatch them. Room stores passes and check-in status on the device so verification can work without Wi-Fi."],"g":"Kotlin · Jetpack Compose · Firebase Auth · Room · CameraX","u":"https://github.com/Rohitbokam/EventPass","a":[{"file":"media/projects/eventpass-welcome.jpg","caption":"Open EventPass to manage guest lists and check-in.","w":432,"h":960},{"file":"media/projects/eventpass-sign-in.jpg","caption":"Sign in with an organizer account.","w":432,"h":960},{"file":"media/projects/eventpass-dashboard.jpg","caption":"See your events and start creating a new one.","w":540,"h":1200},{"file":"media/projects/eventpass-event-details.jpg","caption":"Review event details and manage guest passes.","w":540,"h":1200},{"file":"media/projects/eventpass-morse-scanner.jpg","caption":"Switch to Morse verification at the door.","w":540,"h":1200}],"v":{"src":"media/projects/eventpass-trailer-4k.mp4?v=checkin-15","poster":"media/projects/eventpass-trailer-poster.webp?v=hd-9"},"test":"In the Chrome emulator, I created a one-guest event, generated a pass, and entered its test code. The first attempt granted admission; repeating it showed Already Checked In. Carrier SMS delivery and camera-based verification weren’t confirmed in that session."},
{"t":"Shortcuts","k":"Android automation","w":"2026","d":"An Android app for building and running reusable workflows on-device.","m":[["735","possible trigger/action pairs"],["21","triggers"],["35","actions"]],"b":["Built in Kotlin and Jetpack Compose with local storage for saved workflows.","The 735 figure counts possible pairings across 21 triggers and 35 actions, not prebuilt workflows."],"g":"Kotlin · Jetpack Compose · Local persistence","u":"https://github.com/Rohitbokam/Shortcuts","a":[{"file":"media/projects/shortcuts-home.jpg","caption":"Create a shortcut or reopen a saved automation.","w":432,"h":960},{"file":"media/projects/shortcuts-gallery.jpg","caption":"Browse ready-made templates to start an automation.","w":432,"h":960}],"v":{"src":"media/projects/shortcuts-trailer-4k.mp4","poster":"media/projects/shortcuts-trailer-poster.webp?v=hd-9"}},
{"t":"IT Asset Desk","k":"Full-stack inventory app","w":"2026","d":"Track hardware assignments, software subscriptions and renewal dates in one place.","b":["The public demo uses fictional data. The full version uses Flask and PostgreSQL."],"g":"React · Vite · Flask · PostgreSQL","u":"https://github.com/Rohitbokam/Payassured-asset-desk","live":"https://rohitbokam.github.io/Payassured-asset-desk/","liveText":"Open sample-data demo","a":[{"file":"media/projects/asset-desk-dashboard.webp","caption":"See stock, assignments, and upcoming renewals in the sample dashboard.","w":936,"h":900},{"file":"media/projects/asset-desk-inventory.webp","caption":"Browse and filter the sample inventory by asset.","w":1150,"h":816}]},
{"t":"Sweety","k":"Full-stack glucose tracker","w":"2026","d":"Log readings by time of day and review daily and monthly reports.","b":["The public demo uses sample data and resets on refresh. The full app supports private, account-based logs."],"g":"React · Express · PostgreSQL","u":"https://github.com/Rohitbokam/Sweety","live":"https://rohitbokam.github.io/Sweety/","liveText":"Open sample-data demo","a":[{"file":"media/projects/sweety-dashboard.webp","caption":"Review daily glucose entries recorded in the sample account.","w":945,"h":1050}]},
{"t":"Secret Santa","k":"Multiplayer web app","w":"2026","d":"A gift exchange with a spinning wheel, one draw per participant and shared wishlists.","b":["The server prevents self-matches and duplicate recipients. After the reveal, each giver sees their recipient’s five wishes when they’re available."],"g":"JavaScript · Supabase · PostgreSQL","note":"The live draw is reserved for the invited group.","a":[{"file":"media/projects/santa-wheel.webp","caption":"Spin to reveal your assigned recipient in a sample draw.","w":990,"h":680},{"file":"media/projects/santa-wishes.webp","caption":"See your recipient’s five gift ideas in a sample draw.","w":990,"h":680}]},
{"t":"Project Security Check","k":"Defensive developer tool","w":"2026","d":"A browser-based checker for reviewing local source files and exporting findings.","b":["The online checker runs in the browser without uploading selected files. It is a first-pass review, not a full security audit."],"g":"JavaScript · HTML · Python","u":"https://github.com/Rohitbokam/project-security-check","live":"https://rohitbokam.github.io/Project-security-check/","liveText":"Open live site","a":[{"file":"media/projects/security-check.webp","caption":"Review the options for checking local files.","w":1120,"h":691}]},
{"t":"Heart Stroke Prediction","k":"Machine learning","w":"Dec 2024 – Mar 2025","d":"An educational project comparing six machine learning models for stroke-risk classification.","m":[["10,218","dataset records"],["6","models compared"]],"b":["Used pandas to preprocess the dataset and compared six scikit-learn models.","Exposed model predictions through a FastAPI endpoint. This project is for education, not clinical use."],"g":"Python · pandas · scikit-learn · FastAPI","u":"https://github.com/Rohitbokam/Heart-Stroke-Prediction","a":[{"file":"media/projects/heart-stroke-notebook-correlations.webp","caption":"Compare how the notebook’s input features correlate.","w":1053,"h":624}]},
{"t":"Ames House Price Regression","k":"Machine learning","d":"Explore housing features and predict sale prices using the Ames dataset.","b":["The notebook prepares the data and trains an XGBoost regression model."],"g":"Python · pandas · scikit-learn · XGBoost","u":"https://github.com/Rohitbokam/predicting-the-trend-of-the-house-price-with-united-states-data-and-regression-models-","a":[{"file":"media/projects/ames-notebook-feature-encoding.webp","caption":"See how the notebook prepares categorical features for the model.","w":1053,"h":624}]},
{"t":"Startupz","w":"Aug 2022 – Dec 2022","k":"UI/UX design and prototyping","d":"A SaaS platform concept with mentor access, funding discovery, patent filing support and talent matching, delivered as an interactive Figma prototype.","g":"Figma · UI/UX · SaaS"}
];
$('#pg').innerHTML=P.map((p,i)=>`<button class="card press rv" data-p="${i}"><span class="tag a">${p.k}</span><h3>${p.t}</h3><p>${p.d.split('. ')[0].replace(/\.$/,'')}.</p><span class="tag">${p.g}</span>${p.a?.length||p.live||p.v?'<span class="demo-hint">'+[p.v?'App trailer':'',p.a?.length?(p.k==='Machine learning'?'Notebook visuals':'Screenshots'):'',p.live?'Live demo':''].filter(Boolean).join(' · ')+'</span>':''}</button>`).join('');
const C=[['AI Through Visualization','Columbia+','https://badges.plus.columbia.edu/83145fdd-e77b-4022-b9d4-117cbccf0ef5#acc.Xzew8OcE'],['Neo4j Certified Professional','Neo4j','https://graphacademy.neo4j.com/c/f088a375-fa32-4c14-a8c0-8ce0dd8919aa/'],['Cloud Cybersecurity','Google','https://www.credly.com/badges/948bc585-3a43-4388-ace5-16f958abd8e3/linked_in_profile'],['Oracle Foundations Associate','Oracle','https://catalog-education.oracle.com/ords/certview/sharebadge?id=059B313F5DE072A3730229BB818D6AFA9B989C1BCEDA9E37127A4CD04EEA34EE'],['Ethical Hacker','Cisco','https://www.credly.com/badges/6672e8bc-e19a-448d-b251-741f7972d02f/linked_in_profile'],['Data Analytics','AWS','https://www.credly.com/badges/24f98514-422c-4380-ba3d-fbbc370d93e4/linked_in_profile'],['Cybersecurity Compliance','edX','https://courses.edx.org/certificates/84253314b3c44df496e9fcb5a4f10582'],['Essentials in Generative AI','Microsoft / LinkedIn Learning','https://www.linkedin.com/learning/certificates/38e06a8d02b782520b09178496db49b137daf64e8db0010294a788eb1d1198c2'],['AWS Cloud Essentials','AWS','https://www.credly.com/badges/64c0bf04-6379-4a18-bf17-29062b353826/linked_in_profile']];
$('#certs').innerHTML=C.map(c=>`<a class="press" href="${c[2]}" target="_blank" rel="noopener">${c[0]}<small>${c[1]}</small></a>`).join('');
/* reveal on scroll + count-up + active nav */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');
 const n=e.target.querySelector('[data-c]');if(n){const T=+n.dataset.c,sm=n.innerHTML.replace(/^\d+/,''),t0=performance.now();(function f(t){const r=Math.min((t-t0)/1100,1),v=RM?T:Math.round(T*(1-Math.pow(1-r,3)));n.innerHTML=v+sm;if(r<1&&!RM)requestAnimationFrame(f)})(t0)}}else e.target.classList.remove('in')}),{threshold:.2});
addEventListener('scroll',()=>{const t=$('.tl'),r=t.getBoundingClientRect();$('#tp').style.transform=`scaleY(${Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height))})`},{passive:true});
let scy=scrollY;
const sub=$('.sub');let wi=0;const spl=t=>t.split(' ').filter(Boolean).map(w=>`<span class="bw" style="--j:${wi++}">${w}</span>`).join(' ');
sub.innerHTML=[...sub.childNodes].map(n=>n.nodeType===1?`<b>${spl(n.textContent)}</b>`:' '+spl(n.textContent)).join(' ');
$$('h2.rv,.sub2.rv').forEach(h=>{const t=h.textContent;h.setAttribute('aria-label',t);let c=0;h.innerHTML=t.split(' ').map(w=>`<span class="wd" aria-hidden="true">${[...w].map(ch=>`<span class="ch" style="--c:${c++}">${ch}</span>`).join('')}</span>`).join(' ')});
const R=['a software developer','an Android developer','a full-stack web developer'],tyEl=$('#ty');
if(RM)tyEl.textContent=R[0];else{let r=0,c=0,del=false;(function tk(){const w=R[r];c+=del?-1:1;tyEl.textContent=w.slice(0,c);let d=del?35:70;if(!del&&c===w.length){del=true;d=1400}else if(del&&c===0){del=false;r=(r+1)%R.length;d=300}setTimeout(tk,d)})()}
/* scroll-linked scene: everything is a function of scroll position, so it reverses when you scroll back */
const hero=$('.hero'),shp=$$('.shp'),mqs=$$('.mq span'),h2s=$$('h2.rv');h2s.forEach(h=>{h.style.transition='none';h.style.transformOrigin=h.closest('.contact')?'50% 50%':'0 50%'});
const mod=(a,n)=>((a%n)+n)%n,cl=x=>Math.max(0,Math.min(1,x));
(function loop(){scy+=(scrollY-scy)*(RM?1:.12);const vel=scrollY-scy,sk=Math.max(-14,Math.min(14,vel*.12));const vh=innerHeight;
 if(!RM){const t=performance.now()/1000;
 shp.forEach(s=>{const k=+s.dataset.k,y=mod(+s.dataset.b/100*vh-scy*k+250,vh+500)-250;s.style.transform=`translate3d(${+s.dataset.x/100*innerWidth}px,${y}px,0) rotate(${scy*k*.2}deg)`});
 mqs.forEach(m=>{const r=m.parentNode.getBoundingClientRect(),d=+m.dataset.d,off=(r.top-vh/2)*.6*d;m.style.transform=`translateX(${(d>0?-m.offsetWidth*.35:0)+off-scy*.0}px) skewX(${sk}deg)`});
 h2s.forEach(h=>{const r=h.getBoundingClientRect(),p=cl((vh*.92-r.top)/(vh*.35));h.style.opacity=p;h.style.transform=`translateX(${(1-p)*-90}px) scale(${.9+.1*p})`});
 hero.style.transform=`translateY(${scy*.4}px) scale(${1-cl(scy/(vh*1.5))*.12})`;hero.style.opacity=1-cl(scy/(vh*.85));
}
 if(!RM)requestAnimationFrame(loop)})();
$$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
const links=$$('nav a');
function setActive(){const vh=innerHeight;let id='top';
 for(const k of ['top','about','skills','experience','projects','credentials','contact']){const s=document.getElementById(k);if(s&&s.getBoundingClientRect().top<=vh*.4)id=k}
 if(scrollY+vh>=document.documentElement.scrollHeight-4)id='contact';
 if(id==='skills')id='about';
 links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+id))}
addEventListener('scroll',setActive,{passive:true});addEventListener('resize',setActive);setActive();

/* bottom sheet: spring 0.8 / 0.3, interruptible, 1:1 drag, rubber-band up */
const sh=$('#sheet'),gh=$('.gh'),vl=$('#veil');let open=false,dragging=false,H0=()=>sh.offsetHeight*1.1;
const sp=Spring(.8,.3,1e4,y=>{sh.style.transform=`translateY(${y}px)`;const o=Math.max(0,Math.min(1,1-y/(sh.offsetHeight||1)));vl.style.opacity=o;vl.style.pointerEvents=o>.05&&open?'auto':'none'});
sp.x=H0();sh.style.transform=`translateY(${H0()}px)`;
let returnFocus=null;
let expandedTrailer=null;
function projectVideo(p) {
  if (!p.v) return '';
  return `<section class="project-preview project-video" aria-labelledby="app-trailer-title"><h4 id="app-trailer-title">${p.t} app trailer</h4><div class="trailer-inline"><div class="trailer-stage"><video autoplay loop muted playsinline preload="none" width="3840" height="2160" aria-labelledby="app-trailer-title" poster="${p.v.poster}"><source src="${p.v.src}" type="video/mp4"><a href="${p.v.src}">Open the ${p.t} trailer</a></video><div class="trailer-controls" role="group" aria-label="Trailer controls"><button data-trailer-sound type="button" aria-label="Unmute trailer">Sound on</button></div></div></div><div class="trailer-quality"><button class="trailer-enlarge" data-trailer-enlarge type="button" aria-label="Enlarge trailer"><span class="enlarge-desktop">Double-click to enlarge</span><span class="enlarge-touch">Double-tap to enlarge</span></button></div></section>`;
}
function wireTrailerExpansion(stage, trailer, start) {
  const holder = stage.parentElement;
  const hint = holder.parentElement.querySelector('[data-trailer-enlarge]');
  const moveStage = destination => {
    const time = trailer.currentTime;
    const wasPlaying = !trailer.paused;
    if (typeof destination.moveBefore === 'function') {
      try { destination.moveBefore(stage, null); return; } catch {}
    }
    destination.appendChild(stage);
    if (Math.abs(trailer.currentTime - time) > .05) {
      try { trailer.currentTime = time; } catch {}
    }
    if (wasPlaying) start();
  };
  const openPreview = () => {
    if (expandedTrailer?.open) return;
    const dialog = document.createElement('dialog');
    if (typeof dialog.showModal !== 'function') return;
    dialog.className = 'trailer-lightbox';
    dialog.setAttribute('aria-label', 'Enlarged app trailer');
    const panel = document.createElement('div');
    panel.className = 'trailer-lightbox-panel';
    panel.tabIndex = -1;
    dialog.appendChild(panel);
    document.body.appendChild(dialog);
    try { dialog.showModal(); } catch { dialog.remove(); return; }
    expandedTrailer = dialog;
    moveStage(panel);
    panel.focus({preventScroll:true});
    if (trailer.paused) start();
    const closePreview = () => {
      if (expandedTrailer !== dialog) return;
      expandedTrailer = null;
      if (dialog.open) dialog.close();
      moveStage(holder);
      dialog.remove();
      hint.focus({preventScroll:true});
    };
    dialog.addEventListener('click', e => {if (e.target === dialog) closePreview();});
    dialog.addEventListener('cancel', e => {e.preventDefault(); closePreview();});
    dialog.addEventListener('close', closePreview);
  };
  hint.addEventListener('click', openPreview);
  trailer.addEventListener('dblclick', e => {e.preventDefault(); openPreview();});
  let tap = null;
  trailer.addEventListener('pointercancel', () => {tap = null;});
  trailer.addEventListener('pointerup', e => {
    if (e.pointerType !== 'touch') return;
    if (tap && e.timeStamp - tap.time < 320 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 30) {
      tap = null;
      openPreview();
    } else {
      tap = {time:e.timeStamp,x:e.clientX,y:e.clientY};
    }
  });
}
function startTrailer() {
  const stage = sh.querySelector('.trailer-stage');
  if (!stage) return;
  const trailer = stage.querySelector('video');
  const sound = stage.querySelector('[data-trailer-sound]');
  const update = () => {
    sound.textContent = trailer.muted ? 'Sound on' : 'Mute';
    sound.setAttribute('aria-label', trailer.muted ? 'Unmute trailer' : 'Mute trailer');
  };
  const start = () => trailer.play().then(() => stage.classList.remove('needs-play'), () => {
    stage.classList.add('needs-play');
    update();
  });
  trailer.addEventListener('click', () => {
    stage.classList.toggle('show-controls');
    if (trailer.paused) start();
  });
  trailer.addEventListener('volumechange', update);
  sound.addEventListener('click', () => {
    trailer.muted = !trailer.muted;
    if (trailer.paused) start();
  });
  trailer.muted = true;
  update();
  wireTrailerExpansion(stage, trailer, start);
  start();
}
function projectGallery(p) {
  if (!p.a?.length) return '';
  const title = p.k === 'Machine learning' ? 'Notebook visuals' : 'Screenshots';
  const portrait = p.a.every(a => a.h > a.w);
  const multi = p.a.length > 1;
  const arrow = d => `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d === 'Previous' ? 'm14 6-6 6 6 6' : 'm10 6 6 6-6 6'}"/></svg>`;
  const controls = multi ? `<div class="gallery-controls"><button type="button" data-gallery-prev aria-controls="project-images" aria-label="Previous screenshot" aria-disabled="true">${arrow('Previous')}</button><span role="status" aria-live="polite"><span data-gallery-index>1</span> / ${p.a.length}</span><button type="button" data-gallery-next aria-controls="project-images" aria-label="Next screenshot">${arrow('Next')}</button></div>` : '';
  return `<section class="project-preview" aria-labelledby="project-images-heading"><div class="gallery-heading"><h4 id="project-images-heading">${title}</h4>${controls}</div><div class="demo-grid${portrait ? ' portrait' : ''}${multi ? ' swipe-gallery' : ''}" id="project-images">${p.a.map(a => `<figure><a href="${a.file}" target="_blank" rel="noopener" aria-label="Open full image: ${a.caption}"><img src="${a.file}" alt="${a.caption}" width="${a.w}" height="${a.h}" loading="lazy" decoding="async"></a><figcaption>${a.caption}</figcaption></figure>`).join('')}</div></section>`;
}
function enableGallery() {
  const track = sh.querySelector('.swipe-gallery');
  if (!track) return;
  const figures = [...track.children];
  const prev = sh.querySelector('[data-gallery-prev]');
  const next = sh.querySelector('[data-gallery-next]');
  const counter = sh.querySelector('[data-gallery-index]');
  const position = i => Math.min(figures[i].offsetLeft, Math.max(0, track.scrollWidth - track.clientWidth));
  const active = () => {
    let best = 0;
    for (let i = 1; i < figures.length; i++) {
      if (Math.abs(track.scrollLeft - position(i)) < Math.abs(track.scrollLeft - position(best))) best = i;
    }
    return best;
  };
  const update = () => {
    const i = active();
    if (counter.textContent !== String(i + 1)) counter.textContent = String(i + 1);
    prev.setAttribute('aria-disabled', String(i === 0));
    next.setAttribute('aria-disabled', String(i === figures.length - 1));
  };
  const move = d => {
    const i = active() + d;
    if (i >= 0 && i < figures.length) track.scrollTo({left: position(i), behavior: RM ? 'auto' : 'smooth'});
  };
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, {passive:true});
  track.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    move(e.key === 'ArrowLeft' ? -1 : 1);
  });
  update();
}
function show(i){const p=P[i];returnFocus=document.activeElement;$('#sbody').innerHTML=`<span class="tag a">${p.k}</span><h3>${p.t}</h3><p>${p.d}</p>${projectVideo(p)}${p.m?`<div class="mt">${p.m.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`:''}${p.b?`<ul class="bl">${p.b.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}<p>${p.w?`<b>${p.w}</b><br>`:''}${p.g}</p><div class="project-links">${p.live?`<a class="btn press" href="${p.live}" target="_blank" rel="noopener">${p.liveText}</a>`:''}${p.u?`<a class="btn g press" href="${p.u}" target="_blank" rel="noopener">View on GitHub</a>`:''}</div>${p.test?`<p class="project-note">${p.test}</p>`:''}${projectGallery(p)}${p.note?`<p class="project-note">${p.note}</p>`:''}`;open=true;sh.inert=false;sh.scrollTop=0;enableGallery();sp.to(0);$('.x').focus({preventScroll:true});startTrailer()}
function hide(v){sh.querySelector('video')?.pause();open=false;sh.inert=true;sp.to(H0(),v);if(returnFocus instanceof HTMLElement)returnFocus.focus({preventScroll:true})}
$$('.card').forEach(c=>c.addEventListener('click',()=>show(+c.dataset.p)));
vl.addEventListener('click',()=>hide());addEventListener('keydown',e=>{if(!open||expandedTrailer?.open)return;if(e.key==='Escape'){e.preventDefault();hide();return}if(e.key==='Tab'){const xs=[...sh.querySelectorAll('a[href],button:not([disabled])')],f=xs[0],l=xs.at(-1);if(e.shiftKey&&document.activeElement===f){e.preventDefault();l.focus()}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus()}}});
let sy,sv,st,ly,lt;
gh.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;dragging=true;gh.setPointerCapture(e.pointerId);sp.stop();sy=e.clientY-sp.x;ly=e.clientY;lt=e.timeStamp;sv=0});
gh.addEventListener('pointermove',e=>{if(!dragging)return;let y=e.clientY-sy;if(y<0){const d=-y;y=-(1-1/(d*.55/300+1))*300}
 sv=(e.clientY-ly)/Math.max(1,e.timeStamp-lt);ly=e.clientY;lt=e.timeStamp;sp.x=y;sh.style.transform=`translateY(${y}px)`;});
const end=()=>{if(!dragging)return;dragging=false;const y=sp.x;if(y>120||sv>.6)hide(sv*1000);else{open=true;sp.to(0,sv*1000)}};
gh.addEventListener('pointerup',end);gh.addEventListener('pointercancel',end);$('.x').addEventListener('click',()=>hide());

/* Theme follows the device until the visitor chooses a mode. */
{
  const root = document.documentElement;
  const control = $('#theme-switch');
  const label = $('#theme-label');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (system.matches ? 'dark' : 'light');
  const next = () => current() === 'dark' ? 'light' : 'dark';
  const update = () => {
    const mode = next();
    control.dataset.next = mode;
    label.textContent = mode === 'light' ? 'Light' : 'Dark';
    control.setAttribute('aria-label', 'Switch to ' + mode + ' theme');
    control.title = 'Switch to ' + mode + ' theme';
  };
  control.addEventListener('click', () => {
    root.dataset.theme = next();
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
    update();
  });
  system.addEventListener?.('change', update);
  update();
  control.hidden = false;
}

function installProjectStory() {
  const story = $('#project-story');
  if (!story) return;
  const run = story.querySelector('.story-run');
  const pin = story.querySelector('.story-pin');
  const copy = [...story.querySelectorAll('[data-story-copy]')];
  const screens = [...story.querySelectorAll('[data-story-screen]')];
  const selectors = [...story.querySelectorAll('[data-story-select]')];
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const stickySupported = typeof CSS !== 'undefined' && CSS.supports('position','sticky');
  let enabled = false, current = -1, frame = 0;
  const activate = i => {
    if (i === current) return;
    current = i;
    const focusWasInside = copy.some(item => item.contains(document.activeElement));
    copy.forEach((item,n) => {
      const on = i === n;
      item.classList.toggle('is-current',on);
      item.inert = !on;
    });
    screens.forEach((item,n) => item.classList.toggle('is-current', n === i));
    selectors.forEach((item,n) => {
      if (n === i) item.setAttribute('aria-current','step');
      else item.removeAttribute('aria-current');
    });
    if (focusWasInside && !copy[i].contains(document.activeElement)) selectors[i].focus({preventScroll:true});
  };
  const geometry = () => ({
    range: Math.max(1,run.offsetHeight - pin.offsetHeight),
    remaining: (parseFloat(getComputedStyle(pin).top) || 0) - run.getBoundingClientRect().top
  });
  const tick = () => {
    frame = 0;
    if (!enabled) return;
    const {range,remaining} = geometry();
    activate(Math.max(0,Math.min(copy.length-1,Math.floor(remaining / range * copy.length))));
  };
  const request = () => {
    if (enabled && !frame) frame = requestAnimationFrame(tick);
  };
  const configure = () => {
    enabled = stickySupported && !preference.matches;
    story.classList.toggle('story-enhanced',enabled);
    current = -1;
    if (enabled) tick();
    else copy.forEach(item => {item.inert = false;});
  };
  selectors.forEach((selector,i) => {
    selector.addEventListener('click', () => {
      if (!enabled) return;
      const {range,remaining} = geometry();
      window.scrollTo({top:window.scrollY - remaining + range * (i+.36) / copy.length,behavior:'smooth'});
    });
  });
  story.querySelectorAll('[data-story-project]').forEach(button => button.addEventListener('click', () => {
    const i = P.findIndex(project => project.t === button.dataset.storyProject);
    if (i >= 0) show(i);
  }));
  addEventListener('scroll', request, {passive:true});
  addEventListener('resize', request);
  preference.addEventListener?.('change',configure);
  configure();
}
installProjectStory();
