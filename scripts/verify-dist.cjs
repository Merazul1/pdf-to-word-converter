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
console.log('--- COMPREHENSIVE AHREFS & SEO AUDIT VERIFICATION ---');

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

  // SEO Title checks
  if (title.length < 50 || title.length > 60) {
    console.error(`  [X] FAILED: Title length ${title.length} outside 50-60 chars!`);
    allPassed = false;
  }
  // SEO Meta Description checks
  if (desc.length < 120 || desc.length > 155) {
    console.error(`  [X] FAILED: Description length ${desc.length} outside 120-155 chars!`);
    allPassed = false;
  }
  // No deprecated meta keywords
  if (hasKeywords) {
    console.error(`  [X] FAILED: Contains deprecated <meta name="keywords">!`);
    allPassed = false;
  }
  // No fake reviews schema
  if (hasFakeRating) {
    console.error(`  [X] FAILED: Contains fake aggregateRating schema!`);
    allPassed = false;
  }

  // 1. Self-reference hreflang check
  const hreflangMatches = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
  if (relPath === 'es/convertir-pdf-a-word/index.html') {
    const hasEsSelf = hreflangMatches.some(m => m[1] === 'es' && m[2] === canonical);
    if (!hasEsSelf) {
      console.error(`  [X] FAILED: Spanish page missing self-referencing hreflang="es"!`);
      allPassed = false;
    }
  } else if (relPath === 'index.html') {
    const hasEnSelf = hreflangMatches.some(m => m[1] === 'en' && m[2] === 'https://www.pdftowordfree.org/');
    if (!hasEnSelf) {
      console.error(`  [X] FAILED: Home page missing self-referencing hreflang="en"!`);
      allPassed = false;
    }
  } else {
    // English subpage must have self-referencing hreflang="en"
    const hasEnSelf = hreflangMatches.some(m => m[1] === 'en' && m[2] === canonical);
    const hasFalseEs = hreflangMatches.some(m => m[1] === 'es');
    if (!hasEnSelf) {
      console.error(`  [X] FAILED: Page missing self-referencing hreflang="en" pointing to ${canonical}!`);
      allPassed = false;
    }
    if (hasFalseEs) {
      console.error(`  [X] FAILED: English subpage has invalid hreflang="es" linking to home Spanish!`);
      allPassed = false;
    }
  }

  // 2. Article schema check for the 10 guide pages
  if (relPath.startsWith('guides/') && relPath !== 'guides/index.html') {
    const hasArticleSchema = html.includes('"@type": "TechArticle"') || html.includes('"@type": "Article"');
    if (!hasArticleSchema) {
      console.error(`  [X] FAILED: Guide page missing TechArticle / Article JSON-LD schema!`);
      allPassed = false;
    }
    if (words < 1200) {
      console.error(`  [X] FAILED: Guide word count ${words} is below 1200 words!`);
      allPassed = false;
    }
  }

  // 3. Organization schema check on index.html
  if (relPath === 'index.html') {
    const hasOrg = html.includes('"@type": "Organization"') && html.includes('"name": "PDFtoWordFree"');
    if (!hasOrg) {
      console.error(`  [X] FAILED: Home page missing Organization schema!`);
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
