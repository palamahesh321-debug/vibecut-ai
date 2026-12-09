import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  Square,
  Mic,
  BookmarkPlus,
  BookmarkCheck,
  Volume2,
  Info,
} from 'lucide-react';
import { Language, ProjectItem } from '../../types';
import { TranslationDictionary } from '../../data/translations';
import { STUDIO_ASSETS, VOICE_SAMPLE_SCRIPTS } from '../../data/demoData';

interface VoiceGeneratorViewProps {
  initialScript?: string;
  language: Language;
  t: TranslationDictionary;
  onSaveProject: (project: ProjectItem) => void;
  onLogHistory: (action: string, summary: string) => void;
}

type VoicePresetId = 'narrator' | 'energetic' | 'calm' | 'trailer';

const WAVE_BARS = [24, 42, 68, 52, 84, 62, 92, 48, 76, 88, 56, 72, 40, 64, 80, 44, 60, 32];

export const VoiceGeneratorView: React.FC<VoiceGeneratorViewProps> = ({
  initialScript,
  language,
  t,
  onSaveProject,
  onLogHistory,
}) => {
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const [script, setScript] = useState(
    initialScript || VOICE_SAMPLE_SCRIPTS[language][0].text
  );
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceUri, setSelectedVoiceUri] = useState<string>('');
  const [preset, setPreset] = useState<VoicePresetId>('narrator');
  const [rate, setRate] = useState<number>(1.0);
  const [pitch, setPitch] = useState<number>(1.0);
  const [volume, setVolume] = useState<number>(1.0);
  const [status, setStatus] = useState<'idle' | 'speaking' | 'paused'>('idle');
  const [waveTick, setWaveTick] = useState(0);
  const [savedFlag, setSavedFlag] = useState(false);

  useEffect(() => {
    if (initialScript && initialScript.trim()) {
      setScript(initialScript);
      setSavedFlag(false);
    }
  }, [initialScript]);

  // Load real system/browser voices
  useEffect(() => {
    if (!speechSupported) return;

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
      if (list.length > 0 && !selectedVoiceUri) {
        const preferredLang = language === 'te' ? 'te' : 'en';
        const match =
          list.find((v) => v.lang.toLowerCase().startsWith(preferredLang)) ||
          list.find((v) => v.default) ||
          list[0];
        if (match) setSelectedVoiceUri(match.voiceURI);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [speechSupported, language, selectedVoiceUri]);

  // Animate waveform strictly while actively speaking
  useEffect(() => {
    if (status !== 'speaking') return;
    const timer = window.setInterval(() => {
      setWaveTick((prev) => prev + 1);
    }, 140);
    return () => window.clearInterval(timer);
  }, [status]);

  const applyPreset = (id: VoicePresetId) => {
    setPreset(id);
    if (id === 'narrator') {
      setRate(0.98);
      setPitch(0.95);
    } else if (id === 'energetic') {
      setRate(1.16);
      setPitch(1.12);
    } else if (id === 'calm') {
      setRate(0.86);
      setPitch(0.92);
    } else if (id === 'trailer') {
      setRate(0.84);
      setPitch(0.75);
    }
  };

  const handleSpeak = () => {
    if (!speechSupported) return;
    const clean = script.trim();
    if (!clean) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(clean);
    const chosenVoice = voices.find((v) => v.voiceURI === selectedVoiceUri);
    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;
    } else {
      utterance.lang = language === 'te' ? 'te-IN' : 'en-US';
    }
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;

    utterance.onstart = () => setStatus('speaking');
    utterance.onend = () => setStatus('idle');
    utterance.onerror = () => setStatus('idle');
    utterance.onpause = () => setStatus('paused');
    utterance.onresume = () => setStatus('speaking');

    window.speechSynthesis.speak(utterance);
    setStatus('speaking');
    onLogHistory(
      'AI Voice Audition',
      `${clean.slice(0, 52)}${clean.length > 52 ? '…' : ''} (${rate.toFixed(1)}x)`
    );
  };

  const handlePauseResume = () => {
    if (!speechSupported) return;
    if (status === 'speaking') {
      window.speechSynthesis.pause();
      setStatus('paused');
    } else if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('speaking');
    }
  };

  const handleStop = () => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
  };

  const handleSave = () => {
    const clean = script.trim();
    if (!clean) return;
    const chosenVoice = voices.find((v) => v.voiceURI === selectedVoiceUri);
    const newProject: ProjectItem = {
      id: `voice-${Date.now()}`,
      title: clean.split(/[.!?\n]/)[0].trim().slice(0, 44) || 'Voiceover Draft',
      type: 'voice',
      createdAt: new Date().toISOString(),
      isSimulated: false,
      thumbnailUrl: STUDIO_ASSETS.oceanBiolum,
      voiceScript: clean,
      voiceName: chosenVoice?.name || 'Browser Native Voice',
      voiceRate: rate,
      voicePitch: pitch,
    };
    onSaveProject(newProject);
    setSavedFlag(true);
  };

  const wordsCount = script.trim() ? script.trim().split(/\s+/).length : 0;
  const estSeconds = Math.max(1, Math.round((wordsCount / 2.3) / rate));

  const samples = VOICE_SAMPLE_SCRIPTS[language];
  const presetItems: Array<{ id: VoicePresetId; label: string }> = [
    { id: 'narrator', label: t.voice.presets.narrator },
    { id: 'energetic', label: t.voice.presets.energetic },
    { id: 'calm', label: t.voice.presets.calm },
    { id: 'trailer', label: t.voice.presets.trailer },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
          <span className="text-blue-300 font-medium">{t.home.stats.voiceModeValue}</span>
          <span aria-hidden="true">·</span>
          <span>{t.voice.freeNote}</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
          {t.voice.title}
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl">{t.voice.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Script & Delivery Settings */}
        <div className="lg:col-span-7 bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="voice-script" className="text-sm font-medium text-slate-200">
                {t.voice.scriptLabel}
              </label>
              <span className="text-xs font-mono-tabular text-slate-400">
                {script.length} {t.voice.charCount} · ~{estSeconds}s
              </span>
            </div>
            <textarea
              id="voice-script"
              rows={6}
              value={script}
              onChange={(e) => {
                setScript(e.target.value);
                setSavedFlag(false);
              }}
              placeholder={t.voice.scriptPlaceholder}
              className="w-full rounded-xl bg-[#0A0D1A] border border-white/10 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 leading-relaxed resize-none"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-400">
              {t.voice.sampleScriptsLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {samples.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => {
                    setScript(sample.text);
                    setSavedFlag(false);
                  }}
                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/8 text-xs font-medium text-slate-200 transition cursor-pointer whitespace-nowrap"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          {/* Delivery Style Presets */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-400">
              {t.voice.presetLabel}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {presetItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => applyPreset(item.id)}
                  className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap truncate ${
                    preset === item.id
                      ? 'bg-brand-gradient-subtle text-white border border-violet-500/45'
                      : 'bg-[#0A0D1A] text-slate-400 hover:text-slate-200 border border-white/8'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="voice-rate" className="text-slate-400">
                  {t.voice.rateLabel}
                </label>
                <span className="font-mono-tabular text-slate-200">{rate.toFixed(2)}x</span>
              </div>
              <input
                id="voice-rate"
                type="range"
                min={0.6}
                max={1.6}
                step={0.05}
                value={rate}
                onChange={(e) => setRate(parseFloat(e.target.value))}
                className="w-full h-1.5 rounded-lg appearance-none bg-slate-800 accent-violet-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="voice-pitch" className="text-slate-400">
                  {t.voice.pitchLabel}
                </label>
                <span className="font-mono-tabular text-slate-200">{pitch.toFixed(2)}</span>
              </div>
              <input
                id="voice-pitch"
                type="range"
                min={0.5}
                max={1.7}
                step={0.05}
                value={pitch}
                onChange={(e) => setPitch(parseFloat(e.target.value))}
                className="w-full h-1.5 rounded-lg appearance-none bg-slate-800 accent-blue-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="voice-volume" className="text-slate-400">
                  {t.voice.volumeLabel}
                </label>
                <span className="font-mono-tabular text-slate-200">
                  {Math.round(volume * 100)}%
                </span>
              </div>
              <input
                id="voice-volume"
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full h-1.5 rounded-lg appearance-none bg-slate-800 accent-violet-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Live Audio Console */}
        <div className="lg:col-span-5 bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-5">
          {/* Voice Picker */}
          <div className="space-y-2">
            <label htmlFor="voice-select" className="block text-sm font-medium text-slate-200">
              {t.voice.voiceSelectLabel}
            </label>
            {voices.length > 0 ? (
              <select
                id="voice-select"
                value={selectedVoiceUri}
                onChange={(e) => setSelectedVoiceUri(e.target.value)}
                className="w-full min-h-[44px] rounded-xl bg-[#0A0D1A] border border-white/10 px-3.5 text-sm text-slate-100 focus:border-blue-500 focus:outline-none"
              >
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI} className="bg-[#0D1020]">
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            ) : (
              <p className="text-xs text-slate-400 leading-relaxed bg-[#0A0D1A] border border-white/8 rounded-xl p-3">
                {t.voice.noVoicesNotice}
              </p>
            )}
          </div>

          {/* Live Waveform Monitor */}
          <div className="rounded-xl bg-[#070912] border border-white/8 p-5 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-2 font-medium text-slate-200">
                <Volume2 className="w-4 h-4 text-violet-400" />
                <span>
                  {!speechSupported
                    ? t.voice.statusUnsupported
                    : status === 'speaking'
                      ? t.voice.statusSpeaking
                      : status === 'paused'
                        ? t.voice.statusPaused
                        : t.voice.statusReady}
                </span>
              </span>
              <span className="font-mono-tabular">~{estSeconds}s</span>
            </div>

            <div className="h-24 flex items-center justify-center gap-1.5 px-2" aria-hidden="true">
              {WAVE_BARS.map((baseHeight, idx) => {
                const animatedScale =
                  status === 'speaking'
                    ? 0.35 + 0.65 * Math.abs(Math.sin((waveTick + idx * 0.7) * 0.65))
                    : status === 'paused'
                      ? 0.32
                      : 0.22;
                const finalHeight = Math.max(10, Math.round(baseHeight * animatedScale));
                return (
                  <div
                    key={idx}
                    className="w-1.5 rounded-full bg-brand-gradient transition-all duration-150"
                    style={{
                      height: `${finalHeight}%`,
                      opacity: status === 'speaking' ? 0.95 : 0.38,
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Transport Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSpeak}
              disabled={!speechSupported || !script.trim()}
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-brand-gradient text-white text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-50 active:scale-[0.98] transition cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{t.voice.playBtn}</span>
            </button>

            {(status === 'speaking' || status === 'paused') && (
              <>
                <button
                  type="button"
                  onClick={handlePauseResume}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-100 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                >
                  {status === 'speaking' ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Mic className="w-4 h-4" />
                  )}
                  <span>{status === 'speaking' ? t.voice.pauseBtn : t.voice.resumeBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleStop}
                  aria-label={t.voice.stopBtn}
                  className="min-h-[46px] min-w-[46px] rounded-xl bg-white/[0.06] hover:bg-rose-500/20 border border-white/10 text-slate-200 flex items-center justify-center transition cursor-pointer"
                >
                  <Square className="w-4 h-4 fill-current" />
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={!script.trim() || savedFlag}
            className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
              savedFlag
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                : 'bg-white/[0.05] hover:bg-white/[0.09] text-slate-100 border border-white/10'
            }`}
          >
            {savedFlag ? (
              <BookmarkCheck className="w-4 h-4" />
            ) : (
              <BookmarkPlus className="w-4 h-4" />
            )}
            <span>{savedFlag ? t.voice.savedBtn : t.voice.saveBtn}</span>
          </button>

          <div className="pt-2 border-t border-white/8 flex items-start gap-2.5 text-xs text-slate-400">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{t.demo.voiceDisclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
