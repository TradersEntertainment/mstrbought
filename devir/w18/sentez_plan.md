# W18 el-kol düzeltme planı (sentez)

Taban: HEAD ff6dec27c (w17 işlendi). Satır numaraları HEAD'e göre. Yazım uyarısı: bebek `arm_r`/`'r'` = modelin ANATOMİK SOL
kolu (L_*), `'l'` = anatomik sağ (B-eksik 8, C-eksik 5). Ölçümler sabit 15/30 fps stüdyoda ya da DIZI ile; oyun içi 7,5 fps
sayıları `clamp(delta*k)` lerp'lerini temsil etmez (D-eksik 9). Her adım ayrı ortam anahtarıyla kapatılabilir kalsın.

Kısaltmalar: g = scripts/npc/g_deri.gd, r = scripts/npc/rig.gd, kv = scripts/npc/kavrama.gd. Araçlar: A bos_kol/gecis_olc,
AV el_kam (AV_ICINDE), B/BV kol_dinamik + dikis.gd, C jest_olc (oyun=1 kipi) + CV ses_durak2/poz_yer/omuz/emote_son, D stu.sh +
olc.py, oyun içi şerit /root/is/w18/arac/dizi.sh.

## 1. Katman 1<->2 geçişi (her konuşan, her satır başı/sonu, emote ve eşya girişi)
- Dosya: g:54, g:454 (_isle), g:494-519 (_k1_mi), g:2527 (_son_ic); r:1225 (_fidget başı), r yeni `var katman1`.
- Değişiklik:
  - g:2527 `var w := smoothstep(0.0, 1.0, _w2)`.
  - g:454 süre seçimi: 2->1 ve `rig.speed < 0.35` -> KARISIM_21 = 0.45; 1->2 ve `talking` -> KARISIM_KONUS = 0.45;
    öbür girişler (emote, stamp, hold, iş) KARISIM 0.2 kalır. KARISIM sabiti değişmez (g:2547 _ayak_ek ona bağlı).
  - g:455 `rig.katman1 = _w2 <= 0.0`. r:_fidget başı: `if katman1: _fid_left = 0.0; return none`.
  - _k1_mi ham true iken `_kol_dinlende(dt)` (D): jest ağırlığı <= 0.05, |arm.x| < 0.3, |arm.z - rest| < 0.25, dirsek > -0.55
    olana dek katman 2. En çok 1,0 sn. `rig.speed >= 0.35` ya da `_fid_left > 0` ise bekleme yok. C'nin konus_tutuyor ve
    konus_gecis bayrakları buna katılır.
- Kapsar: A6, C2, C5, D2, D6; C-h1/C-eksik 9 (hız denetimi), C-eksik 11, D-eksik 5 (stamp sönmesi).
- Ölçüt: stüdyo (fatih, nihat2, biz_erkek4, asker_yeniceri) ve jest_olc oyun=1. Satır başı/sonu göğse göre el hızı tepesi
  <= 1,0 m/s, tek karede <= 6 cm. buro_riza satır başı <= 0,6 m/s. stamp el tepesi tabanın >= %90'ı. Şerit: dizi.sh 10a nihat
  konus/konus2, 43o fatih konus, 3 hikmet konus. Satır sonu karelerinde kare başı <= 0,022 boy.
- Çakışma: G34 orta. w<=0 dalı (_hip_sabitle, _ayak_kilit) 2->1'de ~0,25 sn geç başlar. G34 g:454'e dokunuyorsa tek yama.
  Konuşma -> yürüme (10a N_03 sonrası) G34 kayma ölçüsüyle bir kez. w17: hold/gösterme girişi 0,2'de kalır; oku_kare ve
  goster_kare birebir.

## 2. Yürürken konuşan katman 1'de
- Dosya: g:494 _k1_mi (talking satırı), g:434 yanı.
- Değişiklik: `if (talking or chatting) and not _yuruyerek(): return false`. `_yuru_t = 0.25 if rig.yuruyor else max(0, _yuru_t - dt)`
  (b/yama_kol.diff).
