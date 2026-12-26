# Sınav Haftası Asistanı — CardiacAI (devir notu)

Tıp fakültesi öğrencileri için kurul (ders kurulu) sınav planlayıcısı. Yapay zeka dersi ödevi, grup adı **CardiacAI**.
Proje sahibi: Yasin (Türkçe, samimi ve kısa yazar; hızlı yazdığı için yazım hataları olur).

## Önemli çalışma kuralları
- **Yasin'in istemediği özelliği ekleme.** Bir şey eklemek gerekiyorsa önce sor ("ekleme demedim mi").
- Cevaplar Türkçe, kısa, adım adım. Değişiklikten sonra ne değiştiğini maddelerle söyle.
- Her değişikliği test et (headless Chrome + sahte API ile), commit et ve main'e push et (Vercel). Netlify'a sadece "yayınla" ile `[yayinla]` commit'i gider.

## Yayın düzeni (10 Ara 2026'dan beri)
- **Kullanıcılar Vercel'i kullanır** (https://sinav-asistani-ten.vercel.app). Her iş test edilip `git push origin main` ile Vercel'e gider (kredisiz). `onizleme` dalı silindi (15 Ara), kullanılmıyor; önizleme yok, iş direkt main'e.
- İki site **aynı Upstash veritabanını** kullanır (15 Ara kontrol: /api/library ve /api/notes aynı) → hesaplar, kurullar, notlar ortak; aktarma gerekmez.
- **Netlify sadece hocaya sunum** (https://sinav-asistani.netlify.app). `netlify.toml` `ignore`: son commit mesajında `[yayinla]` yoksa Netlify build'i atlar.
- Yasin **"yayınla"/"release"** deyince: `git commit --allow-empty -m "[yayinla] vX.Y.Z"` + `git push origin main` → Netlify (15 kredi). Kredi takibi aşağıda.

## Sohbet düzeni (hak tasarrufu)
- Yasin her işe **yeni sohbet** açar; başlangıç metni "Sohbet Başlatıcı" sayfasından gelir (https://claude.ai/artifact/496TrRXXLFD4CyT7qdwRwh, kenar çubuğunda sabitli). Bu notu + aşağıdaki "Son durum"u okuyup başla. Büyük dosyaların tamamını okuma, `grep -n` ile gereken yeri bul.
- Yasin **"bitti"** deyince: "Son durum"u güncelle (kalıcı bilgiyi ilgili bölüme taşı; yarım kalan/sıradaki işler en fazla 5 kısa madde; eskiyen maddeleri sil, notu şişirme), commit et, `git push origin main` (Vercel, 0 kredi). Cevap tek satır: "Kaydedildi, yeni sohbete geçebilirsin."
## Son durum
- v1.4.1 (24 Ara) Vercel + Netlify: ders programında ✓/✗ basınca tablo başa dönmüyor (`renderWeek` aynı haftada `.wk-wrap` scrollLeft korur, `apply` dikey kaymayı düzeltir).
- v1.4.0 (17 Ara) Vercel'de: not hesaplayıcı ilk açılışta 4 soru (`root.calc.setup`: tip/diger, gec, muafVar+muaf, hedef; `calcSetupHTML`, ⚙️ `data-cwz="reset"`); tıp değilse "Kurul notu" sekmesi yok, kurul→ders. Ders programı sınav haftasına kadar gider, sınav günü `td.exam-c`; butonlarda `touch-action:manipulation`.
- v1.3.9 (10 Ara): Arşiv'de not hesaplayıcı (`renderCalc`, `root.calc`: kurul notu / yıl ortalaması / gereken not / final).
- v1.3.8 (7 Ara): Kurul 2 notlarının yeni düzeni (`extras/notlar-duzen.py`) + güncel Kurul 2 notları (bakteri/immünoloji ağaçları). Yasin "yayınla"/"release" demeden yayınlama.
- Kurul 3-4-5 not şablonu kuralları hazır: Asta240/sohbet-baslatici → `templates/KURUL_PLAN.md`; yeni kurullar doğrudan bu sitede, bu düzenle.
- v1.4.2 (26 Ara) Vercel'de: Kurul 3'e 8 slayt (F1 Tiroit, F2 Pankreas, H1 Üriner, M1 Tanı, M2 Enterobacterales, M3 E. coli-Klebsiella, M4 Enterobacter-Serratia, M5 Campylobacter-Helicobacter) + Testler > Çıkmış sorular (323 soru, 6 ders). Netlify'da yok ("yayınla" bekliyor). Slaytlardaki TUS soruları istenmedi, konmadı.
- Kurul 3 görünüm (Yasin istedi): hocanın dediği yer için bölüm yeşile boyanmaz (çizgi, etiket, yeşil numara yok), sadece cümlede küçük ★.
- Kurul 3 hocaya sorulacak iki çelişki: C. freundii lizin/ONPG ve Hafnia üreaz (slayt metni ile tablosu ters; derste not düşüldü).
- Önerildi, seçilmedi: notlar↔site bağlantısı (slayt bitince konu %, konudan nota 📘, yanlışlar plana, sınav sabahı listesi, seri); kurul sekmeleri kaydırınca sabit.
- Ayarlar ve giriş ekranı sadeleştirme açısından henüz gözden geçirilmedi.

## Yeni düzen (v1.3.6–1.3.7)
- Arka plan: `html{background:var(--bg)}` + `body::after` soluk çizimler (kitap, kalem, stetoskop…, SVG mask, `--k` renginde) + `body::before` bulanık lekeler, renkleri renk temasından (`--k`/`--kl`, otomatikte bölüme göre değişir). Kartlar hafif saydam.
- Ana sayfa: `#homeHello` selamlama (renderQuote yazar, ad `capName()` ile baş harf büyük), `#homeContinue.v2` ilerleme halkası (`.cont-ring --p`), sıra CSS `order`; ≥1000px iki sütun grid. `#homeSugg` öneri kutusu → `POST /api/library {action:"request",kurul:"💡 Öneri"}` (admin "Kurul istekleri ve öneriler").
- Menü: profil kartı `.nav-prof` (`renderNavProf`), "Kurul ekle" menüden kalktı (Kurullarım'da `.trk-add`), Arşiv Kurullarım'da sekme (`.trk-seg`), SSS → "Yardım" (sürüm notları butonu içinde). Telefonda alt menü `#tabbar` (`data-tb`, `data-tbplan` → aktif kurulun Çalışma planı), vurgu `body[data-view]` ile.

## Netlify kredi takibi
- Her yayın (push to main) 15 kredi, ayda 300 → **ayda en fazla 20 yayın**. Her "release/yayınla"da aşağıya tarih + sürüm ekle, bu ayın sayısını say ve Yasin'e tek satır söyle: "Bu ay N yayın, X kredi kaldı". 16+ olunca uyar (son 4 hak), 20'de yayınlama, sor. Yeni ayda listeyi sıfırla (eski ayı tek satır özetle).
- Aralık 2026: 6 Ara v1.3.1 · 6 Ara v1.3.2 · 6 Ara v1.3.4 · 6 Ara v1.3.5 · 6 Ara v1.3.7 · 7 Ara v1.3.8 · 24 Ara v1.4.1 (en az 7 yayın = 105 kredi, ≤195 kaldı; 6 Ara öncesi kayıt yok, Netlify panelinden kontrol edilebilir).

## Sadeleştirmeler (v1.3.1–1.3.4)
- Kurul sayfası: tek "Başlarken" kutusu `renderSteps()` (`#kSteps`, adımlar + sekme açıklaması, bitince gizli; `#tabTip` artık kullanılmıyor), başlıkta sınav tarihi yok, Bugün kartında saat sayacı ve buton ipucu yok, boş planda "⚡ Otomatik plan yap / ✍️ Kendim seçeyim".
- Çalışma planı haftalara bölünür `weekGroups()` (Bu hafta / Gelecek hafta / N. hafta, `PLAN_WK` aç-kapa, boş hafta `.wk-empty` soluk); konu etiketleri basınca açılır (`PLED`). Elle planda verdict elle plana göre (eklenmemiş konu saati / fazla dolu gün).
- Ana sayfa: `#homeGo` gizli (Bugünün özeti yeterli), söz kartı sade, `header h1` küçük (≥768px gizli), "Devam et" kartında sadece gün + %, istatistik/rozet/SSS `#homeMore` "Daha fazla" içinde. Menüde "Notlar & slaytlar" → **"Paylaşılan linkler"**.
- Notlar: site temasıyla açılır (`noteTheme()`), "Bütün testleri sıfırla" ve "Senkron" yazısı script ile kaldırılır.

## Kurul notları (v1.3.2)
- Not sayfaları `notlar/kurul-N.html` (Yasin'in claude.ai not artifact'inin kopyası; testler, yanlışlar, terimler içinde). Kurul sayfasında 4. sekme "📘 Slayt notları" (`data-tab="notes"`, `#notesTab`): sekmede portal kartı + ENTER butonu (klavyede Enter da) → `openPortal()` tam ekran `#portal` (daire açılma animasyonu, iframe), sağ üstte ✕ / Esc / geri tuşu `closePortal()`; iframe geçmişe kayıt eklemesin diye src hazır yeni iframe konur, kapanışta `history.go`. Not sayfasında ☰ menü ≥900px solda hep açık (`/*SA-side*/` stili); eşleşme `kurulNo(ad)` ile `NOTES` (src) üzerinden.
- **Kurul 2 kaynağı:** Yasin'in bu (SA sohbetlerinin açıldığı) hesabındaki "Kurul 2" (`b5844eaf-9ae9-43b6-98af-d417ef69b9fb`, herkese açık, sürüm `1796484605-0582`) ve "Kurul 2 · Yasin" (`73d0ffcb-d475-4fd2-97fc-1a78a424744e`, sürüm `1796724175-0768`). Diğer hesaptaki Kurul 2 bunların aynısı; buradakiler güncellenince o da güncellenir. Sitedeki kopya diğer hesaptan yüklenen dosya (7 Ara güncellendi, ≈2,3 MB), bu hesaptakinden (≈1,9 MB) farklı olabilir. Diğer hesaptaki eski "Kurul 2 · Yasin" (WLQVvuee9FetniFyCzpCWF, `ed8ea268…`) **kaynak değil, ondan güncelleme yapma.**
- **Kural + otomatik güncelleme (dosya yükletmeden):** SA sohbeti başında `get_artifact 73d0ffcb-d475-4fd2-97fc-1a78a424744e` → sürüm yukarıdakinden farklıysa Yasin'e söyle ve: `read_file(slug, paths=["index.html"])` (sohbete okumaz, dosyayı diske kaydeder; çıktıdaki yolu kullan) → `python3 extras/notlar-ekle.py YOL 2 "Kurul 2 - Slayt Notları"` → `python3 build.py` → test → commit → `git push origin main` (Vercel) → buradaki sürüm numaralarını güncelle. Sayfa açılamıyorsa (yanlış hesap) HTML yüklemesini iste. Netlify için "yayınla" beklenir.
- Ekleme/güncelleme: Yasin HTML'i yükler → `python3 extras/notlar-ekle.py DOSYA.html N "Kurul N - Slayt Notları"` → `python3 build.py`. Script devir notunu siler, başlığı koyar, localStorage anahtarlarını `kN:` önekiyle ayırır (kurullar karışmasın), `NOTES`'a ekler. Netlify build `notlar/*.html`'i dist'e kopyalar. Bulut senkronu (claude.use) burada çalışmaz; onun yerine v1.3.5'ten beri not verisi hesaba kaydedilir: shim her değişiklikte `parent.saNoteSync()` çağırır → `pushNotes()` `kN:` anahtarlarını (Route/Pos/Dev/Acc/An hariç, `NOTE_SKIP`) `root.noteData={t,d}`e yazar → sunucu; `syncNotesIn()` (applyRemote + saPoll) daha yeni ise localStorage'a geri yazar (cihaz zamanı `sa-note-t:KOD`).

## Not sayfası düzeni (KURUL_PLAN 5. adım)
- `extras/notlar-duzen.py notlar/kurul-N.html` (v1.3.8'de yayında): not sayfasına site düzenini uygular (yan menü ikonlu Ana sayfa/Slaytlar/Testler/Terimler + Ayarlar>Yedek, ana sayfada renkli büyük kutucuklar → kaldığın yerden → ilerleme, üst çubukta sadece küçük ‹ geri (sayfa geçmişi), sade slayt menüsü (bölüm numaraları + slayt kartları), tek kart slayt başlığı, son bölümde "Testine geç / Sonraki slayt"). `notlar-ekle.py` her güncellemede bunu kendisi çağırır; kaynak değişip bir parça bulunamazsa "UYARI" yazar.
- Plan dosyası: Asta240/sohbet-baslatici → `templates/KURUL_PLAN.md` (yeni kurul şablonu kuralları).
- **Kurul 3'e slayt ekleme:** her ders ayrı dosya `notlar-kaynak/k3/<ders>.js` (örnek: `tiroit.js`; soru biçimi `[soru, DOĞRU, 4 yanlış]`, şık yerini `ortak.js` dağıtır), sonra `notlar-kaynak/kurul-3.js` listesine adını SONA ekle (sıra değişirse test kayıtları değil ama terim/test numarası kayar) → `node <sohbet-baslatici>/templates/kurul/kur.js 3 notlar-kaynak/kurul-3.js .` → `python3 build.py`. İşaretler: `{h}` hocanın dediği (yeşil ★; Yasin'in/Hasan'ın slaytında KIRMIZI çizgi/yıldız), `<mark>` SARI çizilen, `★` kesin bil, `{s}` çıkmış ◆.
- **Çıkmışlar:** `notlar-kaynak/k3/cikmis.json` (biçim iskeletteki `const CK` yorumunda; sayfa `#ck`, `#ck-fiz`…). Yeni ders eklenince ilgili konu grubuna `les:"ders-id"` yaz ("Konuya git" çalışsın) ve sorulan yerlere `{s}` koy.
- **Kurul 3+ canlı içerik (17 Ara):** `kur.js` ayrıca `notlar-kaynak/kurul-N.json` yazar; Vercel'de not sayfası içeriği GitHub raw'dan çeker (Netlify/yerelde gömülü hali). `vercel.json` ignoreCommand = `tools/vercel-ignore.sh`: sadece `notlar-kaynak/`, `notlar/kurul-3+.html`, `*.md` değişince deploy yok. Push'tan önce `bash tools/vercel-ignore.sh; echo $?` (0 = deploy yok). Raw önbelleği yüzünden yeni slayt birkaç dakikada görünür.

## Parçalar
| Parça | Nerede | Not |
|---|---|---|
| Asıl site | https://sinav-asistani.netlify.app (bu repo; `netlify.toml` + `netlify/functions/api.js` adaptörü `api/*.js`'i çalıştırır) | **vercel.app Türkiye'de engelli (USOM)**, bu yüzden Netlify'a taşındı |
| Eski adres | https://sinav-asistani-ten.vercel.app (Vercel, hâlâ çalışır ama TR'de VPN'siz açılmaz) | `index.html` + `api/` |
| PDF Ayırıcı | https://claude.ai/artifact/Ds98xGWsqprjqbzfDFFvtT | claude.ai artifact; Claude kitapçığı okuyup **kurul kodu** (KRL1.…) üretir. Kaynağı: `extras/pdf-ayirici/` |
| Eski claude.ai sürümü | https://claude.ai/artifact/Vfzzj8XBE6L9LVLFrU7Lvg | Artık asıl site Vercel. Kaynak aynı (`src/`), STANDALONE=false |

claude.ai artifact'lerini sadece Yasin'in kendi Claude hesabındaki bir oturum güncelleyebilir; herkese açıkken güncellenemez (önce paylaşımı kapatması gerekir).

## Dosya yapısı
- `src/sinav-asistani.html` → **tek kaynak dosya**. Düzenlemeyi burada yap.
- `python3 build.py` → `index.html`'i üretir (başına `window.STANDALONE=true` ekler). **index.html'i elle düzenleme.**
- `api/_lib.js` Upstash Redis REST bağlantısı, kod üretimi (4 karakter, `23456789ABCDEFGHJKMNPQRSTUVWXYZ`; eski 6 karakterliler de geçerli), hız sınırları.
- `api/new.js` yeni kod · `api/data.js` GET/PUT veri (sunucu sürümü `updatedAt`; PUT `base` farklıysa 409) · `api/library.js` herkese açık "Hazır kurullar" kütüphanesi (silme: paylaşan ya da env `ADMIN_CODE`; silinen 10 dk `lib:trash:ID`de durur → `POST {action:"restore"}` ile geri alınır; admin `ban:true` ile paylaşanı (kod + IP hash) `lib:banned` set'ine ekler, kaydı `lib:bans` hash; `?bans=1` liste, `POST {action:"unban",by}` kaldırır).
- `api/notes.js` "Notlar & slaytlar": sadece link paylaşımı (`notes:list`), paylaşanın takma adı görünür; silme/geri al/yasak kütüphaneyle aynı mantık ve **aynı yasak listesi** (`lib:banned`).
- `api/admin.js` yönetici sayfası: kullanıcı listesi (kod + takma ad; `users` hash, `indexUser()` her PUT'ta günceller, eski hesaplar SCAN ile doldurulur), iletişim bilgisi (`admin:contact`, giriş ekranındaki “Kodumu unuttum” gösterir).
- `api/auth.js` giriş: kayıt (takma ad + e-posta + şifre, scrypt), giriş (takma ad ya da e-posta + şifre), eski koda şifre ekleme (`setpw`), Google (`GOOGLE_CLIENT_ID`, tokeninfo ile doğrulama, `google`/`linkgoogle`). Anahtarlar: `auth:user:KOD`, `auth:email:E`, `auth:byname:AD`, `auth:google:SUB`. Başarılı girişte istemciye hesabın kodu döner (kod = oturum). Admin `resetpw`. E-posta onayı: env `BREVO_API_KEY` + `MAIL_FROM` (isteğe bağlı `MAIL_NAME`) varsa kayıt ve her şifre ekleme/değiştirme 6 haneli kodla onaylanır (`auth:pending:E`, `auth:pendset:KOD`, 15 dk, 5 deneme; `verify`/`verifyset`/`resend`); yoksa onaysız çalışır. İstemcide `askVcode()`.
- Ortam değişkenleri (Netlify ve Vercel'de aynı): `KV_REST_API_URL`, `KV_REST_API_TOKEN` (Upstash), isteğe bağlı `ADMIN_CODE` (**virgülle birden fazla yönetici kodu**: `AB12,CD34`), isteğe bağlı `GOOGLE_CLIENT_ID` (yoksa Google butonu gizlenir).

## Uygulama mantığı (src içinde)
- Veri: `root = {folders:[kurul...], activeId, settings, kurulSort, kurulOrder}`; her kurul `{name, startDate, examDate, dailyHours, perLec, courses, topics, sessions, attend, absLimit, absMode, grade, archived, fromLib, manual, isDefault}`.
- Plan: `simulate()` — konu işlendiği günden önce plana girmez, aynı gün/dün işlenen öne alınır, günlük 2 saatlik parçalar, dersler karışık.
- Süre: `topicHours` = konunun ders saati × `perLec` × zorluk (0.75/1/1.4) veya elle girilen `hours`.
- Görünümler: home · add (Kurul ekle) · settings · faq · kurul (sekmeler: today/topics/program). Menü: `#drawer`.
- Kurul kodu: `encodeFolder/decodeFolder` (deflate-raw + base64url, `KRL1.`). Eşleştirme `matchFolder` kurul **numarasına** göre.
- Ayarlar `root.settings`: verdict, count, prio, quote, attend, theme (varsayılan koyu).

## Ek özellikler
- Takma ad: `root.profile.name` (kayıtta seçilir, ana sayfada ✏️). Kayıtta dil de seçilir.
- Rozetler: `BADGES`, `root.badges={id:tarih}`; Bugünün özeti `renderTodaySum()`. Rozet tablosu `api/board.js` (hash `board`, takma ad + rozet sayısı), `syncBoard()`.
- Giriş ekranı: Kayıt ol (takma ad + e-posta + şifre) / Giriş yap (takma ad|e-posta + şifre) / Google. **v1.2.2'den beri kodla giriş YOK** ve kod kullanıcıya gösterilmez (kod sadece iç kimlik; admin sayfasında görünür). Şifresi olmayan eski hesap açılışta kapatılamaz `openSetPw(true)` görür (maybeWhatsNew zinciri, isimden sonra). Şifre değiştirirken eski şifre istenir. Şifresini unutana admin “Şifre sıfırla” ile geçici şifre verir (şifresiz eski hesaplarda da çalışır, `auth:byname` yazar). “Hesap değiştir” = çıkış + giriş sekmesi (`sa-wtab`). Adminler şifreleri GÖREMEZ (scrypt) — bilinçli karar. Admin uyarısı: `warn:KOD`, ad serbest + `names:blocked`.
- v1.2.3 Misafir: giriş ekranında “👤 Misafir olarak devam et” → `/api/new` kodu + `root.profile.guest=true` (`isGuest()`); zorunlu takma ad/şifre atlanır; ana sayfada “Hesap oluştur” → `convertGuest()` (takma ad + `openSetPw`). İlk kurul rehberi `maybeKurulGuide()` (`root.settings.kurulGuide` "due"→"done", `startNewAccount` koyar, sürüm notları/A2HS'den sonra): Hazır kurullar → listede altta `libMissingBox()` “Aradığın kurul yok mu?” → `pdfGuide()` (PDF Ayırıcı + Kurul kodu ekle) ya da `newKurulDialog()`.
- v1.2.5–1.2.6 kullanım kolaylığı: giriş ekranında slogan + “🎬 Örnek kurulla dene” (misafir + demo veri, `guestGo(true)`). Ana sayfa sırası: söz → `homeEmpty` (kurul yoksa, `choicesHTML`) → büyük `homeContinue` → `homeToday` → `homeWeek` (`renderHomeWeek`, önümüzdeki 7 gün ders + çalışma) → istatistik → rozet → hesap → SSS. Kurul ekle = 3 kart (`[data-choice]` lib/pdf/manual + code linki). Hazır kurullarda “📮 Bize yaz” → `POST /api/library {action:"request"}` (`lib:req` listesi; admin `?requests=1`, `reqdone`). Kurul sayfası: Bugün kartı en üstte, özet kartlar küçük, işlemler `⋯` menüsünde (`fMenu`), bir kerelik ipucu (`root.settings.tipToday`). Yoklama: dersler bitince işaretsiz ders varsa yarına geçmeden `.att-ask` (`[data-attall]`, `state.attSkip`). Gelecekteki derse ✓/✗ → `askConfirm` (`keyFuture`). Varsayılan boş kurulda da kurulum şeridi.
- Hesap silme: `deleteAccount/restoreAccount` (_lib): `deleted:KOD` 10 dk; kullanıcı Ayarlar → Hesap (DELETE /api/data), admin `POST /api/admin {action:"delete"|"restore"}`. Onay + 10 sn geri al.
- v1.1: Canlı geri sayım + balon takvim `renderCountdown()` (sınav 09:00 kabul, `.count` ile gizlenir) · Odak sayacı `FOCUS` (localStorage `sa-focus`, 25/5 dk, bitince `creditFocus()` ilerlemeye ekler, sol altta hap) · Sınav analizi `openAnalysis()` (`state.result={cid:{n,d}}`) · Menü grupları `.nav-group` · Kurul ekle önizlemesi `loadAddPreview()`.
- Güne özel saat: `state.dayHours={"YYYY-MM-DD":saat}`, `hoursOn(i)`, `hoursCtl(i)` (Bugün kartı + Program'daki günler).
- Tekrar günü: `state.reviewDay` 0–7, `revDays(days)`.
- Takma ad zorunlu ve **benzersiz** (`api/name.js`: `names` hash küçük harfli ad → sahip; `claimName()`). Yoksa ya da başkasınınsa açılışta kapatılamaz pencere. Ana ekrana ekle rehberi `maybeA2HS()` bir kez (`root.settings.a2hs`). SSS'de 3. eleman true = ⭐.
- Haftalık istatistik: `root.studyLog = {"YYYY-MM-DD": saat}`; `logStudy(t, Δ%)` ilerleme değişince yazar (✓ çalıştım, geri al, Hiç/Az/…). Ana sayfa `renderStats()`.
- Takvime ekle: `downloadIcs(state)` (Program sekmesi → 📅 Takvime ekle) → .ics (dersler + sınav günü, 1 gün önce hatırlatma).
- PWA: `manifest.webmanifest`, `sw.js` (önce internet, yoksa önbellek; /api hariç), `icon-*.png`. Netlify build bunları `dist/`e kopyalar (netlify.toml). Ayarlar → Uygulama.

## Görünüm ve gezinme (v1.2.8–1.2.9)
- ≥768px'de yan menü (`#drawer`) hep açık (`body{padding-left:270px}`), telefonda ☰ ile açılır. Menü ikonları CSS mask SVG (`.nav-item[data-nav=X]::before`).
- Bölüme göre renk: `body[data-view]` (showView/switchTo yazar) → `--k`/`--kl` → `--accent`. Ayarlar → Renk teması `root.settings.color` (auto/mor/mavi/yesil/turuncu/pembe → `html[data-color]`).
- "Kurullarım" (view `track`) ve "Arşiv" (view `arch`) aynı `#trackView` sayfası; kartlar `kurulCard()`; sıralama çipleri + "Elle" sürükle listesi (`navEdit`). Menüden açınca son açık kurula döner (localStorage `sa-track`/`sa-arch`, `openTrack()`); kurul sayfasında `← Kurullar/← Arşiv` (`data-fback`). Geri tuşu: `pushNav()` + popstate.
- Ana sayfa: üstte `#homeGo` (bugünün planı, `todayPlan()`); `body.no-kurul/no-study/simple` kutuları gizler (Ayarlar → Sade görünüm `simple`). İlk tur `maybeTour()` (`root.settings.tour`). Akşam hatırlatması `remind` + `checkRemind()` (19:00 sonrası, sadece site açıkken). Son 3 gün modu: Konular'da bitmemişler (`show3all`).

## Kurul sayfası (v1.3.0)
- Sekmeler: **Program** (`data-tab="today"`, varsayılan; eski "program" → today'e yönlenir) · **Çalışma planı** (`plan`) · Konular.
- Program: üstte `.k-top` 4 kutu (geri sayım `#cdCard` sade, ilerleme, kalan iş, `#absMini` devamsızlık → basınca `#absCard` açılır, `absOpen`) → haftalık tablo (bugün sütunu `td.tdy`) → Bugün kartı (sadece "Okul sonrası çalış"; okul sütunu CSS ile gizli).
- Çalışma planı: `#verdict` (başlık + "Ne yapmalıyım?" `verdictOpen`) + plan. `state.planMode` "manual"(varsayılan)|"auto". Elle: `state.mplan={"YYYY-MM-DD":[{t:konuId,h}]}`, `renderManualPlan`, seçici `PICK` (ders → çoklu konu), `applyManual()` sim.days items'ını elle planla değiştirir (Bugün kartı ✓/⇄ buradan çalışır). Konu sıra no `slideNo(t)` (dersteki sırası).

## Dil (TR / EN)
- Sağ üstte ⚙️ yanında TR|EN butonu + Ayarlar → Dil. `root.settings.lang` (+ localStorage `sa-lang`).
- Çeviri DOM üzerinden: `EN` sözlüğü (src'de, `const $` altında). Anahtar = ekrandaki Türkçe metin; `{#}` sayı, `{*}` herhangi metin. MutationObserver yeni metinleri çevirir; kullanıcı verisi (ders/konu adları) değişmez.
- **Yeni Türkçe metin eklediğinde EN sözlüğüne İngilizcesini de ekle.** Tarihler `LOC()` ile.

## Sürüm notları (Update Log)
- `UPDATE_LOG` (src içinde) — yeni sürüm EN ÜSTE eklenir; v1.0.0'dan başladı. **Bir sürümde en fazla 3 madde**, 4. madde yeni yama sürümü (v1.0.1…) açar. Dil resmi.
- Her yeni özelliğe `NEW_IN[key]=sürüm` + `newRib(key)` ile "YENİ" şeridi: sürümden sonra 7 gün görünür, kullanıcı o şeye basınca kaybolur (`root.settings.seenNew`).
- Görmediği sürümü kullanıcı açılışta bir kez görür (`root.settings.seenVer`). Menü "Sürüm notları" + footer'daki sürüm numarası açar.
- Silme / sıfırlama işlemleri `askConfirm` ile onay ister.
- **Netlify bedava plan: her yayın (push to main) 15 kredi, ayda 300.** Değişiklikleri biriktir, Yasin "yayınla" deyince push et.

## Test
Sahte API: basit bir Python HTTP sunucusu `/api/new`, `/api/data`, `/api/library` taklit eder; Playwright ile `index.html` açılır. Sayfa hatası (`pageerror`) olmamalı.
