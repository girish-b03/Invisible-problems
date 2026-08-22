import React from 'react';
import { ArrowLeft, Layers, ShieldCheck, Sparkles, Award, MapPin } from 'lucide-react';
import { ImageCanvas } from './ImageCanvas';
import { FindingCard } from './FindingCard';
import { RandomLetterSwap } from './ui/random-letter-swap';

export function InspectionView({
  analysisData,
  currentImageDataUri,
  currentSvgMarkup,
  selectedDetectionId,
  setSelectedDetectionId,
  onVerifyDetection,
  onAddToMap,
  onBack,
  activeScenarioTitle
}) {
  const detections = analysisData?.detections || [];
  const score = analysisData?.observation_score?.overall_score ?? 75;

  const getScoreColor = (s) => {
    if (s >= 85) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (s >= 65) return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    if (s >= 40) return 'text-orange-400 border-orange-500/30 bg-orange-500/10';
    return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-[1440px] mx-auto">
      {/* Top Header / Breadcrumb Bar */}
      <div className="glass-panel p-4.5 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3.5">
          <button
            onClick={onBack}
            className="btn btn-secondary text-xs py-2 px-3.5 rounded-xl text-sky-300 hover:text-white flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <RandomLetterSwap label="Back to Overview" staggerDuration={0.02} />
          </button>

          <div className="h-5 w-[1px] bg-white/10 hidden sm:block" />

          <div>
            <h2 className="text-base sm:text-lg font-extrabold font-heading text-white flex items-center gap-2">
              <span>Spatial Scene &amp; Barrier Findings</span>
              {activeScenarioTitle && (
                <span className="text-xs font-normal text-slate-400 hidden md:inline font-sans">
                  — {activeScenarioTitle}
                </span>
              )}
            </h2>
            <p className="text-[11px] text-slate-400 font-medium">
              Interactive 2D Bounding Boxes &bull; Multi-Persona Impact &bull; Human Verification
            </p>
          </div>
        </div>

        {/* Live Score Pill */}
        <div className="flex items-center gap-2.5">
          <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-2xl border text-xs font-bold backdrop-blur-md ${getScoreColor(score)}`}>
            <Award className="w-3.5 h-3.5" />
            <span>Score: {score}/100</span>
          </div>

          <span className="text-[10px] font-mono text-slate-300 bg-white/[0.04] px-3 py-1.5 rounded-xl border border-white/[0.08] backdrop-blur-md">
            {detections.length} Observable Barrier(s)
          </span>
        </div>
      </div>

      {/* Two-Column: Spatial Canvas + Finding Cards */}
      <div className="layout-grid">
        {/* Left Column: Spatial AI Scene */}
        <div className="h-full">
          <ImageCanvas
            imageDataUri={currentImageDataUri}
            svgMarkup={currentSvgMarkup}
            detections={detections}
            selectedDetectionId={selectedDetectionId}
            onSelectDetection={setSelectedDetectionId}
            privacyApplied={analysisData?.privacy_applied}
            facesCount={analysisData?.faces_anonymized_count}
            platesCount={analysisData?.plates_anonymized_count}
          />
        </div>

        {/* Right Column: Potential Barrier Finding Cards */}
        <div className="space-y-3.5">
          <div className="flex items-center justify-between px-1.5">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 font-heading">
              Potential Barriers ({detections.length})
            </h3>
            <span className="text-[10px] font-mono text-slate-400 bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/[0.06]">
              Human Verification Required
            </span>
          </div>

          {detections.length === 0 ? (
            <div className="glass-panel p-10 text-center shadow-xl">
              <p className="text-base font-bold text-emerald-300 mb-1 font-heading">
                No significant physical barriers observed.
              </p>
              <p className="text-xs text-slate-400">
                Physical on-site measurements and accessibility inspector review still advised.
              </p>
            </div>
          ) : (
            detections.map((detection) => (
              <FindingCard
                key={detection.id}
                detection={detection}
                isSelected={selectedDetectionId === detection.id}
                onSelect={(id) => setSelectedDetectionId(id)}
                onVerify={onVerifyDetection}
                onAddToMap={onAddToMap}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
