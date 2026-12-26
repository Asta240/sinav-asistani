const {kutu,dikey,karsi}=require('./ortak.js');
const S={
 b3onc:kutu('Hangi örnek önce çalışılır?','bekleyince bozulan önce','--D',[['Bekletilmez','BOS, kan, doku, steril sıvılar'],['Bekleyebilir','boğaz, balgam, dışkı, idrar'],['Güvenlik','çok bulaşıcı, tehlikeli patojen']]),
 b3boy:kutu('Üç boya','ne arıyorsan ona göre','--A',[['Gram','hücre duvarına göre ayırır'],['ARB (EZN)','M. tuberculosis ve mikobakteriler'],['Giemsa','parazit ve kan hücreleri']]),
 b3bes:kutu('Besiyeri türleri','adı ne yaptığını söyler','--G',[['Temel','peptonlu su, buyyon, adi agar'],['Zengin','kanlı agar'],['Seçici','EMB, MacConkey'],['Ayırtıcı','SS'],['Ayıraçlı','sitrat, üre'],['Özgül','Löwenstein-Jensen']]),
 b3o2:kutu('Ne kadar O₂, ne kadar CO₂?','ortamına göre bakteri','--E',[['Aerop','%21 O₂ (normal hava)'],['Anaerop','%0 O₂; H₂, CO₂, N₂'],['Kapnofil','%15 O₂ + %5-10 CO₂'],['Mikroaerofil','%8-10 O₂ + %5-10 CO₂']]),
 b3gp:dikey('Gram pozitif kok gelirse','testlerin sırası','--M',['Katalaz (−) → streptokok','Katalaz (+) → stafilokok, sonra koagülaz','Koagülaz (+) → S. aureus','Koagülaz (−) → novobiyosine bak','Duyarlı epidermidis, dirençli saprophyticus']),
 b3imv:kutu('IMViC','dört test, dört renk','--A',[['İndol (triptofan)','Kovaks → pembe halka'],['Metil kırmızısı (asit)','pH ≤ 4,4 → kırmızı'],['Voges-Proskauer (asetoin)','α-naftol + KOH → pembe'],['Sitrat (tek karbon)','bromtimol → mavi']]),
 b3pcr:dikey('PZR nasıl cevap verir?','aranan geni çoğalt, sonra gör','--E',['Örnekten DNA','Hedefe özgü primer bağlanır','Taq polimeraz çoğaltır','Jel elektroforezinde bant görülür']),
 b3yen:kutu('Yeni yöntemler neye bakar?','hedefi bil, adı gelir','--D',[['Dizi analizi','16S rRNA geninin sırası'],['Mikrodizilim','çipteki problara hibridizasyon'],['FISH','rRNA’ya bağlanan floresan prob'],['FTIR','kızılötesi parmak izi'],['Raman','saçılan ışığın dalga boyu'],['Kütle spektrometrisi','kütle / yük oranı']])
};
const secs=[
{t:'Örnek laboratuvara girince',pg:'slayt 2–6',tag:'cok',akis:[
 'Mikrobiyolojik muayene <b>örnek laboratuvara girdiği anda</b> başlar. Aynı anda çok örnek gelirse tek soru sorulur: hangisi beklerse bozulur?',
 {f:'b3onc',c:'Tekrar alması zor ve steril olan önce'},
 '★ <b>BOS, kan, doku, steril vücut sıvıları</b> bekletilmez. Orta akım idrar bu gruba girmez.{s}',
 'Önce gözle bakılır ve mutlaka kaydedilir. <b>Kanlı ya da mukuslu alan</b> enfeksiyonu destekler; kültür ve mikroskopi o bölgeden yapılır. Kötü koku anaerobu, sarımsı renk <i>S. aureus</i>’u, yeşilimsi renk <i>P. aeruginosa</i>’yı düşündürür.']},
{t:'Direkt mikroskopi ve kalite',pg:'slayt 7–9',tag:'sinav',odak:1,akis:[
 'Direkt mikroskopi ucuz ve hızlıdır ama <b>duyarlılığı düşüktür</b>. İlk işi hastalığı bulmak değil, <b>örneğin işe yarayıp yaramadığını</b> söylemektir.',
 'Balgam ağızdan geçerken tükürükle karışır. Tükürükte yassı epitel, gerçek balgamda lökosit çoktur. {h} ★ Bu yüzden kalite değerlendirmesi yapılan <b>temel örnek balgamdır</b> (Bartlett kriterleri): <b>PMNL çok, epitel az</b> ise örnek iyidir.{s}',
 '{h} <b>Boğaz, nazofarinks, dışkı ve idrarda</b> kalite değerlendirmesi genellikle yapılmaz.']},
{t:'Boyalar ve boyayla tanı',pg:'slayt 8, 10–11',tag:'cok',akis:[
 'Bakteri saydamdır, boya kontrast verir. Boyasız preparat yalnız şekli gösterir; boyalı preparat hücre duvarını, kapsülü, sporu ve aside direnci gösterir. ★ <mark>En yaygın kullanılan boya Gram boyasıdır.</mark>',
 {f:'b3boy',c:'Gram duvarı, ARB asidi, Giemsa hücreyi gösterir'},
 'Görüntüsü tipik olanlarda mikroskopi tanı ya da ön tanı koydurur. ★ <b><i>M. tuberculosis</i></b> ARB (EZN) boyasıyla görülür; <i>Mycoplasma, Chlamydia, Rickettsia</i> ve <i>Ureaplasma</i> böyle görülmez.{s} Diğer örnekler: <i>T. pallidum, N. gonorrhoeae, Actinomyces, C. tetani, Cryptococcus</i>, dermatofitler.']},
{t:'Altın standart: kültür',pg:'slayt 12–13, 16–20',tag:'cok',akis:[
 'Bakteriyi üretip elinde tutarsan hem adını koyar hem hangi ilaca duyarlı olduğunu görürsün. ★ Bu yüzden <b>izolasyon ve identifikasyon hâlâ altın standarttır</b>.',
 'Üç kelimeyi ayır. <b>Kültür</b>: besiyerinde üreyenlerin tümü. <b>Saf kültür</b>: tek organizmadan üreyen. ★ <b>Köken (suş)</b>: tüm özellikleri belirlenmiş saf kültür.',
 'Zayıf yanı zamandır. Yavaş üreyen, hiç üretilemeyen ya da karışık enfeksiyonlarda yetersiz kalır; kontaminasyon riski de vardır. Sepsis gibi beklenemeyecek durumlar için hızlı yöntemler bu yüzden geliştirildi.']},
{t:'Besiyeri ve hava seçimi',pg:'slayt 14–15, 24',tag:'sinav',akis:[
 'Besiyeri bir filtredir. Kimi herkesi besler, kimi yalnız istediğini büyütür, kimi renk değiştirip kimin ürediğini söyler.',
 {f:'b3bes',c:'Genelden özele doğru'},
 '★ <b>Löwenstein-Jensen özgül besiyeridir</b> (mikobakteri için).{s} ★ <b>EMB</b> hem gram negatifleri seçer hem laktozu fermente edeni gösterir.{s}',
 {f:'b3o2',c:'Mikroaerofil az oksijen, kapnofil çok karbondioksit ister'},
 '★ Artmış CO₂ isteyenlere <b>kapnofil</b> denir (<i>Neisseria, Haemophilus</i>, pnömokok).{s} <i>Campylobacter jejuni</i> 42 °C’de ürer; <i>Yersinia enterocolitica</i> 0 °C’de canlı kalır.']},
{t:'Fenotipten ön tanı',pg:'slayt 22–25',tag:'cok',akis:[
 'Bakterinin görünüşü ve huyu adını ele verir: boyanması, kolonisi, sevdiği ortam, dirençli olduğu ilaç, kullandığı besin.',
 'Koloni morfolojisi ve hemoliz <b>ön bilgi verir, kesin tanı koydurmaz</b>. Floresan antikorla boyama ise <i>Legionella pneumophila</i> ve <i>Bordetella pertussis</i>’te tek başına tanı koydurabilir.',
 '★ Direnç de ipucudur. <b>Vankomisine Gram pozitifler duyarlı</b>, Gram negatifler dirençlidir; molekül dış zardan geçemez. <b>Kolistin / polimiksin</b> tam tersidir: Gram negatifler duyarlıdır.']},
{t:'Tek enzim testleri: katalaz ve oksidaz',pg:'slayt 26–35',tag:'sinav',akis:[
 'Bazı testler tek bir enzime bakar; koloniye damlatırsın, saniyeler içinde sonuç alırsın. ★ Bunlar <b>katalaz, oksidaz, indol, üreaz ve PYR’dir</b>. <b>Optokin bu listede yoktur</b>; o bir duyarlılık testidir.{s}',
 '★ <b>Katalaz</b>, aerobik metabolizmanın artığı olan <b>H₂O₂’yi su ve oksijene parçalar</b>.{s} %3’lük H₂O₂ damlatınca kabarcık çıkarsa pozitiftir. Eritrositte de katalaz olduğu için koloni <b>kan içermeyen besiyerinden</b> alınmalıdır; yoksa yalancı pozitif olur.',
 {f:'b3gp',c:'Katalaz stafilokok ile streptokoku ayırır'},
 '★ <b>Oksidaz</b>, <b>sitokrom c oksidaz</b> enzimini arar.{s} Koloni reaktifli kağıda sürülür, yaklaşık 20 saniyede renk değişirse pozitiftir. Elektron taşıma zincirini gösterir; <i>Enterobacterales</i> negatiftir.']},
{t:'IMViC: enteriklerin kimlik kartı',pg:'slayt 36–39',tag:'sinav',akis:[
 '<i>Enterobacterales</i> üyeleri mikroskopta birbirine benzer; ayıran, neyi yiyip ne artık bıraktıklarıdır. IMViC dört soruyla bunu sorar: <b>İndol, Metil kırmızısı, Voges-Proskauer, sitrat</b>. ★ <b>Üreaz IMViC’e dahil değildir.</b>{s}',
 {f:'b3imv',c:'Her test başka bir metabolik ürün arar'},
 'Metil kırmızısı ve VP aynı glukoz besiyerinin (<b>Clark-Lubs</b>) iki sonucudur. Bakteri glukozdan <b>güçlü asit</b> yaparsa MR pozitif, <b>nötral ürün</b> yaparsa VP pozitif olur; genelde biri pozitifken öteki negatiftir.',
 '★ Asit ürünlerin <b>asetoin ya da 2,3-bütandiole</b> dönüşmesini arayan test <b>Voges-Proskauer’dir</b>.{s} Reaktif sırası <b>önce alfa-naftol, sonra KOH</b>.',
 '★ Sitratta bakteri <b>tek karbon kaynağı olarak sitratı</b> kullanır; alkali ürünler <b>bromtimol mavisini maviye</b> çevirir (Simmons sitrat agar).']},
{t:'Otomasyon ve MALDI-TOF',pg:'slayt 40–51, 66–69',tag:'mantik',akis:[
 'Örnek sayısı artınca aynı işi elle yapmak yavaş ve hataya açık kaldı. Sistemler sırayla ekimi, inkübasyonu, görüntülemeyi ve tanımlamayı üstlendi; hepsi birleşince <b>toplam laboratuvar otomasyonu</b> oldu.',
 '<b>Telebakteriyoloji</b>, plağın dijital görüntüsünü ekrandan okumaktır. Hızlandırır ama <b>karar hâlâ uzmanındır</b>.',
 '★ En verimli identifikasyon aracı <b>MALDI-TOF’tur</b>. Bir <b>kütle spektrometrisidir</b>: molekülleri iyonlaştırır ve <b>kütle/yük oranına</b> göre sıralar. Çıkan protein profili bakterinin imzasıdır.']},
{t:'PZR: geni çoğalt, varlığını gör',pg:'slayt 52–57',tag:'cok',akis:[
 'Bakteri üremese de DNA’sı oradadır. PZR, aranan gen parçasını görünür olana dek çoğaltır.',
 {f:'b3pcr',c:'Primer nereye bağlanırsa orası çoğalır'},
 '★ Yöntemi mümkün kılan, yüksek ısıya dayanıklı <b>Taq polimerazdır</b>. <b>Evrensel primer</b> korunmuş bölgeye bağlanır ve “bakteri var mı?” sorusunu, <b>türe özgü primer</b> “hangisi?” sorusunu cevaplar. Örnek: <i>Salmonella</i> için <b>invA</b>, <i>Pseudomonas</i> için <b>oprL ve oprI</b>.',
 'Zayıf yanı emek ister ve aranacak mikroorganizmanın genetik bilgisi önceden bilinmelidir.']},
{t:'16S rRNA dizi analizi',pg:'slayt 58–61',tag:'sinav',akis:[
 'Bütün bakterilerde bulunan ama her türde biraz farklı olan bir gen arıyoruz ki hem aynı primer hepsine tutunsun hem farklar türü söylesin. ★ Bu gen <b>16S rRNA’dır</b>: korunmuş bölgeleri primer için, değişken bölgeleri tür ayrımı için kullanılır. Ürünü <b>30S ribozomun</b> yapısına girer.',
 'Kültürü yapılamayan bakteriler bile bununla tanımlanır.',
 '★ Sınırı: 16S dizisi aynı olanları ayıramaz; <b><i>Bacillus cereus</i> ile <i>B. anthracis</i></b> buna örnektir. O zaman <b>rpoB, gyrA, gyrB</b> gibi başka hedefler seçilir.']},
{t:'Diğer yeni yöntemler',pg:'slayt 62–65, 70',tag:'mantik',akis:[
 'İkisi nükleik asidi bir probla yakalar, üçü molekülün fiziksel imzasına bakar.',
 {f:'b3yen',c:'Her yöntemin baktığı şey farklı'},
 '★ <b>FISH</b>’in hedefi <b>rRNA’dır</b>; türe özgü floresan prob bağlanınca bakteri parlar. <b>Mikrodizilimde</b> probların hangisine bağlandığı bilgisayarla okunur.',
 '<b>FTIR</b> bakterinin bütün kimyasal bileşiminin <b>parmak izini</b> çıkarır; hücre parçalanmadığı için az örnek yeter. <b>Raman</b>, saçılan ışığın dalga boyu kaymasını ölçer.']}
];
const q=[
['Hangisi laboratuvarda bekletilmemesi gereken örneklerden değildir?','Orta akım idrarı','Beyin omurilik sıvısı','Doku biyopsisi','Kemik iliği','Eklem sıvısı'],
['Direkt mikroskopide kalite değerlendirmesi yapılan temel örnek hangisidir?','Balgam','Boğaz sürüntüsü','Dışkı','İdrar','Nazofarenks örneği'],
['Kaliteli bir balgam örneğinde beklenen görünüm hangisidir?','PMNL çok, epitel az','PMNL az, epitel çok','İkisi de çok','İkisi de yok','Yalnız eritrosit var'],
['Bakteriyolojide en yaygın kullanılan boya hangisidir?','Gram','Giemsa','EZN','Metilen mavisi','Warthin-Starry'],
['EZN boyasıyla ön tanısı konulabilen etken hangisidir?','Mycobacterium tuberculosis','Mycoplasma pneumoniae','Chlamydia pneumoniae','Rickettsia rickettsii','Ureaplasma urealyticum'],
['Enfeksiyon tanısında altın standart kabul edilen yaklaşım hangisidir?','İzolasyon ve identifikasyon','Direkt mikroskopi','Antikor aranması','Koloni sayımı','Dijital görüntüleme'],
['Tüm özellikleri belirlenmiş saf kültüre ne ad verilir?','Köken','Koloni','Flora','Karışık kültür','Serotip'],
['Löwenstein-Jensen hangi tür besiyeridir?','Özgül','Temel','Zengin','Ayıraçlı','Seçici'],
['Kanlı agar hangi gruba girer?','Zengin besiyeri','Temel besiyeri','Özgül besiyeri','Ayıraçlı besiyeri','Seçici besiyeri'],
['Gram negatifleri seçip laktoz fermentasyonunu da gösteren besiyeri hangisidir?','EMB agar','Kanlı agar','Çikolata agar','Müller-Hinton agar','Löwenstein-Jensen'],
['Artmış karbondioksitli ortamda üreyen bakterilere ne denir?','Kapnofil','Mikroaerofil','Psikrofil','Halofil','Aerotoleran'],
['Mikroaerofil bakteriler için uygun oksijen oranı hangisidir?','%8-10','%0','%15','%21','%30'],
['42 °C’de üremesiyle tanınan bakteri hangisidir?','Campylobacter jejuni','Yersinia enterocolitica','Neisseria gonorrhoeae','Haemophilus influenzae','Bordetella pertussis'],
['Vankomisin diski çevresinde zon oluşması ne düşündürür?','Gram pozitif bakteri','Gram negatif bakteri','Anaerop bakteri','Kapsüllü bakteri','Sporlu maya'],
['Hidrojen peroksiti su ve oksijene parçalayan enzim hangisidir?','Katalaz','Koagülaz','Üreaz','Oksidaz','Lesitinaz'],
['Katalaz testinde koloni neden kansız besiyerinden alınmalıdır?','Eritrositte de katalaz bulunduğu için','Kan bakteriyi öldürdüğü için','Kan enzimi parçaladığı için','Kan kabarcığı emdiği için','Kan oksijeni bağladığı için'],
['Stafilokokları streptokoklardan ayıran test hangisidir?','Katalaz','Koagülaz','Oksidaz','Novobiyosin','Optokin'],
['Koagülaz negatif stafilokoklardan novobiyosine dirençli olan hangisidir?','S. saprophyticus','S. epidermidis','S. aureus','S. pyogenes','S. pneumoniae'],
['Oksidaz testi hangi enzimi araştırır?','Sitokrom c oksidaz','Triptofanaz','Üreaz','Nitrat redüktaz','Katalaz'],
['Hangisi hızlı tek enzim testlerinden biri değildir?','Optokin','Katalaz','Oksidaz','İndol','PYR'],
['Hangisi IMViC testlerinden biri değildir?','Üreaz','İndol','Metil kırmızısı','Voges-Proskauer','Sitrat'],
['İndol testinde hangi amino asidin parçalanması araştırılır?','Triptofan','Tirozin','Fenilalanin','Lizin','Ornitin'],
['Asetoin ya da 2,3-bütandiol oluşumunu araştıran test hangisidir?','Voges-Proskauer','Metil kırmızısı','Sitrat','İndol','TSI'],
['Metil kırmızısı testinin pozitif rengi hangisidir?','Kırmızı','Sarı','Mavi','Yeşil','Siyah'],
['Simmons sitrat agarda pozitif sonuç hangi renktir?','Mavi','Kırmızı','Sarı','Pembe','Siyah'],
['MALDI-TOF iyonları neye göre ayırır?','Kütle/yük oranına','Renk yoğunluğuna','Baz sırasına','Kızılötesi emilime','Kapsül tipine'],
['PZR’de çoğaltmayı yapan ısıya dayanıklı enzim hangisidir?','Taq polimeraz','Ters transkriptaz','DNA ligaz','RNA polimeraz II','Topoizomeraz'],
['Bakterilerde dizi analizi için en sık seçilen hedef hangisidir?','16S rRNA','18S rRNA','mecA','invA','oprL'],
['16S rRNA analiziyle birbirinden ayrılamayan ikili hangisidir?','B. cereus ve B. anthracis','E. coli ve S. aureus','S. aureus ve S. pyogenes','V. cholerae ve C. jejuni','P. aeruginosa ve H. pylori'],
['rRNA’yı hedefleyen floresan problarla tanı koyan yöntem hangisidir?','FISH','FTIR','Raman','Katalaz','TSI']
];
const tm=[['Bartlett kriterleri','Balgamın kalitesini lökosit ve epitel sayısına göre değerlendirme.'],['Saf kültür','Tek bir organizmadan üretilen kültür.'],['Köken (suş)','Tüm özellikleri belirlenmiş saf kültür.'],['Kapnofil','Artmış karbondioksitte iyi üreyen bakteri.'],['Mikroaerofil','Az oksijenli ortamda üreyen bakteri.'],['Seçici besiyeri','İstenmeyenleri baskılayıp belirli bakterileri üreten besiyeri.'],['IMViC','İndol, metil kırmızısı, Voges-Proskauer ve sitrat testleri.'],['Evrensel primer','Bütün bakterilerde korunmuş bölgeye bağlanan primer.'],['MALDI-TOF','Protein profilinden bakteri tanımlayan kütle spektrometrisi.'],['Telebakteriyoloji','Kültür plaklarının dijital görüntü üzerinden okunması.'],['FISH','Floresan probun hücre içindeki rRNA’ya bağlanmasıyla tanı.']];
module.exports={id:'m-tani',tab:'M1. Bakteriyolojik tanı',grp:'Mikrobiyoloji',title:'M1. Bakteriyolojik Tanı Yöntemleri',date:'Mikrobiyoloji',S,secs,q,tm};
