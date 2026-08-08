import React, { useState } from 'react';
import { CountryDetail, EnvironmentalEvent, NewsArticle, ResearchPaper, CommunityPost } from '../types';
import { MOCK_COUNTRIES, MOCK_EVENTS, MOCK_NEWS, MOCK_RESEARCH, MOCK_COMMUNITY_POSTS } from '../data/mockData';
import { VerificationBadge } from './VerificationBadge';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
} from 'recharts';
import {
  Globe,
  Search,
  Wind,
  Thermometer,
  CloudRain,
  Droplets,
  TreePine,
  Activity,
  ChevronRight,
  ExternalLink,
  MapPin,
  Newspaper,
  BookOpen,
  Users,
  ShieldAlert,
  ArrowLeft,
} from 'lucide-react';

interface CountryExplorerProps {
  initialCountryCode?: string;
  onSelectEvent?: (event: EnvironmentalEvent) => void;
  onSelectNews?: (news: NewsArticle) => void;
  onSelectResearch?: (paper: ResearchPaper) => void;
}

export const CountryExplorer: React.FC<CountryExplorerProps> = ({
  initialCountryCode,
  onSelectEvent,
  onSelectNews,
  onSelectResearch,
}) => {
  const [selectedCode, setSelectedCode] = useState<string | null>(initialCountryCode || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const selectedCountry = MOCK_COUNTRIES.find((c) => c.code === selectedCode) || null;

  const filteredCountries = MOCK_COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.officialName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Country-specific items
  const countryEvents = selectedCountry
    ? MOCK_EVENTS.filter((e) => e.location.countryCode === selectedCountry.code)
    : [];
  const countryNews = selectedCountry
    ? MOCK_NEWS.filter((n) => n.location.countryCode === selectedCountry.code)
    : [];
  const countryResearch = selectedCountry
    ? MOCK_RESEARCH.filter((r) => r.geographicRegion.toLowerCase().includes(selectedCountry.name.toLowerCase()))
    : [];
  const countryPosts = selectedCountry
    ? MOCK_COMMUNITY_POSTS.filter((p) => p.location?.countryCode === selectedCountry.code)
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Search Header or Back to Countries List */}
      {selectedCountry ? (
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <button
            onClick={() => {
              setSelectedCode(null);
              setSelectedRegion(null);
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-mono transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400" />
            <span>Back to All Countries</span>
          </button>

          {/* Regional Drill-down Hierarchy Path */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="text-slate-500">World</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-200 font-semibold">{selectedCountry.name}</span>
            {selectedRegion && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-bold">{selectedRegion}</span>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 flex items-center gap-3">
                <Globe className="w-7 h-7 text-emerald-400" />
                <span>GLOBAL COUNTRY BROWSER</span>
              </h2>
              <p className="text-xs font-mono text-slate-400 mt-1">
                Explore environmental indicators, telemetry, regional drill-downs, news, and research by nation.
              </p>
            </div>

            {/* Country Search Bar */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search country..."
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      {!selectedCountry ? (
        /* Countries Directory Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCountries.map((c) => (
            <div
              key={c.code}
              onClick={() => setSelectedCode(c.code)}
              className="group cursor-pointer p-6 rounded-xl bg-[#11141c] border border-slate-800 hover:border-emerald-500/50 transition-all shadow-md hover:shadow-xl hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{c.flagEmoji}</span>
                  <div>
                    <h3 className="font-mono font-bold text-lg text-slate-100 group-hover:text-emerald-400 transition-colors">
                      {c.name}
                    </h3>
                    <div className="text-[11px] font-mono text-slate-400">{c.officialName}</div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
              </div>

              <p className="text-xs text-slate-300 line-clamp-2 mb-4 leading-relaxed">{c.overview}</p>

              {/* Metric Highlights */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono p-3 rounded-lg bg-slate-950 border border-slate-800/80">
                <div>
                  <div className="text-[10px] text-slate-400">AQI</div>
                  <div className="font-bold text-emerald-400 text-sm">{c.metrics.aqi}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">TEMP</div>
                  <div className="font-bold text-amber-400 text-sm">{c.metrics.temperatureC}°C</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">RAINFALL</div>
                  <div className="font-bold text-cyan-400 text-sm">{c.metrics.rainfallMm}mm</div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Source: {c.metrics.source.split('&')[0]}</span>
                <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                  Inspect <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Detailed Selected Country View */
        <div className="space-y-8">
          
          {/* Country Hero Header */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#11141c] border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="text-4xl sm:text-5xl">{selectedCountry.flagEmoji}</span>
                <div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold font-mono text-slate-100">
                    {selectedCountry.name}
                  </h1>
                  <div className="text-xs font-mono text-slate-400">{selectedCountry.officialName}</div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{selectedCountry.overview}</p>
              <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span>Data Freshness: {selectedCountry.metrics.lastUpdated} ({selectedCountry.metrics.source})</span>
              </div>
            </div>

            {/* Main AQI Gauge Card */}
            <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 min-w-[240px] text-center space-y-2">
              <div className="text-xs font-mono text-slate-400 uppercase">AIR QUALITY INDEX (AQI)</div>
              <div className="text-4xl font-extrabold font-mono text-emerald-400">{selectedCountry.metrics.aqi}</div>
              <div className="text-xs font-mono font-semibold text-emerald-300 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 inline-block">
                {selectedCountry.metrics.aqiStatus}
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2">
                <div
                  className="bg-emerald-400 h-full rounded-full"
                  style={{ width: `${Math.min(100, (selectedCountry.metrics.aqi / 300) * 100)}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Environmental Indicators Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            <div className="p-4 rounded-xl bg-[#11141c] border border-slate-800 text-center space-y-1">
              <Thermometer className="w-5 h-5 text-amber-400 mx-auto" />
              <div className="text-[11px] font-mono text-slate-400 uppercase">Temperature</div>
              <div className="text-lg font-mono font-bold text-slate-100">{selectedCountry.metrics.temperatureC}°C</div>
              <div className="text-[10px] font-mono text-amber-400">Trend: {selectedCountry.metrics.temperatureTrend}</div>
            </div>

            <div className="p-4 rounded-xl bg-[#11141c] border border-slate-800 text-center space-y-1">
              <CloudRain className="w-5 h-5 text-cyan-400 mx-auto" />
              <div className="text-[11px] font-mono text-slate-400 uppercase">Annual Rainfall</div>
              <div className="text-lg font-mono font-bold text-slate-100">{selectedCountry.metrics.rainfallMm} mm</div>
              <div className="text-[10px] font-mono text-slate-400">Monsoon Telemetry</div>
            </div>

            <div className="p-4 rounded-xl bg-[#11141c] border border-slate-800 text-center space-y-1">
              <Droplets className="w-5 h-5 text-blue-400 mx-auto" />
              <div className="text-[11px] font-mono text-slate-400 uppercase">Water Stress</div>
              <div className="text-lg font-mono font-bold text-slate-100">{selectedCountry.metrics.waterStressIndex}/100</div>
              <div className="text-[10px] font-mono text-slate-400">Sub-surface Hydro</div>
            </div>

            <div className="p-4 rounded-xl bg-[#11141c] border border-slate-800 text-center space-y-1">
              <TreePine className="w-5 h-5 text-emerald-400 mx-auto" />
              <div className="text-[11px] font-mono text-slate-400 uppercase">Forest Cover</div>
              <div className="text-lg font-mono font-bold text-slate-100">{selectedCountry.metrics.forestCoverPct}%</div>
              <div className="text-[10px] font-mono text-emerald-400">Canopy Satellite</div>
            </div>

            <div className="p-4 rounded-xl bg-[#11141c] border border-slate-800 text-center space-y-1">
              <Wind className="w-5 h-5 text-purple-400 mx-auto" />
              <div className="text-[11px] font-mono text-slate-400 uppercase">Atmospheric CO2</div>
              <div className="text-lg font-mono font-bold text-slate-100">{selectedCountry.metrics.co2Ppm} ppm</div>
              <div className="text-[10px] font-mono text-slate-400">Spectrometry</div>
            </div>

            {selectedCountry.metrics.oceanTempC ? (
              <div className="p-4 rounded-xl bg-[#11141c] border border-slate-800 text-center space-y-1">
                <Globe className="w-5 h-5 text-indigo-400 mx-auto" />
                <div className="text-[11px] font-mono text-slate-400 uppercase">Ocean SST</div>
                <div className="text-lg font-mono font-bold text-slate-100">{selectedCountry.metrics.oceanTempC}°C</div>
                <div className="text-[10px] font-mono text-indigo-400">Buoy Network</div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#11141c] border border-slate-800 text-center space-y-1">
                <Activity className="w-5 h-5 text-slate-400 mx-auto" />
                <div className="text-[11px] font-mono text-slate-400 uppercase">Key Regions</div>
                <div className="text-lg font-mono font-bold text-slate-100">{selectedCountry.keyRegions.length}</div>
                <div className="text-[10px] font-mono text-slate-400">Monitored</div>
              </div>
            )}
          </div>

          {/* Regional Drill-down Selection Bar */}
          <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 space-y-3">
            <div className="text-xs font-mono font-bold text-slate-200 uppercase flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>REGIONAL DRILL-DOWN (STATE / PROVINCE / REGION)</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedRegion(null)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  selectedRegion === null
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                All Regions ({selectedCountry.name})
              </button>
              {selectedCountry.keyRegions.map((region) => (
                <button
                  key={region.name}
                  onClick={() => setSelectedRegion(region.name)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-2 transition-colors ${
                    selectedRegion === region.name
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  <span>{region.name} ({region.type})</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-950 text-emerald-400 border border-slate-800">
                    AQI {region.aqi}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Historical Data Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* AQI Historical Trend Chart */}
            <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-mono font-bold text-slate-100">AIR QUALITY TREND (2020 - 2026)</h3>
                  <div className="text-[11px] font-mono text-slate-400">Unit: Mean AQI Score • Source: Central Sensors</div>
                </div>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={selectedCountry.historicalAqi}>
                    <defs>
                      <linearGradient id="aqiGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="year" stroke="#64748b" fontSize={11} fontFamily="monospace" />
                    <YAxis stroke="#64748b" fontSize={11} fontFamily="monospace" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#aqiGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Temperature & Rainfall Monthly Bar Chart */}
            <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-mono font-bold text-slate-100">MONTHLY PRECIPITATION DISTRIBUTION</h3>
                  <div className="text-[11px] font-mono text-slate-400">Unit: mm rainfall • Source: Hydro Station Array</div>
                </div>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={selectedCountry.historicalRainfall}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={11} fontFamily="monospace" />
                    <YAxis stroke="#64748b" fontSize={11} fontFamily="monospace" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                    />
                    <Bar dataKey="value" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Country Related Content Tabs: Events, News, Research, Community */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Active Events in Country */}
            <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="font-mono text-xs font-bold text-slate-100 uppercase flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  <span>ENVIRONMENTAL EVENTS ({countryEvents.length})</span>
                </div>
              </div>

              {countryEvents.length === 0 ? (
                <div className="p-6 text-center text-xs font-mono text-slate-500 bg-slate-950 rounded-lg">
                  NO ACTIVE SEVERE EVENTS DETECTED FOR THIS REGION
                </div>
              ) : (
                <div className="space-y-3">
                  {countryEvents.map((evt) => (
                    <div
                      key={evt.id}
                      onClick={() => onSelectEvent && onSelectEvent(evt)}
                      className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition-colors space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-rose-400 uppercase">{evt.severity} • {evt.category}</span>
                        <VerificationBadge status={evt.verificationStatus} />
                      </div>
                      <div className="font-bold text-xs text-slate-200">{evt.title}</div>
                      <div className="text-[11px] text-slate-400 line-clamp-2">{evt.description}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Related Research Papers */}
            <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="font-mono text-xs font-bold text-slate-100 uppercase flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-purple-400" />
                  <span>PUBLISHED RESEARCH ({countryResearch.length})</span>
                </div>
              </div>

              {countryResearch.length === 0 ? (
                <div className="p-6 text-center text-xs font-mono text-slate-500 bg-slate-950 rounded-lg">
                  NO REGIONAL SCIENTIFIC PAPERS STORED
                </div>
              ) : (
                <div className="space-y-3">
                  {countryResearch.map((paper) => (
                    <div
                      key={paper.id}
                      onClick={() => onSelectResearch && onSelectResearch(paper)}
                      className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-purple-500/50 cursor-pointer transition-colors space-y-2"
                    >
                      <div className="font-bold text-xs text-slate-200 line-clamp-2">{paper.title}</div>
                      <div className="text-[11px] font-mono text-slate-400">
                        {paper.authors.join(', ')} • {paper.institution}
                      </div>
                      <div className="text-[10px] font-mono text-purple-300">
                        {paper.citationsCount} Citations • {paper.category}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
