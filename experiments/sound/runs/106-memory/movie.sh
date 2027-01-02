#!/bin/sh
set -eu
ffmpeg -v error -framerate 24 -i ../../../../tmp/k106/%d.jpg -i morning.wav -i ../105-dew/G.wav \
 -filter_complex '[2:a]adelay=12417:all=1[g];[1:a][g]amix=inputs=2:normalize=0,apad=whole_dur=17[a]' \
 -map 0:v -map '[a]' -vf scale=1600:900:out_color_matrix=bt709,setsar=1 -pix_fmt yuv420p -colorspace bt709 -c:v libx264 -crf 17 -c:a aac -b:a 256k -movflags +faststart memory.mp4
