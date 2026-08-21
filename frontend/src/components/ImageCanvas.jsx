import React, { useState } from 'react';
import { ShieldCheck, Eye, EyeOff, Info, Layers } from 'lucide-react';

export function ImageCanvas({
  imageDataUri,
  svgMarkup,
  detections,
  selectedDetectionId,
  onSelectDetection,
  privacyApplied,
  facesCount,
  platesCount
}) {
  const [showPrivacyLayer, setShowPrivacyLayer] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);

  const getSeverityBorderColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return '#f43f5e';
      case 'high': return '#f97316';
      case 'medium': return '#f59e0b';
      case 'low': return '#38bdf8';
      default: return '#38bdf8';
    }
  };

  return (
    <div className="glass-panel p-4 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Spatial Analysis
          </span>
          <span className="text-[10px] font-medium text-slate-500 bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.06]">
            {detections?.length || 0} regions
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-medium text-emerald-400 bg-emerald-500/[0.08] border border-emerald-500/20 px-2.5 py-1 rounded-lg">
            <ShieldCheck className="w-3 h-3" />
            EXIF Stripped • {facesCount || 0}F / {platesCount || 0}P Blurred
          </div>
          <button
            onClick={() => setShowPrivacyLayer(!showPrivacyLayer)}
            title="Toggle Privacy"
            className="w-7 h-7 flex items-center justify-center rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-all"
          >
            {showPrivacyLayer
              ? <Eye className="w-3.5 h-3.5 text-emerald-400" />
              : <EyeOff className="w-3.5 h-3.5 text-slate-500" />
            }
          </button>
        </div>
      </div>

      {/* Viewport */}
      <div className="relative rounded-xl overflow-hidden bg-dark-900 border border-white/[0.06] flex-1 min-h-[360px] max-h-[520px] flex items-center justify-center select-none group">
        {imageDataUri ? (
          <img src={imageDataUri} alt="Scanned space" className="w-full h-full object-contain max-h-[520px]" />
        ) : svgMarkup ? (
          <div className="w-full h-full flex items-center justify-center" dangerouslySetInnerHTML={{ __html: svgMarkup }} />
        ) : (
          <div className="text-slate-600 text-sm flex flex-col items-center gap-3 py-12">
            <Info className="w-10 h-10 opacity-30" />
            <span className="text-slate-500">Select a scenario or upload an image</span>
          </div>
        )}

        {/* Bounding Boxes */}
        {detections?.map((d) => {
          if (!d.box_2d || d.box_2d.length < 4) return null;
          const [ymin, xmin, ymax, xmax] = d.box_2d;
          const top = `${ymin / 10}%`;
          const left = `${xmin / 10}%`;
          const height = `${(ymax - ymin) / 10}%`;
          const width = `${(xmax - xmin) / 10}%`;
          const isSelected = selectedDetectionId === d.id;
          const isHovered = hoveredId === d.id;
          const borderColor = getSeverityBorderColor(d.severity);

          return (
            <div
              key={d.id}
              onClick={() => onSelectDetection(d.id)}
              onMouseEnter={() => setHoveredId(d.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="bounding-box"
              style={{
                top, left, width, height,
                borderColor: isSelected || isHovered ? '#38bdf8' : borderColor,
                backgroundColor: isSelected || isHovered ? 'rgba(56, 189, 248, 0.18)' : 'rgba(255, 255, 255, 0.02)',
                boxShadow: isSelected || isHovered ? `0 0 18px ${borderColor}` : 'none'
              }}
            >
              <div
                className="bounding-box-label"
                style={{
                  backgroundColor: borderColor,
                  color: '#000',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.5)'
                }}
              >
                {d.title} ({Math.round(d.confidence * 100)}%)
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-500 gap-2">
        <div className="flex items-center gap-3">
          {[
            { label: 'Critical', color: 'bg-rose-500' },
            { label: 'High', color: 'bg-orange-500' },
            { label: 'Medium', color: 'bg-amber-400' },
            { label: 'Low', color: 'bg-sky-400' },
          ].map(({ label, color }) => (
            <span key={label} className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${color}`} />
              {label}
            </span>
          ))}
        </div>
        <span className="text-slate-600 hidden sm:inline">Click boxes to inspect</span>
      </div>
    </div>
  );
}
