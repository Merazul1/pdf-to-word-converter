import React from 'react';
import { BookOpen, Clock, Calendar, ArrowLeft, ArrowRight, ShieldCheck, Share2, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';
import { GUIDES_DATA, type GuideArticleData } from '../data/guidesData';

interface GuideArticleProps {
  article: GuideArticleData;
  onNavigate: (path: string) => void;
}

export const GuideArticle: React.FC<GuideArticleProps> = ({ article, onNavigate }) => {
  const relatedArticles = GUIDES_DATA
    .filter((g) => g.slug !== article.slug)
    .sort((a, b) => (a.category === article.category ? -1 : 1))
    .slice(0, 3);
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-8 overflow-x-auto whitespace-nowrap">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-blue-600 transition-colors"
        >
          Home
        </a>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <a
          href="/guides"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/guides');
          }}
          className="hover:text-blue-600 transition-colors"
        >
          Guides
        </a>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[240px] sm:max-w-none">
          {article.title}
        </span>
      </nav>

      {/* Article Header */}
      <header className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-200 dark:border-blue-800">
          <span>{article.category}</span>
          <span>&bull;</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-6">
          {article.title}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-normal">
          {article.summary}
        </p>

        {/* Author & Verification Card */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-xs sm:text-sm">
          <div className="flex items-center gap-3">
            <span className="text-2xl" role="img" aria-label="Author avatar">
              {article.author.avatar}
            </span>
            <div>
              <div className="font-bold text-slate-900 dark:text-white">
                {article.author.name}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {article.author.role}
              </div>
            </div>
          </div>

          <div className="text-right text-xs text-slate-500 dark:text-slate-400">
            <div>Published: {article.publishDate}</div>
            <div className="text-emerald-600 dark:text-emerald-400 font-medium">Last reviewed: {article.lastUpdated}</div>
          </div>
        </div>
      </header>

      {/* Table of Contents Box */}
      <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 mb-12">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-600" />
          <span>In this Article (Table of Contents)</span>
        </h2>
        <ol className="space-y-2 text-xs sm:text-sm">
          {article.tableOfContents.map((item, idx) => (
            <li key={item.id} className="flex items-center gap-2">
              <span className="text-blue-600 dark:text-blue-400 font-bold text-xs">{idx + 1}.</span>
              <a
                href={`#${item.id}`}
                className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ol>
      </div>

      {/* Rich Article Content Body */}
      <div
        className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed space-y-6 [&>section]:mb-12 [&>section>h2]:text-2xl [&>section>h2]:sm:text-3xl [&>section>h2]:font-bold [&>section>h2]:text-slate-900 [&>section>h2]:dark:text-white [&>section>h2]:mb-4 [&>section>h2]:tracking-tight [&>section>p]:mb-4 [&>section>ul]:list-disc [&>section>ul]:list-inside [&>section>ul]:space-y-2 [&>section>ol]:list-decimal [&>section>ol]:list-inside [&>section>ol]:space-y-2.5 [&_a]:text-blue-600 [&_a]:dark:text-blue-400 [&_a]:underline [&_.guide-callout]:p-5 [&_.guide-callout]:rounded-2xl [&_.guide-callout]:my-6 [&_.guide-callout.info]:bg-blue-50 [&_.guide-callout.info]:dark:bg-blue-950/40 [&_.guide-callout.info]:border [&_.guide-callout.info]:border-blue-200 [&_.guide-callout.info]:dark:border-blue-900 [&_.guide-callout.success]:bg-emerald-50 [&_.guide-callout.success]:dark:bg-emerald-950/40 [&_.guide-callout.success]:border [&_.guide-callout.success]:border-emerald-200 [&_.guide-callout.success]:dark:border-emerald-900"
        dangerouslySetInnerHTML={{ __html: article.contentHtml }}
      />

      {/* Embedded Action Box */}
      <div className="my-12 p-8 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold mb-2">
            Put This Guide into Practice
          </h3>
          <p className="text-xs sm:text-sm text-blue-100 max-w-md">
            Convert your PDF documents directly in your web browser. 100% private, free forever, and zero server uploads.
          </p>
        </div>
        <button
          onClick={() => {
            onNavigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="shrink-0 px-6 py-3 rounded-2xl bg-white text-blue-600 font-bold text-sm hover:bg-blue-50 transition-all shadow-md"
        >
          Open Free Converter
        </button>
      </div>

      {/* Guide Specific FAQ Section */}
      {article.faq && article.faq.length > 0 && (
        <section id="faq" className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>Guide FAQs</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {article.faq.map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6"
              >
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {item.q}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: item.a }} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Technical Guides */}
      <section className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6">
          Related Technical Guides &amp; Deep-Dives
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedArticles.map((rel) => (
            <a
              key={rel.slug}
              href={`/guides/${rel.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/guides/${rel.slug}`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="block p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all shadow-sm group"
            >
              <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block mb-2">
                {rel.category} &bull; {rel.readTime}
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                {rel.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                {rel.summary}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Back to Guides CTA */}
      <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs sm:text-sm font-semibold">
        <button
          onClick={() => {
            onNavigate('/guides');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Guides</span>
        </button>

        <button
          onClick={() => {
            onNavigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline"
        >
          <span>Try PDF to Word Free</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
