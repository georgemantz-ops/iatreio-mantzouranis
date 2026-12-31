(()=>{
const $=i=>document.getElementById(i);
// Μενού
const nav=$('menu'),mb=$('mb'),set=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Κλείσιμο':mb.dataset.t};
if(mb){mb.onclick=()=>set(!nav.classList.contains('open'));nav.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);mb.focus()}})}
// Μεγάλα γράμματα: ίδιο κλειδί με το παλιό site
const big=$('big'),K='clinic-home-large-text',sz=on=>{document.documentElement.classList.toggle('big',on);if(big){big.setAttribute('aria-pressed',on);big.textContent=on?'Κανονικά γράμματα':'Μεγάλα γράμματα'}};
let on=false;try{on=localStorage.getItem(K)==='1'}catch{}sz(on);
if(big)big.onclick=()=>{on=!on;sz(on);try{localStorage.setItem(K,on?'1':'0')}catch{}};
// Ώρα Πάτρας, όπου κι αν βρίσκεται ο επισκέπτης. EX: ημέρες με άλλο ωράριο.
const EX={'2026-12-31':null,'2027-01-01':null,'2027-01-06':null},p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Athens',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value])),k=`${p.year}-${p.month}-${p.day}`,now=`${p.hour}:${p.minute}`,wd=new Date(k+'T12:00Z').getUTCDay(),h=k in EX?EX[k]:wd%6?['16:30','20:45']:null,s=$('st');
if(s&&h&&now<h[1]){const o=now>=h[0];s.classList.toggle('on',o);s.lastElementChild.textContent=o?`Ανοιχτά τώρα, έως ${h[1]}`:`Σήμερα ${h[0]}–${h[1]}`}
if(s&&k in EX&&!h){s.classList.remove('on');s.lastElementChild.textContent='Σήμερα κλειστά'}
if(k>'2027-01-06')document.querySelectorAll('[data-holiday-hours]').forEach(e=>e.hidden=true);
// Πινέζα στο κινητό
const d=$('share');if(d){const ok=d.querySelector('.ok'),url=d.dataset.url,text=d.dataset.text;
document.querySelectorAll('[data-share]').forEach(b=>b.onclick=()=>{ok.textContent='';d.showModal()});
d.onclick=e=>{if(e.target===d||e.target.closest('.x'))d.close()};
const sys=$('sys');if(typeof navigator.share==='function'&&matchMedia('(pointer:coarse)').matches&&!window.PREVIEW){sys.hidden=false;sys.onclick=()=>navigator.share({text,url}).catch(()=>{})}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(text+'\n'+url);ok.textContent='Αντιγράφηκε. Κάντε επικόλληση σε μήνυμα.'}catch{ok.textContent='Δεν έγινε αντιγραφή. Πατήστε «Άνοιγμα στον χάρτη».'}}}
// Σύνδεσμοι που ανοίγουν ερώτηση
const rev=()=>{let e;try{e=location.hash.length>1&&$(decodeURIComponent(location.hash.slice(1)))}catch{}if(!e)return;for(let x=e;x;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true;const c=e.querySelector&&e.querySelector(':scope>details');if(c)c.open=true;e.scrollIntoView()};
if(!window.PREVIEW){rev();addEventListener('hashchange',rev)}
// Ανακοινώσεις και άρθρα από το updates.json (εργαλείο διαχείρισης)
const U=[...document.querySelectorAll('[data-upd]')];
if(U.length&&!window.PREVIEW)fetch('/updates.json',{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(D=>{
if(D.version!==1||!Array.isArray(D.announcements)||!Array.isArray(D.articles))return;
const el=(n,t,c)=>{const e=document.createElement(n);if(t)e.textContent=t;if(c)e.className=c;return e},
ck=a=>{let h=0;const s=['title','text','source','sourceLabel','date','image'].map(k=>a[k]||'').join('|');for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h=(Math.imul(h,31)+(c&255))>>>0;h=(Math.imul(h,31)+(c>>8))>>>0}return h.toString(16)},
url=s=>{try{const u=new URL(s,location.origin+'/');return s&&(u.protocol==='https:'||u.origin===location.origin)?u.href:''}catch{return''}},
art=a=>{const u=url(a.source);return !!u&&new URL(u).origin===location.origin&&new URL(u).pathname.startsWith('/arthra/')},
day=a=>[a.publishedAt,a.date].find(x=>/^\d{4}-\d\d-\d\d$/.test(x))||'',
latest=l=>l.slice().sort((a,b)=>day(b).localeCompare(day(a))),
nice=s=>/^\d{4}-\d\d-\d\d$/.test(s)?new Date(s+'T12:00Z').toLocaleDateString('el-GR',{day:'numeric',month:'long',year:'numeric'}):s,
fill=(b,a)=>{let ul;for(const l of String(a.text||'').split('\n').map(x=>x.trim()))if(l[0]==='•'){if(!ul)b.append(ul=el('ul'));ul.append(el('li',l.slice(1).trim()))}else{ul=null;if(l)b.append(el('p',l))}
const im=a.image;if(typeof im==='string'&&(/^data:image\/(png|jpeg|webp);base64,/.test(im)||url(im))){const i=el('img');i.src=im.startsWith('data:')?im:url(im);i.alt=a.title||'';i.loading='lazy';b.append(i)}
const u=url(a.source);if(u){const p=el('p'),k=el('a',a.sourceLabel||'Πηγή');k.href=u;if(new URL(u).origin!==location.origin){k.target='_blank';k.rel='noopener'}p.append(k);b.append(p)}
if(a.contact){const k=el('a','Καλέστε 2610 313141','btn d');k.href='tel:+302610313141';b.append(k)}return b},
ann=D.announcements.filter(a=>a&&a.title),ars=latest(D.articles.filter(a=>a&&a.title)),
own={'ΠΡΟΓΡΑΜΜΑ ΠΑΧΥΣΑΡΚΙΑΣ':'prolamvano-varos','ΠΡΟΛΑΜΒΑΝΩ • ΚΑΡΔΙΑΓΓΕΙΑΚΟΣ ΚΙΝΔΥΝΟΣ':'prolamvano-kardia'},extra=ann.filter(a=>!own[a.category]);
for(const b of U){const old=new Map([...b.children].filter(e=>e.dataset.k).map(e=>[e.dataset.k,e])),v=b.dataset.upd;
if(v==='notices'){for(const c in own){const s=$(own[c]),a=ann.find(x=>x.category===c);if(!s)continue;if(!a)s.hidden=true;else if(ck(a)!==s.dataset.k){const m=s.querySelector('.btn');s.replaceChildren(el('h2',a.title));fill(s,{...a,contact:false});if(m)s.append(m)}}
b.replaceChildren(...extra.map(a=>{const s=el('section','','box');s.append(el('h2',a.title));if(a.date)s.append(el('small',nice(a.date)));return fill(s,a)}))}
if(v==='home')b.prepend(...extra.slice(0,2).map(a=>{const k=el('a');k.href='/anakoinoseis/#nea';k.append(el('b',a.title),(a.text||'').split('\n')[0].slice(0,140));return k}));
if(v==='cards')b.replaceChildren(...ars.filter(art).map(a=>{const o=old.get(ck(a));if(o)return o;const k=el('a');k.href=url(a.source);k.append(el('small',nice(a.date||'')),el('b',a.title),a.text||'');return k}));
if(v==='tips')b.replaceChildren(...ars.filter(a=>!art(a)).map(a=>{const o=old.get(ck(a));if(o)return o;const d=el('details');d.append(el('summary',a.title));return fill(d,a)}))}
}).catch(()=>{});
// Μετρητής: μόνο ημερήσια σύνολα, χωρίς cookies ή αναγνωριστικά. Όχι στα εργαλεία υγείας (σελίδες με CSP).
// Για να μη μετριέται η δική σας συσκευή, ανοίξτε μία φορά το /#xoris-metrisi
try{if(location.hash==='#xoris-metrisi'){localStorage.setItem('xoris-metrisi','1');alert('Οι επισκέψεις από αυτή τη συσκευή δεν θα μετρώνται.')}
if(location.hostname==='drmantzouranis.gr'&&!navigator.globalPrivacyControl&&!localStorage.getItem('xoris-metrisi')&&!document.querySelector('meta[http-equiv="Content-Security-Policy"]')){
const path=location.pathname.replace(/index\.html$/,''),hit=(k,n=path)=>{fetch('https://metritis.drmantzouranis.workers.dev/m',{method:'POST',body:k+' '+n,mode:'no-cors',credentials:'omit',referrerPolicy:'origin',keepalive:true}).catch(()=>{})},
go=()=>{hit('view');let r='';try{r=new URL(document.referrer).hostname}catch{}if(r!==location.hostname)hit('visit',!r?'direct':/(^|\.)google\./.test(r)?'google':/(^|\.)(facebook\.com|fb\.me)$/.test(r)?'facebook':/(^|\.)instagram\.com$/.test(r)?'instagram':/(^|\.)(bing\.com|duckduckgo\.com|yahoo\.com|ecosia\.org)$/.test(r)?'search':'other')};
if(document.prerendering)document.addEventListener('prerenderingchange',go,{once:true});else go();
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href],[data-share]');if(!a)return;const h=a.getAttribute('href')||'';if(h.startsWith('tel:'))hit('call');else if(h.startsWith('https://www.google.com/maps/'))hit('map');else if('share' in a.dataset)hit('share')},true)}}catch{}
})();
