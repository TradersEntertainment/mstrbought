#!/bin/bash
# Deneme projesi kurar. Kullanım: proj_kur.sh <dizin> <ad>
#   <dizin>/a    = asıl HEAD'in scripts/tests/tools'u + şerit aracı (yakin_dizi.gd, hud.gd kancası): TEMİZ TABAN (dokunma)
#   <dizin>/proj = a'nın kopyası + öbür üst düzey öğeler asıl ağaca bağ: DENEME PROJESİ (değişiklik yalnız burada)
# Yama: cd <dizin> && for d in scripts tests tools; do git diff --no-index a/$d proj/$d; done > yama.diff
#       (şerit aracı a ile proj'de aynı olduğundan yamaya girmez)
set -e
D="$1"; AD="$2"
case "$D" in /root/is/w19/*) ;; *) echo "dizin /root/is/w19 altinda olmali"; exit 2;; esac
[ -n "$AD" ] || { echo "kullanim: proj_kur.sh <dizin> <ad>"; exit 2; }
[ -e "$D/a" ] && { echo "$D/a zaten var (yeniden kurmak icin once elle sil)"; exit 2; }
O=/home/user/nothistorygame
W=/root/is/w18/arac/proj
mkdir -p "$D/a" "$D/proj/.godot"
git -C "$O" archive "${W19_TABAN:-ff6dec27c}" scripts tests tools | tar -x -C "$D/a"
cp "$W/scripts/npc/yakin_dizi.gd" "$D/a/scripts/npc/yakin_dizi.gd"
cp "$W/scripts/ui/hud.gd" "$D/a/scripts/ui/hud.gd"
cp -r "$D/a/scripts" "$D/a/tests" "$D/a/tools" "$D/proj/"
for x in assets i18n scenes docs store installer .github icon.svg icon.svg.import VERSION export_presets.cfg; do
  ln -s "$O/$x" "$D/proj/$x"
done
sed "s/ w18arac\"/ $AD\"/" "$W/project.godot" > "$D/proj/project.godot"
cp "$W/.godot/global_script_class_cache.cfg" "$W/.godot/uid_cache.bin" "$D/proj/.godot/"
ln -s "$O/.godot/imported" "$D/proj/.godot/imported"
echo "KURULDU $D/a $D/proj ($(grep -c YakinDizi "$D/proj/project.godot") autoload)"
