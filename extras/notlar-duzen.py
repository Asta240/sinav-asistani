#!/usr/bin/env python3
"""Kurul not sayfasına sitenin düzenini uygular (KURUL_PLAN 5. adım).
Kullanım: python3 extras/notlar-duzen.py notlar/kurul-N.html
notlar-ekle.py bunu kendisi çağırır. İki kez çalışsa da sorun olmaz (/*SA-duzen*/ işareti).
Not sayfasının kaynağı değişip bir parça bulunamazsa uyarı yazar, o parçayı atlar.
"""
import re, sys

p = sys.argv[1]
h = open(p, encoding="utf-8").read()
if "/*SA-duzen*/" in h:
    print("düzen zaten uygulanmış:", p); sys.exit(0)

def rep(old, new, name):
    global h
    if h.count(old) != 1:
        print("UYARI: bulunamadı ->", name); return
    h = h.replace(old, new)

def rep_re(pat, new, name):
    global h
    m = re.search(pat, h, flags=re.S)
    if not m:
        print("UYARI: bulunamadı ->", name); return
    h = h[:m.start()] + new + h[m.end():]

IC = {  # sekme ikonları (ince çizgi)
 "ev": '<path d="M3 9.5 10 4l7 5.5V16a1 1 0 0 1-1 1h-3.5v-4.5h-5V17H4a1 1 0 0 1-1-1z"/>',
 "dersler": '<rect x="3" y="3.5" width="14" height="10" rx="1.5"/><path d="M7 17h6M10 13.5V17"/>',
 "testler": '<path d="M5 3h10v14H5z"/><path d="m7.5 8 1.5 1.5L12.5 6M7.5 13h5"/>',
 "terimler": '<path d="M4 4h5a2 2 0 0 1 2 2v11a2 2 0 0 0-2-2H4zM16 4h-5a2 2 0 0 0-2 2"/><path d="M16 4v11h-5"/>',
 "yedek": '<path d="M4 4h10l2 2v10H4z"/><path d="M7 4v4h6V4M7 16v-5h6v5"/>',
}
ico = lambda k: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">' + IC[k] + '</svg>'

# 1) Yan menü sekmeleri: Ana sayfa · Slaytlar · Testler · Terimler · Yedek (ikonlu)
rep_re(r"const drawList=\(\)=>\{.*?\n\};\n(?=const homeHTML)",
 "const drawList=()=>{\n"
 " const h=location.hash.slice(1)||'ev';\n"
 " const isL=!!L.find(l=>l.id===h);\n"
 " const row=(hr,ic,tx,on)=>`<a class=\"li sat\" href=\"#${hr}\" aria-current=\"${on}\">${ic}<span>${tx}</span></a>`;\n"
 " list.innerHTML=`<div class=\"shd\">Çalışma</div>`+\n"
 f"  row('ev',`{ico('ev')}`,'Ana sayfa',h==='ev')+\n"
 f"  row('dersler',`{ico('dersler')}`,'Slaytlar',h==='dersler'||h.startsWith('g:')||isL)+\n"
 f"  row('testler',`{ico('testler')}`,'Testler',h==='testler'||h.startsWith('testler:')||h==='karisik'||h==='yanlis'||h.startsWith('yanlis:')||h==='tus')+\n"
 f"  row('terimler',`{ico('terimler')}`,'Terimler',h==='terimler')+\n"
 f"  `<div class=\"shd\">Ayarlar</div>`+row('yedek',`{ico('yedek')}`,'Yedek',h==='yedek');\n"
 "};\n", "yan menü")

