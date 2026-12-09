import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Download,
  Maximize2,
  X,
  Film,
  Check,
  AlertCircle,
} from 'lucide-react';
import { AspectRatio, MotionPreset, VisualStyle } from '../types';
import { TranslationDictionary } from '../data/translations';

interface DemoVideoPlayerProps {
  imageUrl: string;
  title: string;
  caption?: string;
  showCaption?: boolean;
  aspectRatio: AspectRatio;
  durationSec: number;
  motionPreset: MotionPreset;
  visualStyle?: VisualStyle;
  motionSpeed?: number;
  autoLoop?: boolean;
  autoPlay?: boolean;
  reducedMotion?: boolean;
  t: TranslationDictionary;
  compact?: boolean;
}

function formatTime(sec: number): string {
  const clamped = Math.max(0, sec);
  const mins = Math.floor(clamped / 60);
  const secs = Math.floor(clamped % 60);
  const tenths = Math.floor((clamped % 1) * 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

function getCanvasResolution(ratio: AspectRatio): { width: number; height: number } {
  switch (ratio) {
    case '9:16':
      return { width: 540, height: 960 };
    case '1:1':
      return { width: 720, height: 720 };
    case '16:9':
    default:
      return { width: 960, height: 540 };
  }
}

export const DemoVideoPlayer: React.FC<DemoVideoPlayerProps> = ({
  imageUrl,
  title,
  caption,
  showCaption = true,
  aspectRatio,
  durationSec,
  motionPreset,
  visualStyle = 'cinematic',
  motionSpeed = 1,
  autoLoop = true,
  autoPlay = false,
  reducedMotion = false,
  t,
  compact = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);
  const currentTimeRef = useRef<number>(0);

  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [currentTime, setCurrentTime] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  // Reset timeline when key video params change
  useEffect(() => {
    currentTimeRef.current = 0;
    setCurrentTime(0);
  }, [imageUrl, durationSec, motionPreset, aspectRatio]);

  // Load image into offscreen Image element safely
  useEffect(() => {
    setImageLoaded(false);
    setImageFailed(false);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      imageRef.current = img;
      setImageLoaded(true);
      setImageFailed(false);
    };
    img.onerror = () => {
      imageRef.current = null;
      setImageLoaded(false);
      setImageFailed(true);
    };
    img.src = imageUrl;

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [imageUrl]);

  const drawFrame = useCallback(
    (timeSec: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const { width, height } = canvas;
      const progress = Math.min(1, Math.max(0, durationSec > 0 ? timeSec / durationSec : 0));
      const smoothP = progress * progress * (3 - 2 * progress); // smoothstep
      const intensity = reducedMotion ? 0 : Math.min(1.6, Math.max(0.4, motionSpeed));

      ctx.clearRect(0, 0, width, height);

      // Base fallback dark gradient studio canvas (ensures zero broken visuals)
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#0f1226');
      bgGrad.addColorStop(0.5, '#191438');
      bgGrad.addColorStop(1, '#0b162e');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const img = imageRef.current;
      if (img && img.naturalWidth > 0 && !imageFailed) {
        // Calculate object-cover scale
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const canvasAspect = width / height;
        let baseW = width;
        let baseH = height;
        if (imgAspect > canvasAspect) {
          baseH = height;
          baseW = height * imgAspect;
        } else {
          baseW = width;
          baseH = width / imgAspect;
        }

        // Camera motion transforms
        let scale = 1.06;
        let offsetX = 0;
        let offsetY = 0;
        let rotation = 0;

        switch (motionPreset) {
          case 'zoom-in':
            scale = 1.04 + 0.18 * smoothP * intensity;
            offsetY = -height * 0.015 * smoothP * intensity;
            break;
          case 'zoom-out':
            scale = 1.24 - 0.18 * smoothP * intensity;
            offsetY = height * 0.015 * (1 - smoothP) * intensity;
            break;
          case 'pan-left':
            scale = 1.18;
            offsetX = width * 0.07 * (0.5 - smoothP) * intensity;
            break;
          case 'pan-right':
            scale = 1.18;
            offsetX = -width * 0.07 * (0.5 - smoothP) * intensity;
            break;
          case 'orbit-drift':
            scale = 1.14 + Math.sin(progress * Math.PI) * 0.06 * intensity;
            offsetX = Math.sin(progress * Math.PI * 2) * width * 0.025 * intensity;
            offsetY = Math.cos(progress * Math.PI * 2) * height * 0.02 * intensity;
            rotation = Math.sin(progress * Math.PI * 2) * 0.012 * intensity;
            break;
          case 'static':
          default:
            scale = 1.02;
            break;
        }

        ctx.save();
        ctx.translate(width / 2 + offsetX, height / 2 + offsetY);
        if (rotation !== 0) ctx.rotate(rotation);
        ctx.scale(scale, scale);
        ctx.drawImage(img, -baseW / 2, -baseH / 2, baseW, baseH);
        ctx.restore();
      } else {
        // Stylized atmospheric fallback animation if image is loading or unavailable
        ctx.save();
        const beamX = width * (0.25 + 0.5 * smoothP);
        const rad = ctx.createRadialGradient(beamX, height * 0.42, 20, beamX, height * 0.42, width * 0.55);
        rad.addColorStop(0, 'rgba(124, 58, 237, 0.34)');
        rad.addColorStop(0.5, 'rgba(37, 99, 235, 0.18)');
        rad.addColorStop(1, 'rgba(9, 11, 20, 0)');
        ctx.fillStyle = rad;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      // Apply subtle visual color grading wash
      ctx.save();
      if (visualStyle === 'neon-city') {
        const tint = ctx.createLinearGradient(0, 0, width, height);
        tint.addColorStop(0, 'rgba(109, 40, 217, 0.16)');
        tint.addColorStop(1, 'rgba(37, 99, 235, 0.18)');
        ctx.fillStyle = tint;
        ctx.fillRect(0, 0, width, height);
      } else if (visualStyle === 'anime-mood') {
        const tint = ctx.createLinearGradient(0, 0, 0, height);
        tint.addColorStop(0, 'rgba(139, 92, 246, 0.14)');
        tint.addColorStop(1, 'rgba(15, 23, 42, 0.25)');
        ctx.fillStyle = tint;
        ctx.fillRect(0, 0, width, height);
      } else if (visualStyle === 'documentary') {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
        ctx.fillRect(0, 0, width, height);
      } else if (visualStyle === 'nature-aerial') {
        const tint = ctx.createLinearGradient(0, 0, width, 0);
        tint.addColorStop(0, 'rgba(30, 64, 175, 0.12)');
        tint.addColorStop(1, 'rgba(79, 70, 229, 0.08)');
        ctx.fillStyle = tint;
        ctx.fillRect(0, 0, width, height);
      }
      ctx.restore();

      // Measured cinematic vignette
      const vig = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.35,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.72
      );
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(6,8,16,0.52)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);

      // Subtle bottom scrim + kinetic caption if enabled
      const activeCaption = (caption || '').trim();
      if (showCaption && activeCaption) {
        const scrimH = Math.round(height * 0.26);
        const scrim = ctx.createLinearGradient(0, height - scrimH, 0, height);
        scrim.addColorStop(0, 'rgba(6, 8, 18, 0)');
        scrim.addColorStop(0.55, 'rgba(6, 8, 18, 0.65)');
        scrim.addColorStop(1, 'rgba(6, 8, 18, 0.88)');
        ctx.fillStyle = scrim;
        ctx.fillRect(0, height - scrimH, width, scrimH);

        const fadeAlpha =
          progress < 0.08 ? progress / 0.08 : progress > 0.92 ? (1 - progress) / 0.08 : 1;

        ctx.save();
        ctx.globalAlpha = Math.max(0.25, fadeAlpha);
        const fontSize = Math.max(16, Math.round(width * 0.026));
        ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", "Noto Sans Telugu", sans-serif`;
        ctx.fillStyle = '#f8fafc';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';

        const maxTextWidth = width * 0.84;
        const words = activeCaption.split(' ');
        const lines: string[] = [];
        let currentLine = '';
        for (const word of words) {
          const testLine = currentLine ? `${currentLine} ${word}` : word;
          if (ctx.measureText(testLine).width > maxTextWidth && currentLine) {
            lines.push(currentLine);
            currentLine = word;
          } else {
            currentLine = testLine;
          }
        }
        if (currentLine) lines.push(currentLine);
        const displayLines = lines.slice(0, 2);
        const lineHeight = fontSize * 1.35;
        const bottomBase = height - Math.round(height * 0.055);
        displayLines.forEach((line, idx) => {
          const y = bottomBase - (displayLines.length - 1 - idx) * lineHeight;
          ctx.fillText(line, width / 2, y);
        });
        ctx.restore();
      }
    },
    [caption, durationSec, imageFailed, motionPreset, motionSpeed, reducedMotion, showCaption, visualStyle]
  );

  // Redraw when static or dependencies update
  useEffect(() => {
    drawFrame(currentTimeRef.current);
  }, [drawFrame, imageLoaded, aspectRatio]);

  // Animation loop
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameTimeRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = now;
      }
      const deltaSec = (now - lastFrameTimeRef.current) / 1000;
      lastFrameTimeRef.current = now;

      let nextTime = currentTimeRef.current + deltaSec;
      if (nextTime >= durationSec) {
        if (autoLoop) {
          nextTime = 0;
        } else {
          nextTime = durationSec;
          currentTimeRef.current = nextTime;
          setCurrentTime(nextTime);
          drawFrame(nextTime);
          setIsPlaying(false);
          return;
        }
      }

      currentTimeRef.current = nextTime;
      setCurrentTime(nextTime);
      drawFrame(nextTime);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isPlaying, durationSec, autoLoop, drawFrame]);

  const handleTogglePlay = () => {
    if (currentTimeRef.current >= durationSec) {
      currentTimeRef.current = 0;
      setCurrentTime(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    currentTimeRef.current = 0;
    setCurrentTime(0);
    drawFrame(0);
    setIsPlaying(true);
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    currentTimeRef.current = val;
    setCurrentTime(val);
    drawFrame(val);
  };

  const handleExportWebm = async () => {
    setExportMessage(null);
    const canvas = canvasRef.current;
    if (!canvas || typeof MediaRecorder === 'undefined' || typeof canvas.captureStream !== 'function') {
      setExportMessage({ kind: 'error', text: t.player.exportUnsupported });
      return;
    }

    try {
      const mimeTypes = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
      const supportedMime = mimeTypes.find((m) => MediaRecorder.isTypeSupported(m));
      if (!supportedMime) {
        setExportMessage({ kind: 'error', text: t.player.exportUnsupported });
        return;
      }

      setIsExporting(true);
      currentTimeRef.current = 0;
      setCurrentTime(0);
      setIsPlaying(true);

      const stream = canvas.captureStream(30);
      const recorder = new MediaRecorder(stream, { mimeType: supportedMime });
      const chunks: BlobPart[] = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      const recordMs = Math.min(durationSec, 5) * 1000;

      await new Promise<void>((resolve, reject) => {
        recorder.onerror = () => reject(new Error('Recording failed'));
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: supportedMime });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          const safeName = title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') || 'vibecut-demo';
          a.download = `${safeName}-demo.webm`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1500);
          resolve();
        };

        recorder.start();
        setTimeout(() => {
          if (recorder.state !== 'inactive') {
            recorder.stop();
          }
        }, recordMs);
      });

      setExportMessage({ kind: 'success', text: t.player.exportDone });
      setTimeout(() => setExportMessage(null), 4000);
    } catch {
      setExportMessage({ kind: 'error', text: t.player.exportUnsupported });
    } finally {
      setIsExporting(false);
    }
  };

  const { width, height } = getCanvasResolution(aspectRatio);

  const stageAspectClass =
    aspectRatio === '9:16'
      ? 'aspect-[9/16] max-h-[440px] mx-auto'
      : aspectRatio === '1:1'
        ? 'aspect-square max-h-[420px] mx-auto'
        : 'aspect-video w-full';

  const renderViewport = (expandedMode: boolean) => (
    <div
      className={`relative overflow-hidden rounded-xl bg-[#070912] border border-white/10 ${
        expandedMode ? 'w-full max-w-4xl mx-auto' : ''
      }`}
    >
      <div className={`relative w-full bg-[#070912] flex items-center justify-center ${expandedMode ? 'max-h-[70vh]' : ''}`}>
        <div className={`relative overflow-hidden ${stageAspectClass}`}>
          <canvas
            ref={expandedMode ? undefined : canvasRef}
            width={width}
            height={height}
            className={`block w-full h-full object-contain ${expandedMode ? 'hidden' : ''}`}
          />
          {expandedMode && (
            <img
              src={imageUrl}
              alt={title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          )}

          {/* Honest Demo Simulation Overlay Scrim */}
          <div className="pointer-events-none absolute top-0 left-0 right-0 flex items-center justify-between px-3.5 py-2.5 bg-gradient-to-b from-black/75 via-black/35 to-transparent">
            <span className="text-[11px] font-medium tracking-wider text-slate-200/95 font-mono-tabular">
              {t.player.demoOverlay}
            </span>
            <span className="text-[11px] text-slate-300/90 font-mono-tabular">
              {aspectRatio} · {durationSec}s
            </span>
          </div>

          {/* Center Play Trigger when Paused */}
          {!isPlaying && !expandedMode && (
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={t.player.play}
              className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors cursor-pointer group"
            >
              <span className="w-14 h-14 rounded-full bg-brand-gradient text-white flex items-center justify-center shadow-lg shadow-violet-950/50 group-hover:scale-105 transition-transform">
                <Play className="w-6 h-6 ml-0.5 fill-current" />
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Controls Bar */}
      {!expandedMode && (
        <div className="bg-[#0D1020] border-t border-white/8 px-3.5 py-3 space-y-2.5">
          {/* Scrubber */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-mono-tabular w-12 shrink-0">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={durationSec}
              step={0.1}
              value={currentTime}
              onChange={handleScrub}
              aria-label="Timeline scrubber"
              className="w-full h-1.5 rounded-lg appearance-none bg-slate-800 accent-violet-500 cursor-pointer"
            />
            <span className="text-xs text-slate-400 font-mono-tabular w-12 text-right shrink-0">
              {formatTime(durationSec)}
            </span>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="min-h-[40px] px-3.5 py-2 rounded-lg bg-brand-gradient text-white text-xs font-semibold flex items-center gap-1.5 hover:opacity-95 active:scale-[0.98] transition cursor-pointer whitespace-nowrap shrink-0"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? t.player.pause : t.player.play}</span>
              </button>

              <button
                type="button"
                onClick={handleRestart}
                aria-label={t.player.restart}
                title={t.player.restart}
                className="min-h-[40px] min-w-[40px] px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 flex items-center justify-center transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {!compact && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportWebm}
                  disabled={isExporting}
                  className="min-h-[40px] px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-60 text-slate-200 border border-white/10 text-xs font-medium flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isExporting ? (
                    <Film className="w-3.5 h-3.5 animate-spin text-violet-400" />
                  ) : (
                    <Download className="w-3.5 h-3.5 text-blue-400" />
                  )}
                  <span>{isExporting ? t.player.exporting : t.player.exportWebm}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsExpanded(true)}
                  aria-label={t.player.fullscreen}
                  title={t.player.fullscreen}
                  className="min-h-[40px] min-w-[40px] rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 flex items-center justify-center transition cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {exportMessage && (
            <div
              className={`flex items-center gap-2 text-xs pt-1 ${
                exportMessage.kind === 'success' ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {exportMessage.kind === 'success' ? (
                <Check className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{exportMessage.text}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      {renderViewport(false)}

      {/* Expanded Frame Inspection Modal */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <div className="w-full max-w-4xl space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-white">{title}</h3>
                <p className="text-xs text-slate-400">{t.demo.notRealRender}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="min-h-[44px] min-w-[44px] rounded-lg bg-white/10 hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
                aria-label={t.player.closeFullscreen}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderViewport(true)}
          </div>
        </div>
      )}
    </>
  );
};
