import React from 'react';
import { FileText, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate?: (path: string) => void;
  onOpenConsent?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenConsent }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate?.(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 transition-colors py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Col 1: Brand & Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <FileText className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-slate-900 dark:text-white">
                PDF<span className="text-blue-600 dark:text-blue-400">toWord</span>Free
                <span className="text-xs text-slate-400 font-normal ml-1">.org</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed mb-4">
              Free, secure, and client-side online converter. Transform PDF documents to editable Microsoft Word (DOCX) files in seconds with zero uploads.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Zero Server Uploads • 100% In-Browser Privacy</span>
            </div>
          </div>

          {/* Col 2: Free Tools */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Free Conversion Tools
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLink(e, '/')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  PDF to Word Converter
                </a>
              </li>
              <li>
                <a
                  href="/pdf-to-word-no-sign-up"
                  onClick={(e) => handleLink(e, '/pdf-to-word-no-sign-up')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  PDF to Word (No Sign Up)
                </a>
              </li>
              <li>
                <a
                  href="/pdf-to-word-without-changing-format"
                  onClick={(e) => handleLink(e, '/pdf-to-word-without-changing-format')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Without Changing Format
                </a>
              </li>
              <li>
                <a
                  href="/convert-locked-pdf-to-word"
                  onClick={(e) => handleLink(e, '/convert-locked-pdf-to-word')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Convert Locked PDF
                </a>
              </li>
              <li>
                <a
                  href="/pdf-to-docx"
                  onClick={(e) => handleLink(e, '/pdf-to-docx')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  PDF to DOCX Converter
                </a>
              </li>
              <li>
                <a
                  href="/scanned-pdf-to-word"
                  onClick={(e) => handleLink(e, '/scanned-pdf-to-word')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Scanned PDF to Word (OCR)
                </a>
              </li>
              <li>
                <a
                  href="/es/convertir-pdf-a-word"
                  onClick={(e) => handleLink(e, '/es/convertir-pdf-a-word')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Convertir PDF a Word (Español)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Resources & Guides */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Knowledge Base &amp; Guides
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              <li>
                <a
                  href="/guides"
                  onClick={(e) => handleLink(e, '/guides')}
                  className="text-blue-600 dark:text-blue-400 font-bold hover:underline"
                >
                  All 10 Technical Guides &rarr;
                </a>
              </li>
              <li>
                <a
                  href="/guides/how-to-convert-pdf-to-word-without-losing-formatting"
                  onClick={(e) => handleLink(e, '/guides/how-to-convert-pdf-to-word-without-losing-formatting')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Keep Format &amp; Typography
                </a>
              </li>
              <li>
                <a
                  href="/guides/client-side-vs-server-pdf-conversion-security"
                  onClick={(e) => handleLink(e, '/guides/client-side-vs-server-pdf-conversion-security')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Client-Side Privacy Guide
                </a>
              </li>
              <li>
                <a
                  href="/guides/how-to-convert-password-protected-pdf-to-word"
                  onClick={(e) => handleLink(e, '/guides/how-to-convert-password-protected-pdf-to-word')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Password &amp; Decryption Guide
                </a>
              </li>
              <li>
                <a
                  href="/guides/scanned-pdf-ocr-conversion-guide"
                  onClick={(e) => handleLink(e, '/guides/scanned-pdf-ocr-conversion-guide')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  OCR &amp; Scanned PDF Guide
                </a>
              </li>
              <li>
                <a
                  href="/guides/pdf-tables-to-word-table-formatting-guide"
                  onClick={(e) => handleLink(e, '/guides/pdf-tables-to-word-table-formatting-guide')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  PDF Tables &amp; Grid Formatting
                </a>
              </li>
              <li>
                <a
                  href="/guides/pdf-fonts-and-typography-matching-guide"
                  onClick={(e) => handleLink(e, '/guides/pdf-fonts-and-typography-matching-guide')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Font Matching &amp; Glyphs
                </a>
              </li>
              <li>
                <a
                  href="/guides/pdf-page-geometry-margins-and-orientation-guide"
                  onClick={(e) => handleLink(e, '/guides/pdf-page-geometry-margins-and-orientation-guide')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Page Geometry &amp; Margins
                </a>
              </li>
              <li>
                <a
                  href="/guides/client-side-wasm-vs-cloud-conversion-benchmark"
                  onClick={(e) => handleLink(e, '/guides/client-side-wasm-vs-cloud-conversion-benchmark')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Client-Side vs Cloud Benchmark
                </a>
              </li>
              <li>
                <a
                  href="/guides/extracting-images-and-graphics-from-pdf-to-word"
                  onClick={(e) => handleLink(e, '/guides/extracting-images-and-graphics-from-pdf-to-word')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Extract Images &amp; Graphics
                </a>
              </li>
              <li>
                <a
                  href="/guides/recovering-corrupted-or-damaged-pdf-files"
                  onClick={(e) => handleLink(e, '/guides/recovering-corrupted-or-damaged-pdf-files')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Recover Damaged PDF Files
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Company (CRITICAL FOR GOOGLE ADSENSE APPROVAL) */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Company &amp; Legal
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a
                  href="/about-us"
                  onClick={(e) => handleLink(e, '/about-us')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => handleLink(e, '/privacy-policy')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-of-service"
                  onClick={(e) => handleLink(e, '/terms-of-service')}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenConsent}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors text-left"
                >
                  Cookie &amp; Consent Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            © {new Date().getFullYear()} <strong className="text-slate-700 dark:text-slate-200">pdftowordfree.org</strong> • Free Online Document Tools.
          </div>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <button
              type="button"
              onClick={onOpenConsent}
              className="hover:underline text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              Consent Preferences
            </button>
            <a
              href="/privacy-policy"
              onClick={(e) => handleLink(e, '/privacy-policy')}
              className="hover:underline"
            >
              Privacy Policy
            </a>
            <span>•</span>
            <a
              href="/terms-of-service"
              onClick={(e) => handleLink(e, '/terms-of-service')}
              className="hover:underline"
            >
              Terms of Service
            </a>
            <span>•</span>
            <a
              href="/about-us"
              onClick={(e) => handleLink(e, '/about-us')}
              className="hover:underline"
            >
              About
            </a>
            <span>•</span>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="hover:underline"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
