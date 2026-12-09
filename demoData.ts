import {
  HistoryEntry,
  Language,
  MotionPreset,
  ProjectItem,
  StoryOutput,
  VisualStyle,
} from '../types';

export const STUDIO_ASSETS = {
  heroReel: '/src/assets/images/demo_studio_hero_reel_1796770453648.jpg',
  cyberMonsoon: '/src/assets/images/demo_cyber_monsoon_1796770453167.jpg',
  himalayanDawn: '/src/assets/images/demo_himalayan_dawn_1796770473874.jpg',
  oceanBiolum: '/src/assets/images/demo_ocean_bioluminescence_1796770455494.jpg',
  templeMist: '/src/assets/images/demo_ancient_temple_mist_1796770455607.jpg',
} as const;

export interface SampleImageOption {
  id: string;
  labelEn: string;
  labelTe: string;
  url: string;
  defaultMotion: MotionPreset;
}

export const SAMPLE_IMAGE_LIBRARY: SampleImageOption[] = [
  {
    id: 'monsoon-city',
    labelEn: 'Monsoon Street',
    labelTe: 'వర్షపు నగరం',
    url: STUDIO_ASSETS.cyberMonsoon,
    defaultMotion: 'zoom-in',
  },
  {
    id: 'himalayan-dawn',
    labelEn: 'Mountain Dawn',
    labelTe: 'హిమాలయ ఉదయం',
    url: STUDIO_ASSETS.himalayanDawn,
    defaultMotion: 'pan-right',
  },
  {
    id: 'ocean-glow',
    labelEn: 'Midnight Ocean',
    labelTe: 'రాత్రి సముద్రం',
    url: STUDIO_ASSETS.oceanBiolum,
    defaultMotion: 'orbit-drift',
  },
  {
    id: 'temple-mist',
    labelEn: 'Temple Mist',
    labelTe: 'మంచు ఆలయం',
    url: STUDIO_ASSETS.templeMist,
    defaultMotion: 'zoom-out',
  },
  {
    id: 'rooftop-dusk',
    labelEn: 'Twilight Terrace',
    labelTe: 'సంధ్యా నగరం',
    url: STUDIO_ASSETS.heroReel,
    defaultMotion: 'pan-left',
  },
];

export const TEXT_TO_VIDEO_PRESETS: Record<
  Language,
  Array<{ label: string; prompt: string; style: VisualStyle; motion: MotionPreset }>
> = {
  en: [
    {
      label: 'Rainy Metropolis',
      prompt:
        'Slow cinematic push down a rain-soaked avenue at midnight, cobalt and violet reflections shimmering across wet asphalt as umbrellas pass in soft mist.',
      style: 'neon-city',
      motion: 'zoom-in',
    },
    {
      label: 'Himalayan Blue Hour',
      prompt:
        'Sweeping aerial glide over snow-dusted mountain ridges breaking through violet twilight clouds at first dawn.',
      style: 'nature-aerial',
      motion: 'pan-right',
    },
    {
      label: 'Bioluminescent Tide',
      prompt:
        'Gentle glowing cobalt ocean waves washing across dark volcanic sand beneath a calm moonlit sky.',
      style: 'cinematic',
      motion: 'orbit-drift',
    },
    {
      label: 'Dawn Temple Corridor',
      prompt:
        'Atmospheric blue-hour walk through carved granite temple pillars with drifting morning mist and warm oil lamps.',
      style: 'documentary',
      motion: 'zoom-out',
    },
  ],
  te: [
    {
      label: 'వర్షపు నగర రాత్రి',
      prompt:
        'అర్ధరాత్రి వర్షంతో తడిసిన నగర వీధిలో నీలి మరియు ఊదా దీపాల ప్రతిబింబాలు, పొగమంచు మధ్య కదిలే గొడుగుల సినిమాటిక్ దృశ్యం.',
      style: 'neon-city',
      motion: 'zoom-in',
    },
    {
      label: 'హిమాలయ ఉదయం',
      prompt:
        'తెల్లవారుజామున నీలి మబ్బుల మధ్య మెరిసే మంచు పర్వత శిఖరాల మీదుగా నెమ్మదిగా సాగే ఏరియల్ డ్రోన్ షాట్.',
      style: 'nature-aerial',
      motion: 'pan-right',
    },
    {
      label: 'మెరిసే సముద్ర అలలు',
      prompt:
        'నక్షత్రాల రాత్రి ఆకాశం కింద నల్ల ఇసుక తీరాన్ని తాకే నీలి కాంతివంతమైన సముద్ర అలల ప్రశాంత దృశ్యం.',
      style: 'cinematic',
      motion: 'orbit-drift',
    },
    {
      label: 'మంచు ఆలయ కారిడార్',
      prompt:
        'తెల్లవారుజామున మంచు కమ్ముకున్న పురాతన రాతి ఆలయ స్తంభాల మధ్య దీపాల వెలుతురులో సాగే డాక్యుమెంటరీ దృశ్యం.',
      style: 'documentary',
      motion: 'zoom-out',
    },
  ],
};

