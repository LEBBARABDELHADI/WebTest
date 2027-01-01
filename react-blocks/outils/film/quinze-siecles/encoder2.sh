# encoder2.sh <partie> : assemblage en 4 tronçons (si master/p<partie>/image.mkv manque), puis H.265 et H.264 à qualité constante, son AAC → public/film2
# Qualité réglée sur des extraits (echant.py) pour rester sous 96 Mo par fichier ; si un fichier dépasse, il est refait un cran plus léger.
P=$1; cd /tmp/claude-0/s/548948674965/scratchpad/film2; set -e; export PARTIE=$P; PUB=/home/user/WebTest/react-blocks/public/film2; M=master/p$P; mkdir -p $M $PUB; rm -f $M/FINI
case $P in 1) Q5=33.2; Q4=29.4;; 2) Q5=32.1; Q4=28.1;; esac
if [ ! -s $M/image.mkv ]; then
python3 - $P > $M/troncons.txt <<'PY'
import sys,json
# tronçons de même travail : le générique (fond noir) est bien plus rapide
F=json.load(open(f'film_{sys.argv[1]}.json')); f=F['fin']; c=F.get('generique'); g=min(f,c['debut']+(f-c['debut'])*.25) if c else f
B=[0]+[round(g*k/4*24*(1.02 if g<f else 1))/24 for k in (1,2,3)]+[f]
for i in range(4): print(i,B[i],B[i+1])
PY
while read i a b; do ../venv/bin/python assembler.py $a $b $M/t$i.mkv -vf scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd,format=yuv420p10le -c:v libx264 -preset veryfast -crf 9 -threads 2 -colorspace bt709 -color_primaries bt709 -color_trc bt709 > $M/t$i.log 2>&1 & done < $M/troncons.txt; wait
for i in 0 1 2 3; do grep -q FINI $M/t$i.log; done
for i in 0 1 2 3; do echo "file 't$i.mkv'"; done > $M/l.txt; ffmpeg -y -loglevel error -f concat -safe 0 -i $M/l.txt -c copy $M/image.tmp.mkv; mv $M/image.tmp.mkv $M/image.mkv; rm -f $M/t?.mkv
fi
echo ASSEMBLÉ $(date +%T)
C="-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv"; A="-c:a aac -b:a 136k"
T="QUINZE SIÈCLES, de Clovis à la République ($P/2)"; CM="D’après le Livret du citoyen 2026, complété par l’histoire de France. Film indépendant."
X="vbv-maxrate=6000:vbv-bufsize=9000:keyint=120:min-keyint=12:aq-mode=3:psy-rd=2:no-sao=1:level-idc=4.0:log-level=error"
taille(){ stat -c %s "$1"; }
while :; do F=$PUB/partie$P-h265.mp4
ffmpeg -y -loglevel error -i $M/image.mkv -i mix_$P.wav -map 0:v -map 1:a -c:v libx265 -preset medium -x265-params "crf=$Q5:$X" -pix_fmt yuv420p10le -tag:v hvc1 $C $A -shortest -movflags +faststart -metadata title="$T" -metadata comment="$CM" $F
echo H265 crf $Q5 $(taille $F) $(date +%T); [ $(taille $F) -le 96000000 ] && break; Q5=$(python3 -c "print(round($Q5+.8,1))"); done
while :; do F=$PUB/partie$P-h264.mp4
ffmpeg -y -loglevel error -i $M/image.mkv -i mix_$P.wav -map 0:v -map 1:a -vf scale=1280:536:flags=lanczos,format=yuv420p -c:v libx264 -preset slow -tune film -profile:v high -level 4.0 -crf $Q4 -maxrate 5000k -bufsize 8000k -g 120 $C $A -shortest -movflags +faststart -metadata title="$T" -metadata comment="$CM" $F
echo H264 crf $Q4 $(taille $F) $(date +%T); [ $(taille $F) -le 96000000 ] && break; Q4=$(python3 -c "print(round($Q4+.8,1))"); done
echo FINI $(date +%T) > $M/FINI; cat $M/FINI
