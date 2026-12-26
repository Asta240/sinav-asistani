const {kutu,dikey,karsi}=require('./ortak.js');
const S={
 e3ant:kutu('Bakterinin üç etiketi','hangi harf neresi?','--A',[['O (somatik)','LPS’nin en dıştaki polisakkariti'],['H','kamçı proteini → hareket'],['K','kapsül → fagositozdan kaçış'],['Lipit A','LPS’nin endotoksin bölümü']]),
 e3pat:kutu('İshal yapan altı E. coli','harfi ipucudur','--D',[['ETEC (toksijenik)','seyahat ishali'],['EPEC (patojenik)','bebekte sulu ishal'],['EAEC (agregatif)','uzamış ishal'],['EIEC (invaziv)','dizanteri benzeri'],['STEC (Shiga toksin)','kanlı ishal, HÜS'],['DAEC (difüz)','çocukta, rolü kesin değil']]),
 e3hus:dikey('STEC’ten HÜS’e','kanlı ishalden sonra idrar azalırsa','--D',['Shiga toksini damar endoteline zarar verir','Alyuvarlar parçalanır: solukluk','Trombosit düşer: morluk','Akut böbrek hasarı: idrar azalır']),
 e3abu:dikey('Belirtisiz pozitif idrar kültürü','antibiyotik gerekir mi?','--G',['Belirti var mı? → Yok','Gebe mi? Mukozayı hasarlayan girişim mi var?','İkisi de değilse: tedavi yok','Biri varsa: tara ve tedavi et']),
 e3sal:karsi('İki Salmonella tablosu','biri bağırsakta kalır, öteki kana geçer','--M',['Tifo dışı','Tifo / paratifo'],[['Önde gelen','ishal, kramp','uzayan ateş'],['Temel kültür','dışkı','kan'],['Antibiyotik','çoğu zaman yok','gerekir']]),
 e3ves:kutu('Veba üç biçimde gelir','Yersinia pestis','--E',[['Bubonik','ağrılı büyük lenf düğümü (bubo)'],['Septisemik','kan dolaşımı → şok'],['Pnömonik','hızla ilerleyen öksürük, nefes darlığı']]),
 e3sir:kutu('Antibiyogram harfleri','I artık “orta” demek değil','--A',[['S','standart dozda başarı yüksek'],['I','maruziyet artırılırsa başarı yüksek'],['R','doz artsa da başarısız']]),
 e3dir:kutu('Üç direnç yolu','kim ne yapıyor?','--D',[['GSBL','E. coli, K. pneumoniae'],['AmpC','E. cloacae, K. aerogenes, C. freundii'],['CRE','karbapenemaz ve başka yollar']])
};
const secs=[
{t:'Takımın ortak kimliği',pg:'slayt 2–4',tag:'cok',akis:[
 'Bu bakterilerin evi bağırsaktır. Evinde zararsız olan bakteri, idrar yoluna, kana ya da akciğere geçince hastalık yapar. Hastanedeki en yaygın fırsatçı patojenlerin bir bölümü bu yüzden bu takımdandır.',
 '★ Ortak kimlik: <b>Gram negatif basil, fakültatif anaerop, sporsuz</b>. Çoğu peritrik kirpikle <b>hareketlidir</b>, bazıları (<i>Klebsiella, Shigella</i>) <b>hareketsizdir</b>.',
 'Takım Enterobacterales’tir; Enterobacteriaceae, Yersiniaceae ve Morganellaceae onun aileleridir. ★ <i>Enterobacter aerogenes</i>’in güncel adı <b><i>Klebsiella aerogenes</i>’tir</b>.']},
{t:'O, H ve K antijenleri',pg:'slayt 5',tag:'sinav',odak:1,akis:[
 'Aynı türün suşları dış yüzeylerinden ayrılır. Yüzeyde üç şey vardır: duvarın dış ucu, kamçı ve kapsül. Her birine bir harf verilmiştir.',
 {f:'e3ant',c:'O duvar, H hareket, K kapsül'},
 '{h} O antijeni <b>somatik antijendir</b>. ★ <mark>H antijeni hareket sağlayan</mark> kamçının, <mark>K antijeni kapsülün</mark> antijenidir. LPS’nin <mark>endotoksin</mark> gibi davranan parçası <b>lipit A’dır</b>.']},
{t:'Savunmadan nasıl kaçarlar?',pg:'slayt 6',tag:'cok',odak:1,akis:[
 'Bakterinin vücutta üç sorunu vardır: yutulmak, komplemanla delinmek ve demirsiz kalmak.',
 '{h} İlk ikisini <b>kapsül</b> çözer: fagositozu ve serumun öldürücü etkisini zorlaştırır. Hoca enteriklerde en temel virülans faktörü olarak bunu söyledi.',
 '★ Demiri ise <mark>sideroforlarla</mark> çalar; bu moleküller çevredeki demiri bağlayıp hücreye taşır.']},
{t:'E. coli: ishal yapan altı grup',pg:'slayt 7–8',tag:'sinav',odak:1,akis:[
 '{h} <i>E. coli</i> normal bağırsak mikrobiyotasının üyesidir ve çoğu suşu zararsızdır. Hastalık yapanlar sonradan bir silah kazanmıştır; adı da o silahtan gelir.',
 '{h} Hoca bu tabloyu iki yıldızla işaretledi:',
 {f:'e3pat',c:'Harfi aç, tabloyu bul: T toksin, I invazyon, S Shiga'},
 '★ Egzotik yemek ve seyahat sonrası sulu ishalde etken <b>ETEC’tir</b>; adezinle tutunur, enterotoksinle su kaybettirir.{s} ★ <b>EIEC</b> toksinle değil, <b><i>Shigella</i> gibi kolon mukozasına girerek</b> hastalık yapar.{s}']},
{t:'STEC ve hemolitik üremik sendrom',pg:'slayt 9–10, 28',tag:'sinav',akis:[
 'Shiga toksini bağırsakta kalmaz, kana geçip küçük damarların duvarını bozar. En çok zarar gören yer böbrek kılcallarıdır.',
 '★ <b>Şiddetli kramp ve kanlı ishal</b> STEC düşündürür. Üçlü birlikte gelirse HÜS’tür: <b>hemolitik anemi, trombosit düşüklüğü, akut böbrek hasarı</b>.',
 {f:'e3hus',c:'Kanlı ishalden günler sonra solukluk ve az idrar: acil'},
 '★ <b>Antibiyotik ve bağırsak hareketini yavaşlatan ilaç verilmez</b>, HÜS riskini artırabilir. Tedavinin temeli <b>sıvı ve elektrolittir</b>.']},
{t:'E. coli bağırsak dışında',pg:'slayt 11–12, 29',tag:'sinav',odak:1,akis:[
 'Bağırsaktan üretraya yol kısadır. ★ Bu yüzden <i>E. coli</i> <b>toplum kökenli idrar yolu enfeksiyonlarının başlıca etkenidir</b>.',
 '{h} ★ <b>K1 kapsül antijeni</b> taşıyan suşlar <b>yenidoğan menenjiti</b> yapar.',
 'Diğer odaklar: nozokomiyal pnömoni, kolesistit, {h} <b>peritonit</b>, osteomyelit, sepsis.',
 '{h} İdrarda bakteri (çoğu <i>E. coli</i>) var ama belirti yoksa <b>asemptomatik bakteriüridir</b>. Kültürü değil hastayı tedavi ederiz:',
 {f:'e3abu',c:'★ İstisna iki: gebelik ve mukozayı hasarlayan ürolojik girişim'}]},
{t:'Shigella',pg:'slayt 13',tag:'cok',odak:1,akis:[
 '<i>Shigella</i> insandan insana <b>fekal-oral</b> yolla geçer. Kolon duvarına girip iltihap yaptığı için dışkı <b>kanlıdır</b>, ateş ve karın ağrısı eşlik eder.',
 '★ Bağırsak boşken bile dışkılama isteğinin sürmesine <b>tenesmus</b> denir.',
 '{h} Çoğu hasta 5–7 günde iyileşir. Kanlı ishalde <b>bağırsak hareketini yavaşlatan ilaçlardan kaçınılır</b>; bakteri ve toksin içeride kalmamalıdır.']},
{t:'Salmonella',pg:'slayt 14–15, 21',tag:'sinav',odak:1,akis:[
 'Bulaş fekal-oraldır; başta <b>yumurta</b> olmak üzere et, süt, sebze ve su rol oynar. İki ayrı hastalık yapar; farkı bakterinin nerede kaldığı belirler.',
 {f:'e3sal',c:'Bakteri neredeyse örnek oradan alınır'},
 '★ Tifo dışı salmonelloz bağırsakta kalır: ishal, ateş, kramp yapar ve çoğu hastada sıvı yeter. Tifo ise sistemiktir: <b>uzayan ateş, baş ağrısı, halsizlik</b>; ishal ya da kabızlık olabilir ve antibiyotik gerekir.',
 '{h} ★ <b>Tifo ve paratifo şüphesinde öncelik kan kültürüdür.</b> Tek negatif sonuç hastalığı dışlamaz. Widal testi yalancı pozitifliği sık olduğu için önerilmez.']},
{t:'Yersinia: iki ayrı hastalık',pg:'slayt 16–17',tag:'sinav',odak:1,akis:[
 '<i>Yersinia enterocolitica</i> çocukta ateş, karın ağrısı ve ishal yapar. {h} ★ Mezenter lenf düğümlerini tutunca ağrı sağ alt karına oturur ve <b>akut apandisiti taklit eder</b>.',
 'Demiri sevdiği için <b>demir yükü yüksek</b> kişilerde ağır seyreder.',
 '<i>Yersinia pestis</i> vebanın etkenidir.',
 {f:'e3ves',c:'Lenf, kan, akciğer'},
 '★ Vebada <b>laboratuvar doğrulaması beklenmeden</b> tedaviye başlanır.']},
{t:'Klebsiella, Proteus ve diğer fırsatçılar',pg:'slayt 18–20',tag:'cok',odak:1,akis:[
 'Bunlar güçlü konağa pek dokunmaz; kateter, ventilatör ya da zayıf bağışıklık bekler.',
 '★ <i>Klebsiella</i>: <b>hareketsiz, kapsüllü</b>. Sepsis, pnömoni, idrar yolu ve yumuşak doku enfeksiyonu yapar.',
 '{h} ★ <i>Proteus</i> bol <b>üreaz</b> yapar; üreyi amonyağa çevirir, idrar alkali olur ve <b>böbrek taşı</b> oluşur.{s} <i>P. mirabilis</i> kateterde kristal birikimiyle tıkanma da yapar.',
 '<i>Enterobacter, Citrobacter, Morganella, Serratia, Providencia</i> hastanede yatan ve bağışıklığı baskılanmış kişilerde görülür.']},
{t:'Örnek ve tanı',pg:'slayt 21–22',tag:'cok',akis:[
 'Doğru soru “hangi test?” değil, önce “<b>enfeksiyon nerede?</b>” sorusudur. İdrar yolundan idrar, menenjitten BOS, gastroenteritten dışkı, tifodan kan alınır.',
 'Üreyen bakterinin adını <b>biyokimyasal testler (IMViC)</b> ya da <b>MALDI-TOF</b> (protein profili) koyar. Shiga toksini genini arayan <b>moleküler test</b>, O157 dışındaki STEC’i de yakalar.']},
{t:'Antibiyogram, direnç ve korunma',pg:'slayt 23–27',tag:'sinav',akis:[
 'Antibiyogramda harf, tedavinin başarı ihtimalini söyler.',
 {f:'e3sir',c:'S standart doz, I artmış maruziyet, R dirençli'},
 '★ <b>I “az duyarlı” değil, doğru dozla duyarlıdır.</b>',
 {f:'e3dir',c:'Enzimin adı, sık yapanın adıyla ezberlenir'},
 '★ <b>GSBL</b> penisilin ve sefalosporinleri etkisiz kılar. Dünya genelinde kan enfeksiyonlarında 3. kuşak sefalosporin direnci <i>K. pneumoniae</i>’de <i>E. coli</i>’den yüksektir (%55’e karşı %40 üstü).',
 'Karbapeneme dirençli bakteri saptanınca ekip bilgilendirilir ve <b>temas önlemi</b> alınır. Gıdada kural: el yıka, çiğ ile pişmişi ayır, iyi pişir, oda sıcaklığında bekletme, güvenli su kullan.']}
];
const q=[
['Enterobacterales üyelerinin ortak özelliği hangisidir?','Fakültatif anaerop, sporsuz Gram negatif basil','Zorunlu anaerop, sporlu Gram pozitif basil','Mikroaerofil, kıvrık Gram negatif basil','Zorunlu aerop, sporsuz Gram negatif kok','Fakültatif anaerop, sporlu Gram pozitif kok'],
['Somatik antijen hangisidir?','O antijeni','H antijeni','K antijeni','Lipit A','Fimbria'],
['H antijeni bakterinin hangi yapısına aittir?','Kamçı','Kapsül','Dış zar polisakkariti','Pilus','Ribozom'],
['LPS’nin endotoksin aktivitesinden sorumlu bölümü hangisidir?','Lipit A','O polisakkariti','Kor bölgesi','K antijeni','Siderofor'],
['Bakterinin konaktan demir almasını sağlayan molekül hangisidir?','Siderofor','Lipit A','Porin','Üreaz','Fimbria'],
['Kapsülün virülanstaki temel katkısı hangisidir?','Fagositozdan koruma','Hareket sağlama','Üreyi parçalama','Toksin salgılama','Spor oluşturma'],
['Seyahat ishaliyle ilişkili E. coli grubu hangisidir?','ETEC','EPEC','EIEC','STEC','DAEC'],
['Shigella gibi kolon mukozasına girerek dizanteri benzeri tablo yapan grup hangisidir?','EIEC','ETEC','EPEC','EAEC','DAEC'],
['Özellikle bebeklerde sulu ishal yapan E. coli grubu hangisidir?','EPEC','STEC','EIEC','EAEC','UPEC'],
['Kanlı ishal ve HÜS ile ilişkili E. coli grubu hangisidir?','STEC','ETEC','EPEC','EAEC','DAEC'],
['Hangisi hemolitik üremik sendromun üç bulgusundan biridir?','Trombosit düşüklüğü','Lökosit düşüklüğü','Hipoglisemi','Karaciğer yetmezliği','Trombosit yüksekliği'],
['STEC enfeksiyonunda tedavinin temeli nedir?','Sıvı ve elektrolit desteği','Geniş spektrumlu antibiyotik','Bağırsak hareketini yavaşlatan ilaç','Kortikosteroid','Antitoksin serumu'],
['Yenidoğan menenjiti yapan E. coli suşlarında sık bulunan yapı hangisidir?','K1 kapsülü','P fimbria','Shiga toksini','ST toksini','Vi antijeni'],
['Asemptomatik bakteriüride hangi durumda tedavi önerilir?','Gebelikte','Sağlıklı genç kadında','Kateterli her hastada','İleri yaşta','Diyabetli her hastada'],
['Bağırsak boşken bile dışkılama isteğinin sürmesine ne denir?','Tenesmus','Bubo','Melena','Dizüri','Steatore'],
['Kanlı ishalde hangi ilaç grubundan kaçınılır?','Bağırsak hareketini yavaşlatanlar','Oral sıvı ve elektrolitler','Ateş düşürücüler','Çinko preparatları','Vitamin destekleri'],
['Tifo şüphesinde öncelikli örnek hangisidir?','Kan kültürü','Boğaz kültürü','İdrar kültürü','Balgam kültürü','Widal serumu'],
['Tifo dışı salmonellozun çoğu hastadaki tedavisi hangisidir?','Sıvı desteği','Uzun süreli antibiyotik','Cerrahi drenaj','Antitoksin','Bağışıklık baskılayıcı'],
['Salmonella salgınlarında başta gelen gıda hangisidir?','Yumurta','Bal','Konserve sebze','Kuru baklagil','Zeytin'],
['Mezenter lenfadenit yaparak apandisiti taklit eden bakteri hangisidir?','Yersinia enterocolitica','Yersinia pestis','Shigella sonnei','Klebsiella pneumoniae','Proteus mirabilis'],
['Ağrılı ve büyümüş lenf düğümleriyle giden veba biçimi hangisidir?','Bubonik','Septisemik','Pnömonik','Kutanöz','Meningeal'],
['Veba şüphesinde doğru yaklaşım hangisidir?','Doğrulamayı beklemeden tedavi','Kültür sonucunu beklemek','Yalnız destek tedavisi','Ayaktan izlem','Önce serolojiyi tekrarlamak'],
['Hangisi hareketsizdir?','Klebsiella pneumoniae','Escherichia coli','Proteus mirabilis','Enterobacter cloacae','Serratia marcescens'],
['Üreaz yaparak böbrek taşına yol açan bakteri hangisidir?','Proteus mirabilis','Escherichia coli','Shigella sonnei','Salmonella Typhi','Yersinia pestis'],
['EUCAST’ta I kategorisi ne anlama gelir?','Artmış maruziyette duyarlı','Standart dozda duyarlı','Dirençli','Sonuç geçersiz','Test tekrarlanmalı'],
['GSBL enzimleri hangi ilaçları etkisiz kılar?','Penisilin ve sefalosporinleri','Aminoglikozid ve makrolidleri','Kinolon ve tetrasiklinleri','Glikopeptidleri','Polimiksinleri'],
['İndüklenebilir AmpC üretimiyle bilinen tür hangisidir?','Enterobacter cloacae','Shigella flexneri','Salmonella Typhi','Yersinia pestis','Escherichia coli'],
['Karbapeneme dirençli Enterobacterales saptanan hastada hangi önlem alınır?','Temas önlemi','Damlacık önlemi','Solunum önlemi','Koruyucu izolasyon','Önlem gerekmez'],
['Enterobacter aerogenes’in güncel adı hangisidir?','Klebsiella aerogenes','Cronobacter sakazakii','Pantoea agglomerans','Enterobacter cloacae','Citrobacter koseri'],
['O157 dışındaki STEC’i yakalamaya yardımcı olan test hangisidir?','Shiga toksini gen testi','İndol testi','Widal testi','Oksidaz testi','Üreaz testi']
];
const tm=[['Peritrik kirpik','Bakterinin bütün çevresini saran kamçılar.'],['Lipit A','LPS’nin endotoksin etkisi yapan bölümü.'],['Siderofor','Demiri bağlayıp bakteriye taşıyan molekül.'],['ETEC','Seyahat ishali yapan, enterotoksin salgılayan E. coli.'],['EIEC','Kolon mukozasına giren, dizanteri benzeri tablo yapan E. coli.'],['STEC','Shiga toksini üreten, kanlı ishal ve HÜS yapan E. coli.'],['HÜS','Hemolitik anemi, trombosit düşüklüğü ve akut böbrek hasarı birlikteliği.'],['Asemptomatik bakteriüri','Belirti yokken idrarda bakteri saptanması.'],['Tenesmus','Bağırsak boşken de süren dışkılama isteği.'],['Bubo','Vebada büyüyen ağrılı lenf düğümü.'],['GSBL','Penisilin ve sefalosporinleri parçalayan genişlemiş spektrumlu beta-laktamaz.'],['CRE','Karbapeneme dirençli Enterobacterales.']];
module.exports={id:'m-enterik',tab:'M2. Enterobacterales',grp:'Mikrobiyoloji',title:'M2. Enterik Bakteriler ve Enterobacterales',date:'Prof. Dr. Mustafa Altındiş',S,secs,q,tm};
