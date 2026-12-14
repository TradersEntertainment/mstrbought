export const meta = {
  name: 'w19-el-kol-duzelt',
  description: 'W18 el-kol sentez planının (19 adım) düzeltmeleri: 6 alan deneme projelerinde uygulanır, her biri bağımsız çürütücüyle (ölçü + oyun içi hareket şeridi) sınanır, gerekirse onarılır',
  phases: [
    { title: 'Uygula', detail: 'her alan kendi deneme projesinde yama + ölçü + önce/sonra hareket şeridi' },
    { title: 'Sına', detail: 'temiz kopyaya yamayı uygulayıp ölçüleri ve şeritleri bağımsız yineleyen çürütücü' },
    { title: 'Onar', detail: 'çürütücü geçmez dediyse düzeltme turu (en çok 2)' },
  ],
}

const ORTAK = `
BAĞLAM: "Gerçek Tarih Bu Değil", Godot 4.4.1, Türkçe. Asıl ağaç /home/user/nothistorygame (HEAD ff6dec27c, yerel dal yerel/aa27fix).
Godot /root/is/godot/godot; numpy /usr/bin/python3; Pillow /root/is/venv/bin/python3 -I. Oyunun sahibi: "tüm karakterlerde el kol
hareketleri bozuk, ... ciddi eleştiriler, bu hafta düzelt". Hareket kusurları tek karede görünmez: kanıt ARDIŞIK KARE ŞERİDİ.
Son kapı: oyun içi her "sonra" şeridi iki bağımsız puanlayıcıdan ≥7/10 alacak.

GİRDİLER (OKU):
- Düzeltme planı: /root/is/w18/sentez/plan.md (adım numaraları aşağıda; satır numaraları HEAD'e göre; yazım uyarısı en üstte:
  bebek 'r'/arm_r = modelin ANATOMİK SOL kolu (L_*)). "Reddedilen" bölümündekileri YAPMA.
- Kök incelemesinin tam bulgu ve çürütücü hükümleri: /root/is/w18/sonuc.json (sonuc[].bulgu.kusurlar, sonuc[].hukum.hukumler +
  eksik_kusurlar). Ajan dizinleri /root/is/w18/<a|av|b|bv|c|cv|d|dv>/: ara_bulgu.md, ölçü araçları (tests/_w18*/, arac/*.py),
  hazır yama taslakları (a/w18a_g_deri.diff, av/w18av_ek.diff, b/yama_kol.diff, bv/yama_rig.diff, c/yama_rig.diff,
  cv/yama_ek_rig.diff, cv/yama_ek_g_deri.diff, d/w18d_kol.patch ...; dosya adları ara_bulgu.md'de). Taslakları ÖLÇEREK yeniden kullan.
- Hareket şeridi aracı: kılavuz /root/is/w18/arac/KULLANIM.md. Sonra için: DIZI_PROJ=<senin proj> /root/is/w19/arac/dizi.sh <cikti>
  <bolum[:cesit]> [kim] (çıktı /root/is/w19/ altında). ÖNCE (taban) şeritleri zaten var: /root/is/w18/arac/s2..s12 ve alanların
  s*/k* dizinleri; yenisi gerekirse DIZI_PROJ vermeden (taban = /root/is/w18/arac/proj; o projeye DOKUNMA). 43o çok yavaş:
  DIZI_KIM ve DIZI_AN ile daralt.

ÇALIŞMA DÜZENİ (zorunlu):
- Dizinin /root/is/w19/<alan>/. Kurulum: bash /root/is/w19/arac/proj_kur.sh /root/is/w19/<alan> w19<alan> -> a/ (temiz taban:
  HEAD + şerit aracı; DOKUNMA) ve proj/ (deneme projesi). Kod değişikliği YALNIZ proj/ içinde. Yama: cd /root/is/w19/<alan> &&
  for d in scripts tests tools; do git diff --no-index a/$d proj/$d; done > yama.diff ; sonra
  git -C /home/user/nothistorygame apply -p2 --check /root/is/w19/<alan>/yama.diff temiz geçmeli (yalnız --check).
  Yeni ölçü araçları tests/ ya da tools/ altına (yamaya girer; kalıcı değeri yoksa yamadan çıkar). Hata ayıklama izlerini
  yamadan çıkar; her adım için kalıcı geri dönüş ortam bayrağı kalsın (GDERI_<AD>0=1 biçimi; plan "her adım ayrı ortam
  anahtarıyla kapatılabilir kalsın" diyor). Kod üslubu: dosyadaki Türkçe yorum düzeni; her yeni sabitin üstünde neden + ölçü.
- Parse: cd proj && timeout 300 /root/is/godot/godot --headless --path . res://tests/parse_check.tscn -> PARSECHECK PASS.
- Her Godot çağrısı timeout ≤300 (dizi.sh ≤900); aynı anda en çok BİR Godot süreci; xvfb-run -a. Ölçüler sabit adımda
  (--fixed-fps 30 ya da 15) ya da dizi.sh ile; oyun içi 7,5 fps sayıları lerp'leri temsil etmez.
- Gerileme araçları (asıl ağaçta koşan betikler; kopyalayıp --path'i kendi proj'un, çıktıyı /root/is/w19/<alan>/ yap):
  /root/is/ok/run.sh (okuma tutuşu, oku_kare: KESISIM 0, uçlar kâğıt içinde), /root/is/ok/jestbir.sh (jest_kare),
  /root/is/ok/binici.sh (atlı dizgin: el_dizgin_cm 0, jw 0), tests/_karakter/goster_kare. Dokunduğun yol bunları etkileyebiliyorsa
  önce (a/ ile ya da taban proj) ve sonra birebir karşılaştır.
- Kanıt: önce/sonra ölçü tablosu + önce/sonra hareket şeritleri (tam boy aç, kendin bak). Her şerit için "sonra" hareket
  doğallığına 1-10 puan ver ve gerekçele (kollar/eller/geçişler); ≥7 olmayan şerit varsa sürdür.
- Her vardığın sonucu hemen /root/is/w19/<alan>/ara_bulgu.md'ye ekle (kap yeniden başlayabilir; yeniden başlarsan oradan sürdür;
  dizin ve proj zaten varsa yeniden kurma, kaldığın yerden devam et).

EŞZAMANLI İŞLER (dokunma / dikkat):
- Bulut yardımcı G34 (ayak/yere basma) asıl dosyalarda g_deri.gd _ayak_kilit, _hip_sabitle, _ayak_ek, bacak IK, model.position.y,
  _animasyon speed_scale bölgelerini değiştiriyor. Plan adım 3 (g:2574/g:2879 kalça/model y lerp'i) BU İŞTE YAPILMAZ. Bu bölgelere
  zorunlu dokunuşları en küçük tut, ayrı ve açık yorumla işaretle; ayak kayması (yerdeki ayağın dünya yatay kayması, cm/adım ya da
  cm/sn) önce/sonra ölç, kötüleştirme.
- Bulut yardımcı G33 (ağız/vizem) g_deri_yuz.gd, lip_sync.gd ve tools/agiz/ üstünde: bunlara dokunma. Satır zamanı için HUD
  simdiki.t0/sure alan adlarını koru.
- Öbür alanlar aynı anda kendi deneme projelerinde çalışıyor; yamalar sonra 3 yollu birleştirilecek: kendi adımların dışındaki
  satırlara dokunma.
- w17 işleri (okuma/gösterme tutuşu, atlı dizgin, kavrama.gd kart/kart_oku/kart_goster/cimdik/dizgin, _held_read, _tutarken_jest'in
  okuma kısmı) birebir korunur.

YASAKLAR: /home/user/nothistorygame altında hiçbir dosyayı düzenleme/oluşturma/silme (.godot dahil; python'u -B ile koş); asıl
depoda git'e yazan komut yok (yalnız archive, show, diff, apply --check); asıl projeyi --import/--editor ile açma. /root/is/w18/arac/proj
ve /root/is/w18/** altındaki dosyaları değiştirme (yalnız oku). rm/mv/cp -r hedefinde kabuk değişkeni yok. pkill/killall yok (yalnız
kill <pid>). Ağ, ses üretimi, Tripo, PR, oturum/zamanlayıcı/bildirim/ajan araçları yok; izin istemi doğuracak komut yok. Denetimleri
gevşetme, ölçütü gevşetme. GÖRSEL İNDİRİM YASAK: kusuru kamera/kadraj/gizlemeyle değil kökünden düzelt. "Kol çok açık" (el gövdeden
yana savrulmuş) ve "kaskatı/donuk" şikâyetleri geri gelmemeli. KUTU YASAĞI.`

