const sharp = require('sharp');
const path = require('path');

const input = path.join(__dirname, '..', 'WhatsApp Image 2026-11-18 at 1.59.07 PM.jpeg');
const masterOut = path.join(__dirname, '..', 'assets', 'cubex-logo-2400.png');
const webOut = path.join(__dirname, '..', 'public', 'images', 'cubex-logo.png');

(async () => {
  const meta = await sharp(input).metadata();

  const master = await sharp(input)
    .median(1)
    .resize({ width: 2400, kernel: 'lanczos3', fit: 'inside' })
    .sharpen({ sigma: 0.5, m1: 0.25, m2: 0.8 })
    .png({ compressionLevel: 9 })
    .toFile(masterOut);

  const web = await sharp(masterOut)
    .resize({ width: 1200, kernel: 'lanczos3' })
    .png({ compressionLevel: 9 })
    .toFile(webOut);

  console.log(
    JSON.stringify(
      {
        source: `${meta.width}x${meta.height}`,
        master,
        web,
      },
      null,
      2
    )
  );
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
