import React from 'react';
import { ShieldCheck, Lock, EyeOff, Trash2, X, AlertTriangle, Sparkles } from 'lucide-react';

export function PrivacyModal({ isOpen, onClose, onPurgeData }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-fade-in">
      <div className="glass-modal p-7 max-w-xl w-full shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-all backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-white/[0.08]">
          <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shadow-md backdrop-blur-md">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold font-heading text-white tracking-tight">
              Privacy &amp; Security Architecture
            </h3>
            <p className="text-xs text-slate-400 font-medium">
              Ethical Guardrails &bull; Zero Identification &bull; Data Minimization
            </p>
          </div>
        </div>

        {/* Key Guarantees List */}
        <div className="space-y-3.5 text-xs mb-6">
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-start gap-3.5 backdrop-blur-xl">
            <EyeOff className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold text-white block mb-1 font-heading text-xs sm:text-sm">
                Automated Face &amp; License Plate Anonymization
              </span>
              <p className="text-slate-300 leading-relaxed">
                All human faces and vehicle license plates are detected and Gaussian-blurred in memory before persistent storage or visual broadcast.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-start gap-3.5 backdrop-blur-xl">
            <Lock className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold text-white block mb-1 font-heading text-xs sm:text-sm">
                EXIF &amp; GPS Hardware Stripping
              </span>
              <p className="text-slate-300 leading-relaxed">
                GPS hardware coordinates, device serial numbers, and camera timestamps are purged at binary ingestion.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-start gap-3.5 backdrop-blur-xl">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold text-white block mb-1 font-heading text-xs sm:text-sm">
                Zero Personal / Medical Inference
              </span>
              <p className="text-slate-300 leading-relaxed">
                The model strictly audits physical geometry, doorways, curbs, steps, and signs. It never classifies people as obstacles or infers disability.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4.5 border-t border-white/[0.08] flex items-center justify-between gap-3">
          <button
            onClick={() => { onPurgeData(); onClose(); }}
            className="btn btn-danger text-xs py-2.5 px-4 rounded-xl flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            <span>Purge All Session Data</span>
          </button>

          <button
            onClick={onClose}
            className="btn btn-primary text-xs py-2.5 px-6 rounded-xl shadow-lg shadow-sky-500/25"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
