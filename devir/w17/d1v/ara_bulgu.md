# W17-D1V doğrulama ara bulgular
## 0. Kurulum (12:52): a/ = HEAD a3d6cd17a archive
- pa/ = a/ kod + asıl assets/.godot/imported bağı (ÖNCE). proj/ = a/ kopya + yama.diff (git apply -p2, temiz; asıl ağaçta --check temiz,
  HEAD a3d6cd17). proj/assets bağ ağacı: models/g/kadro gerçek dizin; fatih.glb, jpg, jpg.import, kadro_katalog.json gerçek dosya.
## 1. GLB yeniden üretim (12:55): yamadaki tools/model/yan_doku.py ile HEAD fatih.glb -> --kusak iki koşu md5 dda01a0d = d1 model/ (TUTUYOR).
  Bağımsız denetim (arac/glbdenet.py, kendi okuyucum): JSON'da bufferViews/buffers dışında fark YOK, 1825 görünüm, yalnız görünüm 0
  uzunluğu değişmiş, 1824 erişimci fark 0, ölü veri yok (kapsanmayan 5 bayt sıfır = hizalama). JPEG 2048², 4:4:4.
  Doku: >20 fark 77446 px, dokunulmayan bölge ort fark 0,05.
- Kendi küçük içe aktarmam (imp/): .scn AYNI (ab70c504 = asıl), glb md5/ctex/ctex.md5/jpg/jpg.import d1 model/ ile BAYT BAYT AYNI. jpg = GLB'deki
  gömülü baytlar. proj/.godot/imported'a kendi ürünlerim kondu.
- NOT: LISTE.txt jpg/.import için ".gitignore" diyor; YANLIŞ: .gitignore'da değiller, yalnız izlenmiyorlar (git status'ta ?? görünür). Küçük.
## 2. Fatih binici (13:05) dok.sh a/p fb_a/fb_p (stüdyo, d1 deri_dok.gd kopyası):
- d1'in yesil_olc.py'si (üçgen ortası rengi; seçimle aynı ölçüt => kısmen döngüsel): 3628/6375 -> 0/0 TUTUYOR.
- BAĞIMSIZ arac/yesil_px.py (piksel başı UV ara değer + doku örnekleme, z-tampon): gövde yeşili R 3634->0, L 6075->0, yan R 4986->0,
  yan L 7952->0. Kalan yeşil yalnız ön kol iç yeni (kostüm). k/m_z_fb.jpg; Godot kareleri k/st_fb_a3y*.jpg: koltuk altı yama gitti, dikiş yok.
## 3. YENİ KUSUR ADAYI (13:15): aynı pozda eski/yeni doku (arac/ayni_poz.py, fj_p jest pozu, yandan): koltuk altı boşluğunda
  doldurulan üçgenler parlak brokar "kıymık" olarak, dokunulmayan koyu kahve-yeşil üçgenlerin önünde tırtıklı görünüyor (k/ap_fj.jpg;
  Godot stüdyo k/c_fj_yan2b.jpg). Binicide (k/ap_fb.jpg) temiz. Neden: dolgu sırt panelinden (ışıklı) kopya; değişen 77446 px ort
  parlaklık 57,5 -> 85,2 (koyu L<60 px 44281 -> ort 84,8): yan_doku "ışık korunur" iddiası tutmuyor; çok koyu yeşil (g<=35) seçilmiyor.
- Kuyruk1 arka planda (stüdyo iç oğlanı/yeniçeri/Theodoros/Fatih oku + 28o/10a/12 a-p).
## 4. Stüdyo iç oğlanı/yeniçeri/Theodoros/Fatih oku (13:35) — dd/*.log, k/st_ig.jpg, st_ib.jpg, st_iy.jpg
- EN: ib/ig/iy a 1,290 -> p 1,150 (meta gderi_sivil); ig_pm (yamalı, METASIZ iç oğlanı) 1,290 => anahtar meta. Yeniçeri yen a/p 1,290/1,290;
  Theodoros 1,370/1,370. TUTUYOR.
- bosluk.py: omuz arası bos 29,9->26,8, goster 30,2->27,0, yuru 30,2->27,0 (TUTUYOR). Boşluk en büyük: goster L üst 0,5->0,4, yuru 0,4->0,2;
  dirsek hep negatif (örtüşük). Dış siluet dirsek goster L 19,8->18,9 R 19,2->17,5; bos L 19,6->18,1 R 21,3->19,7.
