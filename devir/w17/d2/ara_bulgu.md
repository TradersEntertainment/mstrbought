# W17-D2 ara bulgular (Nihat2: L manşet/saat, balon üst kol, yen ağzı/el)
## 0. Kurulum
- HEAD a3d6cd17 (31ea0efd'den 2 kayıt ileri: konuşma eli + onkol_onar). a/ = archive HEAD. proj/ kuruldu (assets/models/g/kadro
  gerçek dizin + dosya bağları; .godot/imported cp -rs bağ ağacı). Katalog "bayt" dosya boyu DEĞİL (158'de 1 eşleşme) -> yamaya girmez.
- nihat2.glb: 10686 köşe, 9214 üçgen (9070 + ucgen_ek 144), TEXCOORD_1 (gece emisyonu, deri = UV), COLOR_0 (alfa kontur/etiket),
  JOINTS u8, gömülü tek jpg (dışa çıkarılır: nihat2_Color_70b1...jpg).
## 1. Manşet (görev 1) — proj/tools/model/manset_ayna.py denemeleri (deneme/*.glb, k/*.jpg)
- Yöntem: L bant köşeleri (Hand çerçevesinde t -0.045..0.012 çekirdek, rampa .025/.018) R manşet yüzeyine aynalı en yakın
  noktaya; topoloji/UV/COLOR_0/indis AYNEN (araç kendisi bayt denetler). UV aktarımı YAPILMAZ (atlas 1303 ada, bantta ~60):
  doku yeniden pişirilir (L bant tekselleri R dokusundan, ışın/en yakın). JPEG özgün nicemleme tablolarıyla.
- m1 (en yakın) saat gitti, kenar tırtıklı; m7 (katman bilinçli + dış ışın) açılımda (ac1.png) L≈R. Godot model_bilek uzak .35:
  sırt (0-2,7) temiz; AVUÇ (3-5) yeni buruşuk beyaz leke (özgünde yoktu) -> GERİLEME. m8 (ışınla köşe) kaotik, m9 kara testere: ret.
- Katlanan üçgen (ters.py): özgün 1, m7 19 (3.6 cm2), gevşetme ile 5. Sektör sınırlama (--aci 302,48,22 / 300,55,30) lekeyi
  gidermedi. Yakın (uzak .16) k/m_mbz.jpg, m_mbz2.jpg: ms302 görünüm 1-2'de hâlâ buruşuk beyaz+kahve, 3-5 yan siluette buruşuk.
  Görünüm eşlemesi: L i <-> R (8-i)%8 (yen cebi L6 = R2).
- KÖK (yakın + r_an.py): en yakın noktaya izdüşüm köşeleri (t, açı) boyunca KAYDIRIYOR -> katlanma; ayrıca bilek "kapağı"
  (eksene yakın iç disk, r .004-.02) ve R'de yenin örttüğü yerde L teni dış yüze çekiliyordu (3 cm kayma) = avuç lekesi.
- YENİ YÖNTEM (r4, araç hesapla_r): RADYAL YÜKSEKLİK ALANI. Düğüm yalnız eksenden dışa yönde taşınır (t, açı sabit; kayma yok):
  örtülü değil ve kaynak dış yüzünün DIS_PAY=.006 altından yukarıda -> kaynak dış yarıçapı; öbürleri min(r0, dış-ic). Doku:
  dış yüzde en dış kesişim, derinde yarıçapı en yakın, içe bakanda en yakın içe bakan. ters üçgen 1->3 (1.6 cm2), kayma maks .008.
  Godot model_bilek (k/m_mb_r4.jpg: satır özgün L / r4 L / aynalı R): saat 8 açıda gitti, avuç lekesi yok; manşet R gibi ince
  beyaz bant (yakında kenar biraz düzensiz, k/m_mbz_r4.jpg). Kabul -> araç yalnız radyal yönteme indirildi.
## 2. Balon üst kol / boru ön kol (görev 2) — proj/tools/model/kol_incelt.py
- w16 profil2 ölçüsü (eklem ekseni çevresi r) YANILTICI: nihat2'de eklem ekseni kesitin kenarından geçiyor (kes_bak: 24 dilim
  0,4..10,7 %H, yarısı boş). KESİT MERKEZİ ölçüsü (arac/profil4.py): üst kol r_m L 5,3-4,8 / R 5,5-4,9 (hikmet 5,3-4,6 ama 12,8
  boy; asker_yeniceri 4,8-4,2); ön kol 4,7->4,0 bilekte incelmiyor (asker 4,1->2,9, hikmet 4,4->3,2).
