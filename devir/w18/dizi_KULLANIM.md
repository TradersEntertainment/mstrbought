# Oyun içi hareket şeridi (YAKINDIZI)

Tek kare hareket kusurunu göstermez. Bu araç, bölüm autotest'le (PACE=1, oyuncu hızında) oynarken seçilen kişinin
**ardışık** karelerini oyun DURMADAN alır ve 4x3 şerit yapar.

Yalnız deneme projesinde: `/root/is/w18/arac/proj` (scripts/ ve tests/ asıl ağaçtan kopya, gerisi sembolik bağ).
Asıl oyuna (/home/user/nothistorygame) hiçbir şey eklenmedi.

## Komut

    /root/is/w18/arac/dizi.sh <cikti> <bolum[:cesit]> [kim]

- `<cikti>`: /root/is/w18/ altında bir dizin (yoksa açılır).
- `<bolum[:cesit]>`: `10a`, `43o`, `3`, `13`, `10a:refuse` ...
- `[kim]`: kişi süzgeci, virgüllü alt dizeler (küçük harf): spk (`SPK_FATIH` -> `fatih`), yüz adı (`nihat`), GDeri model adı
  (`asker_yeniceri`, `biz_kesis`), düğüm adı. Boş = herkes (oyuncu kamerasına 12 m içindeki herkes).
  Kişiler "persons", "soldiers" ve "persons_hikmet" (Hikmet ayrı sınıf) gruplarından alınır; oyuncu alınmaz.