# 2) Ana sayfa: büyük kutucuklar → kaldığın yerden devam et → ilerleme (Yedek ana sayfadan çıktı)
rep_re(r"const homeHTML=\(\)=>\{.*?\n\};\n(?=const derslerHTML)",
 "const homeHTML=()=>{\n"
 " const last=L.find(l=>l.id===lastL);\n"
 " const don=L.filter(isDone).length, pct=Math.round(don/L.length*100);\n"
 " let na=0;for(const l in (TS||{}))na+=Object.keys(TS[l]||{}).length;\n"
 " let out=`<div class=\"home\"><div class=\"hhead\"><h2>Ana sayfa</h2><p>${GRPS().length} ders &middot; ${L.length} slayt &middot; ${TM.length} terim</p></div>`;\n"
 " out+=`<div class=\"hcards\">`+\n"
 "  `<a class=\"hc c1\" href=\"#dersler\"><span class=\"hi\">&#128218;</span><b>Slaytlar</b><span>${GRPS().length} ders &middot; ${L.length} slayt</span><i>${don}/${L.length} bitti</i></a>`+\n"
 "  `<a class=\"hc c2\" href=\"#testler\"><span class=\"hi\">&#9998;</span><b>Testler</b><span>Ders bazlı &middot; karışık &middot; yanlışların</span><i>${na} cevap &middot; ${Object.keys(WR||{}).length} yanlış</i></a>`+\n"
 "  `<a class=\"hc c3\" href=\"#terimler\"><span class=\"hi\">&#128214;</span><b>Terimler</b><span>Kart ve yazma</span><i>${TM.length} terim</i></a>`+\n"
 "  `</div>`;\n"
 " if(last){const pp=pgOf(last),tt=totOf(last);\n"
 "  out+=`<a class=\"cont big\" href=\"#${last.id}\"><span class=\"cl\">Kaldığın yerden devam et</span><b>${last.tab}</b><span>${grpOf(last)} &middot; ${pp}/${tt} bölüm</span><i class=\"gpb\"><i style=\"width:${tt?Math.round(pp/tt*100):0}%\"></i></i></a>`}\n"
 " out+=`<div class=\"key\"><b>İlerleme:</b> ${don}/${L.length} slayt bitti &middot; %${pct}<i class=\"gpb\" style=\"margin-top:8px\"><i style=\"width:${pct}%\"></i></i></div>`;\n"
 " return out+'</div>';\n"
 "};\n", "ana sayfa")
rep("setT('✎','Dersler')", "setT('✎','Slaytlar')", "başlık Slaytlar")

# 3) Üst çubuk: ‹ sadece sayfada geri (küçük), › ve ↩ kalkar
rep('<button class="ib" type="button" data-go="-1" aria-label="Önceki bölüm">‹</button>',
    '<button class="ib nvb" type="button" data-h="1" aria-label="Geri">‹</button>', "geri tuşu")
rep('<button class="ib" type="button" data-go="1" aria-label="Sonraki ders">›</button>', '', "ileri tuşu")
rep("""tb.querySelector('[data-go="-1"]').disabled=n<=0;tb.querySelector('[data-go="1"]').disabled=n>=totOf(les);""", "", "ileri/geri kilidi")
rep("tb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;",
    "tb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.h){NB.click();return}", "geri tuşu işi")

# 4) Slayt seçme menüsü: sade (slaytlar kart, bölümler numara)
rep_re(r"const pickHTML=\(\)=>\{.*?\n return o\};\n",
 "const pickHTML=()=>{\n"
 " const les=L.find(l=>l.id===curId()&&location.hash.slice(1)===l.id);\n"
 " if(!les)return `<div class=\"pkh\">Dersler</div><div class=\"pkg\">`+GRPS().map(g=>{const st=grpStat(g);return `<button class=\"pkc\" type=\"button\" data-hs=\"g:${encodeURIComponent(g)}\"><b>${g}</b><span>${st[0]} slayt &middot; %${st[2]}</span></button>`}).join('')+`</div>`;\n"
 " const g=grpOf(les),ls=L.filter(l=>grpOf(l)===g),n=pgOf(les),tot=totOf(les);\n"
 " let o=`<div class=\"pkh\">Bu slayt · bölümler</div><div class=\"pkn\">`;\n"
 " o+=`<button class=\"${n===0?'on':''}\" type=\"button\" data-pg=\"0\" title=\"Kapak\">⌂</button>`;\n"
 " o+=les.secs.map((x,i)=>`<button class=\"${n===i+1?'on':''}${x.odak?' od':''}\" type=\"button\" data-pg=\"${i+1}\" title=\"${String(x.t).replace(/<[^>]*>/g,'').replace(/\"/g,'')}\">${i+1}</button>`).join('');\n"
 " if(hasT(les))o+=`<button class=\"ts${n===tot?' on':''}\" type=\"button\" data-pg=\"${tot}\">✎ Test</button>`;\n"
 " o+=`</div><div class=\"pkh\">${g} · slaytlar</div><div class=\"pkg\">`;\n"
 " o+=ls.map(l=>`<button class=\"pkc${l.id===les.id?' on':''}\" type=\"button\" data-l=\"${l.id}\"><b>${numOf(l)?'<em>'+numOf(l)+'</em> ':''}${nameOf(l)||l.tab}</b><span>${isDone(l)?'✓ bitti':pgOf(l)+'/'+totOf(l)+' bölüm'}</span></button>`).join('');\n"
 " return o+`</div>`};\n", "slayt menüsü")
