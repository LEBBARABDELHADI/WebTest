# encoder3.sh <partie> [image|tout] : assemblage en 4 tronçons (si master/p<partie>/image.mkv manque), puis H.265 (1920×804, AAC) et AV1 (1280×536, Opus) → public/film3
# Le site entier doit rester sous 1 Go : chaque fichier a un poids maximal, et il est refait plus léger s'il le dépasse.
P=$1; cd /tmp/claude-0/s/548948674965/scratchpad/film3; set -e; export PARTIE=$P NUMBA_NUM_THREADS=1 OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1; PUB=/home/user/WebTest/react-blocks/public/film3; M=master/p$P; mkdir -p $M $PUB; rm -f $M/FINI
[ $P = 1 ] && { : ${Q5:=33} ${QA:=54}; }; Q5=${Q5:-30.3}; QA=${QA:-54}; MAX5=${MAX5:-78000000}; MAXA=${MAXA:-44000000} # la première partie a plus de grain : mêmes poids, réglages différents
if [ ! -s $M/image.mkv ]; then
python3 - $P > $M/troncons.txt <<'PY'
import sys,json
F=json.load(open(f'film_{sys.argv[1]}.json')); f=F['fin']; c=F.get('generique'); g=min(f,c['debut']+(f-c['debut'])*.25) if c else f
B=[0]+[round(g*k/4*24*(1.02 if g<f else 1))/24 for k in (1,2,3)]+[f]
for i in range(4): print(i,B[i],B[i+1])
PY
while read i a b; do ../venv/bin/python assembler.py $a $b $M/t$i.mkv -vf scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd,format=yuv420p10le -c:v libx264 -preset veryfast -crf 9 -threads 2 -colorspace bt709 -color_primaries bt709 -color_trc bt709 > $M/t$i.log 2>&1 & done < $M/troncons.txt; wait
for i in 0 1 2 3; do grep -q FINI $M/t$i.log; done
for i in 0 1 2 3; do echo "file 't$i.mkv'"; done > $M/l.txt; ffmpeg -y -loglevel error -f concat -safe 0 -i $M/l.txt -c copy $M/image.tmp.mkv; mv $M/image.tmp.mkv $M/image.mkv; rm -f $M/t?.mkv
fi
echo ASSEMBLÉ $(date +%T); [ "$2" = image ] && exit 0
# passages repris (reprendre.py) : remplacés image par image pendant l'encodage
ENTREES=(-i $M/image.mkv); GRAPHE="[0:v]null[film]"; SON=1; [ -f $M/entree.sh ] && . $M/entree.sh
C="-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv"
T="LE PALAIS DE LA MÉMOIRE ($P/2)"; CM="D’après le Livret du citoyen 2026. Film indépendant."
X="vbv-maxrate=6000:vbv-bufsize=9000:keyint=120:min-keyint=12:aq-mode=3:psy-rd=2:no-sao=1:level-idc=4.0:log-level=error"
taille(){ stat -c %s "$1"; }
while :; do F=$PUB/partie$P-h265.mp4
ffmpeg -y -loglevel error "${ENTREES[@]}" -i mix_$P.wav -filter_complex "$GRAPHE" -map "[film]" -map $SON:a -c:v libx265 -preset medium -x265-params "crf=$Q5:$X" -pix_fmt yuv420p10le -tag:v hvc1 $C -c:a aac -b:a 128k -shortest -movflags +faststart -metadata title="$T" -metadata comment="$CM" $F
echo H265 crf $Q5 $(taille $F) $(date +%T); [ $(taille $F) -le $MAX5 ] && break; Q5=$(python3 -c "print(round($Q5+.9,1))"); done
while :; do F=$PUB/partie$P-av1.mp4
ffmpeg -y -loglevel error "${ENTREES[@]}" -i mix_$P.wav -filter_complex "$GRAPHE;[film]scale=1280:536:flags=lanczos,format=yuv420p10le[petit]" -map "[petit]" -map $SON:a -c:v libsvtav1 -preset 8 -crf $QA -g 120 -svtav1-params tune=0:film-grain=6 $C -c:a libopus -b:a 96k -shortest -movflags +faststart -metadata title="$T" -metadata comment="$CM" $F
echo AV1 crf $QA $(taille $F) $(date +%T); [ $(taille $F) -le $MAXA ] && break; QA=$((QA+2)); done
echo FINI $(date +%T) > $M/FINI; cat $M/FINI
