import React, { useState } from 'react';
import {
  CheckCircle, XCircle, Edit3, MapPin, AlertTriangle,
  HelpCircle, Ruler, Lightbulb, Eye, Check, Sparkles
} from 'lucide-react';

export function FindingCard({
  detection,
  isSelected,
  onSelect,
  onVerify,
  onAddToMap
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(detection.title);
  const [userNotes, setUserNotes] = useState('');
  const [verifiedState, setVerifiedState] = useState(null);
  const [showNotesInput, setShowNotesInput] = useState(false);

  const {
    id, type, title, category, confidence, confidence_level,
    severity, evidence, affected_accessibility_needs = [],
    estimated_measurement, measurement_reliability,
    recommendation, uncertainty_explanation, is_observable_concern_only
  } = detection;

  const getSeverityBadge = (sev) => {
    const map = {
      critical: 'badge-critical',
      high: 'badge-high',
      medium: 'badge-medium',
      low: 'badge-low',
    };
    const cls = map[sev?.toLowerCase()] || 'badge-low';
    const label = sev ? `${sev.charAt(0).toUpperCase()}${sev.slice(1)}` : 'Observation';
    return <span className={`badge ${cls}`}>{label}</span>;
  };

  const personaMap = {
    wheelchair: '♿ Wheelchair',
    mobility_limitations: '🚶 Mobility',
    blind_low_vision: '👁️ Low Vision',
    deaf_hard_of_hearing: '🧏 Auditory',
    elderly: '👴 Elderly',
    temporary_mobility: '🩹 Temporary'
  };

  const handleConfirm = () => { setVerifiedState('confirmed'); onVerify(id, 'confirm', userNotes); };
  const handleReject = () => { setVerifiedState('rejected'); onVerify(id, 'reject', userNotes); };
  const handleSaveEdit = () => { setIsEditing(false); setVerifiedState('confirmed'); onVerify(id, 'edit', userNotes, { edited_title: editedTitle }); };
  const handleMapAdd = () => { setVerifiedState('added_map'); onAddToMap(detection); };

  return (
    <div
      onClick={() => onSelect(id)}
      className={`glass-panel p-6 sm:p-7 transition-all duration-300 cursor-pointer animate-fade-in ${
        isSelected
          ? 'border-cyan-400 bg-cyan-500/[0.1] shadow-[0_0_35px_rgba(0,243,255,0.4)] ring-2 ring-cyan-400/40 scale-[1.015]'
          : 'border-white/[0.08] hover:border-cyan-400/40 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(0,243,255,0.18)] hover:scale-[1.008]'
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text" value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full bg-slate-950/80 border border-cyan-400/50 rounded-xl px-4 py-2.5 text-sm text-white font-bold focus:outline-none focus:ring-2 focus:ring-cyan-400/50 backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2.5 font-heading tracking-tight">
              <span className="truncate">{title}</span>
              {verifiedState === 'confirmed' && (
                <span className="shrink-0 inline-flex items-center gap-1 text-[9px] font-extrabold text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-400/40 backdrop-blur-md">
                  <Check className="w-2.5 h-2.5" /> Verified
                </span>
              )}
              {verifiedState === 'rejected' && (
                <span className="shrink-0 inline-flex items-center gap-1 text-[9px] font-extrabold text-rose-300 bg-rose-500/20 px-2.5 py-0.5 rounded-full border border-rose-400/40 backdrop-blur-md">
                  <XCircle className="w-2.5 h-2.5" /> Rejected
                </span>
              )}
            </h3>
          )}
          <span className="text-[11px] text-slate-400 font-medium capitalize mt-1 block">
            {category?.replace('_', ' ')}
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {getSeverityBadge(severity)}
          <div className="flex items-center gap-1.5 bg-white/[0.05] px-3 py-1.5 rounded-xl border border-white/[0.08] text-xs font-mono backdrop-blur-md">
            <span className="text-slate-400 text-[10px]">Conf</span>
            <span className="font-extrabold text-cyan-300">{Math.round(confidence * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Observational Warning */}
      {is_observable_concern_only && (
        <div className="mb-4 p-3.5 rounded-xl bg-amber-500/[0.08] border border-amber-500/25 text-xs text-amber-200 flex items-center gap-2.5 backdrop-blur-md">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span><strong>Observational Only</strong>: Requires on-site inspector measurement.</span>
        </div>
      )}

      {/* Evidence */}
      <div className="mb-4 bg-white/[0.03] p-4 sm:p-4.5 rounded-2xl border border-white/[0.07] backdrop-blur-xl">
        <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-2">
          <Eye className="w-3.5 h-3.5 text-cyan-400" />
          Visual Evidence
        </div>
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">"{evidence}"</p>
      </div>

      {/* Affected Personas */}
      <div className="mb-4">
        <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-2.5">
          Affected User Groups
        </div>
        <div className="flex flex-wrap gap-2">
          {affected_accessibility_needs.map((p, idx) => (
            <span key={idx} className="badge badge-persona">
              {personaMap[p] || p}
            </span>
          ))}
        </div>
      </div>

      {/* Measurement */}
      {estimated_measurement && (
        <div className="mb-3.5 flex items-start gap-2.5 bg-white/[0.03] p-3 rounded-xl border border-white/[0.07] text-xs backdrop-blur-md">
          <Ruler className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-200">{estimated_measurement}</span>
            <div className="text-[10px] text-amber-300/80 mt-0.5">Visual estimation — physical calibration required.</div>
          </div>
        </div>
      )}

      {/* Recommendation */}
      <div className="mb-3.5 flex items-start gap-2.5 bg-emerald-500/[0.07] p-3 rounded-xl border border-emerald-500/20 text-xs backdrop-blur-md">
        <Lightbulb className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-emerald-300">Recommendation: </span>
          <span className="text-emerald-100/90 leading-relaxed">{recommendation}</span>
        </div>
      </div>

      {/* Uncertainty */}
      <div className="mb-3.5 flex items-start gap-2.5 bg-white/[0.02] p-2.5 rounded-xl border border-white/[0.06] text-xs text-slate-400 backdrop-blur-md">
        <HelpCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-slate-300">Uncertainty: </span>
          <span>{uncertainty_explanation}</span>
        </div>
      </div>

      {/* Notes Input */}
      {showNotesInput && (
        <div className="mb-3.5" onClick={(e) => e.stopPropagation()}>
          <textarea
            placeholder="Add on-site auditor notes & physical measurements..."
            value={userNotes}
            onChange={(e) => setUserNotes(e.target.value)}
            className="w-full bg-slate-950/90 border border-white/20 rounded-xl p-3 text-xs text-white placeholder-slate-500 resize-none h-18 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400/50 backdrop-blur-xl"
          />
        </div>
      )}

      {/* Actions */}
      <div className="pt-3.5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2">
          <button
            onClick={handleConfirm}
            className={`btn text-xs py-2 px-3.5 rounded-xl ${
              verifiedState === 'confirmed' ? 'btn-emerald' : 'btn-secondary text-emerald-300 hover:bg-emerald-500/15 hover:border-emerald-400/40'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {verifiedState === 'confirmed' ? 'Confirmed' : 'Confirm'}
          </button>

          <button
            onClick={handleReject}
            className={`btn text-xs py-2 px-3.5 rounded-xl ${
              verifiedState === 'rejected' ? 'btn-danger' : 'btn-secondary text-rose-300 hover:bg-rose-500/15 hover:border-rose-400/40'
            }`}
          >
            <XCircle className="w-3.5 h-3.5" />
            {verifiedState === 'rejected' ? 'Rejected' : 'Reject'}
          </button>

          {isEditing ? (
            <button onClick={handleSaveEdit} className="btn btn-primary text-xs py-2 px-4 rounded-xl">
              Save
            </button>
          ) : (
            <button
              onClick={() => { setIsEditing(true); setShowNotesInput(true); }}
              className="btn btn-secondary text-xs py-2 px-3 text-slate-300 hover:text-white"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <button
          onClick={handleMapAdd}
          className={`btn text-xs py-2 px-3.5 rounded-xl ${
            verifiedState === 'added_map' ? 'btn-primary' : 'btn-secondary text-sky-300 hover:bg-sky-500/15 hover:border-sky-400/40'
          }`}
        >
          <MapPin className="w-3.5 h-3.5" />
          {verifiedState === 'added_map' ? 'Pinned on Map' : '+ Pin on Map'}
        </button>
      </div>
    </div>
  );
}
