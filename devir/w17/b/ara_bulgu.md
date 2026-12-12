# W17-B (atlı dizgin tutuşu) ara bulgular
- Kurulum: a/ (HEAD 31ea0efd archive), proj/ (deneme), proj0/ (a/ kopyası, "önce" ölçümleri). HEAD scripts == w16/bv/proj0 (diff -rq boş).
- !!! 08:58 İKİ AJAN AYNI DİZİNDE: bu notu yazan ajan (08:46'da a/ proj/ proj0/ kurdu) kökteki arac/kos.sh ve olc4_node.gd'nin
  başka bir ajanca üzerine yazıldığını ve k/f0 log'unun ezildiğini gördü. Çakışmamak için bu ajan bütün işini
  /root/is/w17/b/w2/ altında sürdürüyor (kendi a/ proj/ proj0/ arac/ k/ ve w2/ara_bulgu.md, yama w2/yama.diff).
  Kökteki arac/, k/, proj/, proj0/ öbür ajanındır; bu ajan oraya yazmaz.
- 09:07 (ana oturum): eski koşu (wf_291532cb-a51) durduruldu; iki b ajanı çakışıyordu. Kökteki a/ proj/ proj0/ arac/ k/ artık sahipsiz; w2/ ile sürdüren ajan sürer, gerekirse kökteki ölçüleri okuyabilir.
- Araç: /root/is/w17/b/arac/olc4.tscn + olc4_node.gd (olc3 + omuz/kalça satırı "WB omuz", gem halkası "WB halka" (dis: halkanın ağız
  yüzeyinden dışarı cm), uzak=1 (kamera 25 m, göğe bakar: ova uzaktan yazılımsal GL'de çok yavaştı → 300 s zaman aşımı), zaman=1
  (dizgin_guncelle, poz_aktar, _son yakın/uzak)). Koşucu arac/kos.sh <proj|proj0> <ad> [ENV] -- [arg]; çıktı k/<ad>/.
  Not: kare=1 zaman=1 koşusu ~80 s; uzak=1 ayrı koşu (~160 s). Bir kez godot 23 s'de sessiz çöktü (yeniden koşunca geçti).
- TABAN f0 (proj0, Fatih): eller_arasi 51.2, dy -9.5, dirsek l 109.9 r 93.5, el_kas_y l 3.2 r ~12, dizgin_ic l %28/4.6 cm r %5/1.8,
  halka l dis -4.4 (içeride) r -3.4. Uzak (seyrek 3): eller_arasi 75.7 (burulma da yok). Zaman: dizgin_guncelle 0.19-0.30 ms,
  poz_aktar 0.10-0.14 ms (makine yüküyle oynuyor: aynı koşu içinde karşılaştır).
- Omuz x'leri koşudan koşuya ±4 cm kayıyor (Hip x -0.2..+3.6): atın duruş salınımı; omuzlarda kalıcı asimetri yok.
- UYGULAMA 1 (proj): hayvan_model.gd olcum'da bütün üçgenler toplanır → on_kas (profil ön tepesi, ±3 bölme ince tarama),
  agiz_ucg + agiz_kem0 (gem halkası ağız kesitinin kenarı ±0,5 cm, ağız kemiği yerelinde), dz_kesit (16 istasyon × 20 bölme x
  aralığı, istasyon kemiği). horse.gd: eyer_kasi(), _dizgin_yol (HayvanModel.dizgin_it ile itme + dışa yumuşatma), _tup_yol,
  eşya tutan elden dizgin geçmez. g_deri.gd: _dizgin_orta (iki kol ORTAK hedef: y = min(kaş-1,5, omuz-27), z kaşın 10 cm önünden
  erime sığana dek 3 cm'ye) + _dizgin_hedef (B'nin IK'sı), _seyrek>2 dalında da dizgin hedefi.
- f1 (ilk deneme, Fatih): eller 19.0, dy 0.2, el_kas_y -6.2/-6.4 (hedef kaşın altında: on_kas orta hat 1.613, aracın kaşı 1.637
  = ortanın 2 cm yanındaki tepe), onkol 16-18° (aşağı fazla), dirsek 110/122, dirsek_x_omuz -1.6/-3.3, bogum 80°, halka dis
  0.5/0.5 cm (iki yan), dizgin_ic l %2.6/0.9 cm r 0, zaman dizgin 0.29 ms (taban 0.19-0.30), poz_aktar 0.18 (0.10-0.14).
- (10:25, kök ajanı; w2/ 09:04'ten beri durgun) Dirsek simetrisi: kutbun sabit yan payı çözmüyor (ky 0/0.1/0.2/0.3 → dirsek x farkı
  3.2/3.6/4.1/4.1 cm; Fatih kol boyları sol 27/34, sağ 28,6/31,5 cm). Çözüm: kol başına kesenle yan pay (dirsek omzun
  DIZGIN_DIRSEK_X=-1,5 cm içinde) bilek döngüsünün içinde → dirsek_xk_fark 0.1 cm. KAS_ALT 0 (dxd: el_kas_y -2.6, 0.015'te -4.1).
- ka1 (Karaca, erim yaklaşık bilekle): r kol aşırı gergin (dirsek 126°, el_omuz_y 24.5), dy -2.1. ka2 GEÇERSİZ: sözlük anahtarı
  olarak zincir sözlüğü (z değişince anahtar bozuluyor) → dizinli dizilere geçildi.
- ka4-ka5 tanı: IK hedefe tam varıyor (fark 0.0 cm); dy farkı Karaca modelinin sağ el kemiğinden: boğumların (İşaret..Serçe)
  el eksenine uzaklığı sol +1.8..-4.0, sağ -0.4..-6.4 cm (Fatih iki elde +6.3..+0.4 simetrik) → yumruklar aynı yükseklikte iken
  bilekler 2.4 cm farklı. DIZGIN_EL_ORTA=0.5 (görünen elin ortası yumrukla bilek arası) eşitlenir: ka6 eller_dy -0.9, yumruk
  (boğum ortası) dy +1.5.
- Dizgin yumruğun sırtında bitiyordu (Karaca 1on34 yakın el): Horse dizgini el ekseninin 4,5 cm noktasına çiziyordu. Yeni
  GDeri.dizgin_ucu: serçenin altı (yumruktan çıkış) + avuç içindeki eksen noktası; f6 kareleri: dizgin yumruğun altından girer.
- ka6-ka7: r Thumb3 at_sipahi ön kaşının İÇİNDE (8 cm; kaşın 3,6 cm altında kesit x -12,4..+12,7: kaş 25 cm geniş). Neden: erim
  eşitleme sağ yumruğu kaşın 1,8 cm önüne çekiyordu. Kol başına alt sınır DIZGIN_ON_EN → ka8: yumruk_at_ic 0/0, köşe 5.5/4.0 cm.
- ka8 (Karaca, son): eller 20.0, dy -0.9, yumruk_dy 1.6, el_kas_y -2.6/-1.7, el_omuz_y 26.1/25.1, onkol -2.7/0.7, bogum 75/75,
  dirsek_xk_fark 1.3, dirsek 99/116, dizgin_ic 0/0, halka 0.5/0.5. (taban ka0: eller 57.0, dy -1.4, el_omuz_y 25.8, dizgin_ic l %38.5/6.7 cm,
  halka l -4.9 r -0.7)
- f6 (Fatih, son): eller 18.7, dy 0.0, el_kas_y -2.6/-2.6, el_omuz_y 34.8/34.8, onkol 11.8/10.3, bogum 82.6/76.7, dirsek_xk_fark 0.1,
  dizgin_ic l %2.6/0.3 cm r 0, halka 0.5/0.5, zaman dizgin_guncelle 0.201 ms, poz_aktar 0.172, _son yakın 0.129 uzak 0.097.
- Yürüyüş (10:50): ölçüm aracı "son" örneğinde atın ağını yenilemiyordu (eski pozla kıyas: fy2/fy4/fy5 "son" geçersiz) → düzeltildi.
  Ayrıca dizgin_ic artık Horse'un çizdiği uca (dizgin_ucu, eşya tutan elden öbür el) göre ölçülüyor.
- Yürüyüşte sağ dizgin boynun %28'inde 5,7 cm içerideydi: istasyon kemikleri baş zincirinin ilk kemiğinin gerisinde -1 (dinlenme
  pozu) idi, boyun kökü yürüyüşte 9 cm yana salınıyor. Önce tek baskın kemik (%18/0,5 cm), sonra dilimin derisinin en ağır 3
  kemiğinin ağırlıklı karışımı (doğrusal deri; baş zinciri + ataları, kürek kemikleri hariç) → fy6 yürüyüş en çok %5,1 / 1,1 cm,
  son 0/0; Karaca kay2 yürüyüş 0/0. Zaman (aynı süreçte, makine yüklü): yeni 0,565 ms, düz tüp 0,358 ms; proj0 0,19 ms
  (yük çarpanı ~1,9 → yüksüz ~0,30 ms).
- Karaca yürürken el_omuz_y 24,4-24,7 (omuz sallanıyor); OMUZ_ALT 0,28 denendi: yürüyüşte başparmak kaşa giriyor (1/6) → 0,27 kaldı.
- Görünen elin ortası (yumruk-bilek ortası) kaş hizasına: Fatih +1,3 cm (el_kas_y -2,6 → -1,7). İndirme yönünde uygulanınca
  sipahi başparmağı kaşa giriyor, dirsek 124→138° (si2) → yalnız yukarı. Sipahi (si3): eller 16,2, dy -0,5, el_kas_y 2,3/2,9
  (kaş hizasında yumruk; bilek yumruğun üstünde), el_omuz_y 30,6/29,9, dirsek 125/136 (at_sipahi'de oturuş kaşın 38 cm
  gerisinde, erim sınırı), dizgin_ic 0. Taban si0: eller 48,9, el_kas_y 5,6/6,3.
- (11:40) Uzak dal (_seyrek>2, kamera ≥22 m): binişte _dizgin_tut + _dizgin_hedef koşuyor → fu1 eller_arasi uzak 18,5 = yakın 18,5
  (taban 51 → 76 cm sıçrama). Bedel (_son, aynı süreç, zaman3): uzak 0,090-0,095 ms, IK'sız 0,053-0,062 ms (+~0,04 ms/atlı).
  Geri dönüş bayrağı GDERI_DIZGIN_IK0=1.
- Konuşan atlı baş sallama (rig.gd binis dalı; jest bölgesine dokunulmadı): bas_aci aralığı f10 0-13,5° (konuşurken),
  proj0'da 0-28,1° yavaş salınım. Konuşmayan atlıda eski yavaş salınım aynı.
- Oyun içi 28o (cek.sh kopyası, --path proj, PACE0=1 YAKINKONUS=fatih): 300 s içinde yalnız 0oyun + 1on34 çekildi (bölüm
  diğer açılardan önce bitiyor); k/m_28o_oyun.jpg; YAKINKARE jw=0.00/0.00.
- Gerileme: HayvanModel.olcum eski alanları 13 hayvanda proj0 ile AYNI (k/hms_*.txt); toplam süre 758 → 908 ms (model başına bir
  kez). goster_kare (nihat2, yeniçeri, iç oğlanı) proj-proj0 farkı proj0-proj0 gürültüsü düzeyinde (0,02-0,03), SCRIPT ERROR 0.
  28o D28O_T_01 aynı. Hikmet/Theodoros koşulmadı (değişiklik yalnız biniş/Horse'a bağlı).
- Temizlik sonrası doğrulama (f10/ka12/mi3, yalnız yorum + _dzt silme): Fatih eller 18,6 dy -0,1 el_kas_y -1,7/-1,7 el_omuz_y
  33,4/33,3 onkol 9,9/7,7 bogum 82/76 dirsek_xk_fark 0,2 dizgin_ic 0/0 halka 0,5/0,5; zaman dizgin_guncelle 0,298 ms
  (yol0 0,197-0,227). Karaca eller 19,9 dy -0,9 dirsek_xk_fark 1,9 (ka11 1,2; salınım içinde 0,4-5,0) el_omuz_y 26,0/25,2.
  Mızraklı: dizgin sol yumrukta, sol el_kas_y 0,8 el_omuz_y 25,3 dizgin_ic 0. SCRIPT ERROR 0.
- Montajlar: k/m_f_son.jpg, m_f_yakin.jpg, m_ka_son.jpg, m_mi_son.jpg, m_si_son.jpg (üst satır proj0, alt satır proj).
- (11:55) Asıl ağaç 31ea0efd → a3d6cd17a ilerledi (jest işi: g_deri _jest_sapma/JEST_AVUC, rig _tutarken_jest, kavrama).
  yama.diff apply --check geçiyor. Birleşik deneme (projm = git archive HEAD + yama): fm1 Fatih ölçüleri f10 ile aynı
  (eller 18,6, dy 0,0, el_kas_y -1,7/-1,7, dirsek_xk_fark 0,1, dizgin_ic 0/0, halka 0,5/0,5), jw_l/jw_r 0,00, SCRIPT ERROR 0.
  Yeni jest yolu activity=="" ister: binici jw 0 kalır.
