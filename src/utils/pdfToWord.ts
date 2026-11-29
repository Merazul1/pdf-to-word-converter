import * as pdfjsLib from 'pdfjs-dist';
import {
  Document,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  Packer,
  PageOrientation,
} from 'docx';
import type { ConversionOptions } from '../types';

// Configure Mozilla PDF.js worker via public CDN matching installed version
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

/**
 * Maps PDF internal font names (e.g., ArialMT, TimesNewRoman, Calibri) to standard Word font families.
 */
export function detectFontFamily(rawFontName: string): string {
  const name = (rawFontName || '').toLowerCase();
  if (
    name.includes('times') ||
    name.includes('roman') ||
    name.includes('serif') ||
    name.includes('garamond') ||
    name.includes('georgia') ||
    name.includes('cambria') ||
    name.includes('baskerville') ||
    name.includes('minion')
  ) {
    return 'Times New Roman';
  }
  if (name.includes('courier') || name.includes('mono') || name.includes('consolas') || name.includes('menlo')) {
    return 'Courier New';
  }
  if (name.includes('arial') || name.includes('helvetica')) {
    return 'Arial';
  }
  if (name.includes('calibri') || name.includes('aptos')) {
    return 'Calibri';
  }
  if (name.includes('tahoma') || name.includes('verdana')) {
    return 'Tahoma';
  }
  if (name.includes('trebuchet')) {
    return 'Trebuchet MS';
  }
  if (name.includes('segoe') || name.includes('roboto') || name.includes('sans')) {
    return 'Arial';
  }
  return 'Calibri';
}

/**
 * Regex detecting common bullet markers and numbered list prefixes.
 */
const BULLET_REGEX = /^([•\u2022\u25E6\u25AA\u2013\u2014\-*]|\d+[\.\)])\s+/;

export interface TextItemWithPos {
  text: string;
  x: number;
  y: number; // top-down
  width: number;
  height: number;
  fontName: string;
  fontSize: number;
  isBold: boolean;
  isItalic: boolean;
}

export interface LineGroup {
  y: number;
  height: number;
  items: TextItemWithPos[];
  text: string;
  left: number;
  right: number;
  alignment: (typeof AlignmentType)[keyof typeof AlignmentType];
}

interface SemanticBlock {
  type: 'heading' | 'paragraph' | 'bullet';
  lines: LineGroup[];
  headingLevel?: (typeof HeadingLevel)[keyof typeof HeadingLevel];
  alignment: (typeof AlignmentType)[keyof typeof AlignmentType];
}

export interface ConversionProgressCallback {
  (percentage: number, statusMessage: string): void;
}

/**
 * Calculates line alignment (LEFT, CENTER, RIGHT) relative to viewport width.
 */
function detectLineAlignment(
  lineLeft: number,
  lineRight: number,
  pageWidth: number
): (typeof AlignmentType)[keyof typeof AlignmentType] {
  const lineWidth = lineRight - lineLeft;

  // For lines shorter than 75% of page width, test if centered or right-aligned
  if (lineWidth < pageWidth * 0.75) {
    const centerPoint = lineLeft + lineWidth / 2;
    const pageCenter = pageWidth / 2;
    if (Math.abs(centerPoint - pageCenter) < 32) {
      return AlignmentType.CENTER;
    }
    if (pageWidth - lineRight < 90 && lineLeft > pageWidth * 0.45) {
      return AlignmentType.RIGHT;
    }
  }

  return AlignmentType.LEFT;
}

/**
 * Parses user page range input such as "1-3, 5, 8" into an array of 1-based page numbers.
 */
export function parsePageRange(rangeStr: string, totalPages: number): number[] {
  if (!rangeStr || rangeStr.trim().toLowerCase() === 'all') {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = new Set<number>();
  const parts = rangeStr.split(',');

  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;

    if (trimmed.includes('-')) {
      const [startStr, endStr] = trimmed.split('-');
      const start = parseInt(startStr, 10);
      const end = parseInt(endStr, 10);
      if (!isNaN(start) && !isNaN(end)) {
        const from = Math.max(1, Math.min(start, end));
        const to = Math.min(totalPages, Math.max(start, end));
        for (let p = from; p <= to; p++) {
          pages.add(p);
        }
      }
    } else {
      const single = parseInt(trimmed, 10);
      if (!isNaN(single) && single >= 1 && single <= totalPages) {
        pages.add(single);
      }
    }
  }

  const result = Array.from(pages).sort((a, b) => a - b);
  return result.length > 0 ? result : Array.from({ length: totalPages }, (_, i) => i + 1);
}

