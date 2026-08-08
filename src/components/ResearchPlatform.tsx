import React, { useState } from 'react';
import { ResearchPaper, ResearcherProfile, UserRole } from '../types';
import { MOCK_RESEARCH, MOCK_RESEARCHERS } from '../data/mockData';
import {
  BookOpen,
  Search,
  Filter,
  Download,
  Bookmark,
  Plus,
  Users,
  Building,
  FileText,
  MapPin,
  Calendar,
  X,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';

interface ResearchPlatformProps {
  userRole: UserRole;
  onSavePaper?: (paper: ResearchPaper) => void;
  savedPaperIds?: string[];
}

export const ResearchPlatform: React.FC<ResearchPlatformProps> = ({
  userRole,
  onSavePaper,
  savedPaperIds = [],
}) => {
  const [activeTab, setActiveTab] = useState<'papers' | 'researchers'>('papers');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPaper, setSelectedPaper] = useState<ResearchPaper | null>(null);
  const [selectedResearcher, setSelectedResearcher] = useState<ResearcherProfile | null>(null);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  // New paper form state
  const [newPaper, setNewPaper] = useState({
    title: '',
    abstract: '',
    authors: '',
    institution: '',
    category: 'Rainfall',
    region: '',
    keywords: '',
  });

  const categories = ['All', 'Rainfall', 'Biodiversity', 'Climate', 'Water Stress'];

  const filteredPapers = MOCK_RESEARCH.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPaper.title || !newPaper.abstract) return;

    const paperObj: ResearchPaper = {
      id: `res-${Date.now()}`,
      title: newPaper.title,
      abstract: newPaper.abstract,
      authors: newPaper.authors.split(',').map((a) => a.trim()),
      institution: newPaper.institution || 'Independent Research',
      publishedAt: new Date().toISOString().split('T')[0],
      category: newPaper.category as any,
      geographicRegion: newPaper.region || 'Global',
      citationsCount: 0,
      keywords: newPaper.keywords.split(',').map((k) => k.trim()),
      referencesCount: 12,
    };

    MOCK_RESEARCH.unshift(paperObj);
    setUploadModalOpen(false);
    setNewPaper({ title: '', abstract: '', authors: '', institution: '', category: 'Rainfall', region: '', keywords: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-[#11141c] border border-slate-800 shadow-xl">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-purple-400" />
            <span>SCIENTIFIC RESEARCH REPOSITORY</span>
          </h2>
          <p className="text-xs font-mono text-slate-400">
            Peer-reviewed papers, open environmental datasets, and institutional climate research.
          </p>
        </div>

        {/* Upload Research Button for Researchers & Professors */}
        {(userRole === 'researcher' || userRole === 'admin' || userRole === 'ecologist') && (
          <button
            onClick={() => setUploadModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-mono font-bold text-xs shadow-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Research Paper</span>
          </button>
        )}
      </div>

      {/* Tabs & Search controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 font-mono text-xs">
          <button
            onClick={() => setActiveTab('papers')}
            className={`px-4 py-2 rounded-lg font-bold transition-colors ${
              activeTab === 'papers'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Research Papers ({MOCK_RESEARCH.length})
          </button>
          <button
            onClick={() => setActiveTab('researchers')}
            className={`px-4 py-2 rounded-lg font-bold transition-colors ${
              activeTab === 'researchers'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Researchers & Faculty ({MOCK_RESEARCHERS.length})
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search research or topics..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>

      {/* Main Papers / Researchers Content */}
      {activeTab === 'papers' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPapers.map((paper) => (
            <div
              key={paper.id}
              className="p-6 rounded-xl bg-[#11141c] border border-slate-800 hover:border-purple-500/50 transition-all shadow-lg flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase">
                    {paper.category}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    {paper.publishedAt}
                  </span>
                </div>

                <h3
                  onClick={() => setSelectedPaper(paper)}
                  className="font-sans font-bold text-base text-slate-100 hover:text-purple-300 cursor-pointer transition-colors leading-snug"
                >
                  {paper.title}
                </h3>

                <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>{paper.authors.join(', ')}</span>
                </div>

                <div className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-slate-500" />
                  <span>{paper.institution}</span>
                </div>

                <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed pt-1">{paper.abstract}</p>
              </div>

              {/* Keywords */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {paper.keywords.map((kw) => (
                  <span key={kw} className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-slate-400 border border-slate-800">
                    #{kw}
                  </span>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                <span className="text-purple-400 font-bold">{paper.citationsCount} Citations</span>

                <div className="flex items-center gap-2">
                  {onSavePaper && (
                    <button
                      onClick={() => onSavePaper(paper)}
                      className={`p-1.5 rounded border ${
                        savedPaperIds.includes(paper.id)
                          ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                      title="Save to My Earth Collections"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedPaper(paper)}
                    className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-1.5 transition-colors text-xs"
                  >
                    <span>Read Paper</span>
                    <FileText className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Researchers Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_RESEARCHERS.map((researcher) => (
            <div
              key={researcher.id}
              className="p-6 rounded-xl bg-[#11141c] border border-slate-800 space-y-4 shadow-lg flex items-start gap-4"
            >
              <img
                src={researcher.avatar}
                alt={researcher.name}
                className="w-16 h-16 rounded-xl object-cover border border-slate-700 flex-shrink-0"
              />
              <div className="space-y-2 flex-1">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-mono font-bold text-base text-slate-100">{researcher.name}</h3>
                    {researcher.verified && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <div className="text-xs font-mono text-purple-300">{researcher.title}</div>
                  <div className="text-xs font-mono text-slate-400">{researcher.institution}</div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{researcher.bio}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {researcher.researchAreas.map((area) => (
                    <span key={area} className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-emerald-400 border border-slate-800">
                      {area}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{researcher.publicationsCount} Publications</span>
                  <span>{researcher.followersCount} Followers</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Selected Paper Modal */}
      {selectedPaper && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#12151c] border border-slate-800 rounded-2xl max-w-3xl w-full p-6 sm:p-8 max-h-[85vh] overflow-y-auto shadow-2xl space-y-6">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <span className="px-3 py-1 rounded text-xs font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase">
                {selectedPaper.category} • SCIENTIFIC PAPER
              </span>
              <button
                onClick={() => setSelectedPaper(null)}
                className="p-1 rounded text-slate-400 hover:text-white bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="text-2xl font-bold font-sans text-slate-100">{selectedPaper.title}</h2>

            <div className="space-y-1 text-xs font-mono text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div><strong>Authors:</strong> {selectedPaper.authors.join(', ')}</div>
              <div><strong>Institution:</strong> {selectedPaper.institution}</div>
              <div><strong>Region:</strong> {selectedPaper.geographicRegion}</div>
              <div><strong>Published:</strong> {selectedPaper.publishedAt}</div>
            </div>

            <div className="space-y-2">
              <h4 className="font-mono font-bold text-xs text-slate-300 uppercase">Abstract</h4>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">{selectedPaper.abstract}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs font-mono">
              <span className="text-slate-400">{selectedPaper.citationsCount} Citations • {selectedPaper.referencesCount} References</span>
              <button
                onClick={() => alert('PDF download initiated from open repository.')}
                className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Paper</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Paper Modal */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#12151c] border border-slate-800 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-mono font-bold text-lg text-slate-100 flex items-center gap-2">
                <Plus className="w-5 h-5 text-purple-400" />
                <span>Publish Scientific Research Paper</span>
              </h3>
              <button onClick={() => setUploadModalOpen(false)} className="p-1 rounded text-slate-400 hover:text-white bg-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4 font-mono text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Paper Title *</label>
                <input
                  type="text"
                  required
                  value={newPaper.title}
                  onChange={(e) => setNewPaper({ ...newPaper, title: e.target.value })}
                  placeholder="e.g. Sub-surface Soil Moisture Sensors in Watershed Resilience..."
                  className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Abstract *</label>
                <textarea
                  required
                  rows={4}
                  value={newPaper.abstract}
                  onChange={(e) => setNewPaper({ ...newPaper, abstract: e.target.value })}
                  placeholder="Summarize research methodology, datasets, and primary findings..."
                  className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Authors (comma separated)</label>
                  <input
                    type="text"
                    value={newPaper.authors}
                    onChange={(e) => setNewPaper({ ...newPaper, authors: e.target.value })}
                    placeholder="Dr. Jane Doe, Prof. Smith"
                    className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Institution</label>
                  <input
                    type="text"
                    value={newPaper.institution}
                    onChange={(e) => setNewPaper({ ...newPaper, institution: e.target.value })}
                    placeholder="University / Institute"
                    className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Category</label>
                  <select
                    value={newPaper.category}
                    onChange={(e) => setNewPaper({ ...newPaper, category: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-purple-500"
                  >
                    <option value="Rainfall">Rainfall / Hydrology</option>
                    <option value="Biodiversity">Biodiversity</option>
                    <option value="Climate">Climate Change</option>
                    <option value="Water Stress">Water Stress</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Geographic Region</label>
                  <input
                    type="text"
                    value={newPaper.region}
                    onChange={(e) => setNewPaper({ ...newPaper, region: e.target.value })}
                    placeholder="e.g. Western Ghats, India"
                    className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setUploadModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold"
                >
                  Publish Research
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
