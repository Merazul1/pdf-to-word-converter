import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { guide1 } from './guides/guide1-formatting.js';
import { guide2 } from './guides/guide2-security.js';
import { guide3 } from './guides/guide3-locked-pdf.js';
import { guide4 } from './guides/guide4-ocr.js';
import { guide5 } from './guides/guide5-tables.js';
import { guide6 } from './guides/guide6-fonts.js';
import { guide7 } from './guides/guide7-geometry.js';
import { guide8 } from './guides/guide8-benchmark.js';
import { guide9 } from './guides/guide9-images.js';
import { guide10 } from './guides/guide10-corrupted.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALL_10_GUIDES = [
  guide1,
  guide2,
  guide3,
  guide4,
  guide5,
  guide6,
  guide7,
  guide8,
  guide9,
  guide10
];

console.log('Verifying word counts and SEO titles for all 10 guides:');
ALL_10_GUIDES.forEach((g, idx) => {
  const wordCount = g.contentHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  console.log(`Guide ${idx + 1} [${g.slug}]:`);
  console.log(`  Word count: ${wordCount} words (Requirement: >= 1200)`);
  console.log(`  Meta Title (${g.metaTitle.length} chars): ${g.metaTitle}`);
  console.log(`  Description (${g.description.length} chars): ${g.description}`);
  if (wordCount < 1200) {
    throw new Error(`Guide ${g.slug} has only ${wordCount} words, below 1200 minimum!`);
  }
  if (g.metaTitle.length < 50 || g.metaTitle.length > 60) {
    throw new Error(`Guide ${g.slug} metaTitle length ${g.metaTitle.length} outside 50-60 character range!`);
  }
  if (g.description.length < 120 || g.description.length > 155) {
    throw new Error(`Guide ${g.slug} description length ${g.description.length} outside 120-155 character range!`);
  }
});

// 1. Write to scripts/guidesContent.js for SSG pre-rendering in generate-subpages.js
const guidesContentJsPath = path.resolve(__dirname, 'guidesContent.js');
const guidesContentJsContent = `// Authoritative Knowledge Base Guides for static pre-rendering
export const GUIDES = ${JSON.stringify(
  ALL_10_GUIDES.map(g => ({
    slug: g.slug,
    title: g.title,
    metaTitle: g.metaTitle,
    description: g.description,
    category: g.category,
    readTime: g.readTime,
    publishDate: g.publishDate,
    lastUpdated: g.lastUpdated,
    intro: g.summary,
    htmlContent: g.contentHtml,
  })),
  null,
  2
)};
`;

fs.writeFileSync(guidesContentJsPath, guidesContentJsContent, 'utf8');
console.log(`\nSuccessfully updated ${guidesContentJsPath} with 10 comprehensive guides.`);

// 2. Write to src/data/guidesData.ts for React client-side rendering
const guidesDataTsPath = path.resolve(__dirname, '../src/data/guidesData.ts');
const guidesDataTsContent = `export interface GuideArticleData {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  readTime: string;
  publishDate: string;
  lastUpdated: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  summary: string;
  tableOfContents: { id: string; title: string }[];
  contentHtml: string;
  faq?: { q: string; a: string }[];
}

export const GUIDES_DATA: GuideArticleData[] = ${JSON.stringify(ALL_10_GUIDES, null, 2)};
`;

fs.writeFileSync(guidesDataTsPath, guidesDataTsContent, 'utf8');
console.log(`Successfully updated ${guidesDataTsPath} with 10 comprehensive guides.\n`);
