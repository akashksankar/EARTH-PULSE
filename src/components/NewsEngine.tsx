import React, { useState } from 'react';
import { NewsArticle } from '../types';
import { MOCK_NEWS, MOCK_RESEARCH } from '../data/mockData';
import { VerificationBadge } from './VerificationBadge';
import {
  Newspaper,
  Filter,
  Search,
  ExternalLink,
  MapPin,
  Calendar,
  BookOpen,
  ArrowLeft,
  Share2,
  Bookmark,
  CheckCircle2,
} from 'lucide-react';

interface NewsEngineProps {
  onSelectArticle?: (article: NewsArticle) => void;
}

export const NewsEngine: React.FC<NewsEngineProps> = ({ onSelectArticle }) => {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [savedArticles, setSavedArticles] = useState<string[]>([]);

  const categories = [
    'All',
    'Biodiversity',
    'Climate',
    'Forest / Land Cover',
    'Ocean',
    'Air Quality',
    'Water',
  ];

  const filteredNews = MOCK_NEWS.filter((art) => {
    const matchesCategory = activeCategory === 'All' || art.category === activeCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const toggleSaveArticle = (id: string) => {
    setSavedArticles((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner or Back Button */}
      {selectedArticle ? (
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <button
            onClick={() => setSelectedArticle(null)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-mono transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400" />
            <span>Back to All Environmental News</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleSaveArticle(selectedArticle.id)}
              className={`p-2 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition-colors ${
                savedArticles.includes(selectedArticle.id)
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>{savedArticles.includes(selectedArticle.id) ? 'Saved' : 'Save Story'}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 flex items-center gap-3">
                <Newspaper className="w-7 h-7 text-purple-400" />
                <span>ENVIRONMENTAL NEWS ENGINE</span>
              </h2>
              <p className="text-xs font-mono text-slate-400 mt-1">
                Aggregated, deduplicated, and geo-classified environmental intelligence from verified public feeds.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search environmental news..."
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                  activeCategory === cat
                    ? 'bg-purple-500 text-slate-950 font-bold'
                    : 'bg-[#11141c] border border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Display */}
      {!selectedArticle ? (
        /* News Article Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredNews.map((article) => (
            <div
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="group cursor-pointer rounded-xl bg-[#11141c] border border-slate-800 hover:border-purple-500/50 transition-all shadow-lg overflow-hidden flex flex-col justify-between"
            >
              {article.imageUrl && (
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded bg-slate-950/90 backdrop-blur-md text-purple-300 border border-purple-500/30 font-mono text-xs font-bold uppercase">
                      {article.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <VerificationBadge status={article.verificationStatus} />
                  </div>
                </div>
              )}

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-sans font-bold text-lg text-slate-100 group-hover:text-purple-300 transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">{article.excerpt}</p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{article.location.countryName}</span>
                  </div>

                  <span className="text-purple-400 font-semibold flex items-center gap-1">
                    Read Story <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Editorial Full Article View */
        <article className="max-w-4xl mx-auto p-6 sm:p-10 rounded-2xl bg-[#11141c] border border-slate-800 shadow-2xl space-y-8 font-sans">
          
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="px-3 py-1 rounded text-xs font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase font-bold">
                {selectedArticle.category}
              </span>
              <VerificationBadge status={selectedArticle.verificationStatus} />
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-100 leading-tight">
              {selectedArticle.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 border-b border-slate-800 pb-4">
              <span>Source: <strong className="text-slate-200">{selectedArticle.source}</strong></span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {new Date(selectedArticle.publishedAt).toLocaleDateString()}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                {selectedArticle.location.countryName} ({selectedArticle.location.stateProvince || 'Regional'})
              </span>
            </div>
          </div>

          {selectedArticle.imageUrl && (
            <div className="rounded-xl overflow-hidden border border-slate-800 max-h-96">
              <img
                src={selectedArticle.imageUrl}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="text-sm sm:text-base text-slate-200 leading-relaxed whitespace-pre-line font-normal space-y-4">
            {selectedArticle.content}
          </div>

          {/* Related Peer Research Papers */}
          {selectedArticle.relatedResearchIds && selectedArticle.relatedResearchIds.length > 0 && (
            <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono">
              <div className="text-xs font-bold text-slate-200 uppercase flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-purple-400" />
                <span>LINKED SCIENTIFIC RESEARCH & PEER PAPERS</span>
              </div>
              <div className="space-y-2">
                {selectedArticle.relatedResearchIds.map((resId) => {
                  const paper = MOCK_RESEARCH.find((r) => r.id === resId);
                  if (!paper) return null;
                  return (
                    <div key={paper.id} className="p-3 rounded bg-[#11141c] border border-slate-800 text-xs">
                      <div className="font-bold text-slate-100">{paper.title}</div>
                      <div className="text-slate-400 mt-1">{paper.authors.join(', ')} • {paper.institution}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Attribution and Original Source Button */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
            <div className="text-slate-400">
              Aggregated from verified public source <strong className="text-slate-200">{selectedArticle.source}</strong>.
            </div>
            <a
              href={selectedArticle.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-2 transition-colors flex-shrink-0"
            >
              <span>Visit Original Source</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

        </article>
      )}

    </div>
  );
};