export function matchPromptToStudioImage(prompt: string, style: VisualStyle): string {
  const lower = prompt.toLowerCase();
  if (
    lower.includes('temple') ||
    lower.includes('stone') ||
    lower.includes('pillar') ||
    lower.includes('heritage') ||
    lower.includes('lamp') ||
    lower.includes('ఆలయ') ||
    lower.includes('దీప')
  ) {
    return STUDIO_ASSETS.templeMist;
  }
  if (
    lower.includes('ocean') ||
    lower.includes('wave') ||
    lower.includes('sea') ||
    lower.includes('beach') ||
    lower.includes('tide') ||
    lower.includes('సముద్ర') ||
    lower.includes('అల')
  ) {
    return STUDIO_ASSETS.oceanBiolum;
  }
  if (
    lower.includes('mountain') ||
    lower.includes('himalaya') ||
    lower.includes('snow') ||
    lower.includes('aerial') ||
    lower.includes('cloud') ||
    lower.includes('పర్వత') ||
    lower.includes('మంచు')
  ) {
    return STUDIO_ASSETS.himalayanDawn;
  }
  if (
    lower.includes('rain') ||
    lower.includes('street') ||
    lower.includes('neon') ||
    lower.includes('traffic') ||
    lower.includes('umbrella') ||
    lower.includes('వర్ష') ||
    lower.includes('వీధి')
  ) {
    return STUDIO_ASSETS.cyberMonsoon;
  }
  if (
    lower.includes('filmmaker') ||
    lower.includes('camera') ||
    lower.includes('terrace') ||
    lower.includes('rooftop') ||
    lower.includes('skyline')
  ) {
    return STUDIO_ASSETS.heroReel;
  }

  switch (style) {
    case 'neon-city':
      return STUDIO_ASSETS.cyberMonsoon;
    case 'nature-aerial':
      return STUDIO_ASSETS.himalayanDawn;
    case 'documentary':
      return STUDIO_ASSETS.templeMist;
    case 'anime-mood':
      return STUDIO_ASSETS.oceanBiolum;
    case 'cinematic':
    default:
      return STUDIO_ASSETS.heroReel;
  }
}

export const VOICE_SAMPLE_SCRIPTS: Record<Language, Array<{ label: string; text: string }>> = {
  en: [
    {
      label: 'Cinematic Trailer',
      text: 'When the monsoon falls across the city, every street remembers a story. Welcome to VibeCut AI — where ideas become motion, voice, and cinema.',
    },
    {
      label: 'Documentary Opening',
      text: 'High above the cloud line, before the first sunlight touches the ridge, silence holds the entire valley in deep blue stillness.',
    },
    {
      label: 'Short Reel Intro',
      text: 'Three seconds is all it takes to hold your viewer. Start with a bold frame, pair it with crisp narration, and let the rhythm carry your story.',
    },
  ],
  te: [
    {
      label: 'సినిమాటిక్ పరిచయం',
      text: 'వర్షపు చినుకులు నగరాన్ని తాకినప్పుడు, ప్రతి వీధి ఓ కొత్త కథను చెబుతుంది. వైబ్‌కట్ ఏఐ స్టూడియోకి స్వాగతం.',
    },
    {
      label: 'డాక్యుమెంటరీ వాయిస్',
      text: 'తెల్లవారుజామున మంచు తెరల మధ్య పురాతన రాతి స్తంభాలు నిశ్శబ్దంగా చరిత్రను వినిపిస్తున్నాయి.',
    },
    {
      label: 'స్ఫూర్తిదాయక సందేశం',
      text: 'ప్రతి గొప్ప చిత్రం ఒక చిన్న ఆలోచనతోనే మొదలవుతుంది. మీ కథను రాయండి, దృశ్యంగా మార్చండి, ప్రపంచంతో పంచుకోండి.',
    },
  ],
};

