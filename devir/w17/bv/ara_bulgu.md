# W17-BV (B'nin atlı dizgin yamasının bağımsız sınaması) ara bulgular
- 12:28 Kurulum: a/ = git archive HEAD (a3d6cd17a; B'nin tabanı 31ea0efd'den sonra jest işi: g_deri, kavrama, rig değişti).
  proj0/ = a/ kopyası (önce), proj/ = a/ + /root/is/w17/b/yama.diff (git apply -p2, rig.gd hunk 68 satır kayık, temiz).
  Asıl ağaçta apply -p2 --check: GEÇTİ. b/model boş (model değişikliği yok). yama.diff == b/a vs b/proj diff'i (aynı).
- Araç: arac/olc5 = b/arac/olc4 kopyası + BAĞIMSIZ dizgin sınaması (WBV dzag: Horse'un çizdiği ImmediateMesh köşeleri atın o anki
  ağının içinde mi, ±x parite; gem 4 cm ve avuç 7 cm yakını hariç). Makine yüklü (w17/cv godot koşuyor).
- f0 (proj0=HEAD, Fatih): eller 51.2, dy -8.8 (-9.9..-7.8), el_kas_y 2.6/11.4, bogum 71/59, el_omuz_y 29.1/20.3, onkol 4.5/-11.8,
  dizgin_ic l %28.2/4.1 r %5.1/1.9; dzag x<0 %24.5/3.3 cm, x>0 %7.8/0.6; halka -4.4/-3.4. zaman dizgin 0.20-0.24 ms.
- f1 (proj=HEAD+yama, Fatih): eller 18.6, dy 0.0, el_kas_y -1.7/-1.7, bogum 82/76, el_omuz_y 34.0/33.8, onkol 10.4/8.9,
  dirsek_xk_fark 0.1 (l -1.4 r -1.3: omuz içinde), dizgin_ic 0/0, dzag 0%/0%, halka 0.5/0.5. jw 0/0. RAPORLA TUTUYOR.
  zaman dizgin 0.286-0.293 (aynı süreçte yol0 0.194-0.196) → +0.09-0.10 ms; _son yakın 0.124 (ik0 0.089), uzak 0.091 (ik0 0.054).
  Not: ustkol_on l -0.8 / r 9.3 (ort; 10° fark), dirsek_aci l 100 / r 108: kol boyu farkından; ölçütte yok.
- ka0/ka1 (Karaca): önce eller 57.0 dy -1.1 dizgin_ic l %38.5/6.1 dzag x<0 %25/5.2; sonra eller 19.9 dy -0.9 el_kas_y -2.4/-1.5
  el_omuz_y 26.1/25.1 (r aralık 24.3-26.2) onkol -2.3/2.3 bogum 75/75, dirsek_xk_fark ORT 1.7 ama ARALIK 0.3-4.7, r_dirsek_aci 109-136
  (27° oynuyor), r_ustkol_on 22-42 (l 6-23): sağ üst kol sola göre ~18° önde. dizgin_ic 0/0, dzag %1.8/0.45 cm, halka 0.5/0.5.
- si0/si1 (sipahi): önce eller 48.9 el_kas_y 5.6/6.2 dzag x<0 %35/8.2 cm; sonra eller 16.4 dy -0.7 el_kas_y 2.2/2.9 (>+2, raporda
  kabul edilmiş), el_omuz_y 30.0/29.2, dirsek_xk_fark ort 1.9 ARALIK 0.1-5.5, r_dirsek_aci 112-138, dzag %1.8/0.2, halka 0.5/0.5.
- mi0/mi1 (mızraklı): sonra sol (boş) el el_kas_y 1.1 el_omuz_y 25.4 (24.5-26.5), iki dizgin sol yumrukta, dizgin_ic 0, dzag
  %1.6/0.28. Sağ (mızrak) kol değişmedi (aynı ölçüler). Kare: sol yumruğun üstündeki koyu parça modelin deri bileği (dizgin değil).
- !!! Yürüyüş (fy1d, proj): Horse'un O KAREDE ÇİZDİĞİ dizgin (ImmediateMesh surface_get_arrays; get_faces() önbellekli/eski, ilk
  denemem fy1/fy1b/fy1c bu yüzden GEÇERSİZ) at ağının içine giriyor: x>0 en çok %59 / 7,1 cm, x<0 %57 / 4,3 cm. Aynı anda yeniden
  çizilince (_simdi) 0/0 → algoritma doğru, ÇİZİM BİR KARE GERİDE: Horse._process (ebeveyn) dizgini çocukları HayvanModel._process
  (kemik pozu) ve Person/GDeri'den ÖNCE çiziyor. Bu ortamda fps 2-8 (delta 0,1-0,13 s) → gecikme büyük; B'nin ölçüsü yolu yeniden
  hesapladığı için görmedi. 60 fps'te ne kadar: --fixed-fps 60 ile ölçülecek.
