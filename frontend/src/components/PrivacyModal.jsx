import React from 'react';
import { ShieldCheck, Lock, EyeOff, Trash2, X, AlertTriangle } from 'lucide-react';

export function PrivacyModal({ isOpen, onClose, onPurgeData }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="glass-panel p-6 max-w-xl w-full border-slate-700 shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold font-heading text-white">
              Privacy &amp; Security Architecture
            </h3>
            <p className="text-xs text-slate-400">
              Ethical Guardrails &bull; Zero Identification &bull; Data Minimization
            </p>
          </div>
        </div>

        {/* Key Guarantees List */}
        <div className="space-y-3 text-xs mb-6">
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
            <EyeOff className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block mb-0.5">Automated Face &amp; License Plate Anonymization</span>
              <p className="text-slate-300">
                All human faces and vehicle license plates are detected and Gaussian-blurred in memory before persistent storage or visual broadcast.
              </p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
            <Lock className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block mb-0.5">EXIF &amp; Metadata Stripping</span>
              <p className="text-slate-300">
                GPS hardware coordinates, device serial numbers, and camera timestamps are stripped binary-level upon ingestion.
              </p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block mb-0.5">Zero Personal / Medical Inference</span>
              <p className="text-slate-300">
                The model strictly audits physical geometry, doorways, curbs, steps, and signs. It never classifies people as obstacles or infers disability.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={() => { onPurgeData(); onClose(); }}
            className="btn btn-danger text-xs py-2 px-3 rounded-lg flex items-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            <span>Purge All Session Data</span>
          </button>

          <button
            onClick={onClose}
            className="btn btn-primary text-xs py-2 px-5 rounded-lg"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