export function generateDemoStory(params: {
  topic: string;
  genre: string;
  tone: string;
  sceneCount: number;
  language: Language;
  seedOffset?: number;
}): StoryOutput {
  const cleanTopic =
    params.topic.trim() ||
    (params.language === 'te'
      ? 'వర్షాకాలం రాత్రి ఒక యువ ఫిల్మ్ మేకర్ ప్రయాణం'
      : 'A young filmmaker chasing a lost melody across a rainy city');
  const variation = (params.seedOffset ?? 0) % 3;

  if (params.language === 'te') {
    const titles = [
      `నీలి సంధ్యలో ${cleanTopic.slice(0, 26)}`,
      `నిశ్శబ్ద ప్రతిధ్వని: ${cleanTopic.slice(0, 24)}`,
      `కాంతి రేఖలు — ${cleanTopic.slice(0, 24)}`,
    ];

    const allScenes = [
      {
        sceneNumber: 1,
        heading: 'ప్రారంభ దృశ్యం — సంధ్యా ఆకాశం',
        visualPrompt: `తెల్లవారుజాము లేదా సంధ్యా సమయంలో ${cleanTopic} నేపథ్యంలో విస్తృత సినిమాటిక్ షాట్, నీలి మరియు ఊదా రంగుల వెలుతురు.`,
        durationSec: 6,
      },
      {
        sceneNumber: 2,
        heading: 'ప్రధాన పాత్ర పరిచయం',
        visualPrompt: `వర్షపు తడి వీధిలో లేదా నిశ్శబ్ద కారిడార్‌లో ప్రధాన పాత్ర ఆలోచనలో నడుస్తున్న క్లోజ్-అప్ ఫ్రేమ్, స్లో జూమ్ ఇన్.`,
        durationSec: 8,
      },
      {
        sceneNumber: 3,
        heading: 'మలుపు — కీలక ఆవిష్కరణ',
        visualPrompt: `అకస్మాత్తుగా కనిపించిన వెలుతురు మరియు కదిలే మబ్బుల మధ్య ఉత్కంఠభరిత కెమెరా ప్యాన్ షాట్.`,
        durationSec: 8,
      },
      {
        sceneNumber: 4,
        heading: 'భావోద్వేగ క్లైమాక్స్',
        visualPrompt: `విస్తృత నగర దృశ్యం ముందు నిలబడిన పాత్ర, దీపాల వెలుతురులో నాటకీయ కెమెరా డ్రిఫ్ట్.`,
        durationSec: 7,
      },
      {
        sceneNumber: 5,
        heading: 'ముగింపు — కొత్త ఆరంభం',
        visualPrompt: `నెమ్మదిగా పైకి ఎగిరే ఏరియల్ షాట్, తెల్లవారుజాము కాంతిలో ప్రశాంత ముగింపు.`,
        durationSec: 6,
      },
    ];

    const dialogues = [
      {
        character: 'ఆరవ్ (కథానాయకుడు)',
        emotion: 'ఆలోచనతో',
        line: `ఈ నగరం ఇంత నిశ్శబ్దంగా ఉన్నప్పుడే, నిజమైన కథలు వినిపిస్తాయి. "${cleanTopic}" — ఇక్కడే నా ప్రయాణం మొదలైంది.`,
      },
      {
        character: 'మీరా (సహచరి)',
        emotion: 'ధైర్యంతో',
        line: 'వెలుతురు మసకబారినా ఫర్వాలేదు ఆరవ్. ప్రతి ఫ్రేమ్‌లో మన నమ్మకం కనిపించాలి.',
      },
      {
        character: 'వ్యాఖ్యాత (వాయిస్‌ఓవర్)',
        emotion: 'గంభీరంగా',
        line: 'కాలాన్ని ఆపలేము, కానీ ఒక నిజాయితీ గల దృశ్యం దానిని చిరస్థాయిగా నిలుపుతుంది.',
      },
      {
        character: 'ఆరవ్ (కథానాయకుడు)',
        emotion: 'ఆశాభావంతో',
        line: 'ఇక ఆలస్యం చేయొద్దు. కెమెరా ఆన్ చెయ్ — ఈ రాత్రి మన కొత్త అధ్యాయం రాద్దాం.',
      },
    ];

    return {
      title: titles[variation],
      genre: params.genre,
      tone: params.tone,
      language: 'te',
      logline: `"${cleanTopic}" అనే ఆలోచన చుట్టూ అల్లుకున్న ${params.tone} ${params.genre} లఘు చిత్రం — ధైర్యం, అన్వేషణ మరియు దృశ్య కావ్యం.`,
      narrative: `సంధ్యా సమయంలో ఆకాశం నీలిరంగులోకి మారుతున్న వేళ, ఆరవ్ తన కలల ప్రాజెక్ట్ "${cleanTopic}" ను పూర్తి చేయడానికి బయలుదేరుతాడు. మార్గమధ్యంలో ఊహించని అడ్డంకులు ఎదురైనా, తన సహచరి మీరా సహాయంతో ప్రతి దృశ్యాన్ని అద్భుతమైన కథగా మలుస్తాడు. చివరికి నిశ్శబ్దం వెనుక దాగిన అసలు భావాన్ని కనుగొని, ప్రేక్షకుల హృదయాలను తాకే చిత్రాన్ని పూర్తి చేస్తాడు.`,
      scenes: allScenes.slice(0, params.sceneCount),
      dialogues,
    };
  }

  const enTitles = [
    `Echoes of Twilight: ${capitalizeWords(cleanTopic).slice(0, 34)}`,
    `After the Blue Hour`,
    `Frames in the Rain`,
  ];

  const allEnScenes = [
    {
      sceneNumber: 1,
      heading: 'Opening Establishing Shot · Blue Hour Horizon',
      visualPrompt: `Wide anamorphic establishing frame inspired by ${cleanTopic}, bathed in deep cobalt twilight with soft drifting atmospheric mist.`,
      durationSec: 6,
    },
    {
      sceneNumber: 2,
      heading: 'Character Focus · The Quiet Signal',
      visualPrompt: `Slow dolly zoom toward our protagonist pausing beside rain-slicked reflections as distant city lights blur into bokeh.`,
      durationSec: 8,
    },
    {
      sceneNumber: 3,
      heading: 'Turning Point · Uncovering the Clue',
      visualPrompt: `Dynamic lateral camera pan revealing the central discovery tied to ${cleanTopic}, shifting shadows into luminous indigo highlights.`,
      durationSec: 8,
    },
    {
      sceneNumber: 4,
      heading: 'Climax · Convergence at Dusk',
      visualPrompt: `Sweeping orbital camera drift across a high terrace overlooking the skyline as wind and light converge in a decisive moment.`,
      durationSec: 7,
    },
    {
      sceneNumber: 5,
      heading: 'Resolution · First Light',
      visualPrompt: `Gentle aerial pull-back rising above the clouds as dawn breaks across the horizon, fading smoothly to title.`,
      durationSec: 6,
    },
  ];

  const enDialogues = [
    {
      character: 'AARAV (Protagonist)',
      emotion: 'Reflective',
      line: `Everyone walks past this street at midnight, yet nobody hears it. Everything about ${cleanTopic.toLowerCase()} started right here.`,
    },
    {
      character: 'MEERA (Partner)',
      emotion: 'Determined',
      line: 'We only have one take before the dawn light shifts. Trust the instinct that brought you here.',
    },
    {
      character: 'NARRATOR (Voiceover)',
      emotion: 'Cinematic',
      line: 'Between shadow and horizon, a single frame can hold what words leave unfinished.',
    },
    {
      character: 'AARAV (Protagonist)',
      emotion: 'Hopeful',
      line: 'Roll camera. Tonight we turn a quiet memory into something the whole world can feel.',
    },
  ];

  return {
    title: enTitles[variation],
    genre: params.genre,
    tone: params.tone,
    language: 'en',
    logline: `A ${params.tone.toLowerCase()} ${params.genre.toLowerCase()} short film exploring ${cleanTopic}, told through luminous twilight cinematography and intimate character dialogue.`,
    narrative: `As dusk settles into deep indigo across the horizon, Aarav sets out to capture the truth behind ${cleanTopic}. With time running short before dawn, he teams up with Meera to trace fragments of light, sound, and memory across the city. Through quiet tension and visual discovery, they realize the story was never about escaping the past—it was about framing a new beginning.`,
    scenes: allEnScenes.slice(0, params.sceneCount),
    dialogues: enDialogues,
  };
}

