#!/bin/bash
# ağırlık uçurumu önce (GDERI_JWYUM0=1) / sonra: psoh_q ve ykq
cd /root/is/w19/birlesik
JO_ENV="GDERI_JWYUM0=1" JO_SAHNE=res://tests/_k2v3/jest_olc2.tscn ./jo.sh proj soh_once nihat2,fatih,theodoros x sohbet=45 hud=0 tohum=3 &
JO_SAHNE=res://tests/_k2v3/jest_olc2.tscn ./jo.sh proj soh_sonra nihat2,fatih,theodoros x sohbet=45 hud=0 tohum=3
wait
JO_ENV="GDERI_JWYUM0=1" JO_SAHNE=res://tests/_k2v3/yuru_konus.tscn ./jo.sh proj yk_once nihat2,fatih,theodoros x tohum=1 &
JO_SAHNE=res://tests/_k2v3/yuru_konus.tscn ./jo.sh proj yk_sonra nihat2,fatih,theodoros x tohum=1
wait
cd jo && /usr/bin/python3 /root/is/w19/k2v3/arac/qsic.py soh_once.txt soh_sonra.txt yk_once.txt yk_sonra.txt > qsic.txt 2>&1
echo JOCIFT BITTI
