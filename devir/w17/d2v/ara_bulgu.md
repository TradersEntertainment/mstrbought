# W17-D2V doğrulama ara bulgular (Nihat2: manşet/saat, kol inceltme, yen ağzı)
## 0. Kurulum
- a/ = HEAD a3d6cd17a archive. pa/ = a/ kod + asıl assets ve .godot/imported bağı (ÖNCE). proj/ = a/ kopya + yama.diff (git apply -p2
  temiz; asıl ağaçta apply -p2 --check TEMİZ, yama md5 e5a43b17). proj/assets bağ ağacı (models/g/kadro gerçek dizin), imported cp -rs.
## 1. Yeniden üretim + içe aktarma (13:45)
- LISTE komutları (yamalı tools/model, özgün HEAD nihat2.glb 83a83862) -> son GLB md5 3fd89c2c = d2 model/ (TUTUYOR). manset_ayna
  çıktısı: katlanan 1->3, uyumsuz 0, kayma_max .008; kol_incelt profil sayıları rapordakiyle aynı.
- Bağımsız okuyucu (arac/glbdenet.py): JSON (bv/buf/minmax dışı) eşit; 1825 erişimciden yalnız POSITION(1233 köşe), NORMAL(1419),
  JOINTS(255), WEIGHTS(429) değişti; UV/UV2/COLOR_0/indis birebir; yalnız bufferView 0 (jpg) boyu değişti (TUTUYOR).
- Kendi küçük içe aktarmam (imp/): .scn/.md5/.ctex/.md5/jpg/jpg.import d2 model/ ile BAYT BAYT AYNI. proj'a kondu.
- DİKKAT (arac/basparmak.py): manset_ayna rampası (+0,012..+0,030) el köküne giriyor: L_Thumb1 baskın 21 köşe (w>0,6) 13,6 mm'ye
  kadar kaydı; 101 köşede başparmak ağırlığı >0,05 değişti (v1125 Thumb .80->.39, baskın L_ForearmTwist02 oldu); L_Hand baskın
  bazı köşeler (v8301/8302, t=+0,014) ForearmTwist02 baskın oldu. Hand ağırlığı 408 köşede değişti (en çok -0,446). Bilek
  büküldüğünde (kavrama/jest) el kökünde gerilme olabilir -> oyun karelerinde bakılacak. Kol_incelt: kol ağırlığı <0,5 olan 29
  köşe (omuz/köprücük, Spine01) 0,42 %H'ye kadar kaydı.
## 2. Model düzeyi (14:00)
- model_bilek 8 açı (k/m_mb.jpg, k/m_mb_L1234.jpg, k/m_mb_L0_7.jpg; dosya= ile özgün/son ve içe aktarılmış imp aynı): SAAT 8 AÇIDA
  GİTTİ (TUTUYOR). Ama L bandı R gibi temiz değil: avuç (4) ve yan (1-3) açılarda buruşuk, testere kenarlı, koyu noktalı gri-beyaz
  bant; R düz beyaz. Rapor bunu "kalan" diye söylüyor (TUTUYOR); ancak bu görev 1'in tırtığının tam giderilmediği demek.
- Bağımsız kesit ölçüsü (arac/kesit_en.py, kemik ekseni çevresi T-poz): üst kol dikey en L t=.3 10,89->9,45, ön-arka 10,36->9,26;
  R t=.4 10,89->9,14; ALT (iç) yüz üst kolda birebir (TUTUYOR). Ön kol alt yüzü 0,3-0,8 %H yukarı (merkeze ölçek).
- Bilek T-poz siluet (k/silu_on_Lbilek.jpg, arac/agiz_profil.py): L manşet bandı yen ucuyla aynı yarıçapa/üstüne çıktı (sektör 0/11:
  t=-0,01..0 3,8-3,9 vs yen -0,02..-0,04 3,5-3,7; önce 3,5 vs 3,9-4,0): katman sırası terslenmiş -> manşet yenin dışına taşmış görünebilir.
  Kök: manset_ayna L'yi R'nin İNCELTİLMEMİŞ dış yarıçapına itiyor, sonra kol_incelt ön kol s'si bilekte 0,92-1,00 (yen ucu ~0,84).
