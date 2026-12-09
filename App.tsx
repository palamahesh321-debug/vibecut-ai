/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Volume2, Square, Video, Mic } from 'lucide-react';
import {
  AppSettings,
  HistoryEntry,
  NavTab,
  ProjectItem,
  ProjectType,
} from './types';
import { TRANSLATIONS } from './data/translations';
import {
  INITIAL_DEMO_HISTORY,
  INITIAL_DEMO_PROJECTS,
  STUDIO_ASSETS,
} from './data/demoData';
import { StudioShell } from './components/StudioShell';
import { DemoVideoPlayer } from './components/DemoVideoPlayer';
import { HomeView } from './components/views/HomeView';
import { TextToVideoView } from './components/views/TextToVideoView';
import { ImageToVideoView } from './components/views/ImageToVideoView';
import { StoryGeneratorView } from './components/views/StoryGeneratorView';
import { VoiceGeneratorView } from './components/views/VoiceGeneratorView';
import { ProjectsHistoryView } from './components/views/ProjectsHistoryView';
import { SettingsView } from './components/views/SettingsView';

const STORAGE_KEYS = {
  projects: 'vibecut_ai_projects_v1',
  history: 'vibecut_ai_history_v1',
  settings: 'vibecut_ai_settings_v1',
};

const DEFAULT_SETTINGS: AppSettings = {
  language: 'en',
  defaultAspectRatio: '16:9',
  defaultDurationSec: 10,
  autoLoopPreview: true,
  reducedMotion: false,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [settings, setSettings] = useState<AppSettings>(() =>
    readStorage<AppSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    readStorage<ProjectItem[]>(STORAGE_KEYS.projects, INITIAL_DEMO_PROJECTS)
  );
  const [history, setHistory] = useState<HistoryEntry[]>(() =>
    readStorage<HistoryEntry[]>(STORAGE_KEYS.history, INITIAL_DEMO_HISTORY)
  );

  // Cross-studio handoff state
  const [handoffPrompt, setHandoffPrompt] = useState<string>('');
  const [handoffVoiceScript, setHandoffVoiceScript] = useState<string>('');

  // Project Preview Modal state
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const [modalSpeaking, setModalSpeaking] = useState(false);

  const t = TRANSLATIONS[settings.language];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // Ignore quota errors gracefully
    }
    document.documentElement.lang = settings.language === 'te' ? 'te' : 'en';
    document.documentElement.classList.toggle('reduce-motion', settings.reducedMotion);
  }, [settings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    } catch {
      // Ignore storage quota issues for large data-url uploads
    }
  }, [projects]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
    } catch {
      // Ignore quota errors
    }
  }, [history]);

  const handleClosePreviewModal = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setModalSpeaking(false);
    setPreviewProject(null);
  };

  const handleToggleLanguage = () => {
    setSettings((prev) => ({
      ...prev,
      language: prev.language === 'en' ? 'te' : 'en',
    }));
  };

  const handleUpdateSettings = (partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  const handleLogHistory = (tool: ProjectType, action: string, summary: string, isSimulated = true) => {
    const entry: HistoryEntry = {
      id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      action,
      tool,
      summary,
      timestamp: new Date().toISOString(),
      isSimulated,
    };
    setHistory((prev) => [entry, ...prev].slice(0, 40));
  };

  const handleSaveProject = (project: ProjectItem) => {
    setProjects((prev) => [project, ...prev]);
    handleLogHistory(
      project.type,
      'Saved Project',
      project.title,
      project.isSimulated
    );
  };

  const handleDuplicateProject = (project: ProjectItem) => {
    const copy: ProjectItem = {
      ...project,
      id: `copy-${Date.now()}`,
      title: `${project.title} (Copy)`,
      createdAt: new Date().toISOString(),
      isSample: false,
    };
    setProjects((prev) => [copy, ...prev]);
    handleLogHistory(project.type, 'Duplicated Project', copy.title, copy.isSimulated);
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const handleOpenInStudio = (project: ProjectItem) => {
    handleClosePreviewModal();
    if (project.type === 'text-to-video') {
      if (project.prompt) setHandoffPrompt(project.prompt);
      setActiveTab('text-to-video');
    } else if (project.type === 'image-to-video') {
      setActiveTab('image-to-video');
    } else if (project.type === 'story') {
      setActiveTab('story');
    } else if (project.type === 'voice') {
      if (project.voiceScript) setHandoffVoiceScript(project.voiceScript);
      setActiveTab('voice');
    }
  };

  const handleRestoreSamples = () => {
    setProjects((prev) => {
      const existingIds = new Set(prev.map((p) => p.id));
      const missing = INITIAL_DEMO_PROJECTS.filter((s) => !existingIds.has(s.id));
      return [...missing, ...prev];
    });
  };

  const handleResetAllData = () => {
    setProjects(INITIAL_DEMO_PROJECTS);
    setHistory(INITIAL_DEMO_HISTORY);
  };

  const handleExportBackup = () => {
    const payload = {
      app: 'VibeCut AI',
      exportedAt: new Date().toISOString(),
      settings,
      projects,
      history,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vibecut-ai-backup.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handlePlayModalVoice = (text: string, rate = 1, pitch = 1) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (modalSpeaking) {
      window.speechSynthesis.cancel();
      setModalSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = rate;
    u.pitch = pitch;
    u.onend = () => setModalSpeaking(false);
    u.onerror = () => setModalSpeaking(false);
    setModalSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  const transitionDuration = settings.reducedMotion ? 0 : 0.18;

  return (
    <StudioShell
      activeTab={activeTab}
      onSelectTab={(tab) => {
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: settings.reducedMotion ? 'auto' : 'smooth' });
      }}
      language={settings.language}
      onToggleLanguage={handleToggleLanguage}
      projectCount={projects.length}
      t={t}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: settings.reducedMotion ? 0 : 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: settings.reducedMotion ? 0 : -4 }}
          transition={{ duration: transitionDuration, ease: [0.16, 1, 0.3, 1] }}
        >
          {activeTab === 'home' && (
            <HomeView
              projects={projects}
              settings={settings}
              t={t}
              onNavigate={setActiveTab}
              onPreviewProject={setPreviewProject}
            />
          )}

          {activeTab === 'text-to-video' && (
            <TextToVideoView
              initialPrompt={handoffPrompt}
              language={settings.language}
              settings={settings}
              t={t}
              onSaveProject={handleSaveProject}
              onLogHistory={(action, summary) =>
                handleLogHistory('text-to-video', action, summary, true)
              }
            />
          )}

          {activeTab === 'image-to-video' && (
            <ImageToVideoView
              language={settings.language}
              settings={settings}
              t={t}
              onSaveProject={handleSaveProject}
              onLogHistory={(action, summary) =>
                handleLogHistory('image-to-video', action, summary, true)
              }
            />
          )}

          {activeTab === 'story' && (
            <StoryGeneratorView
              language={settings.language}
              t={t}
              onSaveProject={handleSaveProject}
              onLogHistory={(action, summary) => handleLogHistory('story', action, summary, true)}
              onSendToVideo={(promptText) => {
                setHandoffPrompt(promptText);
                setActiveTab('text-to-video');
              }}
              onSendToVoice={(scriptText) => {
                setHandoffVoiceScript(scriptText);
                setActiveTab('voice');
              }}
            />
          )}

          {activeTab === 'voice' && (
            <VoiceGeneratorView
              initialScript={handoffVoiceScript}
              language={settings.language}
              t={t}
              onSaveProject={handleSaveProject}
              onLogHistory={(action, summary) => handleLogHistory('voice', action, summary, false)}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsHistoryView
              projects={projects}
              history={history}
              t={t}
              onPreviewProject={setPreviewProject}
              onDuplicateProject={handleDuplicateProject}
              onDeleteProject={handleDeleteProject}
              onOpenInStudio={handleOpenInStudio}
              onClearHistory={() => setHistory([])}
              onRestoreSamples={handleRestoreSamples}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              settings={settings}
              projectCount={projects.length}
              historyCount={history.length}
              t={t}
              onUpdateSettings={handleUpdateSettings}
              onExportBackup={handleExportBackup}
              onRestoreSamples={handleRestoreSamples}
              onResetAllData={handleResetAllData}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Interactive Project Preview Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={handleClosePreviewModal}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={previewProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#101425] border border-white/12 rounded-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
            >
              <div className="px-5 py-4 border-b border-white/8 flex items-center justify-between gap-4 shrink-0">
                <div className="min-w-0">
                  <p className="text-xs text-violet-300 font-medium">
                    {previewProject.isSimulated ? t.demo.simulatedShort : t.home.stats.voiceModeValue}
                  </p>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-white truncate">
                    {previewProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleClosePreviewModal}
                  aria-label={t.nav.close}
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto space-y-5">
                {(previewProject.type === 'text-to-video' ||
                  previewProject.type === 'image-to-video') && (
                  <>
                    <DemoVideoPlayer
                      imageUrl={previewProject.thumbnailUrl || STUDIO_ASSETS.heroReel}
                      title={previewProject.title}
                      caption={previewProject.caption || previewProject.prompt?.slice(0, 72)}
                      showCaption={Boolean(previewProject.caption || previewProject.prompt)}
                      aspectRatio={previewProject.aspectRatio || '16:9'}
                      durationSec={previewProject.durationSec || 10}
                      motionPreset={previewProject.motionPreset || 'zoom-in'}
                      visualStyle={previewProject.visualStyle || 'cinematic'}
                      autoLoop={settings.autoLoopPreview}
                      autoPlay={true}
                      reducedMotion={settings.reducedMotion}
                      t={t}
                    />
                    {previewProject.prompt && (
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {previewProject.prompt}
                      </p>
                    )}
                  </>
                )}

                {previewProject.type === 'story' && previewProject.storyData && (
                  <div className="space-y-5">
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {previewProject.storyData.narrative}
                    </p>
                    <div className="space-y-2.5 pt-3 border-t border-white/8">
                      <h4 className="font-display text-sm font-semibold text-white">
                        {t.story.dialoguesHeading}
                      </h4>
                      {previewProject.storyData.dialogues.map((d, i) => (
                        <div
                          key={i}
                          className="rounded-xl bg-[#0A0D1A] border border-white/8 px-4 py-3 space-y-1"
                        >
                          <p className="text-xs text-slate-400">
                            <span className="font-semibold text-violet-300">{d.character}</span> ·{' '}
                            {d.emotion}
                          </p>
                          <p className="text-sm text-slate-100">“{d.line}”</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          const firstScene = previewProject.storyData?.scenes[0]?.visualPrompt;
                          if (firstScene) {
                            setHandoffPrompt(firstScene);
                            handleClosePreviewModal();
                            setActiveTab('text-to-video');
                          }
                        }}
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Video className="w-4 h-4" />
                        <span>{t.story.sendToVideoBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const lines = previewProject.storyData?.dialogues
                            .map((d) => d.line)
                            .join(' ');
                          if (lines) {
                            setHandoffVoiceScript(lines);
                            handleClosePreviewModal();
                            setActiveTab('voice');
                          }
                        }}
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Mic className="w-4 h-4" />
                        <span>{t.story.sendToVoiceBtn}</span>
                      </button>
                    </div>
                  </div>
                )}

                {previewProject.type === 'voice' && (
                  <div className="space-y-4">
                    <div className="rounded-xl bg-[#0A0D1A] border border-white/8 p-4 text-sm text-slate-200 leading-relaxed">
                      {previewProject.voiceScript}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          handlePlayModalVoice(
                            previewProject.voiceScript || '',
                            previewProject.voiceRate || 1,
                            previewProject.voicePitch || 1
                          )
                        }
                        className="min-h-[44px] px-5 py-2.5 rounded-xl bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
                      >
                        {modalSpeaking ? (
                          <Square className="w-4 h-4 fill-current" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                        <span>{modalSpeaking ? t.voice.stopBtn : t.voice.playBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenInStudio(previewProject)}
                        className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-slate-100 text-xs font-semibold cursor-pointer"
                      >
                        {t.projects.openStudioBtn}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </StudioShell>
  );
}
