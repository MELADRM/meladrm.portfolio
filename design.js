/* The movement and drawings of the site. All text comes from content.js. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
let mx=0,my=0,shapeNow='about'
let hold=()=>{}
const touch=matchMedia('(hover:none)').matches,phone=()=>innerWidth<=860
let vh=innerHeight,vw=innerWidth
addEventListener('resize',()=>{if(!touch||innerWidth!==vw){vh=innerHeight;vw=innerWidth}})
const vis={},loops=[]   // vis: which project demos are open and on screen. loops: run every frame

/* ---------- put the information from content.js on the page ---------- */
const C=CONTENT,x=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),full=C.firstName+' '+C.lastName
$$('[data-name]').forEach(e=>e.textContent=full);$$('[data-title]').forEach(e=>e.textContent=C.title);$('#where').textContent=C.location
$('.me').innerHTML=`<img src="${x(C.photo)}" alt="Portrait of ${x(full)}">`;$('.intro h1').innerHTML=x(C.firstName)+'<br>'+x(C.lastName)
$$('[data-github]').forEach(e=>e.href=C.github);$$('[data-linkedin]').forEach(e=>e.href=C.linkedin)
$('#about').insertAdjacentHTML('beforeend',C.about.map(p=>`<p>${x(p)}</p>`).join(''))
for(const k of['experience','education'])$('#'+k).insertAdjacentHTML('beforeend',C[k].map(j=>`<div class="job"><span>${j.dates.map(x).join('<br>')}</span><div><h3>${x(j.title)}</h3><p>${x(j.place)}</p><ul>${(j.points||[]).map(p=>`<li>${x(p)}</li>`).join('')}</ul></div></div>`).join(''))
$('#skills').insertAdjacentHTML('beforeend',C.skills.map(g=>`<div class="grp"><h3>${x(g.group)}</h3><ul>${g.items.map(n=>`<li>${ICONS[n]||`<span class="no">${x(n.slice(0,2))}</span>`}${x(n)}</li>`).join('')}</ul></div>`).join('')+(C.learningNow?`<p class="now">Learning now: <b>${x(C.learningNow)}</b></p>`:''))
$('#contact h2').textContent=C.contactTitle;$('#who').textContent=`${full}, ${C.title.charAt(0).toLowerCase()+C.title.slice(1)}`;$('#mail').textContent=C.email;$('#mail').href='mailto:'+C.email

/* ---------- the drawings a project can use, by name ---------- */
const DRAW={
traffic:['<svg id="lot" viewBox="0 0 900 600"></svg>','<b id="tf"></b><p>Click a space to park a car or free it. Drawing of the idea, not camera output.</p>'],
company:['<svg id="stack" viewBox="0 0 900 640"></svg>','<button class="btn sm" id="req">Send a request</button><p id="cs" aria-live="polite">Drawing of how the parts connect.</p>'],
iot:['<canvas id="sens" role="img" aria-label="Three simulated sensor readings"></canvas>','<button class="btn sm" id="fault">Cause a problem</button><p id="is" aria-live="polite">Simulated live readings.</p>'],
jordan:['<svg id="fit"></svg>','<button class="btn sm on" data-f="0">Inflation</button><button class="btn sm" data-f="1">Interest rate</button><button class="btn sm" data-f="2">Unemployment</button><p>Drag any point. Sample points, not the real data.</p>']}
const P=C.projects.map((p,i)=>({...p,id:'project-'+(i+1),pics:p.pictures&&p.pictures.length?p.pictures:null})),uses=n=>P.some(p=>!p.pics&&p.drawing===n)
const pic=p=>p.picture||p.smallPicture||(p.pics?p.pics[0][1]:''),tag=p=>p.status?`<span class="st">${x(p.status)}</span>`:''
const stage=p=>p.pics?`<div class="stage"><div class="view pics"><img src="${x(p.pics[0][1])}" alt="${x(p.title+': '+p.pics[0][0])}"></div>${p.pics.length>1?`<div class="bar">${p.pics.map((q,i)=>`<button class="btn sm${i?'':' on'}" data-shot="${x(q[1])}">${x(q[0])}</button>`).join('')}</div>`:''}</div>`:DRAW[p.drawing]?`<div class="stage"><div class="view">${DRAW[p.drawing][0]}</div><div class="bar">${DRAW[p.drawing][1]}</div></div>`:''
const tools=p=>p.tools.split(/,\s*/).map(t=>{const k=t.replace(/\s\d.*$/,'').split('/')[0];return `<span>${ICONS[k]||''}${x(t)}</span>`}).join('')

