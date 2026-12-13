export const meta = {
  name: 'el-kol-kok',
  description: 'Bütün karakterlerde el-kol hareketlerinin genel kökü: hareket şeridi aracı, dört alan (boşta, yürüyüş, konuşma jesti, katman/emote), çürütücü, sentez',
  phases: [
    { title: 'Araç', detail: 'oyun içi ardışık kare (hareket şeridi) aracı, deneme projesinde' },
    { title: 'Kök', detail: 'dört alan: boşta kollar, yürüyüş salınımı, konuşma jesti, katman geçişi/emote/eşya' },
    { title: 'Sınama', detail: 'her alanın bulgularını bağımsız çürütücü sınar' },
    { title: 'Sentez', detail: 'düzeltme planı: sıra, dosya/satır, ölçüt' },
  ],
}

const ORTAK = `
BAĞLAM (oyun "Gerçek Tarih Bu Değil", Godot 4.4.1, GDScript):
- Sahibinin eleştirisi (13 Aralık, bu hafta düzelmeli): "genel olarak tüm karakterlerde el kol hareketleri ... bozuk", "rezalet
  bunlar ciddi eleştiriler". Ayak/kayma (G34) ve ağız (G33) AYRI işlerde, bulut yardımcılarda: sen yalnız KOLLAR, ELLER, OMUZ, BİLEK.
- Proje: /home/user/nothistorygame (dal yerel/aa27fix). Godot: /root/is/godot/godot. xvfb-run kurulu. numpy yalnız /usr/bin/python3'te;
  Pillow: /root/is/venv/bin/python3 -I. Ekranlı koşu: timeout 600 xvfb-run -a -s "-screen 0 1600x900x24" <godot> --path <proj>
  --rendering-driver opengl3 --resolution 1600x900 -- --chapter=<n> --autotest[=<çeşit>]  (PACE=1 ortamı bölümü oyuncu hızında yürütür).
- Karakterler: gerçek model (Tripo, kadro: assets/models/g/kadro/<ad>.glb, katalog kadro_katalog.json) "GDeri" katmanıyla
  scripts/npc/g_deri.gd'de, altındaki yordamsal bebek iskeletinden (scripts/npc/person.gd + scripts/npc/rig.gd) poz alarak çizilir.
  Katman 1 (_w2 = 0): modelin kendi Tripo animasyonları (idle, standing_relax, look_around, walk, run + 5 ek: agree, angry_01,
  fold_arms, greet_01, laugh_01; hangisi var: ap.get_animation_list()). Katman 2 (_w2 > 0: konuşma, jest, eşya, iş, kilit, emote):
  bebeğin pivot açıları modele aktarılır, kollar IK ile bebeğin el noktasına (g_deri.gd _son_ic ~2490 sonrası). rig.gd: JEST_MODEL
  (~86, 10 alan), JEST_SECIM, _jest_sec, bob, _tutarken_jest, emote'lar (wave, point, cheer, bow, nod...), kadans/kol salınımı (~573).
  g_deri.gd: _kol_sark (~3181), _burulma_dagit, JEST_AVUC/_jest_sapma, KARISIM (katman geçiş süresi), kavrama (scripts/npc/kavrama.gd:
  parmak_yaz, RAHAT, cik0). Son değişiklikler: 9f7ea93f (konuşma eli: JEST_MODEL, JEST_SECIM, bob 0,035, RAHAT parmak, cik0, Fatih avuç),
  a3d6cd17 (üç modelde ön kol derisi). Daha önceki tur kökleri: /root/is/w16/sonuc.json; devam eden düzeltmeler /root/is/w17/*/ara_bulgu.md
  (dizgin, okuma/gösterme, Fatih koltuk altı, Nihat bilek/kol; bunları yeniden bulma, üstüne kur).
- Hareket kusuru tek karede görünmez: ARDIŞIK kare şeritleriyle bak (Araç fazının çıktısı aşağıda). Kareleri Read ile TAM BOY aç;
  yakından bakmak için Pillow ile kırp/büyüt (çıktı yalnız kendi dizinine).

KESİN YASAKLAR:
- /home/user/nothistorygame altında HİÇBİR dosyayı düzenleme, oluşturma, silme ya da taşıma (tests/, .godot/ dahil). git'e yazan komut
  yok. Godot'u --import ya da --editor ile çalıştırma.
- Kod/araç denemesi DENEME PROJESİNDE: /root/is/w18/<dizin>/proj (scripts/ ve tests/ asıl ağaçtan KOPYA; assets, i18n, scenes, docs,
  tools, store, installer, .github, icon.svg, icon.svg.import, VERSION, export_presets.cfg SEMBOLİK BAĞ; .godot/ içine imported ->
  /home/user/nothistorygame/.godot/imported bağı + global_script_class_cache.cfg ve uid_cache.bin kopyası; project.godot kopyasında
  config/name sonuna " w18<dizin>" ekle). Örnek kurulu proje: /root/is/w17/c/proj. Asıl .godot/imported'a ASLA yazma.
- Yazma yalnız /root/is/w18/<kendi dizinin>/ altına. rm/mv/cp -r hedefinde kabuk değişkeni yok. pkill/killall yok (yalnız kendi
  sürecine kill <pid>). Ağ, ses üretimi, Tripo, PR, oturum/zamanlayıcı/bildirim/ajan araçları yok. İzin istemi doğuran komut (sudo,
  sistem dizini) yok. Aynı anda en çok BİR Godot süreci çalıştır (başka ajan da koşturuyor). Her Godot çağrısı timeout ≤ 900.
- GÖRSEL İNDİRİM YASAK: kusuru kamerayı/kadrajı değiştirerek ya da kolu gizleyerek "çözme" önerme; kök düzeltilir. Denetim gevşetme yok.
- Her vardığın sonucu hemen /root/is/w18/<dizin>/ara_bulgu.md'ye ekle (kap yeniden başlayabilir; dosyan varsa önce onu oku, sürdür).

İSTENEN: alanındaki her kusur için kök (kod mu, sabit mi, Tripo animasyonunun kendisi mi, IK/aktarım mı, katman geçişi mi, deri mi),
KANIT (kod satırı + şerit/ölçü yolu), SOMUT düzeltme (dosya, fonksiyon, satır, eski→yeni ya da kısa kod taslağı; mümkünse deneme
projesinde DENENMİŞ ve şeritle gösterilmiş), yan etki riski, doğrulama ölçüsü. Tahmini/ölçülmüş kökü ayır (guven). Hangi karakterleri
ve bölümleri etkilediğini yaz (yalnız Fatih/Nihat değil: bütün kadro ve figüranlar). Türkçe, kısa, somut.`

