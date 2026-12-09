import React from 'react';
import {
  ArrowRight,
  Video,
  Image as ImageIcon,
  BookOpen,
  Mic,
  Play,
  Info,
} from 'lucide-react';
import { AppSettings, NavTab, ProjectItem } from '../../types';
import { TranslationDictionary } from '../../data/translations';
import { STUDIO_ASSETS } from '../../data/demoData';
import { DemoVideoPlayer } from '../DemoVideoPlayer';

interface HomeViewProps {
  projects: ProjectItem[];
  settings: AppSettings;
  t: TranslationDictionary;
  onNavigate: (tab: NavTab) => void;
  onPreviewProject: (project: ProjectItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  projects,
  settings,
  t,
  onNavigate,
  onPreviewProject,
}) => {
  const studioTools = [
    {
      id: 'text-to-video' as NavTab,
      title: t.home.tools.textToVideoTitle,
      desc: t.home.tools.textToVideoDesc,
      icon: Video,
      meta: t.demo.simulatedShort,
    },
    {
      id: 'image-to-video' as NavTab,
      title: t.home.tools.imageToVideoTitle,
      desc: t.home.tools.imageToVideoDesc,
      icon: ImageIcon,
      meta: t.demo.simulatedShort,
    },
    {
      id: 'story' as NavTab,
      title: t.home.tools.storyTitle,
      desc: t.home.tools.storyDesc,
      icon: BookOpen,
      meta: t.demo.simulatedShort,
    },
    {
      id: 'voice' as NavTab,
      title: t.home.tools.voiceTitle,
      desc: t.home.tools.voiceDesc,
      icon: Mic,
      meta: t.home.stats.voiceModeValue,
    },
  ];

  const recentProjects = projects.slice(0, 4);

  return (
    <div className="space-y-10">
      {/* Hero Studio Section — 2-column balanced split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-[#101425] border border-white/8 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-25 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(124,58,237,0.8) 0%, rgba(37,99,235,0.4) 55%, transparent 75%)',
            }}
            aria-hidden="true"
          />

          <div className="relative space-y-4">
            <p className="text-xs font-medium tracking-wide text-violet-300">
              {t.home.eyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-white leading-[1.18] text-balance">
              {t.home.heroTitle}
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300 max-w-xl">
              {t.home.heroSubtitle}
            </p>
          </div>

          <div className="relative pt-6 mt-6 border-t border-white/8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('text-to-video')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-brand-gradient text-white text-sm font-semibold flex items-center gap-2 hover:opacity-95 active:scale-[0.98] transition cursor-pointer whitespace-nowrap"
              >
                <span>{t.home.startTextToVideo}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('image-to-video')}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 text-slate-100 text-sm font-medium transition cursor-pointer whitespace-nowrap"
              >
                {t.home.startImageToVideo}
              </button>
            </div>

            <p className="text-xs leading-relaxed text-slate-400">
              {t.demo.simulatedNotice}
            </p>
          </div>
        </div>

        {/* Featured Live Playable Demo Preview */}
        <div className="lg:col-span-6 bg-[#101425] border border-white/8 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-sm font-semibold text-white truncate">
                {t.home.featuredReelTitle}
              </h3>
              <p className="text-xs text-slate-400 font-mono-tabular">
                {t.home.featuredReelMeta}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('text-to-video')}
              className="text-xs font-medium text-violet-300 hover:text-violet-200 transition cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.home.openTool}
            </button>
          </div>

          <DemoVideoPlayer
            imageUrl={STUDIO_ASSETS.cyberMonsoon}
            title="Monsoon Metropolis"
            caption="Monsoon Metropolis · VibeCut AI Demo Preview"
            showCaption={true}
            aspectRatio="16:9"
            durationSec={10}
            motionPreset="zoom-in"
            visualStyle="neon-city"
            autoLoop={settings.autoLoopPreview}
            autoPlay={false}
            reducedMotion={settings.reducedMotion}
            t={t}
            compact={true}
          />
        </div>
      </section>

      {/* Studio Summary Strip (4 columns full-width row below Hero) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-white/8 py-5">
        <div className="space-y-1">
          <p className="text-xs text-slate-400">{t.home.stats.savedProjects}</p>
          <p className="font-display text-2xl font-bold text-white tabular-nums">
            {projects.length}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-slate-400">{t.home.stats.demoTemplates}</p>
          <p className="font-display text-2xl font-bold text-white tabular-nums">5</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-slate-400">{t.home.stats.voiceMode}</p>
          <p className="font-display text-lg sm:text-xl font-semibold text-blue-300 truncate">
            {t.home.stats.voiceModeValue}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-slate-400">{t.home.stats.apiCost}</p>
          <p className="font-display text-lg sm:text-xl font-semibold text-violet-300 truncate">
            {t.home.stats.apiCostValue}
          </p>
        </div>
      </section>

      {/* Creator Studios Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              {t.home.quickToolsHeading}
            </h2>
            <p className="text-sm text-slate-400">{t.home.quickToolsSub}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {studioTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onNavigate(tool.id)}
                className="group text-left bg-[#101425] hover:bg-[#141930] border border-white/8 hover:border-violet-500/35 rounded-2xl p-5 flex flex-col justify-between gap-5 transition-all cursor-pointer"
              >
                <div className="space-y-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-gradient-subtle border border-violet-500/25 flex items-center justify-center text-violet-300 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-base font-semibold text-white">
                      {tool.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-400">
                      {tool.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/6 flex items-center justify-between text-xs">
                  <span className="text-slate-400">{tool.meta}</span>
                  <span className="text-violet-300 font-medium flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>{t.home.openTool}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent & Sample Projects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-white">
            {t.home.recentProjectsHeading}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-medium text-blue-300 hover:text-blue-200 flex items-center gap-1 transition cursor-pointer whitespace-nowrap"
          >
            <span>{t.home.viewAllProjects}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onPreviewProject(project)}
              className="group text-left bg-[#101425] hover:bg-[#141930] border border-white/8 hover:border-blue-500/35 rounded-2xl overflow-hidden flex flex-col transition cursor-pointer"
            >
              <div className="relative aspect-video w-full bg-[#0A0D1A] overflow-hidden">
                {project.thumbnailUrl ? (
                  <img
                    src={project.thumbnailUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full bg-brand-gradient-subtle flex items-center justify-center text-violet-300">
                    <Play className="w-8 h-8" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-slate-200 font-mono-tabular">
                  <span>{project.isSample ? t.projects.sampleLabel : t.projects.demoLabel}</span>
                  {project.durationSec && <span>{project.durationSec}s</span>}
                </div>
              </div>

              <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                <h3 className="font-display text-sm font-semibold text-white line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {project.type === 'text-to-video'
                    ? t.nav.textToVideo
                    : project.type === 'image-to-video'
                      ? t.nav.imageToVideo
                      : project.type === 'story'
                        ? t.nav.story
                        : t.nav.voice}
                  {' · '}
                  {project.isSimulated ? t.demo.simulatedShort : t.home.stats.voiceModeValue}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Honest Transparency Block */}
      <section className="bg-[#0E1222] border border-white/8 rounded-2xl p-5 sm:p-6 flex items-start gap-3.5">
        <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="font-display text-sm font-semibold text-white">
            {t.home.transparencyTitle}
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-400">
            {t.home.transparencyBody}
          </p>
        </div>
      </section>
    </div>
  );
};
