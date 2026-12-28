#!/usr/bin/env bash
# mux.sh <немое видео> <mix.wav> <выход.mp4>: нормализация громкости до -14 LUFS и сборка
set -euo pipefail
I=$(ffmpeg -hide_banner -nostats -i "$2" -af ebur128 -f null - 2>&1 | awk '/^ +I:/{print $2}')
G=$(python3 -c "print(round(-14-($I)+0.4,2))")
ffmpeg -v error -y -i "$1" -i "$2" -map 0:v -map 1:a -c:v copy \
 -af "volume=${G}dB,aresample=192000,alimiter=limit=0.80:attack=3:release=60:level=false,aresample=48000" \
 -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest \
 -metadata title="${4:-5 интересных фактов, о которых ты не знал}" -metadata:s:a:0 language="${5:-rus}" "$3"
