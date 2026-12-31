let S={};try{S=JSON.parse(localStorage.ls||'{}')}catch(e){}
let cu=null,au,db,mode='login',timer,last='',status='';
const cloud=!!(FB.apiKey&&window.firebase),keep=()=>localStorage.ls=JSON.stringify(S),
data=()=>{const{user,pw,dirty,owner,...d}=S;delete d.in;return JSON.stringify(d)},
note=t=>{status=t;const e=document.getElementById('st');if(e)e.textContent=t};
async function push(){if(!cu)return;const d=data();note('Saving…');try{await db.doc('users/'+cu.uid).set({d});last=d;S.dirty=data()!==d;keep();note('Saved to cloud ✅')}catch(e){note('Saved on phone. Cloud failed: '+e.code)}}
const save=()=>{if(cu&&data()!==last){S.dirty=true;clearTimeout(timer);timer=setTimeout(push,1500)}keep()},now=new Date,M='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),D='Mon Tue Wed Thu Fri Sat Sun'.split(' ');
let page='home',mo=now.getMonth(),yr=now.getFullYear(),wk=0,inside=false;
const esc=v=>String(v??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),uid=()=>Math.random().toString(36).slice(2,8);
const I=(k,p='',t='text')=>`<input type="${t}" data-k="${k}" value="${esc(S[k])}" placeholder="${p}">`,C=k=>`<input type="checkbox" data-k="${k}" ${S[k]?'checked':''}>`;
const T=(k,p)=>`<textarea class="w" rows="3" data-k="${k}" placeholder="${p}">${esc(S[k])}</textarea>`;
const card=(h,b)=>`<div class="c"><h3>${h}</h3>${b}</div>`,B=(a,t,v='')=>`<button data-a="${a}" data-v="${v}">${t}</button>`;
function list(k,def){return S[k]||(S[k]=def.map(t=>({id:uid(),t})))}
// editable list: rename, tick, delete, add
function items(k,def,p=k){return list(k,def).map((x,i)=>`<div class="r">${C(p+x.id)}<input data-l="${k}" data-i="${i}" value="${esc(x.t)}" placeholder="Type here">${B('del','✕',k+'|'+i)}</div>`).join('')+B('add','＋ Add',k)}
const months=()=>`<div class="r">${B('yr','◀',-1)}<span style="text-align:center">${yr}</span>${B('yr','▶',1)}</div><div>${M.map((n,i)=>`<button data-a="mo" data-v="${i}" style="${i==mo?'background:#e879a6':''}">${n}</button>`).join('')}</div>`;
const Q=['Small steps every day lead to big dreams 🌸','Progress over perfection 🦋','You can do it! ⭐','One step at a time 🌱','Be proud of yourself 💜','Discipline today, freedom tomorrow ✨','Believe in yourself 🌈'];
const P=[['habit','🌷','Habits','#ffd9e6'],['workout','🏋️‍♀️','Workout','#ffe3c7'],['chapter','📖','Chapters','#e6dcff'],['upsc','🏛️','UPSC','#d8f1df'],['place','💼','Placement','#d6ecff'],['save','🐷','Savings','#fff0b8'],['money','👛','Expenses','#ffd6d0']];
const V={
home:()=>`<img src="logo.png" alt="LittleSteps logo"><h1>LittleSteps 🦋</h1><h3>Hello, ${esc(S.name||'Superstar')}!</h3><div class="c q">${Q[now.getDate()%Q.length]}</div><div class="g">${P.map(p=>`<button data-a="go" data-v="${p[0]}" style="background:${p[3]}"><b>${p[1]}</b>${p[2]}</button>`).join('')}</div>${card('📝 My tasks today',items('tasks',['Drink water','Read 10 pages'],'t'+now.toDateString()))}${B('out','Log out')}`,
habit(){const k=`h${yr}-${mo}`,n=new Date(yr,mo+1,0).getDate(),d=[...Array(n).keys()],h=list('habits',['Wake up early','Study','Exercise']);
return months()+card('My habits (edit names)',h.map((x,i)=>`<div class="r"><input data-l="habits" data-i="${i}" value="${esc(x.t)}">${B('del','✕','habits|'+i)}</div>`).join('')+B('add','＋ Add habit','habits'))+card('Monthly tracker',`<table><tr><th>Habit</th>${d.map(i=>`<th>${i+1}</th>`).join('')}<th>Result</th></tr>${h.map(x=>`<tr><td>${esc(x.t)}</td>${d.map(i=>`<td>${C(k+x.id+i)}</td>`).join('')}<td>${Math.round(d.filter(i=>S[k+x.id+i]).length/n*100)}%</td></tr>`).join('')}</table>`)+card('Monthly report',['Biggest win','Habit to simplify','Weight check','How I feel vs last month','Daily notes','Notes'].map((t,i)=>`<textarea class="w" data-k="${k}r${i}" placeholder="${t}">${esc(S[k+'r'+i])}</textarea>`).join(''))},
workout(){const k=`w${yr}-${mo}`;return months()+[0,1,2,3,4].map(w=>card(`Week ${w+1} · ${['Start strong','Keep going','Doing great','Almost there','Finish happy'][w]}`,['Sun',...D.slice(0,6)].map((d,i)=>`<div class="r"><b style="flex:1">${d}</b>Done ${C(k+'d'+w+i)}</div>${T(k+w+i,'Workout')}`).join(''))).join('')+card('⚖️ Weight tracker (kg)',['Start','Current','Goal'].map(t=>`<div class="r"><b>${t}</b>${I(k+t,'kg','number')}</div>`).join(''))},
chapter(){const h=['Abstract sent','Abstract accepted','Full chapter','Turnitin report','Chapter submitted','Chapter accepted'];return card('📖 Chapter completion tracker',`<table><tr><th>Chapter / task</th>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${[...Array(30).keys()].map(r=>`<tr><td>${I('ch'+r,(r+1)+'. Chapter name')}</td>${h.map((x,c)=>`<td>${C(`ch${r}-${c}`)}</td>`).join('')}</tr>`).join('')}</table>`)+card('🎯 My goals',items('cg',['Submit all chapters','Get abstract accepted','Submit Turnitin report','Final submission done']))},
upsc(){const k=`u${yr}-${mo}`;return months()+card('Weekly schedule',D.map((d,i)=>`<b>${d}</b>${T(k+'s'+i,'Plan')}`).join(''))+card('Daily checklist',`${I(k+'day','','date')}`+['Current affairs','GS core subject','NCERT / standard book','MCQs / answer writing','Daily revision','CSAT practice'].map((t,i)=>{const p=k+(S[k+'day']||'')+i;return`<div class="r">${C(p)}<span>${t}</span><input style="width:80px" type="number" data-k="${p}h" value="${esc(S[p+'h'])}" placeholder="hours"></div>`}).join(''))+card('Subject tracker (studied · revised)',['Polity','History','Geography','Economy','Environment','Sci & Tech','Ethics','Essay'].map(t=>`<div class="r">${C(k+t)}<span>${t}</span>${C(k+t+'r')}</div>`).join(''))+card('🎯 My goals',items(k+'g',['Revise previous week','Write 1 answer daily','Solve daily quiz','Analyze mistakes']))},
place(){const tpl=['Programming & DSA','Projects & GitHub','Aptitude & reasoning','CS fundamentals (OS/DBMS)','Resume & portfolio','Mock interviews / HR'],f=list('folders',['My first folder']);
if(inside){const x=f.find(x=>x.id==inside);return B('open','⬅ Folders','')+card('📁 '+esc(x.t),`<h3>Preparation checklist</h3>${items('pc'+x.id,tpl)}<h3>Time / notes</h3><textarea class="w" rows="10" data-k="pn${x.id}">${esc(S['pn'+x.id])}</textarea><h3>Skills</h3>${items('ps'+x.id,['C / Java / Python','DSA practice','Mini / major project','Quant & logical','Verbal ability','SQL & DBMS','System basics','LinkedIn profile'])}<h3>Goals</h3>${items('pg'+x.id,['Solve daily coding problems','Practice HR answers','Apply to openings'])}`)}
return card('📅 Weekly focus',D.map((d,i)=>`<b>${d}</b>${T('pw'+i,'Focus')}`).join(''))+card('📁 My folders',f.map((x,i)=>`<div class="r">${B('open','📁',x.id)}<input data-l="folders" data-i="${i}" value="${esc(x.t)}">${B('del','✕','folders|'+i)}</div>`).join('')+B('add','＋ New folder from template','folders'))},
save(){const a=i=>+(S['amt'+i]??(i%10<9?10+5*(i%10):i==99?95:55+5*Math.floor(i/10))),all=[...Array(100).keys()];
return card('🐷 100 days saving challenge',`<h2>Saved ₹${all.reduce((s,i)=>s+(S['sv'+i]?a(i):0),0)} of ₹${all.reduce((s,i)=>s+a(i),0)}</h2><p>Change any amount, then tick the day.</p><div class="g">${all.map(i=>`<div class="r"><b>${i+1}</b>₹<input style="width:70px" type="number" data-k="amt${i}" value="${a(i)}">${C('sv'+i)}</div>`).join('')}</div>`)},
money(){const k=`e${yr}-${mo}`,e=S[k]||[],inc=+S[k+'i']||0,t=e.reduce((s,x)=>s+x.a,0);
return months()+card('👛 Expense tracker',`<div class="r"><b>Budget ₹</b>${I(k+'i','Monthly budget','number')}</div><h2>Spent ₹${t}<br>Left ₹${inc-t}</h2><div class="r"><input id="en" placeholder="What for?"><input id="ea" type="number" placeholder="₹"></div>${B('exp','Add expense')}${e.map((x,i)=>`<div class="r"><span>${x.d} · ${esc(x.n)}</span>₹${x.a}${B('del','✕',k+'|'+i)}</div>`).join('')}`)}};
P.push(['steps','👟','Steps','#dff5c9']);
const sk=()=>'st'+new Date().toDateString();
let walking=false,lastStep=0,high=false;
function onMotion(e){const g=e.accelerationIncludingGravity;if(!g||g.x==null)return;const f=Math.hypot(g.x,g.y,g.z),t=Date.now();
if(f>11.5&&!high&&t-lastStep>300){high=true;lastStep=t;S[sk()]=(+S[sk()]||0)+1;const n=document.getElementById('sn');if(n)n.textContent=S[sk()];save()}else if(f<10.3)high=false}
async function walk(){if(walking){removeEventListener('devicemotion',onMotion);walking=false}else{if(!window.DeviceMotionEvent)return alert('This device has no motion sensor');
if(DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!='granted')return alert('Motion permission is needed');
addEventListener('devicemotion',onMotion);walking=true}draw()}
V.steps=()=>card('👟 Step counter',`<h1 id="sn">${+S[sk()]||0}</h1><p>Counts only while this app is open and the screen is on. It is an estimate.</p>${B('walk',walking?'⏸ Stop':'▶ Start counting')}<div class="r"><b>Today</b>${I(sk(),'Or type steps','number')}</div><div class="r"><b>Goal</b>${I('goal','6000','number')}</div>`);
const bar=(n,v,t)=>{const p=t?Math.min(100,Math.round(v/t*100)):0;return{p,h:`<div class="r"><span>${n}</span>${p}%</div><progress max="100" value="${p}"></progress>`}};
function progress(){const d=new Date(),y=d.getFullYear(),m=d.getMonth(),days=new Date(y,m+1,0).getDate(),n=k=>[...Array(k).keys()];
const tasks=S.tasks||[],h=S.habits||[],ch=n(30).filter(r=>S['ch'+r]);
const all=[bar('📝 Tasks today',tasks.filter(x=>S['t'+d.toDateString()+x.id]).length,tasks.length),
bar('🌷 Habits today',h.filter(x=>S[`h${y}-${m}`+x.id+(d.getDate()-1)]).length,h.length),
bar('👟 Steps today',+S[sk()]||0,+S.goal||6000),
bar('🏋️ Workout days this month',Object.keys(S).filter(k=>k.startsWith(`w${y}-${m}d`)&&S[k]).length,days),
bar('📖 Chapters',ch.reduce((s,r)=>s+n(6).filter(c=>S[`ch${r}-${c}`]).length,0),ch.length*6),
bar('🐷 Saving days',n(100).filter(i=>S['sv'+i]).length,100)];
return card('🌟 Overall progress: '+Math.round(all.reduce((s,x)=>s+x.p,0)/all.length)+'%',all.map(x=>x.h).join(''))}
const home=V.home;V.home=()=>home().replace('<div class="g">',()=>progress()+'<div class="g">');
P.push(['pray','🪔','Prayers','#ffe9c2'],['lang','🗣️','Language','#d9efff']);
// files stay on this device (IndexedDB); folders and writing sync with the account
const fdb=()=>new Promise((ok,no)=>{const r=indexedDB.open('lsfiles',1);r.onupgradeneeded=()=>r.result.createObjectStore('f',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function ftx(mode,fn){const d=await fdb();return new Promise((ok,no)=>{const t=d.transaction('f',mode),r=fn(t.objectStore('f'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}
async function showFiles(){const el=document.getElementById('fl');if(!el)return;const all=await ftx('readonly',s=>s.getAll());
el.innerHTML=all.filter(x=>x.folder==el.dataset.f).map(x=>`<div class="r"><span>📄 ${esc(x.name)}</span>${B('fopen','Open',x.id)}${B('fdel','✕',x.id)}</div>`).join('')||'<p>No files yet.</p>'}
function folderPage(key,title){const f=list(key,[]),x=inside&&f.find(x=>x.id==inside);
if(x){setTimeout(showFiles);return B('open','⬅ Folders','')+card('📁 '+esc(x.t),`<textarea class="w" rows="14" data-k="note${x.id}" placeholder="Write here">${esc(S['note'+x.id])}</textarea><h3>PDF / Word files</h3><input class="w" type="file" id="up" data-f="${x.id}" accept=".pdf,.doc,.docx"><div id="fl" data-f="${x.id}"></div><p>Files are saved only on this device.</p>`)}
return card(title,f.map((x,i)=>`<div class="r">${B('open','📁',x.id)}<input data-l="${key}" data-i="${i}" value="${esc(x.t)}" placeholder="Folder name">${B('del','✕',key+'|'+i)}</div>`).join('')+B('add','＋ New folder',key))}
V.pray=()=>folderPage('prayF','🪔 Prayers');
V.lang=()=>folderPage('langF','🗣️ Language');
m.addEventListener('change',async e=>{const t=e.target,file=t.id=='up'&&t.files[0];if(!file)return;
try{await ftx('readwrite',s=>s.put({id:uid()+Date.now(),folder:t.dataset.f,name:file.name,file}));t.value='';showFiles()}catch(x){alert('Could not save the file. The phone storage may be full.')}});
m.addEventListener('click',async e=>{const b=e.target.closest('[data-a="fopen"],[data-a="fdel"]');if(!b)return;const{a,v}=b.dataset;
if(a=='fdel'){if(!confirm('Delete this file?'))return;await ftx('readwrite',s=>s.delete(v));return showFiles()}
const x=await ftx('readonly',s=>s.get(v));if(!x)return;const l=document.createElement('a');l.href=URL.createObjectURL(x.file);l.download=x.name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),60000)});
P.push(['pages','📔','365 Pages','#f5dcff']);
const pageNo={};
const goPage=(id,n)=>pageNo[id]=Math.min(365,Math.max(1,Math.round(+n)||1));
V.pages=()=>{const f=list('books',[]),x=inside&&f.find(x=>x.id==inside);
if(x){const n=pageNo[x.id]||1,k=`bk${x.id}_${n}`,done=[...Array(365).keys()].filter(i=>(S[`bk${x.id}_${i+1}`]||'').trim()).length;
return B('open','⬅ My books','')+card('📔 '+esc(x.t),`<div class="r">${B('pgo','◀',x.id+'|'+(n-1))}<span style="text-align:center">Page ${n} / 365</span>${B('pgo','▶',x.id+'|'+(n+1))}</div><div class="r"><span>Go to page</span><input id="jump" type="number" min="1" max="365" data-b="${x.id}" placeholder="1–365"></div><textarea class="w" rows="18" data-k="${k}" placeholder="Write page ${n} here">${esc(S[k])}</textarea><p>${done} of 365 pages written</p>`)}
return card('📔 365 Pages',f.map((x,i)=>`<div class="r">${B('open','📔',x.id)}<input data-l="books" data-i="${i}" value="${esc(x.t)}" placeholder="Book name">${B('del','✕','books|'+i)}</div>`).join('')+B('add','＋ Create new book','books'))};
m.addEventListener('click',e=>{const b=e.target.closest('[data-a="pgo"]');if(b){const[id,n]=b.dataset.v.split('|');goPage(id,n)}});
m.addEventListener('change',e=>{const t=e.target;if(t.id=='jump'&&t.value){goPage(t.dataset.b,t.value);draw()}});
let waiting=cloud;
function draw(){const y=scrollY;
// while Firebase is still checking the login, show the saved dashboard (locked) or a loading screen
const cached=waiting&&!cu&&localStorage.live=='1';
m.inert=cached;
if(waiting&&!cu&&!cached){m.innerHTML='<img src="logo.png" alt="logo"><h3>Loading…</h3>';return}
const ok=cloud?!!cu||cached:S.in,up=mode=='signup';
m.innerHTML=!ok?`<img src="logo.png" alt="logo"><h1>${up?'Join LittleSteps 🦋':'Welcome back'}</h1><p style="text-align:center">${B('mode','Login','login')}${B('mode','Sign up','signup')}</p><div class="c">${up?'<input class="w" id="nm" placeholder="Your name">':''}<input class="w" id="em" type="email" placeholder="Email"><input class="w" id="pw" type="password" placeholder="Password (6+ characters)">${B('login',up?'Sign up':'Login')}${up?'':B('reset','Forgot password?')}</div><p style="text-align:center">${cloud?'☁️ Cloud account':'📱 Phone-only mode'}</p>`:(page=='home'?'':B('go','🏠 Home','home'))+V[page]()+`<div class="c q">${B('sync','🔄 Update')}<div id="st">${esc(status)}</div></div>`+(page=='home'?'':`<div class="c q">${Q[(now.getDate()+page.length)%Q.length]}</div>`);if(cached)m.insertAdjacentHTML('afterbegin','<h3>🔄 Syncing…</h3>');save();scrollTo(0,y)}
const hash=async t=>crypto.subtle?[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].join('.'):btoa(encodeURIComponent(t));
m.onchange=e=>{const t=e.target,{k,l,i}=t.dataset;if(k)S[k]=t.type=='checkbox'?t.checked:t.value;else if(l)S[l][i].t=t.value;else return;if(t.type=='checkbox'||t.type=='number'||t.type=='date')draw();else save()};
m.oninput=e=>{const{k,l,i}=e.target.dataset;if(e.target.type=='checkbox')return;if(k)S[k]=e.target.value;else if(l)S[l][i].t=e.target.value;else return;save()};
m.onclick=async e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
if(a=='go'){page=v;inside=false;scrollTo(0,0)}if(a=='mo')mo=+v;if(a=='yr')yr+=+v;if(a=='open')inside=v;
if(a=='add')S[v].push({id:uid(),t:v=='folders'?'New folder':''});
if(a=='del'){const[k,i]=v.split('|');if(!confirm('Delete this?'))return;S[k].splice(i,1)}
if(a=='exp'){if(!en.value||!(+ea.value>0))return alert('Type a name and an amount');(S[`e${yr}-${mo}`]||=[]).push({n:en.value,a:+ea.value,d:new Date().getDate()+' '+M[now.getMonth()]})}
if(a=='walk')return walk();
if(a=='mode')mode=v;
if(a=='sync'){clearTimeout(timer);if(cu)await push();else{keep();note('Saved on this phone ✅')}return}
if(a=='out'){if(cu){clearTimeout(timer);await push();if(S.dirty&&!confirm('Not saved to cloud yet. Log out anyway?'))return;await au.signOut();return}S.in=false}
if(a=='reset'){if(cloud){const u=em.value.trim();if(!u)return alert('Type your email first');try{await au.sendPasswordResetEmail(u);alert('Reset link sent. Check your email.')}catch(x){alert(x.message)}return}if(!confirm('Set a new phone login? Your trackers stay.'))return;delete S.user;mode='signup'}
if(a=='login'){const u=em.value.trim().toLowerCase(),p=pw.value,up=mode=='signup',n=up?nm.value.trim():'';if(!u||!em.checkValidity()||p.length<6)return alert('Enter a valid email and a password of 6+ characters');
if(cloud){try{if(up){if(n)sessionStorage.nm=n;await au.createUserWithEmailAndPassword(u,p)}else await au.signInWithEmailAndPassword(u,p)}catch(x){alert(x.message)}return}
const h=await hash(p);if(up){if(S.user)return alert('This phone already has an account. Please login.');S.user=u;S.pw=h;S.name=n}else if(u!=S.user||h!=S.pw)return alert('No match. New here? Tap Sign up.');S.in=true;page='home'}
draw()};
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
if(cloud){firebase.initializeApp(FB);au=firebase.auth();db=firebase.firestore();
au.onAuthStateChanged(async x=>{if(!x){cu=null;waiting=false;delete localStorage.live;draw();return}
if(S.owner&&S.owner!=x.uid)S={};
const mine=S.owner==x.uid;
try{const d=await db.doc('users/'+x.uid).get({source:'server'});if(d.exists&&!(mine&&S.dirty)){S=JSON.parse(d.data().d);last=data()}}
catch(e){if(!mine){alert('Could not load your data. Check internet and database setup, then reopen.');waiting=false;delete localStorage.live;draw();return}}
S.owner=x.uid;if(sessionStorage.nm){S.name=sessionStorage.nm;delete sessionStorage.nm}
cu=x;waiting=false;localStorage.live='1';page='home';draw()})}
draw();
