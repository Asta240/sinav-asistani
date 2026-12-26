const {kutu,dikey,karsi}=require('./ortak.js');
const S={
 p3ada:kutu('Langerhans adacığı','hücre → hormon','--A',[['A (α) %20-25','glukagon'],['B (β) %50-60','insülin + amilin'],['D (δ) %10','somatostatin'],['F','pankreatik polipeptit']]),
 p3rec:dikey('İnsülin hücreye ne söyler?','reseptörün kendisi enzimdir','--E',['İnsülin α alt birimine bağlanır','β alt birimindeki tirozin kinaz açılır','IRS ve enzimler fosforillenir','GLUT4 zara taşınır, sentezler başlar']),
 p3glu:kutu('Glukoz kapıları','hangi doku, hangi kapı','--D',[['GLUT 1','beyin, eritrosit, plasenta'],['GLUT 2','karaciğer, β hücresi, bağırsak, böbrek'],['GLUT 3','beyin, böbrek, plasenta'],['GLUT 4','kas, kalp, yağ: insüline bağlı'],['GLUT 5','ince bağırsak, böbrek']]),
 p3org:karsi('İnsülin: üç dokuda tek amaç','depola, yıkma','--G',['Artar','Azalır'],[['Karaciğer','glikojen, yağ','glikoneogenez, keton'],['Kas','glikojen, protein','protein yıkımı'],['Yağ dokusu','trigliserit, LPL','hormon duyarlı lipaz']]),
 p3bet:dikey('β hücresi şekeri nasıl fark eder?','glukozdan insüline','--A',['Glukoz GLUT2 ile girer','Glikokinaz (hız kısıtlayıcı)','ATP artar, K⁺ kanalı kapanır','Depolarizasyon, Ca²⁺ kanalı açılır','Ca²⁺ girer, insülin salınır']),
 p3sal:karsi('Salgıyı ne artırır, ne azaltır?','ikisinde de amino asit artırır','--M',['İnsülin','Glukagon'],[['Glukoz','artırır','azaltır'],['Amino asit','artırır','artırır'],['β-adrenerjik','artırır','artırır'],['α-adrenerjik','azaltır','azaltır'],['Somatostatin','azaltır','azaltır']]),
 p3kar:karsi('Glikojeni nerede yıkar?','ikisi de şekeri yükseltir','--D',['Glukagon','Epinefrin'],[['Karaciğer','evet','evet'],['Kas','hayır','evet'],['Devreye giriş','uzun süreli denge','akut durum']]),
 p3dm:karsi('İki diyabet','biri üretemez, öteki duyamaz','--E',['Tip 1','Tip 2'],[['Sorun','β hücresi yıkımı','insülin direnci'],['İnsülin','yok ya da çok az','başta yüksek'],['Kişi','çocuk, genç','kilolu erişkin'],['Sıklık','%5-10','çoğunluk'],['İnsülin tedavisi','şart','pek etkili değil']]),
 p3tani:kutu('Diyabet tanı sınırları','biri yeterli eşik','--M',[['HbA1c','≥ %6,5'],['Açlık glukozu','≥ 126 mg/dl'],['OGTT 2. saat','≥ 200 mg/dl'],['Semptom + anlık glukoz','≥ 200 mg/dl']]),
 p3ket:dikey('İnsülin yoksa','şeker bol, hücre aç','--D',['Glukoz hücreye giremez','Lipoliz artar, keton oluşur','İdrara çıkan glukoz suyu sürükler','Dehidratasyon + asidoz'])
};
const secs=[
{t:'Adacıkta kim ne salgılar?',pg:'slayt 2–5',tag:'sinav',odak:1,akis:[
 'Pankreas iki iş görür: asinüsler sindirim enzimi (ekzokrin), <b>Langerhans adacıkları</b> hormon (endokrin) yapar. Dört hormon birbirine komşu hücrelerden çıkar, böylece birbirlerini anında ayarlarlar.',
 {f:'p3ada',c:'En kalabalık hücre en çok lazım olan hormonu yapar'},
 '{h} ★ <mark>α glukagon</mark>, <mark>β insülin</mark>, <mark>δ somatostatin</mark>, <mark>F hücreleri pankreatik polipeptit</mark> salgılar.',
 '★ β hücresinden insülinle birlikte <b>amilin</b> de salınır. “Beta hücresinden hangisi salınır?” sorusunda insülin şıklarda yoksa cevap amilindir.{s}',
 'Doğumda α hücreleri daha fazla, adacık sayısı daha azdır.']},
{t:'İnsülinin kısa hayatı',pg:'slayt 10–12',tag:'cok',akis:[
 'Kan şekeri dakikalar içinde değişir; onu ayarlayan hormon da hızlı gelip hızlı gitmelidir. Bu yüzden insülin çabuk salgılanır, çabuk yıkılır: <b>yarı ömrü yaklaşık 6 dakikadır</b>.{s}',
 '★ <mark>Preprohormon</mark> olarak sentezlenir.{s} Reseptöre bağlanmayan kısmı <mark>insülinaz</mark> enzimiyle <mark>başlıca karaciğerde</mark>, <mark>ayrıca böbrek ve kasta</mark> yıkılır.{s}',
 'İki tür etkisi vardır: <mark>DNA sentezi ve hücre bölünmesiyle büyütür</mark>; <mark>karbonhidrat, yağ ve proteini depolatır</mark>. ★ Başlıca hedefleri <b>kas, karaciğer ve yağ dokusudur</b>. <b>Beyin hedef değildir</b>; “başlıca hedef karaciğer ve beyindir” yanlış şık olarak üç yıl soruldu.{s}']},
{t:'Reseptör ve glukoz kapıları',pg:'slayt 13–16',tag:'cok',akis:[
 'İnsülin hücreye girmez, kapıyı çalar. ★ Reseptörünün iç yüzü <b>tirozin kinazdır</b>, yani reseptörün kendisi enzimdir.{s}',
 {f:'p3rec',c:'Dışarıda bağlanma, içeride fosforilasyon'},
 'Glukoz zardan kendi geçemez, taşıyıcı ister. İnsülinin yaptığı, uygun hücrelerde taşıyıcıyı zara göndermektir. <mark>Vücut hücrelerinin yaklaşık %80’inin glukoz geçirgenliği</mark> saniyeler içinde artar.',
 {f:'p3glu',c:'İnsülinin emriyle zara çıkan tek kapı GLUT4'},
 '★ <b>GLUT4</b> insüline bağlıdır; <b>GLUT2</b> düşük afiniteli, yüksek kapasitelidir ve β hücresinde <b>glukoz algılayıcısı</b> gibi çalışır.']},
{t:'Kim insülinsiz de glukoz alır?',pg:'slayt 17–19',tag:'sinav',odak:1,akis:[
 'Bazı dokular açlıkta bile glukozsuz kalamaz, bazıları da şekeri ölçmek için kapısını açık tutar. Bunlar insülini beklemez.',
 '{h} ★ <mark>Eritrosit, beyin, böbrek tübülü, bağırsak epiteli ve β hücresi</mark> glukozu <b>insülinden bağımsız</b> alır.',
 'Kas ve yağ dokusunda glukoz girişi insülinle olur. ★ <mark>Dinlenen kasın ana yakıtı yağ asitleridir</mark>; <mark>glukoz tutulumunu insülin artırır</mark>. İki dönemde glukoza döner: yemek sonrası (insülinle) ve <b>orta-ağır egzersizde</b> (GLUT4 kasılmayla da zara çıkar).',
 'İnsülin yalnız glukozu değil, <mark>amino asit, potasyum ve fosfatı</mark> da hücreye sokar. Bu yüzden kanda potasyumu düşürür.']},
{t:'Karaciğer: şekerin bankası',pg:'slayt 20–22',tag:'cok',odak:1,akis:[
 'Yemekten sonra kana geçen glukozun <b>%60’ını karaciğer tutar</b> ve glikojen yapar. {h} Karaciğere giriş kapısı insüline bağlı değildir; insülin burada kapıyı değil, <b>içerideki enzimleri</b> değiştirir.',
 '★ <b>Glikokinaz ve glikojen sentetaz açılır, fosfataz kapanır.</b> Glikokinaz glukozu fosforlayınca glukoz hücrede hapsolur, giriş sürer. <mark>Öğün arasında insülin düşer, fosforilaz ve fosfataz açılır, glukoz kana verilir.</mark>',
 '<mark>Glikojen %6’yı geçince sentezi durur</mark>; insülin sürüyorsa <mark>fazla glukoz yağa çevrilir</mark>. Karaciğer bu yüzden <mark>başlıca yağ sentez yeridir</mark>.',
 'İnsülin karaciğerde <mark>glikoneogenezi</mark> ve <mark>keton yapımını</mark> azaltır; şeker varken yenisini yapmak gereksizdir.']},
{t:'Yağ ve protein: depola, yıkma',pg:'slayt 23–28',tag:'sinav',odak:1,akis:[
 'İnsülin iki farklı lipazı ters yönde yönetir; mantığı yerlerinden çıkar. Damardaki lipaz yağı <b>içeri</b> almak için, hücredeki lipaz <b>dışarı</b> vermek için çalışır.',
 '{h} ★ <mark>Kapillerdeki lipoprotein lipazı aktive eder</mark>, <mark>hücre içindeki hormona duyarlı lipazı inhibe eder</mark>.',
 {f:'p3org',c:'Her dokuda yapım artar, yıkım azalır'},
 'Proteinde de aynı amaç vardır: <mark>amino asitleri hücreye taşır</mark>, <mark>protein sentezini hızlandırır</mark>, {h} <mark>kasta protein yıkımını engeller</mark> ve <mark>amino asitten glikoneogenezi azaltır</mark>.',
 'Eksikliği tersini yapar: <mark>protein yıkımı ve plazma amino asidi artar</mark>, <mark>kolesterol ve fosfolipid yükselir</mark>, <mark>ketozis ve asidoz</mark> gelişir. <mark>Büyüme hormonunun etkisi de azalır.</mark>']},
{t:'İnsülin nasıl salınır?',pg:'slayt 29–32',tag:'sinav',odak:1,akis:[
 'β hücresi şekeri “tadarak” ölçer: ne kadar glukoz girerse o kadar ATP oluşur, ATP de salgı düğmesine basar.',
 {f:'p3bet',c:'ATP artışı K⁺ kapısını kapatır, Ca²⁺ kapısını açar'},
 '{h} ★ Kapı <b>GLUT2’dir</b>, glukoza duyarlıdır ve salgıyı başlatır. Hız kısıtlayıcı basamak <b>glikokinazdır</b>. {h} Son tetik <b>Ca²⁺ girişidir</b>.',
 'Glukoz dışında <mark>amino asitler, ketoasitler, sindirim hormonları (gastrin, sekretin, GIP, CCK), parasempatik uyarı, β-adrenerjik uyarı, glukagon, GH ve kortizol</mark> de artırır. Sülfonilüre ilaçları da salgılatır.',
 'Azaltanlar: glukozun düşmesi, <b>somatostatin</b>, <b>α-adrenerjik uyarı</b> ve leptin.']},
{t:'Glukagon: açlığın hormonu',pg:'slayt 34–38',tag:'cok',akis:[
 'Yemek arasında beyin aç kalmasın diye biri depoyu açmalıdır. ★ Bu iş <mark>α hücresinden salınan</mark> glukagonundur; <mark>ağırlıkla karaciğerde</mark> çalışır ve <mark>glikojenoliz ile glikoneogenez</mark> yapar.',
 'Yağ dokusunda hormona duyarlı lipazı uyarır. Sonuçta <mark>hem kan glukozu hem yağ asitleri artar</mark>; keton yapımı da artar.',
 '<mark>cAMP ile çalışır</mark> ve her basamak bir öncekinden kat kat fazla ürün verir. Az glukagonun şekeri hızla yükseltmesi bu <b>çoğaltmadandır</b>.',
 {f:'p3sal',c:'Glukozda ayrılırlar, amino asitte birleşirler'},
 'Protein yemeği ikisini de artırır: insülin amino asidi hücreye sokarken şeker düşmesin diye glukagon dengeler. ★ <mark>β-adrenerjik ve parasempatik uyarı ikisini de artırır, α-adrenerjik uyarı baskılar.</mark>']},
{t:'Somatostatin: adanın freni',pg:'slayt 40–41',tag:'sinav',odak:1,akis:[
 '{h} Somatostatin, <mark>hipotalamustaki büyüme hormonu inhibe edici hormonla (GHIH)</mark> aynı moleküldür ve komşularını <b>baskılar</b>.',
 '★ <mark>Baskın etkisi insülin üzerinedir.</mark> Bu yüzden <mark>aşırı somatostatin salgılayan tümörlerde diyabet bulguları</mark> çıkar. İnsülin salgısını uyaran pek çok şey onu da uyarır; fren gazla birlikte basılır.']},
{t:'Şekeri yükselten diğer hormonlar',pg:'slayt 42–46',tag:'sinav',odak:1,akis:[
 'Hipoglisemi beyni tehdit eder; bu yüzden tek hormona güvenilmez. İnsülin tektir, karşısında dört hormon vardır: glukagon, epinefrin, kortizol, büyüme hormonu. Dördü de <b>glikoneogenez ve lipolizi</b> artırır.',
 {f:'p3kar',c:'Kas glikojenini yalnız epinefrin açar'},
 '{h} ★ <mark>Glukagon glikojeni yalnız karaciğerde, epinefrin hem karaciğerde hem kasta yıkar.</mark> <mark>Akutta sempatik sistem, uzun sürede glukagon öne çıkar.</mark>',
 '<b>Kortizol</b> açlıkta <mark>lipoliz ve glikoneogeneze izin veren (permisif)</mark> hormondur. <mark>Yokluğunda açlıkta beyni bozacak hipoglisemi olur; fazlası insülin yetmezliğine benzer.</mark>',
 '{h} <b>Büyüme hormonu</b> anti-insülindir: <mark>lipolize duyarlılığı ve karaciğerde glikoneogenezi artırır, insülinin glukoz aldırıcı etkisini azaltır</mark>.']},
{t:'Egzersiz, stres ve büyük resim',pg:'slayt 47–53',tag:'cok',akis:[
 'Egzersiz ve stres açlığa benzer: yakıt depodan çıkmalıdır. <mark>İnsülin düşer; glukagon, epinefrin, kortizol ve GH artar.</mark>',
 'Fark kastadır. Açlıkta kasın glukoz alımı azalır, <b>egzersizde ise insülin düşükken bile artar</b>. Kısa ve orta egzersizde kan şekeri pek değişmez, uzun egzersizde düşer.',
 'Streste <mark>artan protein yıkımından çıkan amino asitler</mark> olası yaralanmada doku tamirini hızlandırır.',
 '★ Özet: karaciğer tampondur, insülin ve glukagon günlük dengeyi kurar. <mark>Uzamış hipoglisemide kortizol ve GH enerjiyi glukozdan yağa çevirir.</mark>',
 'Şeker çok düşerse <mark>yalnız glukoz kullanan beyin, retina ve gonad germinal epiteli</mark> bozulur. Çok yükselirse <mark>dehidratasyon, idrarla glukoz ve elektrolit kaybı, doku hasarı</mark> olur.']},
{t:'Diyabet: tanı ve iki tip',pg:'slayt 54–62',tag:'sinav',akis:[
 'Diyabette şeker kanda birikir. Ya anahtar (insülin) yoktur ya da kilit (reseptör) çalışmaz.',
 {f:'p3dm',c:'Tip 1 üretemez, Tip 2 duyamaz'},
 '★ <b>Tip 1</b>: <mark>β hücresi harabiyeti</mark>, <mark>insülin hiç yok ya da çok az</mark>, <mark>insülin tedavisi şart</mark>. <b>Tip 2</b>: <mark>periferik dokular insüline duyarsızdır</mark>; başta hiperinsülinemi vardır, <mark>zamanla β hücresi dejenere olur</mark>.',
 {f:'p3tani',c:'126 açken, 200 tokken'},
 '★ Tanı eşikleri: <mark>HbA1c ≥ %6,5; açlık ≥ 126; OGTT 2. saat ≥ 200; semptomla anlık ≥ 200 mg/dl</mark>.',
 'Belirtiler zincirdir: glukoz idrara çıkar ve suyu sürükler (<mark>poliüri</mark>), <mark>dehidratasyon</mark> susatır (polidipsi), hücre aç kaldığı için kişi çok yer (polifaji) ama <mark>halsizdir</mark>.']},
{t:'Ketoasidoz, metabolik sendrom, hipoglisemi',pg:'slayt 63–67',tag:'cok',akis:[
 'Glukoz bol ama hücreye giremiyor: hücre kendini aç sanır ve açlık düzenine geçer.',
 {f:'p3ket',c:'Aşırı şeker + hücresel açlık'},
 '★ <mark>Glikoneogenez ve glikojenoliz sürer, lipoliz artar, ketozis gelişir.</mark> <mark>H⁺ birikir, asidoz ağırlaşır; asidoz da insülin duyarsızlığını artırır.</mark> <mark>Solunum havası aseton kokar.</mark> Azalan insülin freni yüzünden <mark>glukagon da yükselmiştir</mark>.',
 'Metabolik sendrom beş bulgudur: <mark>bel çevresinde yağlanma, insülin direnci, açlık hiperglisemisi, trigliserit artışı, hipertansiyon</mark>.',
 'Hipogliseminin iki nedeni vardır: <mark>insülin fazlalığı</mark> (insülinoma, fazla doz) ya da <mark>şekeri yükselten mekanizmada kusur</mark> (karaciğer hastalığı, glukagon ya da kortizol eksikliği). Önce sempatik bulgular gelir (açlık, çarpıntı, terleme, titreme), sonra beyin bulguları (konfüzyon, koma).']}
];
const q=[
['Beta hücrelerinden insülinle birlikte salınan hormon hangisidir?','Amilin','Glukagon','Somatostatin','Ghrelin','Leptin'],
['Glukagon hangi hücrelerden salgılanır?','Alfa','Beta','Delta','F hücreleri','Asinüs hücreleri'],
['İnsülin hangi biçimde sentezlenir?','Preprohormon','Steroid öncülü','Aktif monomer','Tirozin türevi','Glikolipid'],
['İnsülinin yıkımından başlıca sorumlu enzim ve organ hangisidir?','İnsülinaz, karaciğer','Tripsin, pankreas','Lipaz, yağ dokusu','Peptidaz, akciğer','Glikokinaz, kas'],
['İnsülin reseptörünün hücre içi etkinliği hangisidir?','Tirozin kinaz','Adenilat siklaz','Guanilat siklaz','İyon kanalı','Fosfolipaz A2'],
['Hangisi insülinin başlıca hedef dokularından değildir?','Beyin','Karaciğer','İskelet kası','Yağ dokusu','Kalp kası'],
['İnsülinle zara taşınan glukoz taşıyıcısı hangisidir?','GLUT4','GLUT1','GLUT2','GLUT3','GLUT5'],
['Beta hücresinde glukoz algılayıcısı gibi çalışan taşıyıcı hangisidir?','GLUT2','GLUT1','GLUT3','GLUT4','GLUT5'],
['Hangisine glukoz girişi insüline bağımlıdır?','Yağ hücresi','Eritrosit','Bağırsak epiteli','Böbrek tübülü','Beta hücresi'],
['Beta hücresinde glukoz metabolizmasının hız kısıtlayıcı basamağı hangisidir?','Glikokinaz','Lipoprotein lipaz','Glikojen sentetaz','Fosforilaz','İnsülinaz'],
['Beta hücresinde ATP artışı ilk olarak ne yapar?','K⁺ kanalını kapatır','Ca²⁺ kanalını kapatır','Na⁺ kanalını kapatır','GLUT4’ü zara taşır','Adenilat siklazı durdurur'],
['İnsülin veziküllerinin boşalmasını doğrudan tetikleyen iyon hangisidir?','Ca²⁺','Na⁺','K⁺','Cl⁻','Mg²⁺'],
['İnsülin karaciğerde hangisini inhibe eder?','Fosfatazı','Glikokinazı','Glikojen sentetazı','Yağ asidi sentezini','Protein sentezini'],
['İnsülinin lipazlar üzerindeki etkisi hangisidir?','LPL artar, hormona duyarlı lipaz azalır','LPL azalır, hormona duyarlı lipaz artar','İkisi de artar','İkisi de azalır','İkisi de değişmez'],
['İnsülin hangisinin hücreye girişini artırarak plazma düzeyini düşürür?','Potasyum','Sodyum','Üre','Bilirubin','Kreatinin'],
['Dinlenim halindeki kasın birincil yakıtı hangisidir?','Yağ asitleri','Glukoz','Keton cisimleri','Amino asitler','Laktat'],
['Hangisi hem insülin hem glukagon salgısını artırır?','Amino asitler','Glukoz','Somatostatin','Alfa-adrenerjik uyarı','Yüksek keton düzeyi'],
['Alfa-adrenerjik uyarının insülin salgısına etkisi nedir?','Azaltır','Artırır','Etkilemez','Önce azaltır sonra artırır','Yalnız gece artırır'],
['Glukagonun hedef hücredeki ikinci habercisi hangisidir?','cAMP','cGMP','IP3','Diaçilgliserol','Nitrik oksit'],
['Glukagon glikojeni nerede yıkar?','Yalnız karaciğerde','Yalnız kasta','Karaciğer ve kasta','Kalp kasında','Böbrek ve beyinde'],
['Kas glikojenini de yıkan karşı düzenleyici hormon hangisidir?','Epinefrin','Glukagon','Kortizol','Büyüme hormonu','Somatostatin'],
['Somatostatin salgılayan tümörde diyabet bulguları neden görülür?','İnsülin salgısı baskılandığı için','Glukagon salgısı arttığı için','Kortizol salgısı arttığı için','Karaciğer glikojeni bittiği için','Alfa hücreleri çoğaldığı için'],
['Kortizolün açlıktaki lipoliz ve glikoneogeneze etkisi nasıl adlandırılır?','Permisif','Antagonist','Otokrin','Yarışmalı','Kooperatif'],
['Uzamış hipoglisemide enerji dengesini yağa çeviren hormonlar hangileridir?','Kortizol ve büyüme hormonu','İnsülin ve amilin','Somatostatin ve leptin','Sekretin ve gastrin','Tiroksin ve kalsitonin'],
['Egzersiz sırasında hangisi azalır?','İnsülin salgısı','Glukagon salgısı','Kas glukoz alımı','Lipoliz','Sempatik aktivite'],
['Tip 1 diyabetin temel nedeni nedir?','Beta hücre harabiyeti','Periferik insülin direnci','Glukagon eksikliği','Aşırı somatostatin','İnsülinaz eksikliği'],
['Tip 2 diyabetin erken döneminde beklenen bulgu hangisidir?','Hiperinsülinemi','İnsülin yokluğu','Hipoglisemi','Glukagon yokluğu','Kilo kaybı'],
['Açlık plazma glukozu için diyabet tanı sınırı kaçtır?','126 mg/dl','100 mg/dl','110 mg/dl','140 mg/dl','200 mg/dl'],
['Diyabette poliürinin nedeni nedir?','Glukozun ozmotik diürez yapması','ADH salgısının artması','GFR’nin sıfırlanması','Aldosteronun artması','Mesane kasının zayıflaması'],
['Hangisi metabolik sendromun bulgularından değildir?','Hipotansiyon','İnsülin direnci','Açlık hiperglisemisi','Trigliserit artışı','Bel çevresinde yağlanma']
];
const tm=[['Langerhans adacığı','Pankreasın hormon salgılayan hücre kümeleri.'],['Amilin','β hücresinden insülinle birlikte salınan hormon.'],['İnsülinaz','İnsülini yıkan enzim.'],['GLUT4','İnsülinle zara taşınan, kas ve yağ dokusunun glukoz taşıyıcısı.'],['GLUT2','Karaciğer ve β hücresindeki, düşük afiniteli yüksek kapasiteli taşıyıcı.'],['Lipoprotein lipaz (LPL)','Kapiller duvarında yağı dokuya alan, insülinin aktive ettiği enzim.'],['Hormona duyarlı lipaz','Yağ hücresinde depo yağı yıkan, insülinin inhibe ettiği enzim.'],['Permisif etki','Bir hormonun, başka hormonun iş görmesine zemin hazırlaması.'],['Diyabetojenik hormonlar','Şekeri yükselten glukagon, epinefrin, kortizol ve büyüme hormonu.'],['OGTT','75 g glukoz içirilip 2. saatte şekerin ölçüldüğü test.'],['İnsülinoma','İnsülin salgılayan, hipoglisemi yapan tümör.']];
module.exports={id:'f-pankreas',tab:'F2. Pankreas',grp:'Fizyoloji',title:'F2. Pankreas ve Endokrin Fizyolojisi',date:'Fizyoloji',S,secs,q,tm};