export interface PdfFileInfo {
  numPages: number;
  isPasswordProtected: boolean;
}

/**
 * Inspects a PDF file and returns its total page count and whether it requires a password.
 */
export async function getPdfInfo(file: File, password?: string): Promise<PdfFileInfo> {
  const arrayBuffer = await file.arrayBuffer();
  try {
    const loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(arrayBuffer),
      password: password || undefined,
    });
    const pdfDoc = await loadingTask.promise;
    return { numPages: pdfDoc.numPages, isPasswordProtected: false };
  } catch (err: any) {
    if (
      err.name === 'PasswordException' ||
      err.code === 1 ||
      err.code === 2 ||
      err.message?.toLowerCase().includes('password')
    ) {
      return { numPages: 0, isPasswordProtected: true };
    }
    throw err;
  }
}

/**
 * Inspects a PDF file and returns its total page count.
 */
export async function getPdfPageCount(file: File, password?: string): Promise<number> {
  const info = await getPdfInfo(file, password);
  return info.numPages;
}

/**
 * Main PDF to Word (DOCX) conversion function with high-fidelity formatting preservation.
 */
export async function convertPdfToDocx(
  file: File,
  selectedPagesStr = 'all',
  options: ConversionOptions = {
    preserveLayout: true,
    extractImages: true,
    detectTables: true,
    detectHeadings: true,
  },
  onProgress?: ConversionProgressCallback,
  password?: string
): Promise<{ docxBlob: Blob; textPreview: string }> {
  onProgress?.(5, password ? 'Decrypting & reading PDF document...' : 'Reading PDF document...');
  const arrayBuffer = await file.arrayBuffer();

  let pdfDoc: pdfjsLib.PDFDocumentProxy;
  try {
    const loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(arrayBuffer),
      password: password || undefined,
    });
    pdfDoc = await loadingTask.promise;
  } catch (err: any) {
    if (
      err.name === 'PasswordException' ||
      err.code === 1 ||
      err.code === 2 ||
      err.message?.toLowerCase().includes('password')
    ) {
      throw new Error(
        password
          ? 'Incorrect PDF password. Please verify and enter the valid password.'
          : 'This PDF is password-protected. Please enter the password to convert it.'
      );
    }
    throw err;
  }

  const totalPages = pdfDoc.numPages;
  const targetPages = parsePageRange(selectedPagesStr, totalPages);
  const totalTargetPages = targetPages.length;

  onProgress?.(12, `Found ${totalPages} pages. Preparing to process ${totalTargetPages} pages...`);

  // Document sections to construct (one per target page to maintain exact geometry)
  const pageSections: any[] = [];
  const fullTextLines: string[] = [];

  // Pass 1: Sample font sizes from the first few pages to detect headings accurately
  const collectedFontSizes: number[] = [];
  const sampleLimit = Math.min(3, totalTargetPages);
  for (let s = 0; s < sampleLimit; s++) {
    const pageNum = targetPages[s];
    const page = await pdfDoc.getPage(pageNum);
    const content = await page.getTextContent();
    for (const item of content.items) {
      if ('str' in item && item.str.trim()) {
        const height = Math.abs(item.transform[3] || item.height || 10);
        collectedFontSizes.push(height);
      }
    }
  }

  collectedFontSizes.sort((a, b) => a - b);
  const medianFontSize =
    collectedFontSizes.length > 0
      ? collectedFontSizes[Math.floor(collectedFontSizes.length / 2)]
      : 11;

  // Pass 2: Process each target page
  for (let i = 0; i < totalTargetPages; i++) {
    const pageNum = targetPages[i];
    const baseProgress = 15 + Math.floor((i / totalTargetPages) * 75);
    onProgress?.(baseProgress, `Converting page ${pageNum} (${i + 1}/${totalTargetPages})...`);

    const page = await pdfDoc.getPage(pageNum);
    const viewport = page.getViewport({ scale: 1.0 });
    const content = await page.getTextContent();

    const items: TextItemWithPos[] = [];
    let minPageX = viewport.width;
    let maxPageX = 0;
    let minPageY = viewport.height;
    let maxPageY = 0;

    // Extract text items with top-down coordinates
    for (const rawItem of content.items) {
      if (!('str' in rawItem)) continue;
      const str = rawItem.str;
      if (!str) continue;

      const tx = rawItem.transform[4];
      const ty = rawItem.transform[5];
      const scaleY = Math.abs(rawItem.transform[3]) || rawItem.height || 11;
      const width = rawItem.width || 0;
      const top = viewport.height - ty; // convert to top-down coordinates

      if (str.trim()) {
        if (tx < minPageX) minPageX = tx;
        if (tx + width > maxPageX) maxPageX = tx + width;
        if (top < minPageY) minPageY = top;
        if (top + scaleY > maxPageY) maxPageY = top + scaleY;
      }

      const fontNameLower = (rawItem.fontName || '').toLowerCase();
      const isBold =
        fontNameLower.includes('bold') ||
        fontNameLower.includes('black') ||
        fontNameLower.includes('heavy') ||
        fontNameLower.includes('bld');
      const isItalic =
        fontNameLower.includes('italic') || fontNameLower.includes('oblique');

      items.push({
        text: str,
        x: tx,
        y: top,
        width,
        height: scaleY,
        fontName: rawItem.fontName || 'Calibri',
        fontSize: scaleY,
        isBold,
        isItalic,
      });
    }

    // Check if page has zero or minimal extractable text (e.g. Scanned Document or Image-only PDF)
    const totalExtractedLength = items.reduce((sum, it) => sum + it.text.trim().length, 0);
    if (totalExtractedLength < 15 && typeof document !== 'undefined') {
      try {
        onProgress?.(baseProgress + 2, `Scanned page detected. Running client-side OCR on page ${pageNum}...`);

        // Render page to an offscreen canvas at 2x scale for high OCR character accuracy
        const ocrScale = 2.0;
        const ocrViewport = page.getViewport({ scale: ocrScale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(ocrViewport.width);
        canvas.height = Math.floor(ocrViewport.height);
        const ctx = canvas.getContext('2d');

        if (ctx) {
          await page.render({
            canvasContext: ctx,
            viewport: ocrViewport,
          }).promise;

          // Dynamically import tesseract.js for zero overhead on native text PDFs
          const Tesseract = await import('tesseract.js');
          const ocrResult = await Tesseract.recognize(canvas, 'eng', {
            logger: (m: any) => {
              if (m && m.status === 'recognizing text' && typeof m.progress === 'number') {
                const ocrProg = Math.min(baseProgress + 10, baseProgress + Math.floor(m.progress * 10));
                onProgress?.(ocrProg, `Extracting text with OCR: ${Math.floor(m.progress * 100)}% (page ${pageNum})...`);
              }
            },
          });

          const ocrData = ocrResult?.data as any;
          if (ocrData?.lines && ocrData.lines.length > 0) {
            for (const ocrLine of ocrData.lines) {
              const lineText = ocrLine.text ? ocrLine.text.trim() : '';
              if (!lineText) continue;

              const bbox = ocrLine.bbox;
              const tx = bbox.x0 / ocrScale;
              const ty = bbox.y0 / ocrScale;
              const width = (bbox.x1 - bbox.x0) / ocrScale;
              const height = Math.max(10, (bbox.y1 - bbox.y0) / ocrScale);

              if (tx < minPageX) minPageX = tx;
              if (tx + width > maxPageX) maxPageX = tx + width;
              if (ty < minPageY) minPageY = ty;
              if (ty + height > maxPageY) maxPageY = ty + height;

              items.push({
                text: lineText,
                x: tx,
                y: ty,
                width,
                height,
                fontName: 'Calibri',
                fontSize: Math.max(10, Math.min(24, Math.round(height * 0.75))),
                isBold: false,
                isItalic: false,
              });
            }
          }
        }
      } catch (ocrErr) {
        console.warn(`OCR fallback failed on page ${pageNum}:`, ocrErr);
      }
    }

    // Group items into horizontal lines
    const lineGroups = groupItemsIntoLines(items, viewport.width);

    // Section children for this specific page
    const pageElements: (Paragraph | Table)[] = [];

    let lineIdx = 0;
    while (lineIdx < lineGroups.length) {
      const line = lineGroups[lineIdx];

      // Check if current line could be the start of a multi-column table
      if (options.detectTables && isTableCandidate(line)) {
        const tableLines: LineGroup[] = [line];
        let nextIdx = lineIdx + 1;
        while (nextIdx < lineGroups.length) {
          const nextLine = lineGroups[nextIdx];
          const isCand = isTableCandidate(nextLine);
          if (isCand) {
            tableLines.push(nextLine);
            nextIdx++;
          } else {
            // Check if this is a single-chunk continuation line belonging to the previous row
            const chunks = splitLineIntoCellChunks(nextLine, 16);
            const prevLine = tableLines[tableLines.length - 1];
            const dy = Math.abs(nextLine.y - prevLine.y);
            if (chunks.length === 1 && dy <= 22) {
              tableLines.push(nextLine);
              nextIdx++;
            } else {
              break;
            }
          }
        }

        // If at least 2 rows resemble a table, construct an aligned Word Table
        if (tableLines.length >= 2) {
          const tableElement = buildWordTable(tableLines);
          if (tableElement) {
            pageElements.push(tableElement);
            for (const tl of tableLines) {
              fullTextLines.push(tl.text);
            }
            lineIdx = nextIdx;
            continue;
          }
        }
      }

      // Collect non-table lines into flowing semantic blocks (paragraphs / headings / bullets)
      const nonTableLines: LineGroup[] = [line];
      let pNext = lineIdx + 1;
      while (pNext < lineGroups.length && !(options.detectTables && isTableCandidate(lineGroups[pNext]))) {
        nonTableLines.push(lineGroups[pNext]);
        pNext++;
      }

      // Cluster lines into coherent flowing paragraphs
      const blocks = clusterLinesIntoBlocks(nonTableLines, medianFontSize, options);
      for (const block of blocks) {
        const para = buildWordParagraphFromBlock(block, medianFontSize, viewport.width, minPageX);
        pageElements.push(para);
        for (const l of block.lines) {
          fullTextLines.push(l.text);
        }
      }

      lineIdx = pNext;
    }

    // Calculate margins in dxa matching the page content bounds
    const isLandscape = viewport.width > viewport.height;
    const pageLeftMarginDxa = Math.max(540, Math.min(1440, Math.round(minPageX * 20)));
    const pageRightMarginDxa = Math.max(540, Math.min(1440, Math.round((viewport.width - maxPageX) * 20)));
    const pageTopMarginDxa = Math.max(540, Math.min(1440, Math.round(minPageY * 20)));
    const pageBottomMarginDxa = Math.max(540, Math.min(1440, Math.round((viewport.height - maxPageY) * 20)));

    pageSections.push({
      properties: {
        page: {
          size: {
            width: Math.round(viewport.width * 20),
            height: Math.round(viewport.height * 20),
            orientation: isLandscape ? PageOrientation.LANDSCAPE : PageOrientation.PORTRAIT,
          },
          margin: {
            top: pageTopMarginDxa,
            bottom: pageBottomMarginDxa,
            left: pageLeftMarginDxa,
            right: pageRightMarginDxa,
          },
        },
      },
      children: pageElements.length > 0 ? pageElements : [new Paragraph({ text: '' })],
    });
  }

  onProgress?.(92, 'Formatting Word (.docx) styles and document layout...');

  // Fallback: if document has no elements, add placeholder
  if (pageSections.length === 0) {
    pageSections.push({
      properties: {
        page: {
          size: { width: 12240, height: 15840, orientation: PageOrientation.PORTRAIT },
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
        },
      },
      children: [
        new Paragraph({
          children: [
            new TextRun({
              text: 'Converted PDF Document (No legible text detected. If this is a low-resolution scan, ensure the original scan is clean and high-contrast).',
              italics: true,
            }),
          ],
        }),
      ],
    });
  }

  // Create DOCX document with per-page sections matching the original PDF layout
  const doc = new Document({
    title: file.name.replace(/\.[^/.]+$/, ''),
    description: 'Converted from PDF by pdftowordfree.org',
    sections: pageSections,
  });

  onProgress?.(96, 'Packaging Word document...');
  const docxBlob = await Packer.toBlob(doc);

  onProgress?.(100, 'Conversion complete!');

  return {
    docxBlob,
    textPreview: fullTextLines.join('\n'),
  };
}

/**
 * Group individual text items into coherent horizontal lines.
 */
function groupItemsIntoLines(items: TextItemWithPos[], pageWidth: number): LineGroup[] {
  if (items.length === 0) return [];

  // Sort primarily by Y ascending (top to bottom), then by X ascending (left to right)
  const sorted = [...items].sort((a, b) => {
    const dy = a.y - b.y;
    if (Math.abs(dy) > 3) {
      return dy;
    }
    return a.x - b.x;
  });

  const lines: LineGroup[] = [];
  let currentGroup: TextItemWithPos[] = [];
  let currentY = sorted[0].y;
  let currentHeight = sorted[0].height;

  for (const item of sorted) {
    // If the vertical difference is small (within 45% of font height or 4 points), consider on the same line
    const yTolerance = Math.max(3.2, currentHeight * 0.45);
    if (Math.abs(item.y - currentY) <= yTolerance) {
      currentGroup.push(item);
    } else {
      if (currentGroup.length > 0) {
        currentGroup.sort((a, b) => a.x - b.x);
        const lineLeft = currentGroup[0].x;
        const lastItem = currentGroup[currentGroup.length - 1];
        const lineRight = lastItem.x + lastItem.width;
        lines.push({
          y: currentY,
          height: currentHeight,
          items: currentGroup,
          text: assembleLineText(currentGroup),
          left: lineLeft,
          right: lineRight,
          alignment: detectLineAlignment(lineLeft, lineRight, pageWidth),
        });
      }
      currentGroup = [item];
      currentY = item.y;
      currentHeight = item.height;
    }
  }

  if (currentGroup.length > 0) {
    currentGroup.sort((a, b) => a.x - b.x);
    const lineLeft = currentGroup[0].x;
    const lastItem = currentGroup[currentGroup.length - 1];
    const lineRight = lastItem.x + lastItem.width;
    lines.push({
      y: currentY,
      height: currentHeight,
      items: currentGroup,
      text: assembleLineText(currentGroup),
      left: lineLeft,
      right: lineRight,
      alignment: detectLineAlignment(lineLeft, lineRight, pageWidth),
    });
  }

  return lines;
}

/**
 * Joins items on the same line with appropriate spacing between separated columns or words.
 */
function assembleLineText(items: TextItemWithPos[]): string {
  let result = '';
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (i > 0) {
      const prev = items[i - 1];
      const gap = item.x - (prev.x + prev.width);
      const spaceGap = Math.max(1.8, item.fontSize * 0.16);

      if (gap > 20) {
        result += '   ';
      } else if (gap >= spaceGap && !result.endsWith(' ') && !item.text.startsWith(' ')) {
        result += ' ';
      }
    }
    result += item.text;
  }
  return result.trim();
}