rep(" if(b.dataset.l!==undefined){closePick();",
    " if(b.dataset.hs){closePick();location.hash=b.dataset.hs;return}\n if(b.dataset.l!==undefined){closePick();", "menü ders tıklaması")
rep("if(!openPick())openSide();return}", "if(!openPick())openSide();return}", "menü aç")  # aynen kalır

# 5) Slayt üst başlığı (‹ Ders · Bölüm x / y + çubuk) tek kart, ve slayt sonunda Testine geç / Sonraki slayt
rep("""return `<div class="pgtop"><button class="bkb" type="button" data-grp="${g}">‹ ${g}</button><div class="pgi">${n?n+' / '+tot:'Kapak'}</div></div>`
  +`<div class="pgbar"><i style="width:${pct}%"></i></div>`+body""",
 """return `<div class="pghd"><div class="pgtop"><button class="bkb" type="button" data-grp="${g}">‹ ${g} slaytları</button><div class="pgi">${n===0?'Kapak':(ht&&n===tot)?'Test':'Bölüm '+n+' / '+(ht?tot-1:tot)}</div></div>`
  +`<div class="pgbar"><i style="width:${pct}%"></i></div></div>`+body""", "slayt başlığı")
rep("""${n<tot?`<button class="pb nx" type="button" data-p="${n+1}">İleri ›</button>`:""",
 """${(ht&&n>0&&n===tot-1)?SAend(les,g,tot):n<tot?`<button class="pb nx" type="button" data-p="${n+1}">İleri ›</button>`:""", "slayt sonu")
rep("""data-p="${n-1}"${n>0?'':' disabled'}>‹ Geri</button><span>${n?n+' / '+tot:'Kapak'}</span>""",
 """data-p="${n-1}"${n>0?'':' disabled'}>‹ Geri</button><span>${n===0?'Kapak':(ht&&n===tot)?'Test':n+' / '+(ht?tot-1:tot)}</span>""", "alt sayaç")
rep("const pageHTML=(les,n)=>{",
 "const SAend=(les,g,tot)=>{const ls=L.filter(x=>grpOf(x)===g),nx=ls[ls.indexOf(les)+1];\n"
 " return `<span class=\"pend\"><button class=\"pb nx\" type=\"button\" data-p=\"${tot}\">✎ Testine geç</button>`+(nx?`<button class=\"pb\" type=\"button\" data-next=\"${nx.id}\">Sonraki slayt ›</button>`:'')+`</span>`};\n"
 "const pageHTML=(les,n)=>{", "slayt sonu fonksiyonu")

