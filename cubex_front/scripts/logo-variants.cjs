const sharp = require('sharp');
const path = require('path');

const root = path.join(__dirname, '..');
const master = path.join(root, 'assets', 'cubex-logo-2400.png');
const src = path.join(root, 'WhatsApp Image 2026-11-18 at 1.59.07 PM.jpeg');

(async () => {
  const meta = await sharp(src).metadata();
  const scale = 2400 / meta.width;

  // Full logo, web weight
  await sharp(master)
    .resize({ width: 900, kernel: 'lanczos3' })
    .sharpen({ sigma: 0.45, m1: 0.25, m2: 0.9 })
    .png({ compressionLevel: 9, palette: true, quality: 92, effort: 10 })
    .toFile(path.join(root, 'public', 'images', 'cubex-logo.png'));

  // Hexagon mark, cropped from the master (relative crop on the source artwork)
  const crop = {
    left: Math.round(160 * scale),
    top: Math.round(30 * scale),
    width: Math.round(716 * scale),
    height: Math.round(766 * scale),
  };

  await sharp(master)
    .extract(crop)
    .resize({ width: 640, kernel: 'lanczos3' })
    .sharpen({ sigma: 0.45, m1: 0.25, m2: 0.9 })
    .png({ compressionLevel: 9, palette: true, quality: 92, effort: 10 })
    .toFile(path.join(root, 'public', 'images', 'cubex-mark.png'));

  await sharp(master)
    .extract(crop)
    .resize({ width: 256, height: 256, fit: 'contain', background: '#ffffff' })
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, 'app', 'icon.png'));

  await sharp(master)
    .extract(crop)
    .resize({ width: 180, height: 180, fit: 'contain', background: '#ffffff' })
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, 'app', 'apple-icon.png'));

  const fs = require('fs');
  for (const file of ['cubex-logo.png', 'cubex-mark.png']) {
    const p = path.join(root, 'public', 'images', file);
    console.log(file, Math.round(fs.statSync(p).size / 1024) + ' KB');
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