const SONUC = {
  type: 'object',
  properties: {
    yama: { type: 'string', description: 'yama.diff yolu ve apply --check sonucu' },
    bayraklar: { type: 'string', description: 'her adımın geri dönüş ortam bayrağı' },
    degisiklikler: { type: 'array', items: { type: 'object', properties: { adim: { type: 'string' }, dosya: { type: 'string' }, ne: { type: 'string' }, neden: { type: 'string' } }, required: ['adim', 'dosya', 'ne', 'neden'] } },
    olcumler: { type: 'array', items: { type: 'object', properties: { ad: { type: 'string' }, once: { type: 'string' }, sonra: { type: 'string' }, hedef: { type: 'string' }, tuttu: { type: 'boolean' } }, required: ['ad', 'once', 'sonra', 'hedef', 'tuttu'] } },
    seritler: { type: 'array', items: { type: 'object', properties: { once: { type: 'string' }, sonra: { type: 'string' }, puan_sonra: { type: 'number' }, not: { type: 'string' } }, required: ['once', 'sonra', 'puan_sonra', 'not'] } },
    gerilemeler: { type: 'string', description: 'w17 tutuşları, ayak kayması, öbür karakterlerde ölçülen etkiler' },
    yapilmayan: { type: 'string', description: 'plandan yapılmayan adımlar ve nedeni' },
    kalan_sorunlar: { type: 'string' },
    ozet: { type: 'string' },
  },
  required: ['yama', 'bayraklar', 'degisiklikler', 'olcumler', 'seritler', 'gerilemeler', 'yapilmayan', 'kalan_sorunlar', 'ozet'],
}

