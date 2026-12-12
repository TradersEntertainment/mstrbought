# W17-CV (C alanı sınaması) ara bulgular
## Kurulum
- Asıl ağaç HEAD artık a3d6cd17 (31ea0efd + 2 commit: 9f7ea93f "Konuşma eli" kavrama.el_bilgi cik0 / RAHAT, rig jest; a3d6cd17 deri).
  a/ = HEAD a3d6cd17 archive. proj/ = a + yama (git apply -p2 temiz). p0/ = a/scripts + proj/tests,tools (ölçü satırları için).
- git -C asıl apply -p2 --check /root/is/w17/c/yama.diff: TEMİZ (HEAD a3d6cd17 üstünde).
- model/LISTE.txt yok (rapor "modeller: yok").
## Ölçümler (p0 = önce, proj = sonra)
- Fatih form: p0 orta 1.260 alt 1.137 bas 1.500; R bk80 sapma -51, L bk80 sapma -51; YAN2 alt_tasma 2.5; BASBAKIS (bas_yaw yok) 10.
  proj orta 1.304 alt 1.182; R bk55 köşe13 sapma -35, L bk55 köşe22 sapma -34; alt_tasma 0.1; KESISIM 0/0; BASBAKIS 4.
  Kare on34: sonra yakın el (sağ) daha açık, avuç yukarı-dönük köşeyi alttan tutuyor (ağır değil; tepsi değil).
- p0 Nihat form: orta 1.240 alt 1.118; sapma R -45 L -41; alt_tasma 2.7. Theodoros: orta 1.299; sapma -45/-38; alt_tasma 0.9;
  diger_gecis R 156 (Hand), L 171 (Hand) (KESISIM 0).
- KAPSAM DIŞI KULLANIMLAR (kod okuması): chapter12._letter_model 24×32 cm (mühürle ~1,1–1,3 cm) Fatih OKUR (12: 356/368)
  ve iç oğlanı GÖSTERİR → uzun (≥25) → yeni uzun-yaprak cezaları ona da uygulanır; raporda ölçülmedi. Vlad (Edirne 1443)
  0,2×0,27×0,004 kâğıt okur (ince+uzun: OKU_BAS + uzun cezalar; çocuk); imparator/Lütfi/Theodoros ch7 form okur;
  1977/2026 figüranları 36×26×1 cm gazete okur (uzun ama ince değil). Tezkire (12) ince (0,8 ölçekle 6,8 mm).
- proj Nihat form: orta 1.302 alt 1.181; sapma R -39 L -36 (rapor -32/-37; hedef ≤35: R tutmadı); alt_tasma -1.0.
  Theodoros: orta 1.351; sapma -35/-35; alt_tasma -0.1; KESISIM 0/0; diger_gecis R 156→0, L 171→185 (Hand; değişmedi).
  Kareler (on34): Nihat/Theodoros yakın el köşeyi kavrıyor, kâğıt göğüste; gerileme görmedim.
- Ajan montajı son_goster_*: SONRA yan2'de form neredeyse kenardan (ince şerit yumruktan çıkıyor); 'on'da satırlar
  seçilmiyor (önce seçiliyordu) → kendi koşumda bakılacak.
- Hikmet form (HEAD tabanı!): p0 R sapma -30 bilek -2, L sapma -54 bilek -18, orta 1.272, alt_tasma 2.6.
  proj R sapma -39 bilek -10, L sapma -52 bilek -48 (GERİYE KIRIK: -18→-48), orta 1.320, alt_tasma 1.4 (şiş azaldı, gitmedi).
  R elde hiçbir aday 3,5 cm yan şartını sağlamıyor: uc=8.0cm cezası, puan 65–81. Raporun Hikmet tabanı (-65) 31ea0efd'den;
  HEAD'de (cik0 sonrası) taban -18 → yama Hikmet sol bileğinde gerileme.
- GÖRSEL GERİLEME (Fatih form, 'on' oyuncu yönü): önce iki el yan kenarı yumrukla kavrıyor (başparmak önde); sonra iki el
  alt köşelerin ALTINDA avucu yukarı açık, parmaklar kâğıdın ardında — inceleme14'ün "tepsi" görünümü geri geldi
  (k/z_fatih_on_el.jpg). Ajanın kendi montajında (c/k/son_oku_fatih.jpg fin_form/on) da aynı. on34'te yakın el açık avuç.
  Nihat/Theodoros önden: belirgin değişiklik yok. Hikmet önden: kâğıt üst kenarı çeneye yakın (yüzü örtmüyor).
- Mektup (Handover 22×14) 4 kişi: p0 = proj birebir (büküm/köşe/iniş aynı; sapma Fatih -66/-68, Nihat -66/-63, Hikmet -28/-66
  (L bilek -77, tabanda da), Theodoros -64/-56); KESISIM 0. Gerileme yok.
