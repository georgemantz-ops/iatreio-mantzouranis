// Υγεία σήμερα στην Πάτρα: διαβάζει τα στοιχεία της ημέρας και γράφει τη σελίδα.
(()=>{
// Όρια. Η σκόνη/PM10 51–75 και 76–100 ακολουθεί ανακοίνωση του Υπουργείου Υγείας (2018), ο UV την κλίμακα του ΠΟΥ. Τα υπόλοιπα είναι επιλογή του ιατρείου.
const LIM={pm:[50,75,100],dust:10,pollen:[1,10,50],heat:[35,38],cold:[3,0],uv:[3,6,8,11]};
const $=i=>document.getElementById(i),up=(v,a)=>a.filter(x=>v>x).length,at=(v,a)=>a.filter(x=>v>=x).length;
const num=n=>(n<10&&n%1?n.toFixed(1):Math.round(n)+'').replace('.',','),day=(s,o)=>new Date(s+'T12:00Z').toLocaleDateString('el-GR',{timeZone:'UTC',...o}),cap=s=>s[0].toUpperCase()+s.slice(1);
const P=['Καθόλου','Λίγη','Αισθητή','Πολλή'],A=['Χωρίς περιορισμό','Αυξημένα','Υψηλά','Πολύ υψηλά'],UV=['Χαμηλός','Μέτριος','Υψηλός','Πολύ υψηλός','Ακραίος'];
function read(x){
const L=up(x.pm10,LIM.pm),d=x.dust>=LIM.dust,o=at(x.olive,LIM.pollen),g=at(x.grass,LIM.pollen),e=Math.max(x.alder||0,x.birch||0,x.mugwort||0,x.ragweed||0),q=at(e,LIM.pollen),y=Math.max(o,g,q)>1,H=at(x.tmax,LIM.heat),C=x.tmin<=LIM.cold[1]?2:x.tmin<=LIM.cold[0]?1:0,u=at(x.uv,LIM.uv);
const N=[];
if(H>1)N.push([9,'Πολλή ζέστη στην Πάτρα','Μείνετε σε δροσερό χώρο, πίνετε νερό και μη βγείτε το μεσημέρι.','Πολλή ζέστη']);
if(L>1)N.push([8,d?'Πολλή σκόνη στον αέρα':'Πολλά σωματίδια στον αέρα','Περιορίστε τις δραστηριότητες έξω αν είστε άνω των 65 ή έχετε πρόβλημα στους πνεύμονες ή στην καρδιά.',d?'Πολλή σκόνη':'Πολλά σωματίδια']);
if(H===1)N.push([6,'Ζέστη στην Πάτρα','Αποφύγετε την κούραση και τον ήλιο το μεσημέρι.','Ζέστη']);
if(C>1)N.push([6,'Παγωνιά στην Πάτρα','Προσοχή στον πάγο και στο κρύο, κυρίως αν είστε μεγάλης ηλικίας.','Παγωνιά']);
if(L===1)N.push([5,d?'Αυξημένη σκόνη στον αέρα':'Αυξημένα σωματίδια στον αέρα','Αποφύγετε την έντονη άσκηση έξω αν έχετε πρόβλημα στους πνεύμονες ή στην καρδιά.',d?'Αυξημένη σκόνη':'Αυξημένα σωματίδια']);
const pn=o>1?'Γύρη ελιάς':g>1?'Γύρη από γρασίδια':'Γύρη';
if(y)N.push([4,pn+' στον αέρα','Αν έχετε αλλεργία στη γύρη, μπορεί να έχετε συμπτώματα.',pn]);
if(u>2)N.push([3,'Δυνατός ήλιος σήμερα','Το μεσημέρι προτιμήστε τη σκιά. Βάλτε καπέλο, γυαλιά και αντηλιακό.','Δυνατός ήλιος']);
if(!L&&d)N.push([2,'Λίγη αφρικανική σκόνη','Ο αέρας μένει κάτω από τα όρια για περιορισμούς.','Λίγη σκόνη']);
if(C===1)N.push([2,'Κρύο στην Πάτρα','Ντυθείτε ζεστά και κρατήστε το σπίτι ζεστό.','Κρύο']);
N.sort((a,b)=>b[0]-a[0]);
const calm=['','Καθαρός αέρας στην Πάτρα','Λίγα σωματίδια, σχεδόν καθόλου σκόνη, χωρίς ζέστη ή παγωνιά.'],T=N[0]||calm,rest=N.slice(1).map(a=>a[3]);
const more=rest.length?' Επίσης: '+rest.join(', ').toLowerCase()+'.':'';
const J=(...a)=>a.filter(Boolean).join(' ');
const heatR=H&&'Μείνετε σε δροσερό χώρο και πίνετε νερό, εκτός αν έχετε οδηγία για λιγότερα υγρά.';
const W=[
['Άσθμα ή ΧΑΠ',L||y||d||C>1,J(L>1?'Μείνετε μέσα όσο γίνεται, με κλειστά παράθυρα. Έχετε μαζί σας το ανακουφιστικό φάρμακο και ακολουθήστε το σχέδιο που έχετε από τον γιατρό σας.':L?'Αποφύγετε την έντονη άσκηση έξω. Ακολουθήστε το σχέδιο που έχετε από τον γιατρό σας.':d?'Δεν χρειάζεται περιορισμός για τη σκόνη. Αν νιώσετε βήχα ή σφίξιμο, σταματήστε την άσκηση έξω και ακολουθήστε το σχέδιό σας.':'',y&&L<2&&'Αν το άσθμα σας επηρεάζεται από τη γύρη, έχετε μαζί σας το ανακουφιστικό φάρμακο.',C>1&&'Καλύψτε μύτη και στόμα με κασκόλ όταν βγαίνετε στο κρύο.')||'Συνεχίστε την αγωγή σας όπως συνήθως.'],
['Αλλεργία στη γύρη',y,y?'Κρατήστε κλειστά τα παράθυρα του αυτοκινήτου. Όταν γυρίζετε, αλλάξτε ρούχα και πλύνετε το πρόσωπό σας.':'Λίγη ή καθόλου γύρη από ελιά και γρασίδια.'],
['Πρόβλημα στην καρδιά',L||H||C>1,J(L>1?'Περιορίστε τη σωματική κόπωση και τον χρόνο έξω.':L&&'Αποφύγετε την έντονη άσκηση έξω.',heatR,C>1&&'Αποφύγετε την απότομη κούραση στο κρύο.')||'Κανένας περιορισμός.'],
...(H?[['Διουρητικά ή ινσουλίνη',1,'Η ζέστη μπορεί να επηρεάσει την αγωγή. Ρωτήστε τον γιατρό σας και μην αλλάξετε δόση μόνοι σας.']]:[]),
['Άνω των 65',L>1||H||C,J(L>1&&'Περιορίστε τις δραστηριότητες έξω.',heatR,C&&'Κρατήστε το σπίτι ζεστό'+(C>1?' και προσέξτε μη γλιστρήσετε.':'.'))||'Κανένας περιορισμός.'],
['Παιδιά',L>1||H||u>1,J(L>1&&'Περιορίστε το παιχνίδι και την άσκηση έξω.',H&&'Ποτέ μόνα στο αυτοκίνητο, ούτε για λίγο. Δίνετε συχνά νερό.',u>1&&'Σκιά το μεσημέρι, καπέλο και αντηλιακό.')||'Κανένας περιορισμός.'],
['Όλοι οι άλλοι',L>1||H>1||u>2,J(L>1&&'Αν νιώσετε ενόχληση στα μάτια, βήχα ή πονόλαιμο, μειώστε την άσκηση έξω.',H>1&&'Αποφύγετε τη βαριά εργασία και την άσκηση το μεσημέρι.',u>2&&'Σκιά το μεσημέρι, καπέλο, γυαλιά και αντηλιακό.')||'Κανένας περιορισμός.']];
const M=[['Σωματίδια PM10',num(x.pm10),'μg/m³',x.pm10,A[L]+(L?'':', το όριο είναι 50'),L],['Αφρικανική σκόνη',num(x.dust),'μg/m³',x.dust,d?(L>1?'Πολλή':L?'Αυξημένη':'Λίγη, μέρος των PM10'):'Σχεδόν καθόλου',d&&L],['Γύρη ελιάς',num(x.olive),'κόκκοι/m³',x.olive,P[o],o>1],['Γύρη από γρασίδια',num(x.grass),'κόκκοι/m³',x.grass,P[g],g>1],...(q>1?[['Άλλη γύρη',num(e),'κόκκοι/m³',e,P[q],1]]:[]),['Θερμοκρασία',Math.round(x.tmin)+' έως '+Math.round(x.tmax),'°C',Math.max(0,x.tmax)*2.2,H>1?'Πολλή ζέστη':H?'Ζέστη':C>1?'Παγωνιά':C?'Κρύο':'Χωρίς ακραίες τιμές',H||C>1],['Ήλιος, δείκτης UV',num(Math.round(x.uv)),'',x.uv*9,UV[u]+(u?', χρειάζεται προστασία':''),u>1]];
return{title:T[1],lead:T[2]+more,who:W,m:M,short:N.map(a=>a[3]).join(', ')||'Καθαρός αέρας',tone:L>1?2:L||d&&!H?1:0,pollen:y,heat:H,cold:C>1}}
function pic(r){
const[c0,c1,w0,w1]=r.tone>1?['#e9bd7d','#f3dcae','#b99767','#8d7048']:r.tone?['#f0cf98','#f9ecd0','#9fae9c','#6d8580']:r.heat?['#ffc27a','#ffe9c4','#3f86bf','#1c5384']:r.cold?['#b9cbe0','#f0f5fb','#5f83a3','#34566f']:['#8ec5f5','#e4f3ff','#3f86bf','#1c5384'],d=r.tone>0,h=d?'#c9a87a':r.cold?'#e8eff6':'#7fa6c8',h2=d?'#b08d5f':r.cold?'#8fa6bb':'#4f7ea6',k=430;
return`<defs><linearGradient id="ss" x2="0" y2="1"><stop stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></linearGradient><linearGradient id="sw" x2="0" y2="1"><stop stop-color="${w0}"/><stop offset="1" stop-color="${w1}"/></linearGradient></defs><rect width="1200" height="600" fill="url(#ss)"/><circle cx="1010" cy="150" r="${r.heat?82:58}" fill="${r.heat?'#ff8a3d':d?'#fff1cf':'#fff'}" opacity=".9"/><path d="M0 455C120 400 190 372 290 398S470 350 590 384 780 330 900 372s200-10 300 26V480H0z" fill="${h}"/><path d="M0 468c160-44 260-18 380-30s230 26 360 8 300-36 460 0v40H0z" fill="${h2}"/><rect y="470" width="1200" height="130" fill="url(#sw)"/>`+[300,500,700,900].map(x=>{let l='';for(let i=1;i<8;i++)l+=`M${x} ${306+i*9}L${x-i*13.5} ${k}M${x} ${306+i*9}L${x+i*13.5} ${k}`;return`<path d="${l}" stroke="#fff" stroke-width="1.5" opacity=".85"/><path d="M${x-13} 486L${x-3} 318V292h6v26L${x+13} 486h-7L${x} 350L${x-6} 486z" fill="#fff"/><path d="M${x} 292h3v26L${x+13} 486h-7L${x} 350z" fill="#d3dfea"/><path d="M${x-26} 500l10-16h32l10 16z" fill="#e4ecf4"/>`}).join('')+`<path d="M0 ${k}H1200v7H0z" fill="#fff"/><path d="M0 ${k+7}H1200v4H0z" fill="#0b2340" opacity=".33"/><path d="M120 535h150M420 560h210M760 530h120M960 566h170M250 584h90" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>`+(d?'<path d="M0 250C250 200 480 300 760 246s330-30 440 6V400C1010 360 800 420 560 380S180 410 0 366z" fill="#e3b877" opacity=".4"/>':'')+(r.pollen?`<g transform="translate(1200 600)"><path d="M10-190C-70-170-170-120-250-40" stroke="#5b4a34" stroke-width="7" fill="none" stroke-linecap="round"/>`+[[-30,-178,-50],[-70,-160,20],[-105,-140,-60],[-140,-118,15],[-175,-94,-65],[-205,-72,10],[-235,-50,-70],[-20,-170,30]].map(([x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0C-22-20-24-62 0-88 24-62 22-20 0 0z" fill="${i%2?'#5d7f45':'#789a58'}"/><path d="M0 0C22-20 24-62 0-88z" fill="#3f6135" opacity=".45"/></g>`).join('')+'</g><g fill="#fff3a8">'+Array.from({length:46},(_,i)=>`<circle cx="${Math.abs(Math.sin(i*12.9898)*43758.5)%1180+10|0}" cy="${250+Math.abs(Math.sin(i*78.233)*24634.6)%170|0}" r="${2+i%3}"/>`).join('')+'</g>':'')}
function show(days,note){const x=days[0],r=read(x);
$('pic').innerHTML=pic(r);$('date').textContent=(note?note+' · ':'')+cap(day(x.d,{weekday:'long',day:'numeric',month:'long',year:'numeric'}));$('sh').textContent=r.title;$('lead').textContent=r.lead;
$('m').innerHTML=r.m.map(a=>`<div><h3>${a[0]}</h3><b>${a[1]} <small>${a[2]}</small></b><div class="mb2"><i${a[5]?' class="a"':''} style="width:${Math.min(100,a[3])}%"></i></div><p>${a[4]}</p></div>`).join('');
$('who').innerHTML=r.who.map(a=>`<div><dt>${a[0]}</dt><dd class="t${a[1]?' y':''}">${a[1]?'Προσοχή':'Καμία αλλαγή'}</dd><dd class="x">${a[2]}</dd></div>`).join('');
$('nx').hidden=days.length<2;$('n').innerHTML=days.slice(1).map(z=>`<li><b>${cap(day(z.d,{weekday:'long',day:'numeric',month:'long'}))}</b><span>${read(z).short}</span><span>${Math.round(z.tmin)} έως ${Math.round(z.tmax)}°C</span></li>`).join('');
const t=`Υγεία σήμερα στην Πάτρα, ${day(x.d,{day:'numeric',month:'long'})}\n${r.title}. ${r.lead}`,u='https://drmantzouranis.gr/ygeia-simera/';$('q').textContent=t;$('vb').href='viber://forward?text='+encodeURIComponent(t+'\n'+u);
$('cp').onclick=async()=>{try{await navigator.clipboard.writeText(t+'\n'+u);$('cs').textContent='Αντιγράφηκε'}catch{const g=document.createRange();g.selectNodeContents($('q'));getSelection().removeAllRanges();getSelection().addRange(g);$('cs').textContent='Αντιγράψτε το επιλεγμένο κείμενο'}};$('cs').textContent='';
$('wait').hidden=true;$('live').hidden=false}
// Ιοί: εβδομαδιαία στοιχεία. Κρύβονται αν περάσουν 24 ημέρες από το τέλος της εβδομάδας.
function wk(w){const[y,n]=w.split('-W').map(Number),d=new Date(Date.UTC(y,0,4));d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7+(n-1)*7+6);return d}
const span=w=>{const e=wk(w),b=new Date(e-5184e5),f=(d,o)=>d.toLocaleDateString('el-GR',{timeZone:'UTC',...o});return b.getUTCMonth()===e.getUTCMonth()?`${b.getUTCDate()}–${f(e,{day:'numeric',month:'long'})}`:`${f(b,{day:'numeric',month:'long'})} – ${f(e,{day:'numeric',month:'long'})}`};
function virus(V,now){const fresh=w=>w&&now-wk(w)<24*864e5,ws=V&&V.weeks||[],a=ws[ws.length-1],b=ws[ws.length-2],l=V&&V.lymata,A=a&&fresh(a.week),B=l&&fresh(l.week);$('vi').hidden=!(A||B);if(!A&&!B)return;
const pc=n=>(n+'').replace('.',','),h=(t,k)=>{const top=Math.max(...ws.map(w=>Math.max(w.hosp_flu,w.hosp_covid)),1);return`<div><h3>${t}</h3><b>${Math.round(a[k])} <small>νέες νοσηλείες</small></b><div class="vb" aria-hidden="true">${ws.map((w,i)=>`<i style="height:${Math.max(3,w[k]/top*100)}%"${i===ws.length-1?' class="a"':''}></i>`).join('')}</div><p>${b?'Προηγούμενη εβδομάδα: '+Math.round(b[k])+'. ':''}Θετικό το ${pc(a[k.replace('hosp','pos')])}% των δειγμάτων σε ιατρεία.</p></div>`};
$('vg').innerHTML=(B?`<div class="ly"><h3>Κορωνοϊός στα λύματα της Πάτρας</h3><b>${l.level}</b><p>${l.trend} σε σχέση με την προηγούμενη εβδομάδα (${l.change>0?'+':''}${pc(l.change)}%).${l.flu_change==null?'':`<br>Γρίπη Α στα λύματα: ${l.flu_change>0?'+':''}${pc(l.flu_change)}% σε μία εβδομάδα.`}<br>Εβδομάδα ${span(l.week)}, ΕΟΔΥ.</p></div>`:'')+(A?h('Γρίπη, όλη η Ελλάδα','hosp_flu')+h('COVID-19, όλη η Ελλάδα','hosp_covid'):'');
$('vw').textContent=A?`Οι νοσηλείες αφορούν την εβδομάδα ${span(a.week)}. Οι στήλες δείχνουν τις τελευταίες ${ws.length} εβδομάδες.`:''}
const fail=()=>{$('wait').textContent='Δεν υπάρχουν στοιχεία για σήμερα. Δοκιμάστε ξανά αργότερα.'};
window.SIMERA={show,read,virus};
if(window.SIMERA_DEMO)return;
const today=new Date().toLocaleDateString('en-CA',{timeZone:'Europe/Athens'});
fetch('https://raw.githubusercontent.com/georgemantz-ops/iatreio-mantzouranis/simera-data/simera.json',{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.ok?r.json():Promise.reject()).then(D=>{const a=D.days.filter(x=>x.d>=today);if(!a.length||a[0].d!==today)return fail();show(a);virus(D.virus,Date.now())}).catch(fail);
})();