- --fixed-fps 60 (gerçekçi kare adımı) yürüyüş: fy1e (Fatih proj) çizilen dizgin ≤%3.6/0.29 cm; fy0e (proj0) %32/2.5 cm → 60 fps'te
  çizim gecikmesi küçük (KÜÇÜK sorun: düşük fps'te büyür; dizgin çocuklardan sonra çizilmeli).
- !!! YENİ GERİLEME (Karaca yürürken, 60 fps, hiz 1.2 ve 35o'daki 2.0): sağ başparmak ucu (Thumb3) at_sipahi eyer kaşının İÇİNDE:
  kay1f (1.2) 12/30 örnek, kay1h (2.0) 11/30 örnek (x yönünde 1-8 cm); taban kay0h 0/30. r_el_omuz_y yürürken 20.8-25.8 (hedef ≥25),
  l 20.8-26.5. B'nin "kay2 yürüyüş 0" ölçüsü 6 örnekti (değişken fps). Kareler k/kay1k/yk*.jpg (yan), k/kay1m/yk*.jpg (ön):
  yakın karede bile göze batmıyor (başparmak kaşın arkasında kalıyor) → ÖNEMLİ, engel değil.
- Dizgin 35o hızında (kay1h): çizilen en kötü %13.3/1.66 cm (taban %79/10.4 cm).
- 36b hızı (mızraklı hiz 4.0, 60 fps, 30 örnek): miy1 sol başparmak kaşta 5/30 (taban miy0 0/30), l_el_omuz_y 19.6-25.6; çizilen
  dizgin en kötü %21.5/2.4 cm ve %6.9/3.7 cm (aynı anda yeniden çizilen _simdi ≤%3.4/2.6 cm, çoğu %1.2/0.46) → kalan içerilik ÇİZİM
  GECİKMESİ. Taban miy0 %72.7/13 cm. 34o (sipahi hiz 1.4): siy1 yumruk kaşta 0/30, el_omuz_y 24.4-31.2, çizilen dizgin ≤%5.1/2.3 cm.
- !!! TİTREME (kare kare, --fixed-fps 60, durarak konuşurken, 120-240 kare): Fatih eli pürüzsüz (ivme ≤0.04 mm). at_sipahi
  binicilerinde el ileri-geri TEK KAREDE ~1 cm sıçrıyor: Karaca tk1 sol el 2 sıçrama/120 kare (taban tk0 0), sipahi ts1 sol 2/240
  (taban 0), MIZRAKLI tm1 sol (iki dizgin) el 13 basamak/240 kare: z 40.7→41.3→42.2→43.1→44.0→…→40.4, ~5 karede bir 1 cm basamak.
  Kök: _dizgin_orta'daki "dz -= 0.01" döngüsü (1 cm'lik nicemleme), sigar sınaması eşya tutan kolu da (mızrak eli) sayıyor.
  Yürürken (hiz 2.0) yürüyüşün kendi sarsıntısı içinde ayırt edilemiyor (taban da 79-96 büyük ivme).
- Titreme aday düzeltmesi (projx: _dizgin_orta kollar süzgecine "and not _tutuyor(z)" + adım 0.01→0.002): tm1x sol el en büyük
  ivme 4 mm (7 olay, ~2 mm basamak; tm1 13 basamak/1 cm), tk1x en çok 2 mm. tm1x l_el_omuz_y 25.0, tk1x eller 20.0, dirsek fark 0.6.
  Tam giderim için sürekli çözüm (ikiye bölme) ya da zamanda yumuşatma.
- z["s"] (omuz) g_deri.gd:973'te genişlik ayarıyla bir kez kayıyor, _dizgin_orta omuz_y'yi buradan okuyor (tutarlı).
- SONUÇ: engel yok → geçer. Önemli: (1) at_sipahi binicilerinde 1 cm el titremesi (dz nicemleme + mızrak kolu), (2) yürürken
  başparmak kaşta (Karaca 11/30, mızraklı 5/30), (3) dizgin bir kare geç çiziliyor (35o/36b hızında %13-21 / 1.7-3.7 cm).
