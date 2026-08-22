import React, { useState } from 'react';
import { ShieldCheck, Eye, EyeOff, Info, Layers, Maximize2 } from 'lucide-react';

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
    <div className="glass-panel p-5 flex flex-col h-full shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-3.5 pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center backdrop-blur-md">
            <Layers className="w-4 h-4 text-sky-300" />
          </div>
          <span className="text-xs font-bold text-white uppercase tracking-wider font-heading">
            Spatial AI Scene
          </span>
          <span className="text-[10px] font-mono font-bold text-sky-300 bg-sky-500/10 px-2.5 py-0.5 rounded-full border border-sky-400/30 backdrop-blur-md">
            {detections?.length || 0} regions
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full backdrop-blur-md shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            EXIF Purged • {facesCount || 0}F / {platesCount || 0}P Blurred
          </div>
          <button
            onClick={() => setShowPrivacyLayer(!showPrivacyLayer)}
            title="Toggle Privacy Blur Indicator"
            className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.08] transition-all backdrop-blur-md"
          >
            {showPrivacyLayer
              ? <Eye className="w-4 h-4 text-emerald-400" />
              : <EyeOff className="w-4 h-4 text-slate-500" />
            }
          </button>
        </div>
      </div>

      {/* Viewport */}
      <div className="relative rounded-2xl overflow-hidden bg-slate-950/80 border border-white/[0.08] flex-1 min-h-[380px] max-h-[520px] flex items-center justify-center select-none group shadow-inner backdrop-blur-md">
        {imageDataUri ? (
          <img src={imageDataUri} alt="Scanned space" className="w-full h-full object-contain max-h-[520px]" />
        ) : svgMarkup ? (
          <div className="w-full h-full flex items-center justify-center" dangerouslySetInnerHTML={{ __html: svgMarkup }} />
        ) : (
          <div className="text-slate-600 text-sm flex flex-col items-center gap-3 py-14">
            <Info className="w-10 h-10 opacity-30 text-sky-400" />
            <span className="text-slate-400 font-medium">Select a scenario or upload an image to begin</span>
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
                backgroundColor: isSelected || isHovered ? 'rgba(56, 189, 248, 0.24)' : 'rgba(255, 255, 255, 0.03)',
                boxShadow: isSelected || isHovered ? `0 0 25px ${borderColor}, inset 0 0 15px ${borderColor}40` : 'none'
              }}
            >
              <div
                className="bounding-box-label"
                style={{
                  backgroundColor: borderColor,
                  color: '#000',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.6)'
                }}
              >
                {d.title} ({Math.round(d.confidence * 100)}%)
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-3.5 pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-slate-400 gap-2">
        <div className="flex items-center gap-3.5">
          {[
            { label: 'Critical', color: 'bg-rose-500 shadow-[0_0_8px_#f43f5e]' },
            { label: 'High', color: 'bg-orange-500 shadow-[0_0_8px_#f97316]' },
            { label: 'Medium', color: 'bg-amber-400 shadow-[0_0_8px_#f59e0b]' },
            { label: 'Low', color: 'bg-sky-400 shadow-[0_0_8px_#38bdf8]' },
          ].map(({ label, color }) => (
            <span key={label} className="flex items-center gap-1.5 font-medium">
              <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
              {label}
            </span>
          ))}
        </div>
        <span className="text-slate-400 hidden sm:inline font-mono text-[10px] bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.06]">
          Click box to inspect
        </span>
      </div>
    </div>
  );
}
