const https = require('https');
const fs = require('fs');

const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8');
const urlMatches = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);

const payload = JSON.stringify({
  host: 'www.pdftowordfree.org',
  key: 'c038481ff2484a0d9f4859a224a1b91f',
  keyLocation: 'https://www.pdftowordfree.org/c038481ff2484a0d9f4859a224a1b91f.txt',
  urlList: urlMatches
});

const req = https.request(
  'https://api.indexnow.org/IndexNow',
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload)
    }
  },
  res => {
    console.log(`IndexNow Response Status: ${res.statusCode} ${res.statusMessage}`);
    res.on('data', d => process.stdout.write(d));
  }
);

req.on('error', e => {
  console.error('IndexNow Request Error:', e.message);
});

req.write(payload);
req.end();
