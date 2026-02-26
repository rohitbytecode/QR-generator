import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { validateURL } from './utils/validate.js';
import { generatePNG } from './services/qrService.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const url = process.argv[2];
const output = process.argv[3] || 'qrcode.png';

(async () => {
  try {
    validateURL(url);

    const outputPath = path.join(__dirname, output);

    await generatePNG(url, outputPath);

    console.log('QR Code generated at:', outputPath);

  } catch (err) {
    console.error('Error:', err.message);
  }
})();