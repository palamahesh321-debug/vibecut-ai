import React, { useEffect, useState } from 'react';
import { Wand2, BookmarkCheck, BookmarkPlus, Film, Loader2, Info } from 'lucide-react';
import {
  AppSettings,
  AspectRatio,
  Language,
  MotionPreset,
  ProjectItem,
  VisualStyle,
} from '../../types';
import { TranslationDictionary } from '../../data/translations';
import {
  matchPromptToStudioImage,
  TEXT_TO_VIDEO_PRESETS,
} from '../../data/demoData';
import { DemoVideoPlayer } from '../DemoVideoPlayer';

interface TextToVideoViewProps {
  initialPrompt?: string;
  language: Language;
  settings: AppSettings;
  t: TranslationDictionary;
  onSaveProject: (project: ProjectItem) => void;
  onLogHistory: (action: string, summary: string) => void;
}

interface GeneratedPreview {
  prompt: string;
  imageUrl: string;
  aspectRatio: AspectRatio;
  durationSec: number;
  motionPreset: MotionPreset;
  visualStyle: VisualStyle;
  showCaption: boolean;
  generatedAt: number;
}

export const TextToVideoView: React.FC<TextToVideoViewProps> = ({
  initialPrompt,
  language,
  settings,
  t,
  onSaveProject,
  onLogHistory,
}) => {
  const [prompt, setPrompt] = useState(initialPrompt || '');
  const [visualStyle, setVisualStyle] = useState<VisualStyle>('cinematic');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(settings.defaultAspectRatio);
  const [durationSec, setDurationSec] = useState<number>(settings.defaultDurationSec);
  const [motionPreset, setMotionPreset] = useState<MotionPreset>('zoom-in');
  const [showCaption, setShowCaption] = useState<boolean>(true);

  const [isGenerating, setIsGenerating] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [preview, setPreview] = useState<GeneratedPreview | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      setPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  const presets = TEXT_TO_VIDEO_PRESETS[language];

  const styleOptions: Array<{ id: VisualStyle; label: string }> = [
    { id: 'cinematic', label: t.textToVideo.styles.cinematic },
    { id: 'neon-city', label: t.textToVideo.styles.neonCity },
    { id: 'nature-aerial', label: t.textToVideo.styles.natureAerial },
    { id: 'documentary', label: t.textToVideo.styles.documentary },
    { id: 'anime-mood', label: t.textToVideo.styles.animeMood },
  ];

  const motionOptions: Array<{ id: MotionPreset; label: string }> = [
    { id: 'zoom-in', label: t.textToVideo.motions.zoomIn },
    { id: 'zoom-out', label: t.textToVideo.motions.zoomOut },
    { id: 'pan-left', label: t.textToVideo.motions.panLeft },
    { id: 'pan-right', label: t.textToVideo.motions.panRight },
    { id: 'orbit-drift', label: t.textToVideo.motions.orbitDrift },
    { id: 'static', label: t.textToVideo.motions.static },
  ];

  const ratioOptions: AspectRatio[] = ['16:9', '9:16', '1:1'];
  const durationOptions: number[] = [5, 10, 15];

  const handleGenerate = () => {
    const activePrompt = prompt.trim() || presets[0].prompt;
    if (!prompt.trim()) setPrompt(activePrompt);

    setIsGenerating(true);
    setSavedFlag(false);
    setStageIndex(0);
    setProgressPct(12);

    const totalSteps = t.textToVideo.stages.length;
    let step = 0;

    const timer = window.setInterval(() => {
      step += 1;
      if (step < totalSteps) {
        setStageIndex(step);
        setProgressPct(Math.min(92, Math.round(((step + 1) / totalSteps) * 90)));
      } else {
        window.clearInterval(timer);
        const matchedUrl = matchPromptToStudioImage(activePrompt, visualStyle);
        setPreview({
          prompt: activePrompt,
          imageUrl: matchedUrl,
          aspectRatio,
          durationSec,
          motionPreset,
          visualStyle,
          showCaption,
          generatedAt: Date.now(),
        });
        setProgressPct(100);
        setIsGenerating(false);
        onLogHistory(
          'Text to Video Demo',
          `${activePrompt.slice(0, 56)}${activePrompt.length > 56 ? '…' : ''} (${aspectRatio} · ${durationSec}s)`
        );
      }
    }, 480);
  };

  const handleSave = () => {
    if (!preview) return;
    const cleanTitle = preview.prompt.split(/[.,\n]/)[0].trim().slice(0, 46) || 'Untitled Demo Video';
    const newProject: ProjectItem = {
      id: `t2v-${Date.now()}`,
      title: cleanTitle,
      type: 'text-to-video',
      createdAt: new Date().toISOString(),
      isSimulated: true,
      thumbnailUrl: preview.imageUrl,
      prompt: preview.prompt,
      aspectRatio: preview.aspectRatio,
      durationSec: preview.durationSec,
      motionPreset: preview.motionPreset,
      visualStyle: preview.visualStyle,
      caption: preview.showCaption ? preview.prompt.slice(0, 72) : '',
    };
    onSaveProject(newProject);
    setSavedFlag(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
          <span className="text-violet-300 font-medium">{t.demo.simulatedShort}</span>
          <span aria-hidden="true">·</span>
          <span>{t.demo.notRealRender}</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
          {t.textToVideo.title}
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl">{t.textToVideo.subtitle}</p>
      </div>

      {/* Main 2-Column Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Controls Panel */}
        <div className="lg:col-span-5 bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-5">
          {/* Prompt Input */}
          <div className="space-y-2">
            <label htmlFor="t2v-prompt" className="block text-sm font-medium text-slate-200">
              {t.textToVideo.promptLabel}
            </label>
            <textarea
              id="t2v-prompt"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={t.textToVideo.promptPlaceholder}
              className="w-full rounded-xl bg-[#0A0D1A] border border-white/10 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/25 px-3.5 py-3 text-sm text-slate-100 placeholder:text-slate-500 resize-none"
            />
          </div>

          {/* Starter Prompts */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-400">
              {t.textToVideo.starterPromptsLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setPrompt(preset.prompt);
                    setVisualStyle(preset.style);
                    setMotionPreset(preset.motion);
                  }}
                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/8 text-xs font-medium text-slate-200 transition cursor-pointer whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Style */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-400">
              {t.textToVideo.styleLabel}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {styleOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVisualStyle(opt.id)}
                  className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap truncate ${
                    visualStyle === opt.id
                      ? 'bg-brand-gradient-subtle text-white border border-violet-500/45'
                      : 'bg-[#0A0D1A] text-slate-400 hover:text-slate-200 border border-white/8'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Aspect Ratio & Duration */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-400">
                {t.textToVideo.aspectLabel}
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0A0D1A] rounded-xl border border-white/8">
                {ratioOptions.map((ratio) => (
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
                {t.textToVideo.durationLabel}
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0A0D1A] rounded-xl border border-white/8">
                {durationOptions.map((sec) => (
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

          {/* Camera Motion */}
          <div className="space-y-2">
            <label htmlFor="t2v-motion" className="block text-xs font-medium text-slate-400">
              {t.textToVideo.motionLabel}
            </label>
            <select
              id="t2v-motion"
              value={motionPreset}
              onChange={(e) => setMotionPreset(e.target.value as MotionPreset)}
              className="w-full min-h-[44px] rounded-xl bg-[#0A0D1A] border border-white/10 px-3.5 text-sm text-slate-100 focus:border-violet-500 focus:outline-none"
            >
              {motionOptions.map((m) => (
                <option key={m.id} value={m.id} className="bg-[#0D1020] text-slate-100">
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          {/* Subtitle Toggle */}
          <label className="flex items-center justify-between gap-3 pt-1 cursor-pointer min-h-[40px]">
            <span className="text-xs sm:text-sm text-slate-300">
              {t.textToVideo.captionToggle}
            </span>
            <input
              type="checkbox"
              checked={showCaption}
              onChange={(e) => setShowCaption(e.target.checked)}
              className="w-4 h-4 accent-violet-500 rounded cursor-pointer"
            />
          </label>

          {/* Generate CTA */}
          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-brand-gradient text-white text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-65 active:scale-[0.99] transition cursor-pointer"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Wand2 className="w-4 h-4" />
            )}
            <span>{isGenerating ? t.textToVideo.generatingBtn : t.textToVideo.generateBtn}</span>
          </button>
        </div>

        {/* Right Video Preview Stage */}
        <div className="lg:col-span-7 bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                {t.textToVideo.previewHeading}
              </h3>
              <p className="text-xs text-slate-400">
                {t.demo.simulatedShort} · {aspectRatio} · {durationSec}s
              </p>
            </div>

            {preview && !isGenerating && (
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
                <span>{savedFlag ? t.textToVideo.savedBtn : t.textToVideo.saveBtn}</span>
              </button>
            )}
          </div>

          {isGenerating ? (
            <div className="aspect-video w-full rounded-xl bg-[#070912] border border-white/10 flex flex-col items-center justify-center p-6 text-center space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-brand-gradient-subtle border border-violet-500/30 flex items-center justify-center">
                <Loader2 className="w-7 h-7 text-violet-300 animate-spin" />
              </div>

              <div className="space-y-1.5 max-w-sm">
                <p className="font-display text-sm font-semibold text-white">
                  {t.textToVideo.stages[stageIndex]}
                </p>
                <p className="text-xs text-slate-400">{t.demo.notRealRender}</p>
              </div>

              <div className="w-full max-w-xs space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-brand-gradient transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="text-xs font-mono-tabular text-slate-400">{progressPct}%</p>
              </div>
            </div>
          ) : preview ? (
            <DemoVideoPlayer
              key={preview.generatedAt}
              imageUrl={preview.imageUrl}
              title={preview.prompt.slice(0, 36)}
              caption={preview.prompt.slice(0, 80)}
              showCaption={preview.showCaption}
              aspectRatio={preview.aspectRatio}
              durationSec={preview.durationSec}
              motionPreset={preview.motionPreset}
              visualStyle={preview.visualStyle}
              autoLoop={settings.autoLoopPreview}
              autoPlay={true}
              reducedMotion={settings.reducedMotion}
              t={t}
            />
          ) : (
            <div className="aspect-video w-full rounded-xl bg-[#070912] border border-dashed border-white/12 flex flex-col items-center justify-center p-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/8 flex items-center justify-center text-slate-400">
                <Film className="w-6 h-6" />
              </div>
              <div className="space-y-1 max-w-md">
                <h4 className="font-display text-sm font-semibold text-slate-200">
                  {t.textToVideo.emptyPreviewTitle}
                </h4>
                <p className="text-xs leading-relaxed text-slate-400">
                  {t.textToVideo.emptyPreviewDesc}
                </p>
              </div>
            </div>
          )}

          {/* Honest Disclaimer */}
          <div className="pt-2 border-t border-white/8 flex items-start gap-2.5 text-xs text-slate-400">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{t.demo.videoDisclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
