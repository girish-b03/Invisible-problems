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
    <div className="glass-panel p-6 sm:p-7.5 animate-fade-in shadow-2xl border-cyan-500/30">
      {/* Mode Tabs */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 bg-slate-950/70 p-2 rounded-2xl border border-cyan-500/20 backdrop-blur-xl shadow-inner">
          {modes.map(({ id, label, icon: Icon, action }) => (
            <button
              key={id}
              onClick={() => { stopCamera(); setMode(id); action?.(); }}
              className={`flex items-center gap-2 text-xs font-bold py-2.5 px-4.5 rounded-xl transition-all duration-300 ${
                mode === id
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_20px_rgba(0,243,255,0.4)] border border-cyan-300 font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-300 bg-emerald-500/15 px-4 py-2 rounded-full border border-emerald-400/40 backdrop-blur-md shadow-[0_0_15px_rgba(0,255,136,0.2)]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Auto-Blur Active
          </span>
        </div>
      </div>

      {/* Camera Viewfinder */}
      {mode === 'camera' && (
        <div className="relative rounded-3xl overflow-hidden bg-black border-2 border-cyan-400/50 aspect-video shadow-[0_0_40px_rgba(0,243,255,0.3)]">
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          <div className="scan-line" />

          <div className="absolute top-5 left-5 flex items-center gap-2.5 bg-slate-950/85 backdrop-blur-xl px-4 py-2 rounded-2xl border border-cyan-400/30 text-xs text-cyan-200 shadow-xl">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            Live Viewfinder &bull; EXIF Purge Ready
          </div>

          <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-4">
            <button
              onClick={captureCameraFrame}
              disabled={isAnalyzing}
              className="btn btn-emerald text-sm py-3 px-8 rounded-full shadow-[0_0_30px_rgba(0,255,136,0.5)] hover:scale-105 transition-transform"
            >
              <Camera className="w-4.5 h-4.5" />
              Capture &amp; Analyze
            </button>
            <button onClick={stopCamera} className="btn btn-secondary text-sm py-3 px-6 rounded-full">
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
          className={`relative rounded-3xl p-12 sm:p-14 text-center cursor-pointer transition-all duration-300 border-2 border-dashed group backdrop-blur-2xl flex flex-col items-center justify-center ${
            dragOver
              ? 'border-cyan-400 bg-cyan-500/20 shadow-[0_0_40px_rgba(0,243,255,0.5)] scale-[0.995]'
              : 'border-cyan-500/25 hover:border-cyan-400/60 bg-white/[0.015] hover:bg-cyan-500/[0.04] shadow-[0_0_25px_rgba(0,243,255,0.08)]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic"
            className="hidden"
            onChange={handleFileInputChange}
          />

          {/* Compact Icon Box */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-purple-500/20 border border-cyan-400/40 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-cyan-300 group-hover:shadow-[0_0_35px_rgba(0,243,255,0.5)] transition-all duration-300 backdrop-blur-xl shadow-lg shadow-cyan-950/50">
            <ImagePlus className="w-8 h-8 sm:w-9 sm:h-9 text-cyan-300 group-hover:text-white transition-colors" />
          </div>

          <h3 className="text-base sm:text-lg font-bold font-heading text-white mb-2.5 tracking-tight">
            Drop photo of sidewalk, entrance, ramp, or signage
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mb-7 max-w-lg mx-auto leading-relaxed">
            JPEG, PNG, WebP supported (max 15MB). EXIF metadata is stripped &amp; faces/plates are automatically blurred.
          </p>

          <div className="inline-flex items-center gap-2.5 text-xs font-extrabold text-slate-950 bg-gradient-to-r from-cyan-400 to-sky-300 px-7 py-3.5 rounded-full border border-cyan-200 shadow-[0_0_20px_rgba(0,243,255,0.4)] group-hover:shadow-[0_0_30px_rgba(0,243,255,0.7)] group-hover:scale-105 transition-all duration-300">
            <Upload className="w-4 h-4 text-slate-950" />
            Browse File to Audit
          </div>
        </div>
      )}

      {/* Video Upload */}
      {mode === 'video' && (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="rounded-3xl p-10 text-center cursor-pointer border-2 border-dashed border-purple-500/30 hover:border-purple-400/60 bg-white/[0.015] hover:bg-purple-500/[0.05] transition-all group backdrop-blur-2xl flex flex-col items-center justify-center shadow-[0_0_25px_rgba(168,85,247,0.1)]"
        >
          <input ref={fileInputRef} type="file" accept="video/mp4,video/quicktime,video/webm" className="hidden" onChange={handleFileInputChange} />
          
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-rose-500/20 border border-purple-400/40 flex items-center justify-center mb-4.5 group-hover:scale-110 group-hover:shadow-[0_0_35px_rgba(168,85,247,0.5)] transition-all backdrop-blur-xl">
            <Video className="w-8 h-8 sm:w-9 sm:h-9 text-purple-300" />
          </div>
          
          <h3 className="text-base sm:text-lg font-bold font-heading text-white mb-2 tracking-tight">
            Upload short video of pedestrian path
          </h3>
          <p className="text-xs text-slate-400 mb-6 max-w-md mx-auto leading-relaxed">
            Keyframes sampled along walking corridor to detect continuous barrier transitions.
          </p>
          
          <div className="inline-flex items-center gap-2 text-xs font-extrabold text-white bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full border border-purple-300 shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:shadow-[0_0_35px_rgba(168,85,247,0.7)] transition-all">
            Select MP4 / WebM Video
          </div>
        </div>
      )}

      {/* Analyzing Neon Glow Toast Banner */}
      {isAnalyzing && (
        <div className="mt-5 p-4.5 rounded-2xl bg-cyan-950/70 border-2 border-cyan-400/60 flex items-center gap-4 backdrop-blur-2xl shadow-[0_0_30px_rgba(0,243,255,0.35)] animate-fade-in">
          <RefreshCw className="w-6 h-6 text-cyan-300 animate-spin" />
          <div>
            <p className="text-sm font-extrabold text-cyan-200">Executing Multi-Model Vision Pipeline...</p>
            <p className="text-xs text-cyan-300/80 font-mono">EXIF Purge &rarr; Gaussian PII Shield &rarr; DINOv2 Ensemble &rarr; Deterministic Penalty Math</p>
          </div>
        </div>
      )}
    </div>
  );
}