const SINAMA = {
  type: 'object',
  properties: {
    gecer: { type: 'boolean', description: 'yama asıl ağaca alınabilir mi (engel yok, ölçütler tutuyor, sonra şeritleri ≥7)' },
    olcum_dogrulama: { type: 'string', description: 'temiz kopyada bağımsız yinelenen ölçüler: tutan/tutmayan, sayılarla' },
    serit_puanlari: { type: 'array', items: { type: 'object', properties: { serit: { type: 'string' }, puan: { type: 'number' }, kusur: { type: 'string' } }, required: ['serit', 'puan', 'kusur'] } },
    sorunlar: { type: 'array', items: { type: 'object', properties: { agirlik: { type: 'string', enum: ['engel', 'onemli', 'kucuk'] }, ne: { type: 'string' }, kanit: { type: 'string' }, onerilen: { type: 'string' } }, required: ['agirlik', 'ne', 'kanit', 'onerilen'] } },
    ozet: { type: 'string' },
  },
  required: ['gecer', 'olcum_dogrulama', 'serit_puanlari', 'sorunlar', 'ozet'],
}

const ALANLAR = [
  {
    harf: 'k2', ad: 'konuşma jesti',
    is: `ALAN K2 — KONUŞMA JESTİ (plan adım 4, 5, 17). En görünür kusur: konuşurken el hiç inmiyor, jest metinden/sesten bağımsız
rastgele, tek poz (avuç yukarı) robotik tekrar, jest değişiminde tek karede sıçrama, 0,95 Hz titreşim, satır başı/sonunda el
göğse-başa fırlıyor, tek sözcüklük satırda bile kol kalkıyor, tutuşta donuk ("kaskatı"). Temel taslaklar: /root/is/w18/c/
(yama_rig.diff, jest_olc oyun=1 kipi, ara_bulgu.md) ve /root/is/w18/cv/ (yama_ek_rig.diff, ses_durak2.py, poz_yer.py, ara_bulgu.md).
Uygula: adım 4 (öbek/dinlenme planı, satır başına 1-3 açıklama jesti, HUD yeni satırda yeniden plan, kritik sönümlü yay + hız
sınırı, el başına jest_agirlik, vuruş yalnız jest elinde, dinlenen ele nefes, tutuşta iki frekanslı canlılık, baskın el, kısa satırda
kol yok, çevrimdışı ses çizelgesi tools/ altına: ffmpeg silencedetect + zarf -> satır başına durak/tepe JSON; çıktı dosyası
assets'e değil proj içinde tools/ ya da tests/ altına, gerekiyorsa çizelgeyi oyun okuyabilsin diye nereye konacağını rapora yaz),
adım 5 (gi5/gi6/gi7 pozları, JP_BEN), adım 17 (chapter3 _walk_hikmet tween + lean zamanlaması; _tutarken_jest bob yerine yay —
okuma dalı birebir). Ölçütler plan.md adım 4/5/17'deki gibi (jest_olc oyun=1: theodoros, nihat2, fatih, saniye, buro_riza,
asker_yeniceri; ses_durak2 p50 ≤0,2 sn; poz_yer; AV_ICINDE %0). Şeritler (önce/sonra): 10a nihat konus/konus2 (on34 + oyun),
10a fatih konus (on34), 3 hikmet konus + rıza/müfide konus, 12 nihat konus (12:nihat), 43o fatih konus (DIZI_KIM=fatih
DIZI_AN=konus). Gerileme: jestbir.sh (fatih, nihat, hikmet, theodoros) el-el ≥0,12 m, avuç yük 0,35-0,65 korunur; binici jw 0.`,
  },
  {
    harf: 'k1', ad: 'katman geçişi ve kıpırdanma',
    is: `ALAN K1 — KATMAN 1<->2 GEÇİŞİ, YÜRÜRKEN KONUŞAN, KIPIRDANMA (plan adım 1, 2, 15). Kusur: her satır başı/sonunda, emote ve
eşya girişinde kollar 0,2 sn'de doğrusal karışımla sıçrıyor (el 0,7-1,3 m/s, Büro'da 3-4,5 m/s); yürürken konuşmaya başlayan kişinin
kolu gövdeye yapışıp ritmi %50 hızlanıyor; kıpırdanma (başını kaşıma) basamak gibi başlıyor, eşya başa giriyor, herkes aynı
frekansta sallanıyor. Temel: /root/is/w18/d ve /root/is/w18/dv (stu.sh, olc.py, w18d_kol.patch, ara_bulgu.md), /root/is/w18/b/
yama_kol.diff (_yuru_t), /root/is/w18/a/arac/gecis_olc.py. Uygula: adım 1 (smoothstep w, KARISIM_21/KARISIM_KONUS 0,45, öbür
girişler 0,2; KARISIM sabiti değişmez; rig.katman1; _fidget katman1'de kapalı; _kol_dinlende bekleme ≤1,0 sn), adım 2
(yürürken konuşan katman 1'de; _yuru_t), adım 15 (_fid_sec el doluluğuna göre, smoothstep zarf 0,7 sn, kaşıma -2.2 ≥1,6 sn,
kf = 1 - exp(-2.8·dt), kişi başına sway frekansı/genliği/faz). Ölçütler plan.md adım 1/2/15 (satır başı/sonu göğse göre el
hızı tepesi ≤1,0 m/s, tek kare ≤6 cm; buro_riza ≤0,6; stamp el tepesi tabanın ≥%90'ı; yürürken konuşan w2=0, periyot 1,13±0,05,
yana 13-18°; f1 diyojen feneri başa girmez; Büro figüran kıpırdanma tepesi <2,5 m/s; 5 asker kol x korelasyonu <0,5). Şeritler
(önce/sonra): 10a nihat konus/konus2 (satır sonu kareleri dahil: DIZI_N 18-24 ile satır bitişini yakala), 3 hikmet konus2 (yürürken
konuşma, on34+yan), 3 rıza/müfide (eşyalı figüran kıpırdanma: DIZI_AN=bos), 13:city biz-erkek4 bos. Ayak kayması: 2->1 geçişinde
_hip_sabitle/_ayak_kilit ~0,25 sn geç başlar; konuşma->yürüme (10a N_03 sonrası) ayak kaymasını önce/sonra ölç.`,
  },
  {
    harf: 'e', ad: 'el ve sarkık kol',
    is: `ALAN E — EL (başparmak, jest bileği) VE SARKIK KOL (plan adım 6, 7). Kusur: boşta duran herkesin eli "C/pençe" (başparmak
yana açık, parmaklar kanca, bilek kırık); kollar A-pozunda, el gövdeden/bacaktan 5-16 cm açık, kolun yana açısı 10,3°'de tavana
çivili (salınım kesik), dirsek gövdeye giriyor (_kol_sark omuzdan döndürüyor, ön kol dışa açık kalıyor). Temel: /root/is/w18/a
(w18a_g_deri.diff: _kol_sark3, _sark_en_hesap, _sark_profil; tests/_w18a/bos_kol, el_kam araçları; bk*.txt ölçüleri;
ara_bulgu.md), /root/is/w18/av (w18av_ek.diff: KAVRAMA_BAS38, W18AV_TABAN, AV_ICINDE ölçüsü; ara_bulgu.md). Uygula: adım 6
(parmak_yaz "rahat" sonunda _bas_rahat: Thumb1 el ekseniyle 38°; jest başına parmak — önce ölç, iyiyse; _jest_sapma işaretli ve
-4±6° tanh hedefi; yalnız "rahat" dalı — kart/kart_oku/kart_goster/cimdik/guc/yassı/dizgin birebir), adım 7 (_kol_sark3 + her kare
taban TABAN_PAY 2,5 cm, _sark_w rampası 0,5 sn, smoothstep koşul, kalkık kola dokunma, _fid_left>0 atla, katman 1 sarkık kolda
_bilek_duzle -4±6°, KOL_SERBEST kliplerinde kapalı; W18A_BAS alınmaz; _kol_sark(true) _hip_sabitle ve _ayak_kilit'ten SONRA).
Ölçütler plan.md adım 6/7 (10 model: fatih, nihat2, asker_yeniceri, theodoros, hikmet, osm_ulema, biz_kadin2, biz_erkek4, sipahi,
azap; başparmak 38±3°, uç-işaret 3-6 cm; jest bileği |bsap| ≤12°; kol açısı p99 != maks; bilek-bacak boşluğu medyanı 1,5-9 cm;
AV_ICINDE medyan %0 maks ≤%10; bsap -10..+2°; emote bitişinde tek kare ≤25 cm). Şeritler (önce/sonra): 13:city biz-erkek4 bos/bos2,
43o fatih bos (DIZI_KIM=fatih DIZI_AN=bos), 10a asker-yeniceri bos (on), 3 hikmet bos; ek olarak eller için yakın kare (el_kam ya
da YakinKare elL/elR açısı) önce/sonra tam boy. Gerileme: run.sh (fatih, nihat form/letter, hikmet card) birebir; goster_kare; 43o/28o
Fatih koltuk altı (yan_doku) taban kolu 16°'ye açarsa koltuk altı denetle; iç oğlanı EN 1,15; nihat2 kol_incelt sonrası.`,
  },
  {
    harf: 'm', ad: 'emote ve eşya devri',
    is: `ALAN M — EMOTE, TEPKİ KLİPLERİ, EŞYA DEVRİ (plan adım 8, 12, 16). Kusur: emote bitişinde kol TEK KAREDE ~1 m çakılıyor ve
0,3-0,5 sn A/T kolla donuk kalıyor (bölüm 3 Hikmet D3_H_17: kollar #0-#8 V pozunda donuk, #9'da tek karede aşağı: taban şeridi
/root/is/w18/arac/s11/serit_3_hikmet_konus_on34.jpg); kalkış ani ve doğrusal, tepe pozda donuk, aynı emote her karakterde birebir aynı;
eşya veren elinden kaybolup havada uçuyor, eller buluşmuyor; modelin kendi Tripo tepki klipleri (agree, fold_arms, greet_01,
laugh_01...) kullanılmıyor ya da kayıyor. Temel: /root/is/w18/d, /root/is/w18/dv (stu.sh e/v senaryoları, olc.py, w18d_kol.patch
W18D_TRIPO, W18DV_KOK, ara_bulgu.md), /root/is/w18/cv (yama_ek_g_deri.diff, emote_son). Uygula: adım 8 (önceki poz saklanır, iki
aşamalı SINE dönüş, süre clamp(açı×0.28,0.45,0.7), kalkış SINE ≥0,28 sn, speed_scale 0.85-1.15, gecikme 0-0,35 sn, açılara ±0,12 rad,
tepe bekleyişinde kol gerçekten iner, surprise/think pozları, katman 1'deki kişide ilk tween w2≥0,7 bekler, notun metindeki konumuna
göre gecikme), adım 12 (önce adım 8; _hip_sabitle'de em_klip bos sayılır — G34 bölgesi: en küçük dokunuş; kalça XZ yolu >0,3 m klip o
modelde kullanılmaz; laugh_01 yalnız güçlü gülmede; talking yükselince klip 0,4 sn'de biter; çıkış karışımı 0,6), adım 16
(receive_from: veren uzatıp tutar, alan uzanır, AYNI düğüm reparent + 0,25 sn tween; page_present iki devir Nihat -> iç oğlanı ->
Fatih; drop_carry/carry elle). Ölçütler plan.md adım 8/12/16 (stu e: emote_son tepesi <3 m/s, tek kare ≤6 cm, kalkış <5 m/s,
modeller arası tepe karesi farkı ≥2, tepe pozda el hızı >0,15; T-poz/zombi kol yok; bölüm 3 Hikmet surprise sonu <1 m/s ve
D3_H_17'de V pozu ≤0,8 sn; stu e2 klip boyunca omuz z <0,1 m, çıkış <4 m/s; stu v el arası <0,2 m, eşya-el ≤0,11 m, kare başı eşya
dönüşü <15°). Şeritler (önce/sonra): 3 hikmet konus (D3_H_17, on34 + oyun), 10a nihat konus2 (#8->#11), 10a ve 12 form devri (yan
açı; DIZI_AN ile devir anını yakalayamıyorsan stüdyo şeridi + oyun içi tek tek kareler). Gerileme: goster_kare ve oku_kare birebir
(goster_alici set/remove sırası, kart_oku geçişi).`,
  },
  {
    harf: 'y', ad: 'yürüyüş ve boşta klipleri',
    is: `ALAN Y — YÜRÜYÜŞ/KOŞU VE BOŞTA KLİPLERİ (plan adım 9, 10, 11, 13, 14, 19). Kusur: 158 modelin yarısında yürüme/koşu eşiği
düşük -> yürüyen kişi ağır çekim koşu oynatıyor (aynı zamanda ayak kayması kökü); Fatih'in klibinde kök hareketi (v_walk 0,07);
koşu döngü dikişinde her ~1,27 sn tek karede 0,20-0,235 boy sıçrama; boşta klip geçişinde 0,2 sn'de el 0,7-1,3 m/s sıçrama,
look_around kol savurması, kalabalıkta herkes aynı poz; eşyalı/silahlı yürüyende boş kol donuk; koşudan ani duruşta kol çöküşü.
Temel: /root/is/w18/b (yama_kol.diff, kol_dinamik, dikis.gd, esik_hepsi.txt, kol_anim_hepsi.txt, ara_bulgu.md), /root/is/w18/bv
(yama_rig.diff, uzat(), ara_bulgu.md), /root/is/w18/a (W18A_GECIS, _yakin_evre, gecis_olc.py). Uygula: adım 9 (_dongu_duzelt walk,
run, idle, standing_relax, look_around: Hip kaymasını doğrusal çıkar + push_warning, bv uzat() DT=1/30, bükme yok, kaynak başına bir
kez; _olc_anim bundan sonra; guard test 158 model; Fatih KAYNAK GLB'sine DOKUNMA — çalışma zamanı düzeltmesi), adım 10 (eşik
clampf(_v_walk*sc*(1.75 if run else 2.0),1.7,2.8) + süzülmüş _v_suz; KOSU_ESIK kalkar; r:533 speed ve speed_scale formülü
DEĞİŞMEZ — G34), adım 11 (W18A_GECIS 0,8 sn farklı klip, _yakin_evre, _bos_hiz 0.85-1.15, havuza wait/fold_arms %15-20 —
_hip_sabitle BOSTA listesine eklenmesi gerekirse en küçük dokunuş, look_around ağırlığı 0,25), adım 14 (held yalnız eşyalı kola;
tut_yuru'da yürüyüş dalı, sağ kol eşyada — okuyarak yürüme değişmez), adım 13 (ÖNCE ÖLÇ: kol_dinamik kos_dur; gerekmiyorsa yapma),
adım 19 (9 ve 10'dan sonra koşu şeridi; kusur sürerse önkol eğrisi ortalama çevresinde 0,6 ölçek; kelepçe yok; gerekmezse yapma).
Ölçütler plan.md adım 9/10/11/13/14/19 (dikis run max/med ≤2,2; walk length 2,3333; Fatih walk periyodu 1,13±0,05, v_walk 1,1-1,3,
v_run 3,6-4,3; 158 modelde eşik 1,7-2,72, run hiz ≥0,55, walk hiz ≤2,0; sabit 1,6 m/s'de walk<->run geçişi 0; gecis_olc el hızı
ortanca ≤0,3 maks ≤0,6; look_around p95 ≤0,4 m/s; 5+ kişide kol açısı std >3°; serbest kol pp ≥18°). AYAK KAYMASI: walk/run
seçimi ve klip hızı ayak kaymasını doğrudan değiştirir: yerdeki ayağın dünya yatay kaymasını (cm/adım) 10 model × v 0,8/1,6/2,4/3,5
önce/sonra ölç ve raporla (G34 sonra kendi denetimiyle birleştirecek). Şeritler (önce/sonra): 10a nihat yuru/yuru2 (on34+yan),
10a asker-yeniceri yuru, 13:city biz-erkek4/biz-kesis yuru, 3 hikmet yuru2 (tepsiyle), 43o fatih yuru (DIZI_KIM=fatih DIZI_AN=yuru),
13:city figüran bos (geçiş).`,
  },
  {
    harf: 't', ad: 'Theodoros yen',
    is: `ALAN T — THEODOROS YEN İÇİ VE YEN UCU (plan adım 18). Kusur: avuç-yukarı jestte ön kol kameraya dönünce Theodoros'un yen içi
simsiyah görünüyor; yen ucunda ağırlık sızıntısı (kutuya giriyor). Kök: model/doku (tek yüzlü yen iç yüzü arka yüz kesimiyle ya da
dokuda siyah; ölç). Önce kökü bul (theodoros.glb malzeme cull_mode, iç yüz normalleri, UV adası rengi; g_deri.gd'de GDeri malzemesi
cull ayarı; tools/model/ altındaki araçlar: yan_doku.py, kol_incelt.py, manset_dolgu.py, onkol_onar.py örnek). Çözüm seçenekleri:
yen iç yüzüne kumaş renginde ayrı doku/vertex rengi, iç yüzü çift yüzlü (model başına, başarım ölç), ağırlık sızıntısı için
onkol_onar.py türü düzeltme. GLB değişirse: yeni dosyalar /root/is/w19/t/model/ altına assets yol yapısıyla; içe aktarma küçük ayrı
projede (örnek /root/is/imp_fatih: project.godot + aynı yol ve aynı .import; godot --headless --path <küçük proje> --import);
.scn/.md5 (ve doku .ctex/.md5, değişen .import, dışa çıkarılmış jpg) adlarını ve hedef yollarını model/LISTE.txt'ye yaz; proj'de
assets'i bağ yerine bağ ağacı yapıp yalnız değişen dosyaları gerçek koy (cp -rs kalıbı); katalog "bayt" alanı dosya boyuysa yamaya
ekle. Ölçüt: on34'te yen içi parlaklığı kumaşın ≥%40'ı; yen ucu kutuya girmez; Theodoros'un öbür görüntüleri (okuma, yürüme,
konuşma) gerilemez. Kanıt: 10a theodoros konus şeridi (önce/sonra, on34 + oyun) + yakın kare.`,
  },
]

