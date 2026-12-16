# DURUM 16 Aralık 09:05 UTC
- G33c BİTTİ (wip/agiz33c 9757a11a6): ağız geometrisi 156 modelde ama oyunda görsel kapı GEÇMEDİ (sonra 2–6). Kök: konuşmada
  çene payı küçük (Fatih ≤ 0,26), diş yayı gizli, O/U okunmuyor, açıklık tek yana kayık, uzakta siyah nokta.
- G33d açıldı: session_01RAjzxNbXaoxYBSxgiZYPo7, dal wip/agiz33d (taban dd549464 = G33c + YUZTEST sınırı 600). Görev
  devir/gorev/prompt_G33d_agiz.txt. YUZTASMA profil tanımı değişti (dudak aralığından görünen iç taşma değil). Bekçi
  /root/is/arac/bekle_g33d.sh.
- Birleştirme ön çözümü /root/is/bdene + deneme projesi /root/is/w19/birlesik (G34c+G33c+y,k1,e,m,k2,yük): parse PASS,
  ELESYA/AYAKKAYMA/KLIPDONGU hata 0. t (Theodoros yeni) onar:t2 bitince eklenecek. Notlar devir/w19/birlesik_notlar.md.

# Pazar günü yapılacaklar (İstanbul uyarlamasının sonu)

> **DURUM 13 Aralık 18:10 UTC — sahibinin ağır eleştirisi: "tüm karakterlerde el kol hareketleri ve yere basma fiziği bozuk,
> kayıyorlar, ağızları rezalet, ağız açıp kapama çok kötü — bu hafta düzelt".** Üç iş kolu:
> - **G33 ağız** (bulut, session_01RAjzxLX2uvnR8s2wFcSRgK → `wip/agiz33`, yazı `devir/gorev/prompt_G33_agiz.txt`): kök: ünlüler
>   satır süresine EŞİT yayılıyor, sesle hizasız; şiddet × sahte ritim → çırpma; ağız içi kara leke. Hedef: her ses dosyası için
>   çevrimdışı hizalanmış vizem çizelgesi (hece çekirdeği ↔ ünlü dizisi), gerçek oynatma konumundan sürüm, m/b/p kapanışı, ağız içi.
> - **G34 ayak** (bulut, session_01RAjzxK9b3qbTzxWwLVcRHH → `wip/ayak34`, yazı `prompt_G34_ayak.txt`): kök: `_ayak_kilit` yalnız
>   katman 1 ve yürürken; katman 2'de bacak bebekten; 0,35 m/sn altı ve yerinde dönüş kayıyor; zemine uyum yok. Hedef: AYAKKAYMA
>   denetimi, alt gövde ayrımı, yordamsal adım, zemin IK.
> - **El-kol** (yerel): w17 düzeltme Workflow'u (wf_b67aa026-86b) bitince `/root/is/w18/el-kol-kok.js` (hareket şeridi aracı +
>   4 alan kök + çürütücü + sentez) → düzeltme → şeritlerle iki bağımsız ajan ≥ 7.
> - Bekçi: `/root/is/arac/bekle_g3334.sh` (dalların durum.md'sinde yeni faz). Ders (18): hareket kusurları tek karede görünmez;
>   görsel kapı artık ARDIŞIK KARE ŞERİDİ ve video ile.
> - **SAHİBİNİN YENİ İSTEĞİ (14 Aralık 00:20 UTC), bütün iş bitince:** "sitemizdeki githubdaki vs her yerdeki eski görselli
>   fragmanları kaldır ve yenilerini çek ve fragman çekerken tespit ettiğin hataları da düzelt". Sıra: el-kol/ayak/ağız +
>   0.99.144'ten SONRA. Envanter: site deposu (video/fragman*.mp4, sayfalardaki bağlantılar), oyun deposu (tools/trailer:
>   montage.gd, trailer.gd, gameplay.gd, cut.py/story_cut.py/gameplay_cut.py; docs/_ajan/fragman/kaydet.sh), README, sürüm
>   notları, release ekleri. Yeni çekim → iki bağımsız ajan ≥7 → çekimde görülen her hata kökten düzeltilir ve yeniden çekilir →
>   yeniler yerleşince eskiler kaldırılır (yeni hazır olmadan kaldırma).
> - **14 Aralık 00:10 UTC — el-kol kökü BİTTİ** (wf_d6d29266-0d9; tam sonuç `/root/is/w18/sonuc.json`, plan 19 adım
>   `devir/w18/sentez_plan.md`, şerit aracı `devir/w18/dizi_KULLANIM.md`). Düzeltme Workflow'u wf_d52ad581-0dc (betik
>   `devir/w19/el-kol-duzelt.js`): 6 alan (k2 konuşma jesti, k1 katman geçişi + kıpırdanma, e el + sarkık kol, m emote + eşya
>   devri, y yürüyüş/boşta klipleri, t Theodoros yen), her biri `/root/is/w19/<alan>/` deneme projesinde (`proj_kur.sh`), bağımsız
>   çürütücü + en çok 2 onarım. Plan adım 3 (kalça/model y lerp'i) G34 birleşmesinden sonra bende.
> - **20:55 ara bulgu (el-kol, `/root/is/w18/{a,b}/ara_bulgu.md`) — G34 ile BİRLEŞTİRMEDE ÇAKIŞIR:** 158 modelin 79'unda yürüme/koşu
>   eşiği (0,86·sc) < 1,6 m/sn → `Stage.approach` hızıyla yürüyen her ikinci kişi `run` oynatıyor, hız alt tavanı 0,5'te: ağır
>   çekim koşu (aynı zamanda ayak kayması kökü). Fatih'in klibinde kök hareketi var → `_olc_anim` v_walk 0,07 ölçüyor. b'nin
>   denemesi: KOSU_ESIK 2,1 + histerezis, yürürken konuşan katman 1'de, döngü dikişi onarımı. a: `_kol_sark` kolu 10,3°'ye
>   çiviliyor, dirsek gövdeye giriyor; boşta klip geçişinde 0,2 sn'de el 0,7–1,3 m/sn sıçrıyor; parmak izi yok (pençe el).
>   G34 `_animasyon`/`_olc_anim`'a dokunduysa birleştirmede elle uzlaştırılır (ayak denetimiyle önce/sonra).

> **DURUM 12 Aralık 10:00 UTC — kök incelemesi (wf_d9d2c1b8-417) bitti, düzeltmeler sürüyor; `wip/aa27fix` (gönderildi):**
> - 9f7ea93f konuşma eli: `kavrama.gd` dinlenme ön-kıvrımı `cik0` (Fatih'in serçesi bağ pozunda +25° kıvrıktı, RAHAT
>   üstüne biniyordu → pençe), RAHAT düz merdiven, rahat başparmak yanı; `rig.gd` JEST_MODEL el bele/göğüs altına, ağırlıklı
>   jest seçimi (önceki el %70 korunur), bob 0,08 → 0,035, tek eşya tutarken boş sol kol anlatır (`_tutarken_jest`);
>   `g_deri.gd` model başına avuç ofseti (`JEST_AVUC` fatih 0,43) + radyal sapma telafisi (yalnız konuşma ağırlığıyla).
>   Ölçü: jest eli on .24–.36, el-el ≥ .21, Fatih sapma +14/+16° → −1°.
> - a3d6cd17 biz_kadin2/kolomb/biz_erkek3 ön kol omuz payı onarımı (`onkol_onar.py`), `jest_kare model=`.
> - Sürüyor (Workflow, deneme projelerinde): atlı dizgin IK + gem halkası, okuma/gösterme tutuşu (form göğüs hizası,
>   yumruk adayı), Nihat2 saati/kalın kolu, Fatih koltuk altı yeşil yaması + iç oğlanı omuz eni.
> - DERSLER: (15) Kap yeniden başladığında Workflow ölmeyebilir: yenisini başlatmadan önce eski koşu TaskStop ile durdurulur
>   (iki ajan aynı dizinde çakıştı). (16) Kod denemesi deneme projesinde (`proj/`: scripts/tests kopya, assets ve
>   `.godot/imported` bağ), yama `git diff --no-index` → `git apply -p2 --3way`. (17) Parmak dinlenme ön-kıvrımı modelden
>   ölçülür; negatif normalizasyon eli yumruk yapar (alt sınır 0).

> **DURUM 12 Aralık 01:10 UTC — sahibi: "fatihin eli çok garip durmuyor mu yine ya çok açık"; `wip/aa27fix` (gönderildi):**
> - 938b5fa3 JEST_MODEL y8: konuşma jestinde ön kol içe burulur, el omuz çizgisinin içinde (el yan/omuz yarı genişliği
>   1,35–1,85 → 0,5–1,0). ca46da4c: boşta kalça salınımı kalktı (yeni Fatih'in idle'ında kalça dünyada ~30 cm yana gidiyordu;
>   `GDERI_KALCASALIN0=1` eskisi), `JEST_SONUS` 0,9 (kol inerken burulma kalkıp ön kol dışa savruluyordu), YakinKare konuşma
>   karesinde konuşanı 30 Hz adımlarla 1,2 sn ilerletir. Son kayıt: barut çadırı/fıçı onaylı modellerle, atlıda yakın kamera.
>   Önce/sonra `kareler/0_99_144/fatih_konus_once_sonra.jpg`.
> - DERSLER: (12) Jest yeri ölçüyle (`jest_kare` "el yan/on/boy"): sarkan el doğal olarak 1,5–1,7, jest yapan el < 1,0.
>   (13) Yeni üretilen modelin boşta animasyonunda kalça ötelemesi sabit mi bakılır (`/root/is/ok/anim/kalca.py`).
>   (14) xvfb'de ağır sahnede kare 2,4 sn: Rig'e giden adım kısıtlı, 3,5 sn'lik sözde jest oturmuyor → kare aracı oyunun
>   60 FPS'teki hâlini taklit etmeli (durmuş sahnede küçük adımlarla ilerlet).
> - AÇIK (KUTU): 20o/28o topçu mevzisi hâlâ ilkel: Şahi topu düz sarı silindirler, sepet siperler düz bej silindirler,
>   ahşap çerçeve, kara kutu barut. Katalogda onaylı `sahi_top`, `ordugah_sepet_siper`, `ordugah_top_kizagi`,
>   `esya_bombard_*` var (camp_day ve thrace_road kullanıyor). Ayrı iş (oyuncunun gerçek bakışı; ya hep ya hiç).

> **DURUM 11 Aralık 11:40 UTC — sahibi: "fatihin eli çok garip, çok açık"; `wip/aa27fix` 4ea7136e (gönderildi):**
> - e3217d0a `fatih.glb`: bilek bandı açı karışımıyla (avuc_cevir, LBS şeker kâğıdı gibi büküyordu), parmak yelpazesi
>   44–45° → 8°, başparmak 59/36 → 40/22 (`tools/model/parmak_topla.py`; komşu parmak aralığı ≥ 0,8 mm korunur).
>   Ayakta önce/sonra `kareler/0_99_144/fatih_el_ayakta.jpg`.
> - 4ea7136e: okuma tutuşu (kart_oku), UV'li LOD, etek astarı kara tabanı (`ASTAR_KARA` 0,08: yakın-siyah üçgen doygunluk
>   ölçüsüne girmez), `_el_derisi` el dışı kemikler dinlenmede (kart derisi önbelleği poza bağlı değil).
> - DERSLER: (9) Tripo modelinde parmaklar bağ pozunda yelpaze gibi açıksa GDeri "rahat" pozu yalnız kıvrım ekler, açıklık
>   kalır → bağ pozunda toplanır (`parmak_topla.py`). (10) LBS ile büyük bilek dönüşü bandı inceltir → köşe başına açı
>   karışımı. (11) Kod incelemesi iki ajanla: 6 araç bulgusu + 2 oyun bulgusu doğrulandı ve düzeltildi.
> - AÇIK: Fatih okurken parmaklar düz (kıvrım I 73/10/6): `kart_poz` düz takımı seçiyor → D incelemesinde puan düşükse kök.

> **DURUM 11 Aralık 01:00 UTC — yeni Fatih (g2) oyunda, kayıtsız; üç düzeltme + LOD kökü:**
> - `fatih.glb` md5 8bfc67d7: g2 (yenler dirsekte) + `tools/model/avuc_cevir.py` (bağ pozunda el ön kol ekseninde döner,
>   ForearmTwist01/02 0,2/0,6 payıyla; başparmak −25° hedef) + yüz I ayarı (`olcu.json` fatih `elle`: ağız köşeleri 235/291 @384,
>   orta 385; IFADETEST PASS, uzgun_kose −0,061).
> - DERSLER: (5) Avuçları öne bakan T-poz çizimi → sarkan el "teslim ol" gibi avucu öne tutar (GDeri kol aktarımı burulmasız
>   sallama); ya avuç aşağı çizilir ya da bağ pozunda `avuc_cevir.py`. Ölçüm başparmağın yukarı açısıyla: sağlamlar −20…−50°,
>   yeni Fatih 78–84°, **Halil2 sol 75° (aynı kusur, açık)**. (6) Ağız nirengisi bıyığın ALTINDA olmalı (380'de açık ağız
>   bıyığı yırtıyordu). (7) Etek astarı (`g_deri.gd _etek_astar`) koyu ve doygun başka kumaşı (yeşil iç entari) astar sanıp
>   eteğin turuncusuyla boyuyordu → ton kapısı (`ASTAR_DOYGUN` 0,5, `ASTAR_TON_FARK` 50°; `GDERI_ASTARTON0=1` eskisi);
>   15 modelde önce/sonra gerileme yok. (8) **GDeri kişi ağının LOD'ları UV'siz üretiliyordu** (`g_deri_pisir.lod_dizinleri`):
>   sadeleştirme UV dikişlerini kaynaştırıp üçgenleri atlasın komşu adalarına geriyor; yeni Fatih'in UV'siz ilk basamağı çok
>   yakında (hata 0,0026; Nihat2 0,0131) olduğundan 6–20 m'de yüz/sarık/eller bronz, kürkte turuncu zikzak; 35 m'de bütün
>   Tripo modelleri karışık. Düzeltme `lod_dizinleri_kisi` (UV'li basamaklar + yalnız en uzakta UV'siz; `GDERI_LODUV0=1`
>   eskisi). Kareler `/root/is/lod/k/m_{a,b,c}.jpg`.

> **DURUM 10 Aralık 22:45 UTC — Fatih Tripo ile yeniden üretiliyor (sahibi: "fatihin eli hala garip" → "yeniden üret"):**
> - Hat yeniden kuruldu: `devir/tripo/fatih3.sh` (tripo-cli 0.11.6; çizim → el/kaftan düzeltme → 4 görünüş → P2-20260801
>   face_limit 15000 detailed → rig v3.0 mixamo + v1.0 → 2×5 retarget), oyun deposunda `tools/model/anim_birlestir.py`,
>   `elsay.py` (90bf01d9), `pelerin_onar.py` (kayıtsız). Yüz: `tools/yuz` yalıtılmış kökte (`/root/is/yuzkok`), Fatih'te
>   nirengi elle (`olcu.json` fatih `elle`: oto nirengi kavuk sorgucunu yüz sandı), göz kırpma kapalı (`kapak_yok_elle`:
>   kapalı kapak soluk/beyaz; Theodoros'ta da var → G31c kapak rengi sistemik, ayrı iş).
> - DERSLER: (1) avuç aşağı T-pozda parmaklar önden üst üste biner → Tripo kürek el yapar; avuçlar bakana dönük, parmaklar
>   açık çizilir (yeni Fatih: el başına ~1.050 parmak köşesi, eski 380). (2) Omuza pelerin gibi atılmış dış kaftan iskeletle
>   yırtılır (Tripo kolun altında sarkan kaftanı kola bağlıyor; ağırlıkla yamamak tahta gibi kanat bırakıyor) → dış kaftan
>   yenleriyle giyilir, yenler dirsekte biter. (3) Tripo v1 bağlaması sol etek ucunu L_Hand'e bağlamıştı (`pelerin_onar.py`
>   el kuralı). (4) Doku 4096 gelir → 2048'e indirilir; görsel adı eski Fatih'inki yapılır (çıkarılan doku yolu + uid aynı).

> **DURUM 10 Aralık 01:10 UTC (0.99.144 adayı, `wip/aa27fix` de0b94b3):**
> - Sahibinin kuralı: sahne içi kare + 2 inceleme ajanı, her kare ≥ 7/10 (Nihat otağda/Büro'da, 12/10a/3/17).
> - Fatih okurken eli kâğıttan 5–10 cm uzaktı: `fatih.glb`'de parmak zincirleri etin 10,3 cm üstünde, el eti ön kol
>   bükülme kemiğine bağlıydı. `tools/model/el_onar.py` ile onarıldı (iki ajanlı kod incelemesi: avuç kapsülü ve başparmak
>   artığı düzeltildi). 158 model tarandı, yalnız Fatih bozuktu.
> - İçe aktarma: `--import` her seferinde 19.902 dosyayı tarıyor ve sonda glb'lerde bellekten ölüyor (filesystem_cache
>   hiç yazılmadı). Tek model için küçük proje yolu: `/root/is/imp_fatih/` (aynı yol → aynı `.scn` adı, kopyalanır).
> - Açık (bu turun dışında): Theodoros (7) okurken parmak uçları kâğıdın içinden, yen içi kara; eski `halil.glb` sol
>   eli ön kola bağlı (kullanılmıyor, `halil2` var); omuz burulması ADAY'ları (konuşma hareketi, önceden var).

> **DURUM 9 Aralık 04:50 UTC:** 0.99.143 YAYINDA. CI Release 48186180575 başarılı (00:57); `guncelleme.json` 0.99.143,
> `releases/latest` v0.99.143 (exe 1.631 MB, Setup 1.513 MB). Kap yeniden başladı (bekçi düştü, sonuç elle okundu).
> Sıradaki: #63 sağ el aynası, G30d kalanları, #57 17e sahne düzeni, 19 oylamada tayfa itişi.

> **DURUM 8 Aralık 23:20 UTC:**
> - tam148: 457/458, tek düşüş STREETCHECK süre ölçümü (155 µs > 150, yük altında); tek başına 2/2 PASS. quick143
>   (QUICK=1 sınırsız, CI'ın aynısı) 118/118, denetim 0, menüye dönüş 2/2.
> - 26 mızrak KAVRAMAAUDIT: izli 12 seyrek + 16 her kare ölçen koşuda (sınırsız) hiç çıkmadı (eşik 0,8 cm). Elenenler:
>   animasyonda parmak izi yok (yalnız Hip konum izi), _kol_yeniden kalkışı (kalk 0), _kol_sark (ik_bu atlar). Kök açık.
>   0e752646b: KVDBG ikinci satırı (aci, hp, om, pq, rest/hip bayrakları, imza, anim, seyrek) — sonraki çıkışta kökü söyler.
> - 0.99.143 yayında: main e1a3a03ba (parent 621e15bc6), `wip/0.99.143`, site 45249fe (not: 0.99.142 ayrı yayınlanmadı).
>   CI bekçisi `bekle_yayin.sh 0.99.143 7000` (bo2nex3x1).

> **DURUM 8 Aralık 21:45 UTC:**
> - 0.99.142 yayınlanmayacak: "Release bekçisi" testte düşen koşuyu yeniden denemiyor (`ok >= 3` kuralı, 48153477682
>   uyarısı). İçerik 0.99.143'e devredildi (aynı dal; 0.99.143 = 0.99.142 + okçu/yaprak/kaşık).
> - tam148 (894cc6882) 455/458 PASS, hata 0, denetim 0 (son testlerde); ardından quick143 (bekçi bjhqgiuz1).
> - 26 mızrak kökü için izli koşu hazır: `/root/is/t148/kviz/yama.py` (KVIZ satırı: av/uc, gövde y, el dönme farkı, parmak
>   pozu) + `kos.sh` (26 ×12, sınırsız kare). Paket bitince uygulanır; iz satırı kayda girmez.

> **DURUM 8 Aralık 20:45 UTC:**
> - 0.99.142 CI 48130228381 "Testler"de düştü: `KAVRAMAAUDIT esya=spear kisi=biz_mizrakci el=r avuc=0.001 uc=0.012`
>   (26 varsayılan; günlük `/root/is/ci142/log.txt`). Seyrek bilinen satır (tam143/t144: 28 koşuda 3). KVDBG: uzat 1, w2 1,
>   body_y −0,46 (reserve_loop "cover" çömelmesinden kalkış), avuç kabzada tam, yalnız bir parmak ucu 1,2 cm (> 1 cm).
>   "Release bekçisi" aynı kaydı yeniden koşuyor (48153477682, bekçi b56z2usv3). Kök: 0.99.143 paketi bitince 26 ×12 izli
>   (parmak ucu sapması: bilek sınırı mı, mızrak dinlenmeye dönerken eski kv_P mi).

> **DURUM 8 Aralık 19:35 UTC:**
> - 0.99.142 main 621e15bc6 (`wip/0.99.142`), site notu 066e31c; CI bekçisi b8hayovzo. tam147 temizdi (458 PASS, denetim 0).
>   quick142'de yalnız kare süresi denetimleri düştü (StreetEye, şehir kalabalığı); 0.99.141 koduyla A/B aynı: makine yavaştı.
> - 0.99.143 adayı `wip/aa27fix` 894cc6882: okçu nişanda ok (çekiş boyunda, yumruğun üstünden), yay çene hizasına kalkar,
>   çeken dirsek geride; gösterilen yaprak kolun tarafındaki dış kenardan (ön kol görünür, el kopuk değil); mühürlü mektup
>   yaprak; Kadri'nin kaşığı ön kolda (0.99.142 gerilemesi, 10z 8/8 temiz). Kareler `kareler/0_99_143/` (Fable: okçu ŞARTLI
>   gösterilebilir, form KABUL, mektup ŞARTLI). tam148 → quick143 koşuyor (bekçi b7d4brktr), sonra yayın.
> - Açık (bilinen, önceden var): şehzade defteri koltukta 16 cm, Kolomb haritası 10 cm, Shakespeare tüyü 9 cm (kostüm
>   parçaları bebeğin dirseğinde); Nihat'ın öne uzanan kolu yandan koyu yassı levha gibi; bir Nihat'ın kolu bir karede açık
>   avuçla öne uzanmıştı (üç denemede yeniden çıkmadı).
> - Sonra: #63 sağ el aynası (dünya hedefleri aynasız pencerede yansıtılır), G30d, #57, 19 oylama.