CSS = """<style>/*SA-duzen*/
#list .shd{margin:14px 14px 6px}
#list .li.sat{display:flex;align-items:center;gap:11px;margin:2px 8px;padding:10px 12px;border:1px solid transparent;border-radius:12px;color:var(--ink);font:600 15px 'Source Sans 3',sans-serif;text-decoration:none;position:relative;transition:background .15s,border-color .15s}
#list .li.sat svg{width:19px;height:19px;flex:none;color:var(--mute)}
#list .li.sat:hover{background:var(--card)}
#list .li.sat[aria-current="true"]{background:color-mix(in srgb,var(--agar) 14%,transparent);border-color:color-mix(in srgb,var(--agar) 55%,transparent);color:var(--ink);font-weight:700}
#list .li.sat[aria-current="true"]::before{content:"";position:absolute;left:-1px;top:8px;bottom:8px;width:3px;border-radius:3px;background:var(--agar)}
#list .li.sat[aria-current="true"] svg{color:var(--agar)}
.tb #navback{display:none!important}
.tb .cur{flex:0 1 auto;max-width:min(480px,70%);height:32px;padding:0 12px 0 6px;gap:8px;border-radius:99px;background:var(--card);border:1px solid var(--line);color:var(--ink);font:600 13.5px 'Source Sans 3',sans-serif;box-shadow:none}
.tb .cur:hover{border-color:var(--agar)}
.tb .cur .pn{background:color-mix(in srgb,var(--agar) 18%,transparent);color:var(--agar);border-radius:99px;padding:2px 8px;font-size:11.5px}
.tb .cur::after{opacity:.5;font-size:10px}
.tb .sbtn{margin-left:auto;width:32px;height:32px}
.tb .nvb{width:30px;height:30px;font-size:17px;flex:none;opacity:.8}
#navback[hidden]~.nvb{opacity:.25;pointer-events:none}
.hcards{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:6px 0 14px}
@media(max-width:600px){.hcards{grid-template-columns:1fr}.hc{min-height:0;padding:14px 16px}.hc b{margin-top:6px;font-size:18px}.hc .hi{font-size:24px}}
.hc{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:4px;min-height:150px;padding:18px;border-radius:20px;text-decoration:none;color:#fff;box-shadow:0 14px 30px -16px rgba(0,0,0,.7);transition:transform .16s,box-shadow .16s}
.hc::after{content:"";position:absolute;right:-30px;top:-30px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.14)}
.hc:hover{transform:translateY(-4px) scale(1.01);box-shadow:0 22px 40px -18px rgba(0,0,0,.8)}
.hc.c1{background:linear-gradient(135deg,#5b63f5,#a855f7)}
.hc.c2{background:linear-gradient(135deg,#f43f5e,#f59e0b)}
.hc.c3{background:linear-gradient(135deg,#0ea5e9,#14b8a6)}
.hc .hi{font-size:30px;line-height:1;margin-bottom:auto}
.hc b{font:800 21px Lexend;margin-top:14px}
.hc span{font-size:13px;opacity:.9}
.hc i{font-style:normal;font:700 11.5px Lexend;align-self:flex-start;background:rgba(255,255,255,.2);border-radius:99px;padding:3px 9px;margin-top:6px}
.pghd{margin:10px 0 16px}
.pghd .pgtop{background:none;margin:0;padding:0;display:flex;align-items:center;justify-content:space-between;gap:10px}
.pghd .bkb{width:auto;max-width:65%;flex:0 1 auto;background:none;border:0;padding:4px 0;font:600 13px 'Source Sans 3',sans-serif;color:var(--mute)}
.pghd .bkb:hover{color:var(--agar);text-decoration:none}
.pghd .pgi{flex:none;font:700 11.5px Lexend;color:var(--agar);background:color-mix(in srgb,var(--agar) 14%,transparent);border-radius:99px;padding:3px 10px}
.pghd .pgbar{height:2px;margin:8px 0 0;border-radius:99px;background:var(--line)}
.pghd .pgbar i{border-radius:99px}
.pgnav .pend{display:flex;gap:8px;flex:none}
.pgnav .pend .pb{flex:none;white-space:nowrap;padding-left:16px;padding-right:16px}
.pghd .bkb{width:auto;flex:0 0 auto}
.pkh{margin:12px 8px 8px}
.pkn{display:flex;flex-wrap:wrap;gap:6px;padding:0 6px}
.pkn button{min-width:38px;height:38px;padding:0 10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:700 14px Lexend;cursor:pointer}
.pkn button:hover{border-color:var(--agar)}
.pkn button.od{box-shadow:inset 0 -3px 0 #16a34a}
.pkn button.on{background:var(--grad);color:#fff;border-color:transparent}
.pkn button.ts{font-size:13px}
.pkg{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px;padding:0 6px 6px}
.pkc{display:flex;flex-direction:column;gap:3px;text-align:left;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}
.pkc:hover{border-color:var(--agar)}
.pkc b{font:700 14px 'Source Sans 3',sans-serif}
.pkc b em{font-style:normal;color:var(--agar);font-family:Lexend}
.pkc span{font-size:12px;color:var(--mute)}
.pkc.on{border-color:var(--agar);background:color-mix(in srgb,var(--agar) 14%,var(--card))}
</style>
"""
h = h.replace("</head>", CSS + "</head>", 1)
open(p, "w", encoding="utf-8").write(h)
print("düzen uygulandı:", p)
