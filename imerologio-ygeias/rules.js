'use strict';
// Editorial data for this private preview. Changing code does not constitute medical approval.
const PREVENTION={
 reviewDate:'19/12/2026',
 sources:{
  esc:['ESC · Οδηγίες καρδιαγγειακής πρόληψης','https://dam-assets.escardio.org/download/9bf08a66d04c11f0bc82760159d82c82#page=4'],
  flu:['Υπουργείο Υγείας · Εμβολιασμοί ενηλίκων 2026–2027','https://www.moh.gov.gr/articles/health/dieythynsh-dhmosias-ygieinhs/emboliasmoi/ethniko-programma-emboliasmwn-epe-enhlikwn/14936-laquo-ethniko-programma-emboliasmwn-enhlikwn-2026-2027-xronodiagramma-kai-systaseis-raquo?dl=1#page=9'],
  cardio:['Υπουργείο Υγείας · Κύκλος καρδιαγγειακών, 30/11/2026','https://www.moh.gov.gr/articles/ministry/grafeio-typoy/press-releases/15007-epanekkinhsh-toy-ethnikoy-programmatos-laquo-prolambanw-raquo-gia-ta-kardiaggeiaka-noshmata-shmera-h-apostolh-sms-se-1-800-000-dikaioyxoys'],
  breast:['Υπουργείο Υγείας · Πρόγραμμα μαστού','https://www.moh.gov.gr/articles/ministry/grafeio-typoy/press-releases/14839-synexizetai-to-laquo-prolambanw-raquo-dwrean-prolhptikes-eksetaseis-mastoy-me-ena-aplo-sms'],
  cancer:['Εθνικός Ηλεκτρονικός Φάκελος Υγείας · Προγράμματα εντέρου και τραχήλου','https://ehealthrecord.gov.gr/press-releases/ethniko-programa-prolambano']
 },
 programs:[
  {title:'Καρδιαγγειακή πρόληψη',groups:{m:[40,70],w:[50,70]},text:'Για τον κύκλο που ξεκίνησε στις 30/11/2026 ισχύουν άνδρες 40–70 και γυναίκες 50–70 ετών. Ελέγξτε τις προϋποθέσεις και το παραπεμπτικό.',source:'cardio',extra:['Οδηγός του ιατρείου','https://drmantzouranis.gr/prolamvano-kardia/#odigos']},
  {title:'Παχύ έντερο',range:[50,69],text:'Η ηλικιακή ομάδα του προγράμματος είναι 50–69 ετών. Ρωτήστε αν πληροίτε τις προϋποθέσεις για self-test.',source:'cancer'},
  {title:'Μαστός',groups:{w:[45,74]},text:'Η ηλικιακή ομάδα του προγράμματος είναι γυναίκες 45–74 ετών. Ισχύουν και άλλες προϋποθέσεις.',source:'breast'},
  {title:'Τράχηλος μήτρας',groups:{w:[21,65]},text:'Στο πρόγραμμα προβλέπεται τεστ Παπ στις ηλικίες 21–29 και HPV DNA στις ηλικίες 30–65, εφόσον πληρούνται οι προϋποθέσεις.',source:'cancer'}
 ]
};