- Hikmet kartı: isaret_gecis -22.6 → -22.6; sol el ölçüleri aynı; kart orta 1.350→1.364 (baş 1.492→1.507: beden oynaması).
- GÖSTERME (goster_kare alici=0,3 ≈ oyunda Sultan'a dönük): p0 → proj
  iç oğlanı: orta 1.315→1.294; yuz_ileri -17→0; Middle4 ic/alt -2.0/-2.0 → 1.4/1.4; Ring4 ic -4.6→-5.1 (alt -2.9→2.4);
  Pinky4 ic -5.4→-7.0 (alt -4.8→0.8); Index2 d 2.8→2.8; kose_el 2.9(Index1)→1.4(Ring2); dirsek_dis 3.6→3.9; KESISIM 0.
  Nihat: orta 1.301→1.315; Middle4 -2.0→2.2; Ring4 ic -4.6→-3.2 (alt 2.8); Pinky4 ic -7.0→-3.7 (alt 1.0); Index2 d 2.8→3.4 (>3,0);
  kose_el 3.4→1.2(Pinky2); dirsek_dis 4.4→3.4; KESISIM 0.
  NOT: raporun "Middle4/Ring4/Pinky4 alt" satırında ÖNCE değerleri ic, SONRA değerleri alt; görevin ölçütü Ring4 ic ≥0 → Ring4 ic
  iki kişide de <0 (yüzük/serçe yan kenarın dışında yumruğa kıvrık). Alıcısız (10a Nihat → oyuncu): yuz_ileri -17 kalır.
- Gösterilen mektup (alici=0,3): iç oğlanı Middle/Ring/Pinky alt -3.8/-6.8/-9.2 → -1.7/-0.1/-1.8; Nihat düz takımda kalıyor
  -3.7/-6.3/-8.7 → -1.7/-4.0/-6.0 (iyileşme, hâlâ alt kenarın altında); KESISIM 0.
- Tezkire (0,6 ölçek, gösterilen): p0 = proj; KESISIM 9.4/7.1 cm (başparmak içinden) ÖNCEDEN VAR, yama değiştirmiyor.
- Kareler gösterme (g/a_g_al03 ↔ g/b_g_al03): yan2'de SONRA form kameraya kenarından bakıyor, yumruktan dikilen ince şerit
  (Nihat ve iç oğlanı; k/z_g_ic_yan2.jpg). 12_nihat_goster_3yan şikâyeti "form yumruğa saplanmış" sürüyor, iç oğlanı 3yan
  (önce 7/7) için "çubuk/şiş" riski. 'on'da satırlar SONRA seçilmiyor (yüz güneşe tam dönük: kum ovası ışığında doyma;
  oyun içi ışıkta ayrıca bakılmalı). Önden el: işaret+orta yüzde, yüzük/serçe kıvrık — önceye göre daha doğal.
- Ek okuma (oku_kare_v; p0 → proj):
  * imparator form (7. bölüm _give_form): orta 1.247→1.292; sapma -30/-48 → -35/-37; alt_tasma 2.8→-0.9; KESISIM sağ 0.0 →
    0.6 cm [L_Hand] YENİ KESİŞİM (ölçüt 0); sol Pinky4 ic -0.2.
  * Lütfi form: orta 1.211→1.271; sapma -53/-45 → -30/-30; alt_tasma 3.8→-0.1; KESISIM 0 (iyileşme).
  * Vlad kâğıdı (Edirne, 20×27×0.4): orta 1.267→1.296; R bilek 26→35, sapma -22→-31; L sapma -59→-60, bilek -10→-26;
    alt_tasma -0.1→-0.8; KESISIM 0 (diger_gecis 164/155 → 169/146, önceden var).
  * 12. bölüm mektubu (24×32, mühürle 1,3 cm; Fatih okur): yükseklik değişmez (orta 1.248, alt 1.113 kemer altı: kural gereği
    ince değil); sapma -46/-48 → -35/-36; alt_tasma 1.8→2.1 (şiş sürüyor); KESISIM 0.
  * 2026 figüranı gazete (36×26×1): orta 1.273→1.284, alt_tasma 3.0→0.1; KESISIM 0.
  * Fatih tezkire (12; 0,8 ölçek, ince ama kısa): değişmez (orta 1.251→1.239 koşu oynaması); KESISIM 0.
  * BASBAKIS Fatih bas_yaw 0.45: aci/yaw 24/26 → 5/0 (madde 8 tutuyor).
- yan2 okuma (k/z_yan2_nh.jpg, k/z_fatih_yan2_el.jpg): Nihat/Hikmet/Fatih'te kâğıdın alt ucu artık yakın elde bitiyor, "şiş"
  görüntüsü gitti (madde 3 görsel olarak tutuyor).
- Hikmet sol el yakın (k/z_hikmet_L.jpg): sonra bilek yukarı kırık, el manşetten geriye kalkık.
## HÜKÜM (taslak)
- ENGEL: Fatih formunda oyuncu yönü/on34'te eller alt köşelerin altında avucu yukarı ("tepsi") — inceleme14'te reddedilen
  görünüm, 1d4627f4'ün giderdiği; sapma cezası (2,0/°) OKU_P_AVUC_YUKARI'yı bastırıyor.
- ÖNEMLİ: Hikmet form sol bilek -18→-48 / sağ sapma -30→-39 (HEAD tabanında gerileme; raporun tabanı bayat 31ea0efd);
  imparator yeni KESISIM 0,6 cm; gösterme 3yan'da form kenarından şerit; ölçüt dışı kalanlar (Nihat R sapma -39, Index2 3,4,
  köşe yumrukta 1,2–1,4, Ring4 ic<0); rapor ölçüsü karışık (ic/alt).
- KÜÇÜK: _goster_donuk'ta `al is Node3D` is_instance_valid'den önce (serbest bırakılmış düğümde GDScript hatası); OKU_BAS
  yorumunda "en çok" → "en az"; test sahnesinde satırlar güneşte doyuyor.