- Kapsar: B2, B-eksik 6 (yalnız talking kısmı). Etki: betikle talking + approach. chatting yürürken zaten kapalı
  (person.gd:1047-1095).
- Ölçüt: dyn yuru_konus fazında w2 = 0, kol periyodu 1,13 ± 0,05 sn, yana açılma 13-18°, kol pp >= 15°. Şerit: 3 hikmet
  konus2 on34/yan, 10a nihat konus2 (yürüyüş -> konuşma geçişi yumuşak).
- Çakışma: G34 orta. Konuşarak yürüyen artık Tripo walk + _ayak_kilit ile yürür; G34 kaymayı bu yolda da ölçsün. G33 yok.

## 3. Konuşma geçişinde beden çöküşü / kalça sıçraması (G34 ile TEK yama)
- Dosya: g:2574, g:2879.
- Değişiklik: `model.position.y = lerpf(_model_y0 + _ayak_ek, _model_y0 + y_ek, w)`. Kalçanın _hip_rest_p'ye lerp'i yalnız w > 0,8
  aralığında smoothstep.
- Kapsar: C8 (nihat2 5,7-6,5 cm, Fatih 2,9-3,3 cm, Theodoros 1,5-2,2 cm).
- Ölçüt: omuz.py, satır geçişlerinde omuz y tek kare <= 1,5 cm. Oturma (y_ek) ve iş girişinde G34 ayak kayması değişmez.
- Çakışma: G34 ÇOK YÜKSEK (aynı satırlar). Yerelde uygulanmaz; G34 yardımcısına gereksinim olarak iletilir.

## 4. Konuşma jest planı (r:651-696 konuşma dalı -> _konus_jest)
- Dosya: r:651-696, r:116 jest_agirlik, r update (HUD okuma); c/yama_rig.diff + cv/yama_ek_rig.diff.
- Değişiklik:
  - Plan: metinden öbek ve dinlenme (C), satır başına 1-3 açıklama jesti.
  - Yeniden plan: `elif talking and _hud_yeni_satir(): _jplan_kur()`. Tetik: HUD simdiki.t0 != _jhud_t0 ve kisi == owner.
  - Kritik sönümlü yay (_jyay, 12 kanal). Kol kanallarında hız sınırı ~4 rad/s. Ağırlık kanalı ω × 0,6. Burulma yalnız
    jest_ek yayıyla.
  - jest_agirlik el başına (sağ _jy[10], sol _jy[11]). Kilit sürerken son değerinde tutulur.
  - Vuruş yalnız jestteki elde, genlik <= 0,08 rad.
  - Dinlenen ele nefes salınımı 0,02-0,03 rad. Tutuşta iki frekanslı canlılık 0,06-0,08 rad (0,7 ve 1,9 Hz, kişiye faz).
    JP_UZUN 1,8 sn.
  - `_el_baskin = "l" if randf() < 0.8` (anatomik sağ).
  - Kısa satır: hece <= 4 ya da ses < 1,4 sn ise kol yok. Süre = sesin son enerjili anı.
  - Çevrimdışı ses çizelgesi (ffmpeg silencedetect + zarf -> satır başına durak/tepe JSON); G33 hece zamanı gelince o kullanılır.
- Kapsar: C1, C3, C6, C7; C-eksik 1/5/6/7; D-eksik 2, D-h5 (tutuş donukluğu, sahibinin "kaskatı" sözü).
- Ölçüt: jest_olc oyun=1 (theodoros, nihat2, fatih, saniye, buro_riza, asker_yeniceri).
  - İki el dinlenmede %15-60, kısa satırda %100.
  - Art arda satırda (N_INTRO->N_03, TH_03) her satırda >= 1 metin jesti, hic < 1.
  - Jest değişiminde el tepesi <= 2,2 m/s, tek kare <= 8 cm.
  - Tutuşta el hızı medyanı 0,15-0,4 m/s. Dinlenen el std >= 20 mm.
  - Jest başının gerçek ses durağına sapması p50 <= 0,2 sn (ses_durak2.py).
  - Şerit: 10a nihat konus/konus2, 43o fatih konus, 12 nihat konus. Donuk > 1,2 sn ve tik yok.
