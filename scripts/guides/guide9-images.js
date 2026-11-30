export const guide9 = {
  slug: 'extracting-images-and-graphics-from-pdf-to-word',
  title: 'Extracting Images, Vector Graphics, and Charts from PDF to Word DOCX',
  metaTitle: 'Extract Images from PDF to Word DOCX Guide | PDFtoWordFree',
  description: 'Learn how raster images and vector graphics are extracted from PDF to Word. Master DrawingML, aspect ratio preservation, and DPI scaling.',
  category: 'Media & Graphics',
  readTime: '11 min read',
  publishDate: 'November 18, 2026',
  lastUpdated: 'November 28, 2026',
  author: {
    name: 'Merazul Khan',
    role: 'Lead Developer & Maintainer',
    avatar: '👨‍💻',
  },
  summary: 'Nothing looks worse in a converted Word document than a company logo squished like a pancake, a blurry chart, or a diagram floating right on top of your text. Here is an inside developer look at how PDF images work, how OpenXML DrawingML packages media, and how EMU math keeps every picture perfectly proportioned.',
  tableOfContents: [
    { id: 'the-image-frustration', title: 'The Problem: Why Images and Charts Get Distorted in Word' },
    { id: 'graphics-in-pdf-architecture', title: 'Raster XObjects vs. Vector Paths: Two Very Different Beasts' },
    { id: 'pdf-image-compression-filters', title: 'Decompressing Image Streams: JPEG, PNG, and FlateDecode' },
    { id: 'drawingml-openxml-packaging', title: 'How Word Stores Pictures: DrawingML and the word/media/ Folder' },
    { id: 'aspect-ratio-emu-calculations', title: 'The Magic of EMUs: Why Word Measures Images in 914,400ths of an Inch' },
    { id: 'inline-vs-floating-anchors', title: 'Inline Shapes vs. Floating Pictures: Keeping Text Flowing' },
    { id: 'practical-graphics-tips', title: '5 Practical Tips to Keep Document Graphics Razor Sharp' },
    { id: 'frequently-asked-questions', title: 'Frequently Asked Questions' }
  ],
  contentHtml: `
    <section id="the-image-frustration" class="guide-section">
      <h2>The Problem: Why Images and Charts Get Distorted in Word</h2>
      <p>Have you ever converted a presentation, research paper, or product brochure from PDF to Word, opened it up, and felt your heart sink?</p>
      <p>Your high-resolution company logo is squished horizontally like a pancake. An intricate sales chart is so blurry and pixelated that you can't read the axis labels. And worst of all, a product photo has attached itself as a floating object directly on top of your second paragraph, completely hiding your text.</p>
      <p>Handling images during document conversion seems simple on paper: <em>"Just take the picture from the PDF and put it in Word, right?"</em></p>
      <p>Under the hood, it is anything but simple. The PDF format and Microsoft Word handle media through completely different architectures. When I was building <strong>PDFtoWordFree.org</strong>, getting images to extract cleanly without stretching, bloat, or layout collisions was one of the most rewarding problems to solve.</p>
    </section>

    <section id="graphics-in-pdf-architecture" class="guide-section">
      <h2>Raster XObjects vs. Vector Paths: Two Very Different Beasts</h2>
      <p>Under the international PDF standard (<strong>ISO 32000</strong>), visual elements fall into two completely separate categories:</p>

      <h3>1. Raster Images (Image XObjects)</h3>
      <p>These are grid-based pixel images—photographs, scanned screenshots, and rendered graphics. In a PDF, these are stored in an <strong>XObject dictionary</strong> (External Object). The PDF doesn't store them directly on the page; it keeps the raw image bytes in a separate stream and places them on the page using a transformation matrix that defines scale, rotation, and position.</p>

      <h3>2. Vector Drawings (Lines and Shapes)</h3>
      <p>These are geometric illustrations like bar graphs, flowcharts, arrows, and icons. Instead of pixels, they are drawn using mathematical PostScript instructions: <code>m</code> (moveto), <code>l</code> (lineto), and <code>c</code> (curveto for bezier arcs). If a converter doesn't know how to handle vector graphics, it either deletes them completely or takes an ugly low-res snapshot of them.</p>
    </section>

    <section id="pdf-image-compression-filters" class="guide-section">
      <h2>Decompressing Image Streams: JPEG, PNG, and FlateDecode</h2>
      <p>Inside a PDF, images are compressed using different binary filters to keep the document size manageable:</p>
      <ul>
        <li><strong>/DCTDecode:</strong> This is standard JPEG compression. If a photographer inserted a camera shot into a PDF, the raw stream is a valid JPEG file starting with the byte marker <code>0xFFD8</code>. We extract these bytes directly into a clean <code>.jpeg</code> file without re-compressing them, avoiding quality loss.</li>
        <li><strong>/FlateDecode:</strong> This uses ZLIB Deflate compression, commonly used for screenshots, diagrams, and logos with crisp lines and flat colors. We decompress the raw pixel channels (RGB or RGBA) in browser memory and pack them into a lossless <code>.png</code> file.</li>
        <li><strong>/JPXDecode:</strong> Modern JPEG 2000 compression used for high-end technical publications and archival scans.</li>
      </ul>
      <p>By extracting images in their native formats without lossy re-encoding, our engine preserves 100% of the original photo clarity.</p>

      <h3>What About Transparent Logos and Soft Masks (/SMask)?</h3>
      <p>One sneaky bug that trips up basic PDF image extractors is transparency. In a PDF, a PNG logo with a transparent background isn't stored as a single RGBA file. Instead, the PDF splits it into two separate streams: an RGB color image and a separate grayscale <strong>Soft Mask</strong> (<code>/SMask</code>) that defines which pixels are transparent. If a converter ignores the <code>/SMask</code> stream, your transparent company logo shows up in Word with an ugly solid black rectangle behind it! Our browser extractor merges the RGB stream and the Soft Mask stream back into a true 32-bit RGBA PNG before packing it into Word.</p>
    </section>

    <section id="drawingml-openxml-packaging" class="guide-section">
      <h2>How Word Stores Pictures: DrawingML and the word/media/ Folder</h2>
      <p>Microsoft Word documents (<strong>.docx</strong>) are actually ZIP archives containing structured folders and XML files. When an image is added to a Word document, it doesn't get pasted directly inside the text file. Word uses an architecture called <strong>DrawingML</strong>:</p>
      <ol>
        <li><strong>Physical Media Storage:</strong> The image binary (e.g., <code>image1.png</code>) is saved inside a dedicated folder in the ZIP archive: <code>word/media/image1.png</code>.</li>
        <li><strong>Relationship Mapping:</strong> A relationship file (<code>word/_rels/document.xml.rels</code>) assigns that file a unique relationship ID (e.g., <code>rId7</code>).</li>
        <li><strong>DrawingML XML Reference:</strong> Inside <code>word/document.xml</code>, where the picture belongs in the text, Word places a <code>&lt;w:drawing&gt;</code> block referencing <code>rId7</code>.</li>
      </ol>
      <p>When you use PDFtoWordFree, our client-side ZIP engine assembles this exact three-part OpenXML structure entirely in browser RAM, ensuring that Microsoft Word on Windows, Mac, iPad, and mobile recognizes every image instantly.</p>
    </section>

    <section id="aspect-ratio-emu-calculations" class="guide-section">
      <h2>The Magic of EMUs: Why Word Measures Images in 914,400ths of an Inch</h2>
      <p>Here is an engineering detail that blows people's minds: <strong>why do Word images ever get stretched?</strong></p>
      <p>In Microsoft Word OpenXML, image widths and heights are not measured in pixels, points, or millimeters. They are measured in <strong>English Metric Units (EMUs)</strong>. There are exactly <strong>914,400 EMUs in one inch</strong> (and 360,000 EMUs in one centimeter).</p>
      <p>Why did Microsoft invent EMUs? Because 914,400 is an ingenious mathematical constant that divides evenly by both standard English units (72 points/inch, 1/1440 twips) and metric units (millimeters and centimeters). It completely eliminates floating-point rounding errors when documents are shared across international software.</p>
      <p>When cheap conversion scripts convert an image, they often divide pixels by an arbitrary scale factor. If they calculate 400 pixels as 3 inches instead of 3.125 inches, the aspect ratio is thrown off, and your picture looks stretched or squashed. Our engine calculates exact aspect ratios down to the single EMU, ensuring that your company logo and charts maintain their exact original proportions.</p>
    </section>

    <section id="inline-vs-floating-anchors" class="guide-section">
      <h2>Inline Shapes vs. Floating Pictures: Keeping Text Flowing</h2>
      <p>In Microsoft Word, there are two ways an image can sit on a page:</p>
      <ul>
        <li><strong>Inline Shapes (<code>&lt;wp:inline&gt;</code>):</strong> The image is treated like a large character within a paragraph. When you type text above it, the image shifts down naturally. It cannot accidentally cover up text or jump behind a table.</li>
        <li><strong>Floating Anchored Shapes (<code>&lt;wp:anchor&gt;</code>):</strong> The image is anchored to an absolute coordinate on the page with text-wrap settings (Square, Tight, Behind Text, In Front of Text).</li>
      </ul>
      <p>In PDFtoWordFree, we default to <strong>inline pictures</strong> for charts, illustrations, and figures. This guarantees that when you edit sentences or delete a paragraph, your images flow naturally down the page rather than getting stuck floating in awkward margins.</p>
    </section>

    <section id="practical-graphics-tips" class="guide-section">
      <h2>5 Practical Tips to Keep Document Graphics Razor Sharp</h2>
      <p>If you want pristine graphics in your converted Word documents, follow these 5 tips:</p>
      <ol>
        <li><strong>Avoid Repeated JPEG Compression:</strong> If you are creating a PDF in Canva or Word, export photos at High or Maximum quality. Re-compressing already-compressed JPEGs creates noticeable noise artifacts.</li>
        <li><strong>Use PNG for Logos and Diagrams:</strong> For charts, line drawings, and company logos, always use PNG format. PNG uses lossless compression, keeping fine text and crisp borders perfectly sharp.</li>
        <li><strong>Maintain Inline Layouts in Word:</strong> When editing in Word, keep images set to "In Line with Text" whenever possible. This prevents unexpected image jumps when you modify text.</li>
        <li><strong>Check Embedded DPI:</strong> Images intended for printing look best at 300 DPI, while images intended for screen viewing are crisp at 150 to 200 DPI.</li>
        <li><strong>Use PDFtoWordFree:</strong> Our engine extracts images losslessly and calculates exact EMU dimensions, keeping your graphics crisp and perfectly proportioned.</li>
      </ol>
    </section>

    <section id="frequently-asked-questions" class="guide-section">
      <h2>Frequently Asked Questions</h2>
      <div class="faq-item">
        <h3>Why do images get stretched in other PDF converters?</h3>
        <p>Because they make rounding errors when converting between PDF coordinate points and Word's English Metric Units (EMUs). PDFtoWordFree calculates precise EMU dimensions to preserve exact aspect ratios.</p>
      </div>
      <div class="faq-item">
        <h3>Can I extract and save an individual image from the converted Word file?</h3>
        <p>Yes! In Microsoft Word, you can right-click any image and select "Save as Picture..." to save the original high-resolution PNG or JPEG file directly to your computer.</p>
      </div>
      <div class="faq-item">
        <h3>Does converting compress or degrade the quality of my photos?</h3>
        <p>No. Our engine extracts embedded JPEG and PNG image streams directly from the PDF byte stream without lossy re-encoding, preserving 100% of the original image quality.</p>
      </div>
      <div class="faq-item">
        <h3>Why do images sometimes cover up text in Word?</h3>
        <p>This happens when images are inserted as floating anchored objects set to "In Front of Text." PDFtoWordFree uses inline shapes so that images flow naturally within paragraphs and never obscure text.</p>
      </div>
    </section>
  `
};
