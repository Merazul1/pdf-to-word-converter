import React, { useState, useRef, useEffect } from 'react';
import {
  FileText,
  Moon,
  Sun,
  ShieldCheck,
  ChevronDown,
  Menu,
  X,
  FileCode,
  ScanText,
  Sparkles,
  UserX,
  Globe,
  SlidersHorizontal,
  Lock,
  Layers,
  CheckCircle2,
} from 'lucide-react';

interface ToolItem {
  name: string;
  path: string;
  icon: React.ElementType;
  badge?: string;
  desc: string;
}

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  isDarkMode,
  toggleTheme,
  currentPath,
  onNavigate,
}) => {
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const primaryTools: ToolItem[] = [
    {
      name: 'PDF to Word',
      path: '/',
      icon: FileText,
      badge: 'Fast',
      desc: 'Instant in-browser document conversion',
    },
    {
      name: 'No Sign Up',
      path: '/pdf-to-word-no-sign-up',
      icon: UserX,
      badge: 'Free',
      desc: 'Zero registration, email, or trials',
    },
    {
      name: 'Locked PDF',
      path: '/convert-locked-pdf-to-word',
      icon: Lock,
      badge: 'New',
      desc: 'Decrypt password-protected documents',
    },
    {
      name: 'Without Changing Format',
      path: '/pdf-to-word-without-changing-format',
      icon: SlidersHorizontal,
      badge: 'Exact',
      desc: 'Preserves fonts, tables, margins & alignment',
    },
  ];

  const secondaryTools: ToolItem[] = [
    {
      name: 'PDF to DOCX',
      path: '/pdf-to-docx',
      icon: FileCode,
      desc: 'Native ISO Office OpenXML format',
    },
    {
      name: 'Scanned PDF (OCR)',
      path: '/scanned-pdf-to-word',
      icon: ScanText,
      desc: 'Extract text from scanned PDFs & images',
    },
    {
      name: 'Español (PDF a Word)',
      path: '/es/convertir-pdf-a-word',
      icon: Globe,
      desc: 'Conversión gratuita sin registro',
    },
  ];

  const allTools = [...primaryTools, ...secondaryTools];

  const handleToolClick = (path: string) => {
    onNavigate(path);
    setIsToolsOpen(false);
    setIsMobileMenuOpen(false);
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    if (currentPath !== '/') {
      onNavigate('/');
      setTimeout(() => {
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md transition-colors shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleToolClick('/');
          }}
          className="flex items-center gap-3 group shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-blue-500 flex items-center justify-center shadow-md shadow-blue-500/25 text-white group-hover:scale-105 transition-transform">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                PDF<span className="text-blue-600 dark:text-blue-400">toWord</span>Free
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                .org
              </span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 hidden sm:block">
              100% In-Browser &bull; Zero Server Uploads
            </p>
          </div>
        </a>

        {/* Center Navigation: Tools Dropdown & Direct Action Links */}
        <nav className="hidden md:flex items-center gap-1.5 text-xs font-semibold">
          {/* All Tools Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsToolsOpen(!isToolsOpen)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all border ${
                isToolsOpen || currentPath !== '/'
                  ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800 shadow-sm'
                  : 'border-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Conversion Tools</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isToolsOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'
                }`}
              />
            </button>

            {/* Floating Dropdown Menu */}
            {isToolsOpen && (
              <div className="absolute top-full left-0 mt-2 w-[480px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 shadow-2xl shadow-slate-900/15 animate-fadeIn z-50">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
                      Main Converters
                    </div>
                    {primaryTools.map((t) => {
                      const Icon = t.icon;
                      const isActive = currentPath === t.path;
                      return (
                        <button
                          key={t.path}
                          onClick={() => handleToolClick(t.path)}
                          className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start gap-2.5 ${
                            isActive
                              ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 mt-0.5 text-blue-600 dark:text-blue-400">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-bold text-xs flex items-center gap-1.5">
                              <span>{t.name}</span>
                              {t.badge && (
                                <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                                  {t.badge}
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-normal mt-0.5 leading-snug">
                              {t.desc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
                      Specialized Formats
                    </div>
                    {secondaryTools.map((t) => {
                      const Icon = t.icon;
                      const isActive = currentPath === t.path;
                      return (
                        <button
                          key={t.path}
                          onClick={() => handleToolClick(t.path)}
                          className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start gap-2.5 ${
                            isActive
                              ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-bold text-xs">{t.name}</div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-normal mt-0.5 leading-snug">
                              {t.desc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 px-2">
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" /> 100% In-Browser Privacy
                  </span>
                  <span>No Registration Needed</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Direct Link: No Sign Up */}
          <button
            onClick={() => handleToolClick('/pdf-to-word-no-sign-up')}
            className={`px-3 py-2 rounded-xl transition-all ${
              currentPath === '/pdf-to-word-no-sign-up'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400'
            }`}
          >
            No Sign Up
          </button>

          {/* Quick Direct Link: Locked PDF */}
          <button
            onClick={() => handleToolClick('/convert-locked-pdf-to-word')}
            className={`flex items-center gap-1 px-3 py-2 rounded-xl transition-all ${
              currentPath === '/convert-locked-pdf-to-word'
                ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400'
            }`}
          >
            <Lock className="w-3 h-3 text-amber-500" />
            <span>Locked PDF</span>
          </button>

          {/* Direct Link: Guides Hub */}
          <button
            onClick={() => handleToolClick('/guides')}
            className={`px-3 py-2 rounded-xl transition-all ${
              currentPath === '/guides' || currentPath.startsWith('/guides/')
                ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400'
            }`}
          >
            Guides
          </button>

          {/* Guide Anchors */}
          <a
            href="#how-it-works"
            onClick={(e) => handleAnchorClick(e, '#how-it-works')}
            className="px-3 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            How It Works
          </a>
          <a
            href="#faq"
            onClick={(e) => handleAnchorClick(e, '#faq')}
            className="px-3 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            FAQ
          </a>
        </nav>

        {/* Right Section: Privacy Status Pill & Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Security Live Pill */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Zero Uploads &bull; Private</span>
          </div>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all hover:rotate-12"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 text-red-500" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-4 animate-fadeIn max-h-[80vh] overflow-y-auto">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">
            Conversion Tools
          </div>
          <div className="grid grid-cols-1 gap-1">
            {allTools.map((t) => {
              const Icon = t.icon;
              const isActive = currentPath === t.path;
              return (
                <button
                  key={t.path}
                  onClick={() => handleToolClick(t.path)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0 text-blue-600 dark:text-blue-400" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate">{t.name}</span>
                      {t.badge && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold">
                          {t.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] font-normal text-slate-400 truncate">
                      {t.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400 px-2">
            <button onClick={() => handleToolClick('/guides')} className="text-blue-600 dark:text-blue-400 font-bold">Knowledge Guides</button>
            <a href="#how-it-works" onClick={(e) => handleAnchorClick(e, '#how-it-works')}>How It Works</a>
            <a href="#features" onClick={(e) => handleAnchorClick(e, '#features')}>Features</a>
            <a href="#guide" onClick={(e) => handleAnchorClick(e, '#guide')}>Guide</a>
            <a href="#faq" onClick={(e) => handleAnchorClick(e, '#faq')}>FAQ</a>
          </div>
        </div>
      )}
    </header>
  );
};
