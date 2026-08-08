import React, { useState } from 'react';
import { EnvironmentalAlert } from '../types';
import { MOCK_ALERTS } from '../data/mockData';
import {
  Bell,
  ShieldAlert,
  AlertTriangle,
  MapPin,
  Clock,
  CheckCircle2,
  Filter,
  ExternalLink,
  Volume2,
} from 'lucide-react';

export const AlertsCenter: React.FC = () => {
  const [alerts, setAlerts] = useState<EnvironmentalAlert[]>(MOCK_ALERTS);
  const [activeSeverity, setActiveSeverity] = useState('All');

  const severities = ['All', 'CRITICAL', 'SEVERE', 'MODERATE'];

  const filteredAlerts = alerts.filter(
    (a) => activeSeverity === 'All' || a.severity === activeSeverity
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-[#11141c] border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 flex items-center gap-3">
              <span>ENVIRONMENTAL ALERTS & HAZARDS</span>
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-400">
            Real-time hazard notifications, severe weather warnings, and meteorological emergency advisories.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => alert('Subscribed to regional environmental push alerts.')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 font-mono font-bold text-xs hover:bg-rose-500/30 transition-colors"
          >
            <Bell className="w-4 h-4 text-rose-400" />
            <span>Enable Emergency Alerts</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
        {severities.map((sev) => (
          <button
            key={sev}
            onClick={() => setActiveSeverity(sev)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
              activeSeverity === sev
                ? 'bg-rose-500 text-slate-950 font-bold'
                : 'bg-[#11141c] border border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            {sev}
          </button>
        ))}
      </div>

      {/* Alerts Grid */}
      <div className="space-y-4">
        {filteredAlerts.map((alertItem) => (
          <div
            key={alertItem.id}
            className={`p-6 rounded-xl bg-[#11141c] border transition-all shadow-lg space-y-4 ${
              alertItem.severity === 'CRITICAL'
                ? 'border-rose-500/60 bg-rose-500/5'
                : alertItem.severity === 'SEVERE'
                ? 'border-amber-500/60 bg-amber-500/5'
                : 'border-slate-800'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2.5 font-mono text-xs">
                <span
                  className={`px-2.5 py-0.5 rounded font-bold uppercase ${
                    alertItem.severity === 'CRITICAL'
                      ? 'bg-rose-500 text-slate-950'
                      : alertItem.severity === 'SEVERE'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-emerald-500 text-slate-950'
                  }`}
                >
                  {alertItem.severity} HAZARD
                </span>
                <span className="text-slate-300 font-bold">{alertItem.category}</span>
              </div>

              <div className="text-xs font-mono text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>Issued: {new Date(alertItem.issuedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-extrabold font-mono text-slate-100">{alertItem.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">{alertItem.description}</p>
            </div>

            {/* Recommended Action / Precaution */}
            {alertItem.recommendedAction && (
              <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono space-y-1">
                <div className="text-amber-400 font-bold uppercase flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>RECOMMENDED SAFETY PROTOCOL</span>
                </div>
                <div className="text-slate-300">{alertItem.recommendedAction}</div>
              </div>
            )}

            <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                {alertItem.location.countryName} ({alertItem.location.stateProvince || 'Regional Zone'})
              </span>

              <span>Authority: <strong className="text-slate-200">{alertItem.issuingAuthority}</strong></span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