const ARAC = `ARAÇ — OYUN İÇİ HAREKET ŞERİDİ. Çalışma dizinin /root/is/w18/arac/ (deneme projesi /root/is/w18/arac/proj).
Mevcut scripts/npc/yakin_kare.gd (YAKINKARE=<dizin> ortamıyla, replik anında konuşanın tek karelerini 4 açıdan alır; cek.sh:
/root/is/arac/cek.sh) ve hud.gd --dialogshots tek kare alıyor. Hareket kusurunu görmek için ARDIŞIK kare gerekiyor. Deneme
projesinde şu aracı kur ve sına:
- Ortam YAKINDIZI=<dizin> (+ DIZI_KIM=<spk/ad süzgeci, boş = herkes>, DIZI_N=12, DIZI_FPS=15, DIZI_ACI=oyun,on34,yan, DIZI_AN=konus,yuru,bos):
  bölüm autotest'le oynarken (PACE=1) seçilen kişinin (a) konuştuğu replik başında, (b) yürümeye başladığında / yürürken, (c) boşta
  dururken N kare, oyun DURMADAN, 1/FPS aralıkla, her açı için ayrı kamera (yakin_kare'nin açı hesabını kullan; oyuncu kamerası
  geri gelir); kişi+an başına en çok 2 dizi. Kareler JPG (Pillow ya da Image.save_jpg), sonra 4x3 şerit montajı (her karenin
  köşesinde kare no ve zaman) <dizin>/serit_<bölüm>_<kişi>_<an>_<açı>.jpg.
- Sarmalayıcı /root/is/w18/arac/dizi.sh <cikti> <bolum[:cesit]> [kim] : yukarıdaki koşu + log + "DIZI <dosya>" satırları.
- Sına: 10a (Nihat konuşur, Fatih, iç oğlanı), 43o (Fatih konuşur), 8y ya da 13 (sokak figüranları yürür/durur), 3 (Büro, Hikmet).
  Şeritleri tam boy aç, aracın doğru kişiyi doğru anda çektiğini doğrula.
- Araç YALNIZ deneme projesinde; oyun koduna davranış değişikliği yok (yalnız ortam değişkeniyle açılan kayıt). Kullanım ve
  örnek şerit yollarını /root/is/w18/arac/KULLANIM.md'ye yaz.`

