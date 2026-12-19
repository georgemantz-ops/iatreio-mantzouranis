'use strict';
const official = 'https://proliptikes.gov.gr/';
const outcomes = {
  out: ['Δεν είστε στην ηλικιακή ομάδα αυτού του κύκλου', 'Τα ηλικιακά όρια είναι 40–70 για άνδρες και 50–70 για γυναίκες. Μπορείτε να συζητήσετε με τον γιατρό σας έναν τακτικό προληπτικό έλεγχο.', 'Τακτικός προληπτικός έλεγχος', 'https://drmantzouranis.gr/proti-episkepsi/'],
  check: ['Ελέγξτε αν υπάρχει ενεργό παραπεμπτικό', 'Δείτε την επίσημη πλατφόρμα ή απευθυνθείτε σε συνεργαζόμενη δομή με τον ΑΜΚΑ σας. Μην πληκτρολογείτε τον ΑΜΚΑ σας σε αυτόν τον οδηγό.', 'Επίσημη πλατφόρμα', official],
  lab: ['Πρώτα οι εξετάσεις αίματος', 'Κλείστε ραντεβού για τις εξετάσεις του προγράμματος σε συμμετέχον εργαστήριο. Αφού βγουν τα αποτελέσματα, επικοινωνήστε με το ιατρείο για το επόμενο βήμα.', 'Βρείτε συμμετέχον εργαστήριο', official],
  done: ['Επόμενο βήμα: η ιατρική αξιολόγηση', 'Καλέστε το ιατρείο για να ελέγξουμε αν έχει εκδοθεί το παραπεμπτικό για την ιατρική αξιολόγηση και να κλείσουμε το κατάλληλο ραντεβού.', 'Καλέστε 2610 313141', 'tel:+302610313141']
};
const byId=id=>document.getElementById(id);
function show(id){
 for(const section of document.querySelectorAll('#guide-steps .guide-step')) section.hidden=section.id!==id;
 byId(id).querySelector('h3').focus();
}
function inside(sex,age){return Number.isInteger(age)&&age<=70&&(sex==='m'?age>=40:sex==='w'&&age>=50);}
function result(key){
 const [title,description,label,url]=outcomes[key];
 byId('resultTitle').textContent=title;byId('resultText').textContent=description;
 byId('resultLink').textContent=label;byId('resultLink').href=url;show('end');
}
byId('step1').addEventListener('submit',e=>{
 e.preventDefault();
 const sex=new FormData(e.target).get('sex'),age=byId('age').valueAsNumber;
 if(!e.target.reportValidity())return;
 // No personal eligibility decision is made from the age rule.
 if(inside(sex,age))show('s2');else result('out');
});
for(const button of document.querySelectorAll('[data-ref]')) button.addEventListener('click',()=>button.dataset.ref==='yes'?show('s3'):result('check'));
for(const button of document.querySelectorAll('[data-result]')) button.addEventListener('click',()=>result(button.dataset.result));
for(const button of document.querySelectorAll('[data-back]')) button.addEventListener('click',()=>show(button.dataset.back));
byId('reset').addEventListener('click',()=>{byId('step1').reset();show('s1');});

byId('s1').hidden=false;
