const {kutu,dikey,karsi}=require('./ortak.js');
const S={
 c3vir:kutu('Silah ve hastalık','E. coli virülans faktörleri','--D',[['Tip 1 fimbria → mesane','sistit'],['P fimbria → üriner epitel','piyelonefrit'],['K1 kapsülü → bağışıklıktan kaçış','yenidoğan menenjiti'],['LT, ST toksini → sıvı kaybı','ETEC ishali'],['Shiga toksini → endotel','HÜS']]),
 c3uri:dikey('Bağırsaktan böbreğe','bakteri aşağıdan yukarı çıkar','--M',['Bağırsaktan üretraya geçer','Mesaneye tutunur: yanma, sık idrar','Böbreğe çıkar: ateş, yan ağrısı','Kana karışabilir: ürosepsis']),
 c3ayr:karsi('E. coli mi, Klebsiella mı?','hocanın iki yıldızlı tablosu','--A',['E. coli','K. pneumoniae'],[['Hareket','çoğu hareketli','hareketsiz'],['Kapsül','bazı suşlarda (K1)','belirgin'],['Laktoz','pozitif','pozitif'],['İndol','pozitif','negatif'],['Üreaz','negatif','pozitif'],['MacConkey','pembe','pembe, mukoid']]),
 c3kle:kutu('Klebsiella nereye gider?','hastanedeki giriş kapısına göre','--E',[['Ventilatör','pnömoni'],['İdrar sondası','idrar yolu enfeksiyonu'],['Damar içi kateter','kan dolaşımı enfeksiyonu'],['Hipervirülan suş','karaciğer apsesi, göz, MSS']]),
 c3sep:dikey('Endotoksinden sepsise','düşman değil, abartılı yanıt','--D',['LPS kana karışır','TNF-α, IL-1, IL-6 salınır','Düzensiz konak yanıtı','Organ işlev bozukluğu, septik şok']),
 c3dir:kutu('Direnç enzimleri','neyi parçalıyor?','--G',[['GSBL (CTX-M)','penisilin, sefalosporin'],['Karbapenemaz','KPC, NDM, OXA-48 → karbapenem'],['Zar geçirgenliği ↓','enzimle birlikte karbapenem direnci']])
};
const secs=[
{t:'İki komşunun ortak yanı',pg:'slayt 2',tag:'mantik',akis:[
 '<i>E. coli</i> ile <i>K. pneumoniae</i> aynı ailenin iki üyesidir ve aynı evde, bağırsakta oturur. Orada bulunmaları <b>hastalık demek değildir</b>; sorun başka bölgeye geçince başlar.',
 '★ İkisi de <b>Gram negatif çomak, fakültatif anaerop, glukozu fermente eder, oksidaz negatiftir</b>. Gram boyamada ikisi de pembe görünür; bu görünüm tek başına türü söylemez.']},
{t:'E. coli ve idrar yolu',pg:'slayt 3',tag:'cok',akis:[
 'Üretra bağırsağa yakındır; bakteri bulaşır, idrarla atılmamak için de epitele <b>tutunur</b>. ★ <i>E. coli</i> idrar yolu enfeksiyonlarının <b>en sık etkenidir</b>.',
 {f:'c3uri',c:'Belirti, bakterinin ne kadar yukarı çıktığını söyler'},
 '★ <b>Yanma ve sık idrar</b> alt idrar yolunu (sistit), <b>ateş ve yan ağrısı</b> böbreği (piyelonefrit) düşündürür.']},
{t:'Virülans faktörleri tablosu',pg:'slayt 5–6',tag:'sinav',odak:1,akis:[
 'Bir suşun hangi hastalığı yapacağını taşıdığı silah belirler. Tutunma faktörü yerini, toksini hasarını seçer.',
 '{h} Hoca bu tabloya iki yıldız koydu, faktör ile hastalığı eşleştir:',
 {f:'c3vir',c:'Tip 1 aşağıda, P yukarıda (Piyelonefrit)'},
 '{h} <i>E. coli</i> bir <b>indeks bakteridir</b>: suda ya da gıdada bulunması <b>fekal kontaminasyonu</b> gösterir. Bağırsakta yaşadığı için varlığı dışkı bulaştığının kanıtıdır.',
 'Bağırsak duvarı bozulursa <b>peritonit ve karın içi apse</b> de yapar.']},
{t:'Altı patotip ve HÜS',pg:'slayt 7–8',tag:'sinav',odak:1,akis:[
 'Patotipler M2’deki tabloyla aynıdır; tablolar örtüştüğü için <b>klinik tek başına patotipi göstermez</b>. ETEC seyahat ishali, EPEC bebek ishali, EIEC <i>Shigella</i> benzeri tablo, EAEC uzayan ishal yapar.',
 '{h} ★ Hocanın ayırdığı <b>STEC’tir</b>: <b>kanlı olabilen ishal ve HÜS riski</b>.',
 'O157:H7 en ünlü serotiptir ama tek değildir. ★ HÜS’te <b>mikroanjiyopatik hemolitik anemi, trombosit düşüklüğü ve akut böbrek hasarı</b> birlikte görülür. Antibiyotik bu riski artırabileceği için önerilmez.']},
{t:'Klebsiella’nın gücü: kapsül',pg:'slayt 4',tag:'sinav',akis:[
 '★ <i>K. pneumoniae</i>’nin <b>en önemli virülans faktörü kalın polisakkarit kapsülüdür</b>.{s} Fagosit kaygan yüzeyi tutamaz.',
 '★ Aynı kapsül koloniyi <b>mukoid</b> (sümüksü) gösterir. “Mukoid koloni, indol negatif, sitrat pozitif, hastane etkeni” tarifi <i>Klebsiella pneumoniae</i>’dir.{s}',
 'İki yardımcısı daha vardır: <b>sideroforla</b> demir toplar, kateter gibi yüzeylerde <b>biyofilm</b> yapıp enfeksiyonu uzatır.']},
{t:'Klebsiella enfeksiyonları',pg:'slayt 9–10',tag:'cok',odak:1,akis:[
 'Klasik <i>Klebsiella</i> hastanede, bir aletin açtığı kapıdan girer.',
 {f:'c3kle',c:'Alet neredeyse enfeksiyon orada'},
 'Koyu, kanlı balgam ünlüdür ama {h} tek başına etkeni göstermez; <b>kültür</b> gerekir.',
 '★ <b>Hipervirülan</b> suşlar farklıdır: <b>önceden sağlıklı</b> kişide, toplumda <b>karaciğer apsesi</b> yapar, göze ve merkezi sinir sistemine yayılabilir. {h} Kolonisi ip gibi uzayan <b>mukoid</b> kıvamdadır; bu bulgu tek başına hipervirülansı kanıtlamaz.']},
{t:'E. coli mi, Klebsiella mı?',pg:'slayt 12–13',tag:'sinav',odak:1,akis:[
 'İkisi de laktoz pozitif olduğundan MacConkey’de ikisi de pembedir; renk ayırt ettirmez. {h} Hocanın iki yıldız koyduğu tablo:',
 {f:'c3ayr',c:'Laktoz aynı; hareket, indol ve üreaz ayırır'},
 '★ Sınavda sorulan ayırt ettirici test <b>harekettir</b>.{s} ★ <b>İndol pozitif, sitrat negatif, laktoz pozitif ve EMB’de metalik yeşil parlaklık</b> tarifi <i>E. coli</i>’dir; iki kez soruldu.{s}',
 'Tuzak: <i>K. pneumoniae</i> genellikle indol negatifken <b><i>K. oxytoca</i> çoğunlukla indol pozitiftir</b>.']},
{t:'Örneği yorumlamak',pg:'slayt 11, 18',tag:'cok',akis:[
 'Üreyen bakteri tek başına hastalık değildir; <b>nereden alındığı ve hastanın belirtisi</b> sonucu anlamlı kılar.',
 'İdrarda üredi ama belirti yok: <b>asemptomatik bakteriüri</b>; gebelik ve mukozayı zedeleyen girişim dışında tedavi edilmez. Solunum örneğinde üredi: <b>kolonizasyon</b> olabilir, klinik ve görüntüleme desteklemelidir. Kanda üredi: <b>odağı ara</b>. Kanlı ishal var: <b>Shiga toksini</b> testi iste.']},
{t:'Direnç: GSBL ve karbapenemaz',pg:'slayt 14–16',tag:'sinav',akis:[
 'Bakteri ilacı hedefe varmadan parçalar. Hangi enzimi taşıdığı, elinde hangi ilacın kaldığını belirler.',
 {f:'c3dir',c:'Enzim genişledikçe seçenek azalır'},
 '★ <b>CTX-M</b> önemli bir GSBL ailesidir; GSBL üreten suş <b>florokinolona da</b> dirençli olabilir, her ilaç ayrı değerlendirilir. ★ <b>KPC, NDM ve OXA-48</b> karbapenemi parçalar.',
 'Karbapenem direnci yalnız <i>Klebsiella</i>’ya özgü değildir, <i>E. coli</i>’de de olur; direnç sonucu <b>türü göstermez</b>.',
 'Antibiyogramda <b>S</b> standart dozla, <b>I</b> artırılmış maruziyetle duyarlı, <b>R</b> dirençli demektir.']},
{t:'Endotoksin ve sepsis',pg:'slayt 17',tag:'cok',akis:[
 'Gram negatif bakterinin dış zarındaki LPS, bağışıklık sistemi için alarmdır. Alarm bir bölgede yararlıdır, bütün kanda çalarsa organları yıkar.',
 {f:'c3sep',c:'Hasarı yapan, düzensizleşen konak yanıtıdır'},
 '★ LPS’nin tetiklediği aracılar <b>TNF-α, IL-1 ve IL-6’dır</b>. Enfeksiyonla birlikte <b>bilinç değişikliği, hipotansiyon ya da idrar azalması</b> sepsis alarmıdır.']}
];
const q=[
['E. coli ve K. pneumoniae için ortak olan özellik hangisidir?','Oksidaz negatiflik','Hareketlilik','İndol pozitifliği','Üreaz pozitifliği','Mukoid koloni'],
['İdrar yolu enfeksiyonlarının en sık etkeni hangisidir?','Escherichia coli','Klebsiella pneumoniae','Proteus mirabilis','Enterobacter cloacae','Serratia marcescens'],
['Ateş ve yan ağrısı hangi tabloyu düşündürür?','Piyelonefrit','Sistit','Üretrit','Asemptomatik bakteriüri','Vajinit'],
['Tip 1 fimbria hangi hastalıkla ilişkilidir?','Sistit','Piyelonefrit','Yenidoğan menenjiti','HÜS','Seyahat ishali'],
['P fimbria hangi hastalıkla ilişkilidir?','Piyelonefrit','Sistit','Seyahat ishali','Pnömoni','HÜS'],
['K1 kapsülünün ilişkili olduğu hastalık hangisidir?','Yenidoğan menenjiti','Piyelonefrit','Sistit','Karaciğer apsesi','HÜS'],
['LT ve ST toksinleri hangi patotipte bulunur?','ETEC','EPEC','EIEC','EAEC','STEC'],
['Shiga toksininin başlıca hedefi nedir?','Damar endoteli','Mesane epiteli','Alveol makrofajı','Kas-sinir kavşağı','Mide mukozası'],
['Suda E. coli bulunması neyi gösterir?','Fekal kontaminasyon','Yüksek tuz oranı','Kimyasal kirlilik','Düşük pH','Aşırı klorlama'],
['Kanlı ishal ve HÜS riski taşıyan patotip hangisidir?','STEC','ETEC','EPEC','DAEC','EAEC'],
['HÜS’teki aneminin tipi hangisidir?','Mikroanjiyopatik hemolitik','Demir eksikliği','Megaloblastik','Aplastik','Orak hücreli'],
['K. pneumoniae’nin en önemli virülans faktörü hangisidir?','Polisakkarit kapsül','Peritrik flagella','Hemolizin','Spor yapısı','Shiga toksini'],
['Klebsiella kolonilerinin mukoid görünmesinin nedeni nedir?','Kapsül','Pigment','Kamçı','Spor','Endotoksin'],
['Kateter yüzeyinde enfeksiyonun sürmesine katkı sağlayan yapı hangisidir?','Biyofilm','Lipit A','Shiga toksini','P fimbria','Endospor'],
['Mukoid koloni yapan, indol negatif, sitrat pozitif hastane etkeni hangisidir?','Klebsiella pneumoniae','Escherichia coli','Proteus mirabilis','Salmonella Paratyphi','Shigella sonnei'],
['Önceden sağlıklı kişide karaciğer apsesi yapabilen etken hangisidir?','Hipervirülan K. pneumoniae','Enterotoksijenik E. coli','Shigella sonnei','Serratia marcescens','Providencia stuartii'],
['E. coli ile Klebsiella ayrımında kullanılabilecek test hangisidir?','Hareket','Katalaz','Oksidaz','Laktoz','Glukoz'],
['EMB agarda metalik yeşil parlaklık hangi bakteriyi düşündürür?','Escherichia coli','Klebsiella pneumoniae','Proteus vulgaris','Shigella flexneri','Salmonella Typhi'],
['İndol pozitif, sitrat negatif, laktoz pozitif bakteri hangisidir?','Escherichia coli','Klebsiella pneumoniae','Enterobacter cloacae','Serratia marcescens','Proteus mirabilis'],
['Çoğunlukla indol pozitif olan Klebsiella türü hangisidir?','K. oxytoca','K. pneumoniae','K. aerogenes','K. ozaenae','K. rhinoscleromatis'],
['Üreaz testi genellikle negatif olan hangisidir?','Escherichia coli','Klebsiella pneumoniae','Proteus mirabilis','Morganella morganii','Proteus vulgaris'],
['MacConkey agarda E. coli ve Klebsiella neden ayırt edilemez?','İkisi de laktozu fermente eder','İkisi de üreaz negatiftir','İkisi de hareketsizdir','İkisi de indol pozitiftir','İkisi de H₂S üretir'],
['Ventilatöre bağlı hastada solunum örneğinde üreme olması tek başına ne anlama gelebilir?','Kolonizasyon','Kesin pnömoni','Sepsis','Laboratuvar hatası','Bakteriyemi'],
['CTX-M hangi enzim ailesindendir?','GSBL','Karbapenemaz','Üreaz','Koagülaz','DNaz'],
['Hangisi karbapenemazdır?','KPC','CTX-M','AmpC','Triptofanaz','Peroksidaz'],
['Karbapeneme dirençli bir izolat hakkında hangisi doğrudur?','Tür tek başına direnç sonucundan anlaşılmaz','Kesin olarak K. pneumoniae’dir','E. coli olamaz','Mutlaka NDM taşır','Her zaman kolonizasyondur'],
['Karbapenemaz olmadan karbapenem direncine katkı sağlayan durum hangisidir?','Dış zar geçirgenliğinin azalması','Kapsülün kaybolması','Laktoz fermentasyonunun artması','Kamçı sayısının artması','İndol üretiminin durması'],
['Antibiyogramda doz artırılsa da başarısızlık olasılığı yüksek olan kategori hangisidir?','R','S','I','Hem S hem I','Hiçbiri'],
['LPS’nin salınımını tetiklediği aracılardan biri hangisidir?','TNF-α','İnsülin','Eritropoietin','Gastrin','Renin'],
['Enfeksiyonlu hastada hangisi sepsis şüphesini artırır?','Hipotansiyon','Hafif burun akıntısı','İştah artışı','Kilo artışı','Kaşıntı']
];
const tm=[['Üropatojenik E. coli','Mesane ve böbrek epiteline tutunabilen E. coli.'],['Tip 1 fimbria','Mesane epiteline tutunmayı sağlayan, sistitle ilişkili uzantı.'],['P fimbria','Üriner epitele bağlanan, piyelonefritle ilişkili uzantı.'],['İndeks bakteri','Varlığı fekal kontaminasyonu gösteren bakteri.'],['LT / ST','ETEC’in ısıya duyarlı ve ısıya dayanıklı enterotoksinleri.'],['Mukoid koloni','Kapsül nedeniyle sümüksü görünen koloni.'],['Biyofilm','Yüzeye yapışmış, korunaklı bakteri tabakası.'],['Hipervirülan K. pneumoniae','Sağlıklı kişide karaciğer apsesi yapabilen suş.'],['Karbapenemaz','Karbapenemi parçalayan enzim (KPC, NDM, OXA-48).'],['Sepsis','Enfeksiyona düzensiz konak yanıtıyla gelişen, yaşamı tehdit eden organ bozukluğu.']];
module.exports={id:'m-ecoli',tab:'M3. E. coli ve Klebsiella',grp:'Mikrobiyoloji',title:'M3. Escherichia coli ve Klebsiella',date:'Prof. Dr. Mustafa Altındiş',S,secs,q,tm};