const ARAC_SEMA = {
  type: 'object',
  properties: {
    kullanim: { type: 'string', description: 'dizi.sh kullanımı ve ortam değişkenleri' },
    ornekler: { type: 'string', description: 'üretilmiş örnek şerit yolları' },
    sinirlar: { type: 'string', description: 'aracın yapamadıkları, bilinen sorunlar' },
  },
  required: ['kullanim', 'ornekler', 'sinirlar'],
}

const BULGU = {
  type: 'object',
  properties: {
    kusurlar: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          kanit_serit: { type: 'string', description: 'kusuru gösteren şerit/kare yolları' },
          kusur: { type: 'string' },
          etki: { type: 'string', description: 'hangi karakterler/bölümler/durumlar' },
          kok: { type: 'string', description: 'kök + dosya:satır' },
          kanit: { type: 'string', description: 'ölçüm/kod kanıtı' },
          duzeltme: { type: 'string', description: 'somut değişiklik; denendiyse deneme şeridi yolu' },
          risk: { type: 'string' },
          olcum: { type: 'string', description: 'düzeltmeyi doğrulayan ölçü/şerit' },
          guven: { type: 'string', enum: ['olculdu', 'yuksek', 'orta', 'dusuk'] },
          oncelik: { type: 'integer', description: '1 = sahibinin gözüne en çok batan' },
        },
        required: ['kanit_serit', 'kusur', 'etki', 'kok', 'kanit', 'duzeltme', 'risk', 'olcum', 'guven', 'oncelik'],
      },
    },
    ozet: { type: 'string' },
  },
  required: ['kusurlar', 'ozet'],
}

const HUKUM = {
  type: 'object',
  properties: {
    hukumler: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          sira: { type: 'integer', description: 'bulgu listesindeki sıra (0 tabanlı)' },
          kok_dogru: { type: 'string', enum: ['evet', 'kismen', 'hayir', 'belirsiz'] },
          duzeltme_yeterli: { type: 'string', enum: ['evet', 'kismen', 'hayir', 'belirsiz'] },
          itiraz: { type: 'string' },
          daha_iyi: { type: 'string' },
        },
        required: ['sira', 'kok_dogru', 'duzeltme_yeterli', 'itiraz', 'daha_iyi'],
      },
    },
    eksik_kusurlar: { type: 'string', description: 'bulguların kaçırdığı, şeritlerde görünen kol/el kusurları' },
  },
  required: ['hukumler', 'eksik_kusurlar'],
}

const PLAN = {
  type: 'object',
  properties: {
    adimlar: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          sira: { type: 'integer' },
          baslik: { type: 'string' },
          dosyalar: { type: 'string', description: 'dosya, fonksiyon, satır' },
          degisiklik: { type: 'string', description: 'somut değişiklik' },
          kapsadigi: { type: 'string', description: 'hangi alan bulgularını kapatır' },
          olcut: { type: 'string', description: 'şerit + sayısal ölçüt' },
          cakisma: { type: 'string', description: 'G33/G34 ya da w17 düzeltmeleriyle çakışma riski' },
        },
        required: ['sira', 'baslik', 'dosyalar', 'degisiklik', 'kapsadigi', 'olcut', 'cakisma'],
      },
    },
    reddedilen: { type: 'string', description: 'çürütücünün reddettiği öneriler ve nedeni' },
    acik: { type: 'string', description: 'kökü bulunamayanlar' },
  },
  required: ['adimlar', 'reddedilen', 'acik'],
}