/**
 * Intermediate chunk representing words grouped in a single column cell.
 */
interface CellChunk {
  items: TextItemWithPos[];
  minX: number;
  maxX: number;
  text: string;
}

/**
 * Splits a line into distinct column cell chunks by merging words that are separated by normal whitespace (gap <= minGap pt).
 */
function splitLineIntoCellChunks(line: LineGroup, minGap = 16): CellChunk[] {
  if (!line.items || line.items.length === 0) return [];
  const sorted = [...line.items]
    .filter((it) => it.text.trim().length > 0)
    .sort((a, b) => a.x - b.x);
  if (sorted.length === 0) return [];

  const chunks: CellChunk[] = [];
  let cur: CellChunk = {
    items: [sorted[0]],
    minX: sorted[0].x,
    maxX: sorted[0].x + sorted[0].width,
    text: sorted[0].text,
  };

  for (let i = 1; i < sorted.length; i++) {
    const item = sorted[i];
    const gap = item.x - cur.maxX;
    if (gap > minGap) {
      chunks.push(cur);
      cur = {
        items: [item],
        minX: item.x,
        maxX: item.x + item.width,
        text: item.text,
      };
    } else {
      cur.items.push(item);
      cur.maxX = Math.max(cur.maxX, item.x + item.width);
      cur.text += (cur.text.endsWith(' ') || item.text.startsWith(' ') ? '' : ' ') + item.text;
    }
  }
  chunks.push(cur);
  return chunks;
}

