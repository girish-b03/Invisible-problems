import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Filter, CheckCircle2, AlertCircle, Shield, RefreshCw, Sparkles } from 'lucide-react';
import L from 'leaflet';

export function MapView({ issues = [], onVerifyIssue, onRefreshMap }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersGroupRef = useRef(null);

  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedIssue, setSelectedIssue] = useState(null);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [37.7749, -122.4194],
        zoom: 14,
        zoomControl: true
      });

      // Dark theme map tiles from CartoDB
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a> | &copy; OpenStreetMap',
        maxZoom: 19,
      }).addTo(map);

      markersGroupRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    }
  }, []);

  // Update map markers when issues or filter changes
  useEffect(() => {
    if (!mapInstanceRef.current || !markersGroupRef.current) return;

    markersGroupRef.current.clearLayers();

    const filteredIssues = issues.filter(issue => {
      if (statusFilter === 'ALL') return true;
      return issue.status === statusFilter;
    });

    filteredIssues.forEach(issue => {
      const { latitude, longitude } = issue.location;
      
      let markerColor = '#a855f7'; // purple for AI_DETECTED
      let strokeStyle = 'border: 2px solid #c084fc; box-shadow: 0 0 16px rgba(168,85,247,0.6);';

      if (issue.status === 'USER_CONFIRMED') {
        markerColor = '#10b981'; // emerald
        strokeStyle = 'border: 2px solid #34d399; box-shadow: 0 0 16px rgba(16,185,129,0.6);';
      } else if (issue.status === 'RESOLVED') {
        markerColor = '#0284c7'; // blue
        strokeStyle = 'border: 2px solid #38bdf8; box-shadow: 0 0 16px rgba(2,132,199,0.6);';
      }

      const customIcon = L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div style="
            background: rgba(11, 17, 32, 0.92);
            backdrop-filter: blur(12px);
            ${strokeStyle}
            width: 34px;
            height: 34px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: transform 0.2s ease;
          ">
            <span style="color: ${markerColor}; font-size: 15px; font-weight: bold;">♿</span>
          </div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      });

      const marker = L.marker([latitude, longitude], { icon: customIcon });

      marker.on('click', () => {
        setSelectedIssue(issue);
      });

      markersGroupRef.current.addLayer(marker);
    });
  }, [issues, statusFilter]);

  return (
    <div className="layout-grid animate-fade-in">
      {/* Map Viewport Card */}
      <div className="glass-panel p-5 flex flex-col h-[620px] shadow-2xl">
        {/* Controls & Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5 pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center backdrop-blur-md">
              <MapPin className="w-4 h-4 text-sky-300" />
            </div>
            <h2 className="text-base font-extrabold font-heading text-white">
              Civic Accessibility Barrier Map
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 bg-white/[0.04] p-1 rounded-2xl border border-white/[0.08] backdrop-blur-xl text-xs">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                statusFilter === 'ALL'
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              All ({issues.length})
            </button>
            <button
              onClick={() => setStatusFilter('AI_DETECTED')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                statusFilter === 'AI_DETECTED'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-purple-300 hover:text-white hover:bg-purple-500/15'
              }`}
            >
              AI Observed
            </button>
            <button
              onClick={() => setStatusFilter('USER_CONFIRMED')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                statusFilter === 'USER_CONFIRMED'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-emerald-300 hover:text-white hover:bg-emerald-500/15'
              }`}
            >
              Verified
            </button>
            <button
              onClick={() => setStatusFilter('RESOLVED')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                statusFilter === 'RESOLVED'
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'text-sky-300 hover:text-white hover:bg-sky-500/15'
              }`}
            >
              Resolved
            </button>
          </div>

          <button
            onClick={onRefreshMap}
            title="Refresh map pins"
            className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.08] text-slate-300 transition-all backdrop-blur-md"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Map Container Element */}
        <div
          ref={mapContainerRef}
          className="flex-1 rounded-2xl overflow-hidden border-2 border-cyan-500/30 z-10 shadow-[0_0_30px_rgba(0,243,255,0.15)]"
        />

        {/* Map Legend */}
        <div className="mt-3.5 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_8px_#a855f7]" />
              <span>AI Observed</span>
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
              <span>Community Verified</span>
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
              <span>Resolved Barrier</span>
            </span>
          </div>

          <span className="text-[10px] text-slate-400 font-mono bg-white/[0.03] px-2 py-0.5 rounded-md border border-white/[0.06]">
            Coordinates spatially fuzzed (~30m-50m) for privacy
          </span>
        </div>
      </div>

      {/* Selected Marker Inspector Panel */}
      <div className="glass-panel p-6 flex flex-col justify-between shadow-2xl">
        {selectedIssue ? (
          <div>
            <div className="flex items-start justify-between gap-2.5 mb-4 pb-3.5 border-b border-white/[0.08]">
              <div>
                <span className="text-xs text-slate-400 font-mono">
                  {selectedIssue.address_label}
                </span>
                <h3 className="text-lg font-extrabold text-white font-heading mt-0.5 tracking-tight">
                  {selectedIssue.title}
                </h3>
              </div>

              <span
                className="badge text-xs font-bold"
                style={{
                  backgroundColor:
                    selectedIssue.status === 'USER_CONFIRMED'
                      ? 'rgba(16, 185, 129, 0.2)'
                      : selectedIssue.status === 'RESOLVED'
                      ? 'rgba(2, 132, 199, 0.2)'
                      : 'rgba(168, 85, 247, 0.2)',
                  color:
                    selectedIssue.status === 'USER_CONFIRMED'
                      ? '#6ee7b7'
                      : selectedIssue.status === 'RESOLVED'
                      ? '#7dd3fc'
                      : '#d8b4fe',
                  border: '1px solid rgba(255, 255, 255, 0.15)'
                }}
              >
                {selectedIssue.status.replace('_', ' ')}
              </span>
            </div>

            {/* Evidence & Details */}
            <div className="space-y-3.5 text-xs mb-5">
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07] backdrop-blur-xl">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-1">Observable Evidence</span>
                <p className="text-slate-200 leading-relaxed italic">"{selectedIssue.evidence}"</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/20 backdrop-blur-xl">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300 block mb-1">Improvement Guidance</span>
                <p className="text-emerald-100 leading-relaxed">{selectedIssue.recommendation}</p>
              </div>

              <div className="flex items-center justify-between text-slate-300 bg-white/[0.04] p-3 rounded-xl border border-white/[0.07] backdrop-blur-md">
                <span>Confidence: <strong className="text-sky-300">{Math.round(selectedIssue.confidence * 100)}%</strong></span>
                <span>Confirmations: <strong className="text-emerald-300">{selectedIssue.confirmations || 0}</strong></span>
                <span>Severity: <strong className="text-rose-400 uppercase">{selectedIssue.severity}</strong></span>
              </div>
            </div>

            {/* Verification Actions */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => {
                  onVerifyIssue(selectedIssue.issue_id, 'confirm');
                  setSelectedIssue({ ...selectedIssue, confirmations: (selectedIssue.confirmations || 0) + 1, status: 'USER_CONFIRMED' });
                }}
                className="btn btn-emerald text-xs py-2.5 px-4 rounded-xl flex-1 shadow-lg shadow-emerald-500/25"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm In Person (+1)</span>
              </button>

              <button
                onClick={() => {
                  onVerifyIssue(selectedIssue.issue_id, 'resolve');
                  setSelectedIssue({ ...selectedIssue, status: 'RESOLVED' });
                }}
                className="btn btn-primary text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-sky-500/25"
              >
                <span>Mark Resolved</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500">
            <div className="w-16 h-16 rounded-3xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center mb-3 backdrop-blur-xl">
              <MapPin className="w-8 h-8 text-sky-400" />
            </div>
            <h4 className="text-base font-bold text-white font-heading mb-1.5">
              Select a Pin on the Map
            </h4>
            <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
              Click any colored pin to review observable evidence, check affected personas, or contribute community verification.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
