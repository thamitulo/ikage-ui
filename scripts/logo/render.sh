#!/bin/sh
# render.sh <svg> <png> <width> <height> [background]
# Renders an SVG to PNG with headless Chrome (no image libraries on this machine).
svg="$1"; png="$2"; w="$3"; h="$4"; bg="${5:-transparent}"
mkdir -p "$(dirname "$png")"
dir=$(cd "$(dirname "$png")" && pwd -W)
png="$dir/$(basename "$png")"
html="$dir/.render-$$.html"
win_svg=$(cygpath -m "$svg")
cat > "$html" <<EOF
<!DOCTYPE html><html><head><link href="https://fonts.googleapis.com/css2?family=Inter:wght@800&display=block" rel="stylesheet">
<style>html,body{margin:0;padding:0;background:$bg;overflow:hidden}svg{display:block;width:${w}px;height:${h}px}</style></head>
<body>$(cat "$svg")</body></html>
EOF
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --hide-scrollbars \
  --default-background-color=00000000 --allow-file-access-from-files --virtual-time-budget=4000 \
  --window-size=$w,$h --user-data-dir="$dir/.chrome-profile" --screenshot="$png" "file:///$html" >/dev/null 2>&1
rm -f "$html"
test -s "$png" && echo "ok $png" || echo "FAILED $png"
