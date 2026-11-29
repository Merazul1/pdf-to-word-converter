import React from 'react';
import { Lock, Unlock, ShieldCheck, Key, CheckCircle, FileText, ArrowRight } from 'lucide-react';

export const LockedPdfPageContent: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-amber-200 dark:border-amber-800">
            <Lock className="w-3.5 h-3.5 text-amber-600" />
            <span>Password Protection &amp; Decryption</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Convert Locked &amp; Password-Protected PDF to Word
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            Easily unlock protected PDFs and convert them into fully editable Microsoft Word (.docx) documents with 100% client-side privacy.
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">
              100% In-Browser Decryption
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Your password and documents are processed locally inside your browser's sandbox. Zero server uploads, zero key transmission, zero data breaches.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
              <Unlock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">
              Removes Editing Restrictions
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              PDFs with permissions locking out text selection, copying, or printing are transformed into unrestricted, editable Word (.docx) paragraphs.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">
              Preserves Document Format
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Reconstructs original typography, tables, headings, and alignments so your unlocked document looks identical to the original PDF.
            </p>
          </div>
        </div>

        {/* Informative Article */}
        <div className="space-y-10">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
              How Does Client-Side PDF Decryption Work?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4 text-sm sm:text-base">
              Many sensitive business documents — including bank statements, payroll slips, tax forms, and contracts — are distributed with PDF encryption (such as AES-128 or AES-256). When you need to edit these files, traditional web converters require you to send both your confidential file and its private password across the internet to their servers.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4 text-sm sm:text-base">
              <strong>PDFtoWordFree.org</strong> executes cryptographic decryption <strong>entirely inside your browser's local memory</strong> using Mozilla PDF.js. The authorized password you enter is used once in RAM to decrypt the cipher stream, extract text coordinates, and compile an editable Microsoft Word document.
            </p>
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs sm:text-sm text-amber-900 dark:text-amber-300 flex items-start gap-2.5">
              <Key className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
              <span><strong>Authorized Access Required:</strong> This utility does not crack or brute-force unknown passwords. You must provide the valid password for a document you own or have explicit authorization to decrypt.</span>
            </div>
          </div>

          {/* Internal Cross-Linking Section */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-50/70 to-indigo-50/70 dark:from-slate-900 dark:to-slate-800/80 border border-blue-200/60 dark:border-slate-700">
            <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-3">
              Explore Our Free Document Tools
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              Every tool on PDFtoWordFree.org is 100% free with zero sign-up and zero server uploads:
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
                  Instant conversion with zero registration, email, or trial periods.
                </div>
              </a>

              <a
                href="/pdf-to-word-without-changing-format"
                className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 hover:shadow-md transition-all group"
              >
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  Without Changing Format &rarr;
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Preserve exact font styles, tables, headings, and alignments.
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
                  Native ISO/IEC 29500 standard OpenXML (.docx) format.
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
