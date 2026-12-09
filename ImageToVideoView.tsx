import React, { useRef, useState } from 'react';
import {
  Upload,
  Image as ImageIcon,
  Loader2,
  BookmarkPlus,
  BookmarkCheck,
  Play,
  Info,
} from 'lucide-react';
import {
  AppSettings,
  AspectRatio,
  Language,
  MotionPreset,
  ProjectItem,
} from '../../types';
import { TranslationDictionary } from '../../data/translations';
import { SAMPLE_IMAGE_LIBRARY } from '../../data/demoData';
import { DemoVideoPlayer } from '../DemoVideoPlayer';

interface ImageToVideoViewProps {
  language: Language;
  settings: AppSettings;
  t: TranslationDictionary;
  onSaveProject: (project: ProjectItem) => void;
  onLogHistory: (action: string, summary: string) => void;
}

export const ImageToVideoView: React.FC<ImageToVideoViewProps> = ({
  language,
  settings,
  t,
  onSaveProject,
  onLogHistory,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedImageUrl, setSelectedImageUrl] = useState<string>(SAMPLE_IMAGE_LIBRARY[1].url);
  const [selectedImageName, setSelectedImageName] = useState<string>(
    language === 'te' ? SAMPLE_IMAGE_LIBRARY[1].labelTe : SAMPLE_IMAGE_LIBRARY[1].labelEn
  );
  const [motionPreset, setMotionPreset] = useState<MotionPreset>('zoom-in');
  const [motionSpeed, setMotionSpeed] = useState<number>(1.0);
  const [durationSec, setDurationSec] = useState<number>(settings.defaultDurationSec);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(settings.defaultAspectRatio);
  const [overlayCaption, setOverlayCaption] = useState<string>('');

  const [isPreparing, setIsPreparing] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [renderKey, setRenderKey] = useState<number | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedImageUrl(reader.result);
        setSelectedImageName(file.name.replace(/\.[^.]+$/, ''));
        setSavedFlag(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAnimate = () => {
    if (!selectedImageUrl) return;
    setIsPreparing(true);
    setSavedFlag(false);
    setStageIndex(0);

    let step = 0;
    const total = t.imageToVideo.stages.length;
    const timer = window.setInterval(() => {
      step += 1;
      if (step < total) {
        setStageIndex(step);
      } else {
        window.clearInterval(timer);
        setIsPreparing(false);
        setRenderKey(Date.now());
        onLogHistory(
          'Image to Video Demo',
          `${selectedImageName} (${motionPreset} · ${aspectRatio} · ${durationSec}s)`
        );
      }
    }, 420);
  };

  const handleSave = () => {
    if (!selectedImageUrl) return;
    const newProject: ProjectItem = {
      id: `i2v-${Date.now()}`,
      title: overlayCaption.trim() || `${selectedImageName} Motion`,
      type: 'image-to-video',
      createdAt: new Date().toISOString(),
      isSimulated: true,
      thumbnailUrl: selectedImageUrl,
      aspectRatio,
      durationSec,
      motionPreset,
      visualStyle: 'cinematic',
      caption: overlayCaption.trim(),
    };
    onSaveProject(newProject);
    setSavedFlag(true);
  };

  const motionOptions: Array<{ id: MotionPreset; label: string }> = [
    { id: 'zoom-in', label: t.textToVideo.motions.zoomIn },
    { id: 'zoom-out', label: t.textToVideo.motions.zoomOut },
    { id: 'pan-left', label: t.textToVideo.motions.panLeft },
    { id: 'pan-right', label: t.textToVideo.motions.panRight },
    { id: 'orbit-drift', label: t.textToVideo.motions.orbitDrift },
    { id: 'static', label: t.textToVideo.motions.static },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
          <span className="text-violet-300 font-medium">{t.demo.simulatedShort}</span>
          <span aria-hidden="true">·</span>
          <span>{t.demo.notRealRender}</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
          {t.imageToVideo.title}
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl">{t.imageToVideo.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Controls */}
        <div className="lg:col-span-5 bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-5">
          {/* Upload Zone */}
          <div className="space-y-2.5">
            <span className="block text-sm font-medium text-slate-200">
              {t.imageToVideo.uploadTitle}
            </span>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="rounded-xl bg-[#0A0D1A] border border-dashed border-white/15 p-4 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-24 h-16 rounded-lg overflow-hidden bg-slate-900 border border-white/10 shrink-0">
                {selectedImageUrl ? (
                  <img
                    src={selectedImageUrl}
                    alt={selectedImageName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0 text-center sm:text-left space-y-1.5">
                <p className="text-xs font-medium text-slate-200 truncate">{selectedImageName}</p>
                <p className="text-[11px] text-slate-400">{t.imageToVideo.uploadDesc}</p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[40px] px-3.5 py-2 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-white inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-violet-300" />
                  <span>
                    {selectedImageUrl ? t.imageToVideo.changeImageBtn : t.imageToVideo.uploadBtn}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Sample Studio Photos */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-400">
              {t.imageToVideo.sampleImagesLabel}
            </span>
            <div className="grid grid-cols-5 gap-2">
              {SAMPLE_IMAGE_LIBRARY.map((item) => {
                const isSelected = selectedImageUrl === item.url;
                const label = language === 'te' ? item.labelTe : item.labelEn;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedImageUrl(item.url);
                      setSelectedImageName(label);
                      setMotionPreset(item.defaultMotion);
                      setSavedFlag(false);
                    }}
                    title={label}
                    className={`relative aspect-square rounded-lg overflow-hidden border transition cursor-pointer ${
                      isSelected
                        ? 'border-violet-400 ring-2 ring-violet-500/40'
                        : 'border-white/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Motion Preset */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-400">
              {t.imageToVideo.motionPresetLabel}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {motionOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMotionPreset(opt.id)}
                  className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap truncate ${
                    motionPreset === opt.id
                      ? 'bg-brand-gradient-subtle text-white border border-violet-500/45'
                      : 'bg-[#0A0D1A] text-slate-400 hover:text-slate-200 border border-white/8'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Motion Speed Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="i2v-speed" className="text-slate-400 font-medium">
                {t.imageToVideo.speedLabel}
              </label>
              <span className="font-mono-tabular text-slate-200">{motionSpeed.toFixed(1)}x</span>
            </div>
            <input
              id="i2v-speed"
              type="range"
              min={0.5}
              max={1.5}
              step={0.1}
              value={motionSpeed}
              onChange={(e) => setMotionSpeed(parseFloat(e.target.value))}
              className="w-full h-1.5 rounded-lg appearance-none bg-slate-800 accent-violet-500 cursor-pointer"
            />
          </div>

          {/* Aspect Ratio & Duration */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-400">
                {t.imageToVideo.aspectLabel}
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0A0D1A] rounded-xl border border-white/8">
                {(['16:9', '9:16', '1:1'] as AspectRatio[]).map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
                    className={`min-h-[38px] rounded-lg text-xs font-mono-tabular font-medium transition cursor-pointer ${
                      aspectRatio === ratio
                        ? 'bg-violet-600/80 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-400">
                {t.imageToVideo.durationLabel}
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0A0D1A] rounded-xl border border-white/8">
                {[5, 8, 12].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setDurationSec(sec)}
                    className={`min-h-[38px] rounded-lg text-xs font-mono-tabular font-medium transition cursor-pointer ${
                      durationSec === sec
                        ? 'bg-blue-600/80 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Optional Overlay Caption */}
          <div className="space-y-1.5">
            <label htmlFor="i2v-caption" className="block text-xs font-medium text-slate-400">
              {t.imageToVideo.overlayCaptionLabel}
            </label>
            <input
              id="i2v-caption"
              type="text"
              value={overlayCaption}
              onChange={(e) => setOverlayCaption(e.target.value)}
              placeholder={t.imageToVideo.overlayCaptionPlaceholder}
              className="w-full min-h-[44px] rounded-xl bg-[#0A0D1A] border border-white/10 focus:border-violet-500 focus:outline-none px-3.5 text-sm text-slate-100 placeholder:text-slate-500"
            />
          </div>

          {/* Animate CTA */}
          <button
            type="button"
            onClick={handleAnimate}
            disabled={isPreparing || !selectedImageUrl}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-brand-gradient text-white text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-65 active:scale-[0.99] transition cursor-pointer"
          >
            {isPreparing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            <span>
              {isPreparing ? t.imageToVideo.generatingBtn : t.imageToVideo.generateBtn}
            </span>
          </button>
        </div>

        {/* Right Preview Area */}
        <div className="lg:col-span-7 bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                {t.imageToVideo.previewHeading}
              </h3>
              <p className="text-xs text-slate-400">
                {selectedImageName} · {aspectRatio} · {durationSec}s
              </p>
            </div>

            {renderKey && !isPreparing && (
              <button
                type="button"
                onClick={handleSave}
                disabled={savedFlag}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  savedFlag
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    : 'bg-white/[0.06] hover:bg-white/[0.11] text-white border border-white/10'
                }`}
              >
                {savedFlag ? (
                  <BookmarkCheck className="w-4 h-4" />
                ) : (
                  <BookmarkPlus className="w-4 h-4" />
                )}
                <span>{savedFlag ? t.imageToVideo.savedBtn : t.imageToVideo.saveBtn}</span>
              </button>
            )}
          </div>

          {isPreparing ? (
            <div className="aspect-video w-full rounded-xl bg-[#070912] border border-white/10 flex flex-col items-center justify-center p-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-gradient-subtle border border-violet-500/30 flex items-center justify-center">
                <Loader2 className="w-7 h-7 text-blue-300 animate-spin" />
              </div>
              <p className="font-display text-sm font-semibold text-white">
                {t.imageToVideo.stages[stageIndex]}
              </p>
            </div>
          ) : selectedImageUrl ? (
            <DemoVideoPlayer
              key={renderKey ?? 'live-preview'}
              imageUrl={selectedImageUrl}
              title={overlayCaption.trim() || selectedImageName}
              caption={overlayCaption}
              showCaption={Boolean(overlayCaption.trim())}
              aspectRatio={aspectRatio}
              durationSec={durationSec}
              motionPreset={motionPreset}
              motionSpeed={motionSpeed}
              autoLoop={settings.autoLoopPreview}
              autoPlay={Boolean(renderKey)}
              reducedMotion={settings.reducedMotion}
              t={t}
            />
          ) : (
            <div className="aspect-video w-full rounded-xl bg-[#070912] border border-dashed border-white/12 flex flex-col items-center justify-center p-6 text-center space-y-3">
              <ImageIcon className="w-7 h-7 text-slate-500" />
              <h4 className="font-display text-sm font-semibold text-slate-200">
                {t.imageToVideo.emptyPreviewTitle}
              </h4>
              <p className="text-xs text-slate-400 max-w-md">
                {t.imageToVideo.emptyPreviewDesc}
              </p>
            </div>
          )}

          <div className="pt-2 border-t border-white/8 flex items-start gap-2.5 text-xs text-slate-400">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{t.demo.imageDisclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
