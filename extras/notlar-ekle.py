#!/usr/bin/env python3
"""Kurul not sayfasını siteye ekler/günceller.
Kullanım: python3 extras/notlar-ekle.py KAYNAK.html KURUL_NO "Başlık"
- notlar/kurul-N.html yazılır (devir notu silinir, başlık ayarlanır, localStorage anahtarları kN: ile ayrılır)
- src'deki NOTES listesine eklenir; sonra python3 build.py
"""
import re, sys, json, pathlib
src, no, title = sys.argv[1], int(sys.argv[2]), sys.argv[3]
R = pathlib.Path(__file__).resolve().parent.parent
h = open(src, encoding="utf-8").read()
h = re.sub(r"<!--\s*DEVİR NOTU.*?-->\s*", "", h, count=1, flags=re.S)
h = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", h, count=1, flags=re.S)
h = re.sub(r"(<h1>)\s*Kurul\s*\d+\s*·\s*[^<]*", rf"\g<1>{title} ", h, count=1)
shim = ('<script>/* Sınav Asistanı: bu not sayfasının kayıtları (testler, yanlışlar…) ayrı tutulur */'
        '(function(){try{var P="k%d:",S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem,'
        'n=function(){try{parent!==window&&parent.saNoteSync&&parent.saNoteSync()}catch(e){}};S.getItem=function(k){return g.call(this,P+k)};S.setItem=function(k,v){var o=g.call(this,P+k);s.call(this,P+k,v);if(o!==String(v))n()};'
        'S.removeItem=function(k){r.call(this,P+k);n()}}catch(e){}})();</script>' % no)
h = re.sub(r"(<head[^>]*>)", r"\1\n" + shim.replace("\\", "\\\\"), h, count=1)
if "/*SA-side*/" not in h:  # ☰ menü geniş ekranda sitedeki gibi solda hep açık
    h = h.replace("</head>", '<style>/*SA-side*/@media(min-width:900px){#side{transform:none!important;box-shadow:none!important}#scrim{display:none!important}#mbtn,#side .closeb{display:none!important}body{padding-left:306px}#pick{left:calc(50% + 153px);width:min(820px,calc(94vw - 306px))}#backq{left:calc(50% + 153px)}}</style>' + "\n</head>", 1)
# sitede bulut senkronu yok: "Senkron: KAPALI" yazısını kaldır
for x in ('<button type="button" class="trst" data-reset="all">Bütün testleri sıfırla</button>', "<b>Senkron: ${syncOn?'AÇIK':'KAPALI'}</b> &middot; ", '${syncOn?\'\':\'<br><span style="font-size:12.5px">Bu sürümde bulut yok — senkron için kendi linkini kullan.</span>\'}'):
    h = h.replace(x, "")
out = R / "notlar" / f"kurul-{no}.html"
out.write_text(h, encoding="utf-8")
import subprocess; subprocess.run([sys.executable, str(R / "extras" / "notlar-duzen.py"), str(out)], check=True)  # site düzeni
p = R / "src" / "sinav-asistani.html"; s = p.read_text(encoding="utf-8")
m = re.search(r"const NOTES = (\{.*?\});", s)
N = json.loads(m.group(1)); N[str(no)] = {"t": title, "u": f"notlar/kurul-{no}.html"}
s = s[:m.start(1)] + json.dumps(N, ensure_ascii=False) + s[m.end(1):]
p.write_text(s, encoding="utf-8")
print("yazıldı:", out.relative_to(R), f"({out.stat().st_size//1024} KB)")
