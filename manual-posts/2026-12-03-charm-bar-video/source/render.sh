#!/bin/bash
# Usage: bash render.sh <source.mov>   (run node build.js first)
set -e; SRC="$1"; L=layers; cd "$(dirname "$0")"
ENC="-c:v libx264 -profile:v high -preset slow -crf 18 -pix_fmt yuv420p -r 30 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 128k -ar 48000 -movflags +faststart -shortest"
CLIP="trim=0:4.5,setpts=PTS-STARTPTS,crop=1080:608:0:656,fps=30"
# 9:16 Reel: 4.5s timelapse in a branded frame, crossfade to 4s end card
ffmpeg -v error -y -i "$SRC" -loop 1 -t 4.5 -i $L/reel-bg.png -loop 1 -t 4.5 -i $L/reel-fg.png -loop 1 -t 4.4 -i $L/reel-end.png -f lavfi -t 8.5 -i anullsrc=r=48000:cl=stereo -filter_complex "
[0:v]$CLIP,scale=1000:563,setsar=1[v];[1:v]fps=30,format=yuv420p[bg];[bg][v]overlay=40:640[a];[2:v]fps=30[fg];[a][fg]overlay=0:0,format=yuv420p,setsar=1[p1];
[3:v]fps=30,format=yuv420p,setsar=1[p2];[p1][p2]xfade=transition=fade:duration=0.4:offset=4.1[out]" -map "[out]" -map 4:a $ENC 3dcharged-charm-bar-reel-9x16.mp4
# 4:5 feed: same timelapse in a 4:5 frame, crossfade to the 4:5 charm bar graphic
ffmpeg -v error -y -i "$SRC" -loop 1 -t 4.5 -i $L/feed-bg.png -loop 1 -t 4.5 -i $L/feed-fg.png -loop 1 -t 4.4 -i charm-bar-4x5.png -f lavfi -t 8.5 -i anullsrc=r=48000:cl=stereo -filter_complex "
[0:v]$CLIP,scale=960:540,setsar=1[v];[1:v]fps=30,format=yuv420p[bg];[bg][v]overlay=60:330[a];[2:v]fps=30[fg];[a][fg]overlay=0:0,format=yuv420p,setsar=1[p1];
[3:v]fps=30,scale=1080:1350,format=yuv420p,setsar=1[p2];[p1][p2]xfade=transition=fade:duration=0.4:offset=4.1[out]" -map "[out]" -map 4:a $ENC 3dcharged-charm-bar-feed-4x5.mp4
