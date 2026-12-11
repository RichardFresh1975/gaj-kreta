/* Make one QR per grove: node make-qr.mjs https://twoja-strona.pl/ */
import QRCode from 'qrcode';
import { writeFileSync } from 'node:fs';

const base = process.argv[2];
if (!base) {
  console.error('Podaj adres strony, np. node make-qr.mjs https://twoja-strona.pl/');
  process.exit(1);
}

const ids = ['armeni', 'viannos', 'messara'];
const url = (id) => new URL('?grove=' + id, base).href;

for (const id of ids) {
  const svg = await QRCode.toString(url(id), {
    type: 'svg',
    margin: 1,
    width: 512,
    color: { dark: '#232b18', light: '#fffdf7' }
  });
  writeFileSync('qr/' + id + '.svg', svg);
  console.log('qr/' + id + '.svg → ' + url(id));
}
