import React from 'react';
import { BookOpen, Clock, Calendar, ArrowRight, ShieldCheck, FileText, CheckCircle2, Search } from 'lucide-react';
import { GUIDES_DATA } from '../data/guidesData';

interface GuidesHubProps {
  onNavigate: (path: string) => void;
}

export const GuidesHub: React.FC<GuidesHubProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredGuides = GUIDES_DATA.filter((guide) => {
    const q = searchQuery.toLowerCase();
    return (
      guide.title.toLowerCase().includes(q) ||
      guide.description.toLowerCase().includes(q) ||
      guide.category.toLowerCase().includes(q)
    );
  });

  const handleGuideClick = (slug: string) => {
    onNavigate(`/guides/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-blue-200 dark:border-blue-800">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Document Knowledge Base</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          PDF &amp; Document Conversion <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500">Guides</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          In-depth technical guides, formatting tutorials, security research, and practical walkthroughs published by the PDFtoWordFree engineering and typography desk.
        </p>

        {/* Search Input */}
        <div className="mt-8 max-w-md mx-auto relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides (e.g., formatting, passwords, OCR, privacy)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Featured Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {filteredGuides.map((guide) => (
          <article
            key={guide.slug}
            onClick={() => handleGuideClick(guide.slug)}
            className="group cursor-pointer bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Meta Top: Category + Read Time */}
              <div className="flex items-center justify-between text-xs font-semibold mb-4">
                <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50">
                  {guide.category}
                </span>
                <span className="flex items-center gap-1 text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  {guide.readTime}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-3 leading-snug">
                {guide.title}
              </h2>

              {/* Excerpt */}
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 line-clamp-3">
                {guide.summary}
              </p>
            </div>

            {/* Author + Read Action */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="text-xl" role="img" aria-label="avatar">
                  {guide.author.avatar}
                </span>
                <div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200">
                    {guide.author.name}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Updated {guide.lastUpdated}
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1 font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                <span>Read Guide</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredGuides.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
          <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No guides found</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Try searching for other terms like formatting, security, OCR, or passwords.</p>
        </div>
      )}

      {/* Editorial Standards Notice */}
      <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              Editorial Quality &amp; Technical Accuracy
            </h4>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              All articles are researched, written, and verified by document processing engineers adhering to ISO 32000 (PDF) and ISO/IEC 29500 (DOCX) specifications.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('/')}
          className="shrink-0 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-blue-500/20"
        >
          Try Free Converter
        </button>
      </div>
    </div>
  );
};