- Çakışma: G33 orta. Aynı satır zamanı verisi tek kaynaktan olmalı (HUD simdiki.t0/sure alan adları korunur; dosya çakışması
  yok). w17: _held_read (okuma) ve _tutarken_jest dokunulmaz (adım 17). G34 yok.

## 5. Jest sözlüğü pozları (r:90-99)
- Değişiklik: gi5 kesme ve gi6 göğse gelir; gi7 sol kesme (C).
  - gi5: burulma -0.7, avuç 0, kol x 0.04. gi7: burulma -0.65.
  - gi6 (ben/biz) anatomik sağ elle ('l' alanları).
  - JP_BEN'e EN karşılıkları (I, me, my, we, us, our).
- Kapsar: C4, C-eksik 4.
- Ölçüt: poz_yer.py, bilek omuz çizgisinin >= 8 cm içinde, omuzdan ileri <= 0,27 m. AV_ICINDE %0 (hikmet, theodoros, osm_ulema
  dahil). Yakın karede gi6 göğüste ve anatomik sağ el.
- Çakışma: w17 düşük-orta. Yeni burulma Nihat L manşet bükümünü değiştirir; k2/o_10a_konus2_Lbilek4x tipi kırpımda ten ve
  yırtık olmamalı. G33/G34 yok.

## 6. El: rahat başparmak mutlak, jest başına parmak, jest elinde bilek
- Dosya: kv parmak_yaz (283-311) sonu, g:4207 _rahat, g:4180 _jest_sapma.
- Değişiklik:
  - `if tur == "rahat": _bas_rahat(sk, bilgi)`: Thumb1'i el ekseni ile 38° olana dek el çerçevesinde döndürür (av/w18av_ek.diff
    KAVRAMA_BAS38).
  - Jest başına parmak: kesmede düz ve bitişik, sunmada açık. kv_poz jest gi'ye göre değişir (denenmedi).
  - _jest_sapma iki yönlü (maxf(sap,0) yerine işaretli) ve -4 ± 6° tanh hedefi (kök tahmini).
- Kapsar: A1 (başparmak), A-eksik 4/5, C-eksik 8, C4 (kesme parmağı).
- Ölçüt:
  - el_kam ve bos_kol, 10 model, katman 1 ve konuşma: başparmak açısı 38 ± 3°, uç-işaret 3-6 cm.
  - Jest elinde bilek sapması |bsap| <= 12° (asker L, azap L, nihat2 L).
  - oku_kare/goster_kare parmak ölçüleri birebir.
  - Yakın karede (hikmet konus11, 13 biz_erkek4 el) pençe yok.
- Çakışma: w17 YÜKSEK, kavrama.gd w17'de değişti. _bas_rahat yalnız "rahat" dalında; kart, kart_oku, kart_goster, cimdik, guc,
  yassı ve dizgin etkilenmez, birebir doğrulanır. _jest_sapma nihat2 L manşetini etkileyebilir, kırpım kontrolü yapılır.

## 7. Sarkık kol (_kol_sark yeniden)
- Dosya: g:3213-3260 (_kol_sark), çağrılar g:2550 ve g:2887.
- Değişiklik:
  - _kol_sark3 (a/w18a_g_deri.diff): ön kol üst kola koşut; model başına yumuşak tavan (_sark_en_hesap, _sark_profil).
  - Her kare taban (av W18AV_TABAN, TABAN_PAY 2,5 cm): `a_y = max(a_y, a_min)`.
  - `_sark_w` rampası: kilit, iş ya da okuma bitince 0 -> 1, 0,5 sn.
  - Koşul `smoothstep(0, 0.3, dot)`. Kalkık kola dokunma yok: `* (1 - smoothstep(0.9, 1.4, a))`.
  - `rig._fid_left > 0` ise atlanır.
  - Katman 1 sarkık kolda _bilek_duzle (-4 ± 6°).
  - KOL_SERBEST kliplerinde (wait, fold_arms) tümü kapalı.
  - W18A_BAS alınmaz (adım 6 kapsıyor).
