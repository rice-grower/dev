set -eu
t=../../../../tmp/k113
ffmpeg -v error -n -framerate 30 -i "$t/%d.jpg" -i "$t/mix.wav" -vf scale=1600:900:out_color_matrix=bt709,setsar=1 -pix_fmt yuv420p -colorspace bt709 -c:v libx264 -crf 16 -c:a aac -b:a 256k -movflags +faststart autumn.mp4
