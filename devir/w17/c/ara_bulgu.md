# W17-C ara bulgular (okuma/gösterme tutuşu)
## Kurulum
- a/ = HEAD 31ea0efd archive (scripts tests tools); proj/ kopya + bağlar; config/name "... w17c".
- p0/ = a/scripts kopyası + proj/tests (ölçü eklentileri) → "önce" ölçümleri. arac/ok.sh <p0|proj> <etiket> <kim> <esya>; YAKIN=0 el yakınları
  olmadan (~2 dk/kişi; yakınlı 4 dk). Ölçü satırları (proj/tests/_karakter/oku_kare.gd): OKUYUK (yükseklikler), YAN2OLC (yan2'de yakın el:
  alt_tasma, ust_tasma, uc_dik, kalinlik, dis), BASBAKIS (baş-yaprak açısı).
## Ölçümler
- t0 (p0, Fatih form): orta 1.259 alt 1.138 el 1.20-1.22; R bukum70 köşe-7, L bukum80 köşe12; sapma -50/-50; YAN2 (yakın el = SOL):
  alt_tasma 1.7 ust 18.8 kalinlik 4.0 dis 3.4; BASBAKIS aci 11.
- e1 (proj: BAS + BUKUM[40,55,70] + UC_YAN form; KOSE_COK 45 deneme): orta 1.311 alt 1.190 el 1.27; R bk55 köşe-7, L bk70 köşe12;
  sapma -56/-62 (kötüleşti); YAN2 alt_tasma 3.5 kalinlik 3.7.
- TERİM DÖKÜMÜ (W17_DOKUM, arac/dokum.py): köşe arttıkça sapma ~1°/° düzelir (R: -7→-56, 18→-35, 28→-25, 43→-9) ama avuç yukarı
  açısı ~0.7°/° artar (25→42→49→57°) ve OKU_P_AVUC_YUKARI (15° eşik) cezası sapma kazancından büyük; köşe ≥28'de kes/delme başlar
  (orta yükseklikte). Alt köşede (oran 0.75) köşe 38-67 kesişimsiz, sapma ~0, ama avuç 54-61° yukarı.
- Sapmanın kökü (ÖLÇÜLDÜ): aday uzayında düşük sapmalı adaylar var (köşe ≥18), onları AVUC_YUKARI cezası eliyor. Yaprağı öne/geri
  kaydırmak (W17_ON 0.19/0.31: sapma -50/-60, -58/-61) etkisiz.
- Zorlanmış adaylar (görsel, k/z_c_*.jpg): c2 (bk40 köşe35 oran.55): yandan el alt köşede, parmaklar kâğıdın ardında yukarı, şiş yok
  (alt_tasma -0.6 kalinlik 2.8); ama önden 3/4 sağ el kâğıdın altında avucu yukarı açık el (tepsi/açık pençe). c1/c3 benzer.
- PAY [0.85,0.2,0.1] (kökte daha çok büküm): kalinlik 3.7→3.4, Index2 d -3.0 değişmez → kanca köklü değil.
- 3yan KÖK (ölçüldü): yakın el kenarı C-kanca gibi sarıyor: bilek kâğıdın OKUYAN yanında 5 cm (Hand d=+5), kenarın 4.5 cm dışında;
  parmak kökleri/orta boğumlar arka yüzün 3-3.5 cm ardında (kalinlik 3.7-4.0), uçlar geri kıvrılıp arka yüze değiyor; tutuş alt
  üçte birde (alt_tasma 1.7-3.5): yandan kâğıt çizgisi kancanın üstünden girip altından çıkıyor.
- c4/c5 (bk40, köşe 25/15, oran .12/.35): yandan iyi (kâğıt elin ardında biter) ama 1on34'te sağ el açık pençe (parmaklar kâğıttan
  kopuk kıvrık), sol sapma -56/-60. k70a/b (bk70 köşe15/22 oran.55): sol serçe alt kenarın 2.4 cm DIŞINDA → olmaz.
- h55/h65 (yalnız iniş .55/.65, arama serbest): kanca alt köşede; YAN2 alt_tasma 1.3/-0.2 (kâğıdın ucu yumrukta biter, şiş yok),
  1on34 kenetli el (iyi), önden iyi; h65'te sağ serçe ucu kenarın 0.5 cm dışında → .55 sınır. sapma -52/-58 (değişmez).