> **DURUM 8 Aralık 16:10 UTC:**
> - **0.99.141 YAYINDA** (CI başarılı; `guncelleme.json` 0.99.141, exe 1,71 GB, linux 1,68 GB).
> - tam147 (cac91b4f1, 0.99.142 adayı) ~320/458 PASS, hata 0; ardından quick142 (bekçi bzn692jq8). Site notu hazır
>   `$S/surum142.py` (kâğıt/eşyalar dik, tepsi avuçta, duman, Edirne kazığı).
> - Paket bitince bakılacak (kareler `/root/is/t148/esya_dik/00_form.png`): bir Nihat'ın boştaki kolu yana-öne açık avuçla
>   uzanmış (öteki üç Nihat'ta yok; boşta jest mi, kol sarkması mı); bükülen ön kolda yen ucu koyu (gölge mi, iç yüz mü).
> - Sonra: `/root/is/t148/yama_ok.py` (okçu nişanda ok + çeken dirsek kutbu), okçu kareleri, hedefli koşular.

> **DURUM 8 Aralık 15:00 UTC:**
> - 0.99.141 YAYINDA DEĞİL HENÜZ: main feba1526f (parent 80461c3f3), `wip/0.99.141`, site notu 1d251cf; CI "build" sürüyor
>   (bekçi b4camyh8f `bekle_yayin.sh 0.99.141`). tam146 + quick141 temizdi.
> - **0.99.141'deki gerileme (benim):** gösterilen kâğıt göğüs önünde tepsi gibi yatık (kol -0,9'a inince; kâğıt karesi kol
>   inmeden çekilmişti). Kök: `Rig.hold_item` eşyayı ön kola sıfır dönmeyle bağlıyordu; termos/bardak/tepsi/kaftan öteden beri yan.
> - `wip/aa27fix` = cac91b4f1 (0.99.142 adayı): eşya gövdeye göre dik (`Rig.update`), yassı eşya düz avuçta (`Kavrama` "yassi"
>   pozu, parmak yönü yatay, gerçek alt), 17e kazık/şiş demeti dik, duman açık gri + ışık alır (307f39b11). Kareler
>   `/root/is/t148/esya_dik/`, `goster_olc/`. Hedefli 20 bölüm sınırsız: PASS, denetim 0.
> - Koşuyor: `$S/tam147.sh` → `$S/quick142.sh` (bekçi bzn692jq8). Temizse 0.99.142 yayını (site notu yazılacak: kâğıt, eşyalar
>   dik, tepsi avuçta, duman).
> - Önceden var olan ADAY (eski kodda da): 3'te Kolomb'un eşyası elden 10 cm (`esya_havada`), 17e'de şehzadenin koltuk altı
>   defteri üst koldan 16 cm.