- Kapsar: A2, A-eksik 1/2, D1 (sarkıtma kısmı), A-h6 (katman 2 fidget ezilmesi), A1 (bilek).
- Ölçüt: bos_kol ve el_kam, 10 model (fatih, nihat2, asker_yeniceri, theodoros, hikmet, osm_ulema, biz_kadin2, biz_erkek4, sipahi,
  azap).
  - Kol açısında p99 != maks (çivilenme yok).
  - Bilek-bacak boşluğu medyanı 1,5-9 cm.
  - AV_ICINDE medyan %0, maks <= %10.
  - bsap -10..+2°.
  - e0 emote bitişinde tek kare <= 25 cm.
  - Şerit: 13 biz_erkek4 bos/bos2, 43o fatih bos, 10a asker-yeniceri bos (önden).
- Çakışma: G34 düşük-orta. _kol_sark(true), _hip_sabitle ve _ayak_kilit'ten SONRA çalışmalı. w17 orta: taban Fatih R kolunu
  16°'ye açar, koltuk altı (yan_doku) 43o/28o şeridinde denetlenir. İç oğlanı EN 1,15 ayrıca ölçülür. nihat2 kol_incelt
  sonrası profil önbelleği. ride etkinliğinde erken dönüş (dizgin etkilenmez).

## 8. Emote: kalkış, tepe, dönüş
- Dosya: r:1312-1620 (emote), hud.gd:1837/2112 (_stage_action), cv/yama_ek_g_deri.diff ile birlikte.
- Değişiklik:
  - Önceki poz saklanır. Bitişte kilit bırakılmadan iki aşamalı SINE dönüş: kalkık kolda önce z ±(rest + 0.5) ile yana, sonra
    önceki poza. Süre clamp(açı × 0.28, 0.45, 0.7). lock > 1 ve stamp dahil; bow, lean, nod, wink ve sigh dönüşsüz.
  - Kalkış `TRANS_SINE/EASE_IN_OUT`, büyük kalkışta >= 0,28 sn.
  - Çeşitlilik: speed_scale 0.85-1.15 (0.62 yok), gecikme 0-0,35 sn, açılara ±0,12 rad.
  - Tepe bekleyişinde kol gerçekten iner (surprise kol -2.6 -> -1.9, dirsek -0.45 -> -0.9).
  - Pozlar: surprise kollar göğüs önünde (x -0.8, dirsek -1.6); think eli çeneye.
  - Katman 1'deki kişide ilk tween w2 >= 0,7 olana dek bekler (g, rig'e w2 yazar).
  - Tepki, notun metindeki konumuna göre gecikmeli başlar.
- Kapsar: C9, D1 (dönüş), D3; C-eksik 2/3; D-eksik 3/4/6/8.
- Ölçüt: stu.sh e-senaryosu (9 emote × fatih, nihat2, asker_yeniceri).
  - emote_son tepesi < 3 m/s, tek kare <= 6 cm. Kalkış tepesi < 5 m/s.
  - Modeller arası tepe karesi farkı >= 2 kare. Kilit süresi <= tabanın 1,3 katı. Tepe pozda el hızı > 0,15 m/s.
  - Şeritte T-poz ve zombi kol yok.
  - Oyun içi: bölüm 3 Hikmet surprise sonu < 1 m/s, D3_H_17'de V pozu <= 0,8 sn. 10a nihat konus2 #8->#11'de savrulma yok.
- Çakışma: G34 orta (kilit uzarsa ayak kilidi gecikir). G33 düşük (hud.gd zamanlaması; ses başındaki not süresi tek kaynaktan).
  w17 düşük (tutuşta emote önceki pozu korur).

## 9. Klip döngü onarımı ve Fatih kök kayması
- Dosya: g:681-683 (_kur), g:2454 (_olc_anim), tests guard; kaynak fatih.glb.
- Değişiklik:
  - `_dongu_duzelt` walk, run, idle, standing_relax ve look_around'a uygulanır.
    - Hip kaymasında > 0,05 ise doğrusal çıkarılır ve push_warning verilir.
    - bv uzat(): DT = 1/30, t < DT anahtarları atılır, -DT kaydırılır, 0'a örnek yazılır. Açık döngüde length = son + DT.
      Bükme yok.
    - Kaynak başına bir kez (meta).
  - _olc_anim bu düzeltmeden sonra çalışır.
  - Guard test: 158 model, walk 0,8-1,8 m/s, run/walk oranı 2-5, dikis max/med < 2,5.
  - fatih.glb walk/run kökü kaynakta sıfırlanır (e3217d0ab g2).
