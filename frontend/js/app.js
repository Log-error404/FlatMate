
const svg=(vb,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${b}</svg>`;
const du=s=>'data:image/svg+xml;utf8,'+encodeURIComponent(s);
const P='#7568E8',D='#20243A',tile=(bg,b)=>du(svg('0 0 96 96',`<rect width="96" height="96" rx="26" fill="${bg}"/>${b}`));
const person=(x,y,sh,hr,sk='#F2C3A0',ex='')=>`<g transform="translate(${x} ${y})"><path d="M-36 150C-36 40-18 30 0 30S36 40 36 150Z" fill="${sh}"/><rect x="-6" y="20" width="12" height="14" rx="5" fill="${sk}"/><circle cy="4" r="19" fill="${sk}"/><path d="M-21 3C-25-24 23-27 21 3 13-8-9-9-21 3Z" fill="${hr}"/><circle cx="-7" cy="6" r="2.2" fill="${D}"/><circle cx="7" cy="6" r="2.2" fill="${D}"/><path d="M-7 13Q0 21 7 13" stroke="${D}" stroke-width="2.2" fill="none" stroke-linecap="round"/>${ex}</g>`;
const trio=(a,b,c)=>du(svg('0 0 320 200',`<ellipse cx="160" cy="125" rx="152" ry="82" fill="#E6E0FF"/><path d="M160 10v14M118 18l7 12M202 18l-7 12M90 34l10 9M230 34l-10 9" stroke="${P}" stroke-width="4" stroke-linecap="round"/>${person(78,54,a,'#3B2A22')}${person(242,54,c,'#2B2230','#E9B48C')}${person(160,64,b,'#4A2F25')}<rect x="98" y="138" width="124" height="62" rx="10" fill="#D5D3E2"/><path d="M160 152l-15 12h5v13h20v-13h5z" fill="#fff"/>`));
let w='';for(let r=0;r<6;r++)for(let c=0;c<3;c++)w+=`<rect x="${122+c*22}" y="${48+r*22}" width="12" height="12" rx="2" fill="#6A5BE0"/>`;
const building=du(svg('0 0 300 200',`<ellipse cx="150" cy="186" rx="140" ry="11" fill="#E9E4FF"/><rect x="42" y="112" width="62" height="74" fill="#F3C9D8"/><rect x="100" y="142" width="72" height="44" fill="#F6C34A"/><rect x="112" y="30" width="86" height="156" rx="4" fill="#B9AEF5"/><rect x="134" y="14" width="42" height="22" rx="4" fill="#9C8DF0"/>${w}<circle cx="30" cy="124" r="24" fill="#6CBF5E"/><rect x="28" y="138" width="5" height="48" fill="#8a5a3c"/><circle cx="244" cy="116" r="28" fill="#5DB35A"/><rect x="241" y="130" width="5" height="56" fill="#8a5a3c"/>`));
const ph=(r,x)=>`<g transform="rotate(${r} ${x} 100)"><rect x="${x-38}" y="30" width="76" height="140" rx="14" fill="#fff" stroke="#4B3FC0" stroke-width="7"/><rect x="${x-24}" y="52" width="48" height="9" rx="4" fill="#E6E0FF"/><rect x="${x-24}" y="70" width="38" height="9" rx="4" fill="#E6E0FF"/><rect x="${x-24}" y="88" width="48" height="9" rx="4" fill="#E6E0FF"/></g>`;
const phones=du(svg('0 0 260 200',`${ph(-12,70)}${ph(12,190)}<path d="M108 108q22-16 44 0M108 108l8-6M108 108l8 7" stroke="#EF6A55" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="130" cy="32" r="18" fill="#22C55E"/><path d="M121 32l7 7 12-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`));
const qr=(()=>{let m='';const f=(x,y)=>`<rect x="${x}" y="${y}" width="42" height="42" fill="${D}"/><rect x="${x+6}" y="${y+6}" width="30" height="30" fill="#fff"/><rect x="${x+12}" y="${y+12}" width="18" height="18" fill="${D}"/>`;for(let r=0;r<21;r++)for(let c=0;c<21;c++){if((r<8&&c<8)||(r<8&&c>12)||(r>12&&c<8))continue;if((r*7+c*13+r*c)%3==0)m+=`<rect x="${37+c*6}" y="${37+r*6}" width="6" height="6" fill="${D}"`}return du(svg('0 0 200 200',`<rect width="200" height="200" fill="#fff"/>${f(37,37)}${f(121,37)}${f(37,121)}${m}<path d="M12 42V12h30M158 12h30v30M188 158v30h-30M42 188H12v-30" stroke="${P}" stroke-width="9" fill="none" stroke-linecap="round"/>`))})();
const logo=du(svg('0 0 96 96',`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8A7DF0"/><stop offset="1" stop-color="#5B3FD6"/></linearGradient></defs><rect width="96" height="96" rx="26" fill="url(#g)"/><path d="M48 22L20 46V74H40V54H56V74H76V46Z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>`));
const ln=(p,c='#6B6B80')=>du(svg('0 0 24 24',`<g fill="none" stroke="${c}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${p}</g>`));
const lt=(l,bg,c)=>du(svg('0 0 96 96',`<circle cx="48" cy="48" r="48" fill="${bg}"/><text x="48" y="64" font-size="46" font-weight="700" text-anchor="middle" fill="${c}" font-family="sans-serif">${l}</text>`));
const IMG={three:trio('#4B4C8C',P,'#9B84EE'),hero:trio('#F0C9D2','#3B3F7A','#F3D26B'),building,phones,qr,logo,
basket:tile('#DDF3E8','<path d="M22 42h52l-6 28q-1 5-6 5H34q-5 0-6-5z" fill="#2FA866"/><path d="M34 42l10-16M62 42L52 26" stroke="#2FA866" stroke-width="5" stroke-linecap="round"/><path d="M38 50v18M48 50v18M58 50v18" stroke="#DDF3E8" stroke-width="4"/>'),
bolt:tile('#FDEBD3','<path d="M54 18L30 54h16l-4 24 26-38H52z" fill="#F5A524"/>'),
wifi:tile('#ECE8FF','<g fill="none" stroke="#6A5BE0" stroke-width="6" stroke-linecap="round"><path d="M20 40q28-24 56 0M31 52q17-14 34 0M41 63q7-6 14 0"/></g><circle cx="48" cy="72" r="4.5" fill="#6A5BE0"/>'),
water:tile('#DDEBFF','<path d="M48 18Q70 44 70 56a22 22 0 0 1-44 0Q26 44 48 18z" fill="#fff" stroke="#3B8CF0" stroke-width="5"/>'),
bld:tile('#ECE8FF','<rect x="28" y="24" width="40" height="52" rx="3" fill="none" stroke="#6A5BE0" stroke-width="5"/><path d="M38 38h6M52 38h6M38 50h6M52 50h6M44 76V64h8v12" stroke="#6A5BE0" stroke-width="4"/>'),
doc:tile('#ECE8FF','<rect x="26" y="20" width="44" height="56" rx="6" fill="none" stroke="#6A5BE0" stroke-width="5"/><path d="M36 38h24M36 50h24M36 62h14" stroke="#6A5BE0" stroke-width="4" stroke-linecap="round"/>'),
users:tile('#ECE8FF','<g fill="none" stroke="#6A5BE0" stroke-width="5" stroke-linecap="round"><circle cx="40" cy="38" r="9"/><path d="M22 72c0-14 9-20 18-20s18 6 18 20M58 30a8 8 0 010 16M66 54c8 3 10 10 10 18"/></g>'),
rupee:tile('#FDEBD3','<text x="48" y="68" font-size="52" font-weight="700" text-anchor="middle" fill="#F5A524" font-family="sans-serif">₹</text>'),
oh:ln('<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>'),ou:ln('<circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c3 0 5 2 5 6"/>'),
ob:ln('<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4"/>'),oc:ln('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
lS:lt('S','#DCE3F5',D),lR:lt('R','#E9E4FF','#4B3FC0'),lA:lt('A','#FBE0DA','#D9534A'),lV:lt('V','#D7F3E6','#2E7D5B'),lM:lt('M','#EEEAFB',D),
av1:du(svg('0 0 96 96',`<clipPath id="c"><circle cx="48" cy="48" r="48"/></clipPath><circle cx="48" cy="48" r="48" fill="#E6E0FF"/><g clip-path="url(#c)"><g transform="translate(0 10) scale(.9)">${person(53,34,P,'#3B2A22')}</g></g>`)),
think:du(svg('0 0 140 150',`${person(70,48,P,'#3B2A22')}<g fill="${P}" font-size="26" font-weight="700" font-family="sans-serif"><text x="14" y="34">?</text><text x="112" y="24">?</text><text x="120" y="70">?</text></g>`))};

Object.assign(IMG,{"banner": "assets/img/banner.webp", "building": "assets/img/building.webp", "split": "assets/img/split.webp", "addico": "assets/img/addico.webp", "qr": "assets/img/qr.webp", "phones": "assets/img/phones.webp"});
Object.assign(IMG,{});
Object.assign(IMG,{"ob1": "assets/img/ob1.webp", "ban1": "assets/img/ban1.webp", "ob3": "assets/img/ob3.webp"});
const sv=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}},ld=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const svs=(a)=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${a}</svg>`;
const BELL=svs('<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4"/>');
const MAIL=svs('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),LOCK=svs('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'),EYE=svs('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),USR=svs('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),GG='<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
const QR='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3"/><rect x="8" y="8" width="3" height="3"/><rect x="13" y="8" width="3" height="3"/><rect x="8" y="13" width="3" height="3"/><path d="M13 13h3v3"/></svg>';
Object.assign(IMG,{q1:tile('#E4DEFD','<path d="M30 22h30a4 4 0 014 4v44l-6-4-6 4-6-4-6 4-6-4-4 4V26a4 4 0 014-4z" fill="none" stroke="#6A5BE0" stroke-width="5" stroke-linejoin="round"/><path d="M38 36h18M38 46h12" stroke="#6A5BE0" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="66" r="14" fill="#6A5BE0"/><path d="M66 59v14M59 66h14" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'),
q2:tile('#D9F3E6','<g fill="none" stroke="#2FA866" stroke-width="5" stroke-linecap="round"><circle cx="40" cy="38" r="9"/><path d="M22 72c0-14 9-20 18-20s18 6 18 20M58 30a8 8 0 010 16M66 54c8 3 10 10 10 18"/></g>'),
q3:tile('#E4DEFD','<rect x="26" y="20" width="44" height="56" rx="6" fill="none" stroke="#6A5BE0" stroke-width="5"/><path d="M48 30v36" stroke="#6A5BE0" stroke-width="4" stroke-dasharray="5 5"/><path d="M34 42h8M54 42h8M34 56h8M54 56h8" stroke="#6A5BE0" stroke-width="4" stroke-linecap="round"/>'),
q4:tile('#FDEBD3','<text x="48" y="68" font-size="52" font-weight="700" text-anchor="middle" fill="#F5A524" font-family="sans-serif">₹</text>')});
let CAR=[];
function carousel(root,auto){const trk=root.querySelector('.trk'),n=trk.children.length,dots=[...root.parentElement.querySelectorAll('[data-dot]')];let i=0,x0=0,dx=0,drag=false,moved=false,timer=null,paused=false;
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const go=k=>{i=(k+n)%n;trk.style.transform=`translateX(${-i*100}%)`;dots.forEach((d,j)=>{d.classList.toggle('on',j===i);d.setAttribute('aria-current',j===i)})};
const stop=()=>{clearInterval(timer);timer=null};const start=()=>{stop();if(auto&&!rm&&!document.hidden)timer=setInterval(()=>{if(!paused&&!drag)go(i+1)},auto)};
root.addEventListener('pointerdown',e=>{x0=e.clientX;dx=0;drag=true;moved=false;paused=true;trk.style.transition='none'});
root.addEventListener('pointermove',e=>{if(!drag)return;dx=e.clientX-x0;if(Math.abs(dx)>6)moved=true;trk.style.transform=`translateX(calc(${-i*100}% + ${dx}px))`});
const end=()=>{if(!drag)return;drag=false;trk.style.transition='';dx<-50?go(i+1):dx>50?go(i-1):go(i);paused=false;start()};
root.addEventListener('pointerup',end);root.addEventListener('pointercancel',end);root.addEventListener('pointerleave',end);
root.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){go(i+1);e.preventDefault()}if(e.key==='ArrowLeft'){go(i-1);e.preventDefault()}});
root.addEventListener('mouseenter',()=>paused=true);root.addEventListener('mouseleave',()=>paused=false);root.addEventListener('focusin',()=>paused=true);root.addEventListener('focusout',()=>paused=false);
dots.forEach((d,j)=>d.addEventListener('click',()=>{go(j);start()}));
root.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
go(0);start();return{stop,restart:start}}

function initCar(){CAR.forEach(c=>c.stop());CAR=[];document.querySelectorAll('.car').forEach(r=>CAR.push(carousel(r,+r.dataset.auto||0)))}
document.addEventListener('visibilitychange',()=>CAR.forEach(c=>c.restart()));
const OBS=()=>[[IMG.ob1,'Shared expenses.<br><span class="lav">Sorted.</span>','Add, split, settle and keep track together.'],[IMG.split,'Split bills.<br><span class="lav">Stay fair.</span>','Divide expenses easily with your flatmates.'],[IMG.ob3,'Clear dues.<br><span class="lav">Stay happy.</span>','Track balances and settle payments effortlessly.']];
const BAN=()=>[[IMG.ban1,'Flat expenses made simple.','Add, split, settle and keep track together.','add'],[IMG.split,'Fair splits. Happy flatmates.','Share everyday expenses without confusion.','add'],[IMG.ob3,'Less hassle. Clear dues.','Settle shared expenses easily.','settle']];
const dts=()=>[0,1,2].map(k=>`<button data-dot aria-label="Go to slide ${k+1}"></button>`).join('');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],PPL=['You','Rahul','Aman','Vishal'];
const fmt=v=>{const [y,m,d]=v.split('-');return d+' '+MN[m-1]};
const mk=(n,c,a,p,dd,sh=[0,1,2,3])=>{const d=new Date();d.setDate(Math.max(1,d.getDate()-dd));const v=iso(d);return[n,c,a,p,fmt(v),v,PPL.map((_,i)=>sh.includes(i)?+(a/sh.length).toFixed(2):0)]};
// TODO(backend): demo data. Replace with GET /api/flats/:id/expenses and map each row to the array shape used by S.ex.
function SEED(){return[mk('Groceries','Groceries',900,'Rahul',0),mk('Electricity','Electricity',1200,'You',1),mk('Wi-Fi','Wi-Fi',799,'Aman',1),mk('Rent','Rent',8000,'Vishal',2),mk('Cab to airport','Travel',640,'Rahul',2,[0,1]),mk('Pizza night','Food',720,'You',1,[0,1,2]),mk('Cleaning supplies','Other',350,'Aman',0)]}
const CAL=svs('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>');
Object.assign(IMG,{travel:tile('#E1ECFF','<path d="M24 58l6-16a4 4 0 014-3h28a4 4 0 014 3l6 16v12H24z" fill="none" stroke="#3B8CF0" stroke-width="5" stroke-linejoin="round"/><circle cx="36" cy="70" r="5" fill="#3B8CF0"/><circle cx="60" cy="70" r="5" fill="#3B8CF0"/>'),food:tile('#FFE3E3','<path d="M36 22v18a6 6 0 0012 0V22M42 22v52M62 22c-8 6-8 22 0 28v24" fill="none" stroke="#E4655F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')});
const TH=()=>ld('fm_theme')||'light',THL=()=>({light:'Light',dark:'Dark',system:'System Default'})[TH()],mq=matchMedia('(prefers-color-scheme:dark)');
function applyTheme(){const t=TH();document.documentElement.setAttribute('data-theme',t==='dark'||(t==='system'&&mq.matches)?'dark':'light')}
mq.addEventListener('change',()=>{if(TH()==='system')applyTheme()});applyTheme();
// TODO(backend): preview only. Balances and settlements must come from the backend (Member 4).
function calc(){const net=[0,0,0,0];S.ex.forEach(e=>{net[PPL.indexOf(e[3])]+=e[2];e[6].forEach((v,i)=>net[i]-=v)});const cr=[],db=[];net.forEach((v,i)=>{if(v>0.5)cr.push([i,v]);else if(v<-0.5)db.push([i,-v])});cr.sort((a,b)=>b[1]-a[1]);db.sort((a,b)=>b[1]-a[1]);const tx=[];let i=0,j=0;while(i<db.length&&j<cr.length){const m=Math.min(db[i][1],cr[j][1]);tx.push({f:db[i][0],t:cr[j][0],a:Math.round(m)});db[i][1]-=m;cr[j][1]-=m;if(db[i][1]<0.5)i++;if(cr[j][1]<0.5)j++}return{net,tx}}
const nm=i=>i===0?'You':PPL[i];
document.addEventListener('click',e=>{if(e.target.type==='date'){try{e.target.showPicker()}catch(x){}}});
const rs=n=>'₹'+Number(n).toLocaleString('en-IN');
const S={scr:'splash',stack:[],cat:'All',q:'',tab:'Summary',read:0,sel:[1,1,1,0],mode:'equal',cu:{},tx:0,draft:null,
flats:[['Sunrise Flat',4],['Green Valley Flat',3],['City View Flat',5]],
ex:[]};
const ico=Object.fromEntries(Object.entries({Groceries:'basket',Electricity:'bolt','Wi-Fi':'wifi',Rent:'bld',Water:'water',Travel:'travel',Food:'food',Other:'doc'}).map(([k,v])=>[k,`<img src="${IMG[v]}" alt="" style="width:36px;height:36px;vertical-align:middle">`]));
const people=['Siddharth (You)','Rahul','Aman','Vishal'];
const illo=`<img class="float" src="${IMG.hero}" alt="" style="width:48%;max-width:210px">`;
const nav=s=>['home','flats','scan','alerts','history'].includes(s);
const L={
splash:()=>`<div class="splash"><img src="${IMG.logo}" alt="" style="width:84px;margin:0 auto;display:block;border-radius:22px"><h1 style="font-size:34px;margin:0">FlatMate</h1><div style="opacity:.8;font-size:13px">Roommates together.<br>Expenses sorted.</div></div>`,
onboard:()=>`<div class="ob"><div style="text-align:right"><button class="back" data-go="login" style="font-size:13px;color:var(--lav);min-height:36px">Skip</button></div><div class="car" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Onboarding"><div class="trk">${OBS().map((x,k)=>`<div class="sl obs" role="group" aria-label="Slide ${k+1} of 3"><img src="${x[0]}" alt=""><h1>${x[1]}</h1><p>${x[2]}</p></div>`).join('')}</div></div><div class="dots" style="margin:14px 0">${dts()}</div><button class="btn" data-go="login" style="margin:0">Get Started →</button></div>`,
login:()=>`<main style="padding-top:30px"><div class="brand" style="margin-bottom:34px"><img src="${IMG.logo}" alt="">FlatMate</div><h1 style="font-size:25px;margin:0 0 4px">Welcome Back 👋</h1><p class="sub" style="margin:0 0 22px;font-size:13px">Login to your account</p>
<label class="fld"><span class="fi">${MAIL}</span><input id="em" type="email" placeholder="Email" aria-label="Email" autocomplete="email"></label>
<label class="fld"><span class="fi">${LOCK}</span><input id="pw" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password"><button type="button" class="eye" data-act="eye" aria-label="Show password">${EYE}</button></label>
<div style="text-align:right;margin:-4px 0 14px"><button class="lk" data-act="forgot">Forgot Password?</button></div><div class="err" id="er"></div>
<button class="btn" data-act="login" style="margin-top:0">Log In</button><div class="or">Or continue with</div>
<button class="gbtn" data-act="google">${GG}Continue with Google</button>
<p class="sub" style="text-align:center;margin-top:18px">Don't have an account? <b class="lav" data-go="reg" style="cursor:pointer">Sign Up</b></p></main>`,
reg:()=>`<main style="padding-top:30px"><div class="brand" style="margin-bottom:30px"><img src="${IMG.logo}" alt="">FlatMate</div><h1 style="font-size:25px;margin:0 0 4px">Create Account</h1><p class="sub" style="margin:0 0 22px;font-size:13px">Join your flat and manage<br>expenses easily.</p>
<label class="fld"><span class="fi">${USR}</span><input id="n" placeholder="Full Name" aria-label="Full Name" autocomplete="name"></label>
<label class="fld"><span class="fi">${MAIL}</span><input id="em" type="email" placeholder="Email" aria-label="Email" autocomplete="email"></label>
<label class="fld"><span class="fi">${LOCK}</span><input id="pw" type="password" placeholder="Password" aria-label="Password" autocomplete="new-password"><button type="button" class="eye" data-act="eye" data-t="pw" aria-label="Show password">${EYE}</button></label>
<label class="fld"><span class="fi">${LOCK}</span><input id="pw2" type="password" placeholder="Confirm Password" aria-label="Confirm Password" autocomplete="new-password"><button type="button" class="eye" data-act="eye" data-t="pw2" aria-label="Show password">${EYE}</button></label>
<div class="err" id="er" style="margin-top:2px"></div><button class="btn" data-act="reg" style="margin-top:4px">Sign Up</button>
<p class="sub" style="text-align:center;margin-top:22px">Already have an account? <b class="lav" data-go="login" style="cursor:pointer">Log In</b></p></main>`,

