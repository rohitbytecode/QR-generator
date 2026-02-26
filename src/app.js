import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { validateURL } from './utils/validate.js';
import { generateBase64 } from './services/qrService.js';

dotenv.config();

const app = express();
app.use(express.json());

app.post('/generate', async (req, res) => {
  try {
    const { url } = req.body;

    validateURL(url);

    const qr = await generateBase64(url);

    res.status(200).json({
      success: true,
      qr
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`QR API running on port ${PORT}`);
});