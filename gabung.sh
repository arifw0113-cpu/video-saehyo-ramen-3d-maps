# frame -> latar -> HUD + suara. F = folder frame
F=${F:-hasil/f}; CHROME=${CHROME:-/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell}; set -e
ffmpeg -v error -y -framerate 30 -i $F/%05d.jpg -c:v libx264 -preset veryfast -crf 12 -pix_fmt yuv420p -color_range tv -colorspace bt709 -g 15 public/latar.mp4
npx remotion render src/index.jsx Misi hasil/misi-saehyo.mp4 --browser-executable=$CHROME --gl=swangle --concurrency=4 --crf=17 --audio-bitrate=256k --log=error
