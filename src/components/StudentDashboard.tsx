import React, { useState } from 'react';
import { SavedCollection, ResearchPaper, NewsArticle } from '../types';
import { MOCK_COLLECTIONS, MOCK_RESEARCH, MOCK_NEWS } from '../data/mockData';
import {
  Bookmark,
  FolderPlus,
  BookOpen,
  Newspaper,
  Trash2,
  Plus,
  Layers,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

interface StudentDashboardProps {
  savedPapers?: ResearchPaper[];
  savedArticles?: NewsArticle[];
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  savedPapers = [],
  savedArticles = [],
}) => {
  const [collections, setCollections] = useState<SavedCollection[]>(MOCK_COLLECTIONS);
  const [newColName, setNewColName] = useState('');
  const [newColDesc, setNewColDesc] = useState('');
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(MOCK_COLLECTIONS[0]?.id || null);

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName) return;

    const newCol: SavedCollection = {
      id: `col-${Date.now()}`,
      name: newColName,
      description: newColDesc || 'Custom research collection',
      itemCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      tags: ['StudentCollection'],
      items: [],
    };

    setCollections([newCol, ...collections]);
    setActiveCollectionId(newCol.id);
    setNewColName('');
    setNewColDesc('');
  };

  const activeCollection = collections.find((c) => c.id === activeCollectionId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Dashboard Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#11141c] border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-2">
              <Bookmark className="w-3.5 h-3.5" />
              <span>ACADEMIC WORKSPACE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100">MY EARTH COLLECTIONS</h2>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Organize research papers, news excerpts, regional telemetry, and field observations.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs text-center">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-emerald-400 font-bold text-lg">{savedPapers.length + 24}</div>
              <div className="text-[10px] text-slate-400">SAVED PAPERS</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-purple-400 font-bold text-lg">{savedArticles.length + 31}</div>
              <div className="text-[10px] text-slate-400">SAVED STORIES</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-amber-400 font-bold text-lg">12</div>
              <div className="text-[10px] text-slate-400">TOPICS FOLLOWED</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-cyan-400 font-bold text-lg">7</div>
              <div className="text-[10px] text-slate-400">REGIONS MONITORED</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Collections Sidebar & Creator */}
        <div className="space-y-6">
          
          {/* Create New Collection Box */}
          <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 space-y-4">
            <div className="font-mono text-xs font-bold text-slate-100 uppercase flex items-center gap-2">
              <FolderPlus className="w-4 h-4 text-emerald-400" />
              <span>Create New Collection</span>
            </div>

            <form onSubmit={handleCreateCollection} className="space-y-3 font-mono text-xs">
              <div>
                <input
                  type="text"
                  required
                  value={newColName}
                  onChange={(e) => setNewColName(e.target.value)}
                  placeholder="Collection name (e.g. Western Ghats)..."
                  className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <input
                  type="text"
                  value={newColDesc}
                  onChange={(e) => setNewColDesc(e.target.value)}
                  placeholder="Short description..."
                  className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Create Collection</span>
              </button>
            </form>
          </div>

          {/* List of Collections */}
          <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 space-y-3">
            <div className="font-mono text-xs font-bold text-slate-200 uppercase flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              <span>MY RESEARCH FOLDERS ({collections.length})</span>
            </div>

            <div className="space-y-2">
              {collections.map((col) => (
                <button
                  key={col.id}
                  onClick={() => setActiveCollectionId(col.id)}
                  className={`w-full text-left p-3.5 rounded-lg font-mono text-xs transition-all ${
                    activeCollectionId === col.id
                      ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold'
                      : 'bg-slate-950 border border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{col.name}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-slate-900 border border-slate-800 text-slate-400">
                      {col.items.length} items
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-normal mt-1 line-clamp-1">{col.description}</div>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Collection Items Detail Area */}
        <div className="lg:col-span-2 space-y-6">
          {activeCollection ? (
            <div className="p-6 rounded-2xl bg-[#11141c] border border-slate-800 space-y-6 shadow-xl">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono font-bold text-xl text-slate-100">{activeCollection.name}</h3>
                  <span className="text-xs font-mono text-slate-400">Created: {activeCollection.createdAt}</span>
                </div>
                <p className="text-xs font-mono text-slate-400">{activeCollection.description}</p>
              </div>

              {activeCollection.items.length === 0 ? (
                <div className="p-12 text-center text-xs font-mono text-slate-500 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <Bookmark className="w-8 h-8 text-slate-600 mx-auto" />
                  <div>This collection is currently empty.</div>
                  <div className="text-slate-400">Save articles or research papers while browsing EARTH//PULSE.</div>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeCollection.items.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/40 transition-colors flex items-center justify-between gap-4 font-mono text-xs"
                    >
                      <div className="space-y-1">
                        <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase font-bold">
                          {item.type}
                        </span>
                        <div className="font-bold text-slate-100 text-sm">{item.title}</div>
                        <div className="text-slate-400 text-[11px]">{item.subtitle}</div>
                      </div>

                      <button
                        onClick={() => {
                          const updated = collections.map((c) =>
                            c.id === activeCollection.id
                              ? { ...c, items: c.items.filter((i) => i.id !== item.id) }
                              : c
                          );
                          setCollections(updated);
                        }}
                        className="p-2 rounded text-slate-500 hover:text-rose-400 hover:bg-slate-900"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="p-12 text-center text-xs font-mono text-slate-500 bg-[#11141c] rounded-2xl border border-slate-800">
              Select or create a collection on the left.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