- Dosyadaki kişi adı: spk varsa o (`fatih`, `nihat`, `riza`, `mufide`), yoksa yüz adı, Hikmet için `hikmet`, yoksa model+sıra
  (`asker-yeniceri-1`: 10a'da iç oğlanı; `biz-erkek4-1`, `biz-kesis-1`: 13 sokak figüranları).

Çıktı:
- `<cikti>/log_<bolum>.txt` (Godot günlüğü; `YAKINDIZI basla/bitti/iptal/nabiz` satırları)
- `<cikti>/kare/<bolum>_<kisi>_<an>/<aci>_<kk>.jpg` + `meta.json` (her karenin ölçüleri)
- `<cikti>/serit_<bolum>_<kisi>_<an>_<aci>.jpg` (4 sütun x 3 satır, 640x480 kare, toplam 2560x1474)
- stdout: her şerit için `DIZI <dosya>`, sonda `SONUC <bolum> kod= pass= err= dizi= log=`

Şerit yeniden üretmek (Godot'suz): `/root/is/venv/bin/python3 -I /root/is/w18/arac/serit.py <cikti> [bolum]`

## Anlar (DIZI_AN)

| an | ne zaman | 2. dizi |
|---|---|---|
| `konus` | kişinin repliği başlar başlamaz (HUD `simdiki` yeni satırı o kişiyse ya da `talking` yükseldi) | sonraki replik: `konus2` |
| `yuru` | hız 0,2 m/s'yi geçtiği kare (yürümeye başlama) | 1,5 sn'dir yürürken (v>0,35): `yuru2` |
| `bos` | 1,2 sn'dir kıpırdamıyor ve konuşmuyor | en az 8 sn sonra: `bos2` |

Kişi+an başına en çok 2 dizi; bölüm başına en çok DIZI_TOPLAM (40). Aynı anda tek çekim; çekim sürerken başlayan replik
sıraya girer ve yürüme/boşta çekimini keser (`YAKINDIZI iptal`, o dizi sonra yeniden alınabilir). DIZI_TOPLAM sınırı replik
başlarını kapsamaz (boşta dizileri sınırı doldursa da replikler alınır).

Sahte yürüme eleği: Rig.speed kişi yerleştirilince/ışınlanınca ya da yürüyüş biterken de yükselir (10a'da tahttaki Fatih
yerinden kıpırdamadan v=2,0 "run" gösterdi). Yürüme dizisinin ilk 5 karesinde (~0,3 sn) kişinin konumu 3 cm'den az değiştiyse
dizi bırakılır (`YAKINDIZI iptal ... (yerinde: konum sabit, v=..)`), hak geri verilir. Dizi boyunca yatay yer değiştirme
meta'da `yer_m`; dizinin sonunda hâlâ ~0 ise başlıkta `YERINDE` yazar.

## Açılar (DIZI_ACI)

Her açı ayrı bir alt görüntü (SubViewport, aynı dünya ve ışık) ve kamerası; açı hesabı YakinKare'nin (`_yerlestir`, `_odak`,
`_binici`) aynısı, kamera her karede kişiyi izler:
- `oyun`: oyuncunun bakış yönünden 1,6 m (YakinKare "oyuncu" açısı)
- `on34`: önden 3/4 (0,8 / 0,3 / 1,7 m)
- `yan`: yandan (1,6 / 0,2 / 0,4 m)
- ek: `on` (tam önden), `arka`, `ekran` (oyuncunun gerçek ekranından kişinin çevresi kırpılır; ana görüntü çizilmeye devam eder)
Oyuncu kamerası hiç yerinden oynamaz.

Duvar: dizinin ilk karesinde odaktan (göğüs, elde eşya varsa göğüsle eşya arası) her kameraya fizik ışını atılır (kişi
gövdeleri hariç). Asıl açı kapalı, aynası (sağ-sol) daha açıksa açı aynalanır (karede `kamera: on34:ayna`); ikisi de kapalıysa
asıl açı kalır, karede `kamera: on34:duvar?`, günlükte `YAKINDIZI duvar <bolum> <kisi> <aci> asil= ayna= carpan=<düğüm>`.
Kamera yaklaştırılmaz (görünmez çarpışma kutuları ışını da kestiği için kamera 0,4 m'ye inip yalnız göğsü çekiyordu).

Örtme (DIZI_ORTU): hedefin 4 m çevresindeki başka bir kişi kamera ile göğüs arasına girerse, o kişinin ağları yalnız o
kameradan gizlenir (katman bitleri 11 = ana, 12+i = i. alt kamera; çekim bitince eski katmanlar geri gelir). Diğer açılarda
ve oyuncunun ekranında görünmeye devam eder; karede `ortu gizli: <kisi>@<aci>`.

## Ortam değişkenleri

| değişken | varsayılan | anlamı |
|---|---|---|
| YAKINDIZI | (dizi.sh verir) | çıktı dizini; yoksa araç ilk karede kendini siler |
| DIZI_KIM | boş | kişi süzgeci (dizi.sh'nin 3. bağımsız değişkeni) |
| DIZI_N | 12 | dizi başına kare |
| DIZI_FPS | 15 | kareler arası oyun zamanı 1/FPS |
| DIZI_ACI | oyun,on34,yan | açılar |
| DIZI_AN | konus,yuru,bos | anlar |
| DIZI_MESAFE | 12 (kim verilince 40) | oyuncu kamerasına en çok uzaklık (m) |
| DIZI_BOY | 640x480 | kare boyu |
| DIZI_ZAMAN | adim | adim / sabit / gercek (aşağıda) |
| DIZI_SEYREK1 | 1 | çekilen kişinin iskelet seyreltmesi çekimde 1 (yakından gören oyuncu gibi) |
| DIZI_ORTU | 1 | hedefle kamera arasına giren kişi yalnız o kameradan gizlenir |
| DIZI_UZAK | 60 | alt kamera uzak düzlemi (m) |
| DIZI_ANA3D | 0 | 1: çekimde ana görüntünün 3B çizimi açık kalır |
| DIZI_KONUS_GEC | 0 | replik başından sonra bekleme (sn) |
| DIZI_TOPLAM | 40 | bölümde en çok dizi |
| DIZI_SURE | 900 | Godot zaman aşımı (sn, en çok 900) |

## Zaman (neden ve nasıl)

xvfb/llvmpipe'te kare 0,25 sn (10a) ile 2,5 sn (43o) sürüyor. Motor süreç adımını fizik sınırına kırpıyor (kare başına en çok 8
fizik adımı -> oyun adımı en çok 0,133 sn); HUD'un PACE replik süresi ise duvar saati. Sonuç: ağır sahnede replik oyun
zamanında 0,3 sn sürüyor, jest oturmuyor; ardışık kareler 0,1-0,13 sn arayla.

- `adim` (varsayılan): çekim sürerken `Engine.max_physics_steps_per_frame` 8 -> 6 -> 4 (=60/FPS). Her kare tam 4 fizik adımı
  (1/60) = 1/15 sn oyun zamanı: 15 FPS'te oynayan oyuncunun gördüğü. Kademeli iniş hız ölçümünün sıçramasını önler.
  Çekim bitince eski değer geri gelir. Karede `t` (süreç) ve `fizik t` yazılı; ikisi eşit olmalı.
- `sabit`: `Engine.time_scale` ile (eski yöntem; fizik hızı ayrıca ayarlanır).
- `gercek`: dokunulmaz.
- Deneme projesinin `scripts/ui/hud.gd` kopyasında YAKINDIZI ortamına bağlı kanca (`_yakindizi_bekle`): çekim sürerken replik
  süresi oyun zamanıyla işler (yoksa ağır sahnede replik çekim bitmeden kapanıyor, kol iniyordu). Ortam yoksa eski satır.

## Şeritte ne yazar

- Sol üst: `#k  t=0.267` (kare no, dizinin başından oyun zamanı)
- Alt satır: `v` (Rig.speed m/s), `w2` (GDeri katman 2 ağırlığı: 0 = Tripo animasyonu, 1 = bebek aktarımı), `anim/cal`
  (GDeri._anim / AnimationPlayer'da çalan), `jr/jl` (jest ağırlığı sağ/sol), `sy` (seyreltme), `ts`, `KONUS` (o kare konuşuyor),
  `TUT` (elde eşya)
- Üst satır (mavi): `fizik t`, `ortu gizli: <kisi>@<aci>` (o karede o açıdan gizlenen örtücü)
- Başlık: bölüm | kişi (model) | an | açı | replik anahtarı ya da tetik notu | kare sayısı, FPS, zaman kipi

meta.json her kare için ayrıca: `ft` (fizik zamanı), `real_dt` (duvar saniyesi), `adim`, `act` (Rig.activity), `busy`,
`satir` (konuşuyorsa HUD satırı), `p` (kişi konumu), `pk` (iskelet kök kemiği), `pc` (oyuncu kamerası), `ortu`, `kam`.

## Örnek şeritler (bu turda üretildi)

- 10a Nihat replik başı: `/root/is/w18/arac/s2/serit_10a_nihat_konus2_on34.jpg`,
  `/root/is/w18/arac/s9/serit_10a_nihat_konus2_oyun.jpg`
- 10a Fatih replik başı: `/root/is/w18/arac/s9/serit_10a_fatih_konus_on34.jpg`, `/root/is/w18/arac/s9/serit_10a_fatih_konus2_yan.jpg`
- 10a Nihat yürürken: `/root/is/w18/arac/s12/serit_10a_nihat_yuru_on34.jpg`, `/root/is/w18/arac/s12/serit_10a_nihat_yuru2_yan.jpg`
- 10a iç oğlanı yürüme başı: `/root/is/w18/arac/s12/serit_10a_asker-yeniceri-1_yuru_on34.jpg`
- 10a boşta: `/root/is/w18/arac/s9/serit_10a_fatih_bos_on34.jpg`, `/root/is/w18/arac/s9/serit_10a_asker-yeniceri-1_bos2_yan.jpg`
- 10a sahte yürüme (Fatih yerinde v=2,0 run; artık elenir): `/root/is/w18/arac/s10/serit_10a_fatih_yuru_yan.jpg`
- 43o Fatih replik başı: `/root/is/w18/arac/s4/serit_43o_fatih_konus_on34.jpg`, `/root/is/w18/arac/s4/serit_43o_fatih_konus2_yan.jpg`;
  boşta: `/root/is/w18/arac/s4/serit_43o_fatih_bos_oyun.jpg`
- 13 (city) figüran yürüme: `/root/is/w18/arac/s5/serit_13_city_biz-erkek4-1_yuru_on34.jpg`,
  `/root/is/w18/arac/s5/serit_13_city_biz-kesis-1_yuru_yan.jpg`
- 3 Büro: Hikmet replik başı `/root/is/w18/arac/s11/serit_3_hikmet_konus_on34.jpg`, yürüme (anim look_around ile kayma)
  `/root/is/w18/arac/s11/serit_3_hikmet_yuru2_on34.jpg`; Müfide `/root/is/w18/arac/s11/serit_3_mufide_konus_oyun.jpg`;
  Rıza `/root/is/w18/arac/s8/serit_3_riza_konus_on34.jpg`

## Sınırlar

- 43o xvfb/llvmpipe'te kare başına 2,3-2,7 sn; bölüm 900 sn'de bitmez (kod 124). Bitene kadar alınan diziler yazılır
  (s4: 4 dizi). 43o için DIZI_KIM ve DIZI_AN ile daraltın; tam koşu ekranlı ve hızlı bir makine ister.
- Aynı anda tek çekim (~2,5-5 sn duvar). Çekim sürerken başlayan yürüme/boşta anı kaçar; yalnız replik başı sıraya girer
  ve süren yürüme/boşta çekimini keser. Kalabalık sahnede DIZI_KIM verin (10a'da iç oğlanının yürüme başı ancak süzgeçle
  alındı).
- Görünmez fizik çarpışma kutuları (bölme duvarı, kapı) ışını kestiği için duvar sınaması yanılabilir; Müfide (3) on34/yan
  "duvar?" kalıyor, Hikmet (3, garaj) yan açısı duvarın dışından çekilebiliyor. oyun açısı her zaman doğru yerde.
- Çekim sırasında oyun yavaşlar (adim kipi): ağız/vizem zamanlaması ve ses duvar saatiyle işler, oyun zamanıyla değil; ağız
  karelerini bu araçla değerlendirmeyin.
- oyun açısı 1,6 m'den göğsü kadrajlar; eller alt kenarda kalabilir, ayaklar görünmez (ayak için yan/on34).
- `t` ile `fizik t` arasında ±0,01 sn dalgalanma (süreç ve fizik adımı ayrı sayılıyor); kareler arası 1/15 sn'den ±0,01 sapabilir.
- Deneme projesinin `scripts/ui/hud.gd` kopyasında ortama bağlı replik bekleme kancası var; asıl oyunda yok. Asıl ağaca
  taşınırsa yalnız `YakinDizi` autoload'u, `yakin_dizi.gd` ve bu kanca gerekir.
- Rig.speed tabanlı tetik: yürüme animasyonu oynamadan kayan kişi (3 Hikmet, anim look_around) yine "yuru" sayılır; tersine
  yerinde run oynayan kişi (10a Fatih) elenir ama kusur olarak ayrıca raporlanmaz (ara_bulgu.md'ye yazıldı).
- Godot çıkışında "2 resources still in use" / PagedAllocator hataları her koşuda var (araçla ilgisiz).
