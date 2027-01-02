#!/bin/sh
set -eu
tmp=../../../../tmp/k110
ffmpeg -v error -y -framerate 30 -i "$tmp/%d.jpg" -vf scale=1600:900:out_color_matrix=bt709,setsar=1 -pix_fmt yuv420p -colorspace bt709 -c:v libx264 -crf 16 "$tmp/silent.mp4"
for k in F G FG; do
 src="../109-wind/$k.wav"
 if [ "$k" = FG ]; then src=FG.wav; fi
 ffmpeg -v error -y -i "$tmp/silent.mp4" -i "$src" -c:v copy -c:a aac -b:a 256k -movflags +faststart "$k.mp4"
done
