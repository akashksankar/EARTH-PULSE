import React, { useState } from 'react';
import { Observation, CommunityPost } from '../types';
import { MOCK_OBSERVATIONS, MOCK_COMMUNITY_POSTS } from '../data/mockData';
import { VerificationBadge } from './VerificationBadge';
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Activity,
  Database,
  Users,
  RefreshCw,
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const [obsList, setObsList] = useState<Observation[]>(MOCK_OBSERVATIONS);

  const handleVerify = (id: string, newStatus: Observation['status']) => {
    setObsList((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: newStatus, verifiedBy: 'Platform Admin' } : o))
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Admin Header Banner */}
      <div className="p-6 rounded-2xl bg-[#11141c] border border-slate-800 shadow-xl space-y-1">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 flex items-center gap-3">
          <ShieldAlert className="w-7 h-7 text-amber-400" />
          <span>PLATFORM MODERATION & INGESTION CONTROL</span>
        </h2>
        <p className="text-xs font-mono text-slate-400">
          Verify field observations, manage ingestion pipelines, and audit platform data integrity.
        </p>
      </div>

      {/* System Ingestion Pipeline Health Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span>NEWS INGESTION PIPELINE</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
          <div className="text-xl font-bold text-slate-100">HEALTHY • 12 RSS FEEDS</div>
          <div className="text-[10px] text-emerald-400">Last run: 4 mins ago (6 stories ingested)</div>
        </div>

        <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span>SATELLITE TELEMETRY AGGREGATOR</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
          <div className="text-xl font-bold text-slate-100">OPERATIONAL • COPERNICUS / NOAA</div>
          <div className="text-[10px] text-emerald-400">Sub-surface hydro & AQI active</div>
        </div>

        <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span>MODERATION QUEUE</span>
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          </div>
          <div className="text-xl font-bold text-slate-100">{obsList.filter((o) => o.status === 'UNDER REVIEW' || o.status === 'SUBMITTED').length} PENDING ITEMS</div>
          <div className="text-[10px] text-amber-400">Requires institutional verification</div>
        </div>
      </div>

      {/* Moderation Queue Table */}
      <div className="p-6 rounded-2xl bg-[#11141c] border border-slate-800 space-y-4 shadow-xl">
        <div className="font-mono text-sm font-bold text-slate-100 uppercase border-b border-slate-800 pb-3 flex items-center justify-between">
          <span>CITIZEN FIELD OBSERVATIONS MODERATION QUEUE</span>
          <span className="text-xs text-slate-400 font-normal">Audit Trail Enabled</span>
        </div>

        <div className="space-y-4 font-mono text-xs">
          {obsList.map((obs) => (
            <div
              key={obs.id}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-pink-500/20 text-pink-300 border border-pink-500/30">
                    {obs.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      obs.status === 'VERIFIED'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {obs.status}
                  </span>
                  <span className="text-slate-400 text-[10px]">{obs.date}</span>
                </div>

                <div className="font-bold text-slate-100 text-sm">{obs.title}</div>
                <div className="text-slate-400 text-[11px] line-clamp-2">{obs.description}</div>
                <div className="text-[10px] text-slate-500">
                  Reporter: @{obs.reporter.handle} ({obs.reporter.role}) • Location: {obs.location.countryName} ({obs.location.stateProvince})
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleVerify(obs.id, 'VERIFIED')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold flex items-center gap-1 transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verify</span>
                </button>

                <button
                  onClick={() => handleVerify(obs.id, 'DISPUTED')}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-bold flex items-center gap-1 transition-colors"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Dispute</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
