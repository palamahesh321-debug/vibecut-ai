export type NavTab =
  | 'home'
  | 'text-to-video'
  | 'image-to-video'
  | 'story'
  | 'voice'
  | 'projects'
  | 'settings';

export type Language = 'en' | 'te';

export type AspectRatio = '16:9' | '9:16' | '1:1';

export type MotionPreset =
  | 'zoom-in'
  | 'zoom-out'
  | 'pan-left'
  | 'pan-right'
  | 'orbit-drift'
  | 'static';

export type VisualStyle =
  | 'cinematic'
  | 'neon-city'
  | 'nature-aerial'
  | 'documentary'
  | 'anime-mood';

export type ProjectType = 'text-to-video' | 'image-to-video' | 'story' | 'voice';

export interface StoryDialogue {
  character: string;
  emotion: string;
  line: string;
}

export interface StoryScene {
  sceneNumber: number;
  heading: string;
  visualPrompt: string;
  durationSec: number;
}

export interface StoryOutput {
  title: string;
  genre: string;
  tone: string;
  language: Language;
  logline: string;
  narrative: string;
  scenes: StoryScene[];
  dialogues: StoryDialogue[];
}

export interface ProjectItem {
  id: string;
  title: string;
  type: ProjectType;
  createdAt: string;
  isSample?: boolean;
  isSimulated: boolean;
  thumbnailUrl?: string;
  prompt?: string;
  aspectRatio?: AspectRatio;
  durationSec?: number;
  motionPreset?: MotionPreset;
  visualStyle?: VisualStyle;
  caption?: string;
  storyData?: StoryOutput;
  voiceScript?: string;
  voiceName?: string;
  voiceRate?: number;
  voicePitch?: number;
}

export interface HistoryEntry {
  id: string;
  action: string;
  tool: ProjectType;
  summary: string;
  timestamp: string;
  isSimulated: boolean;
}

export interface AppSettings {
  language: Language;
  defaultAspectRatio: AspectRatio;
  defaultDurationSec: number;
  autoLoopPreview: boolean;
  reducedMotion: boolean;
}
