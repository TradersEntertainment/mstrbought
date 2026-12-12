# W17-D1 ara bulgular (Fatih yeşil iç kaftan dokusu; Fatih ön kol oranı; iç oğlanı arka kol kütlesi)
## 0. Kurulum (08:46)
- a/ = HEAD 31ea0efd archive (scripts tests tools). proj/: scripts/tests/tools kopya; assets ağacı: assets/models/g/kadro GERÇEK dizin
  (dosyalar asıl ağaca sembolik bağ, değişecekler gerçek dosya olacak); .godot/imported gerçek dizin (cp -rs).
- fatih.glb (git'te izli, 4094608 bayt) ; fatih.glb.import ve fatih_Color_2723f67a-...jpg(+.import) .gitignore'da (izsiz, yerelde).
  kadro_katalog.json fatih.bayt = 4094608 = dosya boyu -> yamaya eklenecek.
## 1. Fatih yeşil — araç ve GLB (08:52)
- proj/tools/model/yan_doku.py yazıldı (w16 arac/yan_doku.py'nin aynı seçimi/dolgusu): görüntünün KENDİ bufferView'ı değişiyor
  (BIN yeniden paketleniyor; görünüm sayısı 1825 = eski), JPEG özgün nicemleme tabloları + alt örneklemeyle (4:4:4) yazılıyor,
  yazımdan sonra 1824 erişimci bayt bayt aynı denetimi. --kuru, --png. Yerel yardımcılara (/root/is) bağımlılık yok.
- Çıktı model/assets/models/g/kadro/fatih.glb: 4094608 -> 4154084 bayt (fatih_y1 5205496 idi: ölü eski doku + q92).
  Doku: değişen 77435 px (135 üçgen: 39 yeşil + 96 kuşak, 31 ada, örtüşme ≥0,999); dokunulmayan bölgede yeniden kodlama farkı
  ort 0,028 (q92 ile 1,52); doldurulan bölge fatih_y1 ile ort 2,6 düzey (JPEG gürültüsü). Görüntü adı aynı -> dışa çıkan jpg adı aynı.
- İçe aktarma (imp/, küçük proje, timeout 900): .scn BAYT BAYT AYNI (doku dış dosya), fatih.glb.import aynı; değişen: dışa
  çıkan jpg (yeni gömülü baytlar = 1465521), jpg.import (generator_parameters md5 b202b886.. -> 2e560028..: piksel verisinin md5'i),
  .ctex + .ctex.md5, glb .md5 (source_md5). proj'e kuruldu (bağlar silinip gerçek dosya). Katalog fatih.bayt 4094608 -> 4154084.
- Ölçü (pa=önce, proj=sonra; harness/deri_dok.gd poz=binici; arac/yesil_olc.py = fb_dene "şimdiki"): görünen yeşil px R/L
  3626/6375 -> 0/0. Kare k/m_fb.jpg, k/c_fb_koltuk.jpg (koltuk altı yeşil yama -> brokar; ön kol yeşil iç yeni duruyor).
## 3. İç oğlanı kodu (08:58): proj g_deri.gd SIVIL_META="gderi_sivil" (en_carpan: ASKER_MODEL dalı meta varsa atlanır -> EN 1.15),
  otag_hall.gd page.set_meta("gderi_sivil", true). İç oğlanını kuran tek yer OtagHall._build_people (10a/12 hall.page).
- 09:07 (ana oturum): bu d1 ajanı çift koşu yüzünden durduruldu (doku adımı ve iç oğlanı kodu yarıda). Yeni koşudaki d1 buradan sürdürür: proj/ ve yukarıdaki notlar geçerli.
## 4. YENİ KOŞU (w17 d1 ikinci koşu, 09:2x) — sürdürme
- NOT: asıl HEAD 31ea0efd -> a3d6cd17 (2 işleme: konuşma eli g_deri.gd jest bölgesi, onkol_onar biz_kadin2..). a/ ve pa 31ea0efd'de
  kalır (önce/sonra tutarlı); yama apply --check güncel HEAD'e karşı denenecek.
- yan_doku.py yeniden üretim: HEAD fatih.glb (git show) -> --kusak -> md5 dda01a0d.. = model/ = proj/ = imp/ (belirlenimci, 2 sn).
  JSON farkı yalnız bufferViews ofset/uzunluk (görüntü görünümü 0 numara; 1825 görünüm aynı sayı) ve buffers.byteLength.
- model/LISTE.txt yazıldı (izli: fatih.glb + katalog; izsiz: jpg, jpg.import, ctex/md5, glb md5; .scn aynı).
- İç oğlanı bosluk.py (dd ib=poz bos, ig=goster; a=önce EN 1,29, p=sonra meta gderi_sivil EN 1,15):
  omuz eklemleri arası bos 29,9 -> 26,7 %H, goster 30,2 -> 27,0. Dış siluet (dirsek) bos L 19,6->18,0 R 21,3->19,7; goster L 19,3->18,8
  R 19,2->17,5. Boşluk (negatif = kol gövdenin önünde/üstünde, açıklık yok): bos L dirsek -2,0->-2,6, üst -2,5->-2,6, R -3,9->-4,4,
  -3,0->-3,0; goster L dirsek -4,6->-3,5 (+1,1 ama hâlâ örtüşme), L üst 0,3->0,3, R dirsek -5,3->-5,7, R üst -0,7->-1,2. => açıklık açılmadı.
  Gösterilen form (esya) dünya konumu goster a (0.170,1.306,0.429) -> p (0.179,1.301,0.451): 2,4 cm (omuz noktası içeri geldi).
- (2) ONKOL kodu proj'e yazıldı (ONKOL_ORAN 1,12, HEDEF 0,146, KF_EN_AZ 0,92, KU_EN_COK 1,35; a_g/b_g ile _goster_tutus E/H eski
  boylarla; geri dönüş GDERI_ONKOL0=1). Değerlendirme bitene dek proj koşuları (1)/(3) için GDERI_ONKOL0=1 ile.
  onust.py (bind konumları, 158 model): medyan 1,053, p90 1,207, >1,12: 41 model — nihat2 1,132 DAHİL (çürütücünün "Nihat dışarıda"
  varsayımı yanlış), hasan 1,172, halil 1,343, zaganos 1,330, notaras, evliya, edison, einstein, cavus, azap2, osm_sarikli_er, gurani...
- OYUN KARESİ (1) 28o sonra (proj, GDERI_ONKOL0=1, YAKINKONUS=fatih; cek.sh 300 sn, pass=1 err=0): oyun/p/28o/y/*konus_*.jpg —
  3yan'da koltuk altı yanındaki yeşil yama yok (brokar), 2oyuncu'da gövde yanındaki yeşil şerit yok; ön kolun yeşil iç yeni
  (kostüm) duruyor. Önce koşusu kuyrukta (kuyruk1.sh: a 28o, p/a 43o, p/a 10a, p/a 12). Not: YAKINKONUS=fatih olmadan konuşma
  yakın karesi çekilmiyor.
- yama için katalog tabanı a/assets/models/g/kadro/kadro_katalog.json (git show 31ea0efd) — diff yalnız fatih "bayt".
- 28o ÖNCE/SONRA (oyun/a|p/28o/y, k/m_28o_oyun.jpg): önce 3yan koltuk altında yeşil + haki kuşak yaması, 2oyuncu gövde yanında
  yeşil şerit + haki; sonra ikisi de brokar. Ön pat yeşili (1on34) iki koşuda da aynı. yesil_kare.py 3yan yeşil px 16843->14566
  (kareler bire bir aynı an değil: dizgin/kol azıcık farklı, sayı yalnız gösterge).
- 43o (ayakta konuşma; cek.sh 300 sn'de rc=124 ama 5 yakın kare çekildi, SCRIPT ERROR 0) önce/sonra k/m_43o_oyun.jpg: ayakta koltuk
  altı yan yüzü yenle örtülü, iki koşu aynı; ön pat yeşili sağlam, yeni leke/dikiş yok.
## 5. (2) ONKOL DEĞERLENDİRMESİ — YAPILMADI (kod proj'den geri alındı; taslak onkol_taslak.diff, ham/g_deri_onkol.gd)
- deri_dok proj, 0 = GDERI_ONKOL0=1, 1 = açık. Fatih ku 1,35 kf 0,924 (ön kol 0,178 -> 0,147 H); nihat2 ku 1,35 kf 1,132 (Godot oran()
  ile de >1,12: Nihat DIŞARIDA KALMIYOR).
- Kâğıt yeri (eşyanın omuz ortasına göre konumu): Fatih goster fg0 (16,3 -13,2 40,4) -> fg1 (16,4 -12,7 40,2) cm (≤0,5 cm, a_g/b_g
  çalışıyor); Fatih oku fo0 -> fo1 ≤0,3 cm. AMA Nihat goster ng0 (15,1 -11,5 42,1) -> ng1 (15,7 -16,5 43,1): form 5 cm AŞAĞI.
- FK pozlarında el düşüyor (dirsek açısı aynı, üst kol uzun): Fatih konuşma jesti 1 elL omuza göre -27,6 -> -35,3 cm (7,7 cm aşağı),
  elR 7,5 cm aşağı, el öne -16,6 -> -13,9 %H; binici (dizgin) elL -20,6 -> -28,6 (8 cm aşağı), elR 7 cm aşağı (dizgin eli eğere iner);
  Nihat jest 1 elL 10 cm, elR 2,4 cm aşağı. Konuşma jesti ayrı işte "eller göğsün altında" diye ayarlanıyor (9f7ea93fe): bu
  değişiklik o ayarı 41 modelde kaydırır (jest bölgesine dokunmadan geri alınamaz).
- Görüntü (k/m_fb_onkol.jpg, m_fb_onkol_yan.jpg, m_onkol_jest.jpg): ön kol yandan biraz kısa ama asıl görünen fark ellerin aşağı
  inmesi; "uzun düz ön kol" izlenimi belirgin değişmiyor (43o'daki düz kol jest/poz kaynaklı, w16 dv bulgusu).
- Etkilenen: bind ölçüsüyle 158 modelden 41'i (>1,12): nihat2, hasan, halil, zaganos, notaras, evliya (DIRSEK_ESYA), edison
  (DIRSEK_ESYA), einstein, cavus, azap2, osm_sarikli_er, gurani, curie, sehzade... => gerileme var, iyileşme küçük: YAPILMADI.
## 6. İç oğlanı yürüyüş (deri_dok poz=yuru, formu tutarak 1,5 m/sn; a = EN 1,29, p = gderi_sivil EN 1,15) — k/m_ic_yuru.jpg
- SCRIPT ERROR 0/0; form omuz ortasına göre a (15,9 -19,1 40,1) -> p (15,4 -18,5 39,7) cm (≤0,8 cm); omuz eklemleri arası 30,2 -> 27,0 %H;
  boşluk L dirsek -4,3 -> -3,4, L üst 0,4 -> 0,4, R dirsek -5,4 -> -5,7, R üst -0,8 -> -1,2 %H (açıklık yok). Kare: tutuş aynı, sırt dar.
- Godot oran() ile 158 model (harness/onkol_liste.tscn, dd/onkol_liste.log): ön/üst >1,12 = 41 model; nihat2 1,132 (ku 1,35 kf 1,13),
  nihat 1,154, tolga2 1,214 (OYUNCU modeli), hasan, halil, zaganos, notaras, evliya, edison, einstein, cavus, azap2, osm_ulema,
  osm_sarikli_er, gurani, curie, sehzade ... Fatih ku 1,35 kf 0,924 (ön 0,178->0,147, üst 0,152->0,183 H).
  => (2) YAPILMADI: kazanç küçük, ellerin FK pozlarda 7-10 cm düşmesi + Nihat'ın formu 5 cm aşağı + oyuncu modeli dahil.
## 7. Oyun içi (PACE=1; pa = önce, pp = sonra GDERI_ONKOL0=1 — kod artık ONKOL'süz) — k/tam/once_*|sonra_*.jpg, k/m_10a_ic*.jpg, k/m_12_ic.jpg,
##    k/m_10a_12_fatih_oku.jpg
- 10a (pass=1 err=0, 20 yakın kare) ve 12 (pass=1 err=0, 10 yakın kare) iki koşuda. İç oğlanı (Node3D@1385 / @475): arkadan (10a 2oyuncu)
  sırt+omuz kütlesi daralmış (önce kol/omuz çıkıntısı kadrajın sol kenarına dek, sonra omuz hattı içeride), form tutuşu (1on34, 3yan)
  aynı; 12'de kart tutuşu aynı. Arka plandaki yeniçeriler (meta yok) önceki gibi geniş. Fatih okuma (10a/12 3yan, 2oyuncu): kâğıt
  tutuşu aynı, yeşil yama yok (okumada koltuk altı yen ile örtülü). Audit ADAY satırları (burulma/kalça/ayak_gomuk) yalnız başka
  kişilerde ve zamanlamaya bağlı iki koşuda farklı; iç oğlanı/Fatih satırı yok.
## 8. SON (yama)
- proj'de kalan: tools/model/yan_doku.py (-h/--help eklendi), g_deri.gd SIVIL_META + en_carpan koşulu (yorum ölçüyle), otag_hall.gd
  page meta; katalog fatih bayt. ONKOL geri alındı. Son duman koşusu ig_son (son kod): en 1,150, hata 0, boşluk ib/ig ile aynı.
- Yeniçeri (meta yok) yen_p: en 1,290 (değişmedi); Theodoros a/p en 1,370 (değişmedi).
- yama.diff: 4 dosya (otag_hall.gd, g_deri.gd, tools/model/yan_doku.py yeni, kadro_katalog.json); git apply -p2 --check güncel HEAD
  a3d6cd17'ye karşı TEMİZ.
