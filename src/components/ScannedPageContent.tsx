import React from 'react';
import { ScanText, CheckCircle, ShieldCheck, Zap, Sparkles, FileText } from 'lucide-react';

export const ScannedPageContent: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-purple-200 dark:border-purple-800">
            <ScanText className="w-3.5 h-3.5" />
            <span>Scanned Documents & OCR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Convert Scanned PDF to Word Online (DOCX)
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            Easily transform scanned paper documents, contracts, books, receipts, and photo PDFs into fully editable Word documents.
          </p>
        </div>

        {/* Visual Before & After Demonstration (Makes OCR Believable) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm mb-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider bg-purple-50 dark:bg-purple-950/70 px-3 py-1 rounded-full border border-purple-100 dark:border-purple-900/50">
              Live OCR Result Comparison
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-3 mb-2">
              Before &amp; After: Paper Scan to Editable Word
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              See how our in-browser OCR engine transforms static camera images and scanner paper into fluid, selectable Microsoft Word typography and tables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Before Column */}
            <div className="rounded-2xl border border-red-200/80 dark:border-red-900/40 bg-red-50/30 dark:bg-red-950/20 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-950 px-2.5 py-1 rounded-md">
                    <span>❌ Before</span> &bull; Scanned Image (Non-Selectable)
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">300 DPI Raster Scan</span>
                </div>

                {/* Mock Scanned Paper Document */}
                <div className="bg-amber-50/60 dark:bg-slate-950/80 border border-amber-200/60 dark:border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-500 select-none shadow-inner relative overflow-hidden rotate-[-0.5deg]">
                  <div className="absolute top-2 right-2 border-2 border-red-500/40 text-red-500/50 font-sans text-[10px] font-black uppercase px-2 py-0.5 rounded rotate-12">
                    SCANNED COPY
                  </div>
                  <div className="font-bold text-slate-700 dark:text-slate-300 text-sm mb-2 opacity-80 blur-[0.3px]">
                    COMMERCIAL SERVICE AGREEMENT
                  </div>
                  <div className="space-y-1.5 opacity-70 blur-[0.2px] text-[11px]">
                    <p>Client: Global Enterprise Corp. &nbsp;&nbsp;&nbsp;&nbsp; Date: Nov 14, 2026</p>
                    <p>Scope: Full architectural audit &amp; document migration.</p>
                    <div className="border-t border-slate-300 dark:border-slate-700 my-2 pt-1">
                      <p>Item 01 &nbsp; Cloud Audit Services &nbsp;&nbsp; $2,400.00</p>
                      <p>Item 02 &nbsp; Client Data Integration &nbsp; $1,850.00</p>
                    </div>
                  </div>
                  <div className="mt-3 text-[10px] text-red-500/80 font-sans flex items-center gap-1 font-semibold">
                    <span>⚠️ Unselectable image pixels • Cannot edit or copy text</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-xs text-slate-500">
                A standard scan is only a digital photo. Clicking or highlighting selects the whole image canvas.
              </div>
            </div>

            {/* After Column */}
            <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-900/40 bg-emerald-50/30 dark:bg-emerald-950/20 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 rounded-md">
                    <span>✓ After</span> &bull; Native Word DOCX (Fully Editable)
                  </span>
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">OpenXML Generated</span>
                </div>

                {/* Mock Word Document */}
                <div className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/80 rounded-xl p-4 text-xs text-slate-800 dark:text-slate-200 shadow-sm relative">
                  <div className="font-bold text-slate-900 dark:text-white text-sm mb-2 flex items-center justify-between">
                    <span>COMMERCIAL SERVICE AGREEMENT</span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded font-mono font-bold">100% Text Match</span>
                  </div>
                  <div className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                    <p className="flex justify-between">
                      <span><strong>Client:</strong> Global Enterprise Corp.</span>
                      <span><strong>Date:</strong> Nov 14, 2026</span>
                    </p>
                    <p><strong>Scope:</strong> Full architectural audit &amp; document migration.</p>

                    {/* Clean Styled Table */}
                    <div className="mt-2 border border-slate-200 dark:border-slate-700 rounded overflow-hidden">
                      <div className="bg-slate-100 dark:bg-slate-800 px-2 py-1 flex justify-between font-bold text-[10px] text-slate-700 dark:text-slate-300">
                        <span>Description</span>
                        <span>Amount</span>
                      </div>
                      <div className="px-2 py-1 flex justify-between text-[10px] border-t border-slate-200 dark:border-slate-800">
                        <span>Cloud Audit Services</span>
                        <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">$2,400.00</span>
                      </div>
                      <div className="px-2 py-1 flex justify-between text-[10px] border-t border-slate-200 dark:border-slate-800">
                        <span>Client Data Integration</span>
                        <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">$1,850.00</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 text-[10px] text-emerald-600 dark:text-emerald-400 font-sans flex items-center gap-1 font-semibold">
                    <Sparkles className="w-3 h-3 text-emerald-500" />
                    <span>Real Word table • Selectable, searchable, and editable typography</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-xs text-slate-500">
                Word paragraphs, tables, and typography flow naturally. You can edit every single number and word.
              </div>
            </div>
          </div>
        </div>

        {/* Content Articles */}
        <div className="space-y-10">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
              How Does Scanned PDF to Word Conversion Work?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4 text-sm sm:text-base">
              A scanned PDF is essentially a digital photograph wrapped in a PDF container — the computer only sees an image rather than selectable letters and words.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
              <strong>PDFtoWordFree.org</strong> extracts text layers and font coordinates embedded by scanner software, reconstructs paragraph baselines, and builds a native Microsoft Word (DOCX) document where every paragraph, line, and word can be selected, edited, copied, and searched.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3">
                Best For Paper Document Conversion
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-500 shrink-0" />
                  <span>Contracts, agreements, and legal notices</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-500 shrink-0" />
                  <span>Invoices, receipts, and financial statements</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-500 shrink-0" />
                  <span>Academic papers, book chapters, and essays</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-500 shrink-0" />
                  <span>Resumes, forms, and official certificates</span>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3">
                100% Confidential & Secure
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                Scanned documents often contain highly sensitive personal information such as bank numbers, signatures, and IDs.
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Because our converter operates <strong>strictly inside your browser</strong>, your confidential scans are never sent to or stored on any external server.
              </p>
            </div>
          </div>

          {/* Additive Key Benefits: No Email, No Sign Up, No Trial */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-purple-50/50 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/50 rounded-2xl p-6 text-center">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-600 dark:text-purple-300 flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">No Email Required</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Convert scanned PDFs without submitting your email, creating passwords, or receiving newsletters.
              </p>
            </div>

            <div className="bg-purple-50/50 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/50 rounded-2xl p-6 text-center">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-600 dark:text-purple-300 flex items-center justify-center mx-auto mb-3">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">100% Free • No Trial</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                No 7-day trial traps, no credit card required, and no hidden subscription fees. Unlimited free OCR.
              </p>
            </div>

            <div className="bg-purple-50/50 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/50 rounded-2xl p-6 text-center">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-600 dark:text-purple-300 flex items-center justify-center mx-auto mb-3">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">Editable Word Output</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Reconstructs real paragraphs, heading hierarchies, and table grids rather than uneditable image snapshots.
              </p>
            </div>
          </div>

          {/* Additive FAQ Section Targeting GSC Search Intent */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Frequently Asked Questions About Scanned PDF to Word (OCR)
            </h3>
            <div className="space-y-6">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-5">
                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                  How does OCR convert a scanned PDF into an editable Word document?
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Optical Character Recognition (OCR) analyzes the visual pixels of scanned paper pages, photos, and receipts. It detects character shapes, strokes, and contours, converting them into standard Unicode text and native Microsoft Word (.docx) paragraphs that you can freely edit, format, and search.
                </p>
              </div>

              <div className="border-b border-slate-100 dark:border-slate-800 pb-5">
                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                  Do I need to sign up or provide an email address?
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  No. PDFtoWordFree.org requires zero account registration, no passwords, and no email verification. You can drop your scanned PDF and download your editable Word file immediately.
                </p>
              </div>

              <div className="border-b border-slate-100 dark:border-slate-800 pb-5">
                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                  Is there any trial period or file conversion limit?
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  No. Unlike commercial converters that lure users in with limited free trials, PDFtoWordFree is completely free forever with no credit cards, no trial expirations, and no watermark stamps on your output.
                </p>
              </div>

              <div className="border-b border-slate-100 dark:border-slate-800 pb-5">
                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                  Can I convert smartphone photos and receipts to Word?
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Yes. If your document was captured via a mobile phone camera or scanner app, our engine reads the document layers, corrects baseline skews, and extracts text into organized Word sections and tabular columns.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                  Are my sensitive scans and private documents secure?
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Yes, 100%. Our conversion runs entirely in client-side WebAssembly inside your browser's private memory heap. Your confidential contracts, financial ledgers, and identity papers are never uploaded to any cloud server.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
