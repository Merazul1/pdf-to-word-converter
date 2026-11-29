const fs = require('fs');
const path = require('path');

const distDir = 'dist';
const filesToCheck = [
  'index.html',
  'pdf-to-word-no-sign-up/index.html',
  'pdf-to-word-without-changing-format/index.html',
  'convert-locked-pdf-to-word/index.html',
  'pdf-to-docx/index.html',
  'scanned-pdf-to-word/index.html',
  'es/convertir-pdf-a-word/index.html',
  'privacy-policy/index.html',
  'terms-of-service/index.html',
  'about-us/index.html',
  'contact/index.html',
  'guides/index.html',
  'guides/how-to-convert-pdf-to-word-without-losing-formatting/index.html',
  'guides/client-side-vs-server-pdf-conversion-security/index.html',
  'guides/how-to-convert-password-protected-pdf-to-word/index.html',
  'guides/scanned-pdf-ocr-conversion-guide/index.html',
  'guides/pdf-tables-to-word-table-formatting-guide/index.html',
  'guides/pdf-fonts-and-typography-matching-guide/index.html',
  'guides/pdf-page-geometry-margins-and-orientation-guide/index.html',
  'guides/client-side-wasm-vs-cloud-conversion-benchmark/index.html',
  'guides/extracting-images-and-graphics-from-pdf-to-word/index.html',
  'guides/recovering-corrupted-or-damaged-pdf-files/index.html'
];

let allPassed = true;
console.log('--- COMPREHENSIVE SEO & AUDIT AUDIT OF DIST ARTIFACTS ---');

filesToCheck.forEach(relPath => {
  const fullPath = path.join(distDir, relPath);
  if (!fs.existsSync(fullPath)) {
    console.error(`MISSING FILE: ${relPath}`);
    allPassed = false;
    return;
  }

  const html = fs.readFileSync(fullPath, 'utf8');
  const tMatch = html.match(/<title>(.*?)<\/title>/i);
  const dMatch = html.match(/<meta name="description" content="(.*?)"/i);
  const cMatch = html.match(/<link rel="canonical" href="(.*?)"/i);
  const title = tMatch ? tMatch[1] : '';
  const desc = dMatch ? dMatch[1] : '';
  const canonical = cMatch ? cMatch[1] : '';
  const bodyText = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const words = bodyText.split(' ').filter(Boolean).length;

  const hasKeywords = /<meta name="keywords"/i.test(html);
  const hasFakeRating = html.includes('aggregateRating');

  console.log(`\nChecking: ${relPath}`);
  console.log(`  Title (${title.length} chars): "${title}"`);
  console.log(`  Desc  (${desc.length} chars): "${desc}"`);
  console.log(`  Canonical: ${canonical}`);
  console.log(`  Total Words: ${words}`);

  if (title.length < 50 || title.length > 60) {
    console.error(`  [X] FAILED: Title length ${title.length} outside 50-60 chars!`);
    allPassed = false;
  }
  if (desc.length < 120 || desc.length > 155) {
    console.error(`  [X] FAILED: Description length ${desc.length} outside 120-155 chars!`);
    allPassed = false;
  }
  if (hasKeywords) {
    console.error(`  [X] FAILED: Contains deprecated <meta name="keywords">!`);
    allPassed = false;
  }
  if (hasFakeRating) {
    console.error(`  [X] FAILED: Contains fake aggregateRating schema!`);
    allPassed = false;
  }
  if (relPath.startsWith('guides/') && relPath !== 'guides/index.html') {
    if (words < 1200) {
      console.error(`  [X] FAILED: Guide word count ${words} is below 1200 words!`);
      allPassed = false;
    }
  }
});

console.log(`\n========================================`);
console.log(`OVERALL AUDIT PASSED: ${allPassed}`);
console.log(`========================================\n`);

if (!allPassed) {
  process.exit(1);
}