home:()=>{const t=S.ex.reduce((a,e)=>a+e[2],0),{tx}=calc(),owe=tx.filter(x=>x.f===0).reduce((a,x)=>a+x.a,0),owed=tx.filter(x=>x.t===0).reduce((a,x)=>a+x.a,0),r0=tx.find(x=>x.f===0),nw=new Date(),M=iso(nw).slice(0,7),me=S.ex.filter(e=>e[5].startsWith(M)),mt=me.reduce((a,e)=>a+e[2],0),byP=PPL.map(p=>me.filter(e=>e[3]===p).reduce((a,e)=>a+e[2],0)),cats={};me.forEach(e=>cats[e[1]]=(cats[e[1]]||0)+e[2]);const cl=Object.entries(cats).sort((a,b)=>b[1]-a[1]),dim=new Date(nw.getFullYear(),nw.getMonth()+1,0).getDate(),days=Array.from({length:dim},(_,i)=>me.filter(e=>+e[5].slice(8)===i+1).reduce((a,e)=>a+e[2],0)),mx=Math.max(1,...days),pm=Math.max(1,...byP),bud=+ld('fm_budget')||0;
return`<main><header class="hd"><div><div class="brand"><img src="${IMG.logo}" alt="">FlatMate</div><div class="sub" style="font-size:10px">Roommates together. Expenses sorted.</div></div><div style="display:flex;align-items:center;gap:2px"><button class="ib" data-go="alerts" aria-label="Notifications">${BELL}${S.read?'':'<i class="nd"></i>'}</button><button class="av" data-go="more" aria-label="Profile">S</button></div></header>
<section class="hc"><div class="car" data-auto="5000" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Highlights"><div class="trk">${BAN().map((x,k)=>`<div class="sl hcs" role="link" data-go="${x[3]}" aria-label="Slide ${k+1} of 3"><div><b>${x[1]}</b><span>${x[2]}</span></div><img src="${x[0]}" alt=""></div>`).join('')}</div></div><div class="dots">${dts()}</div></section>
<div class="qa">${[['add','q1','Add Expense'],['mates','q2','Flatmates'],['add','q3','Split Bill'],['settle','q4','Settle Up']].map(x=>`<button data-go="${x[0]}"><i><img src="${IMG[x[1]]}" alt=""></i>${x[2]}</button>`).join('')}</div>
<div class="card" style="border-color:var(--lav)"><div><span style="color:var(--lav);vertical-align:middle">${BELL}</span> <b>Payment Reminder</b><div class="sub">${r0?`You owe ${rs(r0.a)} to ${PPL[r0.t]}.`:'You are all settled. No drama!'}</div></div>${r0?'<button class="btn" style="width:auto;padding:0 14px;min-height:36px;margin:0" data-go="settle">Pay Now</button>':''}</div>
<b>Your Flat</b><div class="card" style="margin-top:6px"><span>${S.flats[0][0]}</span><span class="sub">${S.flats[0][1]} flatmates</span></div>
<div class="sum"><div style="background:var(--lil)">Total Expenses<b class="lav">${rs(t)}</b></div><div style="background:var(--tcor)">You Owe<b class="cor">${rs(owe)}</b></div><div style="background:var(--tmint)">You Are Owed<b class="mint">${rs(owed)}</b></div></div>
<section class="sec"><div class="sh"><b>Monthly Overview</b><span class="sub">${MN[nw.getMonth()]} ${nw.getFullYear()}</span></div><div class="card" style="display:block"><div class="sub">Total this month</div><b style="font-size:24px">${rs(mt)}</b>${mt?`<div class="bars" role="img" aria-label="Daily spending this month">${days.map((v,i)=>`<i title="Day ${i+1}: ${rs(v)}" style="height:${Math.max(3,v/mx*100)}%;${v?'':'opacity:.25'}"></i>`).join('')}</div><div class="axis"><span>1</span><span>${dim}</span></div><div class="sub" style="margin:10px 0 2px">Paid by each flatmate</div>${PPL.map((p,i)=>`<div class="pr"><span class="nm">${p}</span><div class="pt" style="margin:0"><div style="width:${byP[i]/pm*100}%"></div></div><b style="min-width:72px;text-align:right">${rs(byP[i])}</b></div>`).join('')}`:'<p class="sub">No expenses this month yet.</p>'}</div></section>
<section class="sec"><div class="sh"><b>Expense Breakdown</b></div><div class="card" style="display:block">${cl.length?cl.map(([c,v])=>`<div class="pr"><span class="ci">${ico[c]}</span><span style="flex:1">${c}<div class="pt"><div style="width:${v/mt*100}%"></div></div></span><b>${rs(v)} <small class="sub">${Math.round(v/mt*100)}%</small></b></div>`).join(''):'<p class="sub">No expenses this month.</p>'}</div></section>
<section class="sec"><div class="sh"><b>Recent Activity</b><b class="lav" data-go="history" style="cursor:pointer">View All</b></div>${[...S.ex].sort((a,b)=>b[5].localeCompare(a[5])).slice(0,4).map(row).join('')}</section>
<section class="sec"><div class="sh"><b>Balance Overview</b><span class="sub">Preview</span></div>${tx.length?tx.map(x=>`<div class="card"><span>${x.f===0?'You owe':PPL[x.f]+' owes'} <b>${x.t===0?'you':PPL[x.t]}</b></span><b class="${x.f===0?'cor':x.t===0?'mint':''}">${rs(x.a)}</b></div>`).join('')+'<button class="btn" data-go="settle" style="margin-top:0">Settle Up</button>':'<div class="card">All settled. No drama!</div>'}<p class="sub" style="font-size:10px">Calculated from the expenses above. Final settlement comes from the backend.</p></section>
<section class="sec"><div class="sh"><b>Quick Insights</b></div><div class="sum"><div>Top category<b style="font-size:14px">${cl[0]?cl[0][0]:'—'}</b></div><div>Top spender<b style="font-size:14px">${mt?PPL[byP.indexOf(Math.max(...byP))]:'—'}</b></div><div>${bud?'Budget left':'Budget'}<b style="font-size:14px" class="${bud&&bud-mt<0?'cor':'mint'}">${bud?rs(bud-mt):'Not set'}</b></div></div><div class="fld" style="margin-top:8px;min-height:46px"><input id="bud" type="number" min="0" placeholder="Set monthly budget (₹)" value="${bud||''}" aria-label="Monthly budget"><button class="lk" data-act="bud">Save</button></div></section></main>`},
flats:()=>`<main><h1>My Flats</h1><input class="in" id="q" placeholder="🔍 Search flats" value="${S.q}" aria-label="Search flats">${S.flats.filter(f=>f[0].toLowerCase().includes(S.q.toLowerCase())).map(f=>`<div class="card"><span>🏢 <b>${f[0]}</b><div class="sub">${f[1]} Flatmates</div></span><span data-go="mates" style="cursor:pointer">⋮</span></div>`).join('')||'<p class="sub" style="text-align:center">No flats found.</p>'}<button class="btn" data-go="newflat">＋ Create New Flat</button></main>`,
newflat:()=>bk('Create New Flat',`<div style="position:relative;display:grid;place-items:center;height:220px;margin-bottom:8px"><i class="blob" style="width:200px;height:200px;background:#E6E0FF"></i><img src="${IMG.building}" alt="" style="position:relative;height:195px;filter:drop-shadow(0 10px 14px #7568e855)"></div><input class="in" id="fn" placeholder="Flat Name"><input class="in" placeholder="Address (optional)"><div class="err" id="er"></div><button class="btn" data-act="flat">Create Flat</button>`),
mates:()=>bk('Flatmates',`<section class="hb" style="aspect-ratio:16/9"><img src="${IMG.banner}" alt=""><div class="hbt"><b style="font-size:17px">Sunrise Flat</b><span style="margin:2px 0 0">4 flatmates, one happy home</span></div></section><p class="sub">Sunrise Flat · 4 Members</p>${people.map((p,i)=>`<div class="card" style="gap:10px"><span style="display:flex;align-items:center;gap:10px;min-width:0;flex:1"><img src="${IMG['l'+p[0]]}" alt="" style="width:34px;flex:none"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p}</span></span>${i?'':'<span class="badge">Admin</span>'}</div>`).join('')}<button class="btn" data-act="addmate">＋ Add Flatmate</button>`),
add:()=>bk('Add Expense',`<div style="text-align:center"><img src="${IMG.addico}" alt="" style="width:84px"></div><input class="in" id="en" placeholder="Expense Name"><input class="in" id="ea" type="number" placeholder="Amount (₹)"><label class="fld" style="min-height:46px;margin-bottom:10px"><span class="fi">${CAL}</span><input id="ed" type="date" value="${iso(new Date())}" aria-label="Select Date" required></label><select class="in" id="ec">${Object.keys(ico).map(c=>`<option>${c}</option>`).join('')}</select><select class="in" id="ep"><option>You</option></select><div class="sub">Currently, expenses can only be recorded as paid by your account. Flatmate payer mapping will be added with the members API.</div><div class="err" id="er"></div><button class="btn" data-act="next">Next: Split Bill →</button>`),
split:()=>{const d=S.draft,n=S.sel.filter(Boolean).length;return bk('Split Expense',`<div style="text-align:center"><img src="${IMG.split}" alt="" style="width:50%;max-width:170px"></div><div class="card"><b>${ico[d.c]} ${d.n}</b><b>${rs(d.a)}</b></div>${people.map((p,i)=>`<label class="card"><span><input type="checkbox" data-sel="${i}" ${S.sel[i]?'checked':''}> ${p}</span>${S.mode==='custom'?`<input class="in" style="width:84px;margin:0" type="number" data-cu="${i}" value="${S.cu[i]||''}" aria-label="Share">`:`<b>${S.sel[i]&&n?rs((d.a/n).toFixed(2)):''}</b>`}</label>`).join('')}<b>Split Type</b><div class="tog" style="margin-top:6px"><button class="${S.mode==='equal'?'on':''}" data-act="eq">Equal Split</button><button class="${S.mode==='custom'?'on':''}" data-act="cust">Custom</button></div><div class="sub">Preview only. Final split comes from the backend.</div><div class="err" id="er"></div><button class="btn" data-act="save">Save Expense</button>`)},
settle:()=>bk('Settle Up',`<div class="tog"><button data-go="balances">Summary</button><button class="on">Settle Up</button></div><div style="text-align:center"><img class="float" src="${IMG.phones}" alt="" style="width:75%;max-width:240px"></div><h1 style="text-align:center">Clear dues with<br>fewer payments.</h1>${calc().tx.map(x=>`<div class="card"><span>${nm(x.f)} → ${nm(x.t)}<div class="sub">Suggested (preview)</div></span><b>${rs(x.a)}</b>${x.f===0?'<button class="btn" style="width:auto;padding:0 16px;margin:0;min-height:38px" data-go="status">Pay</button>':''}</div>`).join('')||'<p class="sub" style="text-align:center">All settled. No drama!</p>'}<p class="sub">Real settlement suggestions come from the backend algorithm.</p>`),
status:()=>bk('Payment Status',`<div class="card" style="display:block;text-align:center"><div style="font-size:40px">⏳</div><b>Pending</b><p class="sub">Opening a UPI app does not confirm payment. Mark paid only after you complete it.</p></div><button class="btn" data-act="paid">I have paid</button><button class="in" data-go="home" style="margin-top:8px">Cancel</button>`),
balances:()=>{const {tx}=calc(),ow=tx.filter(x=>x.f===0),od=tx.filter(x=>x.t===0),sm=l=>rs(l.reduce((a,x)=>a+x.a,0));return bk('Balances',`<div class="tog"><button class="on">Summary</button><button data-go="settle">Settle Up</button></div><b class="cor">You Owe · ${sm(ow)}</b>${ow.map(x=>`<div class="card" style="margin-top:6px"><span>${PPL[x.t]} · ${rs(x.a)}</span><b class="lav" data-go="settle" style="cursor:pointer">Pay →</b></div>`).join('')||'<p class="sub">Nothing to pay.</p>'}<b class="mint" style="display:block;margin-top:14px">You Are Owed · ${sm(od)}</b>${od.map(x=>`<div class="card" style="margin-top:6px"><span>${PPL[x.f]} · ${rs(x.a)}</span><b class="lav" data-act="req" style="cursor:pointer">Request →</b></div>`).join('')||'<p class="sub">Nobody owes you.</p>'}`)},
scan:()=>`<main><h1>Scan &amp; Pay</h1><div class="scanbox" style="border:0;padding:0"><img src="${IMG.qr}" alt="QR scanner area" style="width:100%;height:100%;object-fit:contain"></div><p class="sub" style="text-align:center">Scan any UPI QR code to make a payment</p><button class="btn" data-act="cam">Start Scanning</button><button class="in" style="margin-top:8px">🖼 Scan from Gallery</button><button class="in" data-go="status">✏️ Enter UPI ID / Number</button><div class="err" id="er" style="text-align:center"></div></main>`,
history:()=>`<main><h1>Expense History</h1><div class="chips">${['All',...Object.keys(ico)].map(c=>`<button class="chip ${S.cat===c?'on':''}" data-cat="${c}">${c}</button>`).join('')}</div>${S.ex.filter(e=>S.cat==='All'||e[1]===S.cat).sort((a,b)=>b[5].localeCompare(a[5])).map(row).join('')||`<div style="text-align:center"><img src="${IMG.think}" alt="" style="width:120px"><p class="sub">No expenses here. Roommates, not accountants.</p></div>`}</main>`,
alerts:()=>`<main><h1>Notifications</h1><div class="chips"><button class="chip on">All</button><button class="chip" data-act="read">Mark all read</button></div>${[['🔔','Payment Reminder','You owe ₹300 to Rahul.'],['🧾','New Expense','Rahul added "Groceries" (₹900).'],['✅','Settlement Update','Aman cleared ₹300.'],['🏠','Flat Update','Vishal joined Sunrise Flat.']].map(a=>`<div class="card"><span>${a[0]} <b>${a[1]}</b><div class="sub">${a[2]} · demo alert</div></span>${S.read?'':'<span style="color:var(--cor)">●</span>'}</div>`).join('')}</main>`,

