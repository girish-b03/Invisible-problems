import React, { useState, useRef } from 'react';
import { Camera, Upload, Video, Sparkles, RefreshCw, ImagePlus, ShieldCheck, Zap } from 'lucide-react';

export function Scanner({
  onAnalyzeFile,
  onSelectDemoScenario,
  isAnalyzing,
  currentScenario
}) {
  const [mode, setMode] = useState('upload');
  const [dragOver, setDragOver] = useState(false);
  const [notes, setNotes] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const startCamera = async () => {
    try {
      setMode('camera');
      setCameraActive(true);
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 } }
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      }
    } catch (err) {
      console.warn('Camera access not available:', err);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const captureCameraFrame = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], 'camera_snapshot.jpg', { type: 'image/jpeg' });
        stopCamera();
        setMode('upload');
        onAnalyzeFile(file, notes);
      }
    }, 'image/jpeg', 0.9);
  };

  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onAnalyzeFile(e.dataTransfer.files[0], notes);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onAnalyzeFile(e.target.files[0], notes);
    }
  };

  const modes = [
    { id: 'upload', label: 'Upload Photo', icon: Upload },
    { id: 'camera', label: 'Live Camera', icon: Camera, action: startCamera },
    { id: 'video', label: 'Walkthrough Video', icon: Video },
  ];

  return (
    <div className="glass-panel p-5.5 animate-fade-in shadow-2xl">
      {/* Mode Tabs */}
      <div className="flex items-center justify-between gap-3 mb-4.5">
        <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-2xl border border-white/[0.08] backdrop-blur-xl">
          {modes.map(({ id, label, icon: Icon, action }) => (
            <button
              key={id}
              onClick={() => { stopCamera(); setMode(id); action?.(); }}
              className={`flex items-center gap-1.5 text-xs font-semibold py-2 px-3.5 rounded-xl transition-all ${
                mode === id
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-md shadow-sky-500/25 border border-white/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-300 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/30 backdrop-blur-md">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            Auto-Blur Active
          </span>
        </div>
      </div>

      {/* Camera Viewfinder */}
      {mode === 'camera' && (
        <div className="relative rounded-2xl overflow-hidden bg-black border border-sky-400/40 aspect-video shadow-2xl">
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          <div className="scan-line" />

          <div className="absolute top-3.5 left-3.5 flex items-center gap-2 bg-slate-950/80 backdrop-blur-xl px-3.5 py-2 rounded-xl border border-white/15 text-xs text-white shadow-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            Live Viewfinder • EXIF Purge Ready
          </div>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3">
            <button
              onClick={captureCameraFrame}
              disabled={isAnalyzing}
              className="btn btn-emerald text-sm py-3 px-7 rounded-full shadow-2xl shadow-emerald-500/40 hover:scale-105 transition-transform"
            >
              <Camera className="w-4.5 h-4.5" />
              Capture & Analyze
            </button>
            <button onClick={stopCamera} className="btn btn-secondary text-sm py-3 px-5 rounded-full">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Upload Drop Zone */}
      {mode === 'upload' && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleFileDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative rounded-3xl p-10 text-center cursor-pointer transition-all duration-300 border-2 border-dashed group backdrop-blur-2xl ${
            dragOver
              ? 'border-sky-400 bg-sky-500/15 shadow-[0_0_35px_rgba(56,189,248,0.35)] scale-[0.995]'
              : 'border-white/[0.12] hover:border-sky-400/40 bg-white/[0.02] hover:bg-white/[0.04]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic"
            className="hidden"
            onChange={handleFileInputChange}
          />

          {/* Glowing Icon Container */}
          <div className="w-18 h-18 rounded-3xl bg-gradient-to-br from-sky-500/20 via-indigo-500/15 to-purple-500/15 border border-white/20 flex items-center justify-center mx-auto mb-4.5 group-hover:scale-110 group-hover:border-sky-400/50 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.3)] transition-all duration-300 backdrop-blur-xl">
            <ImagePlus className="w-8 h-8 text-sky-300 group-hover:text-white transition-colors" />
          </div>

          <h3 className="text-base sm:text-lg font-bold font-heading text-white mb-1.5">
            Drop photo of sidewalk, entrance, ramp, or signage
          </h3>
          <p className="text-xs text-slate-400 mb-5 max-w-md mx-auto leading-relaxed">
            JPEG, PNG, WebP supported (max 15MB). EXIF metadata is stripped & faces/plates are automatically blurred.
          </p>

          <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-200 bg-sky-500/20 px-5 py-2.5 rounded-full border border-sky-400/40 group-hover:bg-sky-500/30 group-hover:border-sky-400 group-hover:shadow-lg group-hover:shadow-sky-500/25 transition-all">
            <Upload className="w-4 h-4 text-sky-300" />
            Browse File to Audit
          </div>
        </div>
      )}

      {/* Video Upload */}
      {mode === 'video' && (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="rounded-3xl p-10 text-center cursor-pointer border-2 border-dashed border-white/[0.12] hover:border-purple-400/50 bg-white/[0.02] hover:bg-purple-500/[0.05] transition-all group backdrop-blur-2xl"
        >
          <input ref={fileInputRef} type="file" accept="video/mp4,video/quicktime,video/webm" className="hidden" onChange={handleFileInputChange} />
          <div className="w-18 h-18 rounded-3xl bg-gradient-to-br from-purple-500/20 via-pink-500/15 to-rose-500/15 border border-white/20 flex items-center justify-center mx-auto mb-4.5 group-hover:scale-110 transition-transform backdrop-blur-xl">
            <Video className="w-8 h-8 text-purple-300" />
          </div>
          <h3 className="text-base sm:text-lg font-bold font-heading text-white mb-1.5">
            Upload short video of pedestrian path
          </h3>
          <p className="text-xs text-slate-400 mb-5 max-w-md mx-auto leading-relaxed">
            Keyframes sampled along walking corridor to detect continuous barrier transitions.
          </p>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-purple-200 bg-purple-500/20 px-5 py-2.5 rounded-full border border-purple-400/40 hover:bg-purple-500/30 transition-all">
            Select MP4 / WebM Video
          </div>
        </div>
      )}

      {/* Analyzing Glass Toast Banner */}
      {isAnalyzing && (
        <div className="mt-4.5 p-4 rounded-2xl bg-sky-950/60 border border-sky-400/40 flex items-center gap-3.5 backdrop-blur-2xl shadow-xl animate-fade-in">
          <RefreshCw className="w-5 h-5 text-sky-400 animate-spin" />
          <div>
            <p className="text-sm font-bold text-sky-200">Executing Multi-Model Vision Pipeline...</p>
            <p className="text-[11px] text-sky-300/80 font-mono">EXIF Purge → Gaussian PII Shield → DINOv2 Ensemble → Deterministic Penalty Math</p>
          </div>
        </div>
      )}
    </div>
  );
}
