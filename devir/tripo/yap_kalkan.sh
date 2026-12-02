#!/bin/bash
# Osmanlı düello kalkanı: ön görünüş çizimi → arka görünüş (aynı kalkan) → çok görünüşlü 3B (H3.1)
cd /root/is/tripo/esya8
export TRIPO_REGION=ov TRIPO_HOME=/root/is/tripo/home TRIPO_CLIENT_APP=claude
K=tsk_ortam_vekili_gercek_anahtari_koyar_00000
M() { sed 's/tsk_[A-Za-z0-9_-]*/tsk_***/g'; }
dene() {
  out=$1; shift; hata=0; t=0
  while [ $t -lt 40 ]; do
    t=$((t+1))
    TRIPO_API_KEY=$K timeout 1800 "$@" --json 2>"$out.err" < /dev/null | M > "$out.json"
    grep -q '"status":"success"' "$out.json" && return 0
    grep -q '"exit_code":4' "$out.json" && { echo "KREDI BITTI"; exit 4; }
    if grep -q '"http_status":429' "$out.json"; then sleep 90; continue; fi
    hata=$((hata+1)); [ $hata -ge 4 ] && return 1
    sleep $((60 * hata))
  done
  return 1
}
od() { python3 -c "import json,sys; print(json.load(open(sys.argv[1])).get('output_dir',''))" "$1" 2>/dev/null; }
ON="Single object, orthographic straight-on FRONT view, centered, on plain light grey background: a 15th century Ottoman round cavalry shield (kalkan), 62 cm diameter, slightly convex. Front face made of tightly coiled cane wicker spiral completely wrapped in dense red and gold silk thread forming concentric decorative bands and a rosette pattern, fully solid surface with NO gaps and NO holes, a polished steel domed central boss with engraved floral pattern, thin steel rim. Whole shield visible, no hand, no person, no text, realistic game asset, even studio lighting."
ARKA="Show the exact same shield from directly BEHIND (orthographic straight-on back view, centered, same size and same steel rim, plain light grey background): the concave inner side is lined with dark brown leather, a sturdy riveted leather hand grip runs horizontally across the center behind the boss, and a wide leather forearm strap with an iron buckle is riveted above it. Whole shield visible, no hand, no person, no text, realistic game asset, even studio lighting."
grep -qs '"status":"success"' c_on.json || dene c_on tripo generate text-to-image "$ON" --model chat_image_2 -p quality=high -p size=1024x1024 --name ke_on || { echo "ON YOK"; exit 1; }
cp "$(od c_on.json)/generated_image.png" kalkan_front.png
grep -qs '"status":"success"' c_arka.json || dene c_arka tripo generate image-to-image kalkan_front.png --prompt "$ARKA" --model chat_image_2 -p quality=high -p size=1024x1024 --name ke_arka || { echo "ARKA YOK"; exit 1; }
cp "$(od c_arka.json)/generated_image.png" kalkan_back.png
grep -qs '"status":"success"' m_kalkan.json || dene m_kalkan tripo generate multiview-to-model kalkan_front.png kalkan_back.png --model tripo-v3.1 -p texture_quality=detailed -p smart_low_poly=true -p face_limit=8000 --name me_kalkan_osm2
echo "KALKAN $(grep -o '"status":"[a-z]*"' m_kalkan.json) BITTI"
