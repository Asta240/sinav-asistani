const {kutu,dikey,karsi,bas}=require('./ortak.js');
const K=(x,y,w,t,c)=>`<rect x="${x}" y="${y}" width="${w}" height="30" rx="9" style="fill:var(--bg);stroke:var(--line)"/><text x="${x+w/2}" y="${y+20}" text-anchor="middle" font-size="12.5" font-weight="800" style="fill:var(${c})">${t}</text>`;
const S={
 t3sen:dikey('Hormonun yapım bandı','iyottan T4’e dört adım','--A',['1 İyot tutulması (pompa)','2 Oksidasyon: iyodür → iyot','3 İyodinasyon: MİT ve DİT','4 Kenetlenme: T3 ve T4','Kolloidde depolanır']),
 t3ken:kutu('Kenetlenme hesabı','iyot sayılarını topla','--E',[['MİT (1) + DİT (2)','T3'],['DİT (2) + DİT (2)','T4'],['Salgının %93’ü','T4'],['Salgının %7’si','T3']]),
 t3sal:dikey('Depodan kana','ihtiyaç olunca','--D',['Tiroglobulin hücre içine alınır','Lizozom proteazları parçalar','T3 ve T4 → difüzyonla kana','MİT ve DİT → deiyodinaz → iyodür','İyodür yeniden kullanılır']),
 t3eks:`<svg viewBox="0 0 400 236"><text x="200" y="20" text-anchor="middle" font-size="14" font-weight="800" style="fill:var(--M)">Hipotalamus – hipofiz – tiroid</text><text x="200" y="38" text-anchor="middle" font-size="11" class="m">yukarıdan emir, aşağıdan fren</text>${K(130,52,140,'Hipotalamus','--M')}${K(130,114,140,'Ön hipofiz','--M')}${K(130,176,140,'Tiroid','--M')}<path d="M200 84v26m-5 -7l5 7l5 -7M200 146v26m-5 -7l5 7l5 -7" fill="none" stroke-width="2.5" style="stroke:var(--G)"/><text x="210" y="102" font-size="12" font-weight="800" style="fill:var(--G)">TRH</text><text x="210" y="164" font-size="12" font-weight="800" style="fill:var(--G)">TSH</text><path d="M270 191H350V67H278M350 129H278" fill="none" stroke-width="2.5" stroke-dasharray="5 4" style="stroke:var(--D)"/><path d="M283 62l-7 5l7 5M283 124l-7 5l7 5" fill="none" stroke-width="2.5" style="stroke:var(--D)"/><text x="344" y="212" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--D)">T3, T4 frenler</text><text x="12" y="102" font-size="11.5">haberci: fosfolipaz C</text><text x="12" y="164" font-size="11.5">haberci: cAMP</text><text x="200" y="228" text-anchor="middle" font-size="11.5" class="m">asıl fren hipofizde, hipotalamustaki zayıf</text></svg>`,
 t3ant:kutu('Antitiroid maddeler nereyi kapatır?','yapım bandındaki yerine göre','--D',[['Tiyosiyanat, perklorat, nitrat','iyot pompası'],['Propiltiyourasil, metimazol','peroksidaz, kenetlenme'],['Çok yüksek iyot','sentez ve salınım']]),
 t3met:kutu('Hızlanan vücut','hepsi aynı yöne: artış','--A',[['Mitokondri','sayı, büyüklük, yüzey ↑'],['Na-K ATPaz','aktif taşıma ↑'],['Karbonhidrat','alım, glikoliz, glikoneogenez ↑'],['Protein','sentez ↑ ve yıkım ↑'],['Isı','üretim ve kayıp ↑, kilo ↓']]),
 t3tsi:dikey('Basedow-Graves zinciri','TSH düşük, tiroid yine de çalışır','--D',['Tiroide karşı otoimmünite','TSI antikoru TSH reseptörüne bağlanır','cAMP sürekli açık (12 saat)','T3 ve T4 çok artar','TSH baskılanır, sıfıra yaklaşır']),
 t3hh:karsi('Hızlı ve yavaş tiroid','aynı sistemlerin iki ucu','--E',['Hipertiroidi','Hipotiroidi'],[['Metabolizma','artar','azalır'],['Kalp hızı','taşikardi','bradikardi'],['Isı','sıcağa dayanıksız','soğuğa dayanıksız'],['Deri','ılık, yumuşak','kuru, sarımsı'],['Bağırsak','sık ishal','kabızlık'],['Göz','egzoftalmi','göz kapağı ödemi']])
};
const secs=[
{t:'Bez ve iki hücresi',pg:'slayt 2–7',tag:'mantik',akis:[
 'Tiroid, hormonunu hücrede değil <b>hücrelerin çevrelediği bir havuzda</b> saklayan bezdir. Havuzun duvarı <mark>foliküler hücreler</mark>, içindeki sıvı <b>kolloiddir</b>.',
 'Bir yüzü kolloide, öteki yüzü kana bakan hücrenin iki ucu farklı çalışmak zorundadır. ★ Bu yüzden endokrin hücreler içinde <b>polarite gösteren tiroid folikül hücresidir</b>; dört yılın dördünde de soruldu.{s} Duvarın epiteli kübiktir.',
 '★ <mark>Foliküler hücreler tiroid hormonlarını</mark> yapar. Aralarındaki <mark>parafoliküler (C) hücreler kalsitonin</mark> salgılar; kalsitonin kalsiyum metabolizmasıyla ilgilidir, tiroid hormonu sayılmaz.',
 'Bez sternohyoid kasın altında, C5–T1 hizasındadır. Salgının <b>%93’ü T4, %7’si T3’tür</b>.']},
{t:'Birinci adım: iyodu içeri almak',pg:'slayt 8–9',tag:'cok',odak:1,akis:[
 'Hormonun hammaddesi iyottur ama kanda azdır; hücre onu beklemez, pompayla çeker. ★ Sentezin <b>ilk basamağı</b> bu yüzden <mark>iyot tutulmasıdır (uptake)</mark>: iyodun kandan beze taşınması.{s}',
 {f:'t3sen',c:'Sırayı bil: tut, oksitle, bağla, kenetle'},
 'Pompa ne kadar çalışacağına <mark>ekstrasellüler sıvıdaki iyoda bakarak</mark> karar verir. {h} <b>İyot azsa pompa aktive olur, iyot çoksa inhibe olur.</b> Yüksek iyodun bezi baskılamasına <b>Wolff-Chaikoff etkisi</b> denir.']},
{t:'Oksidasyon ve iyodinasyon',pg:'slayt 10–14',tag:'cok',akis:[
 'İyodür tek başına tirozine bağlanamaz, önce etkinleşmelidir. ★ <mark>Tirozinle direkt birleşebilen okside iyoda</mark> dönüşür. İşi <b>H₂O₂</b> varlığında <b>peroksidaz</b> enzimi yapar.',
 'Bu tek enzim olmadan hiçbir şey yürümez: doğuştan yoksa ya da ilaçla kapatılırsa hormon yapılamaz. <mark>Tiyoüre ve imidazol türevi ilaçlar</mark> tam bu basamağı durdurur.',
 'Etkin iyot, <mark>tiroglobulin molekülündeki tirozine bağlanır</mark>. Buna iyodinasyon ya da <mark>organifikasyon</mark> denir. Bir iyot takılırsa <mark>MİT</mark>, iki iyot takılırsa <mark>DİT</mark> oluşur.',
 'Sentez basamaklarında <b>liyaz tepkimesi yoktur</b>; soru, iyot tutulması, oksidasyon, iyodinasyon ve kenetlenmenin arasına bunu ekleyerek geldi.{s}']},
{t:'Kenetlenme ve depolama',pg:'slayt 15–17',tag:'sinav',odak:1,akis:[
 'Kenetlenme basit bir toplamadır: hormonun adındaki sayı, taşıdığı iyot sayısıdır.',
 {f:'t3ken',c:'1 + 2 = T3, 2 + 2 = T4'},
 '{h} ★ <mark>1 mol MİT + 1 mol DİT = T3</mark>; <mark>2 mol DİT = T4</mark>.',
 'Bütün bunlar tiroglobulinin üzerinde olur. Hazır hormon tiroglobuline takılı halde foliküle verilir ve <b>kolloidde depolanır</b>. Bu kadar büyük bir hücre dışı depo diğer endokrin bezlerde yoktur; “hangi bez salgısını depolar?” sorusunun cevabı tiroiddir.{s}']},
{t:'Salgılanma ve iyodun geri kazanılması',pg:'slayt 18–20',tag:'cok',odak:1,akis:[
 'Hormon tiroglobuline bağlıyken kana geçemez, önce koparılmalıdır. Tiroglobulin <mark>folikül hücresinin içine alınır</mark>, <mark>lizozom proteazları</mark> onu parçalar, serbest kalan T3 ve T4 <mark>kapillerlere basit difüzyonla</mark> geçer.',
 {f:'t3sal',c:'Hormon kana, artan iyot geri depoya'},
 '{h} <b>MİT ve DİT’in hepsi birleşmez</b>, yani hepsi hormon olmaz. {h} Artanları <b>deiyodinaz</b> parçalar; çıkan iyodür <b>yeniden hormon sentezinde</b> kullanılır. Bez iyodu bu yüzden boşa harcamaz.']},
{t:'Kanda taşınma',pg:'slayt 21',tag:'sinav',akis:[
 'Tiroid hormonu yağda çözünür, kanda serbest gezemez; bir taşıyıcıya biner. Üç taşıyıcı vardır.',
 '★ Çoğunu (<mark>%70</mark>) <mark>tiroksin bağlayan globulin</mark> taşır. Kalanını <mark>tiroksin bağlayan prealbumin</mark> ve <mark>serum albumin</mark> paylaşır.']},
{t:'TSH tiroide ne yaptırır?',pg:'slayt 22–23',tag:'sinav',odak:1,akis:[
 'TSH bezin gaz pedalıdır: yapım bandının <b>her basamağını</b> hızlandırır, uzun sürerse bezi de büyütür.',
 '★ En hızlı etkisi hazır depoyu açmaktır: <mark>tiroglobulinin proteolizini artırır</mark>, hormon kana çıkar. Ayrıca <mark>iyot pompasını aktive eder</mark>, <mark>iyodinasyonu artırır</mark>, <mark>hücrelerin sayısını, büyüklüğünü ve salgı aktivitesini</mark> yükseltir.',
 'Çalışan hücre uzar: TSH ile hücre <b>kübikten silindiriğe</b> döner. Sınavda tersi yazılıp yanlış şık olarak soruldu.{s}',
 '{h} TSH’nın ikinci habercisi <b>cAMP’dir</b> (TSH → cAMP → yanıt). Hoca “hangisinin ikinci habercisi ne?” ayrımını işaret etti.']},
{t:'TRH ve geri bildirim',pg:'slayt 24–26, 32–34',tag:'sinav',odak:1,akis:[
 'Metabolizma ne hızlanmalı ne yavaşlamalıdır; bu yüzden bezin başında iki amir vardır ve ürün arttığında amirler susar.',
 {f:'t3eks',c:'TRH → TSH → T3 ve T4; ürün artınca üstler frenlenir'},
 '★ Zincirin hipotalamustan salınan halkası <b>TRH’dır</b>; TSH hipofizden gelir.{s} {h} TRH hipofizde tirotrop hücreye bağlanır ve <b>fosfolipaz C</b> üzerinden (kalsiyum, diaçilgliserol) TSH’yı serbestletir.',
 '★ <mark>Kanda tiroid hormonu artınca hipofizden TSH salgısı baskılanır.</mark> Hipotalamustan <mark>TRH salgısı da inhibe olur</mark> ama bu etki daha zayıftır.']},
{t:'Antitiroid maddeler',pg:'slayt 27–31',tag:'sinav',odak:1,akis:[
 'Bezi yavaşlatmak için yapım bandının bir yerini kapatmak yeter. Hangi ilacın hangi basamağı kapattığı sorulur.',
 {f:'t3ant',c:'Kapıyı, enzimi ya da bütün bezi kapat'},
 '{h} ★ <mark>Tiyosiyanat</mark> iyotla aynı pompaya biner ve <mark>iyodür taşınmasını yarışmalı inhibe eder</mark>. <mark>Perklorat ve nitrat</mark> da aynısını yapar.',
 '{h} ★ <mark>Propiltiyourasil</mark> (metimazol, karbimazol) hormon <b>sentezini</b> durdurur: <mark>tirozin peroksidazı inhibe ederek iyodun aktifleşip tirozine bağlanmasını</mark> ve <mark>MİT ile DİT’in kenetlenmesini</mark> engeller.',
 '{h} <b>Aşırı iyot tiroidi baskılar.</b> <mark>Başta sentez ve salınımı azaltır (Wolff-Chaikoff)</mark>, sürekli verilirse tiroglobulin sentezini de bloke eder. Hızlı etki ettiği için <mark>tirotoksikozun acil tedavisinde</mark>, <mark>bezin damarlanmasını ve boyutunu azalttığı</mark> için <b>ameliyata hazırlıkta</b> kullanılır.']},
{t:'Etkileri 1: metabolizma',pg:'slayt 35–39',tag:'cok',akis:[
 'Hormon çekirdeğe girip <b>gen transkripsiyonunu</b> açar; enzim, taşıyıcı ve yapısal protein artar. Sonuç tek kelimedir: <b>hızlanma</b>.',
 {f:'t3met',c:'Yakıt da artar, yakma da'},
 '★ <mark>Mitokondri sayısı ve yüzeyi</mark> ile <mark>Na-K ATPaz</mark> arttığı için bazal metabolizma hızı, <mark>vücut ısısı ve ısı kaybı</mark> yükselir; <mark>vücut ağırlığı azalabilir</mark>.',
 'Karbonhidrat metabolizmasının her basamağı uyarılır: <mark>glukoz alımı, glikoliz, glikoneogenez, bağırsaktan emilim ve insülin salgısı</mark> artar.',
 '<mark>Protein sentezi de yıkımı da</mark> birlikte artar. <mark>Büyüme hormonu ve somatomedinlerle sinerjik</mark> çalışıp büyümeyi hızlandırır. Enzimler çok çalıştığı için <mark>vitamin ihtiyacı artar</mark>.']},
{t:'Etkileri 2: sistemler',pg:'slayt 40–43',tag:'cok',odak:1,akis:[
 'Hızlanan dokular daha çok oksijen ister ve daha çok ısı üretir; kalp ve deri buna ayak uydurur.',
 '★ <b>Kalp hızı, debisi ve atım gücü artar.</b> Deri damarları genişlediği için direnç düşer: <b>sistolik basınç artar, diyastolik azalır, nabız basıncı açılır</b>. Solunum derinleşir ve hızlanır.',
 '{h} Sindirimde <mark>salgı hızı ve motilite artar</mark>; fazlası <b>ishal</b> yapar.',
 'Sinir sisteminde <mark>sinirlilik ve anksiyete</mark>, <mark>yorgunluğa rağmen uykusuzluk</mark> görülür. Kasta ince, hızlı bir tremor olur.',
 'Üremede iki uç da bozar. <mark>Erkekte eksikliği libido kaybı, fazlalığı impotans</mark>; <mark>kadında eksikliği menoraji ve polimenore, fazlalığı oligomenore ve amenore</mark> yapar.',
 'Fetal dönemde ve doğumdan sonraki ilk yıllarda <b>beyin gelişimi</b> için şarttır. Kretenizmdeki zeka geriliği bundan gelir.']},
{t:'Hipertiroidi (Basedow-Graves)',pg:'slayt 44–53',tag:'sinav',odak:1,akis:[
 'Bez aşırı TSH almış gibi büyür (<mark>normalin 2-3 katı</mark>) ama kanda TSH aranınca <mark>normalin altında, çoğu zaman sıfıra yakın</mark> bulunur. Demek ki pedala TSH değil, başka biri basıyordur.',
 '{h} ★ Basan, TSH reseptörüne bağlanan bir antikordur: <b>tiroid stimüle edici immünoglobulin (TSI)</b>. <mark>cAMP’yi sürekli açık tutar</mark>; TSH’nın etkisi bir saat sürerken TSI’ninki 12 saat sürer. Nedeni <mark>otoimmünitedir</mark>.',
 {f:'t3tsi',c:'TSH neden düşük? Çünkü T3 ve T4 hipofizi susturur'},
 '★ Bulgular hızlanmanın ta kendisidir: <mark>bazal metabolizmada artma, taşikardi, tremor, anksiyete ve uykusuzluk, sıcağa dayanıksızlık, aşırı terleme, sık ishal, kas kuvvetsizliği, ılık ve yumuşak deri</mark>. Bunlara <mark>guatr</mark> ve <mark>egzoftalmi</mark> eklenir. Göz, orbita arkasındaki ödem ve göz kaslarındaki dejenerasyon yüzünden öne çıkar.']},
{t:'Hipotiroidi ve iyot eksikliği',pg:'slayt 54–60',tag:'sinav',odak:1,akis:[
 'Aynı eksiklik, başladığı yaşa göre iki ayrı hastalık yapar. Beyin ve kemik büyürken olursa kalıcı iz bırakır.',
 '★ <mark>Kretenizm: doğuştan ya da puberteden önce</mark> başlar. <mark>Düzensiz cücelik, zeka geriliği, büyük şişkin dil, bradikardi, gode bırakmayan ödem, soğuğa dayanıksızlık, kabızlık</mark> görülür.',
 '★ <mark>Miksödem: puberteden sonra</mark> başlar. <mark>Zeka ve bellekte azalma, kuru sarımsı deri, kaba ve seyrek kıllar, kısık ve yavaş ses</mark> tipiktir. Dokuda mukoprotein birikir; ödem en çok <b>yüz ve göz kapağındadır</b>.',
 {f:'t3hh',c:'Birini bil, ötekini ters çevir'},
 'Soğuğa dayanıksızlık, bellek azalması ve kuru sarı deriyle gelen hastada <b>egzoftalmi ve taşikardi beklenmez</b>; onlar karşı tarafın bulgusudur.{s}',
 '★ <mark>İyot günde 10 µg’ın altına</mark> inerse (ihtiyaç <mark>haftada 1 mg</mark>) hormon yapılamaz, fren kalkar, <mark>TSH artar</mark> ve bez büyür: <mark>guatr</mark>. Belli bölgelerde görüldüğü için <mark>endemik guatr</mark> denir.']}
];
const q=[
['Tiroid hormon sentezinin ilk basamağı hangisidir?','İyodun kandan beze taşınması','İyodürün oksidasyonu','Tirozinin iyotlanması','İyodotirozinlerin kenetlenmesi','Tiroglobulinin parçalanması'],
['T3 hangi moleküllerin birleşmesiyle oluşur?','Bir MİT ve bir DİT','İki MİT','İki DİT','Bir DİT ve bir tirozin','Üç MİT'],
['İki DİT molekülünün kenetlenmesiyle ne oluşur?','T4','T3','MİT','Tiroglobulin','Kalsitonin'],
['İyodürün oksitlenmesini sağlayan enzim hangisidir?','Peroksidaz','Deiyodinaz','Lizozomal proteaz','Adenilat siklaz','Fosfolipaz C'],
['Kalsitonin hangi hücrelerden salgılanır?','Parafoliküler hücreler','Foliküler hücreler','Tirotrop hücreler','Paratiroid esas hücreleri','Endotel hücreleri'],
['Tiroid hormonları bezde nerede depolanır?','Kolloidde','Lizozomda','Parafoliküler hücrede','Kapillerde','Mitokondride'],
['MİT ve DİT’i parçalayıp iyodürü geri kazandıran enzim hangisidir?','Deiyodinaz','Peroksidaz','Na-K ATPaz','Lipaz','Protein kinaz A'],
['Tiroid hormonlarının kanda en çok bağlandığı protein hangisidir?','Tiroksin bağlayan globulin','Tiroksin bağlayan prealbumin','Serum albumin','Tiroglobulin','Transferrin'],
['TSH’nın tiroid hücresindeki ikinci habercisi hangisidir?','cAMP','cGMP','Diaçilgliserol','Nitrik oksit','Araşidonik asit'],
['TRH’nın tirotrop hücrede kullandığı sistem hangisidir?','Fosfolipaz C','Adenilat siklaz','Guanilat siklaz','Tirozin kinaz','Çekirdek reseptörü'],
['Tiroid ekseninde hipotalamustan salgılanan hormon hangisidir?','TRH','TSH','T3','T4','Kalsitonin'],
['Hangisi TSH’nın tiroid üzerindeki etkilerinden değildir?','Hücreyi silindirikten kübiğe döndürmek','Tiroglobulin proteolizini artırmak','İyot pompasını aktive etmek','Tirozinin iyotlanmasını artırmak','Hücre büyüklüğünü artırmak'],
['Tiroid hormonu artışında geri bildirimin en güçlü olduğu yer neresidir?','Ön hipofiz','Hipotalamus','Arka hipofiz','Adrenal korteks','Parafoliküler hücre'],
['Tiyosiyanat iyonlarının etki mekanizması nedir?','İyodür taşınmasını yarışmalı inhibe eder','Peroksidaz enzimini inhibe eder','Tiroglobulin proteolizini durdurur','TSH reseptörünü kapatır','Deiyodinazı inhibe eder'],
['Tiyosiyanat gibi iyot pompasında yarışan diğer iyon hangisidir?','Perklorat','Klorür','Bikarbonat','Fosfat','Sülfat'],
['Propiltiyourasil hangi basamağı engeller?','İyodun aktifleşmesi ve kenetlenme','İyodun pompayla alınması','Hormonun difüzyonla kana geçmesi','Hormonun globuline bağlanması','TRH’nın hipofize bağlanması'],
['Yüksek iyodun başlangıçta hormon sentez ve salınımını azaltmasına ne denir?','Wolff-Chaikoff etkisi','Basedow etkisi','Endemik etki','Permisif etki','Sinerjik etki'],
['Yüksek doz iyodür ameliyat öncesi neden verilir?','Bezin damarlanmasını azalttığı için','Hormon sentezini artırdığı için','TSH’yı yükselttiği için','Kalsiyumu düşürdüğü için','Bezin boyutunu artırdığı için'],
['Hangisi tiroid hormonunun etkisiyle azalır?','Diyastolik basınç','Kalp debisi','Nabız basıncı','Glikoliz','Isı kaybı'],
['Tiroid hormonunun protein metabolizmasına etkisi nedir?','Sentez ve yıkımı birlikte artırır','Sentezi artırır, yıkımı azaltır','Sentezi azaltır, yıkımı artırır','İkisini de azaltır','İkisini de etkilemez'],
['Graves hastalığında plazma TSH düzeyi nasıldır?','Belirgin düşük','Belirgin yüksek','Normalin üst sınırında','Geceleri yüksek','Hafif yüksek'],
['Graves hastalığında bezi uyaran madde hangisidir?','TSI antikoru','TSH','TRH','İyodür','Tiroglobulin'],
['TSI’nin tiroid hücresindeki etkisi hangi yolla olur?','cAMP’nin sürekli aktivasyonu','Peroksidazın inhibisyonu','Pompanın kapatılması','Deiyodinazın kaybı','Fosfolipaz C’nin durması'],
['Hangisi hipotiroidide beklenmez?','Egzoftalmi','Soğuğa dayanıksızlık','Kuru deri','Bellekte azalma','Kabızlık'],
['Hangisi hipertiroidi bulgusudur?','Sıcağa dayanıksızlık','Bradikardi','Kabızlık','Kısık ve yavaş ses','Kaba, seyrek kıllar'],
['Puberteden sonra başlayan hipotiroidiye ne ad verilir?','Miksödem','Kretenizm','Endemik guatr','Toksik guatr','Tirotoksikoz'],
['Kretenizmi miksödemden ayıran bulgu hangisidir?','Düzensiz cücelik','Soğuğa dayanıksızlık','Kuru deri','Bazal metabolizmada azalma','Zihinsel yavaşlama'],
['İyot eksikliğinde bezin büyümesinin doğrudan nedeni nedir?','TSH artışı','TSI oluşumu','T4 artışı','TRH’nın baskılanması','Kalsitonin artışı'],
['Tiroid hormonu fazlalığı sindirim sisteminde ne yapar?','İshale yol açar','Motiliteyi azaltır','Salgıyı durdurur','Emilimi durdurur','Kabızlık yapar'],
['Endokrin hücrelerden hangisi polarite gösterir?','Tiroid folikül hücresi','Parafoliküler hücre','Pinealosit','Adrenal korteks hücresi','Paratiroid esas hücresi']
];
const tm=[['Kolloid','Folikülün ortasındaki, tiroglobuline bağlı hormonun saklandığı sıvı.'],['Tiroglobulin','Tirozinleri iyotlanan ve üzerinde T3-T4 yapılan büyük protein.'],['Organifikasyon','İyodun tiroglobulindeki tirozine bağlanması.'],['MİT / DİT','Bir ya da iki iyot taşıyan tirozin.'],['Wolff-Chaikoff etkisi','Yüksek iyodun hormon sentez ve salınımını azaltması.'],['Deiyodinaz','MİT ve DİT’ten iyodürü ayırıp geri kazandıran enzim.'],['TSI','TSH reseptörünü uyaran, Graves’e yol açan antikor.'],['Egzoftalmi','Göz küresinin orbitadan dışarı çıkması.'],['Kretenizm','Doğuştan ya da puberteden önce başlayan hipotiroidi.'],['Miksödem','Puberteden sonra başlayan hipotiroidi; mukoproteinli, çukur bırakmayan ödem.']];
module.exports={id:'f-tiroit',tab:'F1. Tiroit bezi',grp:'Fizyoloji',title:'F1. Tiroit Bezi Fizyolojisi',date:'Fizyoloji',S,secs,q,tm};
