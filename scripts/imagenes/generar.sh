#!/bin/sh
# Regenera public/og-image.jpg, public/apple-touch-icon.png y public/icon-512.png
# a partir de las plantillas de esta carpeta. Requiere Google Chrome (macOS) y node_modules instalados.
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PUBLIC="$(cd ../../public && pwd)"
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --force-device-scale-factor=1 --virtual-time-budget=3000 --window-size="$1" --screenshot="$2" "file://$PWD/$3" 2>/dev/null; }
shot 1200,630 "$PUBLIC/og-image.png" og-image.html
# JPG liviano: WhatsApp no muestra la vista previa si la imagen pesa más de ~300 KB.
sips -s format jpeg -s formatOptions 85 "$PUBLIC/og-image.png" --out "$PUBLIC/og-image.jpg" >/dev/null
rm "$PUBLIC/og-image.png"
shot 512,512 "$PUBLIC/icon-512.png" icono.html
# Chrome sin interfaz no baja de 500px de ancho: el de 180 se achica desde el de 512.
sips -z 180 180 "$PUBLIC/icon-512.png" --out "$PUBLIC/apple-touch-icon.png" >/dev/null
echo "Listo: og-image.jpg, icon-512.png y apple-touch-icon.png en public/"