- kol_acik.py (yeni ölçü): gösterme/yürüme L üst kol dikeyden açılma 6,8°->10,4° / 4,6°->8,3° (dirsek omza göre +1,6->+2,4 %H dışa) AMA
  omuz 4,9 cm içe gelirken dirsek mutlak 2,9 cm içe geliyor; el-gövde -3,8->-3,4 %H (el gövde siluetinin içinde), dinlenmede el-gövde
  15,2->13,6 / 13,8->11,0 (daha içte). => "kol çok açık" geri gelmiyor; yalnız üst kol omza göre ~3,6° daha yatık.
- Form konumu (omuz ortasına göre) goster a (15,3 -18,6 40,5) -> p (15,6 -18,4 39,7) cm; yuru (15,6 -18,2 40,5) -> (16,1 -19,0 39,2) (≤1,3 cm).
- Fatih oku fo a/p: kâğıt omza göre (-0,3 -18,4 36,0) -> (-0,1 -17,3 36,1) cm (Fatih kodu değişmedi; fark koşu salınımı).
## 5. Oyun içi (14:10) kuyruk1: 28o a/p pass=1 err=0 ama yalnız 2 yakın kare (0oyun, 1on34: aynı) -> 28o PACE=1 kuyruk2'de.
  10a a/p PACE=1: rc=124 (300 sn) pass=0, SCRIPT ERROR 0, 20 yakın kare her iki yanda.
- 10a iç oğlanı (@1385) k/o_10a_ic_*.jpg: 1on34/3yan form tutuşu aynı; 2oyuncu sırt daha dar ama kareler aynı an değil (kamera farklı);
  üst kol "balon" hâlâ belirgin (rapor da söylüyor).
- 10a Fatih oku 3yan (k/c_10a_fatih_3yan.jpg): koltuk altı boşluğu önce koyu yeşil-kahve; sonra koyu + bir parlak brokar KIYMIK (inceleme
  açısında, küçük). Koyu yeşil (g<=35) kalıntı duruyor.
- 12 a/p PACE=1: pass=1 err=0, 10 yakın kare. İç oğlanı (@475) kart tutuşu aynı (k/o_12_475_*); omuzdaki yarı saydam/düz gölgeli yen
  parçası İKİ koşuda da var (önceden kalan). Fatih oku 3yan (k/c_12_fatih_3yan.jpg): koltuk altı koyu delik iki yanda; sonra küçük
  brokar kıymığı. Arka plan yeniçerileri değişmedi.
- Araç: -h/çıplak çağrı rc 2, --kuru GLB yazmıyor (TUTUYOR). Çıktıya ikinci kez uygulanınca 1 haki üçgen daha seçip tüm dokuyu yeniden
  kodluyor (eş-güçlü değil; küçük).
- 28o PACE=1 a/p ve 13 PACE=1 a/p: 300 sn'de 0 yakın kare (PACE çok yavaş). 28o PACE'siz yeniden: a_t2 5 kare, p_t2 2, p_t3 5 kare; pass=1 err=0.
  k/o_28o_3yan.jpg, o_28o_2oyuncu.jpg, c_28o_3yan.jpg: önce koltuk altında yeşil + haki yama ve gövde yanında yeşil şerit; sonra brokar.
  Koltuk altı kutusunda (700-880 x 600-760) yeşil px 1994 -> 0. TUTUYOR.
- 13 PACE'siz a/p (EK=_h): pass=1 err=0; varsayılan autotest "garage" sürümü, otağ yolu (iç oğlanı) çalışmıyor -> 13 otağı oyunda denenmedi.
## 6. SONUÇ (14:45)
- TUTAN: GLB md5 dda01a0d (belirlenimci), erişimci 0 fark, 1825 görünüm, ölü veri yok; içe aktarma ürünleri bayt bayt aynı, .scn aynı;
  binici yeşil 3628/6375 -> 0/0 (d1 ölçüsü) ve bağımsız piksel ölçüsü 3634/6075 -> 0/0; 28o oyun karesi koltuk altı yeşil 1994 -> 0 px;
  iç oğlanı EN 1,29 -> 1,15 (yalnız metalı), yeniçeri 1,29, Theodoros 1,37; omuz 29,9/30,2/30,2 -> 26,8/27,0/27,0; boşluk ≤0,5 %H iki yanda;
  form ≤1,3 cm; 10a/12/28o/13 SCRIPT ERROR 0; apply --check asıl ağaçta (a3d6cd17) temiz.
- TUTMAYAN/EKSİK: yan_doku "ışık korunur" (dolgu %48 daha parlak) -> koltuk altında brokar kıymıkları (jest yan2 belirgin, 10a/12 oku 3yan küçük);
  çok koyu yeşil seçilmiyor; LISTE ".gitignore" ifadesi yanlış; 10a PACE ile 300 sn'de rc=124 (iki yanda; rapor pass=1 diyordu).
- Engel yok -> gecer=true.