const sonucMetni = r => JSON.stringify(r, null, 1).slice(0, 12000)

const uygulaIstem = al => `${ORTAK}

GÖREVİN (alan ${al.harf}: ${al.ad}):
${al.is}

Dizinin /root/is/w19/${al.harf}/. Önce plan.md'de kendi adımlarını, sonuc.json'da ilgili kusurları ve çürütücü hükümlerini, ilgili
/root/is/w18/<x>/ara_bulgu.md'leri oku. Sonra uygula, ölç, şeritle; ölçüt tutana ve sonra şeritlerini ≥7 bulana dek sürdür. Sonunda
yama.diff (apply --check temiz) ve şemaya göre rapor ver.`

const sinaIstem = (al, r, tur) => `${ORTAK}

GÖREVİN: ÇÜRÜTÜCÜ (alan ${al.harf}: ${al.ad}, sınama turu ${tur}). Bir başka ajan aşağıdaki işi yaptı ve yamasını
/root/is/w19/${al.harf}/yama.diff olarak verdi. Senin işin ONA GÜVENMEDEN, temiz bir kopyada yamanın gerçekten kusurları giderdiğini
ve gerileme yapmadığını sınamak; hatası varsa bulmak. Raporundaki sayılara güvenme, kendin ölç.

Alanın işi:
${al.is}

Uygulayanın raporu (özet):
${sonucMetni(r)}

Yöntem: bash /root/is/w19/arac/proj_kur.sh /root/is/w19/${al.harf}v${tur} w19${al.harf}v${tur} ; cd /root/is/w19/${al.harf}v${tur}/proj &&
git apply -p2 /root/is/w19/${al.harf}/yama.diff (uygulanmazsa engel). Parse PASS. Plan ölçütlerini kendi yazdığın ya da kendin koştuğun
ölçülerle yinele (uygulayanın aracını kullanacaksan kodunu oku, doğru ölçtüğünden emin ol). Hareket şeritlerini kendin çek
(DIZI_PROJ=/root/is/w19/${al.harf}v${tur}/proj /root/is/w19/arac/dizi.sh /root/is/w19/${al.harf}v${tur}/s ...) ve tabanla karşılaştır;
her "sonra" şeridini TAM BOY aç, hareket doğallığına 1-10 puan ver (kollar, eller, geçişler, donukluk, sıçrama, savrulma, iç içe geçme;
7 = sahibine gösterilebilir). Gerilemeleri ara: w17 tutuşları (run.sh, goster_kare, binici), ayak kayması, öbür karakterler, kalabalık,
başarım (kare süresi), SCRIPT ERROR. Yamayı okuyup mantık hatası, sınır durumu (null kişi, eşyasız, atlı, oturan, çocuk, kalabalık
seyreltmesi, bölüm geçişi) ara. gecer=true ancak engel yoksa, ölçütler tutuyorsa ve ilgili bütün sonra şeritleri ≥7 ise.
Bulgularını /root/is/w19/${al.harf}v${tur}/ara_bulgu.md'ye yaz.`

