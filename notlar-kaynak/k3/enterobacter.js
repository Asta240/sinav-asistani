const {kutu,dikey,karsi}=require('./ortak.js');
const S={
 d3lak:kutu('Laktozu kim yer?','MacConkey ve EMB’de ilk ayrım','--A',[['Pozitif','E. coli, Klebsiella, Enterobacter'],['Geç pozitif','Serratia, Citrobacter'],['Negatif','Salmonella, Shigella, Proteus']]),
 d3lps:dikey('LPS dıştan içe','en önemli hücre duvarı antijeni','--D',['O antijeni: tekrarlayan şekerler','Kor polisakkarit (ECA)','Lipit A: endotoksin']),
 d3ser:kutu('Serratia’yı tanıtan üç şey','S. marcescens','--D',[['Kaynağı','çevre: ekzojen, flora üyesi değil'],['Rengi','prodigiosin: kırmızı pigment'],['Enzimleri','lipaz, jelatinaz, DNaz']]),
 d3tas:dikey('Üreazdan taşa','Proteus böbrekte ne yapar?','--M',['Fimbria ile üriner epitele tutunur','Üreaz üreyi parçalar','Amonyum hidroksit: idrar alkali olur','Strüvit ve apatit kristalleri çöker','Taş: bakteri içinde saklanır, kronikleşir']),
 d3pro:karsi('İki Proteus','iki test ayırır','--A',['P. vulgaris','P. mirabilis'],[['İndol','pozitif','negatif'],['Ornitin dekarb.','negatif','pozitif'],['Laktoz','negatif','negatif'],['H₂S','pozitif','pozitif'],['Üre, FAD','pozitif','pozitif']]),
 d3mor:kutu('Morganellaceae üçlüsü','ortak: üreaz +, FAD +, MR +, VP −','--E',[['Proteus','H₂S +, yayılma (swarming)'],['Providencia','sitrat +, D-mannitol +'],['Morganella','H₂S −, ornitin dekarboksilaz +']]),
 d3dig:kutu('Nadirler: tek ipucu yeter','hoca bunları tek özellikle tanıtıyor','--G',[['Pantoea agglomerans','sarı pigment, IV sıvı'],['Plesiomonas shigelloides','oksidaz +, deniz ürünü'],['Edwardsiella tarda','demir yükü, karaciğer apsesi'],['Hafnia alvei','safra yoluna ilgi, apse'],['Kluyvera ascorbata','çok nadir; piyelonefrit'],['Ewingella americana','çok nadir; solunum, artrit']])
};
const secs=[
{t:'Takımın ortak dili',pg:'slayt 2–6',tag:'cok',akis:[
 'Bu derste çok isim var ama hepsi aynı ailenin çocuğu. Ortak özellikleri bir kez öğren, sonra her birinin <b>farkını</b> ekle.',
 '★ Ortak: Gram negatif basil, sporsuz, fakültatif anaerop, <b>glukozu fermente eder, nitratı nitrite indirger, oksidaz negatiftir</b>. Çoğu peritrik kirpiklidir; <b><i>Shigella</i> ve <i>Klebsiella</i> hareketsizdir</b>.',
 'Tuzak: hepsi glukozu asitle fermente eder ama <b>hepsi gaz çıkarmaz</b>. “Hepsi glukozu fermente eder ve gaz üretir” ifadesi yanlış şık olarak soruldu.{s}',
 {f:'d3lak',c:'★ Laktoz ayrımı iki yıl üst üste soruldu'},
 'Laktoz sorularında cevaplar <b><i>Klebsiella</i></b> ve <b><i>Enterobacter</i></b> idi; ikisi de laktoz pozitiftir.{s}']},
{t:'LPS ve antijenler',pg:'slayt 7–8',tag:'sinav',odak:1,akis:[
 'Gram negatifin en dış yüzü LPS’dir; bağışıklık sistemi önce onu görür. {h} Bu yüzden en önemli hücre duvarı antijeni <b>LPS’dir</b>.',
 {f:'d3lps',c:'Dıştaki uç kimliği, içteki uç zararı taşır'},
 '{h} ★ Üç bölümü vardır: <b>lipit A</b> (endotoksin), <b>kor polisakkarit</b> ve <b>O antijeni</b> (somatik). Kor bölgesi bütün ailede ortaktır; buna <b>enterobakteriyel ortak antijen (ECA)</b> denir.',
 'Serolojik sınıflandırma O, K (kapsül) ve H (kamçı) ile yapılır.']},
{t:'Kim her zaman hastalık yapar?',pg:'slayt 9–11',tag:'cok',odak:1,akis:[
 'Kimi bakteri nerede görülse hastalıktır, kimi fırsat bekler.',
 '★ <b>Primer patojen</b>: <i>Salmonella</i> Typhi, <i>Shigella</i>, <i>Yersinia pestis</i>. {h} <b>Fırsatçı</b>: <i>E. coli, K. pneumoniae, Proteus</i>, <i>Enterobacter, Serratia, Morganella, Providencia</i>.',
 'Fırsatçılar bağışıklığı sağlam kişide nadiren hastalık yapar; yaşlı, yenidoğan ve bağışıklığı baskılanmış kişilerde <b>hastane enfeksiyonu</b> yapar. Zararsız bakteri de plazmid ya da faj ile virülans geni kazanırsa fırsatçıya dönüşebilir.']},
{t:'Enterobacter cloacae',pg:'slayt 12–18',tag:'sinav',odak:1,akis:[
 '{h} ★ Cinsin klinik olarak önemli türü <b><i>E. cloacae</i>’dir</b>. <i>E. aerogenes</i> artık <i>Klebsiella</i>, <i>E. sakazakii</i> artık <i>Cronobacter</i> cinsindedir.',
 '★ Biyokimyası <i>E. coli</i>’nin aynadaki tersidir: <b>indol −, MR −, VP +, sitrat +</b>. Laktoz pozitif, H₂S negatiftir.',
 '{h} Çoğunlukla <b>bağışıklığı baskılanmış, yoğun bakımda yatan, kateterli ya da entübe</b> hastada görülür. {h} Kaynak <b>endojen ya da eksojen</b> olabilir. Gram negatif basiller içinde <i>E. coli</i> ve <i>K. pneumoniae</i>’den sonra en sık etkendir.',
 '{h} Hastanede kalabilmesinin bir nedeni <b>dezenfektanlara daha dirençli</b> olmasıdır.',
 '★ Ampisilin, 1. ve 2. kuşak sefalosporine direnç sıktır. {h} <b>GSBL</b> taşıyan suşlar 3. kuşağa da direnir; tedavi antibiyograma göre seçilir.']},
{t:'Serratia marcescens',pg:'slayt 19–25',tag:'sinav',odak:1,akis:[
 'Diğerlerinin aksine <i>Serratia</i> bağırsakta değil, <b>çevrede</b> yaşar. Hastaya da dışarıdan gelir.',
 '{h} ★ <b>İnsanda normal bağırsak florasının üyesi değildir; enfeksiyon yalnız ekzojen kaynaklıdır.</b> Serratia sorularında yanlış ifade iki yıl da “GİS florasının doğal üyesidir” oldu.{s}',
 {f:'d3ser',c:'Dışarıdan gelir, kırmızı boyar, enzim salar'},
 '{h} ★ En sık tür <b><i>S. marcescens</i>’tir</b>. Bazı suşlar kırmızı <b>prodigiosin</b> yapar; pigment <b>düşük virülansla</b> ilişkilidir.{s}',
 '{h} ★ <b>Lipaz, jelatinaz ve DNaz</b> üretir.{s} Hareketlidir, H₂S yapmaz, laktozu geç fermente eder. Aile olarak Yersiniaceae’dedir.',
 'Hastanede idrar yolu, solunum, yara enfeksiyonu, bakteriyemi, girişim sonrası menenjit yapar. <b>IV ilaç bağımlısında endokardit</b> akla gelmelidir.']},
{t:'Morganellaceae ve Proteus’un yayılması',pg:'slayt 27–31',tag:'sinav',odak:1,akis:[
 '<i>Proteus, Providencia</i> ve <i>Morganella</i> bağırsak florasındandır. {h} ★ Ortak imzaları <b>üreyi parçalamak</b> ve <b>fenilalanin deaminazdır</b>; MR pozitif, VP negatiftir.',
 {f:'d3mor',c:'Önce ortak imza, sonra tek fark'},
 '★ <i>Proteus</i>, enterik basillerin <b>en hareketlisidir</b>. {h} Kanlı agarda koloni yerinde durmaz, halka halka <b>buğu gibi yayılır (swarming)</b>.{s}',
 'İki tür çok benzer; {h} ayıran <b>indol</b> ve <b>ornitin dekarboksilazdır</b>.',
 {f:'d3pro',c:'İndol: vulgaris +, mirabilis −'},
 'Weil-Felix testi (<i>P. vulgaris</i>’in OX antijenleri riketsiyayla çapraz reaksiyon verir) eskiden riketsiya tanısında kullanılırdı; bugün önemi kalmamıştır, slaytta da üstü çizilmiş.']},
{t:'Proteus ve böbrek taşı',pg:'slayt 32–33',tag:'sinav',odak:1,akis:[
 'İdrarda üre boldur. Üreyi amonyağa çeviren bir bakteri idrarı alkaliye çevirir; asitte çözünük duran mineraller alkalide çöker.',
 {f:'d3tas',c:'★ Fimbria → üreaz → alkali idrar → kristal → taş'},
 '{h} ★ <b><i>Proteus</i> komplike olmayan idrar yolu enfeksiyonunun yaygın nedenidir ve taş yapar.</b> “Üreyi parçalar, ortamı alkali yapar, buğu gibi yayılır” tarifi iki yıl üst üste geldi.{s}',
 '{h} Yara enfeksiyonu, pnömoni ve bakteriyemi de yapar.']},
{t:'Providencia ve Morganella',pg:'slayt 34–39',tag:'cok',odak:1,akis:[
 '<i>Providencia</i>’yı idrar sondası ve yanık ile hatırla. {h} ★ <b>Uzun süre idrar kateteri takılı</b> hastada idrar yolu, <b>yanıkta</b> yara enfeksiyonu yapar. Turist ishali de yapabilir.',
 '{h} <i>P. stuartii</i> ve <i>P. rettgeri</i> <b>oldukça dirençlidir (GSBL)</b>. Kardeşlerinden <b>sitrat</b> kullanması ve <b>D-mannitolü</b> fermente etmesiyle ayrılır.',
 '<i>Morganella</i>’nın klinikte tek türü <b><i>M. morganii</i>’dir</b>. {h} ★ <b>H₂S negatif, jelatinaz ve lipaz yok</b> → <i>Proteus</i>’tan; <b>ornitin dekarboksilaz var</b> → <i>Providencia</i>’dan farklıdır.',
 'En sık idrar yolu ve yara enfeksiyonu yapar. {h} Çoğu suş beta-laktamaz (özellikle <b>AmpC</b>) taşıdığı için ampisilin ve 1. kuşak sefalosporine dirençlidir.']},
{t:'Citrobacter: Salmonella’nın benzeri',pg:'slayt 47–50',tag:'sinav',odak:1,akis:[
 'H₂S yapan koloni siyah görünür ve ilk akla <i>Salmonella</i> gelir. {h} ★ <b><i>C. freundii</i> de H₂S pozitiftir, bu yüzden <i>Salmonella</i> ile karışır.</b>',
 'Benzerlik duvarda da sürer: <i>S.</i> Typhi ile <i>C. freundii</i>’nin ortak yapısı <b>Vi antijenidir</b>.{s}',
 '{h} Ayırırken <b>KCN’li ortamda üreyebilmesine</b> bakılır. Lizin dekarboksilaz ve ONPG de ayırır, ama slaytta çelişki var: metin <i>Citrobacter</i> için “lizin pozitif”, aynı dersin tablosu “negatif” diyor. Kitap bilgisi tabloyla uyuşur (lizin −, ONPG +); hocaya sor.',
 '★ <b><i>C. koseri</i> yenidoğanda menenjit</b> yapar; {h} bu menenjitlerin %75’inde <b>beyin apsesi</b> gelişebilir.',
 '<i>Citrobacter</i> sepsisi genellikle <b>polimikrobiyaldir</b> ve ölüm oranı %50 dolayındadır.']},
{t:'Nadir görülenler',pg:'slayt 40–46',tag:'sinav',odak:1,akis:[
 'Bunların her biri için tek bir ipucu yeter.',
 {f:'d3dig',c:'İpucu → bakteri'},
 '{h} ★ <b><i>Pantoea</i></b>: <b>sarı pigment</b>; <b>IV sıvıları kontamine ederek</b> hastane salgını yapar.',
 '{h} ★ <b><i>Plesiomonas</i></b>: aile içinde <b>tek oksidaz pozitif</b> türdür; <b>deniz ürünü</b> ve tropikal seyahat sonrası ishal yapar.',
 '{h} <b><i>Edwardsiella</i></b>: cinsin insanda etken <b>tek türü <i>E. tarda</i></b>. Demir yükü ve karaciğer hastalığı olanlarda <b>karaciğer apsesi</b> yapar; H₂S pozitif, laktoz negatiftir.',
 '<i>Hafnia</i>’da slaytlar çelişiyor: metin “üreaz pozitif”, tablo “negatif” diyor. Kitap bilgisi negatiftir; hocaya sor.']}
];
const q=[
['Hangisi laktozu fermente eder?','Enterobacter','Salmonella','Shigella','Proteus','Morganella'],
['Laktozu geç fermente eden cins hangisidir?','Serratia','Salmonella','Shigella','Proteus','Klebsiella'],
['Enterobacteriaceae için hangisi yanlıştır?','Hepsi glukozdan gaz üretir','Gram negatif basildir','Fakültatif anaeroptur','Nitratı nitrite indirger','Genellikle oksidaz negatiftir'],
['Enterobacterales’in en önemli hücre duvarı antijeni hangisidir?','LPS','Teikoik asit','Mikolik asit','M proteini','Protein A'],
['Bütün aile üyelerinde bulunan ortak antijen hangisidir?','ECA','Vi antijeni','K1 antijeni','OX19 antijeni','H antijeni'],
['Hangisi primer patojendir?','Shigella türleri','Escherichia coli','Klebsiella pneumoniae','Proteus mirabilis','Enterobacter cloacae'],
['Klinik olarak en önemli Enterobacter türü hangisidir?','E. cloacae','E. gergoviae','E. cowanii','E. soli','E. mori'],
['E. cloacae’nın IMViC profili hangisidir?','İndol −, MR −, VP +, sitrat +','İndol +, MR +, VP −, sitrat −','İndol +, MR −, VP +, sitrat −','İndol −, MR +, VP −, sitrat +','İndol +, MR +, VP +, sitrat +'],
['E. cloacae’nın hastanede kalıcı olmasına katkı sağlayan özelliği hangisidir?','Dezenfektanlara dirençli olması','Spor oluşturması','Kırmızı pigment yapması','Oksidaz pozitif olması','Zorunlu anaerop olması'],
['Cronobacter sakazakii’nin eski adı hangisidir?','Enterobacter sakazakii','Klebsiella sakazakii','Serratia sakazakii','Pantoea sakazakii','Hafnia sakazakii'],
['İnsan bağırsak florasının doğal üyesi olmayan hangisidir?','Serratia marcescens','Escherichia coli','Proteus mirabilis','Citrobacter freundii','Morganella morganii'],
['Prodigiosin pigmenti hangi renktedir ve hangi bakteriye aittir?','Kırmızı, Serratia','Sarı, Pantoea','Yeşil, Pseudomonas','Siyah, Salmonella','Mor, Proteus'],
['Lipaz, jelatinaz ve DNaz üretimiyle tanınan bakteri hangisidir?','Serratia marcescens','Klebsiella pneumoniae','Shigella sonnei','Morganella morganii','Enterobacter cloacae'],
['IV ilaç bağımlısında endokardit yapabilen enterik bakteri hangisidir?','Serratia marcescens','Shigella flexneri','Hafnia alvei','Citrobacter koseri','Plesiomonas shigelloides'],
['Morganellaceae ailesinin ortak özelliği hangisidir?','Fenilalanin deaminaz pozitifliği','VP pozitifliği','Laktoz pozitifliği','Oksidaz pozitifliği','Hareketsizlik'],
['Kanlı agarda buğu tarzında yayılan bakteri hangisidir?','Proteus','Klebsiella','Shigella','Serratia','Citrobacter'],
['P. vulgaris’i P. mirabilis’ten ayıran test hangisidir?','İndol','Üreaz','H₂S','Laktoz','Metil kırmızısı'],
['Proteus’un taş oluşturmasında ilk kimyasal olay hangisidir?','Ürenin parçalanması','Sitratın kullanılması','Glukozun gaza dönüşmesi','Triptofanın parçalanması','Nitratın indirgenmesi'],
['Proteus enfeksiyonunda çöken kristaller hangileridir?','Strüvit ve apatit','Ürat ve sistin','Oksalat ve ksantin','Kolesterol ve bilirubin','Sistin ve oksalat'],
['Proteus enfeksiyonunda idrar pH’sı nasıl değişir?','Alkali olur','Asidik olur','Değişmez','Önce alkali sonra asidik olur','4,4’ün altına iner'],
['Uzun süreli idrar kateteri ve yanık enfeksiyonlarıyla ilişkili cins hangisidir?','Providencia','Shigella','Kluyvera','Plesiomonas','Edwardsiella'],
['Morganella’yı Proteus’tan ayıran özellik hangisidir?','H₂S negatifliği','Üreaz pozitifliği','Metil kırmızısı pozitifliği','VP negatifliği','Fenilalanin deaminaz varlığı'],
['Morganella izolatlarında ampisilin direncinin sık nedeni hangisidir?','AmpC beta-laktamaz','Biyofilm','Kapsül','mecA geni','Spor oluşumu'],
['H₂S pozitif olduğu için Salmonella ile karışan bakteri hangisidir?','Citrobacter freundii','Escherichia coli','Klebsiella oxytoca','Enterobacter cloacae','Serratia marcescens'],
['Salmonella Typhi ile C. freundii’de ortak bulunan antijen hangisidir?','Vi antijeni','O antijeni','H antijeni','K1 antijeni','OX2 antijeni'],
['Yenidoğanda menenjit ve beyin apsesi yapabilen Citrobacter türü hangisidir?','C. koseri','C. freundii','C. braakii','C. youngae','C. amalonaticus'],
['Sarı pigment yapıp IV sıvıları kontamine eden bakteri hangisidir?','Pantoea agglomerans','Serratia marcescens','Hafnia alvei','Ewingella americana','Kluyvera ascorbata'],
['Deniz ürünü sonrası ishal yapan, oksidaz pozitif bakteri hangisidir?','Plesiomonas shigelloides','Shigella sonnei','Edwardsiella tarda','Proteus vulgaris','Klebsiella oxytoca'],
['Demir yükü olan karaciğer hastasında karaciğer apsesi yapan bakteri hangisidir?','Edwardsiella tarda','Shigella flexneri','Providencia rettgeri','Pantoea agglomerans','Enterobacter cloacae'],
['Weil-Felix testi hangi bakterinin antijenlerinden yararlanır?','Proteus vulgaris','Escherichia coli','Salmonella Typhi','Yersinia pestis','Serratia marcescens']
];
const tm=[['ECA','Bütün Enterobacterales üyelerinde bulunan ortak antijen.'],['Primer patojen','Görüldüğünde her zaman hastalık nedeni sayılan bakteri.'],['Prodigiosin','Bazı S. marcescens suşlarının kırmızı pigmenti.'],['Swarming','Proteus’un kanlı agarda halka halka, buğu gibi yayılması.'],['Fenilalanin deaminaz','Morganellaceae’nin ortak enzimi.'],['Strüvit','Üreaz yapan bakterilerde alkali idrarda çöken taş kristali.'],['Vi antijeni','S. Typhi ve C. freundii’de bulunan yüzey antijeni.'],['KCN testi','Siyanürlü ortamda üremeyi araştırır; C. freundii ürer.'],['Weil-Felix','Proteus antijenleriyle yapılan eski riketsiya testi.'],['Polimikrobiyal sepsis','Birden çok bakterinin birlikte yaptığı sepsis.']];
module.exports={id:'m-entero',tab:'M4. Enterobacter ve Serratia',grp:'Mikrobiyoloji',title:'M4. Enterobacter, Serratia ve Diğer Enterik Bakteriler',date:'Doç. Dr. Tayfur Demiray',S,secs,q,tm};