- s1/s15/s2 (iniş [.35,.55] + 35°'yi aşan sapmaya derece başına 1/1.5/2 ceza): R köşe 13 bk55 sapma -35, L köşe 17→22 sapma
  -38/-38/-34; YAN2 alt_tasma 0.2/-0.3; KESISIM 0; önden/1on34 kenetli el korunur (k/z_s_*.jpg). SEÇİM: uzun yaprakta iniş
  [.35,.55] + OKU_SAPMA_COK 35 / OKU_P_SAPMA_COK 2.0 (yalnız uzun yaprakta: mektup/kart değişmesin).
- Madde 8 kökü (kod okuması): rig.hold_item(read) yalnız head rotation:x'i 0.42'ye götürüyor; elde eşya varken lock>0 ve
  rig.update erken dönüyor, baş eşyadan önceki yaw'da (rastgele bakınma ±0.45 rad ya da oyuncuya bakış) donup kalıyor.
- UYGULANDI (proj): OKU_INIS_ORAN_UZUN [-.25,-.1,.12,.35,.55] (uzunda .55 eklendi; .12 dahil olsa da sapma terimiyle Fatih
  sol el .55'i seçiyor), OKU_SAPMA_COK 35 / OKU_P_SAPMA_COK 2 (uzun), OKU_P_UC_DIS 30/cm (uzun; dışarıdaki uç).
- Madde 8 UYGULANDI: rig.hold_item(read) baş rotation (0.42,0,0)'a tween. oku_kare bas_yaw=0.45: p0 BASBAKIS aci 24 yaw 26
  → proj aci 5 yaw 0.
- FORM 4 kişi (p0 → proj): Fatih sapma -49/-50 → -35/-34, YAN2 alt_tasma 1.7 → -0.3, orta 1.254 → 1.311, alt 1.134 → 1.189;
  Nihat -45/-41 → -32/-36, alt_tasma 2.7 → -1.0; Theodoros -45/-38 → -27/-35, alt_tasma 0.9 → -0.1, KESISIM 0/0 (yen yok);
  Hikmet R -11 → -18, L -50 → -49 bilek -65 → -71 (tabanda da bilek geriye ~65° kırık; kâğıt 4.4 cm yüksek). Hepsinde
  KESISIM 0. OKU_P_UC_DIS olmadan Hikmet sol yüzük/serçe alt kenarın 0.7/1.9 cm dışındaydı.
- MEKTUP 4 kişi: değişmedi (mektup 1.2 cm kalın: eski yükseklik; kısa: sapma terimi yok). Nihat puan 19.0/19.9 → 18.1/16.6
  (13–20 içinde). Mektupta sapma -54..-71 kalıyor (KALAN). OKU_P_UC_DIS mektupta Hikmet sol bileği -63 → -80 yaptığı için
  yalnız uzunda.
## Gösterme (goster_kare GOSOLC; alici=<sağa>,<öne> m)
- g0 (p0 = proj gösterme tabanı, alıcı sağ-önde 22°): yuz_ileri -17 (yazılı yüz gövdenin önünden 17° +x'e = tutan kolun yanına =
  YakinKare 3yan kamerasının yanına; "kameraya yarı dönük" KÖKÜ: GOSTER_DONUK sabit 0,3 rad), yuz_alici 41-43; Nihat Index2 d 2.8,
  Middle4 ic -2.0, Ring4 ic -4.6, Pinky4 -7.0 (yüzük/serçe düz 0/0/0); iç oğlanı yüzük/serçe kıvrık. KESISIM 0. Rig "r" kolu
  kişinin +x (sol) yanında.
- Madde 7 UYGULANDI: _goster_donuk (goster_alici metası → alıcıya yatay yön, -0.35..0.6 rad), otag_hall.page_present ve
  chapter12 (_give_to_fatih iç oğlanı, _companions Nihat) metayı Sultan'a kurar, bırakınca siler. proj: alıcı sağda yuz_alici 1-2,
  önde 7-8, solda 8-10 (önce 41-43); KESISIM 0.
## Madde 6 (gösterme tutuşu; goster_kare alici=0,3; GOSOLC alt = ucun alt kenardan yüksekliği cm)
- g1 (GOSTER_PARMAK 22/18/8 önce, YAN_ALT .25, ACI 75): Nihat 12/10/6'yı seçer (22/18/8 kurulmaz), Index2 d 3.4, Middle alt -1.7.
- YAN_ALT .25-.35 × ACI 60-75 kaldırmasız: yaprak 1.16-1.29'a iner, orta yine alt kenarın altında. L35a75: Ring alt -1.3.
- L35a70 + kaldırma 0.04 (+ boy×0.1): Nihat Middle alt 0.8, Ring 1.4, Pinky -0.5, Index2 d 3.4, kose_el 1.5 (önce 11.6), kagit_orta
  1.32; iç oğlanı (düz takım seçer) Middle -0.1, Ring 1.0, Index2 2.8, kose_el 1.1. KESISIM 0. P6/P9 (6/6/4, 9/8/5 önce): Nihat
  yine 12/10/6, iç oğlanı Index2 4.2 → olmaz. P0 (düz önce): Nihat yüzük/serçe düz, -2.8/-4.8 havada → olmaz.
- UYGULANDI: Kavrama.GOSTER_PARMAK [12/10/6, düz], GOSTER_ACI 70 (kip "goster"; KART_PARMAK/KART_ACI dokunulmadı),
  GDeri GOSTER_YAN_ALT 0.35, GOSTER_YAN_KALDIR_ORAN 0.1 + GOSTER_YAN_KALDIR 0.04, _goster_kip, _kart_kenar anahtarında kip.
- fin (proj son): Nihat orta 1.305 Middle alt 0.8 Ring 1.4 Pinky -0.5 Index2 d 3.4 kose_el 1.5 dirsek_dis 4.1; iç oğlanı orta 1.282
  Middle -0.1 Ring 1.0 Pinky -0.7 Index2 2.8 kose_el 1.1 dirsek_dis 5.8; KESISIM 0; isaret_gecis Nihat -8.7 (önce -9.1).
  Koşudan koşuya omuz/kagit_orta ~2 cm oynuyor (p0_g0 1.321 / proj_g0 1.297 aynı kod).
- Index2 d ≤3.0 Nihat'ta tutmadı (3.4; tabanda 2.8 ama orta/yüzük/serçe havadaydı). Başparmak-önde (okunan küçük kart yolu)
  DENENMEDİ.
- Madde 7 düzeltme: alıcı gövdenin öbür yanındayken (alici=1.2,3; -x) -0.35 rad dönüş yaprağı göğsün içine sokuyordu (fin_sag:
  iç oğlanında kâğıt hiç görünmüyor; g_al_sag'da da öyleydi). GOSTER_ALICI_EN 0 → yüz önde (yuz_ileri 0, yuz_alici 24; önce 42).
- Hikmet kartı (oku_kare card; c_p0 → c_proj): isaret_gecis -22.3 → -22.3, sol el parmak ölçüleri birebir, KESISIM 0; kart-baş
  farkı 0.145 → 0.146 (beden 2 cm aşağı: koşu oynaması).
- Son form (fin_form) ve mektup (fin_mektup) proj ile yeniden: sonuçlar proj_form4b / t0_mektup ile aynı. Nihat mektup puan
  19.09/20.14 (taban 19.03/19.88).
- kose_el en yakın kemik: Pinky2/Ring2 (serçe/yüzük kökü). YAN_ALT 0.30-0.40 aralığında 1.2-1.6'da kalıyor; köşeyi yumruktan
  çıkarmak ≥0.47 ister (0.45'te yazı örtülüyordu). y40 (0.40 × 70, KALDIR_ORAN 0.15): orta/yüzük/serçe alt 1.4-2.2/2.4-2.8/0.8-1.0
  (hepsi kenar üstü), kagit_orta 1.29-1.32, KESISIM 0 → SEÇİLDİ (0.35'te serçe -0.5/-0.7).
- SON (fin_y40, alici=1.2,3): Nihat orta 1.291 Middle/Ring/Pinky alt 2.2/2.8/1.0, Index2 d 3.4, kose_el 1.6 (Pinky2), dirsek_dis 3.5;
  iç oğlanı orta 1.293, 1.4/2.4/0.8, Index2 2.8, kose_el 1.5 (Ring2), dirsek_dis 6.0; yuz_ileri 0, yuz_alici 23-24; KESISIM 0.
- W17_* geçici kodlar silindi; yama.diff kuruldu, apply --check temiz. Kareler k/son_*.jpg.
- KALAN: Nihat Index2 d 3.4 (>3.0); köşe yumruğun kenarında (kose_el 1.2-1.6); başparmak-önde tutuş denenmedi; mektupta sapma
  -54..-72; Hikmet form sol bilek -70 / sapma -48; oyun içi sahne kareleri (10a/12/3) çekilmedi, test düzeneği kareleri var.

# ONARIM TURU (sınayıcı GEÇMEZ; taban HEAD a3d6cd17)
- Eski dizinler a31/ proj31/ p031/ (31ea0efd tabanı). Yeni a/ = HEAD a3d6cd17; proj/ = a + eski yama (git apply -p2 temiz, ofsetli);
  p0/ = a/scripts + proj/tests,tools. TÜM önce değerleri artık p0 (HEAD) ile.