- Kapsar: B3, B4, B-eksik 3 (walk 1/30 sn donması).
- Ölçüt:
  - dikis.gd: run max/med <= 2,2 (biz_erkek4 5,65 -> 2,15), walk length 2,3333.
  - kol_dinamik t1_fatih: walk periyodu 1,13 ± 0,05, run 0,74, Hip ±0,05 boy.
  - Fatih v_walk 1,1-1,3, v_run 3,6-4,3.
  - Şerit: 43o fatih yuru.
- Çakışma: G34 ÇOK YÜKSEK (klip boyu, doğal hız, ayak izleri: önce bu, sonra G34 ölçüsü). w17 YÜKSEK: fatih.glb yeniden dışa
  aktarılırsa yan_doku.py yeniden uygulanmalı; çalışma zamanı düzeltmesi tercih edilir.

## 10. Walk/run eşiği
- Dosya: g:72 (sabitler), g:529 (_animasyon).
- Değişiklik: `esik = clampf(_v_walk*sc*(1.75 if _anim=="run" else 2.0), 1.7, 2.8)`. Eşik karşılaştırması g içinde süzülmüş
  `_v_suz` ile (1 - exp(-dt/0.3)); r:533 speed dokunulmaz. KOSU_ESIK kalkar.
- Kapsar: B1, B-eksik 4 (şapka bağımlılığı), B-eksik 5'in eşik kısmı.
- Ölçüt:
  - 158 modelde eşik 1,7-2,72; run hiz >= 0,55; walk hiz <= 2,0.
  - v = 1,6 ve 2,0'da anim walk. Sabit 1,6 m/s'de walk<->run geçişi 0.
  - Şerit: 10a nihat yuru/yuru2 ve iç oğlanında 0/12 run karesi.
- Çakışma: G34 YÜKSEK (hiz ölçeği). _v_suz yalnız eşikte kullanılır, speed_scale G34 kararı. Adım 9'a bağlı.

## 11. Boşta klip geçişi, çeşit havuzu, look_around
- Dosya: g:535-553 (boşta dalı), g:2454 (poz izi).
- Değişiklik:
  - W18A_GECIS: farklı klip, karışım 0,8 sn, _yakin_evre (izi kalçaya ve gövde yönüne normalleştirilmiş), klip bitmeden
    değişim, _bos_hiz 0.85-1.15.
  - Havuz: + wait/fold_arms (%15-20; scratch ve agree yok).
  - look_around ağırlığı 0,25. Ölçümden sonra gerekirse Upperarm'a %30-40 sönüm.
- Kapsar: A3, A4, A5, A-eksik 6, D-eksik 10 (wait).
- Ölçüt:
  - gecis_olc: el hızı ortanca <= 0,3, maks <= 0,6 m/s; BK_SICRA <= 60.
  - look_around p95 <= 0,4 m/s; el bacaktan <= 8 cm.
  - 5+ kişide kol açısı std > 3°.
  - fold_arms (nihat2) AV_ICINDE %0.
- Çakışma: G34 YÜKSEK (aynı dal; wait/fold_arms _hip_sabitle BOSTA listesine girmeli). Ayak kaymasını hız çeşidiyle bir kez ölç.

## 12. Tepkide modelin Tripo klipleri (adım 8'den sonra)
- Dosya: g _animasyon/_k1_mi/_hip_sabitle (6475), d/w18d_kol.patch W18D_TRIPO + dv W18DV_KOK.
- Değişiklik: _hip_sabitle'de `bos := _anim in BOSTA or _anim == _em_klip`. Yüklemede kalça XZ yolu > 0,3 m olan klip o modelde
  kullanılmaz. laugh_01 yalnız güçlü gülmede. talking yükselince klip 0,4 sn'de biter. Çıkış karışımı 0,6.
