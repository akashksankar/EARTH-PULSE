import React, { useState, useEffect } from 'react';
import { Search, X, Globe, Newspaper, BookOpen, ShieldAlert, Eye, ChevronRight } from 'lucide-react';
import { VerificationBadge } from './VerificationBadge';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (type: string, id: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{
    countries: any[];
    news: any[];
    research: any[];
    events: any[];
  }>({ countries: [], news: [], research: [], events: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults({ countries: [], news: [], research: [], events: [] });
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-16 px-4">
      <div className="bg-[#12151c] border border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden space-y-4">
        
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-800">
          <Search className="w-5 h-5 text-emerald-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search countries, news stories, research papers, events..."
            className="w-full bg-transparent text-sm font-mono text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-white bg-slate-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-6 font-mono text-xs">
          {loading && (
            <div className="text-center py-6 text-slate-400 animate-pulse">
              Searching EARTH//PULSE global index...
            </div>
          )}

          {!loading && query && (
            <>
              {/* Countries */}
              {results.countries.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-slate-400 uppercase flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Countries ({results.countries.length})</span>
                  </div>
                  {results.countries.map((c) => (
                    <div
                      key={c.code}
                      onClick={() => {
                        onSelectResult('country', c.code);
                        onClose();
                      }}
                      className="p-3 rounded-lg bg-slate-950 border border-slate-800 hover:border-emerald-500/50 cursor-pointer flex items-center justify-between text-slate-200"
                    >
                      <div className="flex items-center gap-2">
                        <span>{c.flagEmoji}</span>
                        <span className="font-bold">{c.name}</span>
                        <span className="text-slate-400">({c.officialName})</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </div>
                  ))}
                </div>
              )}

              {/* Research */}
              {results.research.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-slate-400 uppercase flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                    <span>Scientific Research ({results.research.length})</span>
                  </div>
                  {results.research.map((r) => (
                    <div
                      key={r.id}
                      onClick={() => {
                        onSelectResult('research', r.id);
                        onClose();
                      }}
                      className="p-3 rounded-lg bg-slate-950 border border-slate-800 hover:border-purple-500/50 cursor-pointer flex items-center justify-between text-slate-200"
                    >
                      <div>
                        <div className="font-bold line-clamp-1">{r.title}</div>
                        <div className="text-slate-400 text-[10px]">{r.authors.join(', ')} • {r.institution}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </div>
                  ))}
                </div>
              )}

              {/* News */}
              {results.news.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-slate-400 uppercase flex items-center gap-2">
                    <Newspaper className="w-3.5 h-3.5 text-sky-400" />
                    <span>Environmental News ({results.news.length})</span>
                  </div>
                  {results.news.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        onSelectResult('news', n.id);
                        onClose();
                      }}
                      className="p-3 rounded-lg bg-slate-950 border border-slate-800 hover:border-sky-500/50 cursor-pointer flex items-center justify-between text-slate-200"
                    >
                      <div>
                        <div className="font-bold line-clamp-1">{n.title}</div>
                        <div className="text-slate-400 text-[10px]">{n.source} • {n.location.countryName}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </div>
                  ))}
                </div>
              )}

              {/* Events */}
              {results.events.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-slate-400 uppercase flex items-center gap-2">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                    <span>Live Events ({results.events.length})</span>
                  </div>
                  {results.events.map((e) => (
                    <div
                      key={e.id}
                      onClick={() => {
                        onSelectResult('event', e.id);
                        onClose();
                      }}
                      className="p-3 rounded-lg bg-slate-950 border border-slate-800 hover:border-rose-500/50 cursor-pointer flex items-center justify-between text-slate-200"
                    >
                      <div>
                        <div className="font-bold line-clamp-1">{e.title}</div>
                        <div className="text-rose-400 text-[10px] uppercase font-bold">{e.severity} • {e.category}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {!query && (
            <div className="text-center py-10 text-slate-500">
              Type any query above to search global platform index.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