/**
 * Detects if a line looks like it contains multiple tabular columns based on cell chunks.
 */
function isTableCandidate(line: LineGroup): boolean {
  const chunks = splitLineIntoCellChunks(line, 16);
  return chunks.length >= 2;
}

/**
 * Clusters consecutive text lines into flowing semantic blocks (paragraphs, headings, bullets).
 * This eliminates the issue where every line in the PDF becomes an isolated, broken paragraph in Word.
 */
function clusterLinesIntoBlocks(
  lines: LineGroup[],
  medianFontSize: number,
  options: ConversionOptions
): SemanticBlock[] {
  const blocks: SemanticBlock[] = [];
  if (lines.length === 0) return blocks;

  let currentBlock: SemanticBlock | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const isBullet = BULLET_REGEX.test(line.text);
    const isHeading =
      options.detectHeadings &&
      (line.height >= medianFontSize * 1.3 ||
        (line.height >= medianFontSize * 1.15 && line.items.some((item) => item.isBold)));

    // Case 1: Heading is always its own block
    if (isHeading) {
      if (currentBlock) {
        blocks.push(currentBlock);
        currentBlock = null;
      }
      blocks.push({
        type: 'heading',
        lines: [line],
        alignment: line.alignment,
      });
      continue;
    }

    // Case 2: New bullet list item starts its own block
    if (isBullet) {
      if (currentBlock) {
        blocks.push(currentBlock);
      }
      currentBlock = {
        type: 'bullet',
        lines: [line],
        alignment: line.alignment,
      };
      continue;
    }

    // Case 3: Check if line can be merged into active paragraph
    if (currentBlock && currentBlock.type === 'paragraph') {
      const prevLine = currentBlock.lines[currentBlock.lines.length - 1];
      const dy = line.y - prevLine.y;
      const fontDiff = Math.abs(line.height - prevLine.height);
      const isSameAlignment = line.alignment === prevLine.alignment;

      // Check if vertical distance is within normal line height (not an empty space/paragraph gap)
      const isNormalLineSpacing = dy <= Math.max(16, prevLine.height * 1.65);

      // Check if previous line ended the sentence and was significantly short
      const prevText = prevLine.text.trim();
      const prevEndsSentence =
        prevText.endsWith('.') || prevText.endsWith(':') || prevText.endsWith('!') || prevText.endsWith('?');
      const prevLineIsShort = prevLine.right - prevLine.left < 220;

      // If lines have similar font, normal spacing, same alignment, and previous wasn't a short paragraph terminator:
      if (fontDiff <= 2.2 && isNormalLineSpacing && isSameAlignment && !(prevEndsSentence && prevLineIsShort)) {
        currentBlock.lines.push(line);
        continue;
      } else {
        blocks.push(currentBlock);
        currentBlock = null;
      }
    } else if (currentBlock) {
      blocks.push(currentBlock);
      currentBlock = null;
    }

    // Start a new standard paragraph block
    currentBlock = {
      type: 'paragraph',
      lines: [line],
      alignment: line.alignment,
    };
  }

  if (currentBlock) {
    blocks.push(currentBlock);
  }

  return blocks;
}

