import React, { useMemo, useState } from 'react';
import {
  Search,
  Play,
  Copy,
  Trash2,
  FolderOpen,
  RotateCcw,
  Clock,
  Plus,
} from 'lucide-react';
import { HistoryEntry, NavTab, ProjectItem, ProjectType } from '../../types';
import { TranslationDictionary } from '../../data/translations';

interface ProjectsHistoryViewProps {
  projects: ProjectItem[];
  history: HistoryEntry[];
  t: TranslationDictionary;
  onPreviewProject: (project: ProjectItem) => void;
  onDuplicateProject: (project: ProjectItem) => void;
  onDeleteProject: (id: string) => void;
  onOpenInStudio: (project: ProjectItem) => void;
  onClearHistory: () => void;
  onRestoreSamples: () => void;
  onNavigate: (tab: NavTab) => void;
}

type FilterKey = 'all' | ProjectType;

function formatShortDate(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

export const ProjectsHistoryView: React.FC<ProjectsHistoryViewProps> = ({
  projects,
  history,
  t,
  onPreviewProject,
  onDuplicateProject,
  onDeleteProject,
  onOpenInStudio,
  onClearHistory,
  onRestoreSamples,
  onNavigate,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterKey>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'name'>('newest');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filterButtons: Array<{ id: FilterKey; label: string }> = [
    { id: 'all', label: t.projects.filters.all },
    { id: 'text-to-video', label: t.projects.filters.textToVideo },
    { id: 'image-to-video', label: t.projects.filters.imageToVideo },
    { id: 'story', label: t.projects.filters.story },
    { id: 'voice', label: t.projects.filters.voice },
  ];

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects
      .filter((p) => {
        if (filter !== 'all' && p.type !== filter) return false;
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          (p.prompt || '').toLowerCase().includes(q) ||
          (p.voiceScript || '').toLowerCase().includes(q) ||
          (p.storyData?.logline || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.title.localeCompare(b.title);
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [projects, filter, search, sortBy]);

  const typeLabel = (type: ProjectType) => {
    switch (type) {
      case 'text-to-video':
        return t.projects.filters.textToVideo;
      case 'image-to-video':
        return t.projects.filters.imageToVideo;
      case 'story':
        return t.projects.filters.story;
      case 'voice':
        return t.projects.filters.voice;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {t.projects.title}
          </h2>
          <p className="text-sm text-slate-400">{t.projects.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onRestoreSamples}
          className="min-h-[40px] px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 text-xs font-medium text-slate-200 inline-flex items-center gap-1.5 transition cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5 text-blue-400" />
          <span>{t.projects.restoreSamplesBtn}</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.projects.searchPlaceholder}
            className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-[#101425] border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-slate-100 placeholder:text-slate-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-[#101425] border border-white/8 rounded-xl overflow-x-auto max-w-full">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === btn.id
                    ? 'bg-violet-600/80 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Sort projects"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'newest' | 'name')}
            className="min-h-[44px] px-3 rounded-xl bg-[#101425] border border-white/10 text-xs font-medium text-slate-200 focus:border-violet-500 focus:outline-none"
          >
            <option value="newest" className="bg-[#0D1020]">
              {t.projects.sortNewest}
            </option>
            <option value="name" className="bg-[#0D1020]">
              {t.projects.sortName}
            </option>
          </select>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-[#101425] border border-white/8 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onPreviewProject(project)}
                  className="group relative aspect-video w-full bg-[#070912] overflow-hidden block text-left cursor-pointer"
                >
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] text-slate-200 font-mono-tabular">
                    <span>
                      {project.isSample ? t.projects.sampleLabel : t.projects.demoLabel}
                    </span>
                    <span>
                      {project.aspectRatio ? `${project.aspectRatio} · ` : ''}
                      {project.durationSec ? `${project.durationSec}s` : formatShortDate(project.createdAt)}
                    </span>
                  </div>
                </button>

                <div className="p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="text-violet-300 font-medium">{typeLabel(project.type)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{formatShortDate(project.createdAt)}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-white line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {project.prompt ||
                      project.storyData?.logline ||
                      project.voiceScript ||
                      t.demo.simulatedShort}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-white/6">
                {confirmDeleteId === project.id ? (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-rose-300">{t.projects.confirmDelete}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="min-h-[36px] px-2.5 rounded-lg bg-white/5 text-xs text-slate-300 cursor-pointer"
                      >
                        {t.projects.cancel}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteProject(project.id);
                          setConfirmDeleteId(null);
                        }}
                        className="min-h-[36px] px-3 rounded-lg bg-rose-600 text-xs font-medium text-white cursor-pointer"
                      >
                        {t.projects.confirm}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onPreviewProject(project)}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg bg-brand-gradient text-white text-xs font-semibold flex items-center gap-1.5 hover:opacity-95 transition cursor-pointer whitespace-nowrap"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{t.projects.previewBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenInStudio(project)}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/8 text-xs font-medium text-slate-200 transition cursor-pointer whitespace-nowrap"
                      >
                        {t.projects.openStudioBtn}
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onDuplicateProject(project)}
                        aria-label={t.projects.duplicateBtn}
                        title={t.projects.duplicateBtn}
                        className="min-h-[38px] min-w-[38px] rounded-lg bg-white/[0.04] hover:bg-white/[0.09] text-slate-300 flex items-center justify-center transition cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(project.id)}
                        aria-label={t.projects.deleteBtn}
                        title={t.projects.deleteBtn}
                        className="min-h-[38px] min-w-[38px] rounded-lg bg-white/[0.04] hover:bg-rose-500/15 hover:text-rose-300 text-slate-400 flex items-center justify-center transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="bg-[#101425] border border-dashed border-white/12 rounded-2xl p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/8 flex items-center justify-center text-slate-400 mx-auto">
            <FolderOpen className="w-6 h-6" />
          </div>
          <h3 className="font-display text-base font-semibold text-white">
            {t.projects.emptyTitle}
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            {t.projects.emptyDesc}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('text-to-video')}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.projects.emptyAction}</span>
            </button>
          </div>
        </div>
      )}

      {/* Activity History Timeline */}
      <section className="bg-[#101425] border border-white/8 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-400" />
            <h3 className="font-display text-base font-semibold text-white">
              {t.projects.historyHeading}
            </h3>
          </div>

          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="min-h-[36px] px-3 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-xs font-medium text-slate-300 transition cursor-pointer"
            >
              {t.projects.clearHistoryBtn}
            </button>
          )}
        </div>

        {history.length > 0 ? (
          <div className="divide-y divide-white/8">
            {history.slice(0, 12).map((entry) => (
              <div
                key={entry.id}
                className="py-3 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
              >
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-medium text-slate-100 truncate">{entry.summary}</p>
                  <p className="text-xs text-slate-400">
                    <span>{entry.action}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{typeLabel(entry.tool)}</span>
                    {entry.isSimulated && (
                      <>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-violet-300">{t.demo.simulatedShort}</span>
                      </>
                    )}
                  </p>
                </div>
                <span className="text-xs font-mono-tabular text-slate-500 shrink-0">
                  {formatShortDate(entry.timestamp)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-slate-400 py-2">{t.projects.noHistoryText}</p>
        )}
      </section>
    </div>
  );
};