tx:()=>{const e=S.ex[S.tx]||S.ex[0];return bk('Transaction Details',`<div style="text-align:center;font-size:44px">${ico[e[1]]}</div><h1 style="text-align:center;margin:0">${e[0]}</h1><h1 style="text-align:center;margin-top:0">${rs(e[2])}</h1>${[['Paid by',e[3]],['Date',e[4]],['Split Type','Equal Split'],['Shared with',PPL.filter((_,i)=>e[6][i]>0).map(x=>x==='You'?'You':x).join(', ')],['Your Share',rs(Math.round(e[6][0]))]].map(r=>`<div class="card"><span class="sub">${r[0]}</span><b>${r[1]}</b></div>`).join('')}<button class="btn" data-go="history">View in History</button>`)},
settings:()=>bk('Settings',`<b class="sub">Account</b>${it('👤 Edit Profile','›','profile')}${it('🔒 Change Password')}${it('🔗 Linked Accounts')}<b class="sub">Preferences</b>${it('🎨 Appearance',THL(),'appear')}${it('🌐 Language','English')}${it('🔔 Notifications','On','alerts')}${it('₹ Currency','INR')}<b class="sub">App</b>${it('❓ Help &amp; Support')}${it('ℹ️ About FlatMate','v1.0.0')}`),
appear:()=>bk('Appearance',`<b>Theme</b><div class="sum" style="margin-top:8px">${[['light','☀️','Light'],['dark','🌙','Dark'],['system','💻','System']].map(x=>`<div data-act="theme" data-v="${x[0]}" style="text-align:center;cursor:pointer;${TH()===x[0]?'border:2px solid var(--lav);':''}">${x[1]}<b>${x[2]}</b></div>`).join('')}</div><b>Accent Color</b><div style="display:flex;gap:12px;margin:10px 0 16px">${['#7568E8','#3b82f6','#34b27b','#f59e42','#ee5a7a'].map(c=>`<button data-act="acc" data-v="${c}" aria-label="Accent ${c}" style="width:38px;height:38px;border-radius:50%;border:0;background:${c};cursor:pointer"></button>`).join('')}</div><div class="card"><span><b>Smooth Transitions</b><div class="sub">Enable page and UI animations</div></span><input type="checkbox" checked aria-label="Transitions"></div>`),
more:()=>`<main><button class="back" data-back aria-label="Back">←</button><div class="brand" style="margin:4px 0 14px"><img src="${IMG.logo}" alt="">FlatMate</div>${it('My Profile','›','profile')}${it('Settings','›','settings')}${it('Transaction History','›','history')}<div class="card" data-act="csv" style="cursor:pointer;min-height:48px"><span>Export Data (CSV)</span><span class="sub">›</span></div>${it('Invite Flatmates','›','mates')}${it('Rate the App')}<div class="card" data-go="splash" style="cursor:pointer;color:var(--cor);min-height:48px">⎋ Sign Out</div><p class="sub" style="text-align:center">v1.0.0</p></main>`,
profile:()=>bk('My Profile',`<div class="hero" style="justify-content:center;flex-direction:column"><img src="${IMG.av1}" alt="" style="width:92px;height:92px;border-radius:50%"><b>Siddharth Kumar</b><span class="sub">siddharth@college.in</span></div><div class="card"><span>UPI ID</span><b>siddharth@upi</b></div><div class="card"><span>Phone</span><b>+91 98765 43210</b></div><div class="card"><span>Member Since</span><b>Apr 2026</b></div><button class="btn" data-go="home">Edit Profile</button><button class="in" data-go="splash" style="margin-top:8px;color:var(--cor)">Sign Out</button>`)
};
function row(e){return`<div class="card" data-go="tx" data-i="${S.ex.indexOf(e)}" style="cursor:pointer"><span>${ico[e[1]]} <b>${e[0]}</b><div class="sub">Paid by ${e[3]} · ${e[4]}</div></span><b>${rs(e[2])}</b></div>`}
function bk(t,b){return`<main><button class="back" data-back aria-label="Back">←</button><h1>${t}</h1>${b}</main>`}
const it=(t,r='›',g='')=>`<div class="card" ${g?`data-go="${g}"`:''} style="cursor:pointer;min-height:48px"><span>${t}</span><span class="sub">${r}</span></div>`;
const SIDE=()=>`<aside id="side"><b style="display:flex;align-items:center;gap:8px"><img src="${IMG.logo}" alt="" style="width:30px;border-radius:8px">FlatMate</b>${[['home','🏠','Dashboard'],['flats','🏢','My Flats'],['history','🧾','Expenses'],['balances','⚖️','Balances'],['alerts','🔔','Notifications'],['settings','⚙️','Settings'],['scan','▦','Scan &amp; Pay']].map(x=>`<button data-go="${x[0]}" class="${S.scr===x[0]?'on':''}">${x[1]} &nbsp;${x[2]}</button>`).join('')}</aside>`;
const NAV=[['home',`<img src="${IMG.oh}" alt="">`,'Home'],['flats',`<img src="${IMG.ou}" alt="">`,'Groups'],['scan',QR,'Scan & Pay'],['alerts',`<img src="${IMG.ob}" alt="">`,'Alerts'],['history',`<img src="${IMG.oc}" alt="">`,'History']];
function draw(){const a=document.getElementById('app'),sd=!['splash','onboard','login','reg'].includes(S.scr);a.className=sd?'ds':'';a.innerHTML=(sd?SIDE():'')+L[S.scr]()+(nav(S.scr)?`<nav aria-label="Main">${NAV.map(n=>`<button class="${n[0]==='scan'?'scan':''} ${S.scr===n[0]?'on':''}" data-go="${n[0]}"><span>${n[1]}</span>${n[0]==='scan'?'':n[2]}</button>`).join('')}</nav>`:'')+(S.scr==='splash'?'':`<div class="demo" style="position:absolute;top:0;left:0;right:0">${ld('fm_token')?'Backend connected · split and flat previews only':'Demo mode — not real data'}</div>`);initCar()}
async function nxt(){
 S.stack=[];
 if(ld('fm_token')){
  S.scr='home';draw();
  try{CURRENT_USER=await FM_API.me();sv('fm_user',JSON.stringify(CURRENT_USER));await loadBackendExpenses();draw()}
  catch(e){sv('fm_token',null);sv('fm_auth',null);sv('fm_user',null);CURRENT_USER=null;S.scr='login';draw();err('Session expired. Please log in again.')}
 }else{S.scr=ld('fm_seen')?'login':'onboard';draw()}
}
function go(s){if(S.scr==='onboard')sv('fm_seen','1');if(s==='splash'){sv('fm_auth',null);sv('fm_token',null);sv('fm_user',null);CURRENT_USER=null;S.ex=[];S.stack=[];S.scr='splash';draw();setTimeout(nxt,900);return}if(!['splash'].includes(S.scr))S.stack.push(S.scr);S.scr=s;draw()}
const $=i=>document.getElementById(i),err=m=>{if($('er'))$('er').textContent=m};
let CURRENT_USER=null;
function mapBackendExpense(item, fallbackDate=iso(new Date())){
 const date=String(item.date||item.created_at||fallbackDate).slice(0,10);
 const payerId=Number(item.paid_by);
 const paidBy=CURRENT_USER&&payerId===Number(CURRENT_USER.id)?'You':`User ${payerId}`;
 // The API currently stores no split shares. Keep this row explicitly as an unsplit preview.
 const shares=paidBy==='You'?[Number(item.amount),0,0,0]:[0,0,0,0];
 return [item.title,item.category,Number(item.amount),paidBy,fmt(date),date,shares];
}
async function loadBackendExpenses(){
 const rows=await FM_API.expenses();
 S.ex=rows.map(item=>mapBackendExpense(item));
}
async function finishLogin(token){
 sv('fm_token',token);
 sv('fm_auth','1');
 CURRENT_USER=await FM_API.me();
 sv('fm_user',JSON.stringify(CURRENT_USER));
 await loadBackendExpenses();
 S.stack=[];S.scr='home';draw();
}
document.addEventListener('click',async e=>{const t=e.target.closest('[data-go],[data-back],[data-act],[data-cat]');if(!t)return;
if(t.dataset.go){if(t.dataset.i!==undefined)S.tx=+t.dataset.i;return go(t.dataset.go)}
if(t.hasAttribute('data-back')){S.scr=S.stack.pop()||'home';return draw()}
if(t.dataset.cat){S.cat=t.dataset.cat;return draw()}
const a=t.dataset.act,ok=m=>/\S+@\S+\.\S+/.test(m);
if(a==='login'){
 const email=$('em').value.trim(),password=$('pw').value;
 if(!ok(email)||password.length<8)return err('Enter a valid email and password (at least 8 characters).');
 t.disabled=true;t.textContent='Logging in...';
 try{const result=await FM_API.login({email,password});await finishLogin(result.access_token)}
 catch(error){err(error.message||'Login failed. Please try again.');t.disabled=false;t.textContent='Log In'}
}
if(a==='reg'){
 const name=$('n').value.trim(),email=$('em').value.trim(),password=$('pw').value;
 if(!name)return err('Full name required.');if(!ok(email))return err('Enter a valid email.');if(password.length<8)return err('Password needs at least 8 characters.');if(password!==$('pw2').value)return err('Passwords do not match.');
 t.disabled=true;t.textContent='Creating account...';
 try{await FM_API.register({name,email,password});const result=await FM_API.login({email,password});await finishLogin(result.access_token)}
 catch(error){err(error.message||'Registration failed. Please try again.');t.disabled=false;t.textContent='Sign Up'}
}
// TODO(backend): POST /api/flats.
if(a==='flat'){const n=$('fn').value.trim();if(!n)return err('Flat name is required.');S.flats.push([n,1]);S.scr='flats';draw()}
if(a==='addmate')alert('Add Flatmate form needs backend invite flow (demo).');
if(a==='next'){const n=$('en').value.trim(),am=+$('ea').value;if(!n||!(am>0))return err('Enter a name and amount above 0.');S.draft={n,a:am,c:$('ec').value,p:$('ep').value,d:$('ed').value};S.stack.push('add');S.scr='split';draw()}
if(a==='save'){
 if(!S.sel.some(Boolean))return err('Select at least one flatmate.');
 if(S.mode==='custom'&&Math.abs(S.sel.reduce((s,v,i)=>s+(v?+S.cu[i]||0:0),0)-S.draft.a)>.01)return err('Custom shares must add up to the total.');
 if(!CURRENT_USER)return err('Please log in again before saving an expense.');
 const d=S.draft,v=d.d||iso(new Date());
 t.disabled=true;t.textContent='Saving...';
 try{
  const saved=await FM_API.addExpense({title:d.n,amount:d.a,category:d.c,paid_by:Number(CURRENT_USER.id)});
  const mapped=mapBackendExpense(saved,v);S.ex.unshift(mapped);
  S.stack=[];S.scr='history';S.cat='All';draw();
 }catch(error){err(error.message||'Could not save expense. Please try again.');t.disabled=false;t.textContent='Save Expense'}
}
if(a==='eye'){const i=$(t.dataset.t||'pw'),h=i.type==='password';i.type=h?'text':'password';t.setAttribute('aria-label',h?'Hide password':'Show password')}if(a==='google')err('Google sign-in needs the backend. Not available in demo.');if(a==='forgot')err('Password recovery needs the backend. Not available in demo.');if(a==='eq'){S.mode='equal';draw()}if(a==='cust'){S.mode='custom';draw()}
if(a==='theme'){sv('fm_theme',t.dataset.v);applyTheme();draw()}
if(a==='bud'){sv('fm_budget',$('bud').value||null);draw()}
if(a==='acc')document.documentElement.style.setProperty('--lav',t.dataset.v);
if(a==='csv')t.querySelector('span').textContent='⬇️ Export needs backend (demo)';
if(a==='paid'){S.stack=[];S.scr='history';draw();alert('Marked as user-confirmed (demo). Real verification needs the backend.')}
if(a==='read'){S.read=1;draw()}if(a==='req')t.textContent='Requested ✓';
if(a==='cam')err('Camera is requested only after you allow it — not wired in this preview.')});
document.addEventListener('change',e=>{if(e.target.dataset.sel!==undefined){S.sel[e.target.dataset.sel]=e.target.checked?1:0;const s=document.querySelector('main').scrollTop;draw();document.querySelector('main').scrollTop=s}});
document.addEventListener('input',e=>{if(e.target.dataset.cu!==undefined)S.cu[e.target.dataset.cu]=e.target.value;if(e.target.id==='q'){S.q=e.target.value;const p=e.target.selectionStart;draw();const q=$('q');q.focus();q.setSelectionRange(p,p)}});
draw();setTimeout(()=>{if(S.scr==='splash')nxt()},1200);