/**
 * Builds a Word Paragraph from a SemanticBlock, creating continuous text flow with preserved styles.
 */
function buildWordParagraphFromBlock(
  block: SemanticBlock,
  medianFontSize: number,
  pageWidth: number,
  minPageX: number
): Paragraph {
  const textRuns: TextRun[] = [];

  for (let l = 0; l < block.lines.length; l++) {
    const line = block.lines[l];

    let linePrefix = '';
    if (l > 0) {
      const prevLine = block.lines[l - 1];
      const prevLastItem = prevLine.items[prevLine.items.length - 1];
      // Check if previous line ended with a hyphen for line-break hyphenation
      if (prevLastItem && prevLastItem.text.endsWith('-')) {
        linePrefix = '';
      } else {
        linePrefix = ' ';
      }
    }

    for (let i = 0; i < line.items.length; i++) {
      const item = line.items[i];
      let prefix = '';

      if (i === 0) {
        prefix = linePrefix;
      } else {
        const prev = line.items[i - 1];
        const gap = item.x - (prev.x + prev.width);
        const spaceGap = Math.max(1.8, item.fontSize * 0.16);
        if (gap >= spaceGap && !prev.text.endsWith(' ') && !item.text.startsWith(' ')) {
          prefix = ' ';
        }
      }

      textRuns.push(
        new TextRun({
          text: prefix + item.text,
          bold: item.isBold,
          italics: item.isItalic,
          size: Math.max(14, Math.min(144, Math.round(item.fontSize * 2))), // half-points
          font: detectFontFamily(item.fontName),
        })
      );
    }
  }

  // Calculate indentation
  const firstLine = block.lines[0];
  const isBullet = block.type === 'bullet';
  let indent: { left?: number; hanging?: number } | undefined = undefined;

  if (isBullet) {
    indent = { left: 720, hanging: 360 };
  } else if (block.alignment === AlignmentType.LEFT && firstLine.items.length > 0) {
    const indentDistance = firstLine.items[0].x - minPageX;
    if (indentDistance > 24 && indentDistance < 250) {
      indent = { left: Math.round(indentDistance * 20) };
    }
  }

  let headingLevel = block.headingLevel;
  if (!headingLevel && block.type === 'heading') {
    const maxFontSize = Math.max(...block.lines.map((l) => l.height));
    if (maxFontSize >= medianFontSize * 1.55) {
      headingLevel = HeadingLevel.HEADING_1;
    } else if (maxFontSize >= medianFontSize * 1.3) {
      headingLevel = HeadingLevel.HEADING_2;
    } else {
      headingLevel = HeadingLevel.HEADING_3;
    }
  }

  return new Paragraph({
    heading: headingLevel,
    alignment: block.alignment,
    indent,
    spacing: {
      before: headingLevel ? 200 : isBullet ? 60 : 70,
      after: headingLevel ? 120 : isBullet ? 60 : 100,
      line: 276, // 1.15 line spacing
    },
    children: textRuns,
  });
}

