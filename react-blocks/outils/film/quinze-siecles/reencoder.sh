# reencoder.sh <partie> : après reprendre.py, refait H.265 et H.264 en même temps, mêmes réglages que encoder2.sh ; sortie dans master/p<partie>/, à copier dans public/film2 une fois vérifiée
P=$1; cd "$(dirname "$0")"; set -e; M=master/p$P; . $M/entree.sh
case $P in 1) Q5=33.2; Q4=29.4;; 2) Q5=32.1; Q4=28.1;; esac
C="-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv"; A="-c:a aac -b:a 136k"
T="QUINZE SIÈCLES, de Clovis à la République ($P/2)"; CM="D’après le Livret du citoyen 2026, complété par l’histoire de France. Film indépendant."
X="vbv-maxrate=6000:vbv-bufsize=9000:keyint=120:min-keyint=12:aq-mode=3:psy-rd=2:no-sao=1:level-idc=4.0:log-level=error"
ffmpeg -y -loglevel error "${ENTREES[@]}" -i mix_$P.wav -filter_complex "$GRAPHE" -map "[film]" -map $SON:a -c:v libx265 -preset medium -x265-params "crf=$Q5:$X" -pix_fmt yuv420p10le -tag:v hvc1 $C $A -shortest -movflags +faststart -metadata title="$T" -metadata comment="$CM" $M/partie$P-h265.mp4 & a=$!
ffmpeg -y -loglevel error "${ENTREES[@]}" -i mix_$P.wav -filter_complex "$GRAPHE;[film]scale=1280:536:flags=lanczos,format=yuv420p[petit]" -map "[petit]" -map $SON:a -c:v libx264 -preset slow -tune film -profile:v high -level 4.0 -crf $Q4 -maxrate 5000k -bufsize 8000k -g 120 $C $A -shortest -movflags +faststart -metadata title="$T" -metadata comment="$CM" $M/partie$P-h264.mp4 & b=$!
wait $a; wait $b; ls -l $M/*.mp4; echo FINI $(date +%T)
