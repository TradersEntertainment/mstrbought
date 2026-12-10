#!/bin/bash
# fatih3.sh <asama> [args]: Fatih'in Tripo ile yeniden üretimi (10 Aralık 2026; tripo-cli 0.11.6).
# Anahtar ortamın Network secrets'ında; burada yer tutucu, vekil gerçeğini koyar. Çıktılarda anahtar maskelenir.
# Her adımın JSON'u ve dosyaları /root/is/tripo/fatih3/<ad>.json ve cikti/ altında (görev kimlikleri anahtar değişince ölür).
# Aşamalar:
#   cizim <ad> <imaj_modeli>          referans çizimden T-poz çizim (image-to-image)
#   gorunus <ad> <cizim.png>          4 görünüş (image-to-multiview)
#   model <ad> <mv_task_id> <model> [-p ...]   multiview-to-model
#   rig <ad> <model_task_id> <v1.0|v3.0> [spec]
#   anim <ad> <rig_task_id> <preset...>        retarget (≤5)
D=/root/is/tripo/fatih3
cd "$D" || exit 1
K=tsk_ortam_vekili_gercek_anahtari_koyar_00000
export TRIPO_REGION=ov TRIPO_HOME=/root/is/tripo/home TRIPO_CLIENT_APP=claude
M() { sed 's/tsk_[A-Za-z0-9_-]*/tsk_***/g'; }
dene() {
  out=$1; shift
  hata=0; t=0
  while [ $t -lt 40 ]; do
    t=$((t+1))
    TRIPO_API_KEY=$K timeout 3600 "$@" --json --yes --no-open 2>"$out.err" < /dev/null | M > "$out.json"
    rc=${PIPESTATUS[0]}
    M < "$out.err" > "$out.err2"; mv "$out.err2" "$out.err"
    grep -q '"status":"success"' "$out.json" && { echo "$out TAMAM"; return 0; }
    [ "$rc" = 4 ] && { echo "$out KREDI BITTI"; exit 4; }
    [ "$rc" = 5 ] && { echo "$out ICERIK POLITIKASI"; return 5; }
    [ "$rc" = 2 ] && { echo "$out PARAMETRE HATASI"; return 2; }
    [ "$rc" = 7 ] && { echo "$out AG HATASI (yeniden gonderilmez; task get ile indir)"; return 7; }
    if [ "$rc" = 9 ]; then sleep 90; continue; fi
    hata=$((hata+1)); [ $hata -ge 3 ] && { echo "$out BASARISIZ rc=$rc"; return 1; }
    sleep $((60 * hata))
  done
  return 1
}
ISTEM_CIZIM='Redraw the character from image[1] — Sultan Mehmed II the Conqueror in 1453, about 21 years old — as a full-body character concept for a 3D animated film: the same painterly animated-film style as image[1], realistic likeness, not a caricature. Keep his identity and outfit exactly: slim dark beard and moustache, large white turban with a gold jewelled aigrette and a white plume, wide dark brown fur collar, a magnificent outer kaftan of gold-and-crimson tulip-pattern silk brocade reaching the ankles worn over the shoulders like a cape, a green silk inner kaftan with gold buttons, a gold jewelled belt, yellow leather boots. Arms and hands (important): the arms come out through the side slits of the outer kaftan, so the outer brocade kaftan does NOT cover the arms; each arm is covered only by the long, fitted, narrow green sleeve of the inner kaftan down to the wrist, finished with a thin gold band cuff that hugs the wrist. Both wrists are clearly visible between the cuff and the hand. The hands are bare, the same natural skin tone as his face, slender adult male hands with five clearly separated fingers, visible knuckles and fingernails, the thumb apart from the fingers, no rings, no gloves. Pose: strict T-pose, standing straight and facing the viewer, both arms stretched straight out to the sides at shoulder height; both hands are turned so the PALMS FACE THE VIEWER with the thumbs pointing up, all five fingers straight and clearly spread apart with visible gaps between every finger, so each finger can be seen separately; legs straight and slightly apart, feet flat on the ground. The outer kaftan hangs straight down from the shoulders behind the arms and does not touch the arms. The whole figure, including the turban plume, both hands with all fingers and both boots, is fully inside the frame with a margin. Plain light grey studio background, soft even lighting, no props, no text.'
ISTEM_NEG='wide sleeves covering the hands, hands hidden in sleeves, mittens, fused fingers, extra fingers, missing fingers, rings, gloves, cropped hands, cropped feet, arms down, A-pose, cartoon, caricature, text, watermark'
case "$1" in
  cizim)
    ad=$2; im=$3
    dene "c_$ad" tripo generate image-to-image "$D/ref/fatih_ref.png" --model "$im" --prompt "$ISTEM_CIZIM" \
      -p "negative_prompt=$ISTEM_NEG" -p quality=high -p size=1536x1536 --name "f3c_$ad" -o "$D/cikti/c_$ad" ;;
  el_duzelt)
    # T-poz çizimde yalnız elleri düzelt (avuç bakana, parmaklar açık); geri kalan aynı kalır
    ad=$2; im=$3; img=$4
    dene "c_$ad" tripo generate image-to-image "$img" --model "$im" --prompt "Edit only the two hands of this character, keep everything else exactly the same (face, turban, clothes, colours, style, pose of the arms, background, framing). Turn both hands at the wrist so the PALMS FACE THE VIEWER with the thumbs pointing straight up; all five fingers straight and clearly spread apart with visible gaps between every finger, so each finger, the thumb and the palm can be seen clearly; natural slender adult male hands, the same skin tone as the face, visible bare wrists between the gold cuffs and the hands, no rings." \
      -p "negative_prompt=$ISTEM_NEG" -p quality=high -p size=1536x1536 --name "f3c_$ad" -o "$D/cikti/c_$ad" ;;
  kaftan_duzelt)
    # Pelerin gibi omuza atılmış dış kaftan iskeletle yırtılıyor (kol inince yanlar kolla gidiyor ya da tahta gibi kalıyor):
    # dış kaftan kollar yenlerinde giyilir, geniş kısa yenler dirsekte biter; geri kalan aynı
    ad=$2; im=$3; img=$4
    dene "c_$ad" tripo generate image-to-image "$img" --model "$im" --prompt "Edit only the outer gold-and-crimson tulip brocade kaftan of this character; keep everything else exactly the same: face, beard, turban, aigrette, fur collar, green inner kaftan, hands, palms, fingers, belt, boots, colours, painterly style, T-pose, background and framing. The outer kaftan must be WORN WITH THE ARMS THROUGH ITS OWN SLEEVES, not draped over the shoulders like a cape: give it short wide sleeves that follow the arms horizontally and end just below the elbows, so the forearms show the narrow green inner sleeves with thin gold cuffs and bare wrists. The kaftan body hangs straight from the shoulders and armpits down to the ankles, open at the front, close to the torso at the sides. Nothing hangs under the arms: no fabric between the arms and the torso." \
      -p "negative_prompt=cape, cloak draped over the shoulders, fabric hanging under the arms, bat-wing sleeves, long hanging sleeves, sleeves covering the hands, $ISTEM_NEG" -p quality=high -p size=1536x1536 --name "f3c_$ad" -o "$D/cikti/c_$ad" ;;
  gorunus)
    ad=$2; img=$3
    dene "g_$ad" tripo generate image-to-multiview "$img" --name "f3g_$ad" -o "$D/cikti/g_$ad" ;;
  model)
    ad=$2; mv=$3; mdl=$4; shift 4
    dene "m_$ad" tripo generate multiview-to-model "$mv" --model "$mdl" -p texture_quality=detailed "$@" --name "f3m_$ad" -o "$D/cikti/m_$ad" ;;
  rig)
    ad=$2; tk=$3; rv=$4; spec=${5:-tripo}
    dene "r_$ad" tripo anim rig "$tk" --model "$rv" --rig-type biped --spec "$spec" --out-format glb --name "f3r_$ad" -o "$D/cikti/r_$ad" ;;
  anim)
    ad=$2; tk=$3; shift 3
    dene "a_$ad" tripo anim retarget "$tk" --animation "$@" --out-format glb --name "f3a_$ad" -o "$D/cikti/a_$ad" ;;
  *) echo "asama?"; exit 2 ;;
esac
