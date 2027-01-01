# assemblage en 4 tronçons parallèles, puis H.265 et H.264 en deux passes, son AAC → public/film
cd /tmp/claude-0/s/548948674965/scratchpad/film; set -e; PUB=/home/user/WebTest/react-blocks/public/film; mkdir -p master; rm -f master/FINI
FIN=$(python3 -c "import json;print(json.load(open('film.json'))['fin'])")
if [ ! -s master/image.mkv ]; then
python3 - "$FIN" > master/troncons.txt <<'PY'
import sys
# tronçons de même travail : le générique (fond noir) est bien plus rapide
f=float(sys.argv[1]); g=623.; B=[0]+[round(g*k/4*24*1.02)/24 for k in (1,2,3)]+[f]
for i in range(4): print(i,B[i],B[i+1])
PY
while read i a b; do ../venv/bin/python assembler.py $a $b master/t$i.mkv -vf scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd,format=yuv420p10le -c:v libx264 -preset veryfast -crf 9 -threads 2 -colorspace bt709 -color_primaries bt709 -color_trc bt709 > master/t$i.log 2>&1 & done < master/troncons.txt; wait
for i in 0 1 2 3; do grep -q FINI master/t$i.log; done
for i in 0 1 2 3; do echo "file 't$i.mkv'"; done > master/l.txt; ffmpeg -y -loglevel error -f concat -safe 0 -i master/l.txt -c copy master/image.mkv
fi
echo ASSEMBLÉ $(date +%T)
C="-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv"
X="bitrate=880:vbv-maxrate=6000:vbv-bufsize=9000:keyint=120:min-keyint=12:aq-mode=3:psy-rd=2:no-sao=1:level-idc=4.0:log-level=error:stats=master/x265"
ffmpeg -y -loglevel error -i master/image.mkv -an -c:v libx265 -preset medium -x265-params "pass=1:$X" -pix_fmt yuv420p10le -f null - ; echo PASSE1 $(date +%T)
ffmpeg -y -loglevel error -i master/image.mkv -i mix.wav -map 0:v -map 1:a -c:v libx265 -preset medium -x265-params "pass=2:$X" -pix_fmt yuv420p10le -tag:v hvc1 $C -c:a aac -b:a 144k -shortest -movflags +faststart -metadata title="FRANCE, une terre, une histoire" -metadata comment="D’après le Livret du citoyen 2026. Film indépendant." $PUB/france-h265.mp4; echo H265 $(date +%T)
for p in 1 2; do [ $p = 1 ] && S="-an -f null -" || S="-i mix.wav -map 0:v -map 1:a -c:a aac -b:a 144k -shortest -movflags +faststart $PUB/france-h264.mp4"
ffmpeg -y -loglevel error -i master/image.mkv $( [ $p = 2 ] && echo "-i mix.wav -map 0:v -map 1:a" ) -vf scale=1280:536:flags=lanczos,format=yuv420p -c:v libx264 -preset slow -tune film -profile:v high -level 4.0 -b:v 880k -maxrate 5000k -bufsize 8000k -g 120 -pass $p -passlogfile master/x264 $C $( [ $p = 1 ] && echo "-an -f null -" || echo "-c:a aac -b:a 144k -shortest -movflags +faststart $PUB/france-h264.mp4" ); done
echo FINI $(date +%T) > master/FINI; cat master/FINI; ls -la $PUB