/**
 * Creates an aligned native Word Table from multi-column lines with uniform column widths,
 * accurate interval merging, multi-line continuation handling, 4-sided borders, and cell padding.
 */
function buildWordTable(tableLines: LineGroup[]): Table | null {
  if (tableLines.length < 2) return null;

  try {
    // Step 1: Split every line into cell chunks
    const lineChunks = tableLines.map((line) => splitLineIntoCellChunks(line, 16));

    // Step 2: Collect all chunk intervals [minX, maxX] to find column boundaries
    const rawIntervals: { start: number; end: number }[] = [];
    for (const chunks of lineChunks) {
      for (const chunk of chunks) {
        rawIntervals.push({ start: chunk.minX, end: chunk.maxX });
      }
    }
    if (rawIntervals.length === 0) return null;

    rawIntervals.sort((a, b) => a.start - b.start);

    // Merge overlapping / nearby intervals to derive clean column spans
    const colSpans: { start: number; end: number }[] = [];
    for (const interval of rawIntervals) {
      if (colSpans.length === 0) {
        colSpans.push({ start: interval.start, end: interval.end });
      } else {
        const last = colSpans[colSpans.length - 1];
        // If overlapping or gap is small (< 14 pt), merge
        if (interval.start <= last.end + 14) {
          last.end = Math.max(last.end, interval.end);
        } else {
          colSpans.push({ start: interval.start, end: interval.end });
        }
      }
    }

    if (colSpans.length < 2) return null;

    // Step 3: Determine column widths in DXA
    const tableRight = colSpans[colSpans.length - 1].end;
    const colWidthsDxa: number[] = [];
    for (let c = 0; c < colSpans.length; c++) {
      const startX = colSpans[c].start;
      const nextX = c + 1 < colSpans.length ? colSpans[c + 1].start : tableRight + 15;
      const rawSpanPt = Math.max(35, nextX - startX);
      colWidthsDxa.push(Math.round(rawSpanPt * 20));
    }

    // Helper to check if text is numeric/currency/percent
    const isNumeric = (str: string) => {
      const s = str.trim();
      return /^[\$€£¥₹]?\s*-?[\d,]+(\.\d+)?%?$/.test(s);
    };

    // Step 4: Build intermediate rows to handle single-chunk continuation lines cleanly
    interface RowData {
      isHeader: boolean;
      cells: { textRuns: TextRun[]; isRightAligned: boolean }[];
    }
    const builtRows: RowData[] = [];

    for (let r = 0; r < tableLines.length; r++) {
      const chunks = lineChunks[r];
      if (chunks.length === 0) continue;

      // Check if this line is a single-chunk continuation of the previous row
      if (chunks.length === 1 && builtRows.length > 0) {
        const chunk = chunks[0];
        const prevLine = tableLines[r - 1];
        const dy = Math.abs(tableLines[r].y - prevLine.y);

        if (dy <= 22) {
          // Find matching column
          let matchCol = 0;
          let minDist = Infinity;
          const chunkCenter = (chunk.minX + chunk.maxX) / 2;
          for (let c = 0; c < colSpans.length; c++) {
            const colCenter = (colSpans[c].start + colSpans[c].end) / 2;
            const dist = Math.abs(colCenter - chunkCenter);
            if (dist < minDist) {
              minDist = dist;
              matchCol = c;
            }
          }

          const targetRow = builtRows[builtRows.length - 1];
          targetRow.cells[matchCol].textRuns.push(
            new TextRun({
              text: ' ' + chunk.text,
              size: Math.max(14, Math.min(32, Math.round(chunk.items[0].fontSize * 2))),
              font: detectFontFamily(chunk.items[0].fontName),
              bold: chunk.items[0].isBold,
              italics: chunk.items[0].isItalic,
            })
          );
          continue;
        }
      }

      const isHeaderRow = builtRows.length === 0;
      const rowCells: { textRuns: TextRun[]; isRightAligned: boolean }[] = Array.from(
        { length: colSpans.length },
        () => ({ textRuns: [], isRightAligned: false })
      );

      // Map each chunk to the best column
      for (const chunk of chunks) {
        let bestCol = 0;
        let bestScore = -Infinity;

        for (let c = 0; c < colSpans.length; c++) {
          const overlap = Math.min(chunk.maxX, colSpans[c].end) - Math.max(chunk.minX, colSpans[c].start);
          if (overlap > bestScore) {
            bestScore = overlap;
            bestCol = c;
          }
        }

        // If no overlap, use distance between centers
        if (bestScore <= 0) {
          let minDist = Infinity;
          const chunkCenter = (chunk.minX + chunk.maxX) / 2;
          for (let c = 0; c < colSpans.length; c++) {
            const colCenter = (colSpans[c].start + colSpans[c].end) / 2;
            const dist = Math.abs(colCenter - chunkCenter);
            if (dist < minDist) {
              minDist = dist;
              bestCol = c;
            }
          }
        }

        const cellData = rowCells[bestCol];
        if (isNumeric(chunk.text)) {
          cellData.isRightAligned = true;
        }

        for (let i = 0; i < chunk.items.length; i++) {
          const item = chunk.items[i];
          const prefix = i > 0 || cellData.textRuns.length > 0 ? ' ' : '';
          cellData.textRuns.push(
            new TextRun({
              text: prefix + item.text,
              bold: isHeaderRow || item.isBold,
              italics: item.isItalic,
              size: Math.max(14, Math.min(32, Math.round(item.fontSize * 2))),
              font: detectFontFamily(item.fontName),
            })
          );
        }
      }

      builtRows.push({
        isHeader: isHeaderRow,
        cells: rowCells,
      });
    }

    if (builtRows.length === 0) return null;

    // Step 5: Convert builtRows into docx TableRow objects with 4-sided borders and cell padding
    const tableRows: TableRow[] = [];

    for (const rowData of builtRows) {
      const cells: TableCell[] = [];

      for (let c = 0; c < colSpans.length; c++) {
        const cellData = rowData.cells[c];
        const cellWidth = colWidthsDxa[c];

        const cellParagraph = new Paragraph({
          children: cellData.textRuns.length > 0 ? cellData.textRuns : [new TextRun({ text: '' })],
          alignment: cellData.isRightAligned && !rowData.isHeader ? AlignmentType.RIGHT : AlignmentType.LEFT,
          spacing: { before: 60, after: 60 },
        });

        cells.push(
          new TableCell({
            width: {
              size: cellWidth,
              type: WidthType.DXA,
            },
            children: [cellParagraph],
            shading: rowData.isHeader ? { fill: 'F1F5F9' } : undefined,
            margins: {
              top: 100, // 5 pt vertical padding
              bottom: 100,
              left: 140, // 7 pt horizontal padding
              right: 140,
            },
            borders: {
              top: {
                style: BorderStyle.SINGLE,
                size: 4,
                color: rowData.isHeader ? '64748B' : 'CBD5E1',
              },
              bottom: {
                style: BorderStyle.SINGLE,
                size: rowData.isHeader ? 8 : 4,
                color: rowData.isHeader ? '475569' : 'CBD5E1',
              },
              left: {
                style: BorderStyle.SINGLE,
                size: 4,
                color: 'E2E8F0',
              },
              right: {
                style: BorderStyle.SINGLE,
                size: 4,
                color: 'E2E8F0',
              },
            },
          })
        );
      }

      tableRows.push(
        new TableRow({
          children: cells,
          tableHeader: rowData.isHeader,
        })
      );
    }

    return new Table({
      columnWidths: colWidthsDxa,
      rows: tableRows,
    });
  } catch (err) {
    console.warn('Table construction error:', err);
    return null;
  }
}
