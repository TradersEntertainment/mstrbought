# Fragman envanteri (görev #22) — 15 Ara 18:10 UTC, ilk tarama (yalnız oyun deposu)

Sahibi (14 Ara): "tüm işin bittikten sonra sitemizdeki githubdaki vs her yerdeki eski görselli fragmanları kaldır ve
yenilerini çek ve fragman çekerken tespit ettiğin hataları da düzlet". Sıra: el-kol + ayak + ağız + 0.99.144 yayını SONRA.
Eskiler, yenileri yerleşmeden kaldırılmaz.

## Oyun deposu (nothistorygame)
- `README.md:28-32` "🎬 Fragman": `docs/readme/teaser.gif` (2,1 MB, Tolga ve Urban'ın topu) + site `#trailer` bağlantıları
  (fragman 1:40, oynanış "surlarda" 0:34).
- `README.md:149-152` kayıt komutları (trailer.tscn, gameplay.tscn + gameplay_cut.py).
- `docs/STEAM.md` §5: sahneli fragman (`trailer.tscn -- clean` + `cut.py trailer`), 7 dikey kısa (`cut.py shorts`),
  kesitler (`gameplay.tscn -- set=shorts`).
- Araçlar: `tools/trailer/{trailer,gameplay,montage}.gd`, `cut.py`, `gameplay_cut.py`, `story_cut.py`.
- Yarım "Fragman 2" (hikâye) işi: `docs/_ajan/fragman/{liste,cekim_listesi,gorev}.md`, `kaydet.sh`, `pafta.sh`, `sirali.sh`.
  STORY_CLIPS 0–10; birkaç çekim atılmış (garaj_tekme, kizak_sigortaci, buro_nasreddin).
- İzlenen video dosyası yok (yalnız teaser.gif).

## Yapılacak tarama (site deposu nothistorygamedemo — bu kapta klonlu değil; add_repo + klon gerekir)
- `video/` (fragman.mp4 1:40, oynanış), sayfadaki `#trailer` bölümü, poster/önizleme görselleri, kısalar.
- GitHub Release ekleri (varsa video), Steam sayfası taslağı (docs/STEAM.md).

## Akış (sonra)
1. Envanteri tamamla (site deposu). 2. Yeni çekim: trailer.tscn + gameplay.tscn + story (montage) 1920×1080, GDeri açık,
   yeni el-kol/ayak/ağız ile. 3. Kare dizileri + video iki bağımsız ajandan ≥7. 4. Çekimde görülen hatalar kökten düzeltilir,
   yeniden çekilir. 5. Yeniler yerleşir (site video, README teaser.gif, kısalar), eskiler kaldırılır.