const ALANLAR = [
  {
    d: 'a', ad: 'boşta duran kollar',
    is: `ALAN A — BOŞTA DURAN KİŞİNİN KOLLARI. Ayakta duran adlılar (Fatih 43o/10a, Nihat 10a/12/17, Hikmet 3, Theodoros 12, iç oğlanı) ve
figüranlar/askerler (8y, 13, 23 sokakları, 10a ordugâh, 26). Katman 1'de Tripo boşta animasyonları + _kol_sark (gövdeye açı), katman 2'de
bebek kol açıları. Bak: kollar gövdeye giriyor mu / A-pozunda açık mı / kaskatı mı, eller doğal mı (yumruk, pençe, yelpaze), omuz kalkık mı,
iki kol simetrik robot mu, boşta animasyonlar arası geçişte kol sıçrıyor mu, look_around'da kollar garip mi, kalabalıkta herkes aynı
pozda mı. Şerit: an=bos, açı oyun + on34. Tripo animasyonunun kendisi kötüyse (ör. standing_relax'te kol savrulması) bunu kanıtla
(animasyonu modelde tek başına oynatan tanı) ve çözüm öner (animasyonu çıkar/ağırlığı azalt/kol katmanını yordamsal yap).`,
  },
  {
    d: 'b', ad: 'yürüyüş/koşu kol salınımı',
    is: `ALAN B — YÜRÜRKEN VE KOŞARKEN KOLLAR. Figüranlar (8y, 13, 23, 24 sokakları), askerler (9, 26, 10a), adlılar yürürken (10a, 12, 17, 43o),
konuşarak ya da eşya taşıyarak yürüyenler. Bak: kol salınımı bacakla ters fazda mı, genliği doğal mı (abartılı/hiç yok), kol gövdeye ya
da kalçaya giriyor mu, eller savruluyor mu, katman 1↔2 geçişinde (yürürken konuşmaya başlayınca) kol sıçrıyor/donuyor mu, koşuda dirsek
bükümü, animasyon hız ölçeği (g_deri.gd _animasyon ~518, ap.speed_scale) kolu çok hızlı/yavaş sallatıyor mu, bebek kadansı (rig.gd ~573)
katman 2'de modelin koluna nasıl yansıyor. Şerit: an=yuru, açı oyun + yan. (Ayak kayması G34'te: bacağa dokunma, yalnız kol.)`,
  },
  {
    d: 'c', ad: 'konuşma jestleri',
    is: `ALAN C — KONUŞURKEN EL-KOL HAREKETİ. Bütün konuşan adlılar ve figüranlar (10a, 12, 3, 17, 43o, 13, 1, 26). JEST_MODEL/JEST_SECIM/
_jest_sec/bob (rig.gd), g_deri.gd jest dalı (~2772), JEST_AVUC/_jest_sapma, jest süresi, geçiş/sönüş, dinleyicinin kolları. Bak: jestler
konuşmanın ritmine uyuyor mu yoksa rastgele mi, aynı jest tekrar tekrar mı (robot), iki kol birden mi, el çok mu yukarıda/önde/açık
(sahibi daha önce "çok açık" dedi), jest başlarken/biterken sıçrama, parmaklar, bilek kırığı, jestler arası dinlenme var mı, kısa satırda
bile jest mi. Doğal konuşma jesti referansı: çoğu an eller aşağıda/önde dinlenir, vurgulu hecelerde küçük, kısa "vuruş" jestleri,
ara ara tek el açıklama jesti, iki el ender. Öneri: jest zamanlamasını satır metnine/sese bağlama (vurgu = noktalama, ünlem, uzun
sözcük; G33 ses hizalı vizem çizelgesi getiriyor: hece zamanları ileride kullanılabilir), jest dağarcığını genişletme/çeşitleme.
Şerit: an=konus, açı oyun + on34 + yan.`,
  },
  {
    d: 'd', ad: 'katman geçişi, emote ve eşya kolları',
    is: `ALAN D — KATMAN GEÇİŞLERİ, EMOTE VE EŞYA TUTAN KOLLAR. Katman 1↔2 karışımı (KARISIM, _w2, _dis_yazar, _kol_yeniden), bebek kol
açılarının modele aktarımı (bebeğin kaba pozu modelde kaskatı/kukla görünüyor mu), emote'lar (wave, point, cheer, bow, nod, salute,
fold_arms; rig.gd emote + modelin ek Tripo animasyonları agree/angry_01/fold_arms/greet_01/laugh_01 KULLANILIYOR MU?), eşya taşıma/verme
(give, carry, hold_item, shoulder_load), oturan kişinin kolları. Bak: geçişte kol sıçraması/donması, A-pozu, kolun gövdeden geçmesi, el
eşyaya değmiyor, emote'un kukla gibi ani olması, aynı emote'un herkeste birebir aynı olması. Tripo ek animasyonları varken bebeğin kaba
emote'u kullanılıyorsa bunu ölç ve öner. Şerit: 10a (form verme), 12 (gösterme), 17 (Büro), 26 (asker), 1, 9 (eşya taşıyan), 20 (cheer),
açı oyun + on34.`,
  },
]