- İlk deneme (eklem çevresi, iç yüz dayanaklı, hedef 5,5->4,5): kesit eksenden kayınca ölçü büyüdü (R 5,9->7,1) -> ret.
- Son: kesit merkezi r_m tavanı; üst kol 4,7->4,3 İÇ YÜZE dayalı (T-poz altı = kol sarkınca gövde yanı), ön kol 4,3->3,3
  merkeze dayalı, rampa el kökünde (bilek+3 cm) biter. Sonuç (profil4): üst kol r_m L 5,3/5,2/.../4,8 -> 4,9/4,7/.../4,4,
  R 5,5 -> 4,9..4,4; en L 10,9->10,2 (t=.25), 10,0->9,0 (t=.55); ön kol r_m L 4,7..3,4 -> 4,4..3,3, R 4,7..4,0 -> 4,3..3,4.
  İç yüz (ic_once/ic_sonra) üst kolda aynen. bosluk3 (sarkık kol LBS): üst kol ortası boşluk L 5,97->5,97, R 7,05->6,97;
  dirsek L -0,07->-0,07, R -3,86->-3,91 (büyüme 0; sınır +0,3). Dış yüz L 19,95->19,15, R 20,87->19,64 %H.
## 3. Yen ağzı / el (görev 3) — arac/agiz.py
- Yen ağzı (bilek gerisi kesit eni) / avuç eni: nihat2 L 1,18 R 1,19 (oyunda el_k .767 ile 1,54/1,56); asker_yeniceri 1,22
  oyunda, fatih 1,02-1,11, hikmet 1,41-1,56, theodoros (cüppe) 2,7. Kol inceltme sonrası nihat2 oyunda 1,36/1,34.
- el_k değiştirilmedi: sahibin "el orantısız" isteği (EL_HEDEF) Nihat için konmuş; küçültmeyi azaltmak eli büyütür. Yen ağzı
  modelde daraltıldı (ön kol tavanı), ön kol boyu değişmedi (kemikler aynı).
## 4. Son GLB: model/assets/models/g/kadro/nihat2.glb = kol_incelt(manset_ayna(özgün)); jpg dışa çıkarıldı; içe aktarma
  imp/ (6 sn); .scn/.md5 + jpg .ctex/.md5 + jpg.import (generator md5 değişti) proj'a gerçek dosya. Köşe 10681 (özgünle aynı).
  Kavrama.el_bilgi + parmak_olc (w17olc/el_olc.tscn, GLB çalışma anı): L/R tüm değerler özgünle birebir.
- Hedef 4,7->4,3 / 4,3->3,3 ile oyun karesi (k/m_goster_yakin.jpg) üst kolda görünür fark vermedi -> 4,5->4,1 / 4,2->3,2
  (deneme/n2_kol_b): üst kol r_m L 5,3..4,8 -> 4,7..4,2, en 10,9->10,0 (t=.25), 10,0->8,7 (t=.55); R 5,5..4,9 -> 4,7..4,2;
  ön kol L 4,7..3,4 -> 4,4..3,2; R 4,7..4,0 -> 4,3..3,3. Boşluk L 5,97->5,96, R 7,05->6,95; dirsek -0,07->-0,07, -3,86->-3,92.
  Yen ağzı/el oyunda L 1,54->1,32, R 1,56->1,31. SON GLB budur (md5 3fd89c2c...).
