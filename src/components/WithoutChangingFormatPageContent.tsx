import React from 'react';
import { SlidersHorizontal, CheckCircle, ShieldCheck, Zap, Laptop, FileSpreadsheet, ArrowRight, Sparkles } from 'lucide-react';

export const WithoutChangingFormatPageContent: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-blue-200 dark:border-blue-800">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Format Preservation Technology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Convert PDF to Word Free Without Changing Format
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            Keep your original typography, multi-column tables, line baselines, bullet points, and margins completely intact when converting to Microsoft Word (DOCX).
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
              <Laptop className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">
              Font Family &amp; Style Matching
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Detects original fonts (Times New Roman, Arial, Calibri, Courier New) and preserves bold, italics, line heights, and exact point sizing.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">
              True Table Reconstruction
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Financial statements, invoices, and schedules are mapped to native resizable Word tables instead of broken, messy text fragments.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">
              Margins &amp; Alignment Fidelity
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Analyzes page margins, center alignment, right alignment, and sub-clause indents to ensure your layout never shifts or overflows.
            </p>
          </div>
        </div>

        {/* In-Depth Guide */}
        <div className="space-y-10">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Why Do Standard Online Converters Destroy Your Formatting?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4 text-sm sm:text-base">
              The PDF format was designed by Adobe as a digital print specification. It doesn’t store text as fluid paragraphs; instead, it places individual characters and words at fixed geometric X/Y coordinates on a virtual canvas.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4 text-sm sm:text-base">
              Most automated converters simply dump raw text strings into a document without calculating coordinate relationships. This results in cut-off sentences, misaligned columns, lost headers, and distorted font sizes.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
              <strong>PDFtoWordFree.org</strong> uses a two-pass layout reconstruction engine. It first surveys font metrics and median line heights across the document, clusters neighboring text coordinates into semantic lines, detects tabular gaps, and outputs clean Microsoft Word Office OpenXML (.docx) styles.
            </p>
          </div>

          {/* Internal Cross-Linking Section */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-50/70 to-indigo-50/70 dark:from-slate-900 dark:to-slate-800/80 border border-blue-200/60 dark:border-slate-700">
            <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-3">
              Explore Our Complementary PDF Utilities
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              All tools run client-side in your web browser with 100% privacy and zero file size limits:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href="/pdf-to-word-no-sign-up"
                className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 hover:shadow-md transition-all group"
              >
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  PDF to Word (No Sign Up) &rarr;
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Convert immediately without registration, email, or subscription trials.
                </div>
              </a>

              <a
                href="/pdf-to-docx"
                className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 hover:shadow-md transition-all group"
              >
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  PDF to DOCX Converter &rarr;
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Native ISO/IEC 29500 Word format with resizable tables and styles.
                </div>
              </a>

              <a
                href="/scanned-pdf-to-word"
                className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 hover:shadow-md transition-all group"
              >
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  Scanned PDF to Word (OCR) &rarr;
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Extract selectable and editable text from paper scans and images.
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
