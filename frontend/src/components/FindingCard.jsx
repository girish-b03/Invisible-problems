import React, { useState } from 'react';
import {
  CheckCircle, XCircle, Edit3, MapPin, AlertTriangle,
  HelpCircle, Ruler, Lightbulb, Eye, Check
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
      className={`glass-panel p-4 transition-all duration-200 cursor-pointer animate-fade-in ${
        isSelected
          ? 'border-sky-500/50 bg-sky-500/[0.04] shadow-lg shadow-sky-500/5 ring-1 ring-sky-500/20'
          : 'hover:border-white/[0.1] hover:bg-white/[0.02]'
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text" value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full bg-dark-900 border border-sky-500/40 rounded-lg px-3 py-1.5 text-sm text-white font-semibold focus:outline-none focus:ring-1 focus:ring-sky-500/50"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <span className="truncate">{title}</span>
              {verifiedState === 'confirmed' && (
                <span className="shrink-0 inline-flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                  <Check className="w-2.5 h-2.5" /> Verified
                </span>
              )}
              {verifiedState === 'rejected' && (
                <span className="shrink-0 inline-flex items-center gap-1 text-[9px] font-bold text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">
                  <XCircle className="w-2.5 h-2.5" /> Rejected
                </span>
              )}
            </h3>
          )}
          <span className="text-[10px] text-slate-500 capitalize">
            {category?.replace('_', ' ')}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {getSeverityBadge(severity)}
          <div className="flex items-center gap-1 bg-white/[0.04] px-2 py-1 rounded-lg border border-white/[0.06] text-[11px] font-mono">
            <span className="text-slate-500">Conf</span>
            <span className="font-bold text-sky-300">{Math.round(confidence * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Observational Warning */}
      {is_observable_concern_only && (
        <div className="mb-3 p-2.5 rounded-lg bg-amber-500/[0.06] border border-amber-500/15 text-[11px] text-amber-200/80 flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span><strong>Observational only</strong> — requires on-site verification.</span>
        </div>
      )}

      {/* Evidence */}
      <div className="mb-3 bg-white/[0.02] p-3 rounded-xl border border-white/[0.05]">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-1">
          <Eye className="w-3 h-3 text-sky-400" />
          Evidence
        </div>
        <p className="text-xs text-slate-300 leading-relaxed italic">"{evidence}"</p>
      </div>

      {/* Personas */}
      <div className="mb-3">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Affected Groups
        </div>
        <div className="flex flex-wrap gap-1.5">
          {affected_accessibility_needs.map((p) => (
            <span key={p} className="badge badge-persona text-[10px]">
              {personaMap[p] || p}
            </span>
          ))}
        </div>
      </div>

      {/* Measurement */}
      {estimated_measurement && (
        <div className="mb-3 flex items-start gap-2 bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.05] text-xs">
          <Ruler className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-medium text-slate-300">{estimated_measurement}</span>
            <div className="text-[10px] text-amber-400/70 mt-0.5">Visual estimate — physical measurement required.</div>
          </div>
        </div>
      )}

      {/* Recommendation */}
      <div className="mb-3 flex items-start gap-2 bg-emerald-500/[0.04] p-2.5 rounded-lg border border-emerald-500/15 text-xs">
        <Lightbulb className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-medium text-emerald-300">Recommendation: </span>
          <span className="text-emerald-200/80">{recommendation}</span>
        </div>
      </div>

      {/* Uncertainty */}
      <div className="mb-3 flex items-start gap-2 bg-white/[0.015] p-2.5 rounded-lg border border-white/[0.05] text-xs text-slate-500">
        <HelpCircle className="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-medium text-slate-400">Uncertainty: </span>
          <span>{uncertainty_explanation}</span>
        </div>
      </div>

      {/* Notes */}
      {showNotesInput && (
        <div className="mb-3" onClick={(e) => e.stopPropagation()}>
          <textarea
            placeholder="Add auditor notes..."
            value={userNotes}
            onChange={(e) => setUserNotes(e.target.value)}
            className="w-full bg-dark-900 border border-white/[0.1] rounded-lg p-2.5 text-xs text-white placeholder-slate-600 resize-none h-16 focus:outline-none focus:border-sky-500/40"
          />
        </div>
      )}

      {/* Actions */}
      <div className="pt-3 border-t border-white/[0.05] flex flex-wrap items-center justify-between gap-2" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleConfirm}
            className={`btn text-[11px] py-1.5 px-3 rounded-lg ${
              verifiedState === 'confirmed' ? 'btn-emerald' : 'btn-secondary text-emerald-400 hover:bg-emerald-500/10'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {verifiedState === 'confirmed' ? 'Confirmed' : 'Confirm'}
          </button>

          <button
            onClick={handleReject}
            className={`btn text-[11px] py-1.5 px-3 rounded-lg ${
              verifiedState === 'rejected' ? 'btn-danger' : 'btn-secondary text-rose-400 hover:bg-rose-500/10'
            }`}
          >
            <XCircle className="w-3.5 h-3.5" />
            {verifiedState === 'rejected' ? 'Rejected' : 'Reject'}
          </button>

          {isEditing ? (
            <button onClick={handleSaveEdit} className="btn btn-primary text-[11px] py-1.5 px-3 rounded-lg">
              Save
            </button>
          ) : (
            <button
              onClick={() => { setIsEditing(true); setShowNotesInput(true); }}
              className="btn btn-secondary text-[11px] py-1.5 px-2.5 text-slate-400"
            >
              <Edit3 className="w-3 h-3" />
            </button>
          )}
        </div>

        <button
          onClick={handleMapAdd}
          className={`btn text-[11px] py-1.5 px-3 rounded-lg ${
            verifiedState === 'added_map' ? 'btn-primary' : 'btn-secondary text-sky-400 hover:bg-sky-500/10'
          }`}
        >
          <MapPin className="w-3.5 h-3.5" />
          {verifiedState === 'added_map' ? 'On Map' : '+ Map'}
        </button>
      </div>
    </div>
  );
}