- Omuz başı (k/silu_on_L_omuz.jpg): üst kol s 0,2'de 1,00 -> 0,25'te 0,83 sıçrıyor (r_m t<=0,2'de eksik kesitle küçük ölçülüyor):
  omuzdan kola üst hat dik iniyor (omuz yastığı basamağı). Oyun karesinde bakılacak.
- bosluk4 (bosluk3 + ön kol/bilek; olc/bosluk4.txt): üst kol/dirsek değişmedi (TUTUYOR) AMA ön kol ortası L 0,18->0,91, R -0,57->0,04,
  bilek L 3,57->4,29, R 5,46->6,14 (+0,6..0,73 %H; görev sınırı +0,3). Rapor ön kolu ölçmemiş. Stüdyo sarkık kolda (k/st_goster_on34_Rkol.jpg)
  kol ceketin önünde, boşluk görünmüyor; "kol çok açık" geri gelmiyor.
- Doku: değişen bölge dışı JPEG yeniden kodlama farkı ort 0,15 maks 19 (k/doku_fark.jpg) — küçük.
- GOSTERKARE nihat/iç oğlanı a/p birebir; OKUOLC nihat L/R birebir (TUTUYOR). st/goster_*: saat gitti; L bilekte beyaz bant ama
  2,5x'te ten renkli küçük tırtık (k/st_goster_on34_bilek.jpg).
- OKUOLC nihat a/p birebir (TUTUYOR). st/oku: ön kol ince, yen ağzı daha dar; yan karede üst kol hâlâ iri ama ince (k/st_oku_yan_kol.jpg);
  L bilek (k/st_oku_on34_Lbilek.jpg): saat yok, beyaz manşet; içinde ten renkli küçük kırışık/tırtık kalıyor.
- Bilek bükümü LBS (arac/bilek_bukum.py, Hand alt ağacı ±40°): L el kökü gerilmesi ağırlık değişimine rağmen İYİLEŞTİ (maks oran
  6,67->3,24, 7,81->3,78); R aynı. Başparmak/el ağırlık kaybı görünür gerilme yapmıyor (simülasyonda).
## 3. Oyun içi 10a (PACE=1, YAKINKONUS=nihat; a/p 25 yakın kare, rc=124 süre sınırı, SCRIPT ERROR 0)
- Jest seçimi randf (tohumsuz): a'da L kol, p'de R kol kalkık -> konuşma kareleri aynı an değil (yamadan değil).
- Saat GİTTİ (goster/oku/konus). Ama L manşet yakında hâlâ buruşuk: k/o_10a_konus2_Lbilek.jpg (3x) beyaz manşette KARA NOKTA, mavi-gri
  üçgen kıvrım, yırtık alt kenar; k/o_10a_konus_3yan_Lbilek.jpg (2x) manşette katlanmış üçgen kanat. Tırtık küçüldü, gitmedi.
- Balon üst kol (k/o_10a_goster_3yan_kol.jpg, k/o_10a_oku_2oyuncu.jpg): ön kol belirgin inceldi; üst kol hafif inceldi ama 3yan'da hâlâ
  iri/şişik okunuyor (iyileşme küçük).
- İç oğlanı/Fatih 10a kareleri (k/o_10a_digerleri.jpg) aynı. Nihat GDERI_OKUKART deri köşe L 1664->1683, R 1420->1418 (ağırlık değişimi),
  puanlar gürültü içinde.

## 4. Bölüm 17 (büro, YAKINKONUS=nihat)
- k/o_17_konus.jpg (a üst / p alt). Saat yok (p). Diğer kişi yok.
- k/o_17_1on34_Lel.jpg + k/o_17_1on34_Lmanset4x.jpg: p'de 1on34 (konuşma yakın kamerası) L manşetin ORTASINDA ten renkli, tırtıklı,
  koyu kenarlı bir yama (yırtık gibi) açıkça görünüyor. a'da saat vardı (eski kusur); p'de saat yok ama yerine ten yaması.
- arac/manset_ten.py: manşet üçgenlerinde (manset_ayna'nın oynattığı 257 köşe/305 üçgen) DOKUDA ten renkli teksel 323->212 (azaldı)
  => yama dokudan değil; büyük olasılıkla geometri: el teni manşetin içinden taşıyor (manşet köşeleri el kökünden ForearmTwist02'ye
  verildi; bilek bükülünce el teni manşeti deliyor). kuyruk3 (bilek_poz, GDeri'siz, el ±40/±60) ile sınanıyor.
- k/o_17_3yan_kol.jpg: p'de L üst kol öne uzanmış, yen hâlâ kalın tüp; a farklı poz (rastgele jest), doğrudan kıyas yok.
