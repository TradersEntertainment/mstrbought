#!/bin/bash
# yap3.sh <isci> <isci_sayisi>: liste.json (ad, resim, istem) → resim dönüştürme (chat_image_2) → 3B (v3.1). Bağımsız çalışır.
cd /root/is/ev3
ISCI=$1; N=$2
K=tsk_ortam_vekili_gercek_anahtari_koyar_00000
export TRIPO_REGION=ov TRIPO_HOME=/root/is/tripo/home TRIPO_CLIENT_APP=claude
M() { sed 's/tsk_[A-Za-z0-9_-]*/tsk_***/g'; }
dene() {
  out=$1; shift
  hata=0; t=0
  while [ $t -lt 80 ]; do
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
i=0
python3 -c "import json; [print(j['ad']+'\t'+j['resim']+'\t'+j['istem']) for j in json.load(open('liste.json'))['isler']]" | while IFS=$'\t' read -r ad resim istem; do
  i=$((i+1)); [ $(( (i-1) % N )) -eq $ISCI ] || continue
  grep -qs '"status":"success"' "i_$ad.json" || dene "i_$ad" tripo generate image-to-image "$resim" --prompt "$istem" --model chat_image_2 -p quality=high -p size=1024x1024 --name "i3_$ad" -o /root/is/ev3/cikti
  od=$(python3 -c "import json,sys; print(json.load(open(sys.argv[1])).get('output_dir',''))" "i_$ad.json" 2>/dev/null)
  [ -n "$od" ] || { echo "$ad resim yok"; continue; }
  grep -qs '"status":"success"' "m_$ad.json" || dene "m_$ad" tripo make "$od/generated_image.png" --model tripo-v3.1 -p texture_quality=detailed -p smart_low_poly=true -p face_limit=8000 --name "m3_$ad" -o /root/is/ev3/cikti --yes
  echo "$ad $(grep -o '"status":"[a-z]*"' m_$ad.json)"
done
echo "YAP3 $ISCI BITTI"