/* ---------- projects: a deck of cards. The front card opens the full project in a window ---------- */
{const n=P.length,K=['var(--ac)','var(--c2)','var(--c3)'],ar=d=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg>`
$('#list').innerHTML=`<div class="deck">${P.map((p,i)=>`<button class="cd" data-o="${i}" style="--k:${K[i%3]}" aria-label="Open ${x(p.title)}${p.status?', '+x(p.status):''}"><span class="im">${pic(p)?`<img src="${x(pic(p))}" alt="" draggable="false">`:''}${tag(p)}</span><span class="tx"><em>${x(p.type)}</em><strong>${x(p.title)}</strong><span class="ds">${x(p.summary)}</span><span class="tl">${tools(p)}</span></span></button>`).join('')}</div>
<div class="nv"${n<2?' hidden':''}><button class="ar" aria-label="Previous project">${ar('M12 4 6 10l6 6')}</button><span class="cnt" aria-live="polite"></span><button class="ar" aria-label="Next project">${ar('M8 4l6 6-6 6')}</button></div>
<div id="more" hidden>${P.map(p=>`<div id="${p.id}"><p class="role">${x(p.role)}</p>${stage(p)}
<ol class="how">${(p.steps||[]).map(h=>`<li><b>${x(h[0])}</b>${x(h[1])}</li>`).join('')}</ol>${p.demo||p.link?`<div class="ft">${p.demo?`<a class="btn sm on" href="${x(p.demo)}">Open the site</a> `:''}${p.link?`<a class="btn sm" href="${x(p.link)}">Code on GitHub</a>`:''}</div>`:''}</div>`).join('')}</div>`
const deck=$('.deck'),cs=$$('.cd'),num=$('.cnt');let c=0,x0=null,dx=0,moved=false
const draw=()=>{cs.forEach((q,i)=>{let o=((i-c)%n+n)%n;if(o>n/2)o-=n;const f=o+dx/620,a=Math.abs(f),near=Math.abs(o)<2;q.style.transform=`translateX(${f*47}%) translateZ(${-a*200}px) rotateY(${f*-25}deg)`;q.style.opacity=near?1:0;q.style.visibility=near?'':'hidden';q.style.filter=o?'brightness(.7)':'';q.style.zIndex=9-Math.abs(o);q.tabIndex=o?-1:0;q.setAttribute('aria-hidden',!!o)});num.textContent=`${c+1} / ${n}`}
const to=i=>{c=((i%n)+n)%n;draw()}
// every card is as tall as the longest one needs, so no text is ever cut
const size=()=>{const w=cs[0].offsetWidth;if(!w)return;deck.style.height=Math.ceil(Math.max(...cs.map(q=>$('.tx',q).offsetHeight))+Math.max(165,Math.min(w*.62,vh*.36)))+'px'}
new ResizeObserver(size).observe(deck);document.fonts&&document.fonts.ready.then(size);addEventListener('resize',size)
$$('.nv .ar').forEach((b,i)=>b.onclick=()=>to(c+(i?1:-1)))
deck.addEventListener('pointerdown',v=>{if(v.button||!v.isPrimary)return;x0=v.clientX;dx=0;moved=false});deck.addEventListener('dragstart',v=>v.preventDefault())
addEventListener('pointermove',v=>{if(x0===null||!v.isPrimary)return;dx=v.clientX-x0;if(Math.abs(dx)>7){moved=true;draw()}})
const end=turn=>{if(x0===null)return;const g=dx;x0=null;dx=0;if(turn&&Math.abs(g)>40)c=((c+(g<0?1:-1))%n+n)%n;if(moved)draw();setTimeout(()=>moved=false,40)};addEventListener('pointerup',()=>end(true));addEventListener('pointercancel',()=>end(false))
deck.addEventListener('click',v=>{const b=v.target.closest('.cd');if(moved||!b)return;+b.dataset.o===c?open(c):to(+b.dataset.o)})
deck.addEventListener('keydown',v=>{const g={ArrowLeft:-1,ArrowRight:1}[v.key];if(g){v.preventDefault();to(c+g);cs[c].focus({preventScroll:true})}});draw();size()

// the window with the full project. The phone's Back button closes it too
document.body.insertAdjacentHTML('beforeend','<dialog id="win" aria-labelledby="wt" data-lenis-prevent><header><span></span><button class="btn sm" id="wx">Close</button></header><div class="in"><h3 id="wt"></h3><p class="su"></p><div class="tl"></div><div class="slot"></div></div></dialog>')
const win=$('#win');let now=null
const open=i=>{const p=P[i];now=p;$('header span',win).innerHTML=x(p.type)+tag(p);$('#wt').textContent=p.title;$('.su',win).textContent=p.summary;$('.tl',win).innerHTML=tools(p);$('.slot',win).append(document.getElementById(p.id));win.showModal();win.scrollTop=0;hold(true);vis[p.pics?p.id:p.drawing]=true;try{history.pushState({project:1},'')}catch{}}
win.addEventListener('close',()=>{if(!now)return;vis[now.pics?now.id:now.drawing]=false;$('#more').append(document.getElementById(now.id));now=null;hold(false);if(history.state&&history.state.project)history.back()})
addEventListener('popstate',()=>win.open&&win.close());$('#wx').onclick=()=>win.close();win.addEventListener('click',v=>v.target===win&&win.close())}
$$('[data-shot]').forEach(b=>b.onclick=()=>{const s=b.closest('.stage'),m=$('.view img',s);$$('[data-shot]',s).forEach(y=>y.classList.toggle('on',y===b));m.src=b.dataset.shot;m.alt=b.textContent})
$('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(C.email);b.textContent='Copied'}catch{getSelection().selectAllChildren($('#mail'));b.textContent='Selected, press Ctrl+C'}setTimeout(()=>b.textContent='Copy email',2200)}

/* ---------- traffic and parking ---------- */
if(uses('traffic')){const cols=['#c9ced6','#7d8794','#9c3b36','#2f5d94','#3a3f47','#b98f3c','#e6e7e3','#4d6b5b']
const car=c=>`<rect x="-23" y="-46" width="50" height="98" rx="15" fill="#000" opacity=".45"/><rect x="-28" y="-20" width="56" height="7" rx="3" fill="${c}"/><rect x="-25" y="-49" width="50" height="98" rx="14" fill="${c}"/><path d="M-19-20Q0-31 19-20L15-5H-15Z" fill="#0d1116"/><path d="M-15 25H15L17 35Q0 41-17 35Z" fill="#0d1116"/><path d="M-20-14 -17-3V22L-20 32ZM20-14 17-3V22L20 32Z" fill="#0d1116"/><rect x="-15" y="-4" width="30" height="28" rx="4" fill="#fff" opacity=".13"/><path d="M-20-45h9v5h-10ZM20-45h-9v5h10Z" fill="#fff6d8"/><path d="M-20 47h9v-4h-10ZM20 47h-9v-4h10Z" fill="#d8443a"/>`
const box=(w,h)=>`<rect class="bx" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="none" stroke="#fff" stroke-width="2"/>`
const svg=$('#lot'),full=new Set([0,1,3,4,6,8,9,11,12,15]),W=100,X=i=>100+(i%8)*W,Y=i=>i<8?308:512
let s='<rect width="900" height="600" fill="#17191c"/><rect y="0" width="900" height="186" fill="#1f2226"/><rect y="186" width="900" height="20" fill="#2c3035"/><path d="M0 93H900" stroke="#d9dadb" stroke-width="4" stroke-dasharray="34 26" opacity=".55"/><path d="M0 8H900M0 178H900" stroke="#d9dadb" stroke-width="3" opacity=".4"/><path d="M190 410h70m-16-12 16 12-16 12M640 410h70m-16-12 16 12-16 12" stroke="#d9dadb" stroke-width="4" fill="none" opacity=".3"/><g id="mv"></g>'
for(let r=0;r<2;r++){const y=r?448:244;s+=`<path d="${[...Array(9)].map((_,i)=>`M${50+i*W} ${y}v128`).join('')}" stroke="#d9dadb" stroke-width="3" opacity=".6"/>`}
for(let i=0;i<16;i++)s+=`<g class="sp" role="button" tabindex="0" data-i="${i}" transform="translate(${X(i)} ${Y(i)})"><rect x="-47" y="-63" width="94" height="126" fill="transparent"/><g class="fr"><rect x="-41" y="-58" width="82" height="116" rx="6" fill="#4fd08a" fill-opacity=".13" stroke="#4fd08a" stroke-width="2"/><text y="6" text-anchor="middle" fill="#7be3ab" font-size="17" font-weight="600">Free</text></g><g class="cr"><g transform="rotate(${i<8?0:180})">${car(cols[(i*5+2)%8])}</g>${box(66,112)}</g></g>`
svg.innerHTML=s
const css=document.createElement('style');css.textContent='.sp{cursor:pointer}.sp .cr{transition:transform .5s cubic-bezier(.3,.9,.3,1),opacity .35s}.sp .fr{transition:opacity .3s}.sp:not(.f) .cr{opacity:0;transform:translateY(60px)}.sp:nth-of-type(n).up:not(.f) .cr{transform:translateY(-60px)}.sp.f .fr{opacity:0}.sp:hover .fr rect{fill-opacity:.3}.bx{opacity:.75}';document.head.append(css)
const draw=()=>{$$('.sp',svg).forEach((g,i)=>{const f=full.has(i);g.classList.toggle('f',f);g.classList.toggle('up',i>7);g.setAttribute('aria-label',`Space ${i+1}, ${f?'taken':'free'}`)});$('#tf').textContent=`${16-full.size} of 16 spaces free`}
const hit=e=>{const g=e.target.closest('.sp');if(!g)return;const i=+g.dataset.i;full.has(i)?full.delete(i):full.add(i);draw()}
svg.onclick=hit;svg.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();hit(e)}};draw()
const mv=[[0,50,95,0],[330,50,95,4],[640,50,95,6],[120,136,-70,1],[520,136,-70,3],[800,136,-70,5]]
$('#mv').innerHTML=mv.map(m=>`<g><g transform="rotate(${m[2]>0?90:-90})">${car(cols[m[3]])}</g>${box(112,66)}</g>`).join('')
const gs=$$('#mv>g');loops.push(t=>{if(!vis.traffic)return;mv.forEach((m,i)=>{const x=((m[0]+m[2]*t)%1080+1080)%1080-90;gs[i].setAttribute('transform',`translate(${x.toFixed(1)} ${m[1]})`)})})}

/* ---------- company dashboard: four layers ---------- */
if(uses('company')){const L=[['React','The page people see','#5fb7d9'],['Spring Boot','The REST API','#6fae58'],['Hibernate','Objects to table rows','#b9a27a'],['MySQL','The stored records','#5b86b8']]
const art=[
'<rect x="16" y="16" width="58" height="248" rx="6"/><rect x="90" y="16" width="174" height="34" rx="6"/><rect x="90" y="66" width="80" height="70" rx="6"/><rect x="184" y="66" width="80" height="70" rx="6"/><path d="M90 250l40-46 36 22 44-56 54 34v46Z"/>',
[0,1,2,3,4].map(i=>`<rect x="18" y="${20+i*49}" width="58" height="30" rx="6"/><rect x="88" y="${28+i*49}" width="${[150,120,164,104,138][i]}" height="13" rx="6" opacity=".6"/>`).join(''),
'<rect x="20" y="22" width="100" height="92" rx="6"/><rect x="160" y="22" width="100" height="92" rx="6"/><rect x="90" y="166" width="100" height="92" rx="6"/><path d="M120 68h40M70 114v98h20M210 114v98h-20" fill="none" stroke-width="4"/>',
[0,1,2,3,4,5].map(r=>[0,1,2,3].map(c=>`<rect x="${18+c*62}" y="${18+r*42}" width="56" height="35" rx="3" opacity="${r?.55:1}"/>`).join('')).join('')]
const cx=360,y=i=>40+i*112
let s='<path id="wire" d="M'+cx+' 60V560" stroke="#fff" stroke-width="2" stroke-dasharray="3 9" opacity=".45"/>'
for(let i=3;i>=0;i--)s+=`<g class="ly" data-i="${i}" transform="translate(0 ${y(i)})"><g transform="matrix(.94 .42 -.94 .42 ${cx} 0)"><rect x="6" y="18" width="280" height="280" rx="14" fill="#000" opacity=".5"/><rect width="280" height="280" rx="14" fill="#121418" stroke="${L[i][2]}" stroke-width="2"/><g class="dr" fill="${L[i][2]}" fill-opacity=".5" stroke="${L[i][2]}">${art[i]}</g></g><path d="M${cx+264} 118H670" stroke="#4a4d53"/><text x="680" y="116" fill="#f4f4f2" font-size="25" font-weight="650">${L[i][0]}</text><text x="680" y="141" fill="#a9abb0" font-size="17">${L[i][1]}</text></g>`
s+=`<circle id="dot" cx="${cx}" cy="150" r="9" fill="#fff" opacity="0"/>`
$('#stack').innerHTML=s
const css=document.createElement('style');css.textContent='.ly .dr{opacity:.62;transition:opacity .25s}.ly rect{transition:fill .25s}.ly.on .dr{opacity:1}.ly.on>g>rect:nth-child(2){fill:#24282f}';document.head.append(css)
const say=['The page asks for some data.','The API checks the request.','Hibernate writes the database query.','MySQL finds the rows.','Hibernate turns the rows into objects.','The API sends them back.','The page shows the result.'],way=[0,1,2,3,2,1,0]
let t0=-1,seen=false;const dot=$('#dot'),ly=$$('.ly').reverse()
const go=()=>{t0=performance.now()/1000};$('#req').onclick=go
loops.push(t=>{if(!vis.company)return;if(!seen&&!calm){seen=true;t0=t+.6}if(t0<0||t<t0)return
 const q=(t-t0)/.95,k=Math.floor(q);if(k>6){t0=-1;dot.setAttribute('opacity',0);ly.forEach(g=>g.classList.remove('on'));return}
 const f=Math.max(0,(q-k-.55)/.45),e=f*f*(3-2*f),a=y(way[k])+118,b=y(way[Math.min(6,k+1)])+118;dot.setAttribute('cy',a+(b-a)*e);dot.setAttribute('opacity',1);ly.forEach((g,i)=>g.classList.toggle('on',i===way[k]));const c=$('#cs');if(c.textContent!==say[k])c.textContent=say[k]})}

/* ---------- IoT: three simulated sensors ---------- */
if(uses('iot')){const cv=$('#sens'),g=cv.getContext('2d'),N=240,S=[['Machine vibration','Predictive maintenance',.9],['Network traffic','Intrusion detection',.35],['Air quality','Smart city',.12]].map(a=>({n:a[0],u:a[1],w:a[2],d:[],bad:[],f:0}))
let k=0,last=0
const step=()=>{k++;S.forEach((s,i)=>{let v=Math.sin(k*s.w)*.28+Math.sin(k*s.w*.37+i)*.16+(Math.random()-.5)*.2;if(s.f>0){v+=(s.f%2?1:-1)*(1.1+Math.random()*.5)*(i===2?-Math.sign((s.f%2)-.5):1);s.f--}
 const p=s.d.filter((_,j)=>!s.bad[j]).slice(-60),m=p.reduce((a,b)=>a+b,0)/(p.length||1),sd=Math.sqrt(p.reduce((a,b)=>a+(b-m)**2,0)/(p.length||1));s.d.push(v);s.bad.push(p.length>30&&Math.abs(v-m)>3.2*sd);if(s.d.length>N){s.d.shift();s.bad.shift()}})}
for(let i=0;i<N;i++){if(i===150)S[0].f=7;step()}
const draw=()=>{const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=w*d;cv.height=h*d}g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
 const H=h/3,sm=w<520;S.forEach((s,i)=>{const y0=i*H,mid=y0+H*.6,sc=H*.21,X=j=>j*w/(N-1),alarm=s.bad.slice(-70).some(Boolean)
 if(i){g.strokeStyle='#26282c';g.lineWidth=1;g.beginPath();g.moveTo(0,y0);g.lineTo(w,y0);g.stroke()}
 g.fillStyle='#15171a';g.fillRect(0,mid-sc,w,sc*2)
 g.lineJoin='round';g.lineWidth=2;g.strokeStyle='#cfd3d8';g.beginPath();s.d.forEach((v,j)=>g.lineTo(X(j),mid-v*sc));g.stroke()
 g.strokeStyle='#ff6a4d';g.lineWidth=2.5;for(let j=1;j<N;j++)if(s.bad[j]||s.bad[j-1]){g.beginPath();g.moveTo(X(j-1),mid-s.d[j-1]*sc);g.lineTo(X(j),mid-s.d[j]*sc);g.stroke()}
 g.fillStyle='#ff6a4d';s.bad.forEach((b,j)=>{if(b){g.beginPath();g.arc(X(j),mid-s.d[j]*sc,3.6,0,7);g.fill()}})
 const F=getComputedStyle(document.body).fontFamily;g.textAlign='left';g.fillStyle='#f4f4f2';g.font=`650 ${sm?15:18}px ${F}`;g.fillText(s.n,18,y0+(sm?22:32));const tw=g.measureText(s.n).width;if(!sm){g.fillStyle='#a9abb0';g.font=`400 15px ${F}`;g.fillText(s.u,30+tw,y0+32)}
 g.textAlign='right';g.font=`600 15px ${F}`;g.fillStyle=alarm?'#ff8a72':'#a9abb0';g.fillText(alarm?'Unusual reading':'Normal',w-18,y0+(sm?22:32))})}
const hit=i=>{S[i].f=7;$('#is').textContent=`${S[i].n}: watch the red points arrive on the right.`};let n=0
$('#fault').onclick=()=>hit(n++%3);cv.onclick=e=>hit(Math.min(2,Math.floor(e.offsetY/cv.clientHeight*3)));cv.style.cursor='pointer'
new ResizeObserver(draw).observe(cv);loops.push(t=>{if(!vis.iot||t-last<.05)return;last=t;if(!calm||S.some(s=>s.f>0))step();draw()})}

/* ---------- Jordan: drag points, the line refits ---------- */
if(uses('jordan')){const sv=$('#fit'),F=[['Inflation',[[1,3.1],[1.4,2.6],[2,3],[2.4,2.1],[2.9,2.7],[3.3,2.2],[3.9,2.5],[4.4,1.6],[4.9,2.1],[5.6,1.4],[6.2,1.8],[7,.9],[7.8,1.3],[8.6,.6]]],['Interest rate',[[1.2,2.1],[1.8,3],[2.3,2.2],[2.9,2.8],[3.4,1.7],[4,2.7],[4.6,1.9],[5.1,2.4],[5.7,1.3],[6.3,2.2],[6.9,1.6],[7.5,2],[8.1,1.1],[8.8,1.7]]],['Unemployment',[[1,3.4],[1.6,3.1],[2.2,3.2],[2.8,2.7],[3.3,2.8],[3.9,2.4],[4.5,2.3],[5,1.9],[5.6,2],[6.2,1.5],[6.9,1.4],[7.5,1],[8.2,.9],[8.9,.4]]]]
let f=0,drag=-1;const M=[64,30,56,30]
const draw=()=>{const w=sv.clientWidth,h=sv.clientHeight;if(!w)return;const X=v=>M[0]+v/10*(w-M[0]-M[3]),Y=v=>h-M[2]-v/4*(h-M[1]-M[2]),p=F[f][1],n=p.length
 const mx=p.reduce((a,b)=>a+b[0],0)/n,my=p.reduce((a,b)=>a+b[1],0)/n,sxy=p.reduce((a,b)=>a+(b[0]-mx)*(b[1]-my),0),sxx=p.reduce((a,b)=>a+(b[0]-mx)**2,0)||1,syy=p.reduce((a,b)=>a+(b[1]-my)**2,0)||1,m=sxy/sxx,c=my-m*mx,r2=sxy*sxy/(sxx*syy)
 const at=v=>Math.max(-.05,Math.min(4.05,m*v+c))
 sv.setAttribute('viewBox',`0 0 ${w} ${h}`)
 sv.innerHTML=[0,1,2,3,4].map(v=>`<path d="M${M[0]} ${Y(v)}H${w-M[3]}" stroke="#1e2024"/>`).join('')+p.map(q=>`<path d="M${X(q[0])} ${Y(q[1])}V${Y(at(q[0]))}" stroke="#8b8f97" stroke-dasharray="2 4" opacity=".7"/>`).join('')+`<path d="M${X(0)} ${Y(at(0))}L${X(10)} ${Y(at(10))}" stroke="#e8c15a" stroke-width="4" stroke-linecap="round"/>`+p.map((q,i)=>`<g class="pt" data-i="${i}" tabindex="0" role="button" aria-label="Point ${i+1}, move with the arrow keys"><circle cx="${X(q[0])}" cy="${Y(q[1])}" r="22" fill="transparent"/><circle cx="${X(q[0])}" cy="${Y(q[1])}" r="${i===drag?12:9}" fill="#f4f4f2" stroke="#0b0c0e" stroke-width="3"/></g>`).join('')+`<text x="${(w+M[0])/2}" y="${h-18}" text-anchor="middle" fill="#a9abb0" font-size="16">${F[f][0]}, higher to the right</text><text transform="translate(28 ${(h-26)/2}) rotate(-90)" text-anchor="middle" fill="#a9abb0" font-size="16">GDP growth</text><text x="${w-M[3]}" y="40" text-anchor="end" fill="#f4f4f2" font-size="${w<520?16:22}" font-weight="650">The line explains ${Math.round(r2*100)}% of the change</text>`
 sv._inv=(x,y)=>[Math.max(0,Math.min(10,(x-M[0])/(w-M[0]-M[3])*10)),Math.max(0,Math.min(4,(h-M[2]-y)/(h-M[1]-M[2])*4))]}
sv.style.touchAction='pan-y';sv.onpointerdown=e=>{const g=e.target.closest('.pt');if(!g)return;e.preventDefault();drag=+g.dataset.i;sv.setPointerCapture(e.pointerId);draw()}
sv.onpointermove=e=>{if(drag<0)return;const b=sv.getBoundingClientRect(),q=sv._inv((e.clientX-b.left)*sv.clientWidth/b.width,(e.clientY-b.top)*sv.clientHeight/b.height);F[f][1][drag]=q;draw()}
sv.onpointerup=sv.onpointercancel=()=>{drag=-1;draw()}
sv.onkeydown=e=>{const g=e.target.closest('.pt'),d={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(!g||!d)return;e.preventDefault();e.stopPropagation();const i=+g.dataset.i,q=F[f][1][i];q[0]=Math.max(0,Math.min(10,q[0]+d[0]));q[1]=Math.max(0,Math.min(4,q[1]+d[1]));draw();$$('.pt',sv)[i].focus()}
$$('[data-f]').forEach(b=>b.onclick=()=>{f=+b.dataset.f;$$('[data-f]').forEach(x=>x.classList.toggle('on',x===b));draw()})
new ResizeObserver(draw).observe(sv);const st=document.createElement('style');st.textContent='.pt{cursor:grab}.pt:hover circle+circle{fill:#e8c15a}';document.head.append(st)}


/* ---------- background: a turning ball of connected points ---------- */
const root=getComputedStyle(document.documentElement),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),css=(c,a=1)=>`rgba(${c.map(Math.round)},${a})`
const col=['--c2','--c3','--ac'].map(v=>rgb(root.getPropertyValue(v).trim())),at=k=>{k=Math.max(0,Math.min(1,k))*2;return k<1?mix(col[0],col[1],k):mix(col[1],col[2],k-1)}
const fit=(cv,g)=>{const k=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight,W=Math.round(w*k),H=Math.round(h*k);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);return[w,h]}
{const cv=$('#art'),g=cv.getContext('2d'),N=230,P0=Array.from({length:N},(_,i)=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r,(i*.618)%1]}),E=[]
P0.forEach((n,i)=>P0.map((m,j)=>[j,(n[0]-m[0])**2+(n[1]-m[1])**2+(n[2]-m[2])**2]).sort((a,b)=>a[1]-b[1]).slice(1,6).forEach(([j])=>{if(i<j)E.push([i,j])}))
loops.push(t=>{if(scrollY>innerHeight*1.05)return;if(calm)t=3;const[W,H]=fit(cv,g),s=W<861,xs=W<520,R=xs?W*.56:s?Math.min(H*.235,W*.42):Math.min(H*.41,W*.3),cx=W*(s?.5:.72),cy=xs?H*.7+R+8:H*(s?.75:.5),a=t*.14+mx*.6,b=.35+my*.4,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b)
 const P=P0.map(n=>{const k=1+.045*Math.sin(t*.9+n[3]*6),x=n[0]*ca-n[2]*sa,z0=n[0]*sa+n[2]*ca,y=n[1]*cb-z0*sb,z=n[1]*sb+z0*cb,p=1.4/(1.55-z*.42);return[cx+x*k*R*p,cy+y*k*R*p,z,(n[1]+1)/2]})
 g.lineWidth=Math.max(1,R*.0032);E.forEach((e,i)=>{const p=P[e[0]],q=P[e[1]],z=(p[2]+q[2])/2;g.strokeStyle=css(at((p[3]+q[3])/2),.1+.42*(z+1)/2);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke();if(i%9===0){const f=(t*.45+i*.137)%1;g.fillStyle=css([255,255,255],.25+.6*(z+1)/2);g.beginPath();g.arc(p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,R*.008,0,7);g.fill()}})
 P.forEach(p=>{const f=(p[2]+1)/2;g.fillStyle=css(at(p[3]),.25+.75*f);g.beginPath();g.arc(p[0],p[1],R*(.007+.013*f),0,7);g.fill()})})}

/* ---------- small drawings under the menu: the same points build a new shape for each part ---------- */
{const cv=$('#mini'),g=cv.getContext('2d'),M=300
const loop=p=>p.map((a,i)=>[a,p[(i+1)%p.length]]),z=(p,d)=>p.map(a=>[a[0],a[1],d]),ext=(p,d)=>[...loop(z(p,d)),...loop(z(p,-d)),...p.map(a=>[[a[0],a[1],d],[a[0],a[1],-d]])]
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],ring=(n,r,x=0,y=0)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.2832)*r,y+Math.sin(i/n*6.2832)*r])
const gear=[];for(let i=0;i<8;i++)for(const[o,r]of[[-.17,.72],[-.11,1],[.11,1],[.17,.72]]){const a=(i/8)*6.2832+o*1.35;gear.push([Math.cos(a)*r,Math.sin(a)*r])}
const cube=[];for(const a of[-.8,0,.8])for(const b of[-.8,0,.8])cube.push([[a,b,-.8],[a,b,.8]],[[a,-.8,b],[a,.8,b]],[[-.8,a,b],[.8,a,b]])
const top=[[0,-.62,-.95],[1.2,-.62,0],[0,-.62,.95],[-1.2,-.62,0]],cap=(y,r)=>ring(10,r).map(p=>[p[0],y,p[1]*.8])
const S={ // each shape is a list of lines in 3D
about:[...ext([[-.62,-.6],[-1.3,0],[-.62,.6],[-.62,.3],[-.95,0],[-.62,-.3]],.13),...ext([[.62,-.6],[1.3,0],[.62,.6],[.62,.3],[.95,0],[.62,-.3]],.13),...ext([[.12,-.78],[.34,-.78],[-.12,.78],[-.34,.78]],.13)],
experience:[...ext(rect(-1.15,-.42,2.3,1.3),.36),...ext([[-.42,-.42],[-.42,-.8],[.42,-.8],[.42,-.42],[.26,-.42],[.26,-.64],[-.26,-.64],[-.26,-.42]],.12),[[-1.15,.14,.36],[1.15,.14,.36]],[[-1.15,.14,-.36],[1.15,.14,-.36]],...loop(z(rect(-.15,.02,.3,.26),.4))],
education:[...loop(top),...loop(top.map(p=>[p[0],p[1]+.1,p[2]])),...top.map(p=>[p,[p[0],p[1]+.1,p[2]]]),...loop(cap(-.28,.64)),...loop(cap(.3,.64)),...cap(-.28,.64).map((p,i)=>[p,cap(.3,.64)[i]]),[[0,-.62,0],[.98,-.6,.16]],[[.98,-.6,.16],[.98,.34,.16]],...loop([[.98,.34,.16],[1.09,.62,.16],[.87,.62,.16]])],
projects:cube,
skills:[...ext(gear,.17),...ext(ring(12,.34),.17)],
contact:[...ext(rect(-1.2,-.75,2.4,1.5),.07),[[-1.2,-.75,.07],[0,.18,.07]],[[1.2,-.75,.07],[0,.18,.07]],[[-1.2,.75,.07],[-.32,-.06,.07]],[[1.2,.75,.07],[.32,-.06,.07]]]}
const len=l=>Math.hypot(...l[0].map((v,i)=>v-l[1][i])),B={}
for(const k in S){const T=S[k].reduce((a,l)=>a+len(l),0),p=[],e=[];S[k].forEach(l=>{const n=Math.max(1,Math.round(len(l)/T*Math.max(60,190-S[k].length)));for(let i=0;i<=n;i++){if(p.length>=M)return;p.push(l[0].map((v,j)=>v+(l[1][j]-v)*i/n));if(i)e.push([p.length-2,p.length-1])}})
 const x=[];for(let i=0;i<p.length;i++)for(let j=i+2;j<p.length;j++){const d=Math.hypot(...p[i].map((v,q)=>v-p[j][q]));if(d>.2&&d<.36&&(i*7+j*13)%5===0)x.push([i,j])}
 const n=p.length;while(p.length<M)p.push(p[(p.length*37)%n]);B[k]={p,e,x}}
let from=B.about,to=B.about,name='about',m=1,last=0,cur=B.about.p
loops.push(t=>{if(!cv.clientWidth||scrollY<innerHeight*.3||cv.getBoundingClientRect().bottom<0)return;const dt=Math.min(.05,t-last);last=t
 if(shapeNow!==name&&B[shapeNow]){from={...to,p:cur,e:m>.5?to.e:from.e,x:m>.5?to.x:from.x};to=B[shapeNow];name=shapeNow;m=0}m=calm?1:Math.min(1,m+dt/1.05)
 const k=m*m*(3-2*m);cur=to.p.map((q,i)=>{const w=Math.max(0,Math.min(1,k*1.35-(i*.618%1)*.35)),s=Math.sin(w*3.1416)*.32;return q.map((v,j)=>from.p[i][j]+(v-from.p[i][j])*w+Math.sin(i*(2.1+j)+j)*s)})
 const[W,H]=fit(cv,g),R=Math.min(H*.4,W*.33),cx=Math.min(W*.46,R*1.42+8),cy=H*.5,a=calm?.5:.5+.42*Math.sin(t*.42),b=-.34,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b)
 const P=cur.map(n=>{const x=n[0]*ca-n[2]*sa,z0=n[0]*sa+n[2]*ca,y=n[1]*cb+z0*sb*-1*-1,z=z0*cb-n[1]*sb,p=1/(1-z*.13);return[cx+x*R*p,cy+y*R*p,z,(n[1]+.95)/1.9]})
 const lines=(L,o,w)=>{if(o<.02)return;g.lineWidth=w;L.forEach(e=>{const p=P[e[0]],q=P[e[1]];g.strokeStyle=css(at((p[3]+q[3])/2),o*(.45+.5*Math.max(0,Math.min(1,(p[2]+1)/2))));g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()})}
 lines(from.e,1-k*1.8,1.2);lines(to.e,(k-.35)/.65,1.2);lines(to.x,.3*k*k,.8)
 P.forEach(p=>{const f=Math.max(0,Math.min(1,(p[2]+1)/2));g.fillStyle=css(at(p[3]),.4+.6*f);g.beginPath();g.arc(p[0],p[1],R*(.013+.014*f),0,7);g.fill()})
 to.e.forEach((e,i)=>{if(i%17)return;const f=(t*.6+i*.137)%1,p=P[e[0]],q=P[e[1]];g.fillStyle=css([255,255,255],.85*k);g.beginPath();g.arc(p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,R*.014,0,7);g.fill()})})}

/* ---------- soft scrolling, curved edges and the menu ---------- */
const lenis=!calm&&!touch&&self.Lenis?new Lenis({lerp:.085,wheelMultiplier:.95}):null
const secs=['about','experience','education','projects','skills','contact'];hold=on=>{document.documentElement.classList.toggle('held',on);lenis&&(on?lenis.stop():lenis.start())}
let act=null,lock=''
const home=$('#home'),intro=$('.intro'),sys=$('#art');let tx=0,ty=0
const bar=$('aside'),menu=$('aside nav'),sheet=$('.sheet'),put=(e,k,v)=>{if(e.style.getPropertyValue(k)!==v)e.style.setProperty(k,v)}
const place=()=>{const h=vh,y=scrollY,still=calm||touch||phone()
 bar.classList.toggle('show',sheet.getBoundingClientRect().top<=40)
 $$('[data-c]').forEach(e=>{const p=e.parentElement,k=Math.max(0,Math.min(1,p.getBoundingClientRect().top/h));put(p,'--k',calm?'0':Math.sin(k*Math.PI).toFixed(3));put(p,'--m',still?'0':k.toFixed(3))})
 if(!still&&y<h*1.1){intro.style.transform=`translate3d(0,${-y*.26}px,0)`;home.style.opacity=Math.max(.25,1-y/h*.75)}
 if(!still)$$('main h2').forEach(e=>{const y=e.getBoundingClientRect().top;if(y>-300&&y<h+200)e.style.setProperty('--g',((y/h-.12)*70).toFixed(1))})
 let now='';for(const s of secs)if(document.getElementById(s).getBoundingClientRect().top<h*.42)now=s
 if(lock&&now===lock)lock='';const a=lock||now;if(a!==act){act=a;if(phone()){const l=$(`aside nav a[href="#${a}"]`);menu.scrollTo({left:l?l.offsetLeft-(menu.clientWidth-l.offsetWidth)/2:0,behavior:calm?'auto':'smooth'})}shapeNow=a||'about';$$('aside nav a').forEach(x=>{const on=x.hash.slice(1)===a;x.classList.toggle('on',on);on?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current')})}}
const go=id=>{const e=document.getElementById(id);if(!e)return;lock=id==='home'?'':id;place();const off=id==='home'||id==='contact'?0:innerWidth<=860?-76:-innerHeight*.12,y=id==='home'?0:e.getBoundingClientRect().top+scrollY+off
 lenis?lenis.scrollTo(y,{duration:1.5,easing:t=>t<.5?8*t**4:1-((-2*t+2)**4)/2}):scrollTo({top:y,behavior:calm?'auto':'smooth'});setTimeout(()=>lock='',2000);try{history.replaceState(null,'','#'+id)}catch{}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();go(a.hash.slice(1))}})
if(!calm&&self.IntersectionObserver){const w=$('#term');w.classList.add('wait');const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();w.classList.remove('wait');w.classList.add('go')}},{threshold:.45});io.observe(w)}
addEventListener('hashchange',()=>go(location.hash.slice(1)))
if(!calm&&!touch){addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5}});loops.push(()=>{if(scrollY>innerHeight)return;mx+=(tx-mx)*.05;my+=(ty-my)*.05;sys.style.transform=`translate3d(0,${-scrollY*.18}px,0)`})}
addEventListener('scroll',place,{passive:true});addEventListener('resize',place);place()
if(location.hash.length>1)requestAnimationFrame(()=>go(location.hash.slice(1)))
const tick=()=>{if(document.hidden)return;const t=performance.now()/1000;loops.forEach(f=>f(t))}
const run=t=>{lenis&&lenis.raf(t);tick();requestAnimationFrame(run)};requestAnimationFrame(run)
}
