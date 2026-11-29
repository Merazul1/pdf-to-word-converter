import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

interface ConsentBannerProps {
  isOpenManually?: boolean;
  onCloseManual?: () => void;
}

export const ConsentBanner: React.FC<ConsentBannerProps> = ({
  isOpenManually = false,
  onCloseManual,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (isOpenManually) {
      setIsVisible(true);
      setShowDetails(true);
    }
  }, [isOpenManually]);

  const handleAcceptAll = () => {
    localStorage.setItem(
      'cookie_consent',
      JSON.stringify({ essential: true, analytics: true, ads: true, timestamp: Date.now() })
    );
    setIsVisible(false);
    onCloseManual?.();
  };

  const handleRejectNonEssential = () => {
    localStorage.setItem(
      'cookie_consent',
      JSON.stringify({ essential: true, analytics: false, ads: false, timestamp: Date.now() })
    );
    setIsVisible(false);
    onCloseManual?.();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-5 bg-slate-900/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-800 text-white shadow-2xl animate-fadeIn">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <div className="w-8 h-8 rounded-xl bg-blue-600/30 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
            <Cookie className="w-4 h-4" />
          </div>
          <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p className="font-semibold text-white mb-0.5">Privacy &amp; Cookie Consent</p>
            <p>
              PDFtoWordFree uses essential local browser memory to process document conversions client-side with zero server uploads, alongside advertising and analytics cookies (Google AdSense) to deliver free tools in accordance with GDPR and UK regulations.
            </p>
            {showDetails && (
              <div className="mt-3 pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div className="p-2 rounded bg-slate-800/60">
                  <span className="font-bold text-emerald-400">✓ Essential:</span> Local in-browser conversion memory.
                </div>
                <div className="p-2 rounded bg-slate-800/60">
                  <span className="font-bold text-blue-400">⚡ Analytics:</span> Anonymous aggregate performance data.
                </div>
                <div className="p-2 rounded bg-slate-800/60">
                  <span className="font-bold text-purple-400">🎯 Advertising:</span> Google AdSense ads supporting free access.
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 self-end md:self-center">
          <button
            type="button"
            onClick={() => setShowDetails(!showDetails)}
            className="px-2.5 py-1.5 text-xs text-slate-400 hover:text-white underline transition-colors"
          >
            {showDetails ? 'Hide Details' : 'Preferences'}
          </button>
          <button
            type="button"
            onClick={handleRejectNonEssential}
            className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
          >
            Reject Non-Essential
          </button>
          <button
            type="button"
            onClick={handleAcceptAll}
            className="px-4 py-1.5 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/25 transition"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
};
