import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Filter, CheckCircle2, AlertCircle, Shield, RefreshCw } from 'lucide-react';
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

    return () => {
      // Map cleanup on unmount if needed
    };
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
      
      // Determine marker color and icon based on status
      let markerColor = '#8b5cf6'; // purple for AI_DETECTED
      let badgeLabel = 'AI Observed';
      let strokeStyle = 'border: 2px dashed #8b5cf6;';

      if (issue.status === 'USER_CONFIRMED') {
        markerColor = '#10b981'; // emerald
        badgeLabel = 'Community Verified';
        strokeStyle = 'border: 2px solid #10b981;';
      } else if (issue.status === 'RESOLVED') {
        markerColor = '#0284c7'; // blue
        badgeLabel = 'Resolved';
        strokeStyle = 'border: 2px solid #0284c7;';
      }

      // Custom HTML Marker Pin
      const customIcon = L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div style="
            background: #0f172a;
            ${strokeStyle}
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.5);
            cursor: pointer;
          ">
            <span style="color: ${markerColor}; font-size: 14px; font-weight: bold;">♿</span>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker([latitude, longitude], { icon: customIcon });

      // Click handler
      marker.on('click', () => {
        setSelectedIssue(issue);
      });

      markersGroupRef.current.addLayer(marker);
    });
  }, [issues, statusFilter]);

  return (
    <div className="layout-grid">
      {/* Map Viewport Card */}
      <div className="glass-panel p-4 flex flex-col h-[600px]">
        {/* Controls & Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-sky-400" />
            <h2 className="text-base font-bold font-heading text-white">
              Civic Accessibility Barrier Map
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-2.5 py-1 rounded-lg ${statusFilter === 'ALL' ? 'bg-sky-500 text-white font-semibold' : 'text-slate-400'}`}
            >
              All ({issues.length})
            </button>
            <button
              onClick={() => setStatusFilter('AI_DETECTED')}
              className={`px-2.5 py-1 rounded-lg ${statusFilter === 'AI_DETECTED' ? 'bg-purple-600 text-white font-semibold' : 'text-purple-400'}`}
            >
              AI Observed
            </button>
            <button
              onClick={() => setStatusFilter('USER_CONFIRMED')}
              className={`px-2.5 py-1 rounded-lg ${statusFilter === 'USER_CONFIRMED' ? 'bg-emerald-600 text-white font-semibold' : 'text-emerald-400'}`}
            >
              Verified
            </button>
            <button
              onClick={() => setStatusFilter('RESOLVED')}
              className={`px-2.5 py-1 rounded-lg ${statusFilter === 'RESOLVED' ? 'bg-sky-600 text-white font-semibold' : 'text-sky-400'}`}
            >
              Resolved
            </button>
          </div>

          <button
            onClick={onRefreshMap}
            title="Refresh map pins"
            className="btn btn-secondary text-xs py-1 px-2 text-slate-400"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Map Container Element */}
        <div
          ref={mapContainerRef}
          className="flex-1 rounded-xl overflow-hidden border border-slate-800 z-10"
        />

        {/* Map Legend */}
        <div className="mt-3 pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full border-2 border-dashed border-purple-500 inline-block bg-purple-950" />
              <span>AI Observed (Unverified)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full border-2 border-emerald-500 inline-block bg-emerald-950" />
              <span>Community Verified</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full border-2 border-sky-500 inline-block bg-sky-950" />
              <span>Resolved Barrier</span>
            </span>
          </div>

          <span className="text-[11px] text-slate-400">
            &bull; All contributor coordinates spatially fuzzed (~30m-50m) for privacy.
          </span>
        </div>
      </div>

      {/* Selected Marker Inspector Panel */}
      <div className="glass-panel p-5 flex flex-col justify-between">
        {selectedIssue ? (
          <div>
            <div className="flex items-start justify-between gap-2 mb-3 pb-3 border-b border-slate-800">
              <div>
                <span className="text-xs text-slate-400 font-mono">
                  {selectedIssue.address_label}
                </span>
                <h3 className="text-lg font-bold text-white font-heading mt-0.5">
                  {selectedIssue.title}
                </h3>
              </div>

              <span
                className="badge text-xs font-semibold"
                style={{
                  backgroundColor:
                    selectedIssue.status === 'USER_CONFIRMED'
                      ? 'rgba(16, 185, 129, 0.2)'
                      : selectedIssue.status === 'RESOLVED'
                      ? 'rgba(2, 132, 199, 0.2)'
                      : 'rgba(139, 92, 246, 0.2)',
                  color:
                    selectedIssue.status === 'USER_CONFIRMED'
                      ? '#6ee7b7'
                      : selectedIssue.status === 'RESOLVED'
                      ? '#7dd3fc'
                      : '#c4b5fd',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                {selectedIssue.status.replace('_', ' ')}
              </span>
            </div>

            {/* Evidence & Details */}
            <div className="space-y-3 text-xs mb-4">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400 font-semibold block mb-1">Observable Evidence:</span>
                <p className="text-slate-200">{selectedIssue.evidence}</p>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
                <span className="text-emerald-300 font-semibold block mb-1">Improvement Guidance:</span>
                <p className="text-emerald-100">{selectedIssue.recommendation}</p>
              </div>

              <div className="flex items-center justify-between text-slate-400 bg-slate-900/40 p-2.5 rounded-lg border border-slate-800">
                <span>Confidence: <strong className="text-white">{Math.round(selectedIssue.confidence * 100)}%</strong></span>
                <span>Confirmations: <strong className="text-emerald-400">{selectedIssue.confirmations || 0}</strong></span>
                <span>Severity: <strong className="text-rose-400 uppercase">{selectedIssue.severity}</strong></span>
              </div>
            </div>

            {/* Verification Actions */}
            <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  onVerifyIssue(selectedIssue.issue_id, 'confirm');
                  setSelectedIssue({ ...selectedIssue, confirmations: (selectedIssue.confirmations || 0) + 1, status: 'USER_CONFIRMED' });
                }}
                className="btn btn-emerald text-xs py-2 px-3 rounded-lg flex-1"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm In Person (+1)</span>
              </button>

              <button
                onClick={() => {
                  onVerifyIssue(selectedIssue.issue_id, 'resolve');
                  setSelectedIssue({ ...selectedIssue, status: 'RESOLVED' });
                }}
                className="btn btn-primary text-xs py-2 px-3 rounded-lg"
              >
                <span>Mark Resolved</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500">
            <MapPin className="w-12 h-12 mb-2 opacity-30 text-sky-400" />
            <h4 className="text-base font-semibold text-slate-300 mb-1">
              Select a Pin on the Map
            </h4>
            <p className="text-xs text-slate-400 max-w-xs">
              Click any colored pin to review observable evidence, check affected personas, or contribute community verification.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
