#!/usr/bin/env bash
# Builds the Cloud Tracks Android app (a WebView shell with an offline copy of the site).
#
# Needs: JDK 17 or newer, curl, unzip, python3.
# Android SDK build-tools 34.0.0 and platform android-34 are downloaded on the
# first run if they are not already present (set ANDROID_HOME to reuse an SDK).
#
# The offline copy of the site is fetched from SITE at build time, so every build
# carries the site as it is then. Point it somewhere else with:
#   SITE=https://example.com/ ./build.sh
#
# Signing is separate. Without KEYSTORE this produces an UNSIGNED apk:
#   KEYSTORE=cloudtracks-signing.jks KEYSTORE_PASS=... ./build.sh
# The Cloud Tracks signing key is not in this repository. See README.md.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
SITE="${SITE:-https://cloudtracks.onrender.com/}"
SDK="${ANDROID_HOME:-/tmp/android-sdk}"
BT_VER="34.0.0"
PLATFORM="android-34"
BT="$SDK/build-tools/$BT_VER"
JAR="$SDK/platforms/$PLATFORM/android.jar"
OUT="$HERE/build"

need() { command -v "$1" >/dev/null 2>&1 || { echo "missing required command: $1" >&2; exit 1; }; }
need curl; need unzip; need python3; need java; need javac
java -version 2>&1 | head -1 | grep -qE '"(1[7-9]|2[0-9])' || {
  echo "JDK 17 or newer is required, found: $(java -version 2>&1 | head -1)" >&2; exit 1; }

if [ ! -x "$BT/aapt2" ] || [ ! -f "$JAR" ]; then
  echo "== downloading Android SDK (build-tools $BT_VER, platform $PLATFORM)"
  mkdir -p "$SDK"
  if [ ! -x "$SDK/cmdline-tools/latest/bin/sdkmanager" ]; then
    tmp="$(mktemp -d)"
    curl -sSL -o "$tmp/cmdline.zip" https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip
    unzip -q "$tmp/cmdline.zip" -d "$tmp"
    mkdir -p "$SDK/cmdline-tools"
    mv "$tmp/cmdline-tools" "$SDK/cmdline-tools/latest"
    rm -rf "$tmp"
  fi
  yes 2>/dev/null | "$SDK/cmdline-tools/latest/bin/sdkmanager" --sdk_root="$SDK" --licenses >/dev/null
  "$SDK/cmdline-tools/latest/bin/sdkmanager" --sdk_root="$SDK" "platforms;$PLATFORM" "build-tools;$BT_VER" >/dev/null
fi

rm -rf "$OUT"
mkdir -p "$OUT/assets/www" "$OUT/res" "$OUT/gen" "$OUT/classes" "$OUT/dex"

echo "== fetching the site from $SITE"
fetch() { curl -sSfL -o "$OUT/assets/www/$1" "$SITE$1" || echo "  (skipped $1)"; }
for f in index.html app.js data.js styles.css fonts.css manifest.webmanifest \
         icon-192.png icon-512.png maskable-512.png apple-touch-icon.png favicon-32.png final.svg sw.js; do
  fetch "$f"
done
[ -f "$OUT/assets/www/index.html" ] || { echo "could not fetch index.html from $SITE" >&2; exit 1; }
# font files are named by content hash inside fonts.css, so read the names from there
for font in $(grep -o 'url([^)]*)' "$OUT/assets/www/fonts.css" | sed 's/url(//;s/)//' | sort -u); do
  fetch "$font"
done

echo "== icons"
cp -r "$HERE/res/." "$OUT/res/"
python3 - "$OUT" <<'PY'
import os, shutil, sys
out = sys.argv[1]
src = os.path.join(out, 'assets', 'www', 'maskable-512.png')
legacy = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}
fg = {'mdpi': 108, 'hdpi': 162, 'xhdpi': 216, 'xxhdpi': 324, 'xxxhdpi': 432}
try:
    from PIL import Image
    art = Image.open(src).convert('RGBA')
    for d, s in legacy.items():
        os.makedirs(f'{out}/res/mipmap-{d}', exist_ok=True)
        art.resize((s, s)).save(f'{out}/res/mipmap-{d}/ic_launcher.png')
    for d, s in fg.items():
        os.makedirs(f'{out}/res/mipmap-{d}', exist_ok=True)
        art.resize((s, s)).save(f'{out}/res/mipmap-{d}/ic_foreground.png')
    print('  icon set generated from maskable-512.png')
except ImportError:
    os.makedirs(f'{out}/res/mipmap-nodpi', exist_ok=True)
    shutil.copy(src, f'{out}/res/mipmap-nodpi/ic_launcher.png')
    shutil.copy(src, f'{out}/res/mipmap-nodpi/ic_foreground.png')
    print('  Pillow not installed: maskable-512.png used at a single size')
PY

echo "== compiling resources"
"$BT/aapt2" compile --dir "$OUT/res" -o "$OUT/res.zip"
"$BT/aapt2" link -o "$OUT/base.apk" -I "$JAR" --manifest "$HERE/AndroidManifest.xml" \
  -A "$OUT/assets" --java "$OUT/gen" --auto-add-overlay "$OUT/res.zip"

echo "== compiling java"
javac -source 8 -target 8 -bootclasspath "$JAR" -classpath "$JAR" -d "$OUT/classes" \
  $(find "$HERE/java" "$OUT/gen" -name '*.java')

echo "== dexing"
"$BT/d8" --release --min-api 24 --lib "$JAR" --output "$OUT/dex" $(find "$OUT/classes" -name '*.class')

python3 - "$OUT" <<'PY'
import sys, zipfile
out = sys.argv[1]
with zipfile.ZipFile(f'{out}/base.apk') as zi, zipfile.ZipFile(f'{out}/withdex.apk', 'w', zipfile.ZIP_DEFLATED) as zo:
    for item in zi.infolist():
        zo.writestr(item, zi.read(item.filename))
    zo.write(f'{out}/dex/classes.dex', 'classes.dex')
PY
"$BT/zipalign" -p -f 4 "$OUT/withdex.apk" "$OUT/CloudTracks-unsigned.apk"

if [ -n "${KEYSTORE:-}" ]; then
  : "${KEYSTORE_PASS:?set KEYSTORE_PASS with the keystore password}"
  ALIAS="${KEY_ALIAS:-cloudtracks}"
  "$BT/apksigner" sign --ks "$KEYSTORE" --ks-key-alias "$ALIAS" \
    --ks-pass "pass:$KEYSTORE_PASS" --key-pass "pass:$KEYSTORE_PASS" \
    --v2-signing-enabled true --v3-signing-enabled true \
    --out "$OUT/CloudTracks.apk" "$OUT/CloudTracks-unsigned.apk"
  "$BT/apksigner" verify "$OUT/CloudTracks.apk" && echo "== signed: $OUT/CloudTracks.apk"
else
  cp "$OUT/CloudTracks-unsigned.apk" "$OUT/CloudTracks.apk"
  echo
  echo "== built $OUT/CloudTracks.apk (UNSIGNED)"
  echo "   Android will not install an unsigned APK. Sign it with the Cloud Tracks"
  echo "   keystore to keep the same app identity, or with any other key to create a"
  echo "   separate app that cannot update an already installed one. See README.md."
fi