- Saat (k/m_goster_yakin.jpg sütun 1): önce bilekte gümüş kadran; sonra yok, beyaz manşet (küçük koyu kırışık iz kaldı).
## 5. Son doğrulama + manşet kalıntısı (sıkıştırma sonrası)
- k/m_mb_son.jpg (model_bilek, son GLB; satır özgün L / son L / aynalı R): saat 8 açıda yok; ama L manşet bandı yakında
  gri-mavi lekeli/buruşuk (R temiz beyaz). k/m_os_oku.jpg: oyun uzaklığında ön kol/yen ağzı incelmiş, manşet beyaz.
- r5 denemesi (derin ama görünür teksele en dış renk, acik_mi): açılımda İKİ koyu çizgi -> ret, araç r4'e döndü (md5 aynı).
- KÖK (cizgi.py): bilek eklem ekseni L'de kesitin kenarında/DIŞINDA: θ 60-180'de en dış kesişim r .001-.004, t=0'da ışın
  hiç çarpmıyor (açılımdaki kara çizgi = kesişimsiz piksel). Radyal ışın yüze teğet -> yükseklik alanı bu yarıda kötü koşullu.
  Çözüm denemesi: ekseni kesit merkezine kaydır (iki yanda aynı kural).
- r6 (eksen kesit merkezine kaydırıldı; L kayma up .004 yan -.032, R .006/-.028): merkezli açılımda (arac/acilim2.py,
  k/acilim2_r6.png) L'de θ 50-120 arasında YEN ETEĞİ ÇENTİĞİ: L yeni bu yanda R'den ~1 cm kısa, altında beyaz manşet + koyu
  astar hilali. Radyal taşıma kumaşı eksen boyunca uzatamaz. DIS_PAY .009/.012/.016 (r7) çentiği kapatmadı.
- r8 = r6 + derin ama görünür teksele en dış renk (merkezli çerçevede): açılımda çentik yen grisiyle doldu, etek R gibi
  sürekli (k/acilim2_r8.png). AMA Godot yakın karede (k/m_mbz_r8.jpg; satır son/r8/R, aynı çalışma anı yüklemesi) son'dan
  belirgin iyi değil, manşet yine gri-beyaz buruşuk; ters üçgen kol inceltme sonrası 6/2,26 -> 12/7,22 cm2. RET; araç r4
  sürümüne döndü (çıktı md5 r4 ile aynı). Denemeler deneme/manset_ayna_v3_merkez.py, v4_merkez_acik.py.
- Kalan: L manşet bandı yakında (uzak .35) gri-beyaz buruşuk, R düz beyaz. Saat ve kat tırtığı yok. Oyun uzaklığında beyaz bant.
## 6. Son doğrulama (son GLB 3fd89c2c, LISTE komutlarıyla yeniden üretildi: md5 aynı)
- manset_olc (olc/manset_olc_once/sonra.txt, seyrek): L t=0 sektör 8-11 r%L 50 53 50 33 -> 51 54 49 37; R ön kol t=-.15
  37 48 51 48 -> 32 42 44 42 (inceltme). Eklem eksenli ölçü, ayırt ediciliği düşük.
- OKUOLC nihat (k/once_oku vs sonra_oku): R/L el, parmak d/ic, aralık birebir. GOSTERKARE nihat birebir (ol .095->.094).
- JESTKARE: aynı model iki koşu (sonra_jest / sonra_jest2) el yan 1,41 / 1,63, dirsek 29/26 -> koşu gürültüsü; önce 1,34/26.
- İç oğlanı (asker_yeniceri): GOSTERKARE değerleri aynı; k/m_ic_oglani_on34.jpg görsel aynı (piksel farkı çim/kadraj kayması).
  nihat2'yi yalnız "nihat" kullanır (g_deri_esleme:145); kod değişikliği yok -> Fatih/Hikmet/Theodoros/atlılar etkilenmez.
- Yama yeniden üretildi (729 satır, 4 dosya), apply --check TEMİZ. manset_ayna belge başına "bilinen sınır" notu eklendi.
