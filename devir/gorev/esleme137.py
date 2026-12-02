# kadro7 eşlemesi (tam137 bittikten sonra uygulanır): g_deri_esleme.gd, bureau.gd, chapter14.gd
import re
K = "/home/user/nothistorygame/"
def yama(p, a, b):
    s = open(K + p).read()
    assert s.count(a) == 1, (p, a[:60])
    open(K + p, "w").write(s.replace(a, b))
yama("scripts/npc/g_deri_esleme.gd", '''	"SPK_CLERK": "biz_saray_1",
}''', '''	"SPK_CLERK": "biz_saray_1",
	# kadro7 (0.99.136): Osmanlı komutanları ve Urban'ın yanındakiler, Büro'nun konukları
	"SPK_KARACA": "karaca_bey", "SPK_GRANT": "grant", "SPK_KASIM": "kasim", "SPK_ISMAIL": "ismail_hamza",
	"SPK_YAKOVOS": "yakovos",
}''')
for t, m in [("osm_kalpak", "osm_kalpak"), ("s1977_erkek", "s1977_erkek"), ("s1977_kadin", "s1977_kadin"),
             ("s1977_cocuk", "s1977_cocuk"), ("s2026_erkek", "s2026_erkek"), ("s2026_kadin", "s2026_kadin"),
             ("buro_memur", "buro_memur"), ("buro_memure", "buro_memure"), ("osm_esir", "osm_esir"), ("hikmet_genc", "hikmet_genc")]:
    yama("scripts/npc/g_deri_esleme.gd", '"%s": []' % t, '"%s": ["%s"]' % (t, m))
yama("scripts/npc/g_deri_esleme.gd", '"osm_yeniceri": ["asker_yeniceri"]',
     '"osm_yeniceri": ["asker_yeniceri", "asker_yeniceri", "asker_yeniceri_mavi", "asker_yeniceri_yesil"]')
yama("scripts/npc/g_deri_esleme.gd", 'const COCUK_MODEL := ["biz_cocuk", "sehzade", "radu", "sehzade2", "osm_cocuk"]',
     '''const COCUK_MODEL := ["biz_cocuk", "sehzade", "radu", "sehzade2", "osm_cocuk", "vlad_cocuk", "s1977_cocuk"]
## Adlının çocukluğu (17E Edirne'de 12 yaşındaki Vlad): çocuk boyunda kurulunca yetişkin modelin yerine
const COCUK_AD := {"vlad": "vlad_cocuk"}''')
yama("scripts/npc/g_deri_esleme.gd", '''	if bool(p.get("child", false)) and str(c[0]) != "" and not str(c[0]) in COCUK_MODEL:''',
     '''	if bool(p.get("child", false)) and COCUK_AD.has(str(c[0])) and var_mi(str(COCUK_AD[c[0]])):
		c[1] = "%s → çocukluğu" % c[1]
		c[0] = str(COCUK_AD[c[0]])
	if bool(p.get("child", false)) and str(c[0]) != "" and not str(c[0]) in COCUK_MODEL:''')
# Büro hayaletleri: dönem → model (yoksa eski bebek; gderi_model var_mi ile süzülür)
yama("scripts/level/bureau.gd", '''	var p := Person.new(_RB_ERA[kind])
	p.set_meta("gderi_tip", "cag_hayaleti")      # G25b: kadro modeli tipi''', '''	var p := Person.new(_RB_ERA[kind])
	p.set_meta("gderi_tip", "cag_hayaleti")      # G25b: kadro modeli tipi
	# kadro7: dönemin kendi modeli (GDeri açıkken; model yoksa eski bebek)
	var era_m := {"toga": "roma_senator", "legion": "roma_lejyoner", "bork": "asker_yeniceri_mavi", "fedora": "fotrlu_1920",
		"byz": "biz_saray_2", "astro": "astronot"}
	p.set_meta("gderi_model", era_m[kind])''')
yama("scripts/chapter14.gd", '''		var p := Person.new(e[2])
		p.set_meta("gderi_tip", "cag_hayaleti")      # G25b: kadro modeli tipi''', '''		var p := Person.new(e[2])
		p.set_meta("gderi_tip", "cag_hayaleti")      # G25b: kadro modeli tipi
		# kadro7: Haçlı, keşiş, peçeli Bizanslı, 1920 fötrlü, fesli efendi (GDeri açıkken; model yoksa eski bebek)
		p.set_meta("gderi_model", ["hacli_sovalye", "biz_kesis", "bizans_pecheli", "fotrlu_1920", "fesli_efendi"][who.find(e)])''')
print("ESLEME137 UYGULANDI")
