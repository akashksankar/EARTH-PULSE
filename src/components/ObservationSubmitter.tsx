import React, { useState } from 'react';
import { Observation, UserRole } from '../types';
import { MOCK_OBSERVATIONS } from '../data/mockData';
import { VerificationBadge } from './VerificationBadge';
import {
  Eye,
  Plus,
  MapPin,
  Calendar,
  FileText,
  Upload,
  CheckCircle2,
  AlertCircle,
  Clock,
  Filter,
  X,
  ShieldCheck,
} from 'lucide-react';

interface ObservationSubmitterProps {
  userRole: UserRole;
}

export const ObservationSubmitter: React.FC<ObservationSubmitterProps> = ({ userRole }) => {
  const [observations, setObservations] = useState<Observation[]>(MOCK_OBSERVATIONS);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // New Observation Form State
  const [form, setForm] = useState({
    title: '',
    category: 'Water' as Observation['category'],
    country: 'India',
    state: '',
    description: '',
    docName: '',
  });

  const categories = [
    'All',
    'Wildlife',
    'Pollution',
    'Deforestation',
    'Water',
    'Fire',
    'Coastal',
    'Biodiversity',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.description) return;

    const newObs: Observation = {
      id: `obs-${Date.now()}`,
      title: form.title,
      category: form.category,
      location: {
        countryCode: form.country === 'India' ? 'IN' : 'BR',
        countryName: form.country,
        stateProvince: form.state || 'Local Region',
        coordinates: { lat: 10.8505, lng: 76.2711 },
      },
      date: new Date().toISOString().split('T')[0],
      description: form.description,
      imageUrls: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'],
      supportingDocName: form.docName || undefined,
      status: 'SUBMITTED',
      reporter: {
        name: userRole === 'researcher' ? 'Dr. Researcher' : 'Citizen Observer',
        role: userRole,
        handle: `${userRole}_reporter`,
      },
    };

    setObservations([newObs, ...observations]);
    setModalOpen(false);
    setForm({ title: '', category: 'Water', country: 'India', state: '', description: '', docName: '' });
  };

  const filteredObservations = observations.filter(
    (o) => selectedCategory === 'All' || o.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-[#11141c] border border-slate-800 shadow-xl">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 flex items-center gap-3">
            <Eye className="w-7 h-7 text-pink-400" />
            <span>CITIZEN SCIENCE FIELD OBSERVATIONS</span>
          </h2>
          <p className="text-xs font-mono text-slate-400">
            Structured environmental observation logging with verification pipeline and institutional review.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-pink-600 hover:bg-pink-500 text-white font-mono font-bold text-xs shadow-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Submit New Field Observation</span>
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-pink-500 text-slate-950 font-bold'
                : 'bg-[#11141c] border border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Observations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredObservations.map((obs) => (
          <div
            key={obs.id}
            className="p-6 rounded-xl bg-[#11141c] border border-slate-800 space-y-4 shadow-lg flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-pink-500/20 text-pink-300 border border-pink-500/30 uppercase">
                  {obs.category}
                </span>

                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    obs.status === 'VERIFIED'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : obs.status === 'UNDER REVIEW'
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {obs.status}
                </span>
              </div>

              {obs.imageUrls && obs.imageUrls[0] && (
                <div className="h-40 rounded-lg overflow-hidden border border-slate-800">
                  <img src={obs.imageUrls[0]} alt={obs.title} className="w-full h-full object-cover" />
                </div>
              )}

              <h3 className="font-sans font-bold text-base text-slate-100">{obs.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">{obs.description}</p>
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-2 font-mono text-xs text-slate-400">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  {obs.location.countryName} ({obs.location.stateProvince || 'Local'})
                </span>
                <span className="flex items-center gap-1 text-[11px]">
                  <Calendar className="w-3 h-3 text-slate-500" />
                  {obs.date}
                </span>
              </div>

              <div className="text-[11px] text-slate-500">
                Reported by <strong className="text-slate-300">@{obs.reporter.handle}</strong> ({obs.reporter.role})
              </div>

              {obs.verifiedBy && (
                <div className="text-[10px] text-emerald-400 flex items-center gap-1 pt-1 border-t border-slate-900">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Verified by: {obs.verifiedBy}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* New Observation Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#12151c] border border-slate-800 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-mono font-bold text-lg text-slate-100 flex items-center gap-2">
                <Plus className="w-5 h-5 text-pink-400" />
                <span>Submit Citizen Observation</span>
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-1 rounded text-slate-400 hover:text-white bg-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Observation Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Mangrove root erosion or unusual algal bloom..."
                  className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-pink-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as any })}
                    className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-pink-500"
                  >
                    {categories.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">State / Region</label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    placeholder="e.g. Kerala, India"
                    className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-pink-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Observation Details & Data *</label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe field conditions, sample test readings (pH, NTU, temp), or visual evidence..."
                  className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-pink-500"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-pink-600 hover:bg-pink-500 text-white font-bold"
                >
                  Submit Observation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