function capitalizeWords(value: string): string {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export const INITIAL_DEMO_PROJECTS: ProjectItem[] = [
  {
    id: 'sample-monsoon-reel',
    title: 'Monsoon Metropolis Teaser',
    type: 'text-to-video',
    createdAt: '2026-12-07T18:30:00.000Z',
    isSample: true,
    isSimulated: true,
    thumbnailUrl: STUDIO_ASSETS.cyberMonsoon,
    prompt:
      'Rain-soaked metropolis street at night, wet asphalt reflecting cobalt blue and violet city lights as commuters walk beneath drifting mist.',
    aspectRatio: '16:9',
    durationSec: 10,
    motionPreset: 'zoom-in',
    visualStyle: 'neon-city',
    caption: 'Monsoon Metropolis · Demo Storyboard',
  },
  {
    id: 'sample-himalayan-aerial',
    title: 'Himalayan Blue Hour Glide',
    type: 'image-to-video',
    createdAt: '2026-12-06T09:15:00.000Z',
    isSample: true,
    isSimulated: true,
    thumbnailUrl: STUDIO_ASSETS.himalayanDawn,
    prompt: 'Photo motion study over snow-capped Himalayan peaks above twilight clouds.',
    aspectRatio: '16:9',
    durationSec: 8,
    motionPreset: 'pan-right',
    visualStyle: 'nature-aerial',
    caption: 'Above the Cloud Line',
  },
  {
    id: 'sample-temple-story',
    title: 'Dawn Pillars · Short Film Script',
    type: 'story',
    createdAt: '2026-12-05T14:20:00.000Z',
    isSample: true,
    isSimulated: true,
    thumbnailUrl: STUDIO_ASSETS.templeMist,
    storyData: generateDemoStory({
      topic: 'A photographer documenting an ancient stone temple corridor at blue hour',
      genre: 'Heritage & Folklore',
      tone: 'Cinematic',
      sceneCount: 4,
      language: 'en',
      seedOffset: 1,
    }),
  },
  {
    id: 'sample-voice-trailer',
    title: 'Midnight Ocean Narration',
    type: 'voice',
    createdAt: '2026-12-04T20:45:00.000Z',
    isSample: true,
    isSimulated: false,
    thumbnailUrl: STUDIO_ASSETS.oceanBiolum,
    voiceScript:
      'Beneath a quiet twilight sky, cobalt waves glow along dark volcanic sand. Every frame begins with a single spark of imagination.',
    voiceName: 'Browser Native Voice',
    voiceRate: 0.95,
    voicePitch: 0.92,
  },
];

export const INITIAL_DEMO_HISTORY: HistoryEntry[] = [
  {
    id: 'hist-1',
    action: 'Loaded Sample Demo',
    tool: 'text-to-video',
    summary: 'Monsoon Metropolis Teaser (16:9 · 10s Demo Preview)',
    timestamp: '2026-12-07T18:30:00.000Z',
    isSimulated: true,
  },
  {
    id: 'hist-2',
    action: 'Prepared Photo Motion',
    tool: 'image-to-video',
    summary: 'Himalayan Blue Hour Glide (Pan Right · 8s)',
    timestamp: '2026-12-06T09:15:00.000Z',
    isSimulated: true,
  },
  {
    id: 'hist-3',
    action: 'Drafted Story Script',
    tool: 'story',
    summary: 'Dawn Pillars · 4 Scenes & 4 Dialogues',
    timestamp: '2026-12-05T14:20:00.000Z',
    isSimulated: true,
  },
];