const onarIstem = (al, r, s, tur) => `${ORTAK}

GÖREVİN: ONARIM (alan ${al.harf}: ${al.ad}, onarım turu ${tur}). Bu alanın yaması (/root/is/w19/${al.harf}/yama.diff, deneme projesi
/root/is/w19/${al.harf}/proj) bağımsız çürütücüden GEÇEMEDİ. Çürütücünün bütün engel ve önemli sorunlarını kökünden gider (küçükleri
de yapabiliyorsan); düzeltmeyi /root/is/w19/${al.harf}/proj'de yap, yama.diff'i yeniden üret (apply --check temiz), ölçüleri ve
şeritleri yinele. Çürütücüye katılmıyorsan sayıyla kanıtla.

Alanın işi:
${al.is}

Önceki rapor (özet):
${sonucMetni(r)}

Çürütücünün hükmü:
${sonucMetni(s)}

Sonunda şemaya göre GÜNCEL tam raporu ver (bütün değişiklikler, ölçüler, şeritler). Ara notlar /root/is/w19/${al.harf}/ara_bulgu.md.`

const sonuclar = await pipeline(
  ALANLAR,
  al => agent(uygulaIstem(al), { label: `uygula:${al.harf}`, phase: 'Uygula', schema: SONUC }),
  async (r, al) => {
    if (!r) return { alan: al.harf, ad: al.ad, hata: 'uygulayıcı sonuç vermedi' }
    let rapor = r
    const sinamalar = []
    const onarimlar = []
    for (let tur = 1; tur <= 3; tur++) {
      const s = await agent(sinaIstem(al, rapor, tur), { label: `sına:${al.harf}${tur}`, phase: 'Sına', schema: SINAMA })
      sinamalar.push(s)
      if (!s) { log(`${al.harf}: çürütücü ${tur} sonuç vermedi`); break }
      if (s.gecer) { log(`${al.harf}: sınama ${tur} GEÇTİ`); break }
      if (tur === 3) { log(`${al.harf}: 2 onarımdan sonra hâlâ geçmedi`); break }
      log(`${al.harf}: sınama ${tur} geçmedi (${s.sorunlar.filter(x => x.agirlik === 'engel').length} engel), onarım ${tur}`)
      const o = await agent(onarIstem(al, rapor, s, tur), { label: `onar:${al.harf}${tur}`, phase: 'Onar', schema: SONUC })
      onarimlar.push(o)
      if (o) rapor = o
    }
    return { alan: al.harf, ad: al.ad, rapor, sinamalar, onarimlar, gecti: !!(sinamalar.length && sinamalar[sinamalar.length - 1] && sinamalar[sinamalar.length - 1].gecer) }
  },
)

return { sonuclar }
