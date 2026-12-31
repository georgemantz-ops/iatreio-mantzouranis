// Μετρητής επισκέψεων: μόνο ημερήσια σύνολα. Χωρίς cookies, IP ή αναγνωριστικά.
const SITE='https://drmantzouranis.gr',KINDS=['view','visit','call','map','share'],SRC=['google','facebook','instagram','search','direct','other'];
const day=(ago=0)=>new Date(Date.now()-ago*864e5).toLocaleDateString('en-CA',{timeZone:'Europe/Athens'});
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
export default{async fetch(q,env){
const u=new URL(q.url);
if(q.method==='POST'&&u.pathname==='/m'){
const no=new Response(null,{status:204});
if(q.headers.get('origin')!==SITE||/bot|crawl|spider|lighthouse|headless/i.test(q.headers.get('user-agent')||''))return no;
const [k,n]=(await q.text()).slice(0,120).split(' ');
if(!KINDS.includes(k)||!(k==='visit'?SRC.includes(n):/^\/[a-z0-9\/-]{0,80}$/.test(n||'')))return no;
await env.DB.prepare('INSERT INTO c(day,kind,name,n) SELECT ?1,?2,?3,1 WHERE (SELECT count(*) FROM c WHERE day=?1)<500 ON CONFLICT(day,kind,name) DO UPDATE SET n=n+1').bind(day(),k,n).run();
return no}
if(u.pathname==='/data'){
if(await hash((q.headers.get('authorization')||'').slice(7))!==env.KEY_HASH)return new Response('no',{status:401});
const d=Math.min(366,Math.max(1,+u.searchParams.get('d')||30)),from=day(d-1);
const r=await env.DB.prepare('SELECT day,kind,name,n FROM c WHERE day>=?1').bind(from).all();
return Response.json({from,to:day(),rows:r.results},{headers:{'cache-control':'no-store'}})}
if(u.pathname==='/icon.png')return new Response(Uint8Array.from(atob(ICON),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png','cache-control':'max-age=86400'}});
if(u.pathname==='/app.webmanifest')return new Response(JSON.stringify({name:'Μέτρηση site',short_name:'Μέτρηση',start_url:'/',display:'standalone',background_color:'#ffffff',theme_color:'#0b2340',icons:[{src:'/icon.png',sizes:'512x512',type:'image/png'}]}),{headers:{'content-type':'application/manifest+json'}});
if(u.pathname==='/')return new Response(PAGE,{headers:{'content-type':'text/html;charset=utf-8','x-robots-tag':'noindex','referrer-policy':'no-referrer','content-security-policy':"default-src 'none';style-src 'unsafe-inline';script-src 'unsafe-inline';connect-src 'self';img-src 'self';manifest-src 'self';base-uri 'none';form-action 'none';frame-ancestors 'none'"}});
return new Response('',{status:404})}};
const ICON='iVBORw0KGgoAAAANSUhEUgAAAgAAAAIAAgMAAACJFjxpAAAACVBMVEULI0D/////tS45nW6/AAAA/0lEQVR42u3aQQqAIBBAUZWuaIfUS3aB0UUMVPT+UlQeztZSJEmSJEmSJEmSJEmSJEmSJEmSJP29mn/lCNbO5e729AsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAc9471YG0aAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADANwGb/4R5fwaNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAODVAEmSJEmSJEmSJEmSJEmSJEmSJEm6AFD8BWQC9CQvAAAAAElFTkSuQmCC';
const PAGE=`<!DOCTYPE html><html lang="el"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Μέτρηση site</title><link rel="icon" href="/icon.png"><link rel="apple-touch-icon" href="/icon.png"><link rel="manifest" href="/app.webmanifest"><meta name="apple-mobile-web-app-title" content="Μέτρηση"><meta name="theme-color" content="#0b2340"><style>
*{box-sizing:border-box}body{margin:0;background:#fff;color:#14202e;color-scheme:light;font:17px/1.5 system-ui,sans-serif}main{max-width:920px;margin:auto;padding:1.5rem 1.25rem 3rem}h1,h2{font-family:Georgia,serif;color:#0b2340;line-height:1.2}h1{font-size:1.7rem;margin:0 0 1rem}h2{font-size:1.2rem;margin:2.2rem 0 .6rem}
.f{display:flex;gap:.5rem;flex-wrap:wrap}button{font:inherit;min-height:44px;padding:0 1rem;border:1px solid #c9d7e6;border-radius:8px;background:#fff;color:#0b2340;cursor:pointer}button[aria-pressed=true]{background:#0b2340;color:#fff}input{font:inherit;min-height:44px;flex:1 1 16rem;min-width:0;padding:0 .8rem;border:1px solid #6b7c90;border-radius:8px}:focus-visible{outline:3px solid #ffb52e;outline-offset:2px}
.t{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1.2rem;margin-top:1.6rem}.t b{display:block;font-size:2.2rem;line-height:1.1;color:#0b2340}.t span,.n{color:#4b5b6d}
.p{position:relative}svg{display:block;width:100%;height:190px}rect.h{fill:transparent}g:hover .b,g:focus .b{fill:#0b2340}g{outline:none}.b{fill:#1f5fbf}#tip{position:absolute;top:0;background:#0b2340;color:#fff;padding:.25rem .6rem;border-radius:6px;font-size:.95rem;pointer-events:none;white-space:nowrap;transform:translateX(-50%)}.x{display:flex;justify-content:space-between;color:#4b5b6d;font-size:.9rem}
table{width:100%;border-collapse:collapse}td,th{padding:.45rem .3rem;border-bottom:1px solid #e3ebf3;text-align:left;overflow-wrap:anywhere;font-weight:400}th{color:#4b5b6d;font-size:.9rem}td:not(:first-child),th:not(:first-child){text-align:right;font-variant-numeric:tabular-nums;width:6.5rem}details{margin-top:.8rem}summary{cursor:pointer;min-height:44px;padding:.5rem 0}[hidden]{display:none}</style>
<main><h1>Στατιστικά ιστοσελίδας</h1><p id="msg" role="status">Φόρτωση…</p><div id="key" hidden><label for="ki">Επικολλήστε εδώ μία φορά τον προσωπικό σας σύνδεσμο.</label><div class="f"><input id="ki" type="password" autocomplete="off"><button id="kb">Άνοιγμα</button></div></div><div id="app" hidden><div class="f" id="f"></div><div class="t" id="t"></div><h2>Επισκέψεις ανά ημέρα</h2><div class="p"><div id="ch"></div><div id="tip" hidden></div></div><div class="x" id="x"></div><details><summary>Πίνακας ανά ημέρα</summary><table id="dt"></table></details><h2>Από πού έρχονται</h2><table id="s"></table><h2>Σελίδες</h2><table id="pg"></table><p class="n">Επίσκεψη είναι κάθε είσοδος στο site από έξω, όχι ξεχωριστό άτομο. Η «κλήση» μετρά πάτημα στο κουμπί, όχι αν έγινε τηλεφώνημα. Δεν μετρώνται τα Εργαλεία υγείας, το Ημερολόγιο και ο Χάρτης υγείας.</p></div></main><script>
const $=i=>document.getElementById(i),el=(n,t)=>{const e=document.createElement(n);if(t!=null)e.textContent=t;return e},nf=n=>n.toLocaleString('el-GR');
const S={google:'Google',facebook:'Facebook',instagram:'Instagram',search:'Άλλη αναζήτηση',direct:'Απευθείας ή άγνωστο',other:'Άλλη ιστοσελίδα'};
let K='';try{if(location.hash.length>9){localStorage.k=location.hash.slice(1);history.replaceState(null,'','/')}K=localStorage.k||''}catch{K=location.hash.slice(1)}
const nice=(d,y)=>new Date(d+'T12:00Z').toLocaleDateString('el-GR',y?{weekday:'short',day:'numeric',month:'long'}:{day:'numeric',month:'short'});
const tbl=(t,h,rows)=>{const r=el('tr');h.forEach(x=>r.append(el('th',x)));t.replaceChildren(r,...(rows.length?rows:[['Καμία καταγραφή ακόμη']]).map(a=>{const r=el('tr');a.forEach(x=>r.append(el('td',typeof x==='number'?nf(x):x)));return r}))};
async function load(d){[...$('f').children].forEach(b=>b.setAttribute('aria-pressed',b.d===d));
try{const r=await fetch('/data?d='+d,{headers:{authorization:'Bearer '+K}});if(r.status===401){$('app').hidden=true;$('msg').hidden=false;$('msg').textContent=$('ki').value?'Ο σύνδεσμος δεν ταιριάζει. Αντιγράψτε τον ολόκληρο.':'Χρειάζεται ο προσωπικός σας σύνδεσμος.';$('key').hidden=false;return}
if(!r.ok)throw 0;draw(await r.json());$('msg').hidden=$('key').hidden=true;$('ki').value='';$('app').hidden=false}catch{$('msg').hidden=false;$('msg').textContent='Δεν φορτώθηκαν τα στοιχεία. Δοκιμάστε ξανά.'}}
function draw(D){const sum=(k,f=()=>1)=>D.rows.filter(r=>r.kind===k&&f(r)).reduce((a,r)=>a+r.n,0);
$('t').replaceChildren(...[['visit','Επισκέψεις'],['call','Πατήματα «Κλήση»'],['map','Άνοιγμα χάρτη'],['share','Άνοιγμα πινέζας']].map(([k,l])=>{const e=el('div');e.append(el('b',nf(sum(k))),el('span',l));return e}));
const days=[];for(let t=Date.parse(D.from+'T12:00Z');t<=Date.parse(D.to+'T12:00Z');t+=864e5){const y=new Date(t).toISOString().slice(0,10);days.push([y,sum('visit',r=>r.day===y),sum('call',r=>r.day===y)])}
const N='http://www.w3.org/2000/svg',mk=(n,a)=>{const e=document.createElementNS(N,n);for(const k in a)e.setAttribute(k,a[k]);return e},W=$('ch').clientWidth||$('msg').clientWidth||320,mx=Math.max(1,...days.map(a=>a[1])),s=W/days.length,w=Math.max(1,Math.min(36,s-Math.min(2,s/3))),svg=mk('svg',{viewBox:'0 0 '+W+' 190',role:'group','aria-label':'Επισκέψεις ανά ημέρα'});
svg.append(mk('path',{d:'M0 189.5H'+W,stroke:'#c9d7e6'}));days.forEach((a,i)=>{const g=mk('g',{role:'img','aria-label':nice(a[0],1)+': '+a[1]+' επισκέψεις'}),h=a[1]/mx*150,x=i*s+(s-w)/2,r=Math.min(4,h,w/2);if(days.length<32)g.setAttribute('tabindex',0);
if(h)g.append(mk('path',{class:'b',d:'M'+x+' 189V'+(189-h+r)+'q0 '+-r+' '+r+' '+-r+'h'+(w-2*r)+'q'+r+' 0 '+r+' '+r+'V189z'}));g.append(mk('rect',{class:'h',x:i*s,y:0,width:s,height:190}));
const on=()=>{const p=$('tip');p.textContent=nice(a[0],1)+': '+nf(a[1]);p.hidden=false;const m=p.offsetWidth/2;p.style.left=Math.max(m,Math.min(W-m,i*s+s/2))+'px'};g.onpointerenter=g.onfocus=on;g.onpointerleave=g.onblur=()=>$('tip').hidden=true;svg.append(g)});$('ch').replaceChildren(svg);
$('x').replaceChildren(el('span',nice(D.from)),el('span','μέγιστο '+nf(Math.max(...days.map(a=>a[1])))+' την ημέρα'),el('span',nice(D.to)));
tbl($('dt'),['Ημέρα','Επισκέψεις','Κλήση'],days.slice().reverse().map(a=>[nice(a[0],1),a[1],a[2]]));
tbl($('s'),['Προέλευση','Επισκέψεις'],Object.keys(S).map(k=>[S[k],sum('visit',r=>r.name===k)]).filter(a=>a[1]).sort((a,b)=>b[1]-a[1]));
const P=[...new Set(D.rows.filter(r=>r.kind!=='visit').map(r=>r.name))].map(p=>[p==='/'?'Αρχική':p,sum('view',r=>r.name===p),sum('call',r=>r.name===p)]);tbl($('pg'),['Σελίδα','Προβολές','Κλήση'],P.sort((a,b)=>b[1]-a[1]))}
$('kb').onclick=()=>{K=$('ki').value.trim().split('#').pop();try{localStorage.k=K}catch{}load(30)};$('ki').onkeydown=e=>{if(e.key==='Enter')$('kb').click()};
[[7,'7 ημέρες'],[30,'30 ημέρες'],[90,'3 μήνες'],[365,'1 έτος']].forEach(([d,l])=>{const b=el('button',l);b.d=d;b.onclick=()=>load(d);$('f').append(b)});load(30);
</script></html>`;
