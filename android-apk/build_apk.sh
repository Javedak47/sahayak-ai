#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="/home/antigravity"
APK_DIR="${ROOT_DIR}/android-apk"
BUILD_DIR="${APK_DIR}/build"
DIST_DIR="${ROOT_DIR}/dist"
OUT_APK="${DIST_DIR}/sahayak-ai-v4.0.apk"

SDK_DIR="${ANDROID_HOME:-/opt/android-sdk}"
BUILD_TOOLS="${SDK_DIR}/build-tools/35.0.0"
ANDROID_JAR="${SDK_DIR}/platforms/android-35/android.jar"

rm -rf "${BUILD_DIR}"
mkdir -p "${BUILD_DIR}/assets" "${BUILD_DIR}/gen" "${BUILD_DIR}/obj" "${BUILD_DIR}/dex" "${BUILD_DIR}/compiled_res" "${DIST_DIR}"

echo "[1/7] Staging offline web assets..."
cp "${ROOT_DIR}/public/styles.css" "${BUILD_DIR}/assets/styles.css"
cp "${ROOT_DIR}/public/app.js" "${BUILD_DIR}/assets/app.js"
cp "${ROOT_DIR}/public/icon.svg" "${BUILD_DIR}/assets/icon.svg"
cp "${ROOT_DIR}/public/manifest.webmanifest" "${BUILD_DIR}/assets/manifest.webmanifest"
cp "${APK_DIR}/assets/bridge.js" "${BUILD_DIR}/assets/bridge.js"

python3 - <<'PY'
from pathlib import Path
src = Path("/home/antigravity/public/index.html").read_text(encoding="utf-8")
src = src.replace('href="/manifest.webmanifest"', 'href="./manifest.webmanifest"')
src = src.replace('href="/icon.svg"', 'href="./icon.svg"')
src = src.replace('href="/styles.css"', 'href="./styles.css"')
src = src.replace('<script src="/app.js"></script>', '<script src="./bridge.js"></script>\n  <script src="./app.js"></script>')
Path("/home/antigravity/android-apk/build/assets/index.html").write_text(src, encoding="utf-8")
PY

echo "[2/7] Generating PNG launcher icons for legacy Android (API 24-25)..."
python3 - <<'PY'
import os, struct, zlib

def write_png(path, size):
    bg = (37, 99, 235, 255)   # #2563eb
    fg = (255, 255, 255, 255) # #ffffff
    rows = []
    half = size / 2.0
    rad = size * 0.22
    star_outer = size * 0.36
    star_inner = size * 0.11
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            px = x + 0.5
            py = y + 0.5
            # Rounded square mask
            dx = max(abs(px - half) - (half - rad), 0.0)
            dy = max(abs(py - half) - (half - rad), 0.0)
            inside_sq = (dx * dx + dy * dy) <= (rad * rad)
            if not inside_sq:
                row.extend((0, 0, 0, 0))
                continue
            # 4-point sparkle star SDF approximation (astroid-like)
            nx = abs(px - half) / star_outer
            ny = abs(py - half) / star_outer
            inside_star = (nx ** 0.55 + ny ** 0.55) <= 1.0 or (nx * nx + ny * ny) <= (star_inner / star_outer) ** 2
            row.extend(fg if inside_star else bg)
        rows.append(bytes(row))
    raw = b"".join(rows)
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xffffffff)
    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(png)

base = "/home/antigravity/android-apk/build/res"
for folder, sz in [("mipmap-mdpi", 48), ("mipmap-hdpi", 72), ("mipmap-xhdpi", 96), ("mipmap-xxhdpi", 144), ("mipmap-xxxhdpi", 192)]:
    write_png(f"{base}/{folder}/ic_launcher.png", sz)
    write_png(f"{base}/{folder}/ic_launcher_round.png", sz)
PY

