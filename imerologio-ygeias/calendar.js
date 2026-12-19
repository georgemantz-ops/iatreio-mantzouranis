'use strict';
const byId=id=>document.getElementById(id);
const make=(tag,text)=>{const a=document.createElement(tag);if(text!==undefined)a.textContent=text;return a;};
const anchor=([label,href])=>{const a=make('a',label);a.href=href;return a};
function topic(host,title,text,source,extra){
 const a=make('article');a.className='topic';a.append(make('h4',title),make('p',text),anchor(PREVENTION.sources[source]));
 if(extra)a.append(make('br'),anchor(extra));host.append(a);
}
const result=byId('results'),selection=byId('selection'),calendar=byId('calendar'),toggle=byId('calendar-toggle');
const report=txt=>{byId('status').textContent=txt};
const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function render(age,sex) {
 const topics=byId('discussion'),programs=byId('programs');topics.replaceChildren();programs.replaceChildren();
 byId('chosen').textContent=age+' ετών'+(sex==='w'?' · Γυναίκα':sex==='m'?' · Άνδρας':' · Χωρίς επιλογή φύλου');
 topic(topics,'Πίεση και καρδιαγγειακός κίνδυνος','Συζητήστε την πίεση, τη χοληστερίνη και άλλους παράγοντες κινδύνου, καθώς και αν χρειάζεστε εξετάσεις βάσει του ιστορικού σας.','esc');
 topic(topics,'Έλεγχος εμβολιασμών',age>=60?'Ρωτήστε για τα εμβόλια που σας αφορούν. Ο αντιγριπικός εμβολιασμός συστήνεται σε άτομα 60 ετών και άνω και σε άλλες ομάδες αυξημένου κινδύνου.':'Ρωτήστε αν χρειάζεται επικαιροποίηση των εμβολίων σας. Για το αντιγριπικό, ο γιατρός θα ελέγξει αν ανήκετε σε ομάδα αυξημένου κινδύνου.','flu');
 for(const item of PREVENTION.programs){
  const range=item.range??item.groups?.[sex];
  if(range&&age>=range[0]&&age<=range[1])topic(programs,item.title,item.text,item.source,item.extra);
 }
 if(!programs.children.length)programs.append(make('p','Δεν εμφανίζεται πρόγραμμα βάσει αυτών των επιλογών. Αυτό δεν σημαίνει ότι αποκλείεστε από προληπτικό έλεγχο.'));
 if(!sex)programs.append(make('p','Χωρίς επιλογή φύλου εμφανίζονται μόνο προγράμματα με κοινά ηλικιακά όρια.'));
 byId('review').textContent='Έλεγχος επίσημων πηγών: '+PREVENTION.reviewDate+' · Έγκριση κειμένου από τον ιατρό: 19/12/2026.';
 calendar.hidden=true;toggle.setAttribute('aria-expanded','false');report('');result.hidden=false;byId('result-title').focus();
}
selection.addEventListener('submit',e=>{
 e.preventDefault();const age=byId('age').valueAsNumber,sex=byId('sex').value;
 if(selection.reportValidity()&&Number.isInteger(age)&&age>=18&&age<=120&&['','w','m'].includes(sex))render(age,sex);
});
toggle.addEventListener('click',()=>{
 calendar.hidden=!calendar.hidden;toggle.setAttribute('aria-expanded',String(!calendar.hidden));
 if(!calendar.hidden){byId('when').min=day(new Date());byId('when').focus()}
});
calendar.addEventListener('submit',e=>{
 e.preventDefault();const d=byId('when').value;byId('when').min=day(new Date());
 if(!calendar.reportValidity()||!/^\d{4}-\d{2}-\d{2}$/.test(d))return;
 const stamp=new Date().toISOString().replace(/[-:]|\.\d{3}/g,'');
 const text=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Iatreio//Local Reminder//EL','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@local','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+d.replace(/-/g,''),'SUMMARY:Συζήτηση πρόληψης','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 const u=URL.createObjectURL(new Blob([text],{type:'text/calendar;charset=utf-8'}));
 const a=make('a');a.href=u;a.download='ypenthymisi-prolipsis.ics';document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(u),60000);report('Ανοίξτε το αρχείο για να προσθέσετε την υπενθύμιση στο ημερολόγιό σας.');
});
selection.hidden=false;