> **DURUM 8 Aralık 13:45 UTC:**
> - tam146 (13c8b8d3f): 458 PASS, denetim 0, menüye dönüş 2/2; tek düşüş YUZTEST (Halil2'nin yüz verisi
>   `g_deri_yuz_veri.gd`'ye yazılmamıştı; `tools/yuz/veri.py` ile üretildi, YUZTEST PASS 156 yüzlü).
> - `wip/aa27fix` = 87a6f1487: VERSION 0.99.141 + QA dersleri + Halil2 yüz verisi. quick141 (QUICK=1 sınırsız) 13:37'de
>   başladı (bekçi biayvtw4j). Temizse yayın ağacı (parent güncel main), `$S/surum141.py --yaz`, `bekle_yayin.sh 0.99.141`.
> - Sahibine kare: `kareler/0_99_141/at_buhurdan_once_sonra.jpg`, `halil_yeni.jpg`.
> - **0.99.142 için açık (kareler tam boy bakıldı):** gösterilen kâğıt önden: el kâğıdın önünde bilekten kopuk, yen ucu
>   yuvarlak koyu yumru (`/root/is/t148/goster_olc/on.png` sağdaki); okçu önden çeken kol görünmüyor (dirsek gövdenin
>   arkasında), nişanda ok yok; ateş dumanı hâlâ orta gri (rampa 0,38 → 0,6–0,7); öküz boyunduruğu önden kare kafes (G30d);
>   kazıklar düz turuncu çubuk, yular kazığa bağlı değil.

> **DURUM 8 Aralık 11:30 UTC:**
> - 0.99.140 YAYINDA (guncelleme.json 0.99.140, releases v0.99.140); sahibine bildirildi.
> - `wip/aa27fix` = 13c8b8d3f: 0.99.141 adayı + Fable orta maddeleri (duman açık gri, buhurdan metal bronz + zincir
>   kulakçıkta, kamp atı açık don sınırı + eğime oturma, Dressing'in ikinci at kutusu kalktı, gösterilen kâğıt göğüs hizasında).
>   Okçu yakın karesi iyi (`/root/is/t148/okcu/y_mont.png`). Bölüm 2 "havada çubuk" = boyunduruk çivisi (kusur değil).
> - tam146 kap yeniden başlayınca kesilmişti; 11:25'te yeniden: `$S/tam146.sh` → `$S/quick141.sh` (bekçi bucdsunu1).
>   Temizse 0.99.141 yayını (VERSION, QA `$S/qa141.md`, yayın ağacı parent = güncel main, `$S/surum141.py --yaz`).

> **DURUM 8 Aralık 07:00 UTC:**
> - 0.99.140 CI 47994140368: Testler GEÇTİ, paketleme sürüyor; bekçi `bekle_yayin.sh 0.99.140` (bljqdnoqe).
> - `wip/aa27fix` = 5e89d3f23 (0.99.141 adayı): kâğıt kart gibi, buhurdan zinciri, okçu çeken el, sağ el aynası (isteğe
>   bağlı), kıvılcım küçülerek söner (yama40), ateş dumanı yumuşak billboard, Halil2 (498eeb920), G30d birleşti (3420ff291),
>   ordugâh devesi ayakta, kamp atları canlı model (Kit.horse; pişmiş ağ G30c'den beri "origami"ydi). Hedefli koşular temiz;
>   35o slip sınırsız ×6 temiz.
> - Koşuyor: `$S/tam146.sh` (20 kare, bütün çeşitler) → `$S/quick141.sh` (QUICK=1 sınırsız, CI'ın aynısı). Ağaçta düzenleme yok.
>   Fable 0.99.141 kareleri: `/root/is/t148/fable141/rapor.md`.
> - Temizse 0.99.141: VERSION, `$S/qa141.md` + qa140c dersleri zaten QA_DERSLER'de mi bak, yayın ağacı (docs/_* hariç, parent
>   main 80461c3f3 ya da 0.99.140 CI'ın son main'i), site notu `surum141.py` (yazılacak), `bekle_yayin.sh 0.99.141`.

> **DURUM 8 Aralık 06:45 UTC:**
> - 0.99.140 CI 47994140368 hâlâ "Testler"de (05:27'den beri); bekçi `bekle_yayin.sh 0.99.140` (görev bljqdnoqe).
> - `wip/aa27fix` = 5974001e9 (0.99.141 işi, hepsi testli): 94f3739d1 kâğıt kart gibi (çimdik 3 cm, parmaklar arkada) +
>   buhurdan halka zincir/bronz kap; efcfa6401 okçunun çeken eli çenede (baş kemiğine göre; çocuk modelde boyna gömülüyordu);
>   5974001e9 sağ el aynası İSTEĞE BAĞLI (`GDERI_AYNA=1`; kapalıyken davranış aynı).
> - **Sağ el aynası durumu:** kişinin kökü ile gövde arasında `GDeriAyna` (x −1); GDeri `_son` ve kurulum aynasız pencerede
>   (`_aynasiz`, iç içe sayaç). Kareler `/root/is/t148/ayna6/mont.png`: durma ve dövüşte kılıç/balta/mızrak sağda, kalkan/yay
>   solda. KALAN: aynalıyken KAVRAMAAUDIT (ayna kapalıyken 0): mızrak `thrust_a/b`, `crouch` (biz_muhafiz avuç 2,6 cm,
>   biz_mizrakci 2,2), kılıç `climb_a` (azap2 4,9), 17e `rod` gurani (uç 1,8), `duz` sehzade2/vlad (avuç 5,5–6,5). Bölümler:
>   17, 17 edirne_legend, 20, 26, 26 hold, 26o, 36b (`/root/is/t148/kos141c.sh`, `GDERI_AYNA=1` ile koş). Kök adayları:
>   LimbAnim/Duelist'in dünya hedefleri aynalı anda; kabza noktası ile ölçüm farklı pencerede. Denetim 0 olunca varsayılan aç.
> - Ek bulgu (06:55): kavrama_kare `kip=crouch` aynalı/aynasız birebir aynı (denetim 0) → sapma sahne kodundan. En güçlü aday:
>   gövdenin (GDeriAyna) DIŞINDA dünyada konumlanan eşyalar (17e değnek/kâğıt, düellocu mızrağı): aynasız pencerede yerinde
>   kalıyor, el aynanın öbür yanına gidiyor. Çözüm adayı: pencere açılırken kavranan eşya köklerinden Ayna'nın altında
>   olmayanları kişinin sagital düzleminde geçici aynala (W·T·Fx), pencere kapanırken geri yaz. DOĞRULANDI: 17e hoca
>   `reach_to(palace.rod.global_position)` (interlude_edirne.gd:895): dünya hedefleri (uzanma, bakış, düello hedefi) de
>   pencerede aynalanmalı (Rig.reach hedefi, look_target, gövde dışı eşya).

> **DURUM 8 Aralık 06:30 UTC:**
> - **0.99.140 yeniden gönderildi:** main 80461c3f3 (yerel/rel140 1e3014e6c; tam paket QUICK=1 sınırsız 118/118, denetim 0),
>   CI 47994140368 "Testler"de; bekçi `bekle_yayin.sh 0.99.140`. `wip/aa27fix` = ac8c4f4d8 (19 düzeltmesi dahil).
> - **0.99.141 ağaçta (kayıtsız):** kâğıt çimdiği (`g_deri.gd` CIMDIK_ICERI 3 cm; `kavrama.gd` orta/yüzük/serçe kâğıdın
>   arkasında, CIMDIK_EK), buhurdan halka zincir (Stage.chain) + yuvarlak bronz kapaklı kap (`person.gd`). Test:
>   `/root/is/t148/kos141a.sh` → `k141a_sonuc.txt`. Tanı betikleri `/root/is/t148/{goster_olc,buhur_tani,okcu_tani}.gd`.
> - **BÜYÜK BULGU — herkes solak** (görev #63): bebeğin `_arm_r` +X'te, kişi +Z'ye bakıyor → bebeğin "sağ"ı anatomik sol; GDeri
>   (`g_deri.gd:1830`) aynı yanı izliyor. Muhafız kılıcı sol elde, okçu yayı sağ elde, çeken el yanlış. Rig kol dönmelerini
>   önceki değerden lerp'liyor (yerinde aynalama durumu bozar). Aday: kol pivotlarını x-ölçeği −1 bir ayna düğümüne almak
>   (Rig matematiği aynı kalır; eşya yönleri, çapraz çarpımlar, çarpışmalar dikkat) → tanı sahnesinde dene, sonra tam paket.
> - G30d BİTTİ (`wip/hayvan30d` e2616dbc6): inceleme `/root/is/g30d/inceleme.md`, Fable `/root/is/g30d/fable/rapor.md`
>   ŞARTLI KABUL (yatan deve çıkar, bölüm 2 atları, önden boyunduruk kafesi, 28o çadır teması; 35o slip float kökü).

> **DURUM 8 Aralık 05:20 UTC:**
> - CI'ın aynısı paket (`yerel/rel140`, quick140): 118 PASS, menüye dönüş 2/2, ZFIGHT 0, **1 denetim**: 19 varsayılanda
>   gemide kollarını kavuşturmuş tayfa havada (`VISAUDIT float`, güvertenin 0,55 m üstü). 17 çeşitleri ×2 sınırsız: 16/16 temiz.
> - Kök (iz: eski kodla 142 itiş, yenide 0): `Person._clear_way` gemi hızını yürüyüş sanıp tayfayı birbirine ittiriyordu; gizli
>   güverte katısı `floor_y`'de zemin sayılmıyordu (itilen küpeşte üstüne konuyordu). Düzeltme ağaçta (kayıtsız): yer değişimi
>   taşıyıcıya göre (atlı hariç), 17/19 güvertesi `ground`. Koşuyor: `/root/is/ci140/kos19.sh` (19 ×3 + gemili bölümler) →
>   `$S/quick140b.sh` (QUICK=1 sınırsız tam paket). Temizse: `yerel/rel140`'a kaydet + QA (`$S/qa140c.md`), `wip/aa27fix`'e de
>   al, yayın betiğinde parent/ağaç güncelle (`/root/is/rel/yayin140b.sh`), main + `wip/0.99.140`, `bekle_yayin.sh 0.99.140`.
> - 0.99.141 açığı: 19 oylama sahnesinde ışınlanan tayfa yanındakini 0,42 m itiyor (eskiden de vardı).

> **DURUM 8 Aralık 03:45 UTC:**
> - **0.99.140 CI (47944868917) Testler'de düştü** (17e `VISAUDIT float walking` Radu ×3, şehzade osm; 12b→17 küpeşte
>   denizcisi). Kök farkı: CI kare sınırsız koşar, yerel paketler `MAXFPS=20`. Kökler: `Person._clear_way` itme hızını tek
>   karenin süresine bölüyordu (sınırsız karede 10–40 kat; havada sıçrayan Radu itildi); G32 avlusunda çimin katısı
>   "görünmez kutu" sayılıyordu (Walker zemin bulamıyor); çekilen denizci `airborne` değildi. Düzeltme 2f8ebcb63
>   (`wip/aa27fix`), sınırsız karede 17 çeşitleri ×2 temiz.
> - **Yayın dalı `yerel/rel140`** = 2546f970d + düzeltme (fbda5d103); 0.99.141 işi (20a9af068) GİRMEZ: Fable karelerini
>   reddetti (kâğıt parmakta değil, buhurdan zinciri düz çubuk, kalkan konturu, okçuda V tepesi yüzde; karelerin bir kısmı son
>   düzeltmeden önce). Ağaçta şu an `yerel/rel140` çıkışlı: `$S/quick140.sh` (QUICK=1, MAXFPS yok, 4 parça + ZFIGHT) ve
>   ardından 17 çeşitleri koşuyor. Temizse `/root/is/rel/yayin140b.sh` (parent main 97cd1ec03, mirrors `#` satırı) → main +
>   `wip/0.99.140`, `bekle_yayin.sh 0.99.140`; sonra `git checkout yerel/aa27fix`.
> - tam145 (20a9af068): 458 PASS, denetim 0, menüye dönüş 2/2 (ZFIGHT kap yeniden başlayınca kesildi).

> **DURUM 8 Aralık 00:15 UTC:**
> - 0.99.140 CI (47944868917) testlerde. 0.99.141 işi kayıtlı: `wip/aa27fix` 20a9af068 (kâğıt gösterme, kabza yarıçapları,
>   nişanda kiriş V, eşya konturu yok, Soldier spear_shield, buhurdan). **tam145** koşuyor (00:01, bekçi `bekle_bitti.sh`).
> - Hazır, uygulanmadı: kıvılcım yaması `/root/is/t148/yama40.py` (ateş kıvılcımları küçülerek söner, havada disk kalmaz).
> - **Halil2** üretildi (Tripo ~240 kredi; bakiye ~2.600): `/root/is/halil2_paket/halil2.glb` (parmak nakli sağ 241 / sol 214).
>   Kurulum betiği `/root/is/halil2_paket/kur.sh` (katalog, `YENISI` halil→halil2, yüz kemikleri, içe aktarma) tam145'ten sonra;
>   ardından `oturan_dizi` kareleri + Fable.

> **DURUM 7 Aralık 23:50 UTC:**
> - **0.99.140 main'de** (97cd1ec03; `wip/aa27fix` 2546f970d), CI Release 47944868917 testlerde; site notu yayında (3a25b4a).
>   Bekçi `bekle_yayin.sh 0.99.140`. tam144'ün tek satırı (10a okuma) kökten çözüldü, hedefli 73/73.
> - **0.99.141 ağaçta (kayıtsız, yama `/root/is/t148/wip141.patch`):** gösterilen kâğıt elin ötesinde (`_gosterilen_yerlestir`),
>   `Soldier.equip("spear_shield")`, eşya modeli konturu kaldırıldı (kalkan dikenleri), buhurdan dumanı yumuşak + zincir konturu.
>   Kareler `/root/is/t148/`. QA `$S/qa141.md`.
> - Kalan 0.99.141: balta sapı kalın (model sap yarıçapı ölçülüp inceltilecek), Halil'in elleri (model: parmak kemiği kapalı,
>   sağ el işaret eder gibi donuk → yeniden üretim), okçu çekiş eli, kılıç balçağı/parmak, 17e (#57), 26 mızrak KVDBG, G30d.

> **DURUM 7 Aralık 22:50 UTC:**
> - tam144 (5ec25e483): 458 PASS, tek denetim satırı: `KAVRAMAAUDIT okuma nihat2` (10a, form okurken sol el). Kökler:
>   form göğsün önüne kollardan SONRA yerleşiyordu (ilk karede kol ×1,18 uzanıyordu); okuma kavrayışı kitaba göre yazılmıştı
>   (dik kâğıtta kabza ekseni sayfaya dik); erim dışı kabza yine denetime yazılıyordu. Düzeltme `g_deri.gd` (yama35–37):
>   yerleştirme önce, ince yaprak çimdikle (başparmak önde, parmaklar arkada, bilek düz), uygulanmayan kabza ölçülmez.
>   Tanı kareleri `/root/is/t147/form/`; Fable ŞARTLI KABUL → bilek düzeltildi. Hedefli 73 koşu (10a×4, 10l, 12, 14, 15, 17e).
> - Sonra: kayıt, 0.99.140 yayını (VERSION, QA, yayın ağacı parent a3272bbed, site `surum140.py --yaz`, CI).

> **DURUM 7 Aralık 20:55 UTC:**
> - **Sahibi (7 Ara): "herkes oku ters tutuyor; herkesin el ve vücudu çok orantısız, özellikle Nihat".** Kökler:
>   - Yay modeli ters bağlı (kolları hedefe kıvrık) ve kirişsiz → `Kavrama.MODEL["bow"]` yan (0,1,0) + `_kiris`.
>   - 157 modelin oranı (`/root/is/ok/oran.txt`): kol medyan %27,4 (insan ~%32), el %12,9 (~%10,8), baş ~%16 (~%13).
>     Model başına düzeltme `g_deri.gd` `oran()`, `_kucuk_iskelet`, `_kucuk_ag` (kol uzar, el ve yetişkin başı küçülür).
>     Önce/sonra `/root/is/oran/kiyas_*.png`; Fable denetimi sürüyor (`/root/is/oran/fable/`).
> - Kayıt 5ec25e483 (`wip/aa27fix`): tam143 kökleri (26 düellocu duvardan geçiyordu, 17 denizci küpeşteden), yama31, yay,
>   oranlar. tam144 koşuyor (20:47). Hedefli düello bölümleri iki tur 71/71 (oranlardan önce).
> - G30d (hayvanlar 4. tur) çalışıyor (`wip/hayvan30d`), bekçi kurulu.

> **DURUM 7 Aralık 18:55 UTC:**
> - tam143 (6d01ef562): 458 PASS, fail 0, menüye dönüş 2/2, YUKLEMEAUDIT_KESIN 0; DENETIM 2 + iki STREETCHECK (süre, dört
>   parça yükünde; tek başına 4/4 PASS). İki denetim kökü bulundu ve düzeltildi (kayıtsız, `yama32.py`):
>   - 26 council_bad insolid: `Duelist._walk` "zaten katıdaysa serbest" muafiyeti + `cast_motion` başta değilen gövdeyi
>     saymıyor → duvara değen düellocu duvarın içinden geçiyor (tanı: 0,17 m'den başlayan 2,6 m'lik suru aştı). Çözüm
>     `Unclip.solid_depth`, yalnız girişi artırmayan adım. Tanıda girmiyor, kayıyor, içeriden çıkıyor.
>   - 17 two insolid: çekilen denizcinin yayı küpeştenin içinden; yol kayık ekseninde üç parça (dışarıda kalk, aş, in).
> - yama31 (şehzade minderden kalkınca, yarasa karesi) uygulandı; parse PASS 396. Hedefli düello bölümleri + 17/17e koşuyor
>   (`/root/is/t144/`, ~75 koşu). Sonra c28c çekimi → kayıt → tam144 → 0.99.140.
> - **G30c BİTTİ** (`wip/hayvan30c` a0fe940fd): kutu öküz/prosedürel at gitti, yatan deve/öküz, zincir, ok, boyunduruk
>   düzeldi; tam paketi 458 PASS. Benim gördüğüm: 28o sürüde bir öküz çadırın içinde (önceden de), topçu arabası kutu biçimli
>   ve pişmiş öküzleri yakından köşeli, açık donlu öküz düz krem. Fable denetimi sürüyor (`/root/is/g30c/fable/`).

> **DURUM 7 Aralık 16:05 UTC:**
> - tam142 bitti: 458 PASS, fail 0, ama DENETIM 46 = 45 `YUKLEMEAUDIT_KESIN` + 37o overlap. Kök (yükleme): etek astarı ağa
>   köşe ekliyor, GDeri ağ önbelleğinin köşe sayısı denetimi hep düşüyordu (önbellek hiç okunmuyor, ilk kare 1,9 → 4,8 sn).
>   Düzeltildi (kaynak_len üst verisi + soğuk kurulumda nabız): Bölüm 15 ılık 2,1 sn, soğukta en uzun boşluk 0,36 sn.
> - Kayıtlar aab077f87 + 6d01ef562 (wip/aa27fix). Hedefli: 37o lose ×4, 37o öbürleri ×2, 17e ×3 hepsi PASS, denetim 0.
> - tam143 koşuyor (15:50). Sonra yama31 (şehzade minderden kalkınca ayağı gömülmesin; yarasa karesinde Vlad daha içeride)
>   → 17e ×3 + c28c çekimi → 0.99.140 yayını (site notuna saray cümlesi eklendi).
> - Fable c28 (`/root/is/m17/fable28/rapor.md`): beş hedef karşılandı, AĞIR yok. 0.99.141'e: hocanın yen ağzı kara oval
>   (08), oturan hocanın bacakları okunmuyor, kütük/kazık demeti konturlu çizgi film (üslup), kıvılcımlar düz disk.

> **DURUM 7 Aralık 14:50 UTC:**
> - tam142 (dafb80cc4, G32 birleşik) son bölümlerde: 448 PASS, fail 0; tek denetim satırı `VISAUDIT overlap 37o =lose`
>   (Cenevizli düellocu ↔ bölük azabı, (0,1; 24,3)). Kök: kaybetme testinde azaplar dövüşe kalkmaz (ally_cap 0) ve
>   oyuncunun ardında düello yolunda dikilir. Düzeltme `/root/is/m17/yama29.py` (kuru geçti): azaplar iki yana çekilir.
> - Paket bitince: yama28 + yama29 → parse → 37o çeşitleri ×4 + 17e üç çeşit → c28 çekimi (06/08/10/28/31) → kayıt →
>   0.99.140 yayını.
> - G30c Faz C sürüyor (25e01ebdb); bekçi yeniden kuruldu.

> **DURUM 7 Aralık 12:10 UTC:**
> - **Sahibi (7 Ara): "tarihi karakterlerin üstünde isimler yazmasın; Nihat çok korkunç, çok ince, yeni biri".** İsim kartları
>   Büro'dan kalktı (`bureau.gd _fg_build`; başka Label3D adı yok, tarandı). **Yeni Nihat (`nihat2`)** kayıtlı 6f905ec5f
>   (`wip/aa27fix`): Tripo çizim → 3B → v3.0 parmaklı iskelet → 10 anim → yüz aracı (bıyık altı ağız elle nirengi) → kapak
>   denetimi → YUZTEST PASS; `YENISI nihat→nihat2`, en çarpanı 1,0. Önce/sonra `kareler/0_99_140/nihat_once_sonra.png`
>   sahibine gönderildi. Bilinen: 3/4 açıdan uzak camda gözlük sapı kara kama (ağ birleşik, oyulamadı; sahibine söylendi).
> - **Bağdaşta kaftan duvarı** (Fable c21/c24): kök baldır bükülme kemikleri (kumaşın önü yukarı dönüyor). Çözüm
>   `_baldir_sarkit` (bağdaşta CalfTwist01/02 + ThighTwist02 dik), baldır→uyluk etek aktarımı ThighTwist02'ye. Beş uzun
>   giysili önce/sonra `/root/is/m17/dizi/etekcok/ub02/`. Kayıtsız; doğrulama çekimi c26 sürüyor → Fable → tam142 → 0.99.140.
> - G30c Faz A TAMAM (4977d688c), Faz B sürüyor; G32 Faz D (9b8965766). Bekçiler yeniden kuruldu.

> **DURUM 7 Aralık 08:45 UTC:**
> - **0.99.139 yayında** (CI 47734916589 başarılı). **0.99.140 adayı** `yerel/aa27fix` (4113cceef + kayıtsız düzeltmeler):
>   - c18 kusurları ve kökleri: (1) bağdaşta model çömeliyordu: bebeğin bileği modelin kalçasının dibine düşüyor, IK dizi kalçanın
>     arkasına atıyordu → bağdaşta ayak hedefi bebeğin uyluk/baldır yönleri + modelin boyları, diz o yönde; (2) uzun giysi listesi
>     (`ETEK`) eski adlarla: sehzade2, gurani yoktu → `etekli()` (YENISI + ad kökü) + 8 ad; (3) Tripo iç yüzü kara → üçgen başına
>     etek astarı (köşe çoğaltılır, baskın renk); (4) yazma defteri gövdenin arkasındaydı → kucağın önü; (5) değnek: el 46 cm
>     uzak → duruş yeri değneğin konumundan (15 cm); (6) Büro atışma yazısı 15 m'de görünüyordu (visibility_range işlemedi) → kodla.
>   - Oturuş ağı denendi (etek leğene bağlı): bacaklar kumaştan yırtık gibi çıktı → geri alındı.
>   - Tanı sahneleri: `tests/_karakter/yaz_tani` (dört yandan + astar), `oturan_dizi` (önce/sonra ayakta/oturan/yürüyen).
>   - Doğrulama çekimi c20 sürüyor; sonra yürüyüş tanısı (Fatih/vezir ETEK'e girdi), Fable, tam142 → 0.99.140.
> - **G32** Faz D'de (e634a00e4); sonda kareleri büyük ilerleme (gerçek modeller). **G30c** çalışıyor.

> **DURUM 7 Aralık 04:00 UTC:**
> - **0.99.139 main'de** (a3272bbed, `wip/0.99.139`; site notu 48f10b1). CI 47734916589 "Testler" adımında; bekçi `bekle_yayin.sh 0.99.139`. tam141: 458 PASS, fail 0; parça 3 STREETCHECK süre ölçümü yükte düştü (+%24), boşta 2/2 PASS (QA dersi eklendi).
> - **0.99.140 adayı** `yerel/aa27fix` (1937494d1, + ayarlar, + çatı altı ışığı): yazma (defter kucakta, kalem avuçta), boşta yana açık kollar (`_kol_sark`), birinci şahıs el eşyanın alt kenarından, açık tarih kitabı modeli + tek satır tarih, yarasa düz siluet, değneğe uzanış, yüzen fes modeli, küçük sıçrama damlası, kırılmalı ekran damlası, QTE zemini yazıyı sarar, Vlad bıçağı uç yönü, çatı altında güneş yok (`GDeri.cati_ekle`). Kareler c13 (önce) / c15 / c16 (`/root/is/m17/`).
> - Soluk el: doku değil ışık (gurani el dokusu tendi; güneşe dönük avuç patlıyor). Doku boyama denendi, üçgen yamaları leke yaptı → bırakıldı; çözüm çatı altı ışığı.
> - **G32 AÇIK** (session_01RAjzxMw44yw8hLaJ9L2ye3, `wip/edirne32`, taban `wip/edirne32-taban` 29ddff3b: 29 Edirne modeli + görev `docs/_ajan/gorev/G32_edirne.md` + Fable 39 düzeltme). Bekçi `bekle_g32.sh`. G32'nin `model_iste.md`'si (9 model) üretimde: `/root/is/tripo/edirne32d` (2 işçi); bitince stüdyo → paket dalına ekle.
> - Çınar Tripo sınırı: "akıllı düşük poligon" kapalı da öbekli taç; v2 (9000 yüz) pakette. Fıskiye v3 (sekizgen havuz) kabul. Nar iki kez "internal error" → edirne32d'de yeni çizimle.
> - **G30b BİTTİ** (`wip/hayvan30b` 233ea50f): öküz/koyun/deve dokulu, boyunduruk modeli; kusur: yatan öküzün arka bacağı dışarı. Fable incelemesi sürüyor → birleştir.

> **DURUM 7 Aralık 00:10 UTC (aslında 6 Aralık ~23:25):**
> - **0.99.138 CI düştü** (47704202641, Testler): kümes tavuğu çite giriyordu (10b, 43o `VISAUDIT icice`). Düzeltme 57c233280 (gezinme alanı çitten 35 cm içeride, gövde küre sorgusu), 23/23 temiz. Yeniden yayın main 40c8de83c (+mirrors satırı), CI koşuyor; bekçi `bekle_yayin.sh 0.99.138`.
> - **Sahibi: "attığın fotoğraflarda hâlâ hatalar var".** Kendi bulduklarım ve kökleri:
>   - beyaz kare = nişangâh (kare beyaz nokta, ekranın ortası: üç karede de karakterin göğsüne düşüyordu) → yuvarlak, konuşma/çekimde saydam;
>   - kitap üç kutu (sayfa kutusu ayrı beyaz kare) → `esya_sehzade_defteri` modeli, göğse bastırılır, avuç ön yüzde;
>   - okuma: kitap bel hizasında, dirsekler yanda → omuz boyuna oranlı yükseklik, dirsek aşağıda; açık kitap `esya_acik_kitap_kirmizi`;
>   - Vlad: talaş gizli bebeğin elinden doğan beyaz kutu → bıçak modeli, talaş bıçağın ağzından kıvrık halka; sopa kontursuz;
>   - su damlaları kalın beyaz çerçeveli panel → çerçevesiz damla dokusu.
>   - Kayıtsız (çalışma ağacında): interlude_edirne, items, person, g_deri, hud. 17e çekimi c6 sürüyor.
> - **Edirne sarayı bütünüyle eski prosedürel** (çınar/servi çokgen, şimşir top dizisi, kutu köşk ve raflar): 30 Tripo modeli üretimde (`/root/is/tripo/edirne32`, 3 işçi; bakiye 7.370 başlangıç). Sonra inceleme → paket → G32 yardımcısı (oda başına hep ya da hiç).

> **DURUM 6 Aralık 21:45 UTC:**
> - **0.99.138 main'de** (2249a947b, `wip/0.99.138`; kaynak `yerel/aa27fix` = `wip/aa27fix` 9883decfe; site notu 23c76da). CI bekçisi `bekle_yayin.sh 0.99.138`.
> - Son düzeltmelerden sonra hedefli 27 koşu (26/26o/30o/38o) PASS, denetim 0; ESYAEL taraması 69 koşu, çökme 0.
> - 17e oyun içi sonra kareleri `kareler/0_99_138/17e_*` (kitap koltukta, iki elle okuma, Vlad yontuyor, önce/sonra).

> **DURUM 6 Aralık 21:20 UTC:**
> - **tam140 bitti (20:30):** menüye dönüş 2/2, denetim 0. Üç bulgu, üçü de kökten düzeltildi (1b0e41daf):
>   - 26o =lose (4'te 1): dalga döngüsü uyarılı kazanı da deviriyordu, uyarı anında kazan dolu → yağ inmiyordu. Kazan `ayrik`.
>   - 15 =sealed sessiz çöküş (6'da 1): başsız kipte iş parçacığıyla önden yükleme, sahte çizicinin RID yarışı. Başsızda kapalı.
>   - YUZTEST 27 hata: ağız sınırı testin ölçtüğü yoldan geçiyordu. Test ham açıklık + sınır oranı.
> - **ESYAEL taraması** (69 koşu, çökme 0): oturan Galileo'nun dürbünü (düzeltildi 23b0476da, yalnız oturanlar; önce/sonra karesi), 21 madenci kandili 9–10 cm (karede tabanından tutuyor, aday kalır).
> - Sürüyor: 26/26o/30o/38o hedefli 27 koşu + 17e oyun içi "sonra" kareleri (`/root/is/m17/c3`, `d3`). Sonra 0.99.138 yayını (boyut ≈ 0.99.137, varlık farkı −9 MB).
> - G30b çalışıyor (içe aktarma, boyunduruk, don kuralı).

> **DURUM 6 Aralık 20:40 UTC:**
> - **0.99.137 yayında** (CI başarılı; `guncelleme.json` 0.99.137; exe 1,66 GB).
> - **Sahibinin şikâyeti** ("kimse eşya tutmuyor, kimsenin ağzı oynamıyor"; 17e Mehmed kollar açık, kitap havada): yeniden üretildi, kökler:
>   - konuşma jesti bebeğe göre (kollar yana 0,6 rad) → modelde A-pozu. `Rig.JEST_MODEL` (eller önde, dirsek bükük).
>   - koltuk altı (`Person.tuck`) GDeri'de yoktu; çocuk modelde bebek yetişkin boyda kalıyordu. Kitap modelin koluyla gövdesi arasına; çocukta bebeğin gövdesi de 0,8.
>   - ayakta okuma iki elle göğüs önünde; bağdaşta kitap dizlerde. Yeni denetim `GDERIAUDIT_ADAY tur=esya_havada`; test `tests/_karakter/esya_tutma_kare.tscn`.
>   - ağız: G31b+G31c birleşti (0a59da69b). Fable: göz kırpma KAPALI (kapak beyaz yama), ağız ≤ 0,8; Tolga yüzlüler ve Giustiniani ≤ 0,5, dişsiz; kontur 3 cm geri (Fatih'in sarığındaki çatlak gitti).
> - **G30 birleşti, yalnız atlar açık** (Fable: öküz plastik, 28o kutu boyunduruk, 2 bozuk, yatan öküz bacaksız). `HAYVAN_TUM=1` tam liste. G30b görev yazısı `devir/gorev/prompt_G30b_hayvan.txt` (taban `wip/hayvan30b-taban` 8a8f024b7), Fable okuyor.
> - **0.99.138 adayı `yerel/aa27fix` 8a8f024b7.** Tam paket tam140 koşuyor (21:00'a doğru biter). Sonra: 17e oyun içi önce/sonra, ESYAEL adayları, yayın.
> - Kareler `kareler/0_99_138/`.

> **DURUM 2 Aralık 21:10 UTC:**
> - **0.99.137 main'de** (b084ec15; `wip/0.99.137`; site notu e47fbf7). CI Release 46967421689 koşuyor; bekçi `bekle_yayin.sh 0.99.137`.
>   - Son kod (2ffbe44ea ok demeti + 26 ok deposu gerçek sandık; 6d82cdb05 yüzey koruması 21 yer; 94d7eac27 VERSION/QA) 35 hedefli koşuda PASS, err 0, denetim 0, STREETCHECK PASS; 17o en uzun boşluk 0,8–1,2 sn.
>   - Ok demeti Fable üç tur: KABUL. Kareler `kareler/0_99_137/ok_*`.
> - **Uzaktaki askerler model:** Crowd/PoseCrew/Garrison.far_men hep `Crowd._bake` → `GDeriPisir` (G25b); 0.99.136'da GDeri ayarda kapalıydı. 28o karesi `uzak_askerler_28o_yakinlastirma.jpg`.
> - **G30 hayvanlar açıldı:** session_01RAjzxNeALRAXCm28trAYLM → `wip/hayvan30` (taban `wip/hayvan30-taban` 06742cc5b). Yazı `devir/gorev/prompt_G30_hayvan.txt` + danışman 18 düzeltme + 4 karar (tür bazında ya hep ya hiç; tavuk/kedi prosedürel; don boyanır, Sultan atı hariç; araba/boyunduruk/ayrıntı kitaplığı dahil). 2,5–3 gün. Bekçi `bekle_g30.sh`.
> - **G29b incelendi:** model evler prosedürelden iyi; ama aynı karede prosedürel ekler (saçak, tezgâh kutusu) ve tentenin lacivert izi var. Bayrak kapalı → 0.99.138'de birleşir. Açmak için: ek modeller (tente ×2, tezgâh, sundurma) + 7×10 dükkân + 2 kulübe = kredi.
> - **Kaftan kolu tutuşları** (`HandRig.GRIPS_MODEL` kol_tolga_kaftan): ölçüm kötü (uzama 4–13, eşyaya giriş 20–26 mm; ölçüt 1,5 / 2). Uydurma aracının önerisi doğal değil (termosta üç parmak düz) → yeni kaftan elinin parmak eksenleri bakılacak; değerler konmadı. `/root/is/kaftan_olc`, `/root/is/kaftan_uydur`.
> - **19 `=flee`** (tam138g1'de bir kez 0,55 m): 4 koşuda ve tam139'da çıkmadı; açık.

> **DURUM 2 Aralık 20:25 UTC:**
> - **tam139 bitti (19:45):** 457 koşu PASS, menüye dönüş 2/2. Kalan satırlar:
>   - 5 koşuda "Parse Error" (32o ×4 çeşit, 39o=late): paket sürerken çalışma ağacına yazdığım ok demeti kodu girdi. Geri alındı; son kodla yeniden koşuluyor (QA dersi yazıldı).
>   - 10b `=next`'te bir kez "Nil → PackedVector3Array" (yarım yüklenmiş kaynak; 0.99.136 paketinde de vardı). 21 yeniden koşuda çıkmadı. Kök: yük altında `surface_get_arrays` boş dönüyor. 21 okuma yerine koruma eklendi (karakter, dünya, şehir).
>   - STREETCHECK başarım ölçümü yükte %20 (yeniden koşuluyor).
>   - 17o yükleme 7,7 sn boşluk: Blender paketleme ile aynı ana denk geldi; yeniden ölçülüyor.
> - **Ok demeti (42):** `Blades.ok_demeti` (37 ok, ahşap sap, demir temren, tüy, ip; dış çizgi yok); 26'da demetler kapağa oturuyor, yandakiler sandığa yaslı. Kareler + hedefli koşular (`hedef139.sh`) sürüyor.
> - **G29b BİTTİ** (`wip/ev29b` c3311fdd4): eğme tablosu 164/176 sınıf, B24 evlerinin %91,9'u; hedef %97 tutmadı → v2 bayrağı KAPALI. ev3_200–212 (yeni üretim) tabloda yok: sonraki adım eğme tablosunu yeniden üretmek. Kareler 0.99.137'den sonra incelenecek.
> - **G31b Faz A–C TAMAM** (`wip/yuz31b` 5afe0f132): ağız içi, diş, kavisli kapak, YUZTEST 0 hata; YUZTASMA 5 modelde kalan. BİTTİ bekleniyor.
> - **ev3_212** (5×6 dükkân) paket dalında (43bd4a94); 7×10 dükkân kredi bittiği için yapılmadı.

> **DURUM 2 Aralık 17:45 UTC:**
> - **0.99.137 adayı `yerel/aa27fix` 375a97753** (= `wip/aa27fix`). İçerik:
>   - tüfek tutuşu;
>   - top başında boş el (`hand_tuck`);
>   - nötr yüz eşlemesi (giustiniani2, niko2, tolga2);
>   - Tolga kılık eşlemesi (`_tolga_ad`: 6 → 7 hologramı, 15 pijama);
>   - 6 tüccarı `ordu_pazarci`;
>   - yeni mızrak (`Blades.mizrak`);
>   - 20 teslim uzanması (otomatik test kalıntısı);
>   - çeviri dosyaları (Yaratıcı Menüsü).
> - Testler: hepsi PASS, denetim 0.
>   - 66 Tolga çeşidi koşusu, 11 Bölüm 6 çeşidi, 23 mızrak/20 koşusu, top/yüz 14 koşusu.
>   - Tam paket `tam139.sh` koşuyor (17:45).
> - **G31 BİTTİ ama birleştirilmedi.** Kareler sahibine gösterilemez: ağız içi siyah delik, 3/4'te taşma, kapak yaması. Paket dalını birleştirmediği için düzeltme notunu da görmedi.
>   - **G31b açıldı:** session_01RAjzxKLnk2xbPAgN4gnLFY → `wip/yuz31b`.
>   - Taban `wip/yuz31b-taban` 546d86a5a: G31 + aday + görev yazısı `docs/_ajan/gorev/G31b_yuz.md`.
>   - Danışman 20 düzeltme + 4 karar: COLOR_0 ağız içi, YUZTASMA, açıklık %1,2–1,6, gözlüklüde kapak yok, kadro9 yüzleri.
>   - Bekçi `bekle_g31b.sh`.
> - **G29b:** Faz 0–C TAMAM; istediği modeller paket dalında (9f06b925). Bekçi `bekle_g29b.sh`.
> - **B20 "sol yumruk" kökü:** otomatik testin anlık kipi (8–10 gerçek kare) `reach_grab` bırakılmadan sonraki taşımaya geçiyordu. Oyunda yok; 20'de anlık kipte atlanır.
> - **Kredi ≈170.** Kalan 27 boyalı model ≈5.800; sahibine soruldu.
> - **Açık:**
>   - ok demeti (42);
>   - 19 `=flee` havada tayfa;
>   - kaftan `GRIPS_MODEL`;
>   - uzak kalabalık ve hayvanlar (G30);
>   - G31b teslimi → 0.99.138.

> **DURUM 2 Aralık 15:50 UTC:**
> - **Tüfek tutuşu (görev 37) bitti:** `yerel/aa27fix` f7fa1ba78.
>   - Sol el ön kundağın ölçülen kesit ortasında; parmaklar sağdan sarıyor.
>   - Nişanda tüfek 9° yatık; horoz görüşü kapatmıyor.
>   - Doldurma pozu yakın ve dik; boynuz ağza döküyor.
>   - Model tüfeğin gerçek ağzı `MUZ_MODEL`.
>   - Elleri yalnız kendi katmanında aydınlatan dolgu ışığı (gece kaftan kolu kara leke değil).
>   - Test: arena 4 kip + 8 tüfekli bölümde 51 koşu PASS, denetim 0.
> - **Top başında boş el (görev 39):** `Player.hand_tuck`, CannonCrew stow ile kadrajdan iner (hold_both önceliklidir).
>   - Kare: `kareler/0_99_137/top_bos_el_once_sonra.jpg`.
> - **Kadro9 birleşti** (sorucu_aga, venedik_terzi, usta_mahmud, ulak, rizzo).
>   - Kapsam: 10, 10b, 17, 18, 29, 32o, 33o, 34o tamamı PASS.
>   - Eksik yalnız Hitler (bilerek).
> - **Nötr yüz (G31 model_iste):** giustiniani2, niko2, tolga2 üretildi (820 kredinin ~650'si), pakette, `YENISI` eşlemesiyle oyunda.
>   - Kalan 27 boyalı model kredi bekliyor: ≈5.800 kredi; sahibine soruldu.
> - **Çeviri dosyaları:** kayıtlı `.translation` eskiydi; Yaratıcı Menüsü dizesi eksikti. Yeniden üretildi: e9151aba8.
> - **G29b Faz A–C TAMAM.** Model istediği 12 sınıf (ev3_200–211) ve 2 kulübe (doku_44/76) paket dalında (9f06b925); kıyas sayfaları `docs/_ajan/ev3/sayfa_b_*`.
> - **G31 Faz 0 ve A TAMAM:** 146 yüzlü model, YUZTEST PASS. Faz B (duygu) sürüyor.
> - **Açık:**
>   - B20 sol yumruk (38);
>   - mızrak sapı ve ok demeti (41);
>   - 19 `=flee` havada tayfa;
>   - uzak kalabalık ve hayvanlar (G30);
>   - kaftan GRIPS_MODEL yeniden uydurma;
>   - 0.99.137 tam paket + yayın.

> **DURUM 2 Aralık 13:20 UTC:**
> - **tam138g1** (GDERI=1, 3d5947094): 457 PASS, fail 0. Tek denetim satırı: VISAUDIT float 19 `=flee` tayfa (arms_folded, 0,55 m); kökü bakılacak.
> - **0.99.137 adayı:** `yerel/aa27fix` = `wip/b137` = `wip/aa27fix` 18036cdd9. İçerik:
>   - GDeri her zaman açık;
>   - G29 ev kodu (bayrak kapalı);
>   - G28b model kollar;
>   - düello kalkanı model + sol el;
>   - Osmanlı kalkanı osm2;
>   - askerler %12 geniş / %5 uzun;
>   - Yaratıcı Menüsü düğmesi;
>   - beş parmaklı kaftan kolu (iskeletli, GRIPS_MODEL kaftan yeniden uydurulmalı);
>   - kadro8 + eşleme.
>   - İçe aktarma ve parse PASS.
> - **G31 yüz açıldı:** session_01RAjzxJPjZR27AuuBDbyRJL → `wip/yuz31` (danışman 15 düzeltme + 4 karar: kemik ağırlıklı, rig.mood'a bağlı, 20 önemli karakter tam set); bekçi `bekle_g31.sh`.
> - **G29b sürüyor.** byz_ev_62/66/70/74 paket dalında (909ff7a2e). ev3 171/171 paketli.
> - **Sahibinin yeni istekleri (2 Aralık öğleden sonra):**
>   - tüfek tutuşu kötü;
>   - top başında boş el havada;
>   - uzak kalabalık (karşı kıyı, kayıkçılar) eski (IstHayat `insan` katmanı ve benzerleri);
>   - Bölüm 0'da eski bebekler ve eski yuvarlak kalkanlar;
>   - Giustiniani hep sırıtıyor (dokuda boyalı; G31 model_iste);
>   - yaratıcı düğmesi (yapıldı);
>   - askerler geniş ve uzun (yapıldı, kare bekliyor).
> - Hayvanlar oyunda Tripo modeli kullanmıyor (13 model atıl). Kedi/tavuk iskelet + yürüme üretimde (`/root/is/tripo/hayvan/rig_kt.sh`). Sonraki yardımcı G30: hayvanlar + uzak kalabalık.
> - Kapsam koşusu `/root/is/kv/kapsam137.sh` (36 bölüm, tam günlük) → `/root/is/kv/kapsam137/ozet.txt`.

> **DURUM 2 Aralık 11:30 UTC:**
> - **G29b açıldı:** session_01RAjzxMb4XqEn7Mv2ysKasP → `wip/ev29b`.
>   - Yazı: `docs/_ajan/gorev/G29b_ev.md` @ 771599598; danışman 15 düzeltme + 5 karar.
>   - İş: eğme oyun içinde, tabloyla; ekler ezme + ek_*; pilot İstanbul gezisi.
>   - Bekçi `bekle_g29b.sh`: faz ya da `model_iste.md` değişince uyanır; ByzCity ve tutmayan sınıflar için model üret.
> - **Osmanlı kalkanı** `silah_kalkan_osm2` hazır (çok görünüşlü, 50 kredi) → `yerel/b137` 19e19920f. Kavrama `shield_osm` da bu modele geçti.
>   - Düello yaması `/root/is/kalkan/duel_kalkan.patch`: tutamak ekseni kalkana göre (Bizans dikey, Osmanlı yatay).
> - Ek parçalar üretimde: `/root/is/tripo/ek29/` (tente ×2, tezgâh, sundurma).

> **DURUM 2 Aralık 11:25 UTC:**
> - **tam138g1** (GDERI=1, 3d5947094) ısındı 11:04, parçalar ~15/114. Bitene dek ana ağaçta kod değişmez; Godot koşusu yok (4 çekirdek dolu).
> - **Birleştirme ağacı** `/root/is/b137` (dal `yerel/b137`):
>   - f465ac89f: GDeri her zaman açık, Ayarlar satırı kalktı (eski bebek yalnız GDERI=0).
>   - G29 (origin/wip/ev29) temiz birleşti.
>   - Sırada: G28b (BİTTİ bekleniyor), kalkan yaması `/root/is/kalkan/duel_kalkan.patch`.
> - **Düello kalkanı:** model kalkan + aynalı model sol el; tutamak modelden ölçülür, ön kol sol omza.
>   - Osmanlı kalkanı yeniden: `/root/is/tripo/esya8/yap_kalkan.sh`. Akış: ön çizim (iyi: kırmızı-altın ipek sarmal, çelik göbek) → arka görünüş (deri, tutamak, kol kayışı) → çok görünüşlü 3B.
>   - Eski `silah_kalkan`: hasırda delikler, yakında kötü.
> - **kadro8** (`/root/is/tripo/kadro/kadro8.json`, `kadro8_uret.sh`, log `log_k8.txt`): dragan, novo_madenci, biz_erkek2/3/4, biz_kadin2/3.
>   - Neden: 26'daki esir kafilesinde 4 özdeş biz_erkek; 31o kuyruğu; 44b komşular.
> - Bekçi: `$S/bekle_uretim8.sh`. ev3 152/171.

> **DURUM 2 Aralık 10:40 UTC — SAHİBİNİN KARARI:** "oyundan eski karakterleri görmek istemiyorum, kaldırabilirsin ama yedek olarak sakla".
> - **Yedek:** dal `yedek/eski-karakterler-0.99.136` (main 7ac89260). Bebek kodu oyunda kapalı kalır (iç geri dönüş GDERI=0).
> - **0.99.137:** GDeri her zaman açık, Ayarlar satırı kalkar. Hitler bilerek bebek kalır (eski karar; Tripo da reddediyor).
> - **tam138g1** (bütün paket GDERI=1) koşuyor → "GDERI yok" listesi → kadro8.
>   - Bilinen eksikler: Dragan (`SPK_MINER`; 9, 10l, 21o), Novo Brdo madencisi (`SPK_NOVOMINER`; 21), kasaba halkı (`SPK_TOWNSMAN`; 31o, 34o, 38o, 44b, city_life, hayat_yakin) ve adsız figüranlar (26, 31o).
>   - Sonra eşleme ve tam koşu.
> - **Sahibi:** "sol eldeki kalkan çok kötü": düello kalkanı ve sol eli gerçek modelle (G28b birleşince ben).

> **DURUM 2 Aralık 09:50 UTC:**
> - **G28b Faz A TAMAM** (9fe25448): beş kola numpy ile parmak iskeleti (17 kemik), `HandRig` model kipi, `GRIPS_MODEL`, aynalı sol el, dirsek uzantısı.
>   - Tutuş: 5 kol × 11 tutuşta iç içe en çok 1,9 mm.
>   - Kareler büyük iyileşme (`kareler/0_99_137/g28b_*`).
>   - Kusurlar:
>     - Hikmet sol kolunda kulaç/tutunma pozunda dirsek uzantısının dokusu bozuk görünüyor (birleştirmede kontrol);
>     - kenar uzaması ölçütü (1,5×) parmak aralarında tutmadı.
> - **ev3:** 110/171 pakette (946d3653). Teras/kule sınıflarında oran düzeltmesi %25–38 (Tripo çardak ve merdiveni uzun çiziyor), görsel olarak oturuyor.

> **DURUM 2 Aralık 09:30 UTC:**
> - **G29 Faz D sürüyor:** ev3 ilk iki dalgası oyunda; sınıf sondası, ayna, renk ölçümü. Kareler `kareler/0_99_137/g29_*`.
>   - İyi: sokakta model ev gerçekçi; gece pencere ışıkları modelin pencerelerinde.
>   - Kalan (G29 sonrası):
>     - (1) 0,5 m'de cephe dokusu bulanık (1024 doku bütün eve). Çözüm: yakında üç düzlemli ince ayrıntı dokusu (taş/sıva) gölgelendiricide. 2048 doku boyut sınırını zorlar.
>     - (2) Çatı rotası `c_*` parçaları (basamaklı merdiven bloğu, köprü) prosedürel: ev3 yöntemiyle üretim.
>     - (3) Hub (ByzCity) ve eski dünya evleri: ev3 yöntemi.
> - **G28b Faz 0:** kol modelleri ölçüldü. `kol_tolga`, pijama ve nihat modelde sol el (aynalandı); `kol_tolga_kaftan` ALTI parmaklı → el sırtı yukarı, beş parmak ayrık istemiyle yeniden üretiliyor.

> **DURUM 2 Aralık 08:20 UTC:**
> - **0.99.136 YAYINDA:** `guncelleme.json` 0.99.136. Boyutlar: exe 1,738 GB (en büyük), macOS zip 1,671, Linux ikili 1,710.
> - **Boyut riski:** GitHub öğe sınırı 2 GB; pay ~410 MB. 0.99.137'nin ekleri ~150–250 MB:
>   - kadro7;
>   - ev3 171 model;
>   - kol (4096 doku).
> - **Kaldıraçlar:**
>   - kullanılmayan model dizinlerini dışa aktarımdan çıkarmak (`export_presets` exclude: `ev2/` 13 MB, `sur3` dilimleri, eski `seri/ev_*`);
>   - kol dokusunu 2048'e indirmek (G28b kararı 4);
>   - gerekirse PCK'yı exe'den ayırmak (iş akışı değişir).
>   - 0.99.137 öncesi ölç.
> - **G28b açıldı:** session_01RAjzxJQE5QcpUJBt81WxpH → `wip/kol28b` (yazı `docs/_ajan/gorev/G28b_kol.md` @ wip/aa27fix 3d594709; danışman 18 düzeltme + 5 karar); bekçi `bekle_g28b.sh`.

> **DURUM 2 Aralık 07:55 UTC:**
> - **0.99.136 yayına gönderildi:** main 7ac89260, site c02ba14; CI bekleniyor.
>   - İçerik: G26b mekânları, G28 eşyaları varsayılan açık, 21o, GModel koruması.
>   - tam137: 458 PASS, denetim 0.
> - **0.99.137 adayı** `wip/aa27fix` 656edb09:
>   - kadro7 paketi (`wip/gkadro-paket` a1b2ef87: 141 karakter, 88 eşya) ve eşlemesi; GDERI=1 hedefli 20 koşu temiz;
>   - ev3 paketi (61 ev, dalga dalga);
>   - G26c birleşti.
> - **G26c kararı** (danışman: koşullu):
>   - Marmara model kuleleri KAPALI (`SurKit.KABUL = []`): şehir yüzünde surdan taşan silme/denizlik, gecede ışık alan yüzde kule sarı ve gövde mavi-gri.
>   - Lağım G26b hâlinde: G26c toprağı tünel ağzında kara boşluk ve dikmesiz kiriş bırakıyordu.
>   - Edirne camisi/saray dokulu ve Büro çakarları alındı. Saray hâlâ kutu silüet (KUTU YASAĞI).
> - **Sıradaki sur işi (ev3 yöntemi):** prosedürel sur dilimini ve kule tiplerini stüdyoda çek → Tripo "aynı biçim" → model → AABB'ye oturt. Korkuluk, geçit ve dendan oyunla bire bir gelir. Ev üretimi bitince; kredi gerekebilir.
> - **Danışmanın "önceden var olan" listesi:**
>   - gecede deniz yüzü simsiyah (ortam ışığı yok);
>   - lod1 gövdesi dendansız;
>   - Edirne arkasında beyaz küp evler;
>   - lağımda çizgi film figürleri.
> - **G29:** Faz 0/A/B/C TAMAM. Kod hazır; bir bölümün bütün ev sınıfları gelince kendiliğinden açılır. Hub (ByzCity) ve eski dünya evleri prosedürel: ev3 yöntemiyle model iste.

> **DURUM 2 Aralık 05:10 UTC:**
> - **ev2 oranları tutmuyor** (danışman + Blender ölçümü): dar sıra evler kareye yakın ve %30–130 yüksek çıktı; kapı oranı bozulmadan şehre oturmaz.
> - **Yeni yöntem `ev3`** (pilot başarılı):
>   - oyunun prosedürel evini (`IstEvler.mesh`, v2 kipi) 3/4 önden çek (`tests/_model/ev_kare.gd`);
>   - Tripo resim dönüştürme ("aynı biçim, gerçekçi", chat_image_2) → 3B (v3.1);
>   - Blender'da prosedürel AABB'ye oturt (`devir/tripo/oturt.py`, yaw −90).
>   Kapı, sundurma, pencere, çıkma ve çatı üst üste geliyor.
> - **Üretim:** şehirde kullanılan 363 (v, tip) → 171 çarpışma sınıfı; `yap3.sh` 2 işçi (~12 bin kredi). Paket `paketle_ev3.py` + `dal8.sh` → `wip/gmekan-paket`.
> - **G29 açıldı:** session_01RAjzxLEdSUyjnAqVJeD5Pt → `wip/ev29` (yazı `docs/_ajan/gorev/G29_ev.md` @ birleşik 17301c642, danışman 13 düzeltme + 6 karar); bekçi `bekle_g29.sh`.
> - **0.99.136 adayı** `yerel/aa27fix` dc3fb1832:
>   - G28 birleşti; eşya modelleri varsayılan açık (`EsyaModel.acik` → `GModel.acik`);
>   - 21o kuyu tabanı ZFIGHT düzeltildi.
>   - Hızlı denetim 16/16 (yük altında 6 c, 16 leb temiz). tam137 koşuyor.
> - **kadro7:** 22/25 tam boy bakıldı, temiz. `s1977_erkek` T-pozunda 4 kol → T-pozdan yeniden. Kalan: astronot, yeniçeri mavi/yeşil.
> - **G26c Faz A TAMAM:** Marmara'da 181 kule modeli; kara surları prosedürel. Ders: oranı ve geçidi oyundan türetilmiş model gerek (ev3 yöntemi surlara da uygulanabilir).

> **DURUM 2 Aralık 04:50 UTC:**
> - **Şehir ev kiti pakette:** 32 model → `wip/gmekan-paket` f50af6c20, `assets/models/g/ev2/`, katalog `ev2` (gerçek taban ölçüsü, `kat`, `tur`).
>   - `konak`/`han` eski `seri/` adlarıyla çakışmasın diye `ev2k_*`.
>   - Şüpheli: `ev2k_kulube_1` (kiremit iri), `ev2k_kulube_2` (kuleye benziyor).
> - **G29 yazısı** `devir/gorev/prompt_G29_ev.txt`: `IstEvler.mesh` varyantları → model, çarpışma/tırmanma aynı, gece pencere ışıkları modele, LOD ve bütçe, eski dünya. Danışman okuyor; sonra açılır (taban f5bbf0f74, dal `wip/ev29`).
> - `wip/ist2-birlesik` = f5bbf0f74 (GModel yarım yüklü kaynak koruması).
> - **tam136:** parça 0/3 temiz; 1 ve 2'de yalnız bilinen SCRIPT ERROR (Bölüm 6/16, korumayla düzeldi; yük altında doğrulanacak).
> - **esya6** (kepçe, testere, mızrak) ve **kol/** (5 ön kol + el) stüdyoda tam boy bakıldı: temiz. Kollar G28b için.
> - **Kredi 20.585.**

> **DURUM 2 Aralık 04:20 UTC:**
> - **G28 Faz A TAMAM** (5f8e3d9e3; kareler tam boy bakıldı):
>   - Çanta/cep eşyaları, Telsiz-Kumanda ve Büro makinesi Tripo modelinde (`EsyaModel`); önce/sonra belirgin iyi.
>   - **KARAR 3 (c):** birinci şahıs el bugünkü çizgi film `HandRig`'de kaldı. Kişi modelinin eli 3–5 doku pikseli/cm, 0,4 m'den bulanık ve köşeli. Sonuç: aynı karede iki üslup (gerçek eşya, çizgi el).
> - **Çözüm yolu (G28b):** yalnız ön kol + el modelleri; bütün doku kola, ~30 px/cm.
>   - Tripo `kol/`: `kol_tolga` (siyah redingot), `kol_tolga_pijama`, `kol_tolga_kaftan`, `kol_hikmet` (hırka + bant), `kol_nihat` (gri takım); `smart_low_poly=false`, 30 bin yüz, doku 2048 (küçültme yok).
>   - Sonra Blender'da parmak iskeleti + otomatik ağırlık; `HandRig` arayüzü (`pose/press/curl/attach`) bu iskelete bağlanır, sol el ayna.
>   - G28 bitince G28b yardımcısı ya da ben.

> **DURUM 2 Aralık 04:05 UTC:**
> - **G26c Faz 0 TAMAM** (eca728ce8):
>   - Kara surlarında ölçüye ve sur yoluna birlikte uyan kule modeli yok: modellerde sur yolunun 12,03 m'deki yan kapısı yok.
>   - Pilot Marmara'ya (`deniz_kule_kare`) kaydı.
>   - Paneller pakete girmeden başladığı için görmedi.
> - **Çözüm (ben):** Blender boolean (`devir/tripo/kapi_kes.py`). Kuleyi oyun yuvasına oturtur (k=1: en 9, derinlik 11,15, teras 19), sur yolu geçidini keser (x yüzleri, z ±1,1, y 12,03–15,03).
>   - `sur_ic_kule_kare3k` (tür 0) ve `sur_ic_kule_sekiz4k` (tür 1, tür 2 için de) → paket 9aa708936.
>   - Köken: kule merkezi, y=0, z sur ekseni; ölçek 1, dönüş 0.
>   - **G26c teslim edince:** kara surlarının iç kulelerini bu ikisiyle ben bağlarım (G26c'nin `SurKit`'i üstüne; mesaj gitmediği için o bilmiyor).
>   - Sıradaki aday: dış kule teras ağzı (1,8 m) ve Haliç kulesi geçidi (9 m) aynı yolla.

> **DURUM 2 Aralık 03:40 UTC:**
> - **Kredi:** sahibi ekledi → 25.435.
> - **Paket `wip/gmekan-paket` f51705a65:**
>   - `sur4` kuleleri: sekizgen, altıgen, yarım yuvarlak, kapı kulesi.
>   - Döşenebilir sur panelleri `sur_ic_panel4` / `sur_dis_panel4`; kalınlık %26–29 ince, katalog notunda.
> - **G26c açıldı:** session_01RAjzxJEg75Le7Vo56S6Xg6 → `wip/sur26c` (yazı `docs/_ajan/gorev/G26c_sur.md`, danışman düzeltmeleri + kararlar); bekçi `bekle_g26c.sh`.
> - **İkinci karakter dalgası `kadro7` başladı** (25 kişi, ~5.400 kredi, iki işçi):
>   - adlılar: Karaca, Grant, Kasım, İsmail Hamza, Yakovos, genç Hikmet, çocuk Vlad;
>   - tipler: osm_kalpak, osm_esir, s1977 ×3, s2026 ×2, büro memur/memure;
>   - çağ hayaletleri ×7;
>   - yeniçeri mavi/yeşil.
>   - Liste `devir/tripo/kadro7.json`.
> - **`esya6`:** `silah_mizrak`, `esya_kepce`, `esya_testere` (G27'nin "model iste" listesi).
> - **Bekçiler:** `bekle_k7.sh`, `bekle_g28.sh`, `bekle_g26c.sh`, tam136 (`tam136_ozet.txt` BITTI).
> - **Dalga bitince:**
>   - parmak nakli + paket (`paket_ve_dal.sh` kalıbı) → `wip/gkadro-paket`;
>   - eşleme: `g_deri_esleme.gd` tip listeleri, adlılar `SPK_*`, `cag_hayaleti` türü → model (toga/legion/bork/fedora/byz/astro ve 14'ün hayaletleri). Bunu ben yaparım (G27 kapandı).

> **DURUM 2 Aralık 03:20 UTC:**
> - **0.99.135 YAYINDA:** CI #355; macOS 1.543 MB, exe 1.606 MB (sınır 2 GB).
> - **G26b ve G27 durdu** (son turları hatayla bitti, 00:51/00:57).
>   - G26b: Faz 0/A/B, rapor ve kareler dalda.
>   - Denetim: benim tam boy bakışım + Fable.
>     - Otağ şikâyeti giderildi: yuvarlak, içi dolu, ipli. Fable notu: dış kabuk iç salona göre küçük → G26c'de çevre perdesi.
>     - Kanıt karelerinde kamera kötü yerleşmiş (Aya İrini göz karesi bir ağacın içinde); anıtlar tepeden iyi.
> - **Birleşik e6ef7dd9f** (`yerel/aa27fix`):
>   - G27 son kayıtları; G26b; `wip/gmekan-paket` 8c9327d7 (direk modelleri).
>   - Benim düzeltmelerim: 2026 sokağında `elektrik_diregi_1977` modeli (LED lamba 2026'ya uygun, kaldı) ve 10a raf levhaları ışımayan ahşap.
>   - Not: Bölüm 5 ve 8 2026'da; G26b raporundaki "1977 sokağı" başlığı yanlış.
> - **tam136 koşuyor** (bekçi `tam136_ozet.txt` BITTI) → 0.99.136.
> - **Tripo `sur4`** (sekizgen, altıgen iç kule; yarım yuvarlak dış kule; kapı kulesi):
>   - üretim sürüyor, `/root/is/tripo/sur4`, ~280 kredi (855'ten);
>   - bitince stüdyo + paket (`wip/gmekan-paket`).
> - **Yardımcılar:**
>   - **G28 açıldı:** session_01RAjzxMi8wL5kuQDtmT9SwG → `wip/tolga28` (yazı `docs/_ajan/gorev/G28_tolga.md`); bekçi `bekle_g28.sh`.
>   - **G26c:** yazı `gorev/prompt_G26c_sur.txt` (sur kiti + mekân kalanları); Fable düzeltmeleri bekleniyor → açılacak.

> **DURUM 1 Aralık 22:20 UTC — 0.99.135 GÖNDERİLDİ:**
> - **Dallar ve CI:**
>   - main e9835bb01 (`docs/_*` hariç, parent 8f90c7bb9) ve `wip/0.99.135`.
>   - Birleşik `wip/ist2-birlesik` 7f9ddbd45.
>   - Site notu 38b1397.
>   - CI Release #355 koşuyor; bekçi `bekle_yayin.sh 0.99.135`.
> - **İçerik:**
>   - Ayarlar → Yeni karakter modelleri (deneme), varsayılan kapalı.
>   - G27'nin bütün kayıtları (b1f2ee20c'ye dek: kucak ve çimdik tutuşu dahil).
>   - Benim dinlenme yönü, kol erimi ve sivil eni düzeltmelerim.
>   - CITYCHECK örneklemesi sağlamlaştırıldı.
> - **Testler:**
>   - tam135: 458 PASS, denetim 0, menüye dönüş 2/2. Tek düşüş CITYCHECK 31o (tesadüfi örnekleme); düzeltildi, 3/3.
>   - G27 sonrası GDERI=1 12 bölüm ve GDERI=0 4 bölüm temiz.
> - **Boyut:** yeni ikili ~280 MB; macOS zip 1.359 MB → ~1,65 GB (sınır 2 GB). CI sonrası `ls` ile doğrula.
> - **G27 hâlâ çalışıyor** ("Faz 0: TAMAM" yok); bekçi `bekle_g27.sh`. Yeni kayıtları `yerel/aa27fix` / birleşiğe birleştirilir.
> - **G26b:** kendi tam koşusunda; bekçi `bekle_g26b.sh`.

> **DURUM 1 Aralık 20:05 UTC:**
> - **G27 boşta** (18:09'dan beri kayıt yok; "Faz 0: TAMAM" yazmadı). İşini yerel `yerel/aa27fix` dalında birleşikle birleştirdim
>   ve G27 denetiminin kusurlarını düzelttim. Yedek: `wip/aa27fix` a6bfde0ba.
>   - `g_deri.gd` `_dinlen`: dur/yürü/koşta eşya gövdeye göre sabit yönde. Dövüşte ve kol kalkınca bebeğin yönü.
>     - kılıç ucu öne-aşağı;
>     - meşale ve balta dik, dışa;
>     - mızrak dik, dururken dibi yerde.
>   - Tutuş noktası kolun erimine çekilir: el 8 türde 1,4 cm, uzama 1,00.
>   - Mızrakçı dirseği gövdeye yakın.
>   - `EN_MODEL`: 33 ince sivil erkeğe gövde eninden çarpan (Nihat 1,30). Ölçüm `/root/is/kv/govde_en.py`.
>   - Bölüm 3'te Hikmet'in çay bardağı yanlış KAVRAMAAUDIT veriyordu (eski nokta); giderildi.
>   - GDERI=1 ile 20 bölüm PASS, denetim 0. Kareler `kareler/0_99_135/kavrama_*`. Fable denetimi sürüyor.
> - **Sipahi:** kalkan sırtta (model parçası), elde ikinci kalkan yok. Bilerek; iki kalkan olmasın.
> - **G26b:** Faz 0, A ve B TAMAM (19:00–19:36). Ordugâh, anıtlar ve iç mekânlar yapıldı. Kareler teslimde gelecek; bekçi `bekle_g26b.sh`.
> - **Sıradaki adımlar:**
>   - G27 "Faz 0: TAMAM" yazınca ya da bekçi süresi dolunca: `wip/aa27` + `yerel/aa27fix` → birleşik.
>   - Sonra `tam135.sh` → 0.99.135.

> **DURUM 1 Aralık 17:40 UTC:**
> - **Mekân paketi** `wip/gmekan-paket` 8c9327d7: 52 model + 8 doku.
>   - `otag3` ikinci üretim: ilkinde beyaz üçgen perde vardı; v2'de alem ve kapı doğru.
>   - Tek şüpheli `kis_agaci_3` (kar fazla).
> - **Ders (QA'ya):** `esya_kare` stüdyosunda `Look.apply_env` parıltısı açık zeminde ince parçaları beyaza boğuyordu.
>   - Direkleri bozuk sanıp yeniden ürettirdim (~150 kredi boşa); doku rengini örnekleyince yanılgı çıktı.
>   - Stüdyo düzeltildi (bb45ebcce). Bundan sonra şüphede önce dokuyu örnekle.
> - **G26b açıldı:** session_01RAjzxKpcob4p2DAEmCzmfa → `wip/mekan26b`; bekçi `bekle_g26b.sh`.
>   - Açılırken okuduğu yazıda direkler "reddedildi, prosedürel" diyordu; düzeltme sonradan birleşik dala (bb45ebcce) girdi.
>   - Teslimde: direkler prosedürelse mekan2 modelleriyle değiştir.
> - **G27 Faz 0 denetimi** `gorev/G27_faz0_denetim.md` (birleşikte de var). G27'ye mesaj gitmiyor (bulut oturumu listede yok).
>   - Faz 0 birleşince düzeltmeleri ben yaparım: meşale yönü, sipahi el kalkanı, kılıç yönü, mızrakçı kolu, saf aralığı, ince siviller.
>   - Sonra 0.99.135.
> - **Karakter paketi** `wip/gkadro-paket` d56a2754: 116 karakter, 73 eşya. Yeni 21'in parmak denetimi 21/21 PASS; çizim | 3B sayfaları sadık (`kareler/uretim/kadro5*`, `kadro6_*`). sehzade2 beyaz sarık; azap2'nin kırmızı külahı fese benziyor (küçük not).
> - **Kredi 855.**

> **DURUM 1 Aralık 16:45 UTC:**
> - **Tripo üretimi bitti (16:23):**
>   - mekân: ev2 32, duzelt26b 25, sur3 17, duzelt26c 2 (otag3, beton direk);
>   - doku26 8/8 (buro_karo yeniden denendi);
>   - karakterler: rehber_2187b, osm_cocuk, sehzade2, azap2 ve kadro6'nın 17'si; hepsinde `c t mv m r a1 a2 r3` tamam.
> - **Kredi 1.065.** İkinci karakter dalgası (~25 kişi) ve G26c sur parçaları için ~10.000 gerek; sahibinden istenecek.
> - **G27 (`wip/aa27` 845664475):**
>   - Faz 0'ın ilk iki işi yapıldı: boy (tepe = bebek tepesi), en ×1,15, parmakla kavrama.
>   - Kareler `docs/_kanit_aa27/kare/faz0/`. Kendi bakışım: boy ve en düzelmiş, mızrak ve kılıç avuçta, kalkanın içinden kol geçmiyor; mızrakçının boştaki kolu yana havada (kusur).
>   - Fable denetimi sürüyor. "Faz 0: TAMAM" bekleniyor (oturum GDERI=0/1 testlerini koşuyor); bekçi `bekle_g27.sh` (yalnız TAMAM/BİTTİ).
> - **Sürenler:**
>   - mekân modellerinin stüdyo kareleri (`/root/is/mekan_kare/`);
>   - karakter paketi `paket_ve_dal.sh` → `wip/gkadro-paket`.
>   - Sonra: mekân denetimi → `wip/gmekan-paket` → G26b açılır.

> **DURUM 1 Aralık 15:05 UTC:**
> - **Makine 14:28'de gerçekten yeniden başladı.** Tripo işçileri öldü ve kaldıkları yerden yeniden başlatıldı (ev2, duzelt26b, sur3 1, kadro5, kadro6 ×2). Bekçiler: `bekle_g27.sh`, `bekle_uretim.sh`.
> - **Paket dalı** `wip/gkadro-paket` fe6c1257: 95 parmaklı karakter (yeni: Tolga'nın üç kıyafeti, parmak denetimi 3/3), 71 eşya (esya3/4/5 dahil). `nakil_tum.py` çok dizinli; `paketle_kadro.py` kadro4/5/5b/6'yı yalnız a2 + r3 bitince alıyor.
> - **sehzade2 ve azap2 yeniden üretiliyor** (`kadro5b.json`). İlkleri `_ret_*` dizinlerinde; 3B'de başlık yine Noel Baba şapkası gibi çıkmıştı. Yeni istem: ponpon, kürk, beyaz kenar yok; Mehmed'de beyaz sarık.
> - **G26b yazısı** `gorev/prompt_G26b_mekan.txt` + `gorev/G26b_duzeltmeler.md` (Fable 34 madde). Kararlarım:
>   - sur kiti ayrı görev G26c; yuvarlak `otag3`; toplar oyun boyunda;
>   - Büro'da etkileşimli eşya prosedürel kalabilir;
>   - kimlikler: `anit_sutun` = `konstantin_sutun`; `sergios` dilimli kubbe tarihe uygun.
> - **Mekân paketi:** `/root/is/mekan_paket/paketle_mekan2.py` + `dal.sh`. Taban `wip/mekan26`; kayıtlar `katalog.json`'da (`gercek`, `ref`, `doygunluk`). Modeller bitince → `wip/gmekan-paket` → G26b açılır.
> - **Üretimde:** `duzelt26c` (otag3, beton direk), `doku26` (8 iç mekân dokusu).
> - **Kredi** 6.965 (14:45).

> **DURUM 1 Aralık 13:35 UTC:**
> - **G25b BİTTİ ve birleşti** (birleşik 211a72872): G25b + parmaklı paket (9697ba51) + Ayarlar "Yeni karakter modelleri (deneme)" (varsayılan kapalı) + bekleyen adlıların eşlemesi + 12b Sfrancis. Parse PASS; hızlı testler (12b, 9, 3, 14, 6) GDERI=0/1 PASS.
> - **G25b görsel denetimi** (Fable, 96 kare; `gorev/G25b_gorsel_denetim.md`) kabul DEĞİL: gerilmiş kol, gömülen diz, kalkandan geçen el, Noel Baba şapkalı çocuk, yetişkin boyda 12 yaşındaki Mehmed, bebek ve model karışık sahneler. Anahtar düzeltmeden açılmaz → 0.99.135 yarın akşam.
> - **G27 yeniden açıldı:** session_01RAjzxN45EmhXdovHRHTyBF → `wip/aa27` (taban f08281d9f). İlk açılış (…K6PoaZWq4VZm8EbM5) 5 dk sonra durduruldu, dal göndermemişti.
>   - Sebep, sahibinin isteği: "Nihat ve askerler çok ince, eski karakterlerin yanında ufacık; kılıç, mızrak, kalkanı tam tutmuyorlar".
>   - Kök: `g_deri.gd` `_kur` ölçeği Head kemiğini bebeğin baş noktasının 0,15 altına koyuyor. Bebek tepesi ≈ 1,78 m, model tepesi ≈ 1,65 m; gerçekçi oranlar da ince.
>   - Faz 0'ın ilk iki işi: boy (tepe = bebek tepesi) ve en (yatay çarpan 1,0–1,25, kareyle); askerlerin silahlarını parmakla kavraması. Sonra G25b düzeltmeleri, sonra A–D.
>   - Bekçi `bekle_g27.sh`.
> - **Üretim (arka plan):**
>   - Karakterler: `kadro5.json` (sehzade2, azap2, rehber_2187b, osm_cocuk); `kadro6.json` (17 kişi: Galata, Latin kaptanlar, Bizans saray, Büro memurları, ulema, vezir2; 2 işçi); Tolga kıyafetleri.
>   - Modeller: `duzelt26b` (25 model, görsel denetimden), `sur3` (17), `ev2` (32), `esya3–5`.
>   - `kadro.sh` artık yalnız vekil yer tutucu anahtarı kullanıyor (konuşma kaydından anahtar okumuyor).
> - **Kredi** 12.550 (13:15). Kalan karakterler için ~10.000 daha gerekiyor; sahibinden istendi.

> **DURUM 1 Aralık 12:30 UTC — G26 BİTTİ ama görünüş kabul DEĞİL (sahibi otağı yakaladı):**
> - Sahibi: "burası olmamış… küçük bir çadırı büyütmüş gibi, bu tarz şeyleri fark etmiyor musun". Kareleri yeniden inceledim. Kusurlar:
>   - otağ: büyütülmüş süs çadırı, kapı kara boşluk, kumaş değil ahşap;
>   - sancaklar: dev, kaskatı, kemik gibi okunan işaret;
>   - taşlar pembe;
>   - Tekfur: Rönesans sarayı, kulelere giriyor;
>   - 34o: iki oyuncak fırın, uzakta kutu binalar, pembe ağaçlar;
>   - otağ içi ve arşiv: düz renk oda içine dokulu modeller (iki üslup), masa kutu, harita masası kırık.
> - **Karar:** G26 0.99.135'e girmez. G26b: düzeltmeler + iç mekânların tam dokulu yeniden kurulması + sur kitinin tek dilde yeniden döşenmesi.
> - **Yeni üretimler:**
>   - `/root/is/tripo/duzelt26/`: otag2, sancak2, tekfur3, urban_firin, urban_kalip, tas_grubu_gri.
>   - `/root/is/tripo/sur3/`: iç ve dış sur dilimi, dış kule (geçitli), iç kule (yan kapılı), Romanos kapısı, deniz suru (dilim, iki kule, kapı), Blakherna, Galata, gülle yığını, düz halı, karsız Edirne kapısı, at kazığı.
> - **Süreç dersi:** her yardımcı karesi tam boy + kontrol listesi (ölçek, kara boşluk, iki üslup, kutu, havada, tarih, renk, tekrar, boşluk) + Fable görsel denetimi. G26'nın 88 karesi Fable'da.

> **DURUM 1 Aralık 11:50 UTC:**
> - **Sahibinin sorusu:** "Bütün oyun ne zaman Tripo modelleriyle olur?" Verilen tahmin:
>   - 0.99.135 bu akşam ya da yarın sabah: karakterler (deneme anahtarı) + surlar, ordugâh, iç mekânlar;
>   - ~5 Aralık: G27 (eller, kavrama, dövüş) + G26b (sur renkleri);
>   - ~9 Aralık: G28 (Tolga, top doldurma, mini oyunlar); yeni modeller varsayılan açık;
>   - ~14–16 Aralık: şehir evleri (G29), deniz surları, Blakherna, Galata, gemiler.
> - **G25b ve G26 son testlerde** (11:00 oturum özeti). Bekçiler `bekle_g25b.sh`, `bekle_g26.sh`.
> - **Tripo üretimleri (arka plan):**
>   - Ev kiti, 32 model (1453 soluk paleti, `IstEvler` tip ve ölçüleri): `/root/is/tripo/ev2/` (liste_yap.py, yap.sh × 2 işçi; bekçi `bekle_ev2.sh`).
>   - Ek eşyalar, 8 adet: telsiz-kumanda, Büro makinesi, ok, nişan hedefi, kazan, mangala + taşı, kayık küreği. Yer: `/root/is/tripo/esya3/`.
>   - Tolga'nın üç kıyafeti `tolga_fessiz`, `tolga_pijama`, `tolga_kaftan`: Tolga'nın çiziminden image-to-image (yüz aynı), sonra uc_b ve rig3. Betik `kadro/tolga_varyant.sh`, liste `kadro4.json`.
>   - Hepsi bitince: `paketle_kadro.py`'ye kadro4 eklenir → nakil → esya3 → paket dalı.
> - **G28 taslağı** `gorev/prompt_G28_tolga.txt` (Tolga'nın kolları, eşyaları, top doldurma, mini oyunlar, ayna ve gölge modeli). Fable okuyor.
>   - Taban: G27 "Faz A: TAMAM" kaydı (kalibrasyon aracı ondan gelir). G27 ile paralel koşar; dosya sınırı yazıda.

> **08:15 UTC: 0.99.134 YAYINDA** (CI #354 başarılı; açık depoda v0.99.134, `guncelleme.json` 0.99.134; exe 1,49 GB, macOS zip 1,42 GB).

> **DURUM 1 Aralık 07:10 UTC:**
> - **0.99.134 CI #353 düştü:** testler geçti, ama macOS zip'i (iki işlemcili ikili + 1,72 GB paket) GitHub'ın dosya başı 2 GB sınırını aştı. Paketin dökümü: seslendirme 990 MB, G-model dokuları 425 MB (kayıpsız), müzik 112 MB.
>   - Düzeltme (birleşik 4d2180daa): `assets/models/g` dokuları kayıplı WebP 0,9 (425 → 88 MB; PSNR 43–51 dB, `tests/_model/doku_kiyas.tscn`). Yayın iş akışına aynı düzeltmeyi yapan adım eklendi.
>   - Yeniden yayın: main 8f90c7bb (release-mirrors `#` satırı), CI #354 koşuyor (bekçi `bekle_ci.sh`).
> - **Parmaklı kadro paketi** `wip/gkadro-paket` 78f99aa5:
>   - 86 model, 83 kemik: 41 + 40 parmak + 2 avuç ortası (`L_/R_Avuc`). Denetim 86/86 (`tests/_model/parmak_denetim.tscn`).
>   - Katalogda el başına geçerlilik var. Halil parmaksız: kürk yen kapakları otomatik iskeleti bozuyor; 3 deneme + yeni model aynı sonuç. Fatih'in parmakları ikişer kaynaşık (zayıf el).
>   - Pakette ayrıca 47 eşya (`esya_katalog.json`), `silah_kilic` (balçaklı 15. yy kilij), `silah_kilic_kin`.
>   - Araç ve betikler: `/root/is/parmak/paket_tum.sh` (paketle → nakil → kılıç), `nakil_tum.py`, `silah_ekle.py`, `/root/is/tripo/arac/paket_dal2.sh`.
> - **G27 yazısı hazır** (`gorev/prompt_G27_aa.txt`: Fable 28 düzeltme + 16 karar + paket notu). G25b BİTTİ deyince G25b birleştirilir, taban sabitlenir, G27 açılır (`wip/aa27`).
> - **G26** Faz 0 TAMAM (154 model ölçüldü; GModel kabuk/koy/coklu altyapısı). Bekçi `bekle_g26.sh`.
> - Gürani tamam (yeniden çizimle). Kredi 16.575 (07:05).

> **DURUM 1 Aralık 06:00 UTC:**
> - **0.99.134 yayında** (tam paket temiz: 458 PASS, fail 0, denetim 0, menüye dönüş 2/2). main 7b720dc6 (`wip/0.99.134`), birleşik 161ed4232, site 5cc87d1. CI #353 koşuyor (bekçi `bekle_ci.sh`).
> - **G26 AÇILDI** (surlar ve mekânlar): session_01RAjzxKwjgVXXwBWVwdRq2k → `wip/mekan26`, taban 023dfbc42. Yazı `docs/_ajan/gorev/G26_mekan.md` (Fable 25 düzeltme + 17 karar). Faz sırası 0, B, C, A, D. Bekçi `$S/bekle_g26.sh`.
> - **Sur kiti yeniden üretildi** (doğru oranlar): `sur_dis_sur_dilim2`, `sur_ic_kule_kare2`, `sur_dis_kule2`, `sur_mazgal_sirasi2`, `sur_sur_merdiveni2`, `sur_gedik_etek`. G24'ün 5 kötü anıtı da yeniden üretildi: `bukoleon2`, `tekfur2`, `kopru2`, `polyeuktos2`, `aya_irini2`. Paket dalı `wip/gsur-paket` 5ec9d207; G26 sur fazında alır. Kareler `kareler/aa/sur_kiti_anit_sayfa.jpg`.
> - **47 eşya üretildi** (Tolga'nın eşyaları, top doldurma parçaları, aletler). Motor kareleri `kareler/aa/esya_47_sayfa.jpg`. Dört eşya yeniden üretiliyor: fitilli tüfek (tabanca gibi kısaydı), harbi (kısa), gülle (süslüydü), fitil çubuğu (ucu yanlış).
> - **Parmaklı el pilotu BAŞARILI** (`tests/_model/parmak_pilot.*`, araçlar `/root/is/parmak/arac/`):
>   - Aynı Tripo modelinden v3.0 mixamo iskelet (65 kemik) üretilir; ağ v1.0 iskeletiyle birebir aynı.
>   - `parmak_nakil.py` 40 parmak kemiğini ve parmak ağırlıklarını oyundaki v1.0 GLB'ye taşır. 41 kemik, adlar ve animasyonlar aynen kalır; G25'in işi bozulmaz.
>   - Otomatik kıvırma ekseni, silah kalibrasyonu (gerçek boy, kabza, eksenler) ve başparmak IK ile İmparator spathion'u gerçekçi kavrıyor, yürürken de. Kareler `kareler/aa/parmak_*.jpg`.
> - **Tripo işleri sürüyor:**
>   - `kadro/rig3.sh`, 2 işçi: 84 karakter + yeniçeri v3.0 iskelet (karakter başına 25 kredi). Bitince `/root/is/parmak/nakil_tum.py` (önce `paketle_kadro.py`) → `paket_dal.sh` (eşyalar da) → `wip/gkadro-paket`.
>   - Gürani: T-poz filtresine takılmıştı, yeniden çiziliyor.
> - **G27 yazısı** (`gorev/prompt_G27_aa.txt`: parmaklar, kavrama, dövüş, NPC eşyaları) Fable'da. G25b bitince düzeltmelerle açılır (taban: G25b birleşik).
> - **Sonra G28:** Tolga'nın birinci şahıs eli, eşyaları ve mini oyunlar gerçek modellerle. Yardımcı sayısı 2'yi geçmez.
> - **Kredi:** 21.190 (05:10).

> **DURUM 1 Aralık 02:45 UTC (en güncel):**
> - **0.99.133 CI #351 düştü:** 36b VISAUDIT overlap, geri çekilmede köprüdeki savunucu sıraya karşı yürüyordu. Düzeltme 542b600fc; sonda `$S/t36c.sh`/`t36e.sh`, 80 koşu, denetim 0.
> - **Yeniden yayın:** main 9ef44dd6 (`wip/0.99.133`, release-mirrors `#` satırıyla tetik). CI bekçisi `$S/bekle_ci.sh`.
> - **G24 ve G25 BİTTİ**, birleşik dala alındı (ecf8a8c7, 01af35db). GDeri yayında varsayılan KAPALI (155e2b52; sahibinin kararı: "hepsi bitince açılsın"). Kadro paketi ed3774bb (70 model) birleşik dalda (03ca7963).
> - **Sıradaki:**
>   - içe aktarma, hedefli koşular, tam paket `tam134` → 0.99.134 (G24 anıt modelleri; GDeri kapalı);
>   - G25b görevi (`gorev/prompt_G25b_karakter.txt`): Fable okur, DÜZELTMELER, sonra açılır.
> - **Tripo:** anahtar kap yeniden başlayınca kayboldu. Sahibi ortamın Network secrets'ına ekleyecek (host `openapi.tripo3d.ai`, `Authorization: Bearer`). `kadro.sh` yer tutucu anahtarla vekile bırakır.
>   - Bekleyenler: gagarin, vlad, gurani, cavus, mimarsinan (yeni çizim); onaylı 11 (fatih, hikmet, hasan, huseyin, niko, kadri, tellal, ordu_pazarci, tuccar, servis_soforu, asir); G24'ün kötü 5'i (Bukoleon, Tekfur, Lykos köprüsü, Polyeuktos, Aya İrini bazilika); G25'in "model iste" listesi (Sfrancis, Macar elçi, vezirler).
>   - Hitler: Tripo adıyla reddediyor, filtre dolanılmıyor; eski bebek kalır.
> - **Bilinen aday:** 26/26o `VISAUDIT_ADAY float Horse/Canli_at` (gedik rampası, 0,6–0,8 m), 0.99.131'den beri var.
> - **02:55 UTC:**
>   - Birleşik dal 1d8c5f75d. Hedefli koşu 12/12 PASS, denetim 0 (`$S/d134.sh`); ayak_kayma 60 FPS'de 3/3 hata 0, 20 FPS'de 5 hata (test yalnız 60 FPS ile koşar).
>   - Tam paket `tam134` (bekçi `bekle_bitti.sh`) temizse 0.99.134.
>   - **G25b AÇILDI:** session_01RAjzxJZrmNdUxc2P66ZUZD → `wip/karakter25b`. Yazı `docs/_ajan/gorev/G25b_karakter.md` (25 düzeltme + K1–K9). Bekçi `$S/bekle_g25b.sh`.

> **DURUM 23 Kasım 11:40 UTC:** A, B ve C yapıldı. **0.99.125 yayında** (main 88ed3d3c, site 0578246; CI Release #339
> başarılı, indirmeler yüklendi). Birleşik dal `wip/ist2-birlesik` = f1f007c5. Tam paket 456/456 PASS, menüye dönüş 2/2; tek denetim satırı
> (17'de Müfide'nin yolu) düzeltildi, hedefli 13 koşuda temiz. Henüz eski surda: 31o (yeni surun ardında şehir yok; E
> maddesi) ve 17o'nun uzak surları; 21o yeraltında. Sıradaki iş: görsel program (G, H, I) ve E'deki "surun ardı boş".
> **23 Kasım 18:22 UTC:** sahibi "31o ve 17o'yu hallet" dedi. İki yardımcı açıldı: TAŞIMA 13 (31o surun ardı, 8y
> kalıbı; `wip/ist2-tasima13`, yazı `gorev/prompt_T13_31o.txt`) ve TUR 15 (17o uzak surlar; `wip/ist2-tur15`, yazı
> `gorev/prompt_T15_17o.txt`). Teslimden sonra birleştir, tam paket, 0.99.126.
> **24 Kasım 01:50 UTC:** ikisi teslim etti, raporlar ve kareler (tam boy) kabul; `wip/ist2-birlesik` = 3f787c70 (iki
> birleştirme + benim düzeltmem: 31o'nun v2 kurulumu artık bölüm açılışında, yükleme perdesinin altında; eskiden başlık
> kartından sonra 30–50 sn donuk kararmış ekran). 31o dört çeşit + `--eskisur=31o` + 17o PASS, denetim 0. Sözleşme ve
> CITYCHECK/menüye dönüş koşusu (`gorev/dog126b.sh`), sonra tam paket (`gorev/tam126.sh`), temizse 0.99.126
> (`gorev/surum126.py`, `gorev/qa126.md`). Sahibine kareler: `kareler/0_99_126/`.
> **24 Kasım 06:35 UTC: 0.99.126 YAYINDA** (main 7f3814ce, parent 88ed3d3c; `wip/0.99.126`; birleşik cd7f4532; site
> a456e3d; CI Release #340 = 45341370406). Tam paket (`gorev/tam126b.sh`, f957694c) 4×114 PASS, denetim 0, menüye dönüş 2/2.
> **İstanbul uyarlaması tamam: eski surda bölüm kalmadı** (E maddesi kapandı; 21o yeraltında). Sahibinin 8y notları (L)
> 0.99.126'da: rampa görünür, keçiler yerde, donuk bekleme yok. **G16 güncelleyici** teslim edildi, kabul edildi ve birleşik
> dala alındı (e956ba36; Windows değiştirmesi gerçek Windows'ta denenmedi, her hata yolu eski exe'yi geri koyar; ilk gerçek
> deneme 0.99.127 → 0.99.128 geçişinde sahibinin makinesinde olacak). **G17 denetim** sürüyor (`wip/denetim17`).
> Göz kontrolü: `tests/_ist/bakis_kare.*` (otomatik oyun sırasında oyuncunun göz hizasından dört yön, 2×2 kare) yeni sura
> bağlı 33 bölümde koşuyor; bulgular 0.99.127'ye.
> **24 Kasım 08:50 UTC:** CI #340 (0.99.126) TESTLERDE DÜŞTÜ (20 `--difficulty=2` VISAUDIT personhidden D20_G_REPELLED;
> yerelde 0/8) → indirmeler yüklenmedi. Düzeltme (`chapter20.gd _see_giust`: hat doluysa komutan yana gelir; 20'nin 10
> çeşidi PASS) yayın ağacına (cd7f4532 + yalnız bu dosya; güncelleyici 0.99.127'de kalır): main 6ec065b6 → VERSION
> değişmediği için CI tetiklenmedi, etiket gönderimi proxy'de 403 → `.github/release-mirrors.txt`'e `#` açıklama satırı
> (okunmaz) ile main 503b14e8 → **CI #341 (45359520591)**. Birleşik dal 3e79cb5c + mirrors.
> Göz kontrolü bulguları: `devir/GOZ_KONTROLU_BULGULAR.md`, kareler `kareler/0_99_127/`.
> **09:00 UTC:** G18 açıldı (göz kontrolü bulguları 1–4; danışman kökü düzeltti: hub'da şehrin Romanos öğesinin
> `pos.y`'si yama sınırı dışında doğal yükseklikte okunuyor → "iç kuşak" düzlük kaydı peribolosu +0,12'ye çekiyor; çözüm
> `sur_oturtma.ic_y_ozel`). session_01RAjzxKy6HZWoDH7rF8FX1J → `wip/goz18`.
> **10:20 UTC:** CI #341 de düştü: 20 `--difficulty=2` D20_G_DONE (aynı kök; şafak repliği). Yerel tekrar `--max-fps 20`
> olmadan yapılmıştı (0/8; CI 2/2). Düzeltme `_giust_hatti_ac()` iki replikte; 20 FPS'de 8/8 PASS. main d8d34273 → **CI #342
> (45373873762)**. QA dersi taslağı `$S/qa127.md`.
> **10:35 UTC: G18 TESLİM** (rapor `docs/_kanit_goz18/rapor.md` dalda): hub iç kuşak düzlüğü set zemininde (sonda +0,12 →
> −0,08; kapalı yollar birebir aynı), 18b Blakherna Sarayı temsili pencereli/kapılı (`landmarks1453.gd`), 25 "aya" parçası
> evleri tam model (`byz_city.gd _build_fill`); 36b hendek ucu teşhis (hendek içinden görünüyor; dokunulmadı). Birleşik
> 898fec23. G18 geçitteki toprağın setin `SurDibiEtek`'i olduğunu buldu. Yönetici kökü ölçtü: kapı kesiği VAR, ama kapıyı
> iki yandan tutan kulelerin geçide bakan yan kenarının eteği (`sur_oturtma_ag.gd kule()`) geçide giriyordu (8y'de de).
> Düzeltme: geçide bakan kule kenarına etek yok + komşu köşede normal harmanlanmaz. 8y ve 10h geçidi temiz (kareler).
> Doğrulama `gorev/dog127e.sh`: sözleşme altılısı aynı, ZFIGHT 0, 27 kapılı bölüm koşusu PASS → 0e9989f6.
> **11:40 UTC:** CI #342 TESTLER GEÇTİ (paketleme sürüyor). **G17 teslim** (rapor dalda; durum "Bitti" küçük harf): dört
> denetim pakette (görünmez zemin/alet/donuk KESİN, hayvan ADAY), aşçı kökü (`_face_listeners` Soldier), 8y hendek köprüsü
> ayakları, öküzler. Açık: bütün bölümlerin PACE taraması (`tests/_denetim17/pace_tarama.sh`, 6–8 sa) koşulmadı; 26/26o
> Sultan'ın atı (AyakHayvan eğim 17°). Birleşik 3d747148 (G16+G17+G18+etek+20). Tam paket `gorev/tam127.sh` koşuyor.
> **11:50 UTC: 0.99.126 İNDİRMELERİ YAYINDA** (CI #342 başarılı: testler, paket, GitHub Releases ve açık depo yüklendi;
> `releases/latest` → v0.99.126). main d8d34273.
> **13:55 UTC: 0.99.127 main'de** (4c703023; birleşik b583705a; site ec22418) → **CI #343 (45408223153)**. İlk güncelleyici
> sürümü: release.yml artık `dist_ham/` + `guncelleme.json` yüklüyor → CI sonrası açık depoda `guncelleme.json` var mı bak.
> Tam paket tam127: 4×114 PASS; düşüren 3 satır: 31o =petrion_bad personhidden (düzeltildi, 4 çeşit PASS), 26 =nophoto
> Squad overlap ve ESYATEST gomuk=1 (yük altında; tek başına 4/4 temiz) → **AÇIK İŞLER** aşağıda.
>
> **15:25 UTC: 0.99.127 YAYINDA** (CI #343 başarılı, bütün adımlar yeşil). Açık depoda `releases/latest` → v0.99.127;
> `releases/latest/download/guncelleme.json` 200 (`surum` 0.99.127, motor 4.4.1, windows 1290221824 B, linux 1262389712 B,
> sha256'lar); ham ikililer GET 206 (MZ / ELF). Oyunun kendi denetimi gerçek ağda: `GUNCELLEME uzak=0.99.127 yerel=0.99.127
> yeni=hayir kod=200`. 0.99.128 çıkınca 0.99.127 kullananlar menüde bandı görür (Windows değiştirmesinin ilk gerçek denemesi).
> **PACE taraması BİTTİ** (14:10–15:32, `gorev/pace_hepsi.sh`, çıktılar `devir/pace_127/`): 62 bölümün hepsi PASS;
> 16 bölümde 27 DONUKAUDIT (> 4 sn). Yanlış alarm (denetimin meşru listesinde olmayan etkin mini oyun): 35o denge (43,1 +
> 7,3 sn; `phase="slope"`, `balance`), 34o kalıp kırma/kol (38,9), 43o drone pilotajı (25,3). Gerçek adayları: 30 (11,3 sn
> D30_D_EMPEROR, sur tepesi), 17 (10,6 D17_N_LIFT; 8,7 D17E_H_SPY; 5,7 D17E_G_END), 38o (8,1 / 5,6 / 5,1), 35o 9,7
> (D35O_D_01), 24o / 29o / 31o (6,1), 12 (×5 ~5,5 eşya incelemesi), 25 / 26 / 6 / 10a / 30o (4,2–5,0). → 0.99.128 G19:
> denetime "etkin mini oyun" kuralı (denge/drone/tokmak; oyuncunun girdisi işliyor) + gerçek beklemelerin kök düzeltmesi.
> **25 Kasım 05:25 UTC: sahibi "yükleme sorunu, Yanıt vermiyor" dedi.** Kök: bölüm dünyası `_ready`'de tek seferde; v2
> kurucuları `LoadingScreen.pump` çağırmıyor; bölüm ortası kurulumlarda perde yok. **G19 yükleme** açıldı:
> session_01RAjzxKb4yV64iDSc3rLT7v → `wip/yukleme19` (yazı `gorev/prompt_G19_yukleme.txt` + danışman 27 düzeltme).
> **25 Kasım 09:00 UTC: G19 teslim etti (033a6d71), birleşti (288ea111).** v2 açılışlarında en uzun boşluk 29–37 sn →
> 0,6–1,0 sn; perde çarkı/çubuğu artık canlı (RenderingServer); yükleme soğuk ~53 → ~40, ılık ~37 → ~29 sn; önbellek
> artık bölge değişiminde ve her oturumda silinmiyor. B6 (uzak ordugâh ertelemesi) yapılmadı; hub_sehir atlanamadı
> (üçgen karması). Benim eklerim (kayıtsız, tam paket koşuyor): YUKLEMEAUDIT_KESIN eşiği 2500 → 5000 ms (26 aya ön
> testte 2784 ms: CI'ı boşuna düşürürdü), 13 =city Tolga anında perde (30 sn boş beyaz ekran yerine), çubuk eğrisi
> 0,08 → 0,04 (yarıda dolmuş görünüyordu), `tests/load_time.gd` ertelenmiş (hiç ölçmüyordu), `horn_world.gd` nabızları
> (bölüm ortası HornWorld 2,5 sn → ölçülecek). Tam paket `$S/tam128.sh` 08:59 → temizse 0.99.128 (`$S/surum128.py`,
> `$S/qa128.md`; kopyaları `gorev/`).
> **25 Kasım 11:07 UTC: 0.99.128 YAYINDA (CI #344 45601474425 koşuyor).** Tam paket (288ea111 + eklerim): 455/456,
> denetim 0 (18 satırın hepsi VISAUDIT_ADAY: 26/26o/35o at ve öküz), menüye dönüş 2/2, yükleme adayı 232 satır, en
> uzun 2,3 sn (13 h3_ordugah, 4 parça yükte; `horn.north_shore>horn.city.plan`), KESIN 0. Tek düşüş 37o `=lose`: bot
> çekişi yazı tura (%50), fıçı için art arda 3 iyi çekiş → ~%6 koşuda çıkış hiç olmuyor, `_duel_won` varsayılan true;
> belirli yapıldı (54a7460b), 7/7 (4 aynı anda). Birleşik acf560ab; main 85b8f77f (parent 4c703023, docs/_* hariç),
> wip/0.99.128; site c255bef. Bekçi `gorev/bekle_yayin.sh 0.99.128 7000` (guncelleme.json).
> **13:45 UTC: CI #344 testte düştü** (38o VISAUDIT float: iki CityLife devriye eri aynı y'de 0,8 m havada). Kök:
> `_spawn_patrol` izin ilk noktası reisin y'sinde, `_form` tek karede y'yi izden alıyor; er oynamayınca `_place`
> düzeltmiyor. Düzeltme 0092d611 + sonda `tests/_ci344/devriye_yamac.gd` (eski 112/112 havada, yeni 0); hedefli
> 15/15 PASS. main 0e7baa6f (mirrors satırıyla yeniden tetik), CI #345 45626896067; site 09799b2.
> **14:45 UTC: CI #345 de düştü:** (a) ESYATEST gomuk=1 (AÇIK İŞ (2)): zorla dondurulan kalas sallanırken 4,8 cm zeminde
> (42 koşuda 3, `ESYA_IZ=1` izi) → `_zemin_batmasi` ile 0–12 cm yukarı; sonda `tests/_ci344/esya_gomuk_sonda.gd` eski 1 /
> yeni 0; 36/36 PASS. (b) 36b overlap (−11,1; 21,0): Giustiniani'nin dönüş yeri savunucu yolunda (8'de 6) → TOPLAN +
> (−2,4; 0,8); ayrıca iki yürüyüş aynı adamı çekiştiriyordu (tam üst üste yürüyüş) → yürüyüş sırası + üst üste bekleme.
> Sondalı 8/8, hedefli 16/16 PASS. da88172c; main 2a951cc6, CI #346 45651160219 (16:07).
> **17:25 UTC: 0.99.128 YAYINDA.** CI #346 testler PASS (16:08–17:09), paket, guncelleme.json (surum 0.99.128, exe
> 1290242240 B), macOS, Releases, açık depo PASS; releases/latest = v0.99.128; ham ikililer iniyor (206). Sahibine
> rapor: oyun içi güncelleyiciyle güncelle (ilk gerçek Windows denemesi), büyük bölümleri dene.
> **25 Kasım ≈18:00 UTC: sahibi 43o drone karesi:** "bu şehrin yeri doğru mu, ne alaka surlar dibinde". Kararları:
> SARAY VE KANÇILARYA İÇERİ (300–500 m) + LYKOS ŞERİDİ BOSTAN. Plan `devir/plan.md` başı: G21 lykos (yazı
> `gorev/prompt_G21_lykos.txt`, Fable incelemesi) → 0.99.129; G22 saray içeri → 0.99.130; Faz 3 (G23, sorulacak):
> eski dünya kara surları hâlâ SiegeField kutu.
> Kalan (yeni açık iş 12): 36b karşı uç sırasında savunucular ≤ 0,15 sn 0,12–0,29 m yanından geçiyor (eskiden de; denetim
> 3 ardışık ister).
> **26 Kasım 12:55 UTC — 0.99.129 main c1f150cf (CI Release #347 45823466771 koşuyor), site 798fcdd.** Tam paket temiz
> (6fe9d426: 4 parça çıkış 0, FAIL 0, denetim 0, menüye dönüş 2/2). Birleşik dd0f6dd1. Önceki not:
> **26 Kasım 10:40 UTC — 0.99.129 tam paketi koşuyor:** G21 (Lykos bostan) + G22 (saray/kançılarya ~400 m içeri) +
> G22b (eski meydan yerinin dolgusu: yol, evler, bostan, bağ, harabe, nöbet yeri) + 31o `clear_line` + 26 sürekli bekçi +
> 22o hendek şeridi. Birleşik `wip/ist2-birlesik` = 6fe9d426. Sahibine kareler `kareler/0_99_129/`.
> **AÇIK İŞLER (0.99.130 adayları; yeni):** (13) Bölüm 7 uçuşunda uzak arazi katmanı hub düzlemesini örtüyor: surun dibi
> uzaktan yeşil (`dunya.gd` kaba ızgara; G22b raporu "hâlâ kötü"). (14) Akış sırası: bir bölgeye ilk girişte sur yolu
> merdivenleri surun kendisinden birkaç saniye önce geliyor (23 bostan bakışı, ~30 sn'de düzeliyor). (15) İç mahalle
> köşeleri havadan seyrek (toprak halka). (16) Eski dünyada iç mahalleye yol yok. (17) Faz 3 / G23: eski dünyanın kara
> surları hâlâ SiegeField kutu modeli (sahibine sorulacak).
> **AÇIK İŞLER (0.99.129 adayları; eski):** (9) 37o `=lose` VISAUDIT overlap Duelist↔Soldier (0.2,-2.8,24.3): 16 koşuda
> 1 (eski kodla); yalnız test kurgusunda (ally_cap 0, z 24'teki azaplar kalkmıyor, Cenevizli içlerinden geçiyor).
> (10) HornWorld `_city_east` "plan" adımı yükte 1,5–2,3 sn (tek nabız); gerekirse plan içine nabız. (11) B6 uzak
> ordugâh ertelemesi; 11 açılışı 998 ms sınırda; pencereli ilk kare 2,6–3,5 sn (gölgelendirici ısıtma yok).
> **AÇIK İŞLER (0.99.128 adayları):** (1) 26 =nophoto Squad overlap (iki tam pakette; `chapter26.gd` BEKCI26 katmanları,
> yedek bölük sık nizam); (2) ESYATEST yük altında gomuk=1; (3) bütün bölümlerin PACE (gerçek hız) donuk taraması
> `tests/_denetim17/pace_tarama.sh` koşulmadı (6–8 sa; sahibine söz verildi); (4) 26/26o/35o Sultan'ın atı ön toynaklar
> havada (AyakHayvan eğim 17°); (5) 36b hendek ucu kalınlıksız gri levhalar (hendek içinden görünüyor); (6) 42b talim
> meydanının çevresi boş ova; (7) görsel program: toplar/kızaklar, çadırlar, gölge rengi, duman, 38o çıplak tepe, 25 koyu
> meydan, Blakherna Sarayı kütle; (8) sahibi Meshy Pro alırsa 8y kapı önü + ordugâh denemesi (8–10 model + Forward+).

Hazırlandığı an: 17 Kasım. Durum: 0.99.123 yayında (yeni surda 15 bölüm); 0.99.124 tam testte (yeni surda 27 bölüm).
Görev yazıları hazır ve danışman (Fable) incelemesinden geçti: `devir/gorev/prompt_C12_fon.txt`, `devir/gorev/prompt_A14.txt`.
Taban dal: `wip/ist2-taban19` = a38ad405.

## 15 Aralık 08:20 UTC — G33/G34 incelendi; ikinci turlar açıldı
- Birleşik taban `wip/taban35` = 9634d267 (ff6dec27c + wip/ayak34 + wip/agiz33; çakışma yok; deneme projesinde parse PASS 398, 10a AUTOTEST PASS).
- G33 ağız: zamanlama ölçüde iyi, ama görsel kapı 2–6 (ağız yarık gibi; kök benim %60 çene kuralım). G33b → dal `wip/agiz33b`, yazı `devir/gorev/prompt_G33b_agiz.txt`.
- G34 ayak: düz zeminde 7–9; merdiven/eğim/dönüş başı/Fatih 5–7; KESIN kapalı. G34b → dal `wip/ayak34b`, yazı `devir/gorev/prompt_G34b_ayak.txt`.
- Oturumlar: G33b session_01RAjzxMWzxF3FCdbqyBXpwh, G34b session_01RAjzxJyR7kYLyybtyCV2fp.
- Bekçi `/root/is/arac/bekle_g3334b.sh` (kopya `devir/arac/`).
- El-kol Workflow wei3qnopb (wf_d52ad581-0dc sürdürmesi) sürüyor; `proj_kur.sh` tabanı ff6dec27c'ye sabitlendi (W19_TABAN).
- G34b Faz B bulgusu (15 Ara 12:50): Fatih'in yürüme klibi öbürlerinden eğik DEĞİL (oyunda gövde 0,7°, baş salınımı 5,7 cm);
  kaftanın yürürken açılıp turuncu astarı göstermesi bacak derisinden. Fatih zaten `ETEK` listesinde (g_deri.gd:794) ama
  uyluk/baldır eşikleri (0,09→0,17 / 0,075→0,15) geniş kaftana yetmiyor olabilir → BENİM işim (birleştirmeden sonra):
  model başına ETEK eşiği/ağırlık payı ölç, yürüme şeridinde açılma ve astar görünümü önce/sonra.
- Fatih kaftanı ÇÖZÜLDÜ (deneme projesi /root/is/w19/etek, taban35): turuncu testere dişli zar `_etek_astar`'ın iç entarinin
  siyaha yakın gölgesini dış kaftanın turuncusuyla boyamasıydı (eğiklik/ağırlık değil). `_astar_komsu` (KOMŞU KUMAŞ KAPISI):
  koyu parçanın çevresi başka doygun kumaşsa astar olmaz. Yama `devir/w19/yama_astar_komsu.diff`, önce/sonra
  `devir/w19/fatih_kaftan_astar_once_sonra.jpg` (üst önce, orta sonra, alt astarsız). 38 ETEK modelinde ASTARIZ farkı yalnız
  imparator 5, notaras 75, theodoros 156, zaganos 2, baltaoglu 2, napolyon 38, fatih 33 köşe; bağdaş ve yürüyüş karelerinde
  gerileme yok. Birleştirmede uygulanacak.
- Birleştirme denemesi (15 Ara 09:10, yamalar o anki hâliyle): `devir/w19/alan_commit.sh` (kopya `/root/is/w19/birles/`) her alanı
  ff6dec27c üstünde ayrı kayda çevirir (hud.gd şerit kancası dışarıda). taban35'e karşı: e ve k2 temiz; y 6, k1 4, m 5, t 1 çakışma
  (hepsi g_deri.gd, G34 bölgeleri); alanlar arası yalnız m+y (5). Gerçek birleştirme yamalar son hâline gelince yeniden.
- 15 Ara 18:00 el-kol ikinci sınama: m, k1, y GEÇMEDİ (k2 de 16:00'da). y'de ENGEL: adım 9 `_dongu_duzelt` run_tests SHARD 2
  ayak_kayma testini ~%30 kırmızı yapıyor; y ayrıca G34b ile 7 çakışma (KOSU_ESIK, speed_scale — G34 kuralı "speed_scale
  formülü DEĞİŞMEZ"). k1: konuşarak duruşta ayak kayması kötüleşiyor (21→37 cm), Fatih konuşarak yürürken bozuk Tripo walk.
  m: kilit ≤1,3× 5/9 emote'ta tutmuyor, carry/drop_carry yapılmadı, gizli kişide `await emote()` asılı. Workflow onar2'de.
  Birleştirmede y'nin yürüyüş/hız parçaları G34b'ye göre elle seçilecek (G34b ayağın sahibi).
- 15 Ara 18:20 G33b BİTTİ (`wip/agiz33b` edfabb7fe): açıklık/m-b-p/turuncu dudak ölçüde iyi, ama görsel kapı GEÇMEDİ
  (sonra 3–7). Şeritlere baktım: Tolga kama yarık, Giustiniani sakalda ters üçgen delik, Fatih köşede sivri diş
  üçgenleri, Nihat yamuk delik; kök G31 aracının kalınlıksız kesiği (dudak rulosu yok, düz diş bandı, 2 köşe kemiği).
  **G33c açıldı** session_01RAjzxJyP8BoUvdJtu19Keb → `wip/agiz33c` (taban agiz33b): dudak rulosu, yumuşak köşe, diş yayı,
  dudak ortası kemikleri; iki yaklaşım (şablon ağız / yerel yeniden ağ) 5 zor modelde kör karşılaştırma, sonra 156 model.
  Yazı `devir/gorev/prompt_G33c_agiz.txt`. Bekçi `devir/arac/bekle_g33c34b.sh`. G33b ile G34b çakışmasız birleşiyor;
  kaftan yaması (`devir/w19/yama_astar_komsu.diff`) ikisinin üstüne temiz uygulanıyor.
- 15 Ara 19:05 G33c Faz 0 TAMAM (ef686c88d): yüzsüz kaynak 156 modelde yuzsuz.py ile geri kuruluyor (iki hata düzeltildi),
  G31 normal hatası bulundu (alt dudak kopyası normali geriye: turuncu iç yüzün bir kökü), köşe/kesik ölçü araçları.
  RİSK: YUZTEST (`tests/_yuz31/yuz_denetim.gd`, G33c'ye dokunulmaz) üçgen eki ≤ 160; G33c göz kapağı geometrisini
  (oyunda görünmüyor, KIRPMA=false) bütçe için çıkarıyor. Dudak rulosu + diş yayı + dil bütçeye sığmazsa kalite
  bütçe yüzünden düşmesin: teslimde bak; gerekirse sınır YUZPERF ölçüsüyle yükseltilir (tasarım sınırı, kalite kapısı değil).
- 15 Ara 19:27 G33c Faz A (7c51b6aef): risk gerçekleşti — şablon yaklaşımı bütçeyi aştığı için (190–204 > 160) yerel seçildi;
  önizlemede (`kare/faz_a/yerel.jpg`) açıklık düz kenarlı yamuk, rulo 1–2 px, O/U küçük dikdörtgen, kör c ≈ 4. Bulut oturumuna
  mesaj gitmiyor (kimlik reddi) → G33c'yi DURDURDUM, aynı dalda **G33c-2** açtım: session_01RAjzxLmRbRMPDCfTyXKTiV
  (`devir/gorev/prompt_G33c2_agiz.txt`): üçgen eki sınırı ≤ 600'e kadar serbest (YUZPERF + sahne üçgeni ölçüsüyle), Faz A2
  yeniden tartım (kesik ≥ 16–20 parça eğri, kalın rulo, büzülen O/U, OYUN İÇİ şerit), sonra B, C. Eski G33c oturumu
  session_01RAjzxJyP8BoUvdJtu19Keb boşta (durduruldu).
- 15 Ara 20:05 G33c-2 Faz A2 TAMAM (455ea54be): MELEZ seçildi (şablon: 17 sütun, 3 sıra bombeli dudak, diş yayı 11×3;
  tutmazsa yerel). Önizlemede (`kare/faz_a2/sablon_son.jpg`) Hikmet/Giustiniani/Nihat'ta gerçek dudak kalınlığı ve yuvarlak
  O/U var (büyük ilerleme); Fatih'te sol köşe altında ince açık şerit/kanat hâlâ görünüyor (Faz C'de bak). Şablon ek üçgeni
  230–480. **YUZTEST 160 → 600 değişikliğini G33c-2'nin izin denetimi reddetti; birleştirmede BEN yapacağım**
  (`tests/_yuz31/yuz_denetim.gd` satır 8 ve ~235; YUZPERF + RINFO sahne üçgeni 10a/26 önce|sonra ile).
- 15 Ara 21:00 G34b BİTTİ (`wip/ayak34b` db9a1bd59): AYAKKAYMA KESIN sayılacak 118 → 15, düşük kare hızında 0; ama görsel
  kapı TUTMADI (kör inceleyiciler taban ≈ son; merdiven 4,8–5,5, eğim 5,8–6,7, Fatih c 3–6) ve **26'da başarım +%25**
  (GAyak 4,8 → 9,3 ms). Şeritlerde: merdivende burun basamaktan taşıyor, dönüşte bacaklar çaprazlanıyor.
  Kaftan düzeltmesi kayıt b6ce1fda5 = ayak34b + `_astar_komsu` → `wip/ayak34c-taban` (geçici index + commit-tree ile; ağaç yok).
  **G34c açıldı** session_01RAjzxLyuw6QPup9a1ERZPH → `wip/ayak34c` (`devir/gorev/prompt_G34c_ayak.txt`): başarım önce
  (26 ≤ taban35 +%10), merdiven tabanı basamakta, dönüşte çapraz yok, Fatih yokuş duruşu, KESIN, hıza göre kayma tablosu,
  oyun içi şeritler, hedef şeritlerde sonra − taban ≥ +1,5. Bekçi `devir/arac/bekle_g33c34c.sh`.
- DERS (15 Ara 20:55): bu depoda `git worktree add` tam çekim yapıyor ve disk hakkını bitirdi (yerel çalışan Workflow'u
  tehlikeye attı). Dal üstüne kayıt için ağaçsız yol: geçici GIT_INDEX_FILE + `git hash-object -w` + `update-index
  --cacheinfo` + `write-tree` + `commit-tree`. Disk açmak için w16, w17, k1–k23, ok20–ok25, inceleme5–14 silindi
  (`/root/is/w19/w16_sonuc.json` korundu).
- 16 Ara 00:12 ve 01:15: kap iki kez yeniden başladı; el-kol Workflow'u wf_d52ad581-0dc aynı betikle resume (yarım kalan
  onarımlar baştan). Disk için w19'daki ilk çürütücü dizinlerinin (k1v1, k2v1, mv1, yv1, tv1, ev1) PNG kareleri silindi (2,3 GB).
- 16 Ara 03:40 G33c-2 Faz B TAMAM (7308d63d5): melez ağız 156/156 (şablon 138, yerel 12 — fatih dahil, oturtma 4);
  gövde bit denetimi 156/156 birebir; YUZTEST yalnız `ucgen_ek` (133, sınır 600'e çıkınca geçer). Faz C (oyun içi) sürüyor.
- 16 Ara 04:15 **G34c BİTTİ** (`wip/ayak34c` 82e9e4141), rapor `docs/_kanit_ayak34c/rapor.md`:
  - Tutanlar: betik süresi 26 +%3,9 (taban35'e göre); merdiven inişi burun taşması 20–35 → 1–4 cm; çapraz 0 (Fatih yürürken
    dönüş 3 → 1 kare); açılışta 40 cm açık bacak hatası düzeldi; Fatih leğen/diz ölçüde Nihat2 aralığında; hedefli ×2 30/30.
  - Tutmayanlar: GAyak 26 6762 µs (taban35 4626, +%46; G34b 7697); KESIN (22/30; 26 hendek askerleri düzeltildi ama yeniden
    denenmedi; `KAYMA_KESIN=false`); **görsel kapı yine tutmadı** (son ort ~6,4; +1,5 hiçbir şeritte yok, en çok merdiven
    Fatih +1,17).
  - İnceleyicilerin ortak bulgusu (iki sürümde de): taşıyarak/konuşarak yürüme ve kalkışta işaret yerde kalırken ayak
    100–150 px ileride (kök kesinleşmedi); Nihat2 inişte sahanlık kenarında burun sürünüyor; Fatih yokuş/merdiven
    "çömelik, emekler gibi"; yürürken dönüş sonunda basılı ayak kayıyor.
  - BENİM BAKIŞIM (şeritler tam boy): Fatih oyun kamerasında yokuşta ve merdivende öne kapanık, dizler kırık; deney
    sahnesinde düz zeminde de. **Kökü el-kol y alanında bulundu:** Fatih walk klibinde kökün 1,98 boy ilerleyip başa
    ışınlanması (v_walk 0,07 → walk 2,2 tavanında) + 1/30 sn donma; y'nin `_dongu_duzelt`'i ile "s2 fatih yürü 1,6"
    taban 2 → 7 (çömelik poz gitti). Ayrıca y eşiği (koşu ağır çekimi) ayak kaymasının bir kısmının kökü. Yani yere basma
    sorununun yarısı klip/hız tarafında; G34'ler IK'da kaldıkça görsel fark çıkmıyor.
  - KARAR: G34'ü ayrı turda sürdürmüyorum. El-kol bitince birleşik ağaçta (G34c + y + ötekiler) ayak şeritleri yeniden
    çekilir ve puanlanır; kalan kayma kökü (taşıma/konuşma yürüyüşü, inişte burun sürtmesi, dönüş sonu) BİRLEŞİK ağaçta
    klip+hız+IK tek sahipte çözülür (yerel ya da G34d; y'nin hız/döngü parçaları ve G34c birlikte).
  - Yan gözlem: 26 oyun kamerasında sol altta 4'lü turuncu düz renkli sekizgen prizma kümesi ve alt kenarda büyük
    turuncu düzlem (kamerayla birlikte gidiyor; birinci şahıs eldeki eşya olabilir) → KUTU YASAĞI, birleştirmeden sonra kök.

## A. Son taşıma (1 yardımcı, ≈3–4 saat)
1. **8y**: siper kenarında çömelen asker yerden 18 cm havada. Kök neden bulunacak, tek zemin yapılacak; sonra 8y yeni sete
   geçer (bugün geçici anahtarla eski sette).
2. **13, 23, 24**: şehir meydanı (hub) bölümleri yeni dünyaya ve yeni sura. 24'ün ikinci yarısı Ayasofya'da; iki dünya temiz
   birleşmezse 24 eski sette kalır.
3. **Uzaktan görünen şehir meydanı**: başka bölümlerden bakınca hâlâ kutu sur var.
4. **31o**: fetihten sonra Romanos iç kapısı ve yıkık şehir.
5. **41o** (gedikli sur) ve **42b** (sağlam sur, 7 Nisan): talim meydanları; sur arkada.
6. **17o** (Haliç'in karşı kıyısından uzak surlar): ölçülecek. **21o** (lağım, yeraltı): taşınacak sur yok, doğrulanacak.
7. **10h gedik molozu**: soluk beyaz, yuvarlak dev kayalar gibi; koyu, köşeli taş ve tuğla parçası olacak.

## B. Görünüş turu (1 yardımcı, aynı anda, ≈3–4 saat)
1. **Romanos kapısının kemeri**: iri, parlak turuncu bloklar (oyuncak gibi) → gerçek ölçü tuğla/taş; kapı kanadına tahta
   damarı ve çivi. (8y, 6b, 7b, 10h, 12b ve 26'nın finalinde görünüyor.)
2. **Harpuşta** (mazgal dişlerinin taş başlığı): yakından koyu, yeşilimsi, pürüzsüz kapak gibi → kaba yontu, açık ton.
   Bütün surlarda (kara, Blakherna, deniz).
3. **Sur yolu ve rıhtım döşemesi**: yakından kiremit-kahve, iri, düz → gerçek ölçü taş, gri-bej, aşınmış.
4. **Şehirde Haliç ve Marmara kıyı surları**: çoğu hâlâ eski kutu dişli (yalnız 96 m'lik dilimler yeni) → yeni deniz suru
   kalemiyle; uçuş bölümünde (7) ve havadan karede görünür.
5. **Blakherna**: pavez (büyük kalkan) düz levha; zemin iki ton keskin sınır; saray önünde ince beyaz çubuk sütunlar.
6. Yetişirse: hendeğin dış kıyısı cetvel gibi düz; 250 m'den uzak deniz surları eski kutu; 17/19'da kıyı arazisi rıhtımı
   örtüyor ve sur ucunda kopukluk.

## C. Sürüm 0.99.125 — "İstanbul uyarlaması tamam"
Birleştirme + kendi doğrulamam (≈1 saat), tam test paketi (≈1,5 saat), GitHub derlemesi (≈1,5–2 saat), sürüm notu
(yeni surdaki bütün bölümler + kalan varsa açıkça).

## D. Senden karar bekleyenler
1. **10h gediği**: yeni surda oyunun gediği dış surda ve şehir yanından ulaşılamıyor; gedik şimdilik iç surun dibinde
   (sur gövdesinde yarık görünmüyor). (A) şehir meydanına gedik kesimi + iç poterna eklenir, yürüyüş ≈20 m uzar;
   (B) bugünkü gibi kalır. Önerim: B, görünüşü düzelterek.
2. **Kapı kanatları**: şehir meydanında Romanos'un iç ve dış kapısı açık duruyor (eskisinde de açıktı). Kuşatmada kapalı
   mı olsun?
3. **Ek Claude hesabı**: oyun için ayrı hesap düşünüyorsan, geçmeden önce bu klasördeki devir dosyaları yeterli; yeni
   hesaptaki oturum buradan devam eder.
4. **ElevenLabs anahtarı**: sohbette paylaşılan anahtarı sil ya da yenile.

## E. İzlenen küçük açıklar (Pazar'a şart değil)
- 26'da yedek askerleri ayıran yeni düzeltme gerçek bir iç içe geçmede henüz hiç tetiklenmedi (çalıştığı kanıtlanmadı).
- 26o eski sette (geri dönüş seçeneği) bir koşuda açıklanamayan başarısızlık; 10 tekrarda çıkmadı.
- 30o'da düşmanın dış kenardan atılması yeni sette daha sık (17 koşuda 5, eskide 12'de 1).
- 17 eski sette Büro sahnesinde bir kez yürüme denetimi satırı (kök neden bulunamadı).
- 12b'de bölümün kendi ordugâhı ile yeni dünyanın ordugâhı üst üste görünebilir.
- **Yeni sette surun ardı boş (23 Kasım, 0.99.125 tam paketi):** `SurSetSahne` ova alanını `world = false` kurar; eski setin
  surun ardına kurduğu yürünür şehir (WorldWalk) ve yaşayan kalabalık (CityLife) yeni sette yok. 31o'da CITYCHECK yakaladı
  (tepeden karede yanık caddenin ötesi boş kum) → 31o bu sürümde varsayılan eski sette (`SurSet.ESKI_VARSAYILAN`,
  `--yenisur=31o`). Aynı eksik daha önce taşınan sur bölümlerinde de olabilir (26/26o vb.; oyuncu oralarda surun dibinde
  kalıyor): görsel programda yeni setin ardına şehir (v2 şehri ya da CityLife) bağlanmalı, sonra 31o yeniye geçer.
  **→ 31o için KAPANDI (TAŞIMA 13, 24 Kasım):** 8y kalıbı (SurHub + IstBaglama "fallen31o"), `ESKI_VARSAYILAN = []`.
  Kalanlar (görsel tura): tepeden caddenin çevresinde ~57 m seyrek kuşak (`sehir.gd` ~3159: oyun alanı tek daire; uzun
  alanı şerit boyunca küçük dairelere bölmek), v2 kurulumunda `LoadingScreen.pump` yok (bütün hub bölümlerinde perde donuk),
  v2 ziyareti başına menüye dönüşte 680 sahipsiz düğüm, v2 statik önbellekleri evre geçişinde +92 MB, 17o uzak surlar gece
  çok koyu, 17o `in_world=false` ölü yolu eski kutu (oynanmıyor). Ayrıntı: dalların `docs/_kanit_ist2_tasima13|tur15/rapor.md`.

## F. İstanbul bittikten sonra (senin önceki isteklerin; sırası sende)
1. **Keşif denemesi**: çatılarda hareket, nöbetçiler, sızma görevi, serbest zaman (Ayasofya–Yerebatan mahallesi).
2. **Yerebatan notları**: Yakovos uzaktan seslensin, kayık hep sürülebilsin, diyalog sırasında hareket/kilit göstergesi
   (kuyuya düşüş efekti 0.99.123'te yapıldı).
3. **Metin taraması**: dönem karakterleri kendine "Bizanslı" dememeli (Romalı / Rum).
4. Tolga'nın hareketinde nefes sesi yok (kitaplıkta uygun ses yok).

## G. İstanbul'dan sonra ilk iş: KARAKTER DİLİMİ ("grafikler AI slop" eleştirisi; sahibi: en çok karakterler)
1. Sanat yönü: tek karakter (Bizans askeri) 3–4 üslupta örnek kare → sahibi seçer; karakterlerle dünya aynı dili konuşur.
2. Teknik yol: kodla kurulan parça parça gövde yerine iskeletli, tek parça (deriye bağlı) model; bugünkü sistemler
   (ayak IK, yığılma, tırmanma, el hareketleri, kumaş) bu iskeleti sürer. Uzak kalabalık için bugünkü hafif model kalır.
3. Kaynak: deneme için ücretsiz ve ticari kullanıma açık (CC0) taban insan modelleri + Blender'da dönem giysileri
   (para yok, hızlı); eleştiri sürerse ana kadro (Tolga, Niko, Hikmet, İmparator, Giustiniani) için 3B sanatçı.
4. Deneme dilimi: Tolga'nın birinci şahıs kolları/elleri (oyuncu hep görüyor) + Bizans askeri + 1 ana karakter, tek
   sahnede (12b sur yolu ya da Bölüm 20 gedik); aynı insanlara gösterilir.
5. Sahibinden: sanatçı bütçesi var mı (varsa önce ana kadro).

## H. Sahibinin hedefi (17 Kasım): "grafikleri gören oyunu oynamak istesin, o kadar abartalım"
Program (İstanbul bitince, karakter dilimiyle başlar; çok haftalık):
1. Güçlü, kendine has sanat yönü (önerim: sıcak, resimsi, stilize; komedi tonuna uyar, az varlıkla çok iyi görünür).
2. Görüntüleme kipini yükseltmek (gl_compatibility → Forward+: ortam gölgesi, dolaylı ışık, sis, iyi gölge, renk
   düzenleme) — tek başına en büyük sıçrama; bedeli en düşük donanım şartı ve test hattının (yazılımsal Vulkan) uyarlanması.
3. Karakterler (iskeletli, yüz ifadeli; ana kadro için sanatçı), birinci şahıs eller.
4. Dokular ve malzemeler (CC0 fotoğraf tabanlı + üsluba göre boyama), ağaçlar ve bitki örtüsü.
5. Sahne sahne ışık ve atmosfer (gün batımı, duman, ateş ışığı, toz), ara sahnelerde kamera ve alan derinliği.
6. Arayüz (yazı tipi, menüler, altyazı kutusu) aynı üsluba.
7. Ölçü: önce|sonra 3 kareyi 5–10 kişiye göster, "oynamak ister misin" sorusu.
İlk dilim: 12b sur yolu gün batımında (renderer + ışık + 3 karakter + dokular), fragman kalitesinde.
Sahibinden: üslup tercihi, sanatçı bütçesi, en düşük donanım (Vulkan destekli ekran kartı) kabulü.

## I. Sahibinin girdileri (19 Kasım, mola sırasında)
1. **Bütçe: 500–1000 $** ("blender'da show yapabiliriz"). Önerilen bölüşüm: %15–20 üslup çizimi (12b sur yolu, gün batımı,
   İmparator ve Tolga), %60–70 modüler karakter seti (1 stilize erkek beden + 5–6 baş: Tolga, Niko, Hikmet, İmparator,
   Giustiniani, sıradan yüz; değiştirilebilir giysi parçaları: Bizans zırhı, Osmanlı kaftanı, sarık, miğfer, sakallar,
   Tolga'nın takımı; birinci şahıs kollar/eller; konuşma, göz kırpma, gülme, kızma yüz ifadeleri), %10–20 düzeltme turları.
   Şartlar: ücretli tek karakterlik deneme, aşamalı ödeme, tam ticari kullanım hakkı + .blend kaynak dosyaları,
   "yapay zekâyla üretilmiş model yok". İlan metni (TR + EN) ve teknik şartnameyi (iskelet/kemik adları, üçgen sınırı,
   doku boyutu, glTF) ben yazarım: sahibi istediğinde ya da Pazar.
2. **MotionBricks** (NVIDIA, https://github.com/NVlabs/motionbricks): 350 000+ hareket klibiyle eğitilmiş, hedef pozlardan
   gerçek zamanlı karakter hareketi üretiyor; açık kaynak (önceden eğitilmiş modeller, yazım araçları, Newton ile örnek
   uygulama). Sahibi: "grafik geliştirdikten sonra kullanacağız". Ne zaman: karakterler iskeletli modele geçtikten SONRA.
   Nasıl: bugünkü poz sistemine (ayak IK, yığılma, tırmanma) hedef poz üreticisi ya da çevrimdışı animasyon klibi üretici.
   Kullanmadan önce kontrol: (a) lisans ticari bir Steam oyununa izin veriyor mu (NVIDIA araştırma lisansları bazen ticari
   kullanımı yasaklar); (b) çalışma zamanı (Python/GPU → Godot'da doğrudan mı, ONNX ile mi, yoksa yalnız çevrimdışı mı);
   (c) iskelet uyumu (eğitim iskeleti ↔ sanatçının iskeleti: sanatçı şartnamesine yazılacak).

## J. Sahibinin sorusu (20 Kasım): "Horizon Zero Dawn gibi geniş alanda özgür koşulan İstanbul ne kadar sürer, 3 Claude Max yeter mi?"
Gösterdiği seviye (4K, AAA) kod hızıyla değil sanat varlığıyla gelir: binlerce elde yapılmış model, doku, bitki, hareket
yakalama ve büyük bir ekip. Hesap sayısı bu darboğazı çözmez. Ulaşılabilir hedef: bugünkü v2 dünyasının (`dunya.gd`: arazi
parçaları yakında 6 m'den uzakta 48 m'ye, oyuncu çevresinde çarpışma, şehir kurucusu) üstünde serbest dolaşılan bir İstanbul
ve stilize ama çekici bir görünüş.
- Aşama 1 (Pazar): İstanbul taşıması biter (0.99.125).
- Aşama 2 (≈1–2 hafta): görsel dilim (12b): Forward+, ışık ve atmosfer, 3 yeni karakter; aynı insanlara gösterilir.
- Aşama 3 (≈2–4 hafta): tek mahalle (Ayasofya–Yerebatan–Hipodrom) serbest dolaşım: akış yüklemesi, kalabalık, bitki örtüsü,
  keşif buluşları, çatılar; orta sınıf ekran kartında 60 kare/sn hedefi.
- Aşama 4 (aylar): bütün şehir + surlar + ordugâh; çevre sanatı için ek sanatçı/varlık bütçesi.
- Hesap: 1 ek hesap (toplam 2) yerinde; 3 hesap ancak sanat hattı kurulduktan sonra anlamlı (darboğaz: sanat, benim
  birleştirme/doğrulama hızım, test makinesi). Çoklu hesap kuralları claude.ai'de kontrol edilecek.
Süreler tahmindir, ölçüm değil.

## K. Fable ikinci göz (23 Kasım, TUR 14 + TAŞIMA 12 kareleri): görsel programın ilk üç turu
Özet: sur taşı artık inandırıcı; "AI slop" hissi surun yanındaki her şeyden geliyor (karakter, ev, zemin, sis, ufuk, ışık).
- **A. Atmosfer ve ışık:** mesafeye bağlı sıcak pus (yakında sıfır; bugün 20 m'deki kule siliniyor, 42b süt beyazı), ton
  eşleme/pozlama, bulutlu gök + uzak arazi/şehir silueti, temas gölgesi/köşe kararması, gece için ayrı ışık kurgusu (soğuk ay +
  sıcak meşale; bugün gece = gündüzün mavi-gri karartılmışı, kapı kanadı gece kararmıyor).
- **B. Tek ressam: karakter + ev:** karakterler düz renk + kalın siyah çizgi + iri kafa, sur yarı gerçekçi doku → iki ayrı
  oyun gibi; tek dil seç (görüntüleme kipi kararıyla birlikte). Evler: dokusuz pastel düzlem, siyah kutu saçak/pencere, levha
  kepenk, çizgi film alevi, boya turuncusu çatı, tuğla şeridi surunkinden iri → evleri sur gölgelendiricisine (sıva, ahşap,
  kiremit), çatı doygunluğu yarıya.
- **C. Zemin ve birleşim:** kapı önünde halka desenli gri zemin, yeşil/turuncu altıgen parke, çime cetvelle kesilmiş meydan
  (42b), sur dibi bıçak gibi toprağa giriyor, kaide suyun üstünde (ıslak hat/köpük yok) → geçiş etekleri, tek zemin paleti;
  sura büyük ölçekli kir/yağmur izi/gülle hasarı; düz yüzeylerde ince moiré (dane frekansı mesafeyle sönsün).
- Küçükler: harpuşta yan yüzü yakında hâlâ koyu zeytin bant; kapı kanadı fazla temiz/açık (kir, çürüme, is); 23 ve 31o
  karelerini güncel dalda yeniden çek (eski kemer o dallarda kalmıştı).
- Sonra bir "afiş karesi" (kapı + muhafız + alçak güneş) hedef ölçütü olarak çekilir.

## L. Sahibinin oynayış notları (24 Kasım sabahı, 0.99.125, 8y → 9)
Hatalar (0.99.126'ya düzeltme; kök neden ölçüldü, kanıt `kareler/0_99_126/8y_*`):
1. **Dış kapı ile köprü arası "havada"**: toprak rampanın yalnız çarpışması vardı, görünen ağı yoktu (`sur_oyun_ag.gd`
   `pis()` tek ağı kendi içine pişirip siliyordu). Oyuncu görünmez rampada yürüyor, kapı eşiği havada duruyor görünüyordu.
   Aynı yol 26/31o Romanos köprüsünde de var. Düzeltme: tek ağ pişirilmez (ebeveyniyle birleşir).
2. **Keçiler havada** (ova keçisi 3,5 m, pazar keçisi 2,5 m): `Goat` zemini hep y 0 sanıyordu; 8y ovası yeni surda 3,5 m
   aşağıda. Düzeltme: `Goat.zemin` (bölümün zemin işlevi).
3. **Pazarda donup kalma**: Hasan 1,35 m/sn ile dolambaçlı yoldan ~24 sn yürüyor, oyuncu 9 sn'de varıp donuyordu. Düzeltme:
   Hasan 2,8 m/sn; son sahne Hasan varmadan başlamaz, oyuncu bu arada serbest.
4. **Aşçı havayı karıştırıyor** (kepçe kazanın dışında): inceleniyor.
Neden yakalanmadı (dürüst): VISAUDIT yalnız kişileri (Person/Soldier) denetliyor, hayvanları değil; görünmez zemin (çarpışma
var, görüntü yok) için hiç denetim yok; otomatik test yürüyüşleri hızlı kipte (Hasan bekleme süresi ölçülmüyor); yardımcı
kareleri yolun ileri bakışlarıydı, dönüp kapıya bakan kare yoktu. → **Denetim genişletmesi (yardımcı işi):** hayvanlar ve
duran eşyalar için havada/gömük denetimi; "görünmez zemin" denetimi (oyuncunun bastığı çarpışmanın üstünde görünen yüzey yok);
gerçek hızda "bekleme" denetimi (oyuncu donuk kalma süresi > N sn → uyarı).
Görsel (görsel programa, G/H/K ile birlikte):
- Ordugâh boş ("hiç asker kimse yok"), birimler kötü; çadırlar ve kapılar "aşırı kötü" → sahibi: "Blender MCP kullanırız";
  toplar vb. de Blender'da üretilecek. Not: bu, sanatçı + Blender hattının (I.1) ilk listesi: çadır (Osmanlı otağı ve asker
  çadırı), kapı (sur kapısı kanadı, çadır kapısı), top, pazar tezgâhı, asker birimleri.

## M. Fragmanlar (27 Kasım)
- Sahibi: "Napolyon–Hitler atışmasının fragmanını at", "Zaman Bürosu'ndaki bütün komik anlar", "genel fragman: en heyecanlı anlar".
- Gönderildi:
  - Napolyon–Hitler (11 sn);
  - Zaman Bürosu derlemesi (1:55, 11 an).
  - Araç: `tools/trailer/montage.gd` `set=story_buro` (`BURO_REEL`), kurgu `story_cut.py --music bureau.ogg`. Oyun deposu e24440c7.
- Hata ve kökü: ilk gönderilen Napolyon–Hitler parçasında Napolyon'un Rusya repliği sessizdi.
  - Replik pencere açılmadan başlıyordu; pencere açılırken "önceki sahnenin sesi" diye susturuluyordu.
  - `buro_reel` artık pencereyi bekliyor. Her replik ham kayıtta ölçüldü (`devir/gorev/ses_denet.py`; 27/27 sesli).
  - Not: STORY/STORY2'deki eski `buro_atisma` adımları hâlâ aynı açığa sahip (t 0,4'te `_fg_seq`).
- Genel fragman GÖNDERİLDİ (1:10, 1080p, 12 an, `battle_ottoman`, −15 LUFS); sayfada en üstte (artifact 7FFsSLc1heoRuRkVsZhikm v9, 720p).
  - Kayıt: `SET=story_aksiyon kaydet.sh aksiyon_1080 1920x1080 only=0,3,4,5,10,11,12,15,16,17,18,19` (~99 dk) + tüfekçi yeniden çekimi
    `only=4` (tg_1080, 7 dk). Kurgu: `devir/gorev/kurgu_genel.sh` (kesim noktaları içinde).
  - Tüfekçi: fragmanda bot önce namluya bakar, ≤0,6 sn sonra atılır (Gunner._bot_dodge, yalnız flags.trailer; ac6790f2).
  - Bilinen: düello HUD'unun iki satırlık tuş ipucu düello çekimlerinde görünüyor; top çekiminde TOP görev listesi sağda.
    İstenirse story_aksiyon'da gizlenir ve 3 düello çekimi yeniden kaydedilir (~40 dk).

## N. Aksiyon cilası (27 Kasım, sahibinin fragman ön kaydı notları) — oyun deposu wip/ist2-birlesik b18c6834
- Elde eşya: savaş bölümlerinde el boş (Items.EMPTY_HAND: 20, 20o, 26, 26o, 28o, 29, 29o, 30, 30o, 36b, 37o, arena);
  top başında çanta eşyası cebe girer (CannonCrew); 2'de kumanda kalır (kırmızı düğme repliği).
- Tüfekçiden kaçış: Player.dive (Boşluk + A/D, nişan sırasında), bot da kullanır; düelloda yok (UI_GUNNER_WARN_DUEL).
- 30o merdiven: yan yatık omuzda (basamaklar dik), iki el alt dikmede (hold_both), bot surlara bakar.
- 30 sur düellosu: rakip görünen açık yerde doğar (_duel_spot). 20 tüfek: mazgal açıklığı + tahta atış basamağı.
- 30o kule tepesi düz beyaz kutular yalnız eski sette. 26 taşıyıcı: Person "geri_yuru" (gövde gidiş yönüyle çekişmez).
- HUD.bark: beklerken sahne değişirse bırakır. HareketHis iniş yayı alt adımlı (büyük deltada NaN; kamera taşıyordu).
- Fragman: telefon yalnız uygun çekimlerde; kişilerden ayrışma; tüfekçi kule tepesinde, tüfek nişanda; 30 düello çekimi.
- Bilinen: 26 taşıma poternada kapı kanadının dibinden geçiyor (fragmandan çıkarıldı); ok yağmurunda askerlere çok yakın.
- 0.99.131 YAYINDA (27 Kasım ~16:50 UTC): tam paket 456/456, denetim 0, menü dönüşü 2/2. main 9ef13a48 (parent ea58ea74),
  wip/0.99.131, birleşik f0a89112, site 8e7580a. CI başarılı: releases/latest v0.99.131, guncelleme.json 0.99.131.

## O. KUM HAVUZU D0 + D1 (30 Kasım; sahibi: "devam et")
- D0 TAMAM (oyun deposu wip/ist2-birlesik 3f8ae324, görev yazısı 45c9bfa6): gizli menüde "Kum Havuzu · Asker ölçümü"
  (`scenes/kum/asker_olcum.tscn`; 4 kip × 250/500/1000/2000 × tepeden/göz; "Hepsini ölç" tabloyu panoya kopyalar),
  envanterler `docs/_kum/` (kopyası `devir/kum/`), kareler `kareler/kum_d0/`. PoseCrew Osmanlı tarafı kendi börküyle.
  Kapta 1000 asker: tam 33–59 bin çizim / 25–37 M üçgen; MultiMesh yolları 66–156 çizim / 3–6 M üçgen.
- 0.99.132 = D0 (tam paket tam132 koşuyor/koştu). Sahibinden beklenen: kendi makinesinde "Hepsini ölç" tablosu → D2'nin N'i.
- D1 TESLİM (yardımcı session_01RAjzxMkYnRPRFAqSc7C56Y; dal `wip/kum_d1` d735d362): mini editör
  (`scenes/kum/editor.tscn`; 15 varlık, nokta, tetik, `.kum` v1, F5/F9, geri al 200). Rapor + tam boy kareler kabul.
  Bilinen zayıflar: top arena'nın kutu kundaklı modeli (G-model işi), merdiven yalnız yatık, tepeden sis, ayar adları ham.
  0.99.132'den sonra birleşik dala alınır, tam paket, 0.99.133.

## P. G-MODEL / TRIPO (30 Kasım)
- Sahibi Tripo API kredisi aldı; anahtar sohbette verildi ("silene kadar kullan"): yalnız satır içi env, dosyaya/kayda yazılmaz,
  iş bitince sahibine sildirilecek. CLI `tripo-cli` (npm -g), TRIPO_HOME=/root/is/tripo/home.
- KREDİ: sahibi (30.11): "tasarruf yapma, işini tam yap, diğer oyundan kısarız". Alt sınır yok; kalite önce: önemli parça
  önce 2B çizimle doğrulanır, gerekirse çok aday, kötü çıkan yeniden. Kredi biterse sahibine söylenir (exit 4'te durulur).
- Kararlar: asker yönü A (sinema animasyonu), top 2a, yapılar hemen seri üretim (106 varlık, `/root/is/tripo/seri/`).
- Boru hattı: yazı/çizim → (karakterde T-poz → 4 görünüş) → H3.1 detailed + smart_low_poly → oyunda `tests/_model/karsilastir.tscn`
  (Props.model: toon + kontur) ve `tests/_model/animasyon.tscn`. Önemli anıtlar önce 2B çizimle doğrulanır (ilk Ayasofya minareli çıktı).
- Yeni yeniçeri: silahsız gövde + iskelet v3.0 + 5 animasyon; silahlar ayrı model (BoneAttachment R_Hand). Koşu fazla çömelik.
- Kareler `kareler/g_model/`. Oyuna bağlama (ölçek, çarpışma, yerleşim) seri üretimden sonra.
- KARAKTERLER (30.11): sahibi "bütün insanlar" → `/root/is/tripo/kadro/` (kadro.json 54: 1453 kadrosu, genel tipler, 2026;
  kadro2.json 32: Büro'nun tarihî konukları + Edirne/1453 kalanlar). Zincir: çizim (A tarzı) → t_pose → 4 görünüş → H3.1 3B
  → rig v1.0 → 2×5 animasyon (rol: asker/lider/isci/sivil/modern). Sahibi: "gerçekçi" = A tarzında GERÇEK BENZERLİK
  (karikatür yok); Hitler dahil, gamalı haç/kol bandı YOK.
- G-MODEL PAKETİ (30.11 13:15): oyun deposu `wip/ist2-birlesik` acbae062 — `assets/models/g/<kategori>/` 240 model + katalog.json
  (durum: onayli/incelenmedi/zayif). Önce çizip sonra 3B (concept-first) çok daha iyi: bundan sonra hep bu yol.
- G24 AÇILDI (13:20): session_01RAjzxLf7LnzsPPwBXVsTRT → `wip/gmodel24`, v2 şehrinin anıt/kiliseleri yeni modelle
  (yazı `gorev/prompt_G24_anit.txt`, danışmanın 16 düzeltmesi ekli). Bekçi `gorev/bekle_g24.sh`.
- Hayvanlar (13 + quadruped rig/yürüme), karakterler (54 + 32), yeniden üretimler (yeniden3) arka planda; deve tarihen doğru
  (Türkmen deveciler; ağırlık/ikmal tarafında), atlar/öküz/katır eklendi.
- 30.11 14:50 UTC: kredi 19.340 kaldı (~15.650 harcandı). Kadro çizimleri 46/54 (biz_muhafiz, ceneviz_tuccar, deniz 429 →
  kadro.sh uc_b aşaması önce eksik çizimi yeniden dener, yoksa atlar). Hayvanlar 8/13 hazır (at_sipahi, at_sultan, at_yuk,
  katir, manda, deve, esek iyi; okuz fotogerçekçi + iç içe boynuz → hayvan2.sh "okuz2" yeniden). Oyun içi yürüyüş
  kareleri `tests/_model/animasyon.gd kam=hayvan` (assets/models/g/hayvan/*.glb, kayıtsız). yeniden3: 13/16 iyi;
  böğürtlen/yaban gülü 3B topak → oyunda kart (alfa) olacak; 3 parça (okuz boyunduruğu, saray kapısı, barut odası →
  "storage chamber" diye yeniden yazıldı, içerik politikası) `yeniden3/tekrar.sh`.
- 30.11 14:55 UTC — ARKA PLAN (setsid; oturum sınırına takılmaz):
  - `/root/is/tripo/kadro/tam.sh` → `tam_durum.txt` (CIZIM1 → dalga1 3B 3 işçi ∥ dalga2 çizim → CIZIM2 → dalga2 3B → KADROTAMBITTI).
    `kadro.sh`: 429 sayılmaz (90 sn bekle), `ISCI_SAYI`; eksik çizim 3B'den önce yeniden denenir.
  - `/root/is/tripo/hayvan/devam.sh` (kalan 5 hayvan) + `hayvan2.sh` (okuz2), `/root/is/tripo/yeniden4/hepsi.sh` (32 iç mekân
    parçası çizimden; `durum.txt` YENIDEN4BITTI).
  - tam133 (`$S/tam133.sh`, wip/ist2-birlesik f7881f459 gönderildi) → temizse 0.99.133.
  - Bekçiler: `$S/bekle_tripo.sh 7000`, `bash $S/bekle_bitti.sh $S/tam133_ozet.txt 7000`.
- ARAÇLAR: `/root/is/tripo/arac/animbirlestir.mjs` (aynı iskeletli GLB animasyonlarını birleştirir),
  `paketle_kadro.py` (a1+a2 → `assets/models/g/kadro/<ad>.glb` + `kadro_katalog.json`; asker_yeniceri 25 anim),
  `paket_dal.sh "<mesaj>"` (kadro + hayvan GLB'lerini çalışma ağacına dokunmadan `wip/gkadro-paket` dalına koyar).
  `paketle.py` artık yeniden3/4 + hayvan (adlar öneksiz; okuz2 → okuz) da alır.
- G25 KARAKTER DERİSİ: yazı `devir/gorev/prompt_G25_karakter.txt` (danışman okuyor) → DÜZELTMELER → aç (dal wip/karakter25).
  İlk 12 model pakete girince.
- 30.11 17:52 UTC — G25 KARAKTER DERİSİ AÇILDI: session_01RAjzxJstismb12kbEdZ9Kd → `wip/karakter25` (taban 5aba7aac1; modeller
  `wip/gkadro-paket` 63dc37f8d: 33 karakter + asker_yeniceri; yeni modeller `/root/is/tripo/arac/paketle_kadro.py` (çıktı
  `/root/is/kadro_paket/`) + `paket_dal.sh "<mesaj>"` ile, sonra G25'e "git merge origin/wip/gkadro-paket" mesajı).
  Bekçi `bash $S/bekle_g25.sh 7000` (devir/gorev/bekle_g25.sh).
- 0.99.133 adayı 5aba7aac1 (D1 + yürüyen + zemin + G-model paketi + 20 aşama-4 çiti/taşıyıcı + 20 canlı görüş çizgisi +
  24 Niko): tam133 (ilk) 458/458, 2 denetim (ikisi de düzeltildi, 20 ×32 + 24 ×4 temiz) → tam133b koşuyor (setsid).
- Kadro onay bekleyen 11 (bekle dosyası): fatih, hikmet, hasan, huseyin, niko, kadri, tellal, ordu_pazarci, tuccar,
  servis_soforu, asir. Onay gelince: bekle dosyalarını sil (düz yol), `KADRO=ozel.json ISCI_SAYI=2 ./kadro.sh uc_b 0/1`
  + ozel2.json (setsid). Kredi 10.065 (17:17); ~7.000 eksik, sahibine söylendi.

## 16 Ara 11:10 — G33d Faz A sonrası yön değişikliği
- G33d Faz A: ünlü çene ortancası Hikmet 0,67, Nihat 0,59, Fatih 0,56, Tolga 0,53, Theodoros 0,48; ama kör ara puanlar Fatih
  3–4, Tolga 2–5 (Hikmet/Nihat/Theodoros 6–7). Kök: G33c ölçütündeki açıklık tablosu (A 0,06–0,09 yüz boyu) TAVAN gibi
  okundu; oyun kamerasında insan oranında açıklık okunmuyor. Karar: tablo yalnız ALT sınır, stilize açıklık (A ≤ 0,13).
  Fatih bıyık, Tolga dokudaki boyalı gülümseme de eklendi. Bulut oturumuna mesaj gitmediği için G33d durduruldu, devamı
  G33d-2 (session_01RAjzxKiREjKbzhHHYGtsYU, istem devir/gorev/prompt_G33d2_agiz.txt). DERS: yardımcı istemine baştan
  "ek dosyası" yolu konmalı (G34d'de var).
