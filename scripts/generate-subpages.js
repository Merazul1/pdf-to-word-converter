import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GUIDES } from './guidesContent.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found! Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf8');

const subpages = [
  {
    dir: 'pdf-to-word-no-sign-up',
    faqs: [
      {
        q: 'How do I convert PDF to Word without signing up or creating an account?',
        a: 'Simply select or drag your PDF file into the converter box on PDFtoWordFree.org. Your file is converted instantly to DOCX in your browser with zero registration, no email address, and no password.'
      },
      {
        q: 'Is the conversion really 100% free without a trial period?',
        a: 'Yes. PDFtoWordFree.org has no hidden subscription fees, no credit card requirements, and no 7-day free trial traps.'
      },
      {
        q: 'Are my confidential documents safe when converting without an account?',
        a: 'Yes, your files never leave your device. All PDF parsing and Word generation happen client-side in your local browser memory, ensuring complete privacy.'
      }
    ],
    title: 'PDF to Word No Sign Up - Free & No Email | PDFtoWordFree',
    metaTitle: 'PDF to Word No Sign Up - Free & No Email | PDFtoWordFree',
    description: 'Convert PDF to Word online with no sign up, no email, and no account required. Free instant in-browser DOCX conversion with 100% privacy.',
    canonical: 'https://www.pdftowordfree.org/pdf-to-word-no-sign-up',
    badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #ecfdf5; border: 1px solid #a7f3d0; color: #047857; font-size: 13px; font-weight: 600; margin-bottom: 20px;">✨ 100% Free • No Sign Up • No Email Required • Instant DOCX</div>',
    h1: 'PDF to Word converter free, <span style="color: #059669;">no sign up</span>',
    intro: 'Convert any PDF into editable Microsoft Word (DOCX) format with no sign up, no email address, and no account required. 100% free and private in-browser conversion.',
    articleTitle: 'Why I Built a 100% Free PDF to Word Converter With Zero Sign-Up',
    articleHtml: `
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">The Bait-and-Switch Paywall Problem</h3>
        <p style="margin-bottom: 12px;">We have all been trapped by the same annoying trick: you search for a free PDF converter, upload your resume or lease, wait 30 seconds for a progress bar, and right when you click Download, a popup demands your email address, a password, or a 7-day "free trial" credit card.</p>
        <p>I built <strong>PDFtoWordFree.org</strong> to be the exact opposite. There is no account system, no email verification wall, and no credit card form. You drop your PDF in, convert it to DOCX, and get back to your work.</p>
      </section>
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">How We Can Offer This Free Without Sign Up</h3>
        <p style="margin-bottom: 12px;">Most converter websites force you to create an account because they pay expensive cloud server bills every time someone uploads a file. To cover those server costs, they throttle free users and push paid subscriptions.</p>
        <p>Because our converter runs 100% inside your own browser using JavaScript and Web Workers, your computer or phone does the work locally. There is zero file upload bandwidth and zero server queue—which lets us keep the tool free, anonymous, and unlimited.</p>
      </section>
    `
  },
  {
    dir: 'pdf-to-word-without-changing-format',
    title: 'PDF to Word Without Changing Format | PDFtoWordFree',
    metaTitle: 'PDF to Word Without Changing Format | PDFtoWordFree',
    description: 'Convert PDF to Word free online without changing format. Reconstructs tables, font styles, and margins with 100% in-browser privacy. Try it now.',
    canonical: 'https://www.pdftowordfree.org/pdf-to-word-without-changing-format',
    badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 13px; font-weight: 600; margin-bottom: 20px;">✨ 100% Free • Precise Formatting • Layout &amp; Table Preservation</div>',
    h1: 'Convert PDF to Word <span style="color: #2563eb;">Without Changing Format</span>',
    intro: 'Preserve exact typography, multi-column tables, line baselines, bullet points, and page margins when converting PDF to Word (DOCX).',
    articleTitle: 'How We Keep Layouts, Tables & Margins Intact Without Floating Boxes',
    articleHtml: `
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Why Most Converters Break When You Start Typing</h3>
        <p style="margin-bottom: 12px;">A PDF does not store paragraphs—it stores raw X/Y ink coordinates on a fixed page. Cheap converters take the lazy shortcut of wrapping every line into a draggable floating text box. It looks okay until you press Backspace, and then the whole page collides.</p>
        <p>When I built PDFtoWordFree, I made a strict rule: no floating boxes for body text. Our engine groups characters by horizontal baseline, measures word spacing, and writes true Microsoft Word paragraphs (<code>&lt;w:p&gt;</code>) and native tables (<code>&lt;w:tbl&gt;</code>) that reflow naturally as you edit.</p>
      </section>
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Quick Tips for Cleanest Results</h3>
        <ul style="margin-left: 20px; line-height: 1.8;">
          <li>Use native digital PDFs exported from Word, Docs, or InDesign whenever possible instead of blurry phone photos.</li>
          <li>Standard fonts like Arial, Calibri, and Times New Roman map cleanly without fallback shifts.</li>
          <li>Tables are built with percentage widths so columns do not clip if you switch between A4 and US Letter paper.</li>
        </ul>
      </section>
    `
  },
  {
    dir: 'convert-locked-pdf-to-word',
    title: 'Convert Locked PDF to Word - Password | PDFtoWordFree',
    metaTitle: 'Convert Locked PDF to Word - Password | PDFtoWordFree',
    description: 'Convert locked or password-protected PDF to Word DOCX free online. In-browser client-side decryption with zero server uploads and 100% confidentiality.',
    canonical: 'https://www.pdftowordfree.org/convert-locked-pdf-to-word',
    badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #fffbeb; border: 1px solid #fde68a; color: #b45309; font-size: 13px; font-weight: 600; margin-bottom: 20px;">✨ 100% Free • Password Decryption • Client-Side Security</div>',
    h1: 'Convert <span style="color: #f59e0b;">Locked PDF</span> to <span style="color: #2563eb;">Word Online</span>',
    intro: 'Decrypt password-protected or restricted PDF documents and export editable Word (DOCX) files with 100% in-browser confidentiality.',
    articleTitle: 'Decrypting Password-Protected PDFs Safely in Your Browser',
    articleHtml: `
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Never Type Your Bank Password into a Cloud Converter</h3>
        <p style="margin-bottom: 12px;">If you upload a locked tax return or Chase bank statement to a normal website, you are handing a stranger's server both the private document and the secret password to unlock it. That is a huge security risk.</p>
        <p>PDFtoWordFree keeps decryption 100% local. When you enter your password, our client-side PDF.js parser unlocks the AES stream directly inside your browser's RAM. Neither your password nor your document ever touches the internet. <em>Honest note: we do not crack forgotten AES-256 passwords—you must know the authorized password to open the file.</em></p>
      </section>
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Supported Locks &amp; Permissions</h3>
        <p>Our local parser handles 40-bit RC4, 128-bit RC4, 128-bit AES, and 256-bit AES encryption (ISO 32000-1 and 32000-2). Once unlocked and converted, copy, print, and edit restrictions are removed in the fresh DOCX file.</p>
      </section>
    `
  },
  {
    dir: 'pdf-to-docx',
    title: 'Convert PDF to DOCX Free - No Sign Up | PDFtoWordFree',
    metaTitle: 'Convert PDF to DOCX Free - No Sign Up | PDFtoWordFree',
    description: 'Convert PDF to DOCX free online with no sign up. Fast, high accuracy layout preservation, 100% in-browser privacy with zero server uploads.',
    canonical: 'https://www.pdftowordfree.org/pdf-to-docx',
    badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 13px; font-weight: 600; margin-bottom: 20px;">✨ 100% Free • Native DOCX Export • ISO/IEC 29500 Standard</div>',
    h1: 'Convert <span style="color: #ef4444;">PDF</span> to <span style="color: #2563eb;">DOCX Online</span> Free',
    intro: 'Transform any PDF document into standard Microsoft Word Office OpenXML (.docx) format with high accuracy and 100% client-side privacy.',
    articleTitle: 'Why Modern .DOCX Files Beat Legacy .DOC Every Time',
    articleHtml: `
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Built for Word, Google Docs, and Apple Pages</h3>
        <p style="margin-bottom: 12px;">A modern <code>.docx</code> file is actually a lightweight ZIP archive packed with clean XML files under the ISO/IEC 29500 standard. Unlike old binary <code>.doc</code> files that easily corrupt or break across different computers, DOCX opens cleanly in Microsoft Word, Google Docs, Apple Pages, and LibreOffice.</p>
        <p>PDFtoWordFree builds the OpenXML tree (<code>document.xml</code>, <code>styles.xml</code>, and <code>numbering.xml</code>) right inside your browser's memory so you get a clean, standard Word file with zero server uploads.</p>
      </section>
    `
  },
  {
    dir: 'scanned-pdf-to-word',
    faqs: [
      {
        q: 'How do I convert a scanned PDF to Word for free with OCR?',
        a: 'Upload or drag your scanned PDF into the free converter on PDFtoWordFree.org. The client-side OCR engine recognizes text and generates an editable Word (DOCX) file without signing up.'
      },
      {
        q: 'Can I convert scanned paper documents and photos without signing up or email?',
        a: 'Yes. PDFtoWordFree requires zero registration, no email address, and no account. All conversions run directly in your web browser with 100% privacy.'
      },
      {
        q: 'Is there a trial limit or paywall for OCR conversions?',
        a: 'No. The OCR tool is 100% free forever with no 7-day trial limits, no credit card requirements, and no file quantity caps.'
      }
    ],
    title: 'Scanned PDF to Word - Free OCR Converter | PDFtoWordFree',
    metaTitle: 'Scanned PDF to Word - Free OCR Converter | PDFtoWordFree',
    description: 'Convert scanned PDF to Word DOCX free online with real client-side OCR. Extract selectable text from scanned papers and images with zero uploads.',
    canonical: 'https://www.pdftowordfree.org/scanned-pdf-to-word',
    badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #faf5ff; border: 1px solid #e9d5ff; color: #7e22ce; font-size: 13px; font-weight: 600; margin-bottom: 20px;">✨ 100% Free • OCR Technology • Paper Scans to Word • No Account</div>',
    h1: 'Scanned PDF to Word <span style="color: #9333ea;">with OCR</span>',
    intro: 'Extract selectable, editable text, headings, and tabular data from scanned paper documents, receipts, contracts, and image-based PDFs with in-browser OCR.',
    articleTitle: 'How Client-Side OCR Extracts Real Text from Scanned Paper PDFs',
    articleHtml: `
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Why Normal Converters Turn Scans into Blank Pages</h3>
        <p style="margin-bottom: 12px;">When you scan a paper receipt or contract on an office copier, the PDF does not actually store letters—it stores a flat photograph wrapped inside a PDF container. Regular converters look for text streams, find nothing, and spit out a blank Word document.</p>
        <p>Our <a href="/scanned-pdf-to-word">Scanned PDF to Word</a> tool runs <strong>Tesseract.js</strong> Optical Character Recognition (OCR) directly inside a background Web Worker in your browser. It renders the page onto an offscreen canvas at high resolution and reads the pixel shapes into real, editable Unicode text. For best accuracy, scan at 300 DPI with good contrast and straight alignment.</p>
      </section>
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Private OCR: No Email, No Sign Up, No Cloud Uploads</h3>
        <ul style="margin-left: 20px; line-height: 1.8;">
          <li><strong>No Email Required:</strong> Extract text from scanned PDFs without handing over your inbox for marketing spam.</li>
          <li><strong>100% Free Forever:</strong> No 7-day trial traps, no credit card forms, and no artificial daily caps.</li>
          <li><strong>Local Browser Privacy:</strong> Your scanned contracts, tax receipts, and IDs stay strictly inside your device's RAM.</li>
        </ul>
      </section>
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Frequently Asked Questions (OCR PDF to Word)</h3>
        <div style="space-y: 12px;">
          <div style="margin-bottom: 12px;">
            <strong>How do I convert a scanned PDF to Word for free?</strong>
            <p style="margin-top: 4px;">Drag and drop your scanned PDF into the upload area above. Our in-browser parser identifies character glyphs and generates a clean, editable Microsoft Word (.docx) document instantly.</p>
          </div>
          <div style="margin-bottom: 12px;">
            <strong>Can I convert paper documents, receipts, and photos?</strong>
            <p style="margin-top: 4px;">Yes. Our OCR extraction engine recognizes scanned paper documents, smartphone photos of invoices, receipts, and multi-column tables.</p>
          </div>
          <div>
            <strong>Is there a limit on conversions or pages?</strong>
            <p style="margin-top: 4px;">No. You can convert unlimited scanned documents and pages with 100% privacy and zero cost.</p>
          </div>
        </div>
      </section>
    `
  },
  {
    dir: 'es/convertir-pdf-a-word',
    lang: 'es',
    faqs: [
      {
        q: '¿Cómo convertir PDF a Word gratis sin registro?',
        a: 'Arrastra tu archivo PDF al conversor en PDFtoWordFree.org. El archivo se procesa directamente en tu navegador sin necesidad de crear cuenta, sin registrarte y sin introducir tu correo electrónico.'
      },
      {
        q: '¿Es seguro convertir documentos PDF confidenciales aquí?',
        a: 'Sí, totalmente seguro. PDFtoWordFree procesa tus archivos directamente en tu navegador mediante JavaScript y HTML5 Canvas, lo que significa que tus archivos nunca se suben a ningún servidor externo. Todo ocurre en la memoria local de tu dispositivo.'
      },
      {
        q: '¿Conserva el formato original, tablas y fuentes?',
        a: 'Sí. Nuestro motor reconstruye la jerarquía visual de fuentes, tablas de varias columnas, márgenes y alineaciones exactas en formato editable de Microsoft Word (.docx).'
      }
    ],
    title: 'Convertir PDF a Word Gratis - Sin Registro | PDFtoWord',
    metaTitle: 'Convertir PDF a Word Gratis - Sin Registro | PDFtoWord',
    description: 'Convierte PDF a Word DOCX gratis online sin registro ni email. Conversión 100% privada en tu navegador que preserva tablas y formatos al instante.',
    canonical: 'https://www.pdftowordfree.org/es/convertir-pdf-a-word',
    badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 13px; font-weight: 600; margin-bottom: 20px;">✨ 100% Gratis • Sin Registro • Sin Correo • Conversión Privada</div>',
    h1: 'Convertir <span style="color: #ef4444;">PDF</span> a <span style="color: #2563eb;">Word Gratis (Sin Registro)</span>',
    intro: 'Convierte tus documentos PDF a archivos Word editables (DOCX) en segundos con total privacidad en el navegador. Sin registro ni límites.',
    articleTitle: 'Conversor de PDF a Word 100% Gratuito y Privado en tu Navegador',
    articleHtml: `
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">¿Por qué elegir PDFtoWordFree.org?</h3>
        <p style="margin-bottom: 12px;">A diferencia de otros conversores en línea que suben tus archivos personales a servidores en la nube desconocidos, PDFtoWordFree opera completamente en tu navegador. Tus contratos, declaraciones y tareas nunca salen de tu ordenador o teléfono.</p>
        <p>Sin cuentas, sin correos electrónicos y sin marcas de agua. Obtén un archivo Microsoft Word (.docx) perfectamente editable conservando fuentes, tablas y encabezados originales.</p>
      </section>
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Ventajas clave: Sin Registro, Sin Correo y 100% Privado</h3>
        <ul style="margin-left: 20px; line-height: 1.8;">
          <li><strong>Sin Registro ni Cuentas:</strong> No necesitas registrarte ni iniciar sesión. Convierte tus archivos al instante.</li>
          <li><strong>Cero Correos Electrónicos:</strong> No solicitamos tu email ni te enviamos publicidad no deseada.</li>
          <li><strong>Privacidad Total en el Navegador:</strong> Todos los documentos se procesan en la memoria local de tu dispositivo.</li>
          <li><strong>Descarga Inmediata en DOCX:</strong> Obtén tu archivo editable de Microsoft Word sin demoras ni colas de espera.</li>
        </ul>
      </section>
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Preguntas Frecuentes (FAQ)</h3>
        <div style="space-y: 12px;">
          <div style="margin-bottom: 12px;">
            <strong>¿Cómo convertir PDF a Word gratis sin registro?</strong>
            <p style="margin-top: 4px;">Arrastra tu archivo PDF al área de conversión superior. El motor local generará tu archivo DOCX editable al instante sin pedirte registrarte ni dar tu correo.</p>
          </div>
          <div style="margin-bottom: 12px;">
            <strong>¿Se conservan las tablas y el diseño del documento?</strong>
            <p style="margin-top: 4px;">Sí, nuestro motor reconstruye las columnas, celdas de tablas, fuentes y sangrías exactamente como en el PDF original.</p>
          </div>
          <div>
            <strong>¿Hay límite de páginas o descargas?</strong>
            <p style="margin-top: 4px;">No, puedes convertir tantos documentos como desees de forma completamente gratuita e ilimitada.</p>
          </div>
        </div>
      </section>
    `
  },
  {
    dir: 'privacy-policy',
    title: 'Privacy Policy - Client-Side Security | PDFtoWordFree',
    metaTitle: 'Privacy Policy - Client-Side Security | PDFtoWordFree',
    description: 'Read the PDFtoWordFree privacy policy. Learn about our zero-server client-side conversion architecture, cookie usage, AdSense, and GDPR compliance.',
    canonical: 'https://www.pdftowordfree.org/privacy-policy',
    badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 13px; font-weight: 600; margin-bottom: 20px;">🔒 100% Client-Side Privacy Guarantee</div>',
    h1: 'Privacy Policy &bull; <span style="color: #2563eb;">PDFtoWordFree</span>',
    intro: 'Our zero-server document privacy guarantee. Learn how client-side in-browser conversion protects your confidential data, alongside our Google AdSense and cookie disclosures.',
    articleTitle: 'Comprehensive Privacy Policy &amp; Advertising Transparency',
    articleHtml: `
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">1. Zero-Server Privacy Guarantee</h3>
        <p style="margin-bottom: 12px;">At PDFtoWordFree.org, your files are never uploaded to any remote server. All parsing, text extraction, and Word document generation happen strictly in your device's browser memory.</p>
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">2. Google AdSense &amp; Third-Party Cookies</h3>
        <p style="margin-bottom: 12px;">We use Google AdSense to serve ads. Google may use cookies to serve personalized ads based on prior visits. Users may opt out at <a href="https://adssettings.google.com/">Google Ads Settings</a> or <a href="https://www.aboutads.info/choices/">aboutads.info</a>.</p>
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">3. GDPR &amp; CCPA Compliance</h3>
        <p>Because we do not store, collect, or transmit personal document data, your data privacy rights are strictly safeguarded under international regulations.</p>
      </section>
    `
  },
  {
    dir: 'terms-of-service',
    title: 'Terms of Service - Free Document Tools | PDFtoWordFree',
    metaTitle: 'Terms of Service - Free Document Tools | PDFtoWordFree',
    description: 'Review the PDFtoWordFree terms of service. Understand user rights, document ownership, acceptable usage, and privacy protections for our free tools.',
    canonical: 'https://www.pdftowordfree.org/terms-of-service',
    badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 13px; font-weight: 600; margin-bottom: 20px;">📄 User Agreement &amp; Acceptable Use</div>',
    h1: 'Terms of Service &bull; <span style="color: #2563eb;">PDFtoWordFree</span>',
    intro: 'User agreement, document copyright ownership, acceptable usage, and disclaimers for pdftowordfree.org free online document tools.',
    articleTitle: 'Terms of Service &amp; Usage Agreement',
    articleHtml: `
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">1. Service Description &amp; Document Ownership</h3>
        <p style="margin-bottom: 12px;">PDFtoWordFree provides free in-browser document conversion tools. You retain 100% intellectual property rights and full ownership over all documents processed using our service.</p>
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">2. Acceptable Use</h3>
        <p>You agree not to use our service for any unlawful purposes or to infringe on copyright or intellectual property rights of third parties.</p>
      </section>
    `
  },
  {
    dir: 'about-us',
    title: 'About Us - Free Private Document Tools | PDFtoWordFree',
    metaTitle: 'About Us - Free Private Document Tools | PDFtoWordFree',
    description: 'Learn about PDFtoWordFree, our mission to democratize free document conversion, our 100% client-side technology, and our team commitments in India.',
    canonical: 'https://www.pdftowordfree.org/about-us',
    badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 13px; font-weight: 600; margin-bottom: 20px;">ℹ️ About Our Platform &amp; Mission</div>',
    h1: 'About <span style="color: #2563eb;">PDFtoWordFree</span>',
    intro: 'Empowering individuals, students, and businesses worldwide with private, fast, and 100% free document conversion tools without subscriptions or server uploads.',
    articleTitle: 'Why I Built PDFtoWordFree.org',
    articleHtml: `
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Built by Merazul Khan in India</h3>
        <p style="margin-bottom: 12px;">Hi, I'm Merazul Khan, the developer behind <strong>PDFtoWordFree.org</strong>. I started building this tool after getting fed up with "free" PDF converters that either ruined two-column resumes with floating text boxes, demanded an email address before letting me download my own file, or uploaded sensitive bank statements to unknown remote servers.</p>
        <p>Instead of paying for cloud servers to process your documents, I engineered a 100% client-side converter using JavaScript, PDF.js, Tesseract.js, and Web Workers. Your browser does the work in local RAM—meaning your files never leave your computer or phone, and the tool stays free without paywalls.</p>
      </section>
    `
  },
  {
    dir: 'contact',
    title: 'Contact Us - Engineering & Support Desk | PDFtoWordFree',
    metaTitle: 'Contact Us - Engineering & Support Desk | PDFtoWordFree',
    description: 'Get in touch with the PDFtoWordFree team. Reach out for technical support, bug reports, feature requests, or partnership inquiries. We reply within 48h.',
    canonical: 'https://www.pdftowordfree.org/contact',
    badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 13px; font-weight: 600; margin-bottom: 20px;">✉️ Engineering &amp; User Support Desk</div>',
    h1: 'Contact <span style="color: #2563eb;">PDFtoWordFree Team</span>',
    intro: 'Have questions, formatting feedback, or need help with a complex document? Reach out to our engineering and support desk directly.',
    articleTitle: 'Get in Touch with Merazul Khan',
    articleHtml: `
      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Direct Developer Support</h3>
        <p style="margin-bottom: 12px;">Found a PDF layout that didn't convert cleanly, spotted a table alignment bug, or have a feature suggestion? Email me directly at <strong><a href="mailto:support@pdftowordfree.org">support@pdftowordfree.org</a></strong>.</p>
        <p>I personally read and reply to bug reports, formatting feedback, and partnership inquiries from India within 24 to 48 business hours.</p>
      </section>
    `
  },
  // Guides Hub Index Page
  {
    dir: 'guides',
    title: 'Document Conversion Guides - Tutorials | PDFtoWordFree',
    metaTitle: 'Document Conversion Guides - Tutorials | PDFtoWordFree',
    description: 'Explore authoritative technical guides, typography preservation tutorials, security research, and practical walkthroughs by the PDFtoWordFree team.',
    canonical: 'https://www.pdftowordfree.org/guides',
    badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 13px; font-weight: 600; margin-bottom: 20px;">📚 Technical Knowledge Base • Engineering Guides</div>',
    h1: 'PDF &amp; Document Conversion <span style="color: #2563eb;">Knowledge Guides</span>',
    intro: 'In-depth technical guides, formatting tutorials, security research, and practical walkthroughs published by the PDFtoWordFree engineering desk.',
    articleTitle: 'Authoritative Document Knowledge Base &amp; Technical Library',
    articleHtml: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-bottom: 32px;">
        ${GUIDES.map(g => `
          <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px;">
            <span style="font-size: 11px; font-weight: 700; color: #2563eb; background: #eff6ff; padding: 2px 8px; border-radius: 9999px;">${g.category} &bull; ${g.readTime}</span>
            <h4 style="font-size: 17px; font-weight: 700; color: #0f172a; margin: 10px 0 8px;"><a href="/guides/${g.slug}" style="color: #0f172a; text-decoration: none;">${g.title}</a></h4>
            <p style="font-size: 13px; color: #64748b; line-height: 1.6; margin-bottom: 12px;">${g.intro}</p>
            <a href="/guides/${g.slug}" style="font-size: 13px; font-weight: 700; color: #2563eb; text-decoration: underline;">Read Technical Guide &rarr;</a>
          </div>
        `).join('')}
      </div>
    `
  },
  // 10 Dedicated In-Depth Technical Guide Articles
  ...GUIDES.map(g => {
    const related = GUIDES.filter(item => item.slug !== g.slug)
      .sort((a, b) => (a.category === g.category ? -1 : 1))
      .slice(0, 3);
    return {
      dir: `guides/${g.slug}`,
      title: g.metaTitle,
      metaTitle: g.metaTitle,
      description: g.description,
      canonical: `https://www.pdftowordfree.org/guides/${g.slug}`,
      badge: '<div id="hero-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 13px; font-weight: 600; margin-bottom: 20px;">📖 In-Depth Technical Guide • PDFtoWordFree</div>',
      h1: g.title,
      intro: g.intro,
      articleTitle: `${g.title} &bull; Technical Publication`,
      articleHtml: `
        <div style="margin-bottom: 24px; padding: 12px 16px; background: #f1f5f9; border-radius: 12px; font-size: 13px; color: #475569;">
          <strong>Category:</strong> ${g.category} &bull; <strong>Reading Time:</strong> ${g.readTime} &bull; <strong>Updated:</strong> ${g.lastUpdated} &bull; <strong>Author:</strong> Merazul Khan, Lead Developer &amp; Maintainer
        </div>
        <div style="line-height: 1.8; font-size: 15px;">
          ${g.htmlContent}
        </div>
        <div style="margin-top: 32px; padding: 20px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 16px;">
          <h4 style="font-size: 16px; font-weight: 700; color: #1e3a8a; margin-bottom: 8px;">Try the In-Browser Converter</h4>
          <p style="font-size: 13px; color: #1e40af; margin-bottom: 12px;">Put this guide into practice with our 100% free, private in-browser document converter.</p>
          <a href="/" style="display: inline-block; padding: 10px 20px; background: #2563eb; color: #ffffff; font-weight: 700; border-radius: 10px; text-decoration: none; font-size: 13px;">Convert PDF to Word Free</a>
        </div>
        <section style="margin-top: 40px; padding-top: 24px; border-top: 1px solid #e2e8f0;">
          <h3 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 16px;">Related Technical Guides &amp; Deep-Dives</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px;">
            ${related.map(rg => `
              <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px;">
                <span style="font-size: 11px; font-weight: 700; color: #2563eb; background: #eff6ff; padding: 2px 8px; border-radius: 9999px;">${rg.category} &bull; ${rg.readTime}</span>
                <h4 style="font-size: 15px; font-weight: 700; color: #0f172a; margin: 8px 0 6px;"><a href="/guides/${rg.slug}" style="color: #0f172a; text-decoration: none;">${rg.title}</a></h4>
                <p style="font-size: 12px; color: #64748b; line-height: 1.5; margin-bottom: 10px;">${rg.intro}</p>
                <a href="/guides/${rg.slug}" style="font-size: 12px; font-weight: 700; color: #2563eb; text-decoration: underline;">Read Technical Guide &rarr;</a>
              </div>
            `).join('')}
          </div>
        </section>
      `
    };
  })
];

