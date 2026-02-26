import QRCode from 'qrcode';
import fs from 'fs/promises';

export async function generatePNG(url, outputPath, options = {}) {
  await QRCode.toFile(outputPath, url, {
    width: options.width || 300,
    margin: 2,
    color: {
      dark: options.dark || '#000000',
      light: options.light || '#ffffff'
    }
  });

  return outputPath;
}

export async function generateBase64(url) {
  return await QRCode.toDataURL(url);
}

export async function generateSVG(url, outputPath) {
  const svg = await QRCode.toString(url, { type: 'svg' });
  await fs.writeFile(outputPath, svg);
  return outputPath;
}