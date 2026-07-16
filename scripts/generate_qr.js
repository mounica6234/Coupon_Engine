const QRCode = require('qrcode');
const path = require('path');

const url = 'exp://192.168.0.103:8084';
const out = path.join(__dirname, '..', '.expo_qr.png');

QRCode.toFile(out, url, { type: 'png', width: 800 }, function (err) {
  if (err) {
    console.error('Failed to generate QR:', err);
    process.exit(1);
  }
  console.log('QR generated at', out);
});
