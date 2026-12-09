#!/usr/bin/env bash
set -euo pipefail
mkdir -p www/vendor www/assets
curl -fsSL https://cdn.tailwindcss.com/3.4.17 -o www/vendor/tailwind.js
curl -fsSL https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js -o www/vendor/react.production.min.js
curl -fsSL https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js -o www/vendor/react-dom.production.min.js
curl -fsSL https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js -o www/vendor/babel.min.js
curl -fsSL https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js -o www/vendor/supabase.min.js
curl -fsSL https://amp-acc-c67e462847d8-vidyasetu-brand-fbd03eb7.cdn.ample.computer/logo-horizontal.png -o www/assets/logo-horizontal.png
curl -fsSL https://amp-acc-c67e462847d8-vidyasetu-brand-fbd03eb7.cdn.ample.computer/logo-circle.png -o www/assets/logo-circle.png
curl -fsSL https://amp-acc-c67e462847d8-vidyasetu-brand-fbd03eb7.cdn.ample.computer/icon-512.png -o www/assets/icon-512.png
node scripts/prepare-logo.cjs
mkdir -p assets
node - <<'NODE'
const sharp = require('sharp');
sharp('www/assets/icon-512.png').resize(1024, 1024, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toFile('assets/logo.png').catch((error) => { console.error(error); process.exit(1); });
NODE
python3 - <<'PY'
from pathlib import Path
p=Path("www/index.html")
s=p.read_text()
replacements={
'https://cdn.tailwindcss.com/3.4.17':'./vendor/tailwind.js',
'https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js':'./vendor/react.production.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js':'./vendor/react-dom.production.min.js',
'https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js':'./vendor/babel.min.js',
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js':'./vendor/supabase.min.js',
'https://amp-acc-c67e462847d8-vidyasetu-brand-fbd03eb7.cdn.ample.computer/logo-horizontal.png':'./assets/logo-horizontal.png',
'https://amp-acc-c67e462847d8-vidyasetu-brand-fbd03eb7.cdn.ample.computer/logo-circle.png':'./assets/logo-circle.png',
'https://amp-acc-c67e462847d8-vidyasetu-brand-fbd03eb7.cdn.ample.computer/icon-512.png':'./assets/icon-512.png',
'href="/manifest.webmanifest"':'href="./manifest.webmanifest"',
"register('/sw.js')":"register('./sw.js')"
}
for a,b in replacements.items(): s=s.replace(a,b)
s=s.replace('</body>', '<script src="./vendor/ota.js"></script>\n</body>')
p.write_text(s)
m=Path("www/manifest.webmanifest")
s=m.read_text().replace('"src": "https://amp-acc-c67e462847d8-vidyasetu-brand-fbd03eb7.cdn.ample.computer/icon-512.png"','"src": "./assets/icon-512.png"')
m.write_text(s)
PY
