import React, { useState } from 'react';
import { EnvironmentalEvent, EnvironmentalCategory } from '../types';
import { MOCK_EVENTS } from '../data/mockData';
import { VerificationBadge } from './VerificationBadge';
import {
  Radio,
  Filter,
  MapPin,
  Clock,
  ShieldAlert,
  ExternalLink,
  Activity,
  Flame,
  CloudRain,
  Wind,
  Droplets,
  TreePine,
  Search,
} from 'lucide-react';

interface LiveEarthFeedProps {
  onSelectEvent?: (event: EnvironmentalEvent) => void;
  onJumpToMap?: (lat: number, lng: number) => void;
}

export const LiveEarthFeed: React.FC<LiveEarthFeedProps> = ({
  onSelectEvent,
  onJumpToMap,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState<string>('');

  const categories = [
    'All',
    'Rainfall',
    'Wildfires',
    'Air Quality',
    'Ocean',
    'Drought',
    'Forest / Land Cover',
  ];

  const filteredEvents = MOCK_EVENTS.filter((evt) => {
    const matchesCategory = selectedCategory === 'All' || evt.category === selectedCategory;
    const matchesSearch =
      evt.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      evt.location.countryName.toLowerCase().includes(searchFilter.toLowerCase()) ||
      evt.description.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-[#11141c] border border-slate-800 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <h2 className="text-2xl font-extrabold font-mono text-slate-100 flex items-center gap-2">
              <span>EARTH//PULSE LIVE EVENT STREAM</span>
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-400">
            Real-time environmental sensor telemetry, severe weather events, and automated satellite detection logs.
          </p>
        </div>

        {/* Live Filter Controls */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Filter live feed..."
              className="pl-9 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-emerald-500 text-slate-950 font-bold'
                : 'bg-[#11141c] border border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Event Stream List */}
      <div className="space-y-4">
        {filteredEvents.map((evt) => {
          const timeFormatted = new Date(evt.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <div
              key={evt.id}
              className="p-5 rounded-xl bg-[#11141c] border border-slate-800 hover:border-slate-700 transition-all shadow-md space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                <div className="flex items-center gap-2.5 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-emerald-400 font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-400" />
                    {timeFormatted} UTC
                  </span>

                  <span
                    className={`px-2 py-0.5 rounded font-bold uppercase ${
                      evt.severity === 'severe'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : evt.severity === 'high'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    {evt.severity}
                  </span>

                  <span className="text-slate-400 font-semibold">{evt.category}</span>
                </div>

                <VerificationBadge status={evt.verificationStatus} />
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-100 font-sans">{evt.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{evt.description}</p>
              </div>

              {/* Event Metadata Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs font-mono border-t border-slate-800/60">
                <div className="flex items-center gap-4 text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>
                      {evt.location.countryName} ({evt.location.stateProvince || evt.location.city || 'Regional'})
                    </span>
                  </span>

                  <span className="hidden sm:inline text-slate-500">
                    Source: <span className="text-slate-300">{evt.source}</span>
                  </span>
                </div>

                {evt.metricsSummary && (
                  <div className="text-amber-300 font-semibold text-[11px] bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    {evt.metricsSummary}
                  </div>
                )}

                {onJumpToMap && (
                  <button
                    onClick={() => onJumpToMap(evt.location.coordinates.lat, evt.location.coordinates.lng)}
                    className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold text-xs transition-colors ml-auto"
                  >
                    <span>View on Map</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
