const {kutu,dikey,karsi,bas}=require('./ortak.js');
const T=(x,y,t,o='')=>`<text x="${x}" y="${y}" font-size="11.5" ${o}>${t}</text>`,B='font-weight="700"';
const S={
 u3kat:dikey('İdrarın toplanma yolu','küçükten büyüğe','--D',['Medullar piramit → papilla','Minör kaliks','Majör kaliks (2-3 tane)','Renal pelvis','Üreter']),
 u3bol:karsi('Korteks ve medulla','kıvrılan kortekste, düz giden medullada','--M',['Korteks','Medulla'],[['Korpüskül','var','yok'],['Tübüller','kıvrıntılı','düz'],['Henle ince','çok az','var'],['Görünüm','taneli','çizgili']]),
 u3nef:`<svg viewBox="0 0 400 300">${bas('Nefronun haritası','filtrat hangi sırayla nereden geçer','--A')}
<path d="M10 150H390" stroke-width="1.5" stroke-dasharray="5 5" style="stroke:var(--line)"/>${T(12,144,'korteks','class="m"')}${T(12,166,'medulla','class="m"')}
<circle cx="90" cy="92" r="22" fill="none" stroke-width="3" style="stroke:var(--D)"/><circle cx="90" cy="92" r="12" style="fill:var(--D)" opacity=".45"/>
<path d="M112 92C130 60 150 120 165 88S185 110 185 130V200" fill="none" stroke-width="7" stroke-linecap="round" style="stroke:var(--A)"/>
<path d="M185 200V262Q198 284 211 262V200" fill="none" stroke-width="3" style="stroke:var(--E)"/>
<path d="M211 200V126" fill="none" stroke-width="7" stroke-linecap="round" style="stroke:var(--M)"/>
<path d="M211 126C215 70 240 120 255 86S285 80 318 84" fill="none" stroke-width="6" stroke-linecap="round" style="stroke:var(--G)"/>
<path d="M322 72V285" fill="none" stroke-width="9" stroke-linecap="round" style="stroke:var(--E)" opacity=".7"/>
${T(56,132,'1 korpüskül',B)}${T(118,62,'2 proksimal',B)}${T(92,225,'3 Henle inen',B)}${T(220,225,'4 Henle çıkan',B)}${T(236,62,'5 distal',B)}${T(332,205,'6 toplayıcı',B)}</svg>`,
 u3zar:`<svg viewBox="0 0 400 196">${bas('Filtrasyon membranı','üç kat, üç elek','--D')}
<g><rect x="20" y="62" width="62" height="16" rx="8" style="fill:var(--A)"/><rect x="92" y="62" width="62" height="16" rx="8" style="fill:var(--A)"/><rect x="164" y="62" width="62" height="16" rx="8" style="fill:var(--A)"/><rect x="20" y="92" width="206" height="12" rx="3" style="fill:var(--E)" opacity=".7"/>${[20,58,96,134,172].map(x=>`<rect x="${x}" y="118" width="30" height="20" rx="8" style="fill:var(--M)"/>`).join('')}</g>
${T(236,74,'1 endotel: hücreyi tutar',B)}${T(236,103,'2 bazal lamina: büyük',B)}${T(236,132,'3 podosit: orta boy',B)}${T(20,54,'kan','class="m"')}${T(104,160,'Bowman boşluğu','class="m"')}
<path d="M91 50V166m-5 -8l5 8l5 -8" fill="none" stroke-width="2" style="stroke:var(--G)"/>${T(20,184,'su ve küçük solütler geçer',B)}</svg>`,
 u3pct:karsi('PCT ve DCT nasıl ayrılır?','ikisi de kortekste, ikisi de kübik','--A',['Proksimal','Distal'],[['Fırçamsı kenar','var','yok'],['Lümen','dar','geniş'],['Boyanma','koyu eozinofilik','daha soluk'],['Çekirdek sayısı','az','çok'],['Bazal çizgi','var','var']]),
 u3hen:karsi('Henle: iki kol, ters iş','su bir koldan, tuz öteki koldan','--E',['İnen kol','Çıkan kalın kol'],[['Suya','çok geçirgen','geçirgen değil'],['Solüte','çok az geçirgen','geçirgen'],['İçindeki sıvı','yoğunlaşır','seyrelir']]),
 u3jga:dikey('Tansiyon düşerse','jukstaglomerüler aparatın zinciri','--M',['Makula densa azalan akımı fark eder','JG hücresi renin salgılar','Anjiyotensin II oluşur','Adrenal korteks: aldosteron','Na⁺ ve su geri emilir, KB yükselir']),
 u3hor:kutu('Son ayarı yapan üç hormon','distal ve toplayıcı üzerinde','--G',[['Aldosteron','Na⁺ ve su tutulur → KB ↑'],['ANF (sağ atrium)','Na⁺ ve su atılır → KB ↓'],['ADH (arka hipofiz)','su geri emilir → idrar ↓']]),
 u3duv:karsi('Üreter ve mesane','ikisi de değişici epitel','--D',['Üreter','Mesane'],[['Epitel','4-5 kat','6-8 kat'],['Kas','2 kat, altta 3','3 kat, detrüsör'],['En dış','adventisya','üstte seroza']]),
 u3ure:kutu('Erkek üretrası','mesaneden dışarı doğru epitel değişir','--A',[['Mesane yakını','transisyonel'],['Büyük bölüm','çok katlı / yalancı çok katlı silindirik'],['Meatus yakını','çok katlı yassı']])
};
const secs=[
{t:'Böbreğe kuş bakışı',pg:'slayt 2–11',tag:'mantik',akis:[
 'Böbreği bir süzgeç ve toplama havzası gibi düşün. Dışta süzme işinin yapıldığı <b>korteks</b>, içte idrarın yoğunlaşıp aşağı aktığı <b>medulla</b> vardır; en dışı kapsül sarar. Böbrekler 11-12. kaburgaların altında ve <b>retroperitonealdir</b>. İç bükey yüzdeki giriş-çıkış yerine <b>hilum</b> denir.',
 'Medulla koni biçimli <b>medullar piramitlerden</b> yapılmıştır. Piramidin tabanı kortekse bakar, ucundan (papilla) idrar damlar. Her durak bir öncekinden daha geniş bir kaptır:',
 {f:'u3kat',c:'Piramitten üretere: hep bir büyük kaba'},
 '{h} Üreterin genişlemiş üst ucu <b>renal pelvistir</b>; pelvis 2-3 <b>majör kalise</b>, onlar da <b>minör kalislere</b> bölünür. Oluşan idrarı mesaneye taşıyan ise <b>üreterdir</b>.{s}',
 'Korteks ile medulla birbirinin içine uzanır. Piramitlerin <b>arasına giren korteks dokusu</b> Bertini sütunu, piramit tabanından <b>kortekse uzanan çizgiler</b> medullar ışındır. Yönüne bak: Bertini dıştan içe, ışın içten dışa.']},
{t:'Korteks ve medullada ne görürüm?',pg:'slayt 12–13',tag:'cok',akis:[
 'Kural tek cümle: <b>kıvrılan her şey kortekste, düz giden her şey ışında ve medulladadır.</b> Renal korpüskül yalnızca kortekste bulunur; kesitte korpüskül görüyorsan kortekse bakıyorsun.',
 {f:'u3bol',c:'Korpüskül varsa korteks, sadece düz tübül varsa medulla'},
 'Korteks kendi içinde ikiye ayrılır. <b>Kortikal labirent</b>: korpüsküller, proksimal ve distal kıvrıntılı tübüller. <b>Medullar ışın</b>: aynı tübüllerin düz parçaları ve toplayıcı kanallar.',
 'Medullanın dış zonunda kalın düz parçalar, Henle’nin ince parçası ve toplayıcı kanallar bulunur. ★ İç zona inildikçe kalın parçalar biter; geriye yalnız <b>Henle’nin ince parçası ve toplayıcı kanallar</b> kalır.']},
{t:'Nefron: böbreğin işçisi',pg:'slayt 14–20',tag:'mantik',odak:1,akis:[
 '{h} Böbreğin fonksiyonel birimi <b>nefrondur</b>; <b>glomerül ve tübüllerden</b> oluşur. Toplayıcı kanal nefrona dahil değildir. İkisi birlikte <b>üriniferöz tübül</b> adını alır.',
 {f:'u3nef',c:'Süzülen sıvının altı durağı'},
 'Nefron sayısı <b>doğumda sabittir</b>, hasar görenin yerine yenisi yapılmaz. Böbreğin büyümesi sayıdan değil, nefronların hacminden gelir. Bu yüzden bir böbrek alınınca kalan büyür ve iki böbreğin işinin %80’ini tek başına görebilir. Yedek çok olduğu için fonksiyon <b>%25’e inmeden</b> belirti çıkmaz.',
 '★ Nefronların çoğu (<b>%80-85</b>) <b>kortikaldir</b>: korpüskülü dışta, Henle’si kısadır. Kalan <b>%15-20</b> <b>jukstamedüllerdir</b>: korpüskülü medullaya yakındır, uzun Henle’si derine iner. İdrarın yoğunluğunu ayarlama işi bu yüzden ikincilere düşer.']},
{t:'Renal korpüskül ve Bowman kapsülü',pg:'slayt 21–23',tag:'sinav',odak:1,akis:[
 'Korpüskül, bir kılcal damar yumağının (<b>glomerulus</b>) çift duvarlı bir torbaya (<b>Bowman kapsülü</b>) gömülmüş halidir. Balona yumruğunu bastırdığını düşün: yumruğa yapışan duvar <b>visseral</b>, dışta kalan duvar <b>parietal</b> yapraktır; aradaki boşluğa filtrat dolar.',
 '{h} Hocanın ayırt etmeni istediği yer: <b>parietal yaprak tek katlı yassı epiteldir</b>, <b>visseral yaprakta podositler</b> bulunur.',
 'Afferent arteriyol girer, efferent çıkar; ikisi de <b>vasküler kutuptadır</b>. {h} Karşı taraftan Bowman kapsülü <b>proksimal tübül olarak devam eder</b>.',
 'Glomerülde üç hücre tipi vardır: <b>endotel</b>, <b>podosit</b> ve <b>mezangial hücre</b>. Korpüskülün içinde kapsül, podosit, mezangial hücre ve bazal membran vardır; <b>distal tübül korpüsküle yalnızca dışarıdan değer, onun parçası değildir</b>.{s}']},
{t:'Süzgeç nasıl çalışır?',pg:'slayt 24–29',tag:'cok',akis:[
 'Kanın hücreleri ve proteinleri damarda kalmalı, su ve küçük moleküller geçmelidir. Bunun için arka arkaya üç elek dizilmiştir: <b>endotel, bazal membran, podosit</b>. Bu üçlüye <b>filtrasyon membranı</b> denir. Mezangial hücre bu dizide yoktur; o eleğin temizlikçisidir, bazal laminayı fagosite eder.{s}',
 {f:'u3zar',c:'Kandan Bowman boşluğuna: endotel → bazal lamina → podosit'},
 '★ Her elek farklı boyu tutar. <b>Pencereli endotel</b> hücreleri ve trombositleri durdurur. <b>Bazal lamina</b> büyük plazma proteinlerini durdurur; bol <b>heparan sülfat</b> içerir, endotel ve podosit birlikte yapar. <b>Podositin</b> ayakçıkları (pedisel) arasındaki 20-40 nm’lik yarıklar orta boy proteinleri tutar.',
 'Podositin yüzeyini kaplayan glikokaliksin adı <b>podokaliksindir</b>.']},
{t:'Proksimal tübül: geri kazanım işçisi',pg:'slayt 33–37',tag:'sinav',odak:1,akis:[
 'Süzülen sıvının çoğu işe yarar şeydir ve hemen geri alınmalıdır. Bu işi ilk durak yapar. {h} Bu yüzden proksimal tübül <b>tübülüsün en uzun kısmıdır</b> ve <b>kortekste en çok görülen tübüldür</b>.',
 'Yapısı da işine göredir. Çok emmek için yüzey gerekir: apikalde <b>mikrovillus</b> vardır, ışık mikroskobunda <b>fırçamsı kenar</b> görünür. Pompalamak için enerji gerekir: bazal katlantıların arası <b>mitokondri</b> doludur, bu da <b>bazal çizgilenme</b> yapar. {h} Epitel <b>basit kübik ya da alçak silindiriktir</b>, sitoplazma eozinofiliktir. Yan katlantılar iç içe geçtiği için hücre sınırları seçilmez.',
 '{h} Filtratın yaklaşık <b>%60’ı</b> burada geri emilir; <b>glukoz, amino asit ve küçük proteinlerin hemen hemen tamamı</b> burada alınır. Bikarbonat ve fosfatın da yaklaşık %90’ı burada döner.',
 'Su ile solüt birlikte emildiği için çıkan sıvının yoğunluğu <b>plazmaya benzer</b> kalır.']},
{t:'Henle kulpu: su ile tuzu ayırmak',pg:'slayt 38–42',tag:'sinav',odak:1,akis:[
 'İdrarı yoğunlaştırabilmek için medullanın tuzlu olması gerekir. Henle bunu iki kolunun zıt davranmasıyla başarır.',
 '{h} <b>İnen kol suya çok geçirgendir</b>, solüte neredeyse kapalıdır. <b>Çıkan kalın kol solüte geçirgendir, suya geçirgen değildir.</b> Henle bu yüzden idrarın konsantrasyonunda çok önemlidir.',
 {f:'u3hen',c:'İnen su verir, çıkan tuz verir'},
 'Filtrattaki sodyumun yaklaşık <b>%20-30’u</b> burada geri alınır. Tuz çıkıp su kaldığı için çıkan koldaki sıvı <b>dilüe</b> olur.',
 'Histolojisi sıraya uyar: kalın inen parça proksimale, kalın çıkan parça distale benzer. ★ İnce parça <b>tek katlı yassı / alçak kübik</b> epitellidir, fırçamsı kenarı yoktur. Kalın parça tek katlı kübiktir ve daha asidofiliktir.']},
{t:'Distal tübül ve jukstaglomerüler aparat',pg:'slayt 43–50',tag:'sinav',odak:1,akis:[
 'Distal tübül artık toptan emilim değil ince ayar yapar; geniş yüzeye ihtiyacı yoktur. {h} Bu yüzden <b>fırçamsı kenarı yoktur ve lümeni daha geniştir</b>. {h} Hücreleri küçük olduğundan aynı kesite <b>daha çok hücre</b> sığar.',
 {f:'u3pct',c:'Kesitte ikisini ayıran ipuçları'},
 'Distal tübülün <b>suya geçirgenliği düşüktür</b>; sodyumun %5-7’sini alır ve sıvı daha da dilüe olur.',
 'Tübül dönüp kendi glomerülüne değer. Değdiği yerde hücreler silindirikleşir ve <b>makula densa</b> adını alır; yani <b>makula densa distal tübülün parçasıdır</b>.{s} Akan sıvıyı ve iyonu ölçen <b>algılayıcıdır</b>; {h} afferent arteriyolü, filtrasyonu ve <b>renin salgısını</b> etkiler.',
 '{h} Emri uygulayan <b>jukstaglomerüler hücreler</b>, <b>afferent arteriyolün değişmiş düz kasıdır</b>. ★ Granüllerinde renin taşır, <b>renini salgılayan makula densa değil bu hücrelerdir</b>.{s}',
 {f:'u3jga',c:'Algılayan makula densa, salgılayan JG hücresi'}]},
{t:'Toplayıcı kanal ve son hormon ayarı',pg:'slayt 51–56',tag:'cok',akis:[
 'İdrarın son hali burada verilir. Kanallar medullaya inerken birleşir ve kalınlaşır; epitel de <b>kübikten silindiriğe</b> yükselir. En uçta <b>Bellini’nin papiller kanalları</b> olarak papillaya, oradan minör kalikse açılır.',
 'İki hücresi vardır: açık renkli <b>esas hücre</b> ve koyu boyanan, mikrovilluslu <b>interkalar hücre</b>. Hücre sınırlarının belirgin olması onu proksimalden ayırır.',
 '★ Toplayıcı sistem <b>potasyum sekresyonunun temel yeri</b> ve <b>idrarın asitlendiği esas yerdir</b>. Kalan sodyum da burada alınır.',
 {f:'u3hor',c:'Aldosteron tutar, ANF atar, ADH suyu geri çeker'},
 'Mantığı: basınç düşükse aldosteron tuzu ve suyu tutar; basınç yüksekse gerilen sağ atrium ANF salar ve ikisini de attırır. Susuz kalınca hipotalamus arka hipofizden ADH salgılatır, idrar azalır.']},
{t:'Böbreğin üç görevi',pg:'slayt 57–60',tag:'cok',akis:[
 'Böbrek yalnız idrar yapmaz. Üç işi var: <b>iç ortamı sabit tutmak</b>, <b>hormon yapmak</b>, <b>bazı peptid hormonları yıkmak ve glukoz üretmek</b>.',
 'Sabit tuttuğu değerler: Na⁺ 135–145 meq/L, K⁺ 3,5–5,5 meq/L, arteriyel pH 7,35–7,45. Üre, kreatinin ve ürik asit gibi atıkları idrarla uzaklaştırır.',
 '★ Hormonlarından üçünü ayır: <b>renin</b> dolaşımı, <b>eritropoietin</b> eritrosit yapımını, <b>kalsitriol</b> kalsiyum-fosfor dengesini yönetir. Kalsitriolde böbreğin yaptığı aslında aktif hale getirmektir.',
 'Yıktığı hormonlara örnek insülin ve parathormondur. Açlıkta gerekirse glukoneogenez de yapar.']},
{t:'Üreter ve mesane',pg:'slayt 61–64',tag:'sinav',odak:1,akis:[
 'İdrar yolunun iki derdi vardır: gerilip büzülmek ve idrardan zarar görmemek. Çözüm <b>değişici (transisyonel) epiteldir</b>; organ şişip söndükçe kalınlığı değişir. Mukus da yüzeyi idrardan korur.',
 '{h} Duvar üç tabakadır: <b>mukoza, muskularis, adventisya</b>. Hoca epitel tipine dikkat dedi: üreterde 4-5 katlı, mesanede 6-8 katlı <b>transisyonel epitel</b>. ★ “Mesanenin epiteli nedir?” dört yılın dördünde de soruldu.{s}',
 {f:'u3duv',c:'Aynı epitel, farklı kat sayısı ve kas'},
 '{h} Üreterin kası bağırsağın tersidir: <b>içte longitudinal, dışta sirküler</b>. Alt 1/3’te bir longitudinal kat daha eklenir. Peristaltizm idrarı iter.',
 'Mesanenin kası <b>detrüsördür</b>: iç longitudinal, orta sirküler, dış longitudinal. {h} <b>Düz kas internal sfinkteri</b>, <b>çizgili kas eksternal sfinkteri</b> yapar; istemli tutabilmemiz dıştakinin çizgili olmasındandır. Mesanenin üst yüzü seroza ile kaplıdır.']},
{t:'Üretra: epitel yolda değişir',pg:'slayt 65–68',tag:'sinav',odak:1,akis:[
 'Üretra mesaneden başlar, deride biter. Epitel de bu geçişi taklit eder: mesaneye yakınken mesane gibi, dışa yakınken deri gibi.',
 {f:'u3ure',c:'Transisyonel → silindirik → yassı'},
 '{h} Erkekte <b>büyük kısım çok katlı / yalancı çok katlı silindirik</b>, <b>meatus yakını çok katlı yassıdır</b>. Kadında da sıra aynıdır.',
 '{h} Erkek üretrasında çok sayıda dallanan müköz bez vardır: <b>Littré bezleri</b>. Kadında üretral bez azdır.',
 'Erkek üretrası yaklaşık 18 cm’dir, kadınınki 3-4 cm. Erkekte dış sfinkteri <b>membranöz üretra</b> çevresindeki çizgili kas yapar; penil üretrada düz kas tabakası yoktur.']}
];
const q=[
['Bowman kapsülünün parietal yaprağı hangi epitelle döşelidir?','Tek katlı yassı','Tek katlı kübik','Tek katlı silindirik','Transisyonel','Çok katlı yassı'],
['Bowman kapsülünün visseral yaprağını hangi hücreler oluşturur?','Podositler','Mezangial hücreler','Endotel hücreleri','Esas hücreler','JG hücreleri'],
['Kortekste en fazla görülen tübül hangisidir?','Proksimal kıvrıntılı tübül','Distal kıvrıntılı tübül','Henle ince parçası','Kıvrık toplayıcı tübül','Papiller kanal'],
['Işık mikroskobunda fırçamsı kenar hangi yapıya karşılık gelir?','Mikrovilluslar','Silyumlar','Pediseller','Bazal katlantılar','Sıkı bağlantılar'],
['Proksimal tübüldeki bazal çizgilenmenin nedeni nedir?','Katlantılar arasındaki mitokondriler','Bazal laminadaki heparan sülfat','Apikal yüzdeki mikrovilluslar','Hücredeki renin granülleri','Hücreyi örten mukus tabakası'],
['Filtrattaki glukozun hemen hemen tamamı nerede geri emilir?','Proksimal tübül','Henle çıkan kolu','Distal tübül','Toplayıcı kanal','Papiller kanal'],
['Proksimal tübülü terk eden sıvının yoğunluğu nasıldır?','Plazmaya benzer','Plazmadan çok yoğun','Plazmadan çok seyreltik','İdrarın son haliyle aynı','Saf suya yakın'],
['Suya geçirgen, solüte neredeyse kapalı olan bölüm hangisidir?','Henle inen kolu','Henle çıkan kalın kolu','Distal düz tübül','Distal kıvrıntılı tübül','Makula densa'],
['Henle’nin çıkan kalın kolunda tübül sıvısı neden dilüe olur?','Solüt çıkar, su kalır','Su girer, solüt kalır','Su çıkar, solüt kalır','Solüt girer, su çıkar','Solüt ve su birlikte çıkar'],
['Distal kıvrıntılı tübülü proksimalden ayıran özellik hangisidir?','Fırçamsı kenarın olmaması','Bazal katlantıların olmaması','Yalnız medullada bulunması','Lümenin daha dar olması','Epitelinin çok katlı olması'],
['Aynı alan içinde distal tübülde daha çok çekirdek görülmesinin nedeni nedir?','Hücrelerin daha küçük olması','Hücrelerin çift çekirdekli olması','Epitelin çok katlı olması','Lümenin daha dar olması','Hücrelerin sürekli bölünmesi'],
['Makula densa hangi yapının bir parçasıdır?','Distal tübül','Proksimal tübül','Afferent arteriyol','Efferent arteriyol','Bowman kapsülü'],
['Renin salgılayan jukstaglomerüler hücreler hangi yapıdan farklılaşmıştır?','Afferent arteriyol düz kası','Efferent arteriyol endoteli','Distal tübül epiteli','Parietal yaprak epiteli','Mezangial matriks'],
['Bazal laminayı fagosite ederek temizleyen glomerül hücresi hangisidir?','Mezangial hücre','Podosit','Endotel hücresi','İnterkalar hücre','Esas hücre'],
['Filtrasyon membranında kan hücrelerini ve trombositleri durduran katman hangisidir?','Fenestralı endotel','Bazal lamina','Podosit yarıkları','Parietal yaprak','Makula densa'],
['Filtrasyon membranının heparan sülfattan zengin katmanı hangisidir?','Bazal lamina','Endotel','Podosit','Mezangium','Lamina propria'],
['Hangisi nefrona dahil değildir?','Toplayıcı kanal','Glomerulus','Proksimal tübül','Henle kangalı','Distal kıvrıntılı tübül'],
['Jukstamedüller nefronların ayırt edici özelliği nedir?','Uzun Henle kangalı','Korpüskülün dış kortekste olması','Nefronların çoğunu oluşturması','Henle kangalının bulunmaması','Korpüskülün medullada olması'],
['Bir böbreği alınan kişide kalan böbrek nasıl uyum sağlar?','Nefronların hacmi artar','Yeni nefronlar oluşur','Piramit sayısı artar','Yeni kalisler oluşur','Yeni üreter gelişir'],
['Kesitte renal korpüskül görülüyorsa hangi bölgeye bakılmaktadır?','Korteks','İç medulla','Dış medulla','Renal papilla','Renal pelvis'],
['Medullar piramitlerin arasına giren korteks dokusuna ne ad verilir?','Bertini sütunu','Medullar ışın','Minör kaliks','Bellini kanalı','Hilum'],
['Medullanın iç zonunda hangi yapılar bulunur?','Henle ince parçası ve toplayıcı kanal','Korpüskül ve proksimal tübül','Proksimal ve distal düz parçalar','Distal kıvrıntılı tübül ve makula densa','Korpüskül ve toplayıcı kanal'],
['Potasyum sekresyonunun temel yeri neresidir?','Toplayıcı kanal sistemi','Proksimal tübül','Henle inen kolu','Glomerulus','Renal pelvis'],
['Kan basıncı yükselince atriumdan salınıp Na⁺ ve su atılımını artıran hormon hangisidir?','ANF','ADH','Aldosteron','Renin','Eritropoietin'],
['Mesanenin epiteli hangisidir?','Transisyonel epitel','Çok katlı yassı epitel','Tek katlı prizmatik epitel','Çok katlı kübik epitel','Tek katlı yassı epitel'],
['Üreterin üst bölümünde kas tabakalarının dizilişi nasıldır?','İçte longitudinal, dışta sirküler','İçte sirküler, dışta longitudinal','Yalnız sirküler','Yalnız longitudinal','İçte oblik, dışta sirküler'],
['Eksternal üretral sfinkteri hangi doku oluşturur?','Sirküler çizgili kas','Sirküler düz kas','Longitudinal düz kas','Elastik bağ dokusu','Kalp kası'],
['Littré bezleri nerede bulunur?','Erkek üretrasında','Mesane tabanında','Üreter adventisyasında','Renal pelviste','Böbrek korteksinde'],
['Hangisi böbrek cisimciğinin süzücü membranında yer almaz?','Mezangial hücre','Endotel','Bazal membran','Podosit','Pedisel'],
['Böbreğin salgıladığı ve eritrosit üretimini düzenleyen hormon hangisidir?','Eritropoietin','Renin','Kalsitriol','Bradikinin','Endotelin']
];
const tm=[['Bertini sütunu','Medullar piramitlerin arasına giren korteks dokusu.'],['Medullar ışın','Piramit tabanından kortekse uzanan düz tübül demetleri.'],['Üriniferöz tübül','Nefron ile toplayıcı kanalın birlikte adı.'],['Podosit','Bowman kapsülünün visseral yaprağındaki ayakçıklı hücre.'],['Pedisel','Podositin bazal membrana oturan küçük ayakçığı.'],['Mezangial hücre','Glomerülde kılcalların arasında duran, bazal laminayı temizleyen hücre.'],['Makula densa','Distal tübülün glomerüle değen, akımı ve iyonu algılayan hücre grubu.'],['JG hücresi','Afferent arteriyol düz kasından farklılaşan, renin salgılayan hücre.'],['Bellini kanalı','Toplayıcı kanalların papillaya açılan son geniş parçası.'],['Detrüsör','Mesanenin üç katlı düz kası.'],['Littré bezleri','Erkek üretrasındaki dallanan müköz bezler.']];
module.exports={id:'h-uriner',tab:'H1. Üriner sistem',grp:'Histoloji',title:'H1. Üriner Sistem Histolojisi',date:'Doç. Dr. Özcan Budak',S,secs,q,tm};