phase('Araç')
const arac = await agent(`${ARAC}\n${ORTAK}`, { label: 'araç: hareket şeridi', phase: 'Araç', schema: ARAC_SEMA })
const ARAC_NOT = arac
  ? `\nHAREKET ŞERİDİ ARACI (hazır, kullan): ${arac.kullanim}\nÖrnekler: ${arac.ornekler}\nSınırlar: ${arac.sinirlar}\nAyrıntı: /root/is/w18/arac/KULLANIM.md`
  : `\nHAREKET ŞERİDİ ARACI kurulamadı: /root/is/w18/arac/ altına bak; gerekirse kendi deneme projende kur (yakin_kare.gd kalıbı).`

phase('Kök')
const sonuc = await pipeline(
  ALANLAR,
  a => agent(`${a.is}\n${ARAC_NOT}\n${ORTAK}\nÇalışma dizinin: /root/is/w18/${a.d}/ (önce mkdir -p).`,
    { label: `kök:${a.d} ${a.ad}`, phase: 'Kök', schema: BULGU }),
  (b, a) => b && agent(`Bağımsız, kuşkucu bir gözden geçiricisin. Başka bir ajan şu alanda kök ve düzeltme önerdi:\n${a.is}\n\nÖNERİLER (JSON):\n${JSON.stringify(b, null, 1)}\n\nHer öneriyi ÇÜRÜTMEYE çalış: kodu kendin oku, şeritleri TAM BOY aç (kök kusuru gerçekten açıklıyor mu?), gerekirse kendi şeridini çek ya da deneme projende düzeltmeyi kendin dene (düzeltme kusuru giderir mi, başka karakterleri/durumları bozar mı, sahibinin eski "kol çok açık" şikâyetini geri getirir mi). Önerilerin kaçırdığı, şeritlerde görünen kol/el kusurlarını da yaz.\n${ARAC_NOT}\n${ORTAK}\nÇalışma dizinin: /root/is/w18/${a.d}v/ (önce mkdir -p).`,
    { label: `sınama:${a.d}`, phase: 'Sınama', schema: HUKUM })
      .then(h => ({ alan: a.d, ad: a.ad, bulgu: b, hukum: h }), e => ({ alan: a.d, ad: a.ad, bulgu: b, hata: String(e) })),
)

phase('Sentez')
const plan = await agent(`Dört alanın (boşta kollar, yürüyüş salınımı, konuşma jesti, katman/emote/eşya) kök bulguları ve bağımsız çürütücü hükümleri aşağıda. Bunlardan tek bir DÜZELTME PLANI çıkar: çürütücünün "hayir" dediği kökleri at (reddedilen'e yaz), "kismen"lerde çürütücünün daha_iyi önerisini kullan, aynı kökten gelenleri birleştir, eksik_kusurlar'ı değerlendir. Sıra: sahibinin gözüne en çok batan ve en çok karakteri etkileyen önce; aynı dosya bölgesine dokunanlar art arda. Her adım için somut dosya/satır/değişiklik, şerit + sayısal ölçüt ve G33 (ağız: g_deri_yuz.gd, lip_sync.gd), G34 (ayak: g_deri.gd _ayak_kilit/_hip_sabitle/_animasyon/bacak IK, rig.gd hız/kadans) ve /root/is/w17 düzeltmeleriyle (dizgin, okuma/gösterme, Fatih koltuk altı, Nihat bilek) çakışma riskini yaz. Gerekirse kodu ve şeritleri kendin aç (salt okuma).\n\nBULGULAR VE HÜKÜMLER (JSON):\n${JSON.stringify(sonuc, null, 1)}\n${ORTAK}\nÇalışma dizinin: /root/is/w18/sentez/ (önce mkdir -p); planı ayrıca /root/is/w18/sentez/plan.md'ye yaz.`,
  { label: 'sentez: düzeltme planı', phase: 'Sentez', schema: PLAN })

return { arac, sonuc, plan }
