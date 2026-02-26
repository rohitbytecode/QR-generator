## Step 1: Install Dependencies

```bash
npm install
```

---

# Step 2: Generate QR Code

You can generate a QR code using either of the following methods:

---

## Option 1: Using CLI Arguments

Generate a QR code by passing the URL and output file name directly.

### Format:

```bash
npm start YOUR_URL FILE_NAME.png
```

### Example:

```bash
npm start https://example.com myQR.png
```

### Output:

Your QR code will be generated at:

```
src/myQR.png
```

---

## Option 2: Using Environment Variables (.env)

This method is recommended for production or deployment environments.

### Step 1: Create a `.env` File in Root Directory

```
URL=https://example.com
OUTPUT_FILE=myQRCode.png
```

### Step 2: Run the Application

```bash
npm start
```

### Output:

The QR code will be generated at:

```
src/myQRCode.png
```

If `OUTPUT_FILE` is not specified, the default file name will be:

```
qrcode.png
```

---

#  Notes

* Ensure the URL includes `http://` or `https://`
* Output files are generated inside the `src` directory