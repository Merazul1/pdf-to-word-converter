import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { DropZone } from './components/DropZone';
import { FileItemCard } from './components/FileItemCard';
import { BatchActionBar } from './components/BatchActionBar';
import { TextPreviewModal } from './components/TextPreviewModal';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ComparisonSection } from './components/ComparisonSection';
import { SeoContentSection } from './components/SeoContentSection';
import { DocxPageContent } from './components/DocxPageContent';
import { ScannedPageContent } from './components/ScannedPageContent';
import { NoSignUpPageContent } from './components/NoSignUpPageContent';
import { WithoutChangingFormatPageContent } from './components/WithoutChangingFormatPageContent';
import { SpanishPageContent } from './components/SpanishPageContent';
import { LockedPdfPageContent } from './components/LockedPdfPageContent';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ConsentBanner } from './components/ConsentBanner';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';
import { AboutUs } from './components/AboutUs';
import { ContactUs } from './components/ContactUs';
import { GuidesHub } from './components/GuidesHub';
import { GuideArticle } from './components/GuideArticle';
import { GUIDES_DATA } from './data/guidesData';
import {
  convertPdfToDocx,
  getPdfInfo,
  getPdfPageCount,
} from './utils/pdfToWord';
import {
  downloadDocx,
  downloadAllAsZip,
  createSamplePdfFile,
} from './utils/batchConverter';
import type { FileQueueItem } from './types';
import {
  FileText,
  Shield,
  Zap,
  CheckCircle2,
  FileCheck2,
  SlidersHorizontal,
  Sparkles,
  Lock,
} from 'lucide-react';

export const App: React.FC = () => {
  // Path & Routing state
  const isRecognizedPath = (p: string) => {
    if (p === '/guides' || p.startsWith('/guides/')) return true;
    return [
      '/',
      '/pdf-to-docx',
      '/scanned-pdf-to-word',
      '/pdf-to-word-no-sign-up',
      '/pdf-to-word-without-changing-format',
      '/convert-locked-pdf-to-word',
      '/es/convertir-pdf-a-word',
      '/privacy-policy',
      '/terms-of-service',
      '/about-us',
      '/contact',
    ].includes(p);
  };

  const [currentPath, setCurrentPath] = useState<string>(() => {
    const p = window.location.pathname.replace(/\/$/, '') || '/';
    return isRecognizedPath(p) ? p : '/';
  });

  // Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Conversion queue
  const [queue, setQueue] = useState<FileQueueItem[]>([]);
  const [previewItem, setPreviewItem] = useState<FileQueueItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isConsentOpen, setIsConsentOpen] = useState(false);

  // Sync dark class to <html>
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Handle client-side navigation and update SEO meta tags dynamically
  const handleNavigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      const p = window.location.pathname.replace(/\/$/, '') || '/';
      setCurrentPath(isRecognizedPath(p) ? p : '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync dynamic Title, Meta Description, and Canonical URL
  useEffect(() => {
    let title = 'PDF to Word Converter - Free, No Sign-Up | PDFtoWordFree';
    let description = 'Convert PDF to Word free online with no sign up or email. 100% private in-browser DOCX conversion that preserves formatting and tables. Try it now.';
    let canonical = 'https://www.pdftowordfree.org/';

    if (currentPath === '/privacy-policy') {
      title = 'Privacy Policy - Client-Side Security | PDFtoWordFree';
      description = 'Read the PDFtoWordFree privacy policy. Learn about our zero-server client-side conversion architecture, cookie usage, AdSense, and GDPR compliance.';
      canonical = 'https://www.pdftowordfree.org/privacy-policy';
    } else if (currentPath === '/terms-of-service') {
      title = 'Terms of Service - Free Document Tools | PDFtoWordFree';
      description = 'Review the PDFtoWordFree terms of service. Understand user rights, document ownership, acceptable usage, and privacy protections for our free tools.';
      canonical = 'https://www.pdftowordfree.org/terms-of-service';
    } else if (currentPath === '/about-us') {
      title = 'About Us - Free Private Document Tools | PDFtoWordFree';
      description = 'Learn about PDFtoWordFree, our mission to democratize free document conversion, our 100% client-side technology, and our team commitments in India.';
      canonical = 'https://www.pdftowordfree.org/about-us';
    } else if (currentPath === '/contact') {
      title = 'Contact Us - Engineering & Support Desk | PDFtoWordFree';
      description = 'Get in touch with the PDFtoWordFree team. Reach out for technical support, bug reports, feature requests, or partnership inquiries. We reply within 48h.';
      canonical = 'https://www.pdftowordfree.org/contact';
    } else if (currentPath === '/es/convertir-pdf-a-word') {
      title = 'Convertir PDF a Word Gratis - Sin Registro | PDFtoWord';
      description = 'Convierte PDF a Word DOCX gratis online sin registro ni email. Conversión 100% privada en tu navegador que preserva tablas y formatos al instante.';
      canonical = 'https://www.pdftowordfree.org/es/convertir-pdf-a-word';
    } else if (currentPath === '/pdf-to-word-no-sign-up') {
      title = 'PDF to Word No Sign Up - Free & No Email | PDFtoWordFree';
      description = 'Convert PDF to Word online with no sign up, no email, and no account required. Free instant in-browser DOCX conversion with 100% privacy.';
      canonical = 'https://www.pdftowordfree.org/pdf-to-word-no-sign-up';
    } else if (currentPath === '/pdf-to-word-without-changing-format') {
      title = 'PDF to Word Without Changing Format | PDFtoWordFree';
      description = 'Convert PDF to Word free online without changing format. Reconstructs tables, font styles, and margins with 100% in-browser privacy. Try it now.';
      canonical = 'https://www.pdftowordfree.org/pdf-to-word-without-changing-format';
    } else if (currentPath === '/convert-locked-pdf-to-word') {
      title = 'Convert Locked PDF to Word - Password | PDFtoWordFree';
      description = 'Convert locked or password-protected PDF to Word DOCX free online. In-browser client-side decryption with zero server uploads and 100% confidentiality.';
      canonical = 'https://www.pdftowordfree.org/convert-locked-pdf-to-word';
    } else if (currentPath === '/pdf-to-docx') {
      title = 'Convert PDF to DOCX Free - No Sign Up | PDFtoWordFree';
      description = 'Convert PDF to DOCX free online with no sign up. Fast, high accuracy layout preservation, 100% in-browser privacy with zero server uploads.';
      canonical = 'https://www.pdftowordfree.org/pdf-to-docx';
    } else if (currentPath === '/scanned-pdf-to-word') {
      title = 'Scanned PDF to Word - Free OCR Converter | PDFtoWordFree';
      description = 'Convert scanned PDF to Word DOCX free online with real client-side OCR. Extract selectable text from scanned papers and images with zero uploads.';
      canonical = 'https://www.pdftowordfree.org/scanned-pdf-to-word';
    } else if (currentPath === '/guides') {
      title = 'Document Conversion Guides - Tutorials | PDFtoWordFree';
      description = 'Explore authoritative technical guides, typography preservation tutorials, security research, and practical walkthroughs by the PDFtoWordFree team.';
      canonical = 'https://www.pdftowordfree.org/guides';
    } else if (currentPath.startsWith('/guides/')) {
      const slug = currentPath.replace(/^\/guides\//, '');
      const article = GUIDES_DATA.find((g) => g.slug === slug);
      if (article) {
        title = article.metaTitle;
        description = article.description;
        canonical = `https://www.pdftowordfree.org/guides/${article.slug}`;
      }
    }

    document.title = title;

    // Update meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    // Update canonical link
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonical);
    }
  }, [currentPath]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3500);
  };

  // Add files to queue
  const handleFilesSelected = useCallback(async (files: File[]) => {
    const newItems: FileQueueItem[] = [];

    for (const file of files) {
      const id = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const item: FileQueueItem = {
        id,
        file,
        name: file.name,
        size: file.size,
        status: 'idle',
        progress: 0,
        statusMessage: 'Ready to convert',
        selectedPages: 'all',
      };
      newItems.push(item);
    }

    setQueue((prev) => [...prev, ...newItems]);
    showToast(`Added ${newItems.length} PDF file${newItems.length > 1 ? 's' : ''} to queue.`);

    for (const item of newItems) {
      try {
        const info = await getPdfInfo(item.file);
        setQueue((prev) =>
          prev.map((q) =>
            q.id === item.id
              ? {
                  ...q,
                  totalPages: info.numPages,
                  isPasswordProtected: info.isPasswordProtected,
                  statusMessage: info.isPasswordProtected
                    ? 'Password protected (enter password below)'
                    : 'Ready to convert',
                }
              : q
          )
        );
      } catch (e) {
        console.warn('Could not determine PDF info for', item.name, e);
      }
    }
  }, []);

  const handleUpdatePages = (id: string, range: string) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, selectedPages: range } : item))
    );
  };

  const handleUpdatePassword = (id: string, password: string) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, password } : item))
    );
  };

  const handleConvertSingle = async (id: string) => {
    const target = queue.find((item) => item.id === id);
    if (!target || target.status === 'completed') return;

    if (target.isPasswordProtected && !target.password) {
      showToast(`Please enter the password for "${target.name}" to unlock it.`);
      return;
    }

    const startTime = performance.now();

    setQueue((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: 'reading',
              progress: 5,
              statusMessage: target.isPasswordProtected
                ? 'Decrypting and reading PDF...'
                : 'Reading PDF document...',
            }
          : item
      )
    );

    try {
      const result = await convertPdfToDocx(
        target.file,
        target.selectedPages || 'all',
        {
          preserveLayout: true,
          extractImages: true,
          detectTables: true,
          detectHeadings: true,
        },
        (progress, statusMessage) => {
          setQueue((prev) =>
            prev.map((item) =>
              item.id === id
                ? {
                    ...item,
                    progress,
                    statusMessage,
                    status: progress === 100 ? 'completed' : 'parsing',
                  }
                : item
            )
          );
        },
        target.password
      );

      const endTime = performance.now();
      const durationMs = Math.round(endTime - startTime);

      setQueue((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: 'completed',
                progress: 100,
                statusMessage: 'Word (.docx) ready!',
                docxBlob: result.docxBlob,
                extractedTextPreview: result.textPreview,
                durationMs,
              }
            : item
        )
      );

      showToast(`Successfully converted "${target.name}" in ${(durationMs / 1000).toFixed(1)}s!`);
    } catch (err: any) {
      console.error('Conversion failed:', err);
      setQueue((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: 'error',
                progress: 100,
                statusMessage: 'Conversion failed: ' + (err.message || 'Unknown error'),
                error: err.message,
              }
            : item
        )
      );
      showToast(`Error converting "${target.name}".`);
    }
  };

  const handleConvertAll = async () => {
    const idleItems = queue.filter((item) => item.status === 'idle');
    for (const item of idleItems) {
      await handleConvertSingle(item.id);
    }
  };

  const handleRemoveFile = (id: string) => {
    setQueue((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    setQueue([]);
  };

  const handleLoadSample = async () => {
    const sampleFile = await createSamplePdfFile();
    handleFilesSelected([sampleFile]);
  };

  const handleDownloadAllZip = () => {
    downloadAllAsZip(queue);
    showToast('Downloaded converted files ZIP archive.');
  };

  const isConvertingAny = queue.some(
    (item) => item.status !== 'idle' && item.status !== 'completed' && item.status !== 'error'
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <Header
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        currentPath={currentPath}
        onNavigate={handleNavigate}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPath === '/privacy-policy' ? (
          <PrivacyPolicy />
        ) : currentPath === '/terms-of-service' ? (
          <TermsOfService />
        ) : currentPath === '/about-us' ? (
          <AboutUs onNavigate={handleNavigate} />
        ) : currentPath === '/contact' ? (
          <ContactUs onNavigate={handleNavigate} />
        ) : currentPath === '/guides' ? (
          <GuidesHub onNavigate={handleNavigate} />
        ) : currentPath.startsWith('/guides/') ? (
          (() => {
            const slug = currentPath.replace(/^\/guides\//, '');
            const article = GUIDES_DATA.find((g) => g.slug === slug);
            return article ? (
              <GuideArticle article={article} onNavigate={handleNavigate} />
            ) : (
              <GuidesHub onNavigate={handleNavigate} />
            );
          })()
        ) : (
          <>
            {/* Hero & Converter Container */}
            <section id="converter" className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 overflow-hidden">
              {/* Subtle Ambient Backdrops */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-blue-400/10 via-indigo-400/5 to-transparent blur-3xl pointer-events-none -z-10" />

              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Dynamic Title & Badge per Sub-tool */}
                <div className="text-center mb-10">
                  {currentPath === '/es/convertir-pdf-a-word' ? (
                    <>
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <span>100% Gratis • Sin Registro • Sin Correo • Conversión Privada</span>
                      </div>
                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                        Convertir <span className="text-red-500">PDF</span> a{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500">
                          Word Gratis (Sin Registro)
                        </span>
                      </h1>
                      <p className="mt-5 text-base sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Convierte tus documentos PDF a archivos Word editables (DOCX) en segundos con total privacidad en el navegador. Sin registro ni límites.
                      </p>
                    </>
                  ) : currentPath === '/pdf-to-word-no-sign-up' ? (
                    <>
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
                        <Sparkles className="w-4 h-4 text-emerald-500" />
                        <span>100% Free • No Sign Up • No Email Required • Instant DOCX</span>
                      </div>
                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                        PDF to Word converter free, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600">no sign up</span>
                      </h1>
                      <p className="mt-5 text-base sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Convert any PDF into editable Word (DOCX) format with no sign up, no email address, and no account required. 100% free and private in-browser conversion.
                      </p>
                    </>
                  ) : currentPath === '/pdf-to-word-without-changing-format' ? (
                    <>
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
                        <Sparkles className="w-4 h-4 text-blue-500" />
                        <span>100% Free • Precise Formatting • Layout &amp; Table Preservation</span>
                      </div>
                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                        Convert PDF to Word <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500">Without Changing Format</span>
                      </h1>
                      <p className="mt-5 text-base sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Keep your original typography, multi-column tables, line baselines, bullet points, and margins 100% intact with zero server uploads.
                      </p>
                    </>
                  ) : currentPath === '/convert-locked-pdf-to-word' ? (
                    <>
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/70 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <span>100% Free • Password Decryption • Client-Side Security</span>
                      </div>
                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                        Convert <span className="text-amber-500">Locked PDF</span> to{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500">
                          Word Online
                        </span>
                      </h1>
                      <p className="mt-5 text-base sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Decrypt password-protected or restricted PDF documents and export editable Word (DOCX) files with 100% in-browser confidentiality.
                      </p>
                    </>
                  ) : currentPath === '/pdf-to-docx' ? (
                    <>
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
                        <Sparkles className="w-4 h-4 text-blue-500" />
                        <span>100% Free • Native DOCX Export • ISO/IEC 29500 Standard</span>
                      </div>
                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                        Convert <span className="text-red-500">PDF</span> to{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500">
                          DOCX Online
                        </span>
                      </h1>
                      <p className="mt-5 text-base sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Convert any PDF into Microsoft Word Office OpenXML (.docx) format with high accuracy. 100% client-side privacy.
                      </p>
                    </>
                  ) : currentPath === '/scanned-pdf-to-word' ? (
                    <>
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
                        <Sparkles className="w-4 h-4 text-purple-500" />
                        <span>100% Free • OCR Technology • Paper Scans to Word • No Account</span>
                      </div>
                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                        Scanned PDF to Word <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600">with OCR</span>
                      </h1>
                      <p className="mt-5 text-base sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Extract selectable text, headings, and tables from scanned documents and images into editable Word files.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <span>100% Free • Fast In-Browser Conversion • 100% Private</span>
                      </div>
                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                        Convert <span className="text-red-500">PDF</span> to{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500">
                          Word Online
                        </span>
                      </h1>
                      <p className="mt-5 text-base sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Transform any PDF document into an editable Microsoft Word (DOCX) file with high accuracy. Protected by 100% client-side privacy.
                      </p>

                      {/* Quick Trending Tools Badges (Passes PageRank to Scanned OCR and No Sign Up) */}
                      <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
                        <span className="text-slate-400 font-semibold mr-1 flex items-center gap-1">
                          <span>⚡</span> <span className="text-slate-500 dark:text-slate-400">Popular:</span>
                        </span>
                        <a
                          href="/pdf-to-word-no-sign-up"
                          onClick={(e) => { e.preventDefault(); handleNavigate('/pdf-to-word-no-sign-up'); }}
                          className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 hover:border-emerald-500 font-semibold transition shadow-sm"
                        >
                          PDF to Word converter free, no sign up
                        </a>
                        <a
                          href="/scanned-pdf-to-word"
                          onClick={(e) => { e.preventDefault(); handleNavigate('/scanned-pdf-to-word'); }}
                          className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-400 hover:border-purple-500 font-semibold transition shadow-sm"
                        >
                          Scanned PDF to Word with OCR
                        </a>
                        <a
                          href="/pdf-to-word-without-changing-format"
                          onClick={(e) => { e.preventDefault(); handleNavigate('/pdf-to-word-without-changing-format'); }}
                          className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-400 hover:border-blue-500 font-semibold transition shadow-sm"
                        >
                          Keep Formatting
                        </a>
                        <a
                          href="/convert-locked-pdf-to-word"
                          onClick={(e) => { e.preventDefault(); handleNavigate('/convert-locked-pdf-to-word'); }}
                          className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 hover:border-amber-500 font-semibold transition shadow-sm"
                        >
                          Locked PDF
                        </a>
                      </div>
                    </>
                  )}
                </div>

                {/* Format Preservation Feature Banner */}
                {currentPath === '/es/convertir-pdf-a-word' ? (
                  <div className="mb-6 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                        <SlidersHorizontal className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                            Modo de Conservación de Formato
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            Activo • Cero Distorsión
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Reconstruye fuentes originales, tablas cuadriculadas, márgenes, interlineado y encabezados sin alterar el formato.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-300 self-start sm:self-center">
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Fuentes Coincidentes
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Tablas Conservadas
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Márgenes Intactos
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="mb-6 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                        <SlidersHorizontal className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                            Format Preservation Mode
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            Active • Zero Distortion
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Reconstructs original fonts, table grids, margins, line spacing, and headings without changing format.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-300 self-start sm:self-center">
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Fonts Matched
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Tables Retained
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Margins Kept
                      </span>
                    </div>
                  </div>
                )}

                {/* Interactive Tool Area - Designated functional container */}
                <div id="interactive-converter-tool" aria-label="Interactive File Conversion Utility">
                  {/* DropZone Section */}
                  <div className="mb-8">
                    <DropZone
                      onFilesSelected={handleFilesSelected}
                      onLoadSample={handleLoadSample}
                      isProcessing={isConvertingAny}
                      isSpanish={currentPath === '/es/convertir-pdf-a-word'}
                    />
                  </div>

                  {/* Queue & Conversion Action Area */}
                  {queue.length > 0 && (
                    <div className="space-y-4 animate-fadeIn">
                      <BatchActionBar
                        items={queue}
                        onConvertAll={handleConvertAll}
                        onDownloadAllZip={handleDownloadAllZip}
                        onClearAll={handleClearAll}
                        isConvertingAny={isConvertingAny}
                      />

                      <div className="space-y-3">
                        {queue.map((item) => (
                          <FileItemCard
                            key={item.id}
                            item={item}
                            onConvert={handleConvertSingle}
                            onRemove={handleRemoveFile}
                            onDownload={downloadDocx}
                            onPreviewText={(target) => setPreviewItem(target)}
                            onUpdatePages={handleUpdatePages}
                            onUpdatePassword={handleUpdatePassword}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Informative Sub-tool Content Sections */}
            {currentPath === '/es/convertir-pdf-a-word' ? (
              <SpanishPageContent />
            ) : currentPath === '/pdf-to-word-no-sign-up' ? (
              <>
                <NoSignUpPageContent />
                <HowItWorksSection />
                <ComparisonSection />
                <FaqSection />
              </>
            ) : currentPath === '/pdf-to-word-without-changing-format' ? (
              <>
                <WithoutChangingFormatPageContent />
                <HowItWorksSection />
                <ComparisonSection />
                <FaqSection />
              </>
            ) : currentPath === '/convert-locked-pdf-to-word' ? (
              <>
                <LockedPdfPageContent />
                <HowItWorksSection />
                <ComparisonSection />
                <FaqSection />
              </>
            ) : currentPath === '/pdf-to-docx' ? (
              <>
                <DocxPageContent />
                <HowItWorksSection />
                <ComparisonSection />
                <FaqSection />
              </>
            ) : currentPath === '/scanned-pdf-to-word' ? (
              <>
                <ScannedPageContent />
                <HowItWorksSection />
                <FeaturesSection />
                <FaqSection />
              </>
            ) : (
              <>
                <HowItWorksSection />
                <FeaturesSection />
                <ComparisonSection />
                <SeoContentSection />
                <FaqSection />
              </>
            )}
          </>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenConsent={() => setIsConsentOpen(true)}
      />

      {/* Consent & Cookie Preferences Banner */}
      <ConsentBanner
        isOpenManually={isConsentOpen}
        onCloseManual={() => setIsConsentOpen(false)}
      />

      {/* Extracted Text Preview Modal */}
      <TextPreviewModal
        item={previewItem}
        onClose={() => setPreviewItem(null)}
        onDownload={downloadDocx}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-2xl text-xs sm:text-sm font-medium flex items-center gap-2.5 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
