import React, { useState } from 'react';
import {
  Home,
  Video,
  Image as ImageIcon,
  BookOpen,
  Mic,
  FolderKanban,
  Settings,
  MoreHorizontal,
  Plus,
  X,
  Globe,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, NavTab } from '../types';
import { TranslationDictionary } from '../data/translations';

interface StudioShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  language: Language;
  onToggleLanguage: () => void;
  projectCount: number;
  t: TranslationDictionary;
  children: React.ReactNode;
}

export const VibeCutLogoMark: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="vibecutGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8B5CF6" />
        <stop offset="55%" stopColor="#4F46E5" />
        <stop offset="100%" stopColor="#2563EB" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#vibecutGrad)" />
    <path
      d="M12.2 10.4L22.2 16L12.2 21.6V10.4Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 11.5V20.5"
      stroke="rgba(255,255,255,0.65)"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const StudioShell: React.FC<StudioShellProps> = ({
  activeTab,
  onSelectTab,
  language,
  onToggleLanguage,
  projectCount,
  t,
  children,
}) => {
  const [moreOpen, setMoreOpen] = useState(false);

  const navItems: Array<{
    id: NavTab;
    label: string;
    icon: React.FC<{ className?: string }>;
    count?: number;
  }> = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'text-to-video', label: t.nav.textToVideo, icon: Video },
    { id: 'image-to-video', label: t.nav.imageToVideo, icon: ImageIcon },
    { id: 'story', label: t.nav.story, icon: BookOpen },
    { id: 'voice', label: t.nav.voice, icon: Mic },
    { id: 'projects', label: t.nav.projects, icon: FolderKanban, count: projectCount },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ];

  const currentNav = navItems.find((item) => item.id === activeTab) ?? navItems[0];

  const mobilePrimaryTabs: Array<{
    id: NavTab;
    label: string;
    icon: React.FC<{ className?: string }>;
  }> = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'text-to-video', label: t.nav.textToVideo, icon: Video },
    { id: 'image-to-video', label: t.nav.imageToVideo, icon: ImageIcon },
    { id: 'story', label: t.nav.story, icon: BookOpen },
  ];

  const mobileSecondaryTabs: Array<{
    id: NavTab;
    label: string;
    icon: React.FC<{ className?: string }>;
    count?: number;
  }> = [
    { id: 'voice', label: t.nav.voice, icon: Mic },
    { id: 'projects', label: t.nav.projects, icon: FolderKanban, count: projectCount },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ];

  const isSecondaryActive =
    activeTab === 'voice' || activeTab === 'projects' || activeTab === 'settings';

  const handleMobileSelect = (tab: NavTab) => {
    onSelectTab(tab);
    setMoreOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#090B14] text-slate-100 flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#0C0F1D] border-r border-white/8 z-30">
        <div className="h-16 px-5 flex items-center gap-3 border-b border-white/8">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg"
          >
            <VibeCutLogoMark className="w-8 h-8 shrink-0" />
            <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap">
              {t.brand}
            </span>
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Studio navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-brand-gradient-subtle text-white border border-violet-500/30'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                <span className="flex items-center gap-3 truncate">
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 ${
                      isActive ? 'text-violet-300' : 'text-slate-400'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.count === 'number' && (
                  <span className="text-xs font-mono-tabular text-slate-400">{item.count}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Honest Free Demo Studio Note */}
        <div className="p-4 border-t border-white/8 space-y-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-200">{t.demo.studioLabel}</p>
            <p className="text-xs leading-relaxed text-slate-400">
              {t.demo.notRealRender}
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/8 text-xs font-medium text-slate-200 flex items-center justify-between transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>{language === 'en' ? 'English' : 'తెలుగు'}</span>
            </span>
            <span className="text-slate-400">{language === 'en' ? 'తెలుగు →' : 'EN →'}</span>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Desktop Top Bar */}
        <header className="hidden lg:flex sticky top-0 z-20 h-16 px-8 bg-[#090B14]/90 backdrop-blur-md border-b border-white/8 items-center justify-between gap-8">
          <div className="flex items-center gap-2.5 text-sm min-w-0">
            <span className="text-slate-400 whitespace-nowrap">{t.brand}</span>
            <span className="text-slate-600" aria-hidden="true">
              /
            </span>
            <h1 className="font-display text-sm font-semibold text-white truncate">
              {currentNav.label}
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('text-to-video')}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-brand-gradient text-white text-xs font-semibold flex items-center gap-1.5 hover:opacity-95 active:scale-[0.98] transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{t.nav.newVideo}</span>
            </button>
          </div>
        </header>

        {/* Mobile Compact Sticky Header (52px) */}
        <header className="lg:hidden sticky top-0 z-30 h-[52px] px-4 bg-[#090B14]/92 backdrop-blur-md border-b border-white/8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2 min-h-[44px] cursor-pointer shrink-0"
          >
            <VibeCutLogoMark className="w-7 h-7" />
            <span className="font-display text-base font-bold text-white whitespace-nowrap">
              {t.brand}
            </span>
          </button>

          <span className="text-xs font-medium text-slate-400 truncate">
            {currentNav.label}
          </span>

          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label="Switch language"
            className="min-h-[40px] px-2.5 rounded-lg bg-white/[0.06] border border-white/10 text-xs font-medium text-slate-200 flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-blue-400" />
            <span>{language === 'en' ? 'తెలుగు' : 'EN'}</span>
          </button>
        </header>

        {/* Page Viewport */}
        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 lg:py-8">
          {children}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (60px + safe area) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0C0F1D]/95 backdrop-blur-md border-t border-white/10 pb-safe"
      >
        <div className="grid grid-cols-5 h-[60px] items-center">
          {mobilePrimaryTabs.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleMobileSelect(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors cursor-pointer ${
                  isActive ? 'text-violet-300' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium truncate max-w-[68px]">{item.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors cursor-pointer ${
              isSecondaryActive || moreOpen
                ? 'text-violet-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MoreHorizontal className="w-5 h-5" />
            <span className="text-[10px] font-medium truncate max-w-[68px]">{t.nav.more}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Up Drawer for Voice, Projects & Settings */}
      <AnimatePresence>
        {moreOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="lg:hidden fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end"
            onClick={() => setMoreOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-[#101426] border-t border-white/12 rounded-t-3xl px-5 pt-3 pb-8 pb-safe space-y-3"
            >
              <div className="w-10 h-1.5 bg-slate-700 rounded-full mx-auto" />
              <div className="flex items-center justify-between pt-1">
                <span className="font-display text-sm font-semibold text-white">
                  {t.brand} · {t.demo.studioLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  aria-label={t.nav.close}
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-white/5 text-slate-300 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1.5">
                {mobileSecondaryTabs.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleMobileSelect(item.id)}
                      className={`w-full min-h-[52px] px-4 rounded-xl flex items-center justify-between text-sm font-medium transition cursor-pointer ${
                        isActive
                          ? 'bg-brand-gradient-subtle text-white border border-violet-500/35'
                          : 'bg-white/[0.03] text-slate-200 border border-white/8 hover:bg-white/[0.07]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-violet-300" />
                        <span>{item.label}</span>
                      </span>
                      {typeof item.count === 'number' && (
                        <span className="text-xs font-mono-tabular text-slate-400">
                          {item.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
