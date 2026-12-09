import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Loader2,
  Copy,
  Check,
  BookmarkPlus,
  BookmarkCheck,
  Video,
  Mic,
  RefreshCw,
  Info,
} from 'lucide-react';
import { Language, ProjectItem, StoryOutput } from '../../types';
import { TranslationDictionary } from '../../data/translations';
import { generateDemoStory, STUDIO_ASSETS } from '../../data/demoData';

interface StoryGeneratorViewProps {
  language: Language;
  t: TranslationDictionary;
  onSaveProject: (project: ProjectItem) => void;
  onLogHistory: (action: string, summary: string) => void;
  onSendToVideo: (prompt: string) => void;
  onSendToVoice: (script: string) => void;
}

export const StoryGeneratorView: React.FC<StoryGeneratorViewProps> = ({
  language,
  t,
  onSaveProject,
  onLogHistory,
  onSendToVideo,
  onSendToVoice,
}) => {
  const [topic, setTopic] = useState('');
  const [genreKey, setGenreKey] = useState<keyof TranslationDictionary['story']['genres']>('drama');
  const [toneKey, setToneKey] = useState<keyof TranslationDictionary['story']['tones']>('cinematic');
  const [sceneCount, setSceneCount] = useState<number>(4);
  const [outputLang, setOutputLang] = useState<Language>(language);

  const [seedOffset, setSeedOffset] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [story, setStory] = useState<StoryOutput | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedFlag, setSavedFlag] = useState(false);

  useEffect(() => {
    setOutputLang(language);
  }, [language]);

  const genres: Array<{ key: keyof TranslationDictionary['story']['genres']; label: string }> = [
    { key: 'scifi', label: t.story.genres.scifi },
    { key: 'drama', label: t.story.genres.drama },
    { key: 'mystery', label: t.story.genres.mystery },
    { key: 'inspirational', label: t.story.genres.inspirational },
    { key: 'folklore', label: t.story.genres.folklore },
  ];

  const tones: Array<{ key: keyof TranslationDictionary['story']['tones']; label: string }> = [
    { key: 'cinematic', label: t.story.tones.cinematic },
    { key: 'emotional', label: t.story.tones.emotional },
    { key: 'suspenseful', label: t.story.tones.suspenseful },
    { key: 'uplifting', label: t.story.tones.uplifting },
  ];

  const runGenerate = (nextSeed: number) => {
    setIsGenerating(true);
    setSavedFlag(false);
    setCopied(false);

    const chosenGenre = genres.find((g) => g.key === genreKey)?.label ?? t.story.genres.drama;
    const chosenTone = tones.find((item) => item.key === toneKey)?.label ?? t.story.tones.cinematic;

    window.setTimeout(() => {
      const result = generateDemoStory({
        topic,
        genre: chosenGenre,
        tone: chosenTone,
        sceneCount,
        language: outputLang,
        seedOffset: nextSeed,
      });
      setStory(result);
      setIsGenerating(false);
      onLogHistory(
        'AI Story Demo',
        `${result.title} (${result.scenes.length} scenes · ${result.dialogues.length} dialogues)`
      );
    }, 950);
  };

  const handleGenerate = () => {
    runGenerate(seedOffset);
  };

  const handleRegenerate = () => {
    const next = seedOffset + 1;
    setSeedOffset(next);
    runGenerate(next);
  };

  const handleCopyAll = async () => {
    if (!story) return;
    const formatted = [
      `TITLE: ${story.title}`,
      `${story.genre} · ${story.tone}`,
      '',
      `LOGLINE: ${story.logline}`,
      '',
      `STORY:`,
      story.narrative,
      '',
      `SCENES:`,
      ...story.scenes.map(
        (s) => `Scene ${s.sceneNumber} (${s.durationSec}s) - ${s.heading}\nVisual: ${s.visualPrompt}`
      ),
      '',
      `DIALOGUES:`,
      ...story.dialogues.map((d) => `${d.character} (${d.emotion}): "${d.line}"`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const el = document.createElement('textarea');
      el.value = formatted;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSave = () => {
    if (!story) return;
    const newProject: ProjectItem = {
      id: `story-${Date.now()}`,
      title: story.title,
      type: 'story',
      createdAt: new Date().toISOString(),
      isSimulated: true,
      thumbnailUrl: STUDIO_ASSETS.templeMist,
      storyData: story,
    };
    onSaveProject(newProject);
    setSavedFlag(true);
  };

  const handleOpenInVoice = () => {
    if (!story) return;
    const combinedDialogue = story.dialogues.map((d) => d.line).join(' ');
    onSendToVoice(combinedDialogue);
  };

  const handleOpenInVideo = () => {
    if (!story || story.scenes.length === 0) return;
    onSendToVideo(story.scenes[0].visualPrompt);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
          <span className="text-violet-300 font-medium">{t.demo.simulatedShort}</span>
          <span aria-hidden="true">·</span>
          <span>{t.story.outputLangLabel}: {outputLang === 'te' ? 'తెలుగు' : 'English'}</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
          {t.story.title}
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl">{t.story.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Input Form */}
        <div className="lg:col-span-5 bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="space-y-2">
            <label htmlFor="story-topic" className="block text-sm font-medium text-slate-200">
              {t.story.topicLabel}
            </label>
            <textarea
              id="story-topic"
              rows={4}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={t.story.topicPlaceholder}
              className="w-full rounded-xl bg-[#0A0D1A] border border-white/10 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/25 px-3.5 py-3 text-sm text-slate-100 placeholder:text-slate-500 resize-none"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-400">{t.story.genreLabel}</span>
            <div className="flex flex-wrap gap-2">
              {genres.map((g) => (
                <button
                  key={g.key}
                  type="button"
                  onClick={() => setGenreKey(g.key)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                    genreKey === g.key
                      ? 'bg-brand-gradient-subtle text-white border border-violet-500/45'
                      : 'bg-[#0A0D1A] text-slate-400 hover:text-slate-200 border border-white/8'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-400">{t.story.toneLabel}</span>
            <div className="grid grid-cols-2 gap-2">
              {tones.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setToneKey(item.key)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                    toneKey === item.key
                      ? 'bg-brand-gradient-subtle text-white border border-blue-500/45'
                      : 'bg-[#0A0D1A] text-slate-400 hover:text-slate-200 border border-white/8'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-400">
                {t.story.scenesLabel}
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0A0D1A] rounded-xl border border-white/8">
                {[3, 4, 5].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setSceneCount(count)}
                    className={`min-h-[38px] rounded-lg text-xs font-mono-tabular font-medium transition cursor-pointer ${
                      sceneCount === count
                        ? 'bg-violet-600/80 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-400">
                {t.story.outputLangLabel}
              </span>
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#0A0D1A] rounded-xl border border-white/8">
                <button
                  type="button"
                  onClick={() => setOutputLang('en')}
                  className={`min-h-[38px] rounded-lg text-xs font-medium transition cursor-pointer ${
                    outputLang === 'en'
                      ? 'bg-blue-600/80 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setOutputLang('te')}
                  className={`min-h-[38px] rounded-lg text-xs font-medium transition cursor-pointer ${
                    outputLang === 'te'
                      ? 'bg-blue-600/80 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  తెలుగు
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-brand-gradient text-white text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-65 active:scale-[0.99] transition cursor-pointer"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <BookOpen className="w-4 h-4" />
            )}
            <span>{isGenerating ? t.story.generatingBtn : t.story.generateBtn}</span>
          </button>

          <div className="pt-2 border-t border-white/8 flex items-start gap-2.5 text-xs text-slate-400">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{t.demo.storyDisclaimer}</p>
          </div>
        </div>

        {/* Output Manuscript Panel */}
        <div className="lg:col-span-7 bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6">
          {isGenerating ? (
            <div className="min-h-[420px] flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-gradient-subtle border border-violet-500/30 flex items-center justify-center">
                <Loader2 className="w-7 h-7 text-violet-300 animate-spin" />
              </div>
              <p className="font-display text-sm font-semibold text-white">
                {t.story.generatingBtn}
              </p>
              <p className="text-xs text-slate-400">{t.demo.simulatedShort}</p>
            </div>
          ) : story ? (
            <div className="space-y-6">
              {/* Header & Actions */}
              <div className="space-y-3 pb-5 border-b border-white/8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="text-violet-300 font-medium">{story.genre}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.tone}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">
                    {story.scenes.length} {t.story.scenesLabel}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  {story.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{story.logline}</p>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyAll}
                    className="min-h-[40px] px-3.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-xs font-medium text-slate-100 flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? t.story.copiedBtn : t.story.copyBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={savedFlag}
                    className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                      savedFlag
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : 'bg-white/[0.06] hover:bg-white/[0.11] text-slate-100 border border-white/10'
                    }`}
                  >
                    {savedFlag ? <BookmarkCheck className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                    <span>{savedFlag ? t.story.savedBtn : t.story.saveBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRegenerate}
                    className="min-h-[40px] px-3.5 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/8 text-xs font-medium text-slate-300 flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{t.story.regenerateBtn}</span>
                  </button>
                </div>
              </div>

              {/* Story Narrative */}
              <div className="space-y-2">
                <h4 className="font-display text-sm font-semibold text-white">
                  {t.story.narrativeHeading}
                </h4>
                <p className="text-sm leading-relaxed text-slate-300">{story.narrative}</p>
              </div>

              {/* Scene Breakdown */}
              <div className="space-y-3 pt-4 border-t border-white/8">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-semibold text-white">
                    {t.story.scenesHeading}
                  </h4>
                  <button
                    type="button"
                    onClick={handleOpenInVideo}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg bg-brand-gradient-subtle border border-violet-500/30 text-xs font-medium text-violet-200 hover:text-white flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>{t.story.sendToVideoBtn}</span>
                  </button>
                </div>

                <div className="divide-y divide-white/8">
                  {story.scenes.map((scene) => (
                    <div key={scene.sceneNumber} className="py-3 first:pt-1 last:pb-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-white">
                          0{scene.sceneNumber}. {scene.heading}
                        </p>
                        <span className="text-xs font-mono-tabular text-slate-400 shrink-0">
                          {scene.durationSec}s
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {scene.visualPrompt}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dialogues */}
              <div className="space-y-3 pt-4 border-t border-white/8">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-semibold text-white">
                    {t.story.dialoguesHeading}
                  </h4>
                  <button
                    type="button"
                    onClick={handleOpenInVoice}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg bg-brand-gradient-subtle border border-blue-500/30 text-xs font-medium text-blue-200 hover:text-white flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>{t.story.sendToVoiceBtn}</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {story.dialogues.map((dlg, idx) => (
                    <div
                      key={`${dlg.character}-${idx}`}
                      className="rounded-xl bg-[#0A0D1A] border border-white/8 px-4 py-3 space-y-1"
                    >
                      <p className="text-xs text-slate-400">
                        <span className="font-semibold text-violet-300">{dlg.character}</span>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{dlg.emotion}</span>
                      </p>
                      <p className="text-sm text-slate-100 leading-relaxed">“{dlg.line}”</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="min-h-[420px] flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/8 flex items-center justify-center text-slate-400">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="space-y-1 max-w-md">
                <h3 className="font-display text-base font-semibold text-slate-200">
                  {t.story.emptyTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {t.story.emptyDesc}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