- Kapsar: D5, D-eksik 10.
- Ölçüt: stu e2, klip boyunca omuz z < 0,1 m, çıkış tepesi < 4 m/s.
- Çakışma: G34 YÜKSEK (_hip_sabitle, yerinde adım).

## 13. Koşudan çıkış karışımı (önce ölç)
- Dosya: g _animasyon ap.play.
- Değişiklik: kol_dinamik 'kos_dur' fazı (doğal sönüm). Gerekirse karışım = KARISIM × clamp(v0/v, 1, 2.5) ya da run -> idle tek
  karışım.
- Kapsar: B6.
- Ölçüt: kare başı el <= 0,05 boy, dirsek inişi >= 0,4 sn.
- Çakışma: G34 YÜKSEK.

## 14. Eşyalı/silahlı yürüyüşte serbest kol ve adım
- Dosya: r:565 (lock dönüşü), r:591-605 (held), r:364 (_esyali).
- Değişiklik: bv/yama_rig.diff. held yalnız eşyalı kola uygulanır. tut_yuru'da (lock == 1, _held, okuma yok, speed > 0.35)
  yürüyüş dalı çalışır, sağ kol eşyada kalır.
- Kapsar: B-eksik 1/2 (B5'in yerine).
- Ölçüt:
  - kol_dinamik: serbest kol pp >= 18°; tut1_hikmet pp >= 20; elin yanal uzaklığı >= 0,19 boy.
  - Şerit: 3 hikmet yuru2 (tepsi), 26/9 asker yuru.
- Çakışma: G34 YÜKSEK (eşyalı yürüyende bebek bacakları artık adım atar; kadans G34'te). w17: okuyarak yürüme değişmez;
  12'de formla yürüme (goster_alici) kontrol edilir.

## 15. Kıpırdanma ve boşta salınım
- Dosya: r:698-708, r:1216-1240.
- Değişiklik:
  - _fid_sec: sağ el doluysa [2,4], sol el doluysa [0,4], ikisi de doluysa [4].
  - Zarf smoothstep (0,7 sn). Başını kaşıma -2.2, süre >= 1,6 sn.
  - kf = 1 - exp(-2.8·dt).
  - Kişi başına sway frekansı, genliği ve sol faz.
- Kapsar: D7, D-eksik 1, A7.
- Ölçüt:
  - Şerit f1: diyojen feneri başa girmez.
  - Büro figüranlarında kıpırdanma tepesi < 2,5 m/s (bölüm 3, olc.py).
  - 5 asker kol x korelasyonu < 0,5.
- Çakışma: yok.

## 16. Eşya devri
- Dosya: person.gd:1549, r:1682, otag_hall.gd:418-441, chapter12.gd:518/649/657, handover.gd, interlude_edirne.gd:1304,
  carry().
- Değişiklik:
  - receive_from: veren uzatıp tutar, alan uzanır. AYNI düğüm reparent edilir; yerel dönüşüm 0,25 sn'de tutuşa tween'lenir.
  - page_present(giver: Person, ...) iki devir yapar: Nihat -> iç oğlanı -> Fatih.
  - drop_carry ve carry elle.
- Kapsar: D4, D-eksik 7.
- Ölçüt: stu v, el arası < 0,2 m, eşya-el <= 0,11 m, eşyanın kare başı dönüşü < 15°. Şerit: 10a ve 12 otağ form devri (yan).
- Çakışma: w17 YÜKSEK (goster_alici set/remove sırası, kart_oku geçişi; oku_kare ve goster_kare birebir). G34 düşük.

## 17. Hikmet koşup eğilme; elde eşyayla konuşma
- Dosya: chapter3.gd:526 (_walk_hikmet), r:126-150 (_tutarken_jest).
- Değişiklik: tween SINE/EASE_OUT >= 0,6 sn; lean, lunge bitişinden 0,15 sn sonra. _tutarken_jest bob yerine adım 4'ün yayı.
- Kapsar: D8.
- Ölçüt: bölüm 3 lean < 4 m/s; Müfide konuşma sonu (lock = 1) < 2 m/s; 12 nihat konuşma şeridi.
- Çakışma: w17 orta (12 Nihat formu gösterirken konuşma). G34 düşük.

## 18. Deri: Theodoros yen içi ve yen ucu
- Değişiklik: model/doku işi. Yen iç yüzü kumaş renginde ya da çift yüzlü; yen ucu ağırlık sızıntısı giderilir.
- Kapsar: C10, C-eksik 10.
- Ölçüt: on34'te yen içi parlaklığı kumaşın >= %40'ı; yen ucu kutuya girmez.
- Çakışma: w17 düşük (a3d6cd17 onkol_onar türü).

## 19. Koşu klibinin biçimi (en son)
- Değişiklik: 9 ve 10'dan sonra yeniden şerit çekilir. Kusur sürerse önkol eğrisi ortalama çevresinde 0,6 ile ölçeklenir (kelepçe
  yok); kalıcı çözüm yeni Tripo run klibi.
- Kapsar: B7.
- Ölçüt: run Lel 70-110°, Lflex pp 70-90°.
- Çakışma: G34 YÜKSEK (yeni klip ayak eşlemesi).

## Reddedilen / birleştirmede düşen
- B5 kökü (hayir): eşyalı/silahlı yürüyende boş kol bebek salınımında değil; hold_item'da adım döngüsü hiç yok, armed'de held iki
  kola. w_kol taslağı çalışmaz (katman 2'de AP duruk, bacaklar bebek fazında).
- Kadans 0,565·v: G34'e bırakıldı.
- A: W18A_BAS (Kavrama'da mutlak çözüm var), tabansız SARK3+HEDEF (yeni girişim: asker 17%, sipahi 21%), look_around ağırlığı
  0,15 ve %60 tüm kol slerp'i (robot kol, çeşidi azaltır), "65 modelin 45'i" sayımı (wait 101/158, fold_arms 25), doğrusal KAR21
  tek başına.
- B: sabit KOSU_ESIK 2.1 (şapka bağımlı; 21 modelde ağır çekim koşu sürer), son 8 anahtarı bükme, sabit KARISIM × 2,5,
  önkol 80-100° kelepçesi.
- C: yalnız yükselen kenarda plan (art arda satırda jest yok), dinlenen elde vuruş, %75 'r' baskın el (solak), burulma
  -0.45/-0.4, gi6 'r' eliyle, hızsız konus_gecis, _jplan_kur'da kol ışınlama + fg = 0, "0,28 sn + SINE" emote önerisi,
  döngüsel hiza ölçüsü.
- D: konuşma dalı YUMUSAK iki aşamalı lerp (C'nin yayıyla çakışır, kare hızına bağlı), genel KARISIM_12 0,5 (stamp sönük),
  _kol_dinlende 1,5 sn, sabit dinlenme pozuna ve Euler x 0'a dönüş (lock == 1 şartı, zombi kol), speed_scale 0,62,
  chapter10a theodoros.receive_from (Theodoros arşivde), animasyon izi düzenleyerek kök kilidi, "speed > 0,3 bekle" döngüsü,
  KARISIM_12 × 1,4.

## Açık (kökü bulunamayan / ölçülmeyen)
- Jest elinde bilek 43-53° (kök tahmini: _jest_sapma tek yönlü).
- rig.speed gürültüsü ve Stage.approach 6 sn tavanı (G34).
- Katman 2 tuck/shoulder_load yürüyüşünde yanal salınım yok.
- Katman 1'de dirsek dışa açılması.
- Mızrak elde kavranmamış.
- Okurken konuşmada kollar donuk (Fatih F_3, w17 bölgesi).
- look_around'daki salınımın ne kadarının doğal olduğu.
- Koşudan çıkış çöküşü oyunda var mı.
- Yen içi kökü.
- Kalabalık emote senkronunun yeterince kırılıp kırılmadığı.
- Oyun içi şerit alınmayan bölümler: 8y, 9, 12, 13, 17, 20o, 23, 24, 26, 43o (uzun), interlude_edirne.
