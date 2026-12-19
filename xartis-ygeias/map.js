(()=>{const $=id=>document.getElementById(id);
const fields=['age','sex','smoke','history','vaccines'];
function render(){
 const age=$('age').value, sex=$('sex').value;
 const cards=[
  ['Προληπτικός έλεγχος','Ποιες προηγούμενες εξετάσεις να φέρω; Με βάση την ηλικία και το ιστορικό μου, τι έχει νόημα να συζητήσουμε;']
 ];
 if(age==='65')cards.push(['Καθημερινότητα','Να συζητήσουμε για την κίνηση, την ισορροπία ή τυχόν πτώσεις;']);
 if(age==='40')cards.push(['Καρδιαγγειακή πρόληψη','Ποιοι παράγοντες κινδύνου έχουν σημασία για μένα;']);
 if(sex==='f')cards.push(['Προηγούμενοι έλεγχοι','Να φέρω αποτελέσματα από προηγούμενους ελέγχους μαστού ή τραχήλου, αν έχω;']);
 if($('smoke').checked)cards.push(['Κάπνισμα','Τι είδους υποστήριξη υπάρχει αν θέλω να το μειώσω ή να το σταματήσω;']);
 if($('history').checked)cards.push(['Ιστορικό','Ποιο σημείο του ατομικού ή οικογενειακού ιστορικού μου χρειάζεται να συζητήσουμε;']);
 if($('vaccines').checked)cards.push(['Εμβολιασμοί','Να φέρω το βιβλιάριο ή το ιστορικό μου για να ελέγξουμε τι έχω ήδη κάνει;']);
 const fragment=document.createDocumentFragment();
 for(const [title,detail] of cards){
  const li=document.createElement('li'),strong=document.createElement('strong'),span=document.createElement('span');
  strong.textContent=title;span.textContent=detail;li.append(strong,span);fragment.append(li);
 }
 $('items').replaceChildren(fragment);
 $('context').textContent=[age&&$('age').selectedOptions[0].textContent,sex&&$('sex').selectedOptions[0].textContent].filter(Boolean).join(' · ');
 $('output').hidden=false;$('resultTitle').focus();
}
$('show').addEventListener('click',render);
$('demo').addEventListener('click',()=>{$('age').value='40';$('sex').value='f';$('smoke').checked=true;$('history').checked=false;$('vaccines').checked=true;render()});
$('reset').addEventListener('click',()=>{for(const id of fields){const e=$(id);if(e.type==='checkbox')e.checked=false;else e.selectedIndex=0} $('output').hidden=true;$('items').replaceChildren();$('context').textContent='';$('age').focus()});
fields.forEach(id=>$(id).addEventListener('change',()=>{$('output').hidden=true}));
})();