echo "[3/7] Compiling and linking Android resources (aapt2)..."
"${BUILD_TOOLS}/aapt2" compile --dir "${APK_DIR}/res" -o "${BUILD_DIR}/compiled_res/res.zip"
"${BUILD_TOOLS}/aapt2" compile --dir "${BUILD_DIR}/res" -o "${BUILD_DIR}/compiled_res/icons.zip"
"${BUILD_TOOLS}/aapt2" link \
  -o "${BUILD_DIR}/unsigned.apk" \
  -I "${ANDROID_JAR}" \
  --manifest "${APK_DIR}/AndroidManifest.xml" \
  -A "${BUILD_DIR}/assets" \
  --java "${BUILD_DIR}/gen" \
  --auto-add-overlay \
  "${BUILD_DIR}/compiled_res/res.zip" \
  "${BUILD_DIR}/compiled_res/icons.zip"

echo "[4/7] Compiling Java sources (javac)..."
javac --release 8 -cp "${ANDROID_JAR}" -d "${BUILD_DIR}/obj" \
  "${BUILD_DIR}/gen/com/sahayakai/app/R.java" \
  "${APK_DIR}/src/com/sahayakai/app/MainActivity.java"

echo "[5/7] Converting bytecode to classes.dex (d8)..."
"${BUILD_TOOLS}/d8" --lib "${ANDROID_JAR}" --min-api 24 --output "${BUILD_DIR}/dex" \
  $(find "${BUILD_DIR}/obj" -name '*.class')

echo "[6/7] Packaging classes.dex (keeping resources.arsc uncompressed)..."
python3 - <<'PY'
import zipfile

unsigned_in = "/home/antigravity/android-apk/build/unsigned.apk"
unsigned_out = "/home/antigravity/android-apk/build/unsigned_with_dex.apk"
dex_path = "/home/antigravity/android-apk/build/dex/classes.dex"

with zipfile.ZipFile(unsigned_in, "r") as zin, zipfile.ZipFile(unsigned_out, "w") as zout:
    for item in zin.infolist():
        data = zin.read(item.filename)
        ct = zipfile.ZIP_STORED if item.filename == "resources.arsc" else item.compress_type
        zi = zipfile.ZipInfo(item.filename)
        zi.compress_type = ct
        zout.writestr(zi, data)
    zi = zipfile.ZipInfo("classes.dex")
    zi.compress_type = zipfile.ZIP_DEFLATED
    with open(dex_path, "rb") as f:
        zout.writestr(zi, f.read())
PY

echo "[7/7] Aligning & signing APK (v1 + v2 + v3)..."
"${BUILD_TOOLS}/zipalign" -p -f 4 "${BUILD_DIR}/unsigned_with_dex.apk" "${BUILD_DIR}/aligned.apk"

KEYSTORE="${APK_DIR}/sahayak-release.keystore"
KEYSTORE_PASS="${SAHAYAK_KEYSTORE_PASS:-}"
if [ -z "${KEYSTORE_PASS}" ]; then
  echo "Set SAHAYAK_KEYSTORE_PASS before running build_apk.sh" >&2
  exit 1
fi
if [ ! -f "${KEYSTORE}" ]; then
  keytool -genkeypair -v \
    -keystore "${KEYSTORE}" \
    -alias sahayak \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "${KEYSTORE_PASS}" -keypass "${KEYSTORE_PASS}" \
    -dname "CN=Sahayak AI, OU=Offline App, O=Sahayak, L=India, C=IN"
fi

"${BUILD_TOOLS}/apksigner" sign \
  --ks "${KEYSTORE}" \
  --ks-key-alias sahayak \
  --ks-pass "pass:${KEYSTORE_PASS}" \
  --key-pass "pass:${KEYSTORE_PASS}" \
  --v1-signing-enabled true \
  --v2-signing-enabled true \
  --v3-signing-enabled true \
  --out "${OUT_APK}" \
  "${BUILD_DIR}/aligned.apk"

echo "=== Verifying APK ==="
"${BUILD_TOOLS}/apksigner" verify --verbose "${OUT_APK}"
BADGING="$("${BUILD_TOOLS}/aapt2" dump badging "${OUT_APK}")"
printf '%s\n' "${BADGING}" | head -n 15
ls -lh "${OUT_APK}"
