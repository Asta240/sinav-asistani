const {kutu,dikey,karsi,bas}=require('./ortak.js');
const S={
 e5mar:`<svg viewBox="0 0 400 130">${bas('Martı kanadı','Gram boyamada Campylobacter','--D')}<g fill="none" stroke-width="7" stroke-linecap="round" style="stroke:var(--D)"><path d="M40 84q18 -26 32 0q14 -26 32 0"/><path d="M160 74q16 24 30 0q14 24 30 0" /><path d="M280 88q18 -26 32 0q14 -26 32 0"/></g><text x="200" y="122" text-anchor="middle" font-size="11.5" class="m">ince, kıvrık, uç uca iki basil</text></svg>`,
 e5inv:dikey('Neden dışkıda lökosit ve eritrosit var?','invaziv ishal','--D',['Az pişmiş tavukla alınır','Mide asidinden kurtulan bağırsağa ulaşır','Kamçı + PEB1 ile tutunur, mukozaya girer','Ülser, ödem, kanama','Dışkıda lökosit ve eritrosit']),
 e5kul:kutu('Campylobacter’i üretmek','dört anahtar','--A',[['Taşıma','Cary-Blair'],['Süzgeç','0,45 mikron: küçükler geçer'],['Besiyeri','Skirrow, Campy BAP (antibiyotikli)'],['Ortam','42 °C, mikroaerofil']]),
 e5kar:karsi('İki kıvrık akraba','aynı takım, iki organ','--E',['C. jejuni','H. pylori'],[['Yeri','bağırsak','mide'],['Şekli','martı kanadı','spiral, tirbuşon'],['Üreaz','negatif','güçlü pozitif'],['Safra','ürer','ölür'],['Isı','37-42 °C','30-37 °C'],['Tablo','kanlı ishal','gastrit, ülser']]),
 e5vir:kutu('H. pylori’nin aletleri','hangi engeli aşıyor?','--M',[['Üreaz, HspB','asitten korunma'],['Kamçı, musinaz, fosfolipaz','mukusu geçme'],['Adezinler','hücreye tutunma'],['VacA','hücre içinde vakuol'],['CagA','düzenleyici proteinleri bozma'],['Katalaz, SOD','oksijen radikalinden korunma']]),
 e5ulc:dikey('Yutulmadan ülsere','üç basamak','--D',['Üreaz: üre → amonyak, asit nötrleşir','Kamçıyla mukusu geçer, hücreye tutunur','Toksin + iltihap: mukus incelir','Ülser']),
 e5tan:kutu('H. pylori testleri','tedavi takibinde hangisi?','--G',[['Üre nefes testi','evet'],['Dışkı antijeni','evet'],['Biyopsi: histoloji, üreaz','evet'],['Kanda antikor','HAYIR, iyileşince de kalır']])
};
const secs=[
{t:'Campylobacter nereden gelir?',pg:'slayt 2–7',tag:'cok',odak:1,akis:[
 '<i>Campylobacter</i> bir hayvan bakterisidir; kümes hayvanı, sığır, kedi ve köpeğin bağırsağında yaşar. İnsana <b>az pişmiş tavuk</b>, kontamine su ve süt ile geçer. İnsandan insana geçiş azdır.',
 '★ En sık etken <b><i>C. jejuni</i>’dir (%80-90)</b>, ardından <i>C. coli</i> gelir. <i>C. fetus</i> farklıdır: bağışıklığı baskılanmışta <b>sepsis, septik abortus, menenjit</b> yapar.',
 'En çok genç erişkinde ve <b>yaz aylarında</b> görülür. ABD’de akut bakteriyel gastroenteritin en sık nedenidir.',
 'Hayvan çiftliklerinde antibiyotik kullanıldığı için <b>kinolon direnci</b> giderek artmaktadır.']},
{t:'Nasıl tanınır?',pg:'slayt 8–9',tag:'sinav',odak:1,akis:[
 '{h} ★ Kıvrık, ince Gram negatif basildir; ikisi uç uca gelince <b>martı kanadı</b> gibi görünür. Bu ipucu dört yılın dördünde de soruda vardı.{s}',
 {f:'e5mar',c:'Virgül biçimli iki basil = martı kanadı'},
 '★ <b>Oksidaz ve katalaz pozitif</b>, polar kamçılı ve hareketlidir. Karbonhidratları <b>fermente ya da okside etmez</b>; enerjiyi başka yoldan sağlar. Üreaz yapmaz, bu yüzden dışkının üreaz nedeniyle alkali olması beklenmez.{s}',
 'Tiplendirmede LPS, kapsül ve kamçı antijenleri kullanılır.']},
{t:'Neden kanlı ishal?',pg:'slayt 7, 10–11, 13',tag:'sinav',odak:1,akis:[
 'Bakteri toksin salıp kenarda durmaz, <b>mukozaya girer</b>. Girdiği yeri yaralar; dışkıya bu yüzden kan ve iltihap hücresi karışır.',
 {f:'e5inv',c:'Girer, yaralar, dışkıya hücre dökülür'},
 '{h} ★ <b>İnvaziv gastroenterittir: dışkı mikroskopisinde lökosit ve eritrosit görülür.</b>{s}',
 'Mide asidine duyarlıdır; asit azaldıysa risk artar. <b>Safrada üreyebildiği</b> için jejunum, ileum ve kolona yerleşir. Tutunmada kamçı ve <b>PEB1</b> adezini rol alır.',
 'Kuluçka 1-7 gündür; ani kramp tarzı karın ağrısı, kanlı ishal, ateş ve halsizlik yapar.']},
{t:'Sonradan gelen felç: Guillain-Barré',pg:'slayt 6, 12',tag:'cok',odak:1,akis:[
 'Bakterinin şekerleri, sinir kılıfındaki glikosfingolipidlere benzer. Bağışıklık sistemi bakteriye antikor yapar ama antikor <b>sinire de saldırır</b>; buna antijenik benzerlik denir.',
 '{h} ★ Sonuç <b>Guillain-Barré sendromudur</b>: periferik sinir hasarı, kas zayıflığı, bazen felç. <b>Yaklaşık 1000 enfeksiyondan 1’inde</b> görülür. Reaktif artrit de gelişebilir.']},
{t:'Kültür ve tanı',pg:'slayt 14–15',tag:'sinav',odak:1,akis:[
 'Dışkıda binlerce hızlı üreyen bakteri vardır; yavaş <i>Campylobacter</i> onların arasında kaybolur. Bütün hazırlık, rakipleri azaltmak içindir.',
 {f:'e5kul',c:'Süz, antibiyotikle baskıla, 42 °C’de beklet'},
 '{h} ★ <b>Antibiyotikli seçici besiyeri</b> kullanılır: <b>Skirrow</b> (vankomisin, polimiksin B, trimetoprim) ve Campy BAP. {h} ★ <b>42 °C’de, mikroaerofil ortamda</b> inkübe edilir.{s}',
 'Taşıma besiyeri <b>Cary-Blair’dir</b>. Hızlı antijen testi de vardır.']},
{t:'Campylobacter tedavisi',pg:'slayt 16–17',tag:'sinav',akis:[
 'Çoğu hasta antibiyotiksiz iyileşir; <b>sıvı</b> yeter. Ağır hastalıkta, 65 yaş üstünde, gebede ve bağışıklığı baskılanmışta antibiyotik gerekebilir.',
 '★ İlk seçenek <b>eritromisindir</b>. “Martı kanadı + uygun tedavi” sorusunun cevabı <i>C. jejuni</i> – eritromisin oldu.{s}',
 'Alternatif tetrasiklin ya da kinolondur (dirence dikkat); çocukta tetrasiklin yerine amoksisilin-klavulonat verilir. <b>Penisilin, sefalosporin ve sülfonamide dirençlidir.</b>']},
{t:'Helicobacter pylori: hangi hastalıklar?',pg:'slayt 20–22, 27',tag:'sinav',odak:1,akis:[
 'Midede bakteri yaşamaz sanılıyordu; <i>H. pylori</i> yaşadığını ve yıllarca süren iltihap yaptığını gösterdi. Bütün hastalıkları bu <b>kronik iltihaptan</b> doğar.',
 '{h} ★ <b>Gastrit, peptik ülser, gastrik adenokarsinom ve mide MALT lenfoması</b> ile ilişkilidir.{s} Gastrik ülserlerin yaklaşık %80’inden, <b>duodenal ülserlerin %90’ından</b> sorumludur.',
 '★ <b>Reflü ile ilişkisi yoktur (ters ilişkilidir)</b>; mide kardia kanseriyle de ilişki saptanmamıştır. “Hangisinde antibiyotik önerilmez?” sorusunun cevabı bu yüzden <b>özofageal reflüdür</b>.{s}',
 'En önemli kaynak insandır, bulaş oraldır.']},
{t:'H. pylori’nin kimliği',pg:'slayt 23–24',tag:'sinav',odak:1,akis:[
 '{h} ★ Spiral Gram negatif basil, kutup kamçılarıyla <b>tirbuşon hareketi</b> yapar.{s} Eski kültürde yuvarlaklaşıp <b>kokoid</b> biçime dönebilir.',
 '{h} ★ <b>Üreaz pozitiftir.</b> {h} <b>Karbonhidratı kullanmaz</b>, enerjisini <b>amino asitlerden</b> alır.',
 {f:'e5kar',c:'Safra ayrımı yerlerini açıklar: biri bağırsakta, öteki midede'},
 'Üremesi zordur: kan, serum, kömür gibi zengin katkı, mikroaerofil ortam ister. Safrada 30 dakikada ölür; bu yüzden bağırsakta değil midede yaşar.']},
{t:'Virülans faktörleri ve ülser',pg:'slayt 25–26',tag:'sinav',odak:1,akis:[
 'Bakterinin sırayla aşması gereken engeller var: <b>asit, mukus, atılma, bağışıklık</b>. {h} Her faktörü aştığı engelle eşleştir:',
 {f:'e5vir',c:'Alet → aştığı engel'},
 '★ <b>Üreaz</b> üreyi amonyağa çevirip çevresindeki asidi nötrler; ilk ve en önemli adımdır.{s}',
 {f:'e5ulc',c:'Hayatta kal → tutun → hasar ver'},
 '<b>VacA</b> vakuol yapan sitotoksindir, <b>CagA</b> hücre içi düzenleyici proteinlerle etkileşir. LPS’sindeki <b>Lewis antijenleri</b> insanınkine benzer; tanınmadığı için enfeksiyon kronikleşir.']},
{t:'H. pylori tanısı ve takibi',pg:'slayt 28–32',tag:'sinav',odak:1,akis:[
 'İki soru farklıdır: “bakteri <b>şu an</b> var mı?” ve “hasta <b>hiç</b> karşılaştı mı?”. Tedavi kararı ilk soruya bağlıdır.',
 {f:'e5tan',c:'Canlı bakteriyi gösteren testler takipte de işe yarar'},
 '{h} ★ <b>Antikor yalnız karşılaşmayı gösterir; tanı ve tedavi takibinde kullanılmaz.</b> Tersini söyleyen ifade yanlış şık oldu.{s} Önce IgM, sonra IgG ve IgA yükselir.',
 '★ <b>Kültür rutin tanıda kullanılmaz</b>; üremesi 2 haftayı bulur, daha çok antibiyotik duyarlılığı için yapılır.{s}',
 'Biyopside Giemsa ya da Warthin-Starry ile kıvrık basiller görülür. {h} Üreaz testi, hızlı antijen testi ve moleküler yöntemler de kullanılır; üre nefes testi üreaza dayanır.']},
{t:'Tedavi ve korunma',pg:'slayt 33–34',tag:'cok',akis:[
 'Asit varken antibiyotik zayıf kalır, tek ilaç da direnç doğurur. ★ Bu yüzden tedavi <b>proton pompa inhibitörü + kombine antibiyotiktir</b>.{s} Seçenekler: <b>klaritromisin, amoksisilin, metronidazol, tetrasiklin</b>.',
 'Bakteriyi yok etmek ülserin yanında kanser gelişimini de azaltır.',
 'Kolonizasyon <b>sosyoekonomik düzeyle ters orantılıdır</b>: gelişmiş ülkede erişkinde %40-45, düşük düzeyde %70-90. Temiz su ve hijyen korur.']}
];
const q=[
['Campylobacter enfeksiyonlarında en sık izole edilen tür hangisidir?','C. jejuni','C. coli','C. fetus','C. upsaliensis','C. lari'],
['Campylobacter’in insana en sık bulaş yolu hangisidir?','Az pişmiş kümes hayvanı eti','Kene ısırığı','Damlacık','Cinsel temas','Kan transfüzyonu'],
['Gram boyamada martı kanadı görünümü hangi bakteriye özgüdür?','Campylobacter','Shigella','Salmonella','Proteus','Vibrio'],
['Bağışıklığı baskılanmışta sepsis ve septik abortus yapan tür hangisidir?','C. fetus','C. jejuni','C. coli','H. pylori','C. upsaliensis'],
['Campylobacter ishalinde dışkı mikroskopisinde ne beklenir?','Lökosit ve eritrosit','Yalnız mukus','Yağ damlacıkları','Hücre görülmez','Maya hücreleri'],
['C. jejuni’nin üreme koşulu hangisidir?','42 °C, mikroaerofil','42 °C, anaerop','25 °C, aerop','37 °C, anaerop','4 °C, mikroaerofil'],
['Campylobacter için seçici besiyeri hangisidir?','Skirrow','Löwenstein-Jensen','TCBS','Simmons sitrat','Çikolata agar'],
['Campylobacter örneği için kullanılan taşıma besiyeri hangisidir?','Cary-Blair','Clark-Lubs','EMB','MacConkey','Müller-Hinton'],
['Campylobacter enfeksiyonundan sonra gelişebilen sinir hastalığı hangisidir?','Guillain-Barré sendromu','Multipl skleroz','Myastenia gravis','Tetanos','Poliomiyelit'],
['Campylobacter sonrası sinir hasarının mekanizması hangisidir?','Antijenik benzerlik','Nörotoksin salınımı','Sinire doğrudan invazyon','Vitamin eksikliği','Damar tıkanması'],
['Campylobacter enfeksiyonunda ilk seçenek antibiyotik hangisidir?','Eritromisin','Penisilin','Seftriakson','Sülfonamid','Vankomisin'],
['Campylobacter için hangisi yanlıştır?','Üreaz üreterek dışkıyı alkali yapar','Oksidaz pozitiftir','Mikroaerofil ortamda ürer','Karbonhidratları fermente etmez','Polar kamçısıyla hareketlidir'],
['Campylobacter’in tutunmasında majör adezin hangisidir?','PEB1','VacA','CagA','P fimbria','Protein A'],
['C. jejuni’nin ince bağırsağa yerleşmesini kolaylaştıran özelliği hangisidir?','Safrada üreyebilmesi','Üreaz yapması','Spor oluşturması','Laktoz kullanması','Asitte çoğalması'],
['Campylobacter’de giderek artan direnç hangi ilaç grubunadır?','Kinolonlar','Makrolidler','Karbapenemler','Glikopeptidler','Polimiksinler'],
['H. pylori hangisiyle ilişkili değildir?','Özofageal reflü','Peptik ülser','Gastrit','Mide MALT lenfoması','Gastrik adenokarsinom'],
['H. pylori’nin mide asidinden korunmasını sağlayan enzim hangisidir?','Üreaz','Musinaz','Fosfolipaz','Katalaz','Süperoksit dismutaz'],
['H. pylori’nin hareketi nasıl tanımlanır?','Tirbuşon','Yuvarlanma','Buğu gibi yayılma','Kayma','Takla atma'],
['H. pylori enerjisini hangisinden sağlar?','Amino asitler','Laktoz','Glukoz','Sitrat','Yağ asitleri'],
['VacA hücrede ne yapar?','Vakuol oluşturur','Mukusu eritir','Asidi nötrler','Kamçıyı yapar','Demiri bağlar'],
['H. pylori’nin mukus tabakasını eritmesini sağlayan nedir?','Musinaz ve fosfolipaz','CagA ve VacA','Katalaz ve SOD','Lewis antijenleri','PEB1 ve LPS'],
['Lewis antijenlerinin H. pylori enfeksiyonuna katkısı nedir?','Kronikleşmeye yol açması','Asidi artırması','Kamçıyı güçlendirmesi','Safraya direnç sağlaması','Spor yapımını başlatması'],
['H. pylori tedavisinin başarısını izlemede hangisi kullanılmaz?','Serumda antikor','Üre nefes testi','Dışkıda antijen','Biyopside histoloji','Hızlı üreaz testi'],
['H. pylori kültürünün başlıca kullanım amacı nedir?','Antibiyotik duyarlılığı','Rutin tanı','Tarama testi','Tedavi takibi','Aşı seçimi'],
['Mide biyopsisinde H. pylori’yi göstermek için hangi boya kullanılır?','Warthin-Starry','EZN','Çini mürekkebi','Sudan siyahı','Kongo kırmızısı'],
['H. pylori tedavisinde antibiyotiklere eklenen ilaç grubu hangisidir?','Proton pompa inhibitörü','Kortikosteroid','Antikolinerjik','Laksatif','Diüretik'],
['H. pylori ile en güçlü ilişkili ülser hangisidir?','Duodenal ülser','Özofagus ülseri','Jejunal ülser','Kolon ülseri','Ağız ülseri'],
['Eski kültürlerde H. pylori hangi biçime dönebilir?','Kokoid','Sporlu basil','Dallanan iplik','Tetrad kok','Uzun filament'],
['H. pylori’yi C. jejuni’den ayıran özellik hangisidir?','Üreaz pozitifliği','Gram negatif olması','Mikroaerofil olması','Kamçılı olması','Kıvrık olması'],
['H. pylori kolonizasyon oranı hangi durumda artar?','Sosyoekonomik düzey düştükçe','Hijyen iyileştikçe','Temiz suya erişim arttıkça','Reflü geliştikçe','Asit salgısı arttıkça']
];
const tm=[['Martı kanadı','Uç uca gelmiş iki kıvrık Campylobacter basilinin görünümü.'],['Mikroaerofil','Az oksijenli ortamda üreyen bakteri.'],['PEB1','Campylobacter’in majör adezini.'],['Skirrow besiyeri','Campylobacter için antibiyotikli seçici besiyeri.'],['Cary-Blair','Dışkı örneği için taşıma besiyeri.'],['Guillain-Barré sendromu','Enfeksiyon sonrası antikorların periferik sinire saldırması.'],['VacA','H. pylori’nin vakuol yapan sitotoksini.'],['CagA','H. pylori’nin hücre içi düzenleyici proteinleri bozan proteini.'],['Üre nefes testi','Üreazın üreyi parçalamasına dayanan H. pylori testi.'],['MALT lenfoması','H. pylori iltihabı zemininde gelişen mide lenfoması.'],['Kokoid form','Eski kültürde H. pylori’nin yuvarlaklaşmış hali.']];
module.exports={id:'m-campy',tab:'M5. Campylobacter ve Helicobacter',grp:'Mikrobiyoloji',title:'M5. Campylobacter ve Helicobacter',date:'Doç. Dr. Tayfur Demiray',S,secs,q,tm};
