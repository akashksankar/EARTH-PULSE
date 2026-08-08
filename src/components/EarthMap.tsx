import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  MOCK_COUNTRIES,
  MOCK_EVENTS,
  MOCK_NEWS,
  MOCK_OBSERVATIONS,
} from '../data/mockData';
import { EnvironmentalEvent, NewsArticle, Observation, CountryDetail } from '../types';
import { VerificationBadge } from './VerificationBadge';
import {
  Layers,
  X,
  ExternalLink,
  MapPin,
  Maximize2,
  Wind,
  Thermometer,
  CloudRain,
  Flame,
  Droplets,
  TreePine,
  ShieldAlert,
  Newspaper,
} from 'lucide-react';

interface EarthMapProps {
  onSelectCountry?: (code: string) => void;
  onSelectEvent?: (event: EnvironmentalEvent) => void;
  onSelectNews?: (news: NewsArticle) => void;
  initialCenter?: { lat: number; lng: number; zoom: number };
}

export const EarthMap: React.FC<EarthMapProps> = ({
  onSelectCountry,
  onSelectEvent,
  onSelectNews,
  initialCenter = { lat: 20, lng: 15, zoom: 3 },
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);

  // Active Map Layer Toggles
  const [layers, setLayers] = useState({
    airQuality: true,
    wildfires: true,
    floods: true,
    temperature: true,
    rainfall: true,
    news: true,
    observations: true,
  });

  const [selectedItem, setSelectedItem] = useState<{
    type: 'event' | 'news' | 'country' | 'observation';
    data: any;
  } | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [initialCenter.lat, initialCenter.lng],
        zoom: initialCenter.zoom,
        zoomControl: false,
      });

      // CartoDB Dark Matter tile layer for slick scientific observatory look
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      // Add custom position zoom control
      L.control.zoom({ position: 'bottomright' }).addTo(map);

      mapInstanceRef.current = map;
      markersGroupRef.current = L.layerGroup().addTo(map);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Render Map Markers dynamically based on layer toggles
  useEffect(() => {
    if (!mapInstanceRef.current || !markersGroupRef.current) return;

    markersGroupRef.current.clearLayers();

    // 1. Events Layer
    if (layers.airQuality || layers.wildfires || layers.floods || layers.temperature || layers.rainfall) {
      MOCK_EVENTS.forEach((evt) => {
        let matchesLayer = false;
        let color = '#10b981'; // default emerald

        if (evt.category === 'Air Quality' && layers.airQuality) {
          matchesLayer = true;
          color = '#f59e0b'; // amber
        } else if (evt.category === 'Wildfires' && layers.wildfires) {
          matchesLayer = true;
          color = '#ef4444'; // red
        } else if (evt.category === 'Flood Events' && layers.floods) {
          matchesLayer = true;
          color = '#3b82f6'; // blue
        } else if (evt.category === 'Temperature' && layers.temperature) {
          matchesLayer = true;
          color = '#f97316'; // orange
        } else if (evt.category === 'Rainfall' && layers.rainfall) {
          matchesLayer = true;
          color = '#06b6d4'; // cyan
        }

        if (matchesLayer) {
          const customIcon = L.divIcon({
            className: 'custom-map-icon',
            html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 2px solid #0f172a; box-shadow: 0 0 10px ${color};"></div>`,
            iconSize: [14, 14],
            iconAnchor: [7, 7],
          });

          const marker = L.marker([evt.location.coordinates.lat, evt.location.coordinates.lng], {
            icon: customIcon,
          });

          marker.on('click', () => {
            setSelectedItem({ type: 'event', data: evt });
          });

          marker.addTo(markersGroupRef.current!);
        }
      });
    }

    // 2. News Layer
    if (layers.news) {
      MOCK_NEWS.forEach((article) => {
        const customIcon = L.divIcon({
          className: 'custom-map-icon-news',
          html: `<div style="background-color: #a855f7; width: 12px; height: 12px; border-radius: 2px; border: 2px solid #0f172a; box-shadow: 0 0 8px #a855f7;"></div>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6],
        });

        const marker = L.marker([article.location.coordinates.lat, article.location.coordinates.lng], {
          icon: customIcon,
        });

        marker.on('click', () => {
          setSelectedItem({ type: 'news', data: article });
        });

        marker.addTo(markersGroupRef.current!);
      });
    }

    // 3. Observations Layer
    if (layers.observations) {
      MOCK_OBSERVATIONS.forEach((obs) => {
        const customIcon = L.divIcon({
          className: 'custom-map-icon-obs',
          html: `<div style="background-color: #ec4899; width: 10px; height: 10px; border-radius: 50%; border: 1.5px solid #0f172a;"></div>`,
          iconSize: [10, 10],
          iconAnchor: [5, 5],
        });

        const marker = L.marker([obs.location.coordinates.lat, obs.location.coordinates.lng], {
          icon: customIcon,
        });

        marker.on('click', () => {
          setSelectedItem({ type: 'observation', data: obs });
        });

        marker.addTo(markersGroupRef.current!);
      });
    }

    // 4. Country Telemetry Pins
    MOCK_COUNTRIES.forEach((c) => {
      const customIcon = L.divIcon({
        className: 'custom-country-icon',
        html: `<div style="background: rgba(15, 23, 42, 0.9); border: 1px solid #10b981; color: #34d399; font-family: monospace; font-size: 10px; padding: 2px 6px; border-radius: 4px; white-space: nowrap; font-weight: bold; box-shadow: 0 2px 8px rgba(0,0,0,0.6);">
          ${c.flagEmoji} ${c.name} (AQI ${c.metrics.aqi})
        </div>`,
        iconAnchor: [30, 10],
      });

      const marker = L.marker([c.coordinates.lat, c.coordinates.lng], {
        icon: customIcon,
      });

      marker.on('click', () => {
        setSelectedItem({ type: 'country', data: c });
      });

      marker.addTo(markersGroupRef.current!);
    });
  }, [layers]);

  const toggleLayer = (layerKey: keyof typeof layers) => {
    setLayers((prev) => ({ ...prev, [layerKey]: !prev[layerKey] }));
  };

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] bg-[#0a0c10] overflow-hidden flex flex-col md:flex-row">
      
      {/* Layer Control Bar */}
      <div className="absolute top-4 left-4 z-20 bg-[#11141c]/90 backdrop-blur-md border border-slate-800 rounded-xl p-3 shadow-2xl max-w-xs text-xs font-mono">
        <div className="flex items-center gap-2 font-bold text-slate-200 pb-2 border-b border-slate-800 mb-2">
          <Layers className="w-4 h-4 text-emerald-400" />
          <span>MAP LAYERS & TELEMETRY</span>
        </div>

        <div className="space-y-1.5 text-slate-300">
          <label className="flex items-center gap-2 cursor-pointer hover:text-white">
            <input
              type="checkbox"
              checked={layers.airQuality}
              onChange={() => toggleLayer('airQuality')}
              className="accent-amber-500 rounded"
            />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span>Air Quality Sensors</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer hover:text-white">
            <input
              type="checkbox"
              checked={layers.wildfires}
              onChange={() => toggleLayer('wildfires')}
              className="accent-red-500 rounded"
            />
            <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
            <span>Wildfires & Thermal</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer hover:text-white">
            <input
              type="checkbox"
              checked={layers.floods}
              onChange={() => toggleLayer('floods')}
              className="accent-blue-500 rounded"
            />
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            <span>Floods & Heavy Rainfall</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer hover:text-white">
            <input
              type="checkbox"
              checked={layers.news}
              onChange={() => toggleLayer('news')}
              className="accent-purple-500 rounded"
            />
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
            <span>Environmental News</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer hover:text-white">
            <input
              type="checkbox"
              checked={layers.observations}
              onChange={() => toggleLayer('observations')}
              className="accent-pink-500 rounded"
            />
            <span className="w-2.5 h-2.5 rounded-full bg-pink-500"></span>
            <span>Field Observations</span>
          </label>
        </div>
      </div>

      {/* Main Map Canvas container */}
      <div ref={mapContainerRef} className="w-full h-full z-10" />

      {/* Contextual Side Panel for Selected Marker */}
      {selectedItem && (
        <div className="absolute bottom-4 right-4 md:top-4 md:right-4 z-30 w-80 md:w-96 bg-[#12151c]/95 backdrop-blur-md border border-slate-800 rounded-xl p-5 shadow-2xl text-slate-200 overflow-y-auto max-h-[70vh] md:max-h-[85vh]">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 font-bold uppercase">
              <MapPin className="w-4 h-4" />
              <span>{selectedItem.type.toUpperCase()} INFORMATION</span>
            </div>
            <button
              onClick={() => setSelectedItem(null)}
              className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Event Content */}
          {selectedItem.type === 'event' && (
            <div className="space-y-3 font-sans">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/20 text-rose-300 border border-rose-500/30 uppercase">
                  {selectedItem.data.severity} SEVERITY
                </span>
                <VerificationBadge status={selectedItem.data.verificationStatus} />
              </div>

              <h3 className="text-base font-bold text-slate-100">{selectedItem.data.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{selectedItem.data.description}</p>

              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono space-y-1">
                <div className="text-slate-400">Location: {selectedItem.data.location.countryName} ({selectedItem.data.location.stateProvince || selectedItem.data.location.city})</div>
                <div className="text-emerald-400">Source: {selectedItem.data.source}</div>
                {selectedItem.data.metricsSummary && (
                  <div className="text-amber-300 font-semibold">{selectedItem.data.metricsSummary}</div>
                )}
              </div>

              {onSelectEvent && (
                <button
                  onClick={() => onSelectEvent(selectedItem.data)}
                  className="w-full mt-2 py-2 px-3 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 hover:text-emerald-200 text-xs font-mono font-semibold flex items-center justify-center gap-1.5"
                >
                  <span>Open Full Event Record</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {/* News Content */}
          {selectedItem.type === 'news' && (
            <div className="space-y-3 font-sans">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase">
                  {selectedItem.data.category}
                </span>
                <VerificationBadge status={selectedItem.data.verificationStatus} />
              </div>

              {selectedItem.data.imageUrl && (
                <img
                  src={selectedItem.data.imageUrl}
                  alt={selectedItem.data.title}
                  className="w-full h-32 object-cover rounded-lg border border-slate-800"
                />
              )}

              <h3 className="text-base font-bold text-slate-100">{selectedItem.data.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{selectedItem.data.excerpt}</p>

              <div className="text-xs font-mono text-slate-400">
                Source: <span className="text-slate-200">{selectedItem.data.source}</span>
              </div>

              {onSelectNews && (
                <button
                  onClick={() => onSelectNews(selectedItem.data)}
                  className="w-full py-2 px-3 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 hover:text-purple-200 text-xs font-mono font-semibold flex items-center justify-center gap-1.5"
                >
                  <span>Read Article</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Country Telemetry Content */}
          {selectedItem.type === 'country' && (
            <div className="space-y-3 font-sans">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selectedItem.data.flagEmoji}</span>
                <div>
                  <h3 className="text-base font-bold text-slate-100">{selectedItem.data.name}</h3>
                  <div className="text-xs font-mono text-slate-400">{selectedItem.data.officialName}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400">AQI</div>
                  <div className="text-emerald-400 font-bold text-sm">{selectedItem.data.metrics.aqi}</div>
                  <div className="text-[10px] text-slate-400">{selectedItem.data.metrics.aqiStatus}</div>
                </div>

                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <div className="text-slate-400">Temp</div>
                  <div className="text-amber-400 font-bold text-sm">{selectedItem.data.metrics.temperatureC}°C</div>
                  <div className="text-[10px] text-slate-400">Trend: {selectedItem.data.metrics.temperatureTrend}</div>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{selectedItem.data.overview}</p>

              {onSelectCountry && (
                <button
                  onClick={() => onSelectCountry(selectedItem.data.code)}
                  className="w-full py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-mono font-bold flex items-center justify-center gap-1.5"
                >
                  <span>Open Country Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Observation Content */}
          {selectedItem.type === 'observation' && (
            <div className="space-y-3 font-sans">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-pink-500/20 text-pink-300 border border-pink-500/30 uppercase">
                {selectedItem.data.category} OBSERVATION
              </span>
              <h3 className="text-base font-bold text-slate-100">{selectedItem.data.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{selectedItem.data.description}</p>
              <div className="text-xs font-mono text-slate-400">
                Reporter: @{selectedItem.data.reporter.handle} ({selectedItem.data.reporter.role})
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
