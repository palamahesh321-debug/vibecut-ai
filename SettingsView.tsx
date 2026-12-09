import React, { useState } from 'react';
import {
  Globe,
  Check,
  Download,
  RotateCcw,
  Trash2,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { AppSettings, AspectRatio, Language } from '../../types';
import { TranslationDictionary } from '../../data/translations';

interface SettingsViewProps {
  settings: AppSettings;
  projectCount: number;
  historyCount: number;
  t: TranslationDictionary;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onExportBackup: () => void;
  onRestoreSamples: () => void;
  onResetAllData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  projectCount,
  historyCount,
  t,
  onUpdateSettings,
  onExportBackup,
  onRestoreSamples,
  onResetAllData,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  const triggerUpdate = (partial: Partial<AppSettings>) => {
    onUpdateSettings(partial);
    setToastText(t.settings.savedToast);
    window.setTimeout(() => setToastText(null), 2000);
  };

  const languageCards: Array<{ id: Language; title: string; sub: string; sample: string }> = [
    {
      id: 'en',
      title: t.settings.englishLabel,
      sub: t.settings.englishSub,
      sample: 'English · Studio UI',
    },
    {
      id: 'te',
      title: t.settings.teluguLabel,
      sub: t.settings.teluguSub,
      sample: 'తెలుగు · స్టూడియో UI',
    },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {t.settings.title}
          </h2>
          <p className="text-sm text-slate-400">{t.settings.subtitle}</p>
        </div>

        {toastText && (
          <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-300">
            <Check className="w-4 h-4" />
            <span>{toastText}</span>
          </div>
        )}
      </div>

      {/* Language Selection (English & Telugu) */}
      <section className="bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Globe className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <h3 className="font-display text-base font-semibold text-white">
              {t.settings.languageHeading}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">{t.settings.languageDesc}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {languageCards.map((card) => {
            const selected = settings.language === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => triggerUpdate({ language: card.id })}
                className={`text-left rounded-xl p-4 border transition cursor-pointer flex items-start justify-between gap-3 ${
                  selected
                    ? 'bg-brand-gradient-subtle border-violet-500/50 text-white'
                    : 'bg-[#0A0D1A] border-white/8 text-slate-300 hover:border-white/15'
                }`}
              >
                <div className="space-y-1">
                  <p className="font-display text-base font-semibold text-white">{card.title}</p>
                  <p className="text-xs text-slate-400">{card.sub}</p>
                  <p className="text-[11px] font-medium text-violet-300 pt-1">{card.sample}</p>
                </div>
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    selected ? 'bg-violet-500 text-white' : 'border border-white/20'
                  }`}
                >
                  {selected && <Check className="w-3.5 h-3.5" />}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Studio Defaults */}
      <section className="bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex items-start gap-3">
          <Sliders className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <h3 className="font-display text-base font-semibold text-white">
              {t.settings.defaultsHeading}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">{t.settings.defaultsDesc}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-300">
              {t.settings.defaultAspect}
            </span>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0A0D1A] rounded-xl border border-white/8">
              {(['16:9', '9:16', '1:1'] as AspectRatio[]).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => triggerUpdate({ defaultAspectRatio: ratio })}
                  className={`min-h-[40px] rounded-lg text-xs font-mono-tabular font-medium transition cursor-pointer ${
                    settings.defaultAspectRatio === ratio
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
            <span className="block text-xs font-medium text-slate-300">
              {t.settings.defaultDuration}
            </span>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0A0D1A] rounded-xl border border-white/8">
              {[5, 10, 15].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => triggerUpdate({ defaultDurationSec: sec })}
                  className={`min-h-[40px] rounded-lg text-xs font-mono-tabular font-medium transition cursor-pointer ${
                    settings.defaultDurationSec === sec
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

        <div className="divide-y divide-white/8 pt-1">
          <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
            <div className="space-y-0.5">
              <p className="text-sm font-medium text-slate-100">{t.settings.autoLoop}</p>
              <p className="text-xs text-slate-400">{t.settings.autoLoopDesc}</p>
            </div>
            <input
              type="checkbox"
              checked={settings.autoLoopPreview}
              onChange={(e) => triggerUpdate({ autoLoopPreview: e.target.checked })}
              className="w-5 h-5 accent-violet-500 rounded cursor-pointer shrink-0"
            />
          </label>

          <label className="py-3.5 last:pb-0 flex items-center justify-between gap-4 cursor-pointer">
            <div className="space-y-0.5">
              <p className="text-sm font-medium text-slate-100">{t.settings.reducedMotion}</p>
              <p className="text-xs text-slate-400">{t.settings.reducedMotionDesc}</p>
            </div>
            <input
              type="checkbox"
              checked={settings.reducedMotion}
              onChange={(e) => triggerUpdate({ reducedMotion: e.target.checked })}
              className="w-5 h-5 accent-violet-500 rounded cursor-pointer shrink-0"
            />
          </label>
        </div>
      </section>

      {/* Local Storage Management */}
      <section className="bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="space-y-0.5">
          <h3 className="font-display text-base font-semibold text-white">
            {t.settings.storageHeading}
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">{t.settings.storageDesc}</p>
        </div>

        <div className="flex flex-wrap items-center gap-6 py-2 border-y border-white/8 text-sm">
          <div>
            <span className="text-slate-400">{t.settings.projectsStored}: </span>
            <span className="font-mono-tabular font-semibold text-white">{projectCount}</span>
          </div>
          <div>
            <span className="text-slate-400">{t.settings.historyStored}: </span>
            <span className="font-mono-tabular font-semibold text-white">{historyCount}</span>
          </div>
        </div>

        {confirmClear ? (
          <div className="rounded-xl bg-rose-950/30 border border-rose-500/30 p-4 space-y-3">
            <p className="text-xs sm:text-sm text-rose-200">{t.settings.clearConfirmText}</p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-white/10 text-xs font-medium text-slate-100 cursor-pointer"
              >
                {t.settings.cancelBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAllData();
                  setConfirmClear(false);
                }}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-xs font-semibold text-white cursor-pointer"
              >
                {t.settings.confirmClearBtn}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onExportBackup}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-xs font-semibold text-slate-100 inline-flex items-center gap-2 transition cursor-pointer"
            >
              <Download className="w-4 h-4 text-blue-400" />
              <span>{t.settings.exportJsonBtn}</span>
            </button>

            <button
              type="button"
              onClick={onRestoreSamples}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-xs font-semibold text-slate-100 inline-flex items-center gap-2 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-violet-400" />
              <span>{t.settings.restoreDemoBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-rose-500/15 border border-white/10 hover:border-rose-500/30 text-xs font-semibold text-rose-300 inline-flex items-center gap-2 transition cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t.settings.clearDataBtn}</span>
            </button>
          </div>
        )}
      </section>

      {/* Honest Demo Edition Overview */}
      <section className="bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-violet-400" />
          <h3 className="font-display text-base font-semibold text-white">
            {t.settings.aboutHeading}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-slate-100">
              {t.settings.aboutItems.freeToolsTitle}
            </h4>
            <p className="text-xs leading-relaxed text-slate-400">
              {t.settings.aboutItems.freeToolsDesc}
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-slate-100">
              {t.settings.aboutItems.demoToolsTitle}
            </h4>
            <p className="text-xs leading-relaxed text-slate-400">
              {t.settings.aboutItems.demoToolsDesc}
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-slate-100">
              {t.settings.aboutItems.privacyTitle}
            </h4>
            <p className="text-xs leading-relaxed text-slate-400">
              {t.settings.aboutItems.privacyDesc}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