for (const page of subpages) {
  const targetDir = path.join(distDir, page.dir);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  let html = baseHtml;

  // Replace lang if specified
  if (page.lang) {
    html = html.replace(/<html lang="en">/i, `<html lang="${page.lang}">`);
  }

  // Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${page.title}</title>`);
  html = html.replace(/<meta name="title" content=".*?" \/>/i, `<meta name="title" content="${page.metaTitle}" />`);
  html = html.replace(/<meta property="og:title" content=".*?" \/>/i, `<meta property="og:title" content="${page.metaTitle}" />`);
  html = html.replace(/<meta property="twitter:title" content=".*?" \/>/i, `<meta property="twitter:title" content="${page.metaTitle}" />`);

  // Replace Description
  html = html.replace(/<meta name="description" content=".*?" \/>/i, `<meta name="description" content="${page.description}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/i, `<meta property="og:description" content="${page.description}" />`);
  html = html.replace(/<meta property="twitter:description" content=".*?" \/>/i, `<meta property="twitter:description" content="${page.description}" />`);

  // Replace Canonical & URL
  html = html.replace(/<link rel="canonical" href=".*?" \/>/i, `<link rel="canonical" href="${page.canonical}" />`);
  html = html.replace(/<meta property="og:url" content=".*?" \/>/i, `<meta property="og:url" content="${page.canonical}" />`);
  html = html.replace(/<meta property="twitter:url" content=".*?" \/>/i, `<meta property="twitter:url" content="${page.canonical}" />`);

  // Replace Hero Badge
  if (page.badge) {
    html = html.replace(/<div id="hero-badge"[\s\S]*?<\/div>/i, page.badge);
  }

  // Replace Hreflang Tags: ensure exact self-reference on every page
  if (page.lang === 'es') {
    const esHreflang = `<!-- Hreflang Tags for Multi-Language SEO -->
    <link rel="alternate" hreflang="es" href="https://www.pdftowordfree.org/es/convertir-pdf-a-word" />
    <link rel="alternate" hreflang="en" href="https://www.pdftowordfree.org/" />
    <link rel="alternate" hreflang="x-default" href="https://www.pdftowordfree.org/" />`;
    html = html.replace(/<!-- Hreflang Tags for Multi-Language SEO -->[\s\S]*?<link rel="alternate" hreflang="x-default"[^>]*\/>/i, esHreflang);
  } else {
    const enHreflang = `<!-- Hreflang Tags for Multi-Language SEO -->
    <link rel="alternate" hreflang="en" href="${page.canonical}" />
    <link rel="alternate" hreflang="x-default" href="${page.canonical}" />`;
    html = html.replace(/<!-- Hreflang Tags for Multi-Language SEO -->[\s\S]*?<link rel="alternate" hreflang="x-default"[^>]*\/>/i, enHreflang);
  }

  // Inject Schema.org Article for Guide pages
  if (page.dir.startsWith('guides/') && page.dir !== 'guides') {
    const slug = page.dir.replace(/^guides\//, '');
    const g = GUIDES.find(item => item.slug === slug);
    if (g) {
      const articleSchema = `
    <!-- Schema.org JSON-LD: Article Schema -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.pdftowordfree.org/guides/${g.slug}"
      },
      "headline": ${JSON.stringify(g.title)},
      "alternativeHeadline": ${JSON.stringify(g.metaTitle)},
      "description": ${JSON.stringify(g.description)},
      "articleSection": ${JSON.stringify(g.category)},
      "inLanguage": "en-US",
      "image": "https://www.pdftowordfree.org/og-preview.png",
      "datePublished": "2026-10-24T00:00:00+00:00",
      "dateModified": "2026-11-28T00:00:00+00:00",
      "author": {
        "@type": "Person",
        "name": "Merazul Khan",
        "jobTitle": "Lead Developer & Document Architecture Specialist",
        "url": "https://www.pdftowordfree.org/about-us"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PDFtoWordFree",
        "url": "https://www.pdftowordfree.org/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.pdftowordfree.org/og-preview.png"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.pdftowordfree.org/guides/${g.slug}"
      }
    }
    </script>`;
      html = html.replace('</head>', `${articleSchema}\n  </head>`);
    }
  }

  // Replace H1 and Pre-rendered intro for Search Spiders (using [\s\S]*? to match multiline template tags)
  html = html.replace(/<h1 style="[^"]*">[\s\S]*?<\/h1>/i, `<h1 style="font-size: 38px; font-weight: 900; color: #0f172a; margin-bottom: 16px; line-height: 1.2;">${page.h1}</h1>`);
  html = html.replace(/<p style="font-size: 18px; color: #475569; max-width: 680px; margin: 0 auto 32px; line-height: 1.6;">[\s\S]*?<\/p>/i, `<p style="font-size: 18px; color: #475569; max-width: 680px; margin: 0 auto 32px; line-height: 1.6;">${page.intro}</p>`);

  // Localize pre-rendered shell for Spanish pages
  if (page.lang === 'es') {
    html = html.replace(
      /<p style="font-size: 16px; font-weight: 600; color: #1e293b; margin-bottom: 8px;">[\s\S]*?<\/p>/i,
      '<p style="font-size: 16px; font-weight: 600; color: #1e293b; margin-bottom: 8px;">Arrastra tus archivos PDF aquí, o busca en tu dispositivo</p>'
    );
    html = html.replace(
      /<p style="font-size: 13px; color: #64748b;">Loading interactive PDF to Word conversion engine\.\.\.<\/p>/i,
      '<p style="font-size: 13px; color: #64748b;">Cargando motor interactivo de conversión de PDF a Word...</p>'
    );
    html = html.replace(
      /<nav style="display: flex; gap: 20px; font-size: 14px; font-weight: 500; align-items: center; flex-wrap: wrap;">[\s\S]*?<\/nav>/i,
      `<nav style="display: flex; gap: 20px; font-size: 14px; font-weight: 500; align-items: center; flex-wrap: wrap;">
          <a href="/" style="color: #475569; text-decoration: none;">Inicio</a>
          <a href="/pdf-to-word-no-sign-up" style="color: #475569; text-decoration: none;">Sin Registro</a>
          <a href="/pdf-to-word-without-changing-format" style="color: #475569; text-decoration: none;">Mantener Formato</a>
          <a href="/pdf-to-docx" style="color: #475569; text-decoration: none;">PDF a DOCX</a>
          <a href="/scanned-pdf-to-word" style="color: #475569; text-decoration: none;">PDF Escaneado (OCR)</a>
          <a href="/guides" style="color: #2563eb; text-decoration: none; font-weight: bold;">Guías</a>
          <a href="/" style="color: #475569; text-decoration: none;">English</a>
        </nav>`
    );
    html = html.replace(
      /<!-- Quick Trending Tools Badges -->[\s\S]*?<\/div>/i,
      `<!-- Quick Trending Tools Badges -->
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 24px; font-size: 13px;">
          <span style="color: #64748b; font-weight: 600; padding: 4px 8px;">⚡ Popular:</span>
          <a href="/pdf-to-word-no-sign-up" style="padding: 4px 12px; border-radius: 9999px; background: #ecfdf5; border: 1px solid #a7f3d0; color: #047857; font-weight: 600; text-decoration: none;">Sin Registro</a>
          <a href="/scanned-pdf-to-word" style="padding: 4px 12px; border-radius: 9999px; background: #faf5ff; border: 1px solid #e9d5ff; color: #7e22ce; font-weight: 600; text-decoration: none;">PDF Escaneado (OCR)</a>
          <a href="/pdf-to-word-without-changing-format" style="padding: 4px 12px; border-radius: 9999px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-weight: 600; text-decoration: none;">Mantener Formato</a>
          <a href="/convert-locked-pdf-to-word" style="padding: 4px 12px; border-radius: 9999px; background: #fffbeb; border: 1px solid #fde68a; color: #b45309; font-weight: 600; text-decoration: none;">PDF con Contraseña</a>
        </div>`
    );
    html = html.replace(
      /&copy; 2026 pdftowordfree\.org &bull; 100% Free &amp; Private Document Tools/i,
      '&copy; 2026 pdftowordfree.org &bull; Herramientas de documentos 100% gratuitas y privadas'
    );
    html = html.replace(
      /<a href="\/guides" style="color: #475569; text-decoration: underline;">Guides &amp; Articles<\/a>/i,
      '<a href="/guides" style="color: #475569; text-decoration: underline;">Guías y Artículos</a>'
    );
    html = html.replace(
      /<a href="\/about-us" style="color: #475569; text-decoration: underline;">About Us<\/a>/i,
      '<a href="/about-us" style="color: #475569; text-decoration: underline;">Sobre Nosotros</a>'
    );
    html = html.replace(
      /<a href="\/contact" style="color: #475569; text-decoration: underline;">Contact Us<\/a>/i,
      '<a href="/contact" style="color: #475569; text-decoration: underline;">Contacto</a>'
    );
    html = html.replace(
      /<a href="\/privacy-policy" style="color: #475569; text-decoration: underline;">Privacy Policy<\/a>/i,
      '<a href="/privacy-policy" style="color: #475569; text-decoration: underline;">Política de Privacidad</a>'
    );
    html = html.replace(
      /<a href="\/terms-of-service" style="color: #475569; text-decoration: underline;">Terms of Service<\/a>/i,
      '<a href="/terms-of-service" style="color: #475569; text-decoration: underline;">Términos de Servicio</a>'
    );
  }

  // Inject Schema.org FAQPage JSON-LD if FAQs exist
  if (page.faqs && page.faqs.length > 0) {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": page.faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    };
    html = html.replace('</head>', `  <script type="application/ld+json">\n${JSON.stringify(faqSchema, null, 2)}\n  </script>\n</head>`);
  }

  // AdSense Compliance: If page is a Guide or Legal/Policy page, remove the interactive converter box entirely
  const isToolPage = [
    '',
    'pdf-to-word-no-sign-up',
    'pdf-to-word-without-changing-format',
    'convert-locked-pdf-to-word',
    'pdf-to-docx',
    'scanned-pdf-to-word',
    'es/convertir-pdf-a-word'
  ].includes(page.dir);

  if (!isToolPage) {
    const toolRegex = /<!-- Designated Functional Interactive Area -->\s*<section id="converter-tool-container"[\s\S]*?<\/section>/i;
    html = html.replace(toolRegex, '');
  }

  // If page has custom article title & HTML, replace the editorial article block
  if (page.articleTitle && page.articleHtml) {
    const articleRegex = /<article style="text-align: left; margin-top: 48px; border-top: 1px solid #e2e8f0; padding-top: 36px; color: #334155; line-height: 1.7; font-size: 15px;">[\s\S]*?<\/article>/i;
    const toolsNavHtml = page.lang === 'es' ? `
        <section style="margin-top: 36px; padding-top: 24px; border-top: 1px solid #e2e8f0;">
          <h3 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-bottom: 10px;">Explora Nuestras Herramientas Gratuitas:</h3>
          <ul style="font-size: 14px; color: #475569; line-height: 1.8; margin-left: 20px;">
            <li><a href="/" style="color: #2563eb; font-weight: 600;">Conversor de PDF a Word</a>: Convierte documentos PDF estándar a formato editable de Word.</li>
            <li><a href="/pdf-to-word-no-sign-up" style="color: #059669; font-weight: 600;">PDF a Word (Sin Registro)</a>: Conversión 100% gratuita sin registrarse ni cuenta.</li>
            <li><a href="/scanned-pdf-to-word" style="color: #7e22ce; font-weight: 600;">PDF Escaneado a Word (OCR)</a>: Extrae texto editable de documentos y fotos escaneadas.</li>
            <li><a href="/pdf-to-word-without-changing-format" style="color: #2563eb; font-weight: 600;">Convertir sin Cambiar Formato</a>: Conserva fuentes, tablas cuadriculadas y márgenes intactos.</li>
            <li><a href="/convert-locked-pdf-to-word" style="color: #d97706; font-weight: 600;">Convertir PDF Protegido</a>: Desbloquea contraseñas en tu navegador de forma segura.</li>
            <li><a href="/pdf-to-docx" style="color: #2563eb; font-weight: 600;">Conversor PDF a DOCX</a>: Genera archivos nativos Office OpenXML (.docx).</li>
            <li><a href="/guides" style="color: #2563eb; font-weight: 600;">Centro de Guías Técnicas</a>: Aprende sobre tipografía, seguridad y WebAssembly.</li>
          </ul>
        </section>
    ` : `
        <section style="margin-top: 36px; padding-top: 24px; border-top: 1px solid #e2e8f0;">
          <h3 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-bottom: 10px;">Explore Our Free Document Tools:</h3>
          <ul style="font-size: 14px; color: #475569; line-height: 1.8; margin-left: 20px;">
            <li><a href="/" style="color: #2563eb; font-weight: 600;">PDF to Word Converter</a>: Convert standard PDF documents to editable Microsoft Word format.</li>
            <li><a href="/pdf-to-word-no-sign-up" style="color: #059669; font-weight: 600;">PDF to Word (No Sign Up)</a>: 100% free conversion without account registration.</li>
            <li><a href="/convert-locked-pdf-to-word" style="color: #d97706; font-weight: 600;">Convert Locked PDF to Word</a>: Decrypt password-protected or restricted PDFs locally in browser memory.</li>
            <li><a href="/pdf-to-word-without-changing-format" style="color: #2563eb; font-weight: 600;">Convert Without Changing Format</a>: Preserve original fonts, multi-column tables, line baselines, and margins.</li>
            <li><a href="/pdf-to-docx" style="color: #2563eb; font-weight: 600;">PDF to DOCX Converter</a>: Generate native ISO-standard Office OpenXML (.docx) files.</li>
            <li><a href="/scanned-pdf-to-word" style="color: #2563eb; font-weight: 600;">Scanned PDF to Word (OCR)</a>: Extract selectable text, tables, and headings from scanned documents and images.</li>
            <li><a href="/guides" style="color: #2563eb; font-weight: 600;">Knowledge Base &amp; Technical Guides</a>: Explore in-depth articles on typography, security, and OCR.</li>
          </ul>
        </section>
    `;

    const replacementArticle = `
      <article style="text-align: left; margin-top: 48px; border-top: 1px solid #e2e8f0; padding-top: 36px; color: #334155; line-height: 1.7; font-size: 15px;">
        <header style="margin-bottom: 24px;">
          <span style="font-size: 12px; font-weight: 700; color: #2563eb; text-transform: uppercase; letter-spacing: 0.05em; background: #eff6ff; padding: 4px 10px; border-radius: 9999px;">${page.lang === 'es' ? 'Contenido Editorial &bull; PDFtoWordFree.org' : 'Publisher Content &bull; PDFtoWordFree.org'}</span>
          <h2 style="font-size: 26px; font-weight: 800; color: #0f172a; margin-top: 12px; margin-bottom: 8px;">
            ${page.articleTitle}
          </h2>
        </header>
        ${page.articleHtml}
        ${toolsNavHtml}
      </article>
    `;
    html = html.replace(articleRegex, replacementArticle);
  }

  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  console.log(`Generated static SEO page: dist/${page.dir}/index.html`);
}

console.log('Successfully generated all subpage SEO and Knowledge Base entry points.');
