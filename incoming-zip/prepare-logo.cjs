const sharp = require('sharp');

async function makeTransparent(input, output) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const seen = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let head = 0, tail = 0;
  const idx = (x, y) => y * width + x;
  const closeColor = (a, b) => {
    const p = a * channels, q = b * channels;
    const dr = data[p] - data[q], dg = data[p + 1] - data[q + 1], db = data[p + 2] - data[q + 2];
    return Math.sqrt(dr * dr + dg * dg + db * db) < 38;
  };
  const seed = (x, y) => {
    const i = idx(x, y);
    if (!seen[i] && data[i * channels + 3] > 0) { seen[i] = 1; queue[tail++] = i; }
  };
  for (let x = 0; x < width; x++) { seed(x, 0); seed(x, height - 1); }
  for (let y = 0; y < height; y++) { seed(0, y); seed(width - 1, y); }
  while (head < tail) {
    const i = queue[head++], x = i % width, y = (i / width) | 0;
    data[i * channels + 3] = 0;
    const neighbours = [];
    if (x > 0) neighbours.push(i - 1);
    if (x + 1 < width) neighbours.push(i + 1);
    if (y > 0) neighbours.push(i - width);
    if (y + 1 < height) neighbours.push(i + width);
    for (const n of neighbours) if (!seen[n] && data[n * channels + 3] > 0 && closeColor(i, n)) {
      seen[n] = 1; queue[tail++] = n;
    }
  }
  await sharp(data, { raw: { width, height, channels } })
    .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 2 })
    .extend({ top: 18, bottom: 18, left: 24, right: 24, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png().toFile(output);
  const meta = await sharp(output).metadata();
  console.log(`Transparent logo: ${output} (${meta.width}x${meta.height})`);
}
makeTransparent('www/assets/logo-horizontal.png', 'www/assets/logo-horizontal-transparent.png')
  .catch(error => { console.error(error); process.exit(1); });
