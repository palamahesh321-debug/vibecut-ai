import { Language } from '../types';

export interface TranslationDictionary {
  brand: string;
  nav: {
    home: string;
    textToVideo: string;
    imageToVideo: string;
    story: string;
    voice: string;
    projects: string;
    settings: string;
    more: string;
    newVideo: string;
    close: string;
  };
  demo: {
    studioLabel: string;
    simulatedShort: string;
    simulatedNotice: string;
    videoDisclaimer: string;
    imageDisclaimer: string;
    storyDisclaimer: string;
    voiceDisclaimer: string;
    notRealRender: string;
  };
  home: {
    eyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    startTextToVideo: string;
    startImageToVideo: string;
    featuredReelTitle: string;
    featuredReelMeta: string;
    quickToolsHeading: string;
    quickToolsSub: string;
    recentProjectsHeading: string;
    viewAllProjects: string;
    tools: {
      textToVideoTitle: string;
      textToVideoDesc: string;
      imageToVideoTitle: string;
      imageToVideoDesc: string;
      storyTitle: string;
      storyDesc: string;
      voiceTitle: string;
      voiceDesc: string;
    };
    stats: {
      savedProjects: string;
      demoTemplates: string;
      voiceMode: string;
      voiceModeValue: string;
      apiCost: string;
      apiCostValue: string;
    };
    openTool: string;
    transparencyTitle: string;
    transparencyBody: string;
  };
  textToVideo: {
    title: string;
    subtitle: string;
    promptLabel: string;
    promptPlaceholder: string;
    starterPromptsLabel: string;
    styleLabel: string;
    aspectLabel: string;
    durationLabel: string;
    motionLabel: string;
    captionLabel: string;
    captionToggle: string;
    generateBtn: string;
    generatingBtn: string;
    saveBtn: string;
    savedBtn: string;
    previewHeading: string;
    emptyPreviewTitle: string;
    emptyPreviewDesc: string;
    stages: string[];
    styles: {
      cinematic: string;
      neonCity: string;
      natureAerial: string;
      documentary: string;
      animeMood: string;
    };
    motions: {
      zoomIn: string;
      zoomOut: string;
      panLeft: string;
      panRight: string;
      orbitDrift: string;
      static: string;
    };
  };
  imageToVideo: {
    title: string;
    subtitle: string;
    uploadTitle: string;
    uploadDesc: string;
    uploadBtn: string;
    changeImageBtn: string;
    sampleImagesLabel: string;
    motionPresetLabel: string;
    speedLabel: string;
    durationLabel: string;
    aspectLabel: string;
    overlayCaptionLabel: string;
    overlayCaptionPlaceholder: string;
    generateBtn: string;
    generatingBtn: string;
    saveBtn: string;
    savedBtn: string;
    previewHeading: string;
    emptyPreviewTitle: string;
    emptyPreviewDesc: string;
    stages: string[];
  };
  story: {
    title: string;
    subtitle: string;
    topicLabel: string;
    topicPlaceholder: string;
    genreLabel: string;
    toneLabel: string;
    scenesLabel: string;
    outputLangLabel: string;
    generateBtn: string;
    generatingBtn: string;
    regenerateBtn: string;
    saveBtn: string;
    savedBtn: string;
    copyBtn: string;
    copiedBtn: string;
    sendToVideoBtn: string;
    sendToVoiceBtn: string;
    narrativeHeading: string;
    scenesHeading: string;
    dialoguesHeading: string;
    emptyTitle: string;
    emptyDesc: string;
    genres: {
      scifi: string;
      drama: string;
      mystery: string;
      inspirational: string;
      folklore: string;
    };
    tones: {
      cinematic: string;
      emotional: string;
      suspenseful: string;
      uplifting: string;
    };
  };
  voice: {
    title: string;
    subtitle: string;
    scriptLabel: string;
    scriptPlaceholder: string;
    sampleScriptsLabel: string;
    voiceSelectLabel: string;
    noVoicesNotice: string;
    presetLabel: string;
    rateLabel: string;
    pitchLabel: string;
    volumeLabel: string;
    playBtn: string;
    pauseBtn: string;
    resumeBtn: string;
    stopBtn: string;
    saveBtn: string;
    savedBtn: string;
    statusReady: string;
    statusSpeaking: string;
    statusPaused: string;
    statusUnsupported: string;
    presets: {
      narrator: string;
      energetic: string;
      calm: string;
      trailer: string;
    };
    charCount: string;
    estDuration: string;
    freeNote: string;
  };
  projects: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filters: {
      all: string;
      textToVideo: string;
      imageToVideo: string;
      story: string;
      voice: string;
    };
    sortNewest: string;
    sortName: string;
    previewBtn: string;
    openStudioBtn: string;
    duplicateBtn: string;
    deleteBtn: string;
    sampleLabel: string;
    demoLabel: string;
    emptyTitle: string;
    emptyDesc: string;
    emptyAction: string;
    historyHeading: string;
    clearHistoryBtn: string;
    restoreSamplesBtn: string;
    noHistoryText: string;
    confirmDelete: string;
    cancel: string;
    confirm: string;
  };
  settings: {
    title: string;
    subtitle: string;
    languageHeading: string;
    languageDesc: string;
    englishLabel: string;
    englishSub: string;
    teluguLabel: string;
    teluguSub: string;
    defaultsHeading: string;
    defaultsDesc: string;
    defaultAspect: string;
    defaultDuration: string;
    autoLoop: string;
    autoLoopDesc: string;
    reducedMotion: string;
    reducedMotionDesc: string;
    storageHeading: string;
    storageDesc: string;
    projectsStored: string;
    historyStored: string;
    exportJsonBtn: string;
    restoreDemoBtn: string;
    clearDataBtn: string;
    clearConfirmText: string;
    cancelBtn: string;
    confirmClearBtn: string;
    aboutHeading: string;
    aboutItems: {
      freeToolsTitle: string;
      freeToolsDesc: string;
      demoToolsTitle: string;
      demoToolsDesc: string;
      privacyTitle: string;
      privacyDesc: string;
    };
    savedToast: string;
  };
  player: {
    play: string;
    pause: string;
    restart: string;
    exportWebm: string;
    exporting: string;
    exportUnsupported: string;
    exportDone: string;
    demoOverlay: string;
    fullscreen: string;
    closeFullscreen: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brand: 'VibeCut AI',
    nav: {
      home: 'Home',
      textToVideo: 'Text to Video',
      imageToVideo: 'Image to Video',
      story: 'AI Story',
      voice: 'AI Voice',
      projects: 'Projects',
      settings: 'Settings',
      more: 'More',
      newVideo: 'New Video',
      close: 'Close',
    },
    demo: {
      studioLabel: 'Free Demo Studio',
      simulatedShort: 'Demo Preview',
      simulatedNotice:
        'Demo Mode active — no paid APIs or API keys required. Video renders use real-time client-side motion previews; AI Voice uses your browser speech engine.',
      videoDisclaimer:
        'Demo Preview (Simulated): This plays a real-time animated storyboard preview using built-in studio visuals rather than a paid cloud AI video model.',
      imageDisclaimer:
        'Demo Motion Preview: Animates your uploaded photo directly in your browser using client-side camera motion—no external server required.',
      storyDisclaimer:
        'Demo Story Engine: Generates structured titles, plots, visual scenes, and dialogues locally in your browser with zero API cost.',
      voiceDisclaimer:
        'Free Browser Speech Engine: Uses native Web Speech Synthesis available on Android and desktop browsers. Audio playback is live; MP3 export requires a cloud TTS server.',
      notRealRender: 'Simulated Preview · Not Cloud-Rendered',
    },
    home: {
      eyebrow: 'Free Browser Video & Story Studio',
      heroTitle: 'Direct cinematic previews, scripts, and voiceovers from one workspace.',
      heroSubtitle:
        'Prototype text-to-video motion boards, animate your own photos, draft bilingual stories with dialogues, and audition live browser voices without API keys.',
      startTextToVideo: 'Create from Text',
      startImageToVideo: 'Animate an Image',
      featuredReelTitle: 'Monsoon Metropolis · Featured Demo Preview',
      featuredReelMeta: '16:9 · 10s · Simulated Motion Canvas',
      quickToolsHeading: 'Creator Studios',
      quickToolsSub: 'Choose a workspace to start drafting immediately',
      recentProjectsHeading: 'Recent & Sample Projects',
      viewAllProjects: 'View all projects',
      tools: {
        textToVideoTitle: 'Text to Video',
        textToVideoDesc: 'Turn a prompt into an animated storyboard demo preview with camera motion and captions.',
        imageToVideoTitle: 'Image to Video',
        imageToVideoDesc: 'Upload any photo from mobile or desktop and apply smooth Ken Burns motion presets.',
        storyTitle: 'AI Story Generator',
        storyDesc: 'Generate titles, plot narratives, scene breakdowns, and character dialogues in English or Telugu.',
        voiceTitle: 'AI Voice Studio',
        voiceDesc: 'Audition scripts aloud using free native browser voices with pitch, speed, and style controls.',
      },
      stats: {
        savedProjects: 'Projects in Library',
        demoTemplates: 'Studio Scenes',
        voiceMode: 'Voice Engine',
        voiceModeValue: 'Browser Native',
        apiCost: 'API Keys Needed',
        apiCostValue: 'None (Free)',
      },
      openTool: 'Open studio',
      transparencyTitle: 'Honest Demo Mode Transparency',
      transparencyBody:
        'VibeCut AI is built to work immediately on Android and desktop browsers for free. Voice synthesis and photo-to-canvas WebM recording run natively on your device, while AI Text-to-Video and Story generation run as transparent local Demo simulations.',
    },
    textToVideo: {
      title: 'Text to Video',
      subtitle: 'Write a scene description to build an animated Demo motion preview.',
      promptLabel: 'Scene Prompt',
      promptPlaceholder:
        'Describe your scene, lighting, mood, and subject. Example: A quiet rain-soaked avenue in a twilight metropolis with glowing reflections...',
      starterPromptsLabel: 'Try a sample prompt',
      styleLabel: 'Visual Grade',
      aspectLabel: 'Aspect Ratio',
      durationLabel: 'Duration',
      motionLabel: 'Camera Motion',
      captionLabel: 'On-Screen Subtitle',
      captionToggle: 'Show prompt caption inside preview',
      generateBtn: 'Generate Demo Preview',
      generatingBtn: 'Building Demo Preview...',
      saveBtn: 'Save to Projects',
      savedBtn: 'Saved to Projects',
      previewHeading: 'Video Preview Area',
      emptyPreviewTitle: 'Your demo motion preview will appear here',
      emptyPreviewDesc:
        'Enter a prompt or tap a sample preset on the left, then select Generate Demo Preview to watch and scrub the animated canvas.',
      stages: [
        'Analyzing scene keywords and mood...',
        'Selecting matching studio visual frame...',
        'Applying color grade and camera path...',
        'Finalizing interactive Demo Preview...',
      ],
      styles: {
        cinematic: 'Cinematic',
        neonCity: 'Twilight Urban',
        natureAerial: 'Nature Aerial',
        documentary: 'Documentary',
        animeMood: 'Stylized Dusk',
      },
      motions: {
        zoomIn: 'Slow Zoom In',
        zoomOut: 'Pull Back',
        panLeft: 'Pan Left',
        panRight: 'Pan Right',
        orbitDrift: 'Gentle Drift',
        static: 'Locked Tripod',
      },
    },
    imageToVideo: {
      title: 'Image to Video',
      subtitle: 'Upload a photo from your phone or computer and bring it to life with smooth camera motion.',
      uploadTitle: 'Upload Image',
      uploadDesc: 'Supports JPG, PNG, and WebP from Android gallery or desktop files.',
      uploadBtn: 'Choose Photo',
      changeImageBtn: 'Replace Photo',
      sampleImagesLabel: 'Or start with a studio sample image',
      motionPresetLabel: 'Camera Motion Preset',
      speedLabel: 'Motion Intensity',
      durationLabel: 'Clip Duration',
      aspectLabel: 'Output Frame',
      overlayCaptionLabel: 'Optional Title Overlay',
      overlayCaptionPlaceholder: 'Add a short cinematic title or subtitle...',
      generateBtn: 'Animate Demo Preview',
      generatingBtn: 'Preparing Motion Preview...',
      saveBtn: 'Save Motion Project',
      savedBtn: 'Saved to Projects',
      previewHeading: 'Animated Preview Area',
      emptyPreviewTitle: 'Upload or pick an image to animate',
      emptyPreviewDesc:
        'Your photo stays completely private inside your browser. Choose a motion preset and export a free WebM demo clip if supported.',
      stages: [
        'Reading image dimensions locally...',
        'Calculating smooth keyframe trajectory...',
        'Configuring canvas motion player...',
      ],
    },
    story: {
      title: 'AI Story Generator',
      subtitle: 'Draft structured video concepts with a title, narrative story, scenes, and character dialogues.',
      topicLabel: 'Story Idea or Theme',
      topicPlaceholder:
        'e.g., A young sound designer discovers a hidden melody echoing across Hyderabad during a monsoon night...',
      genreLabel: 'Genre',
      toneLabel: 'Tone',
      scenesLabel: 'Scenes',
      outputLangLabel: 'Script Language',
      generateBtn: 'Generate Demo Story',
      generatingBtn: 'Drafting Story & Dialogues...',
      regenerateBtn: 'New Variation',
      saveBtn: 'Save Script',
      savedBtn: 'Saved to Projects',
      copyBtn: 'Copy All',
      copiedBtn: 'Copied',
      sendToVideoBtn: 'Use in Text to Video',
      sendToVoiceBtn: 'Read in AI Voice',
      narrativeHeading: 'Story Synopsis',
      scenesHeading: 'Visual Scene Breakdown',
      dialoguesHeading: 'Character Dialogues',
      emptyTitle: 'Ready to draft your next story',
      emptyDesc:
        'Enter any topic, choose a genre and tone, and generate a complete short-film blueprint with dialogues in English or Telugu.',
      genres: {
        scifi: 'Sci-Fi',
        drama: 'Drama',
        mystery: 'Mystery',
        inspirational: 'Inspirational',
        folklore: 'Heritage & Folklore',
      },
      tones: {
        cinematic: 'Cinematic',
        emotional: 'Emotional',
        suspenseful: 'Suspenseful',
        uplifting: 'Uplifting',
      },
    },
    voice: {
      title: 'AI Voice Generator',
      subtitle: 'Convert narration and dialogues into live speech using your browser’s free built-in voice engine.',
      scriptLabel: 'Voiceover Script',
      scriptPlaceholder: 'Type or paste dialogue or narration here to audition aloud...',
      sampleScriptsLabel: 'Load a sample script',
      voiceSelectLabel: 'Browser Voice',
      noVoicesNotice: 'Using default device speech voice. Additional voices depend on your OS or Android TTS settings.',
      presetLabel: 'Delivery Style',
      rateLabel: 'Speed',
      pitchLabel: 'Pitch',
      volumeLabel: 'Volume',
      playBtn: 'Speak Script',
      pauseBtn: 'Pause',
      resumeBtn: 'Resume',
      stopBtn: 'Stop',
      saveBtn: 'Save Voice Draft',
      savedBtn: 'Saved to Projects',
      statusReady: 'Ready to speak',
      statusSpeaking: 'Speaking live via browser voice engine',
      statusPaused: 'Playback paused',
      statusUnsupported: 'Speech synthesis is not available in this browser.',
      presets: {
        narrator: 'Studio Narrator',
        energetic: 'Energetic Reel',
        calm: 'Calm Documentary',
        trailer: 'Deep Trailer',
      },
      charCount: 'Characters',
      estDuration: 'Est. Length',
      freeNote: 'Runs 100% locally via Web Speech API — no cloud credits required.',
    },
    projects: {
      title: 'Projects & History',
      subtitle: 'Inspect, preview, duplicate, or manage your saved drafts and studio sample projects.',
      searchPlaceholder: 'Search projects by title or prompt...',
      filters: {
        all: 'All',
        textToVideo: 'Text to Video',
        imageToVideo: 'Image to Video',
        story: 'Stories',
        voice: 'Voice',
      },
      sortNewest: 'Newest',
      sortName: 'Name A–Z',
      previewBtn: 'Preview',
      openStudioBtn: 'Open in Studio',
      duplicateBtn: 'Duplicate',
      deleteBtn: 'Delete',
      sampleLabel: 'Sample Demo',
      demoLabel: 'Demo Draft',
      emptyTitle: 'No matching projects found',
      emptyDesc: 'Try clearing your search filter or create a new demo video, story, or voice draft.',
      emptyAction: 'Create First Video',
      historyHeading: 'Activity History',
      clearHistoryBtn: 'Clear History',
      restoreSamplesBtn: 'Restore Sample Demos',
      noHistoryText: 'No studio activity recorded yet. Generate a preview, story, or voice draft to log history.',
      confirmDelete: 'Delete this project?',
      cancel: 'Cancel',
      confirm: 'Delete',
    },
    settings: {
      title: 'Settings',
      subtitle: 'Customize language, default video frame preferences, motion comfort, and local storage.',
      languageHeading: 'App Language',
      languageDesc: 'Switch the entire VibeCut AI interface instantly between English and Telugu.',
      englishLabel: 'English',
      englishSub: 'Default international studio interface',
      teluguLabel: 'తెలుగు (Telugu)',
      teluguSub: 'పూర్తి తెలుగు ఇంటర్‌ఫేస్ మరియు నమూనా ప్రాంప్ట్‌లు',
      defaultsHeading: 'Studio Defaults',
      defaultsDesc: 'Pre-selected preferences for new Text-to-Video and Image-to-Video sessions.',
      defaultAspect: 'Default Aspect Ratio',
      defaultDuration: 'Default Preview Duration',
      autoLoop: 'Auto-Loop Video Previews',
      autoLoopDesc: 'Automatically replay demo previews when the timeline reaches the end.',
      reducedMotion: 'Reduce UI Animations',
      reducedMotionDesc: 'Minimizes page transitions and motion effects for comfort or battery savings on mobile.',
      storageHeading: 'Local Storage & Backup',
      storageDesc: 'All projects and preferences are stored safely in your browser without requiring an account.',
      projectsStored: 'Saved Projects',
      historyStored: 'History Entries',
      exportJsonBtn: 'Export Backup (JSON)',
      restoreDemoBtn: 'Restore Sample Projects',
      clearDataBtn: 'Clear Saved Data',
      clearConfirmText: 'This resets custom projects and history on this device. Sample demos will be restored.',
      cancelBtn: 'Cancel',
      confirmClearBtn: 'Confirm Reset',
      aboutHeading: 'About VibeCut AI · Demo Edition',
      aboutItems: {
        freeToolsTitle: 'Real Free Browser Features',
        freeToolsDesc:
          'Interactive HTML5 Canvas motion player, client-side photo animation, live Web Speech voice playback, WebM clip recording (on supported browsers), and local project persistence.',
        demoToolsTitle: 'Clearly Labeled Demo Simulations',
        demoToolsDesc:
          'Text-to-Video generation and AI Story writing run locally using studio visuals and procedural templates so you can test full workflows with zero paid APIs or API keys.',
        privacyTitle: 'On-Device Privacy',
        privacyDesc:
          'Uploaded photos, prompts, stories, and settings stay inside your browser and are never uploaded to external paid servers.',
      },
      savedToast: 'Preferences updated',
    },
    player: {
      play: 'Play',
      pause: 'Pause',
      restart: 'Restart',
      exportWebm: 'Record WebM Clip',
      exporting: 'Recording Demo Clip...',
      exportUnsupported: 'WebM recording is not supported on this browser.',
      exportDone: 'Demo WebM clip downloaded',
      demoOverlay: 'DEMO PREVIEW · SIMULATED',
      fullscreen: 'Expand',
      closeFullscreen: 'Close',
    },
  },
  te: {
    brand: 'VibeCut AI',
    nav: {
      home: 'హోమ్',
      textToVideo: 'టెక్స్ట్ టు వీడియో',
      imageToVideo: 'ఇమేజ్ టు వీడియో',
      story: 'ఏఐ కథలు',
      voice: 'ఏఐ వాయిస్',
      projects: 'ప్రాజెక్టులు',
      settings: 'సెట్టింగ్‌లు',
      more: 'మరిన్ని',
      newVideo: 'కొత్త వీడియో',
      close: 'మూసివేయి',
    },
    demo: {
      studioLabel: 'ఉచిత డెమో స్టూడియో',
      simulatedShort: 'డెమో ప్రివ్యూ',
      simulatedNotice:
        'డెమో మోడ్ యాక్టివ్‌లో ఉంది — చెల్లింపు API లు లేదా API కీలు అవసరం లేదు. వీడియో ప్రివ్యూలు బ్రౌజర్‌లోనే యానిమేట్ చేయబడతాయి; ఏఐ వాయిస్ మీ పరికరంలోని స్పీచ్ ఇంజిన్‌ను ఉపయోగిస్తుంది.',
      videoDisclaimer:
        'డెమో ప్రివ్యూ (సిమ్యులేటెడ్): ఇది చెల్లింపు క్లౌడ్ AI వీడియో మోడల్ కాదు—స్టూడియో విజువల్స్‌తో రియల్-టైమ్ యానిమేటెడ్ స్టోరీబోర్డ్ ప్రివ్యూను చూపిస్తుంది.',
      imageDisclaimer:
        'డెమో మోషన్ ప్రివ్యూ: మీరు అప్‌లోడ్ చేసిన ఫోటోను మీ బ్రౌజర్‌లోనే కెమెరా మోషన్‌తో యానిమేట్ చేస్తుంది—ఎక్స్‌టర్నల్ సర్వర్ అవసరం లేదు.',
      storyDisclaimer:
        'డెమో స్టోరీ ఇంజిన్: API ఖర్చు లేకుండా మీ బ్రౌజర్‌లోనే శీర్షిక, కథ, దృశ్యాలు మరియు సంభాషణలను రూపొందిస్తుంది.',
      voiceDisclaimer:
        'ఉచిత బ్రౌజర్ స్పీచ్ ఇంజిన్: Android మరియు డెస్క్‌టాప్ బ్రౌజర్‌లలోని Web Speech Synthesis ద్వారా లైవ్ వాయిస్ ప్లే అవుతుంది. MP3 డౌన్‌లోడ్‌కు క్లౌడ్ TTS అవసరం.',
      notRealRender: 'సిమ్యులేటెడ్ ప్రివ్యూ · క్లౌడ్ రెండర్ కాదు',
    },
    home: {
      eyebrow: 'ఉచిత బ్రౌజర్ వీడియో & స్టోరీ స్టూడియో',
      heroTitle: 'సినిమాటిక్ డెమో ప్రివ్యూలు, కథలు మరియు వాయిస్‌ఓవర్‌లను ఒకే చోట రూపొందించండి.',
      heroSubtitle:
        'API కీలు లేకుండానే టెక్స్ట్ టు వీడియో మోషన్ బోర్డులు, ఫోటో యానిమేషన్లు, తెలుగు & ఇంగ్లీష్ కథలు మరియు లైవ్ బ్రౌజర్ వాయిస్‌లను పరీక్షించండి.',
      startTextToVideo: 'టెక్స్ట్ నుండి వీడియో',
      startImageToVideo: 'ఫోటోను యానిమేట్ చేయండి',
      featuredReelTitle: 'వర్షపు నగరం · ఫీచర్డ్ డెమో ప్రివ్యూ',
      featuredReelMeta: '16:9 · 10సె · సిమ్యులేటెడ్ మోషన్ కాన్వాస్',
      quickToolsHeading: 'క్రియేటర్ స్టూడియోలు',
      quickToolsSub: 'వెంటనే ప్రారంభించడానికి ఒక టూల్‌ను ఎంచుకోండి',
      recentProjectsHeading: 'ఇటీవలి & నమూనా ప్రాజెక్టులు',
      viewAllProjects: 'అన్ని ప్రాజెక్టులు చూడండి',
      tools: {
        textToVideoTitle: 'టెక్స్ట్ టు వీడియో',
        textToVideoDesc: 'ప్రాంప్ట్ నుండి కెమెరా మోషన్ మరియు సబ్‌టైటిల్స్‌తో డెమో ప్రివ్యూను తయారు చేయండి.',
        imageToVideoTitle: 'ఇమేజ్ టు వీడియో',
        imageToVideoDesc: 'మొబైల్ లేదా కంప్యూటర్ నుండి ఫోటోను అప్‌లోడ్ చేసి స్మూత్ మోషన్ ఎఫెక్ట్స్ జోడించండి.',
        storyTitle: 'ఏఐ కథల జనరేటర్',
        storyDesc: 'తెలుగు లేదా ఇంగ్లీష్‌లో శీర్షిక, కథ, దృశ్యాల వివరణ మరియు పాత్రల సంభాషణలను పొందండి.',
        voiceTitle: 'ఏఐ వాయిస్ స్టూడియో',
        voiceDesc: 'ఉచిత బ్రౌజర్ వాయిస్ ఇంజిన్‌తో పిచ్ మరియు వేగాన్ని మార్చి మీ స్క్రిప్ట్‌ను వినండి.',
      },
      stats: {
        savedProjects: 'సేవ్ చేసిన ప్రాజెక్టులు',
        demoTemplates: 'స్టూడియో దృశ్యాలు',
        voiceMode: 'వాయిస్ ఇంజిన్',
        voiceModeValue: 'బ్రౌజర్ నేటివ్',
        apiCost: 'అవసరమైన API కీలు',
        apiCostValue: 'లేవు (ఉచితం)',
      },
      openTool: 'స్టూడియో తెరవండి',
      transparencyTitle: 'డెమో మోడ్ పారదర్శకత',
      transparencyBody:
        'VibeCut AI Android మొబైల్ మరియు డెస్క్‌టాప్ బ్రౌజర్‌లలో ఉచితంగా పనిచేసేలా రూపొందించబడింది. వాయిస్ ప్లేబ్యాక్ మరియు ఫోటో మోషన్ WebM రికార్డింగ్ మీ పరికరంలోనే నడుస్తాయి; AI టెక్స్ట్-టు-వీడియో మరియు స్టోరీ జనరేటర్ స్థానిక డెమో సిమ్యులేషన్‌లుగా పనిచేస్తాయి.',
    },
    textToVideo: {
      title: 'టెక్స్ట్ టు వీడియో',
      subtitle: 'యానిమేటెడ్ డెమో మోషన్ ప్రివ్యూను రూపొందించడానికి దృశ్య వివరణను రాయండి.',
      promptLabel: 'దృశ్య ప్రాంప్ట్',
      promptPlaceholder:
        'మీ దృశ్యం, వెలుతురు మరియు వాతావరణాన్ని వివరించండి. ఉదా: వర్షం కురుస్తున్న రాత్రి నగర వీధిలో నీలిరంగు దీపాల ప్రతిబింబాలు...',
      starterPromptsLabel: 'నమూనా ప్రాంప్ట్‌ను ఎంచుకోండి',
      styleLabel: 'విజువల్ స్టైల్',
      aspectLabel: 'నిష్పత్తి (Aspect Ratio)',
      durationLabel: 'వ్యవధి',
      motionLabel: 'కెమెరా మోషన్',
      captionLabel: 'స్క్రీన్ సబ్‌టైటిల్',
      captionToggle: 'ప్రివ్యూలో ప్రాంప్ట్ క్యాప్షన్ చూపించు',
      generateBtn: 'డెమో ప్రివ్యూ రూపొందించు',
      generatingBtn: 'డెమో ప్రివ్యూ సిద్ధమవుతోంది...',
      saveBtn: 'ప్రాజెక్టులలో సేవ్ చేయి',
      savedBtn: 'ప్రాజెక్టులలో సేవ్ అయింది',
      previewHeading: 'వీడియో ప్రివ్యూ ప్రాంతం',
      emptyPreviewTitle: 'మీ డెమో మోషన్ ప్రివ్యూ ఇక్కడ కనిపిస్తుంది',
      emptyPreviewDesc:
        'ప్రాంప్ట్ నమోదు చేసి లేదా నమూనాను ఎంచుకుని, "డెమో ప్రివ్యూ రూపొందించు" పై నొక్కండి.',
      stages: [
        'దృశ్య పదాలను విశ్లేషిస్తోంది...',
        'సరిపోయే స్టూడియో ఫ్రేమ్‌ను ఎంచుకుంటోంది...',
        'కలర్ గ్రేడ్ మరియు కెమెరా మోషన్ జోడిస్తోంది...',
        'ఇంటరాక్టివ్ డెమో ప్రివ్యూను సిద్ధం చేస్తోంది...',
      ],
      styles: {
        cinematic: 'సినిమాటిక్',
        neonCity: 'నైట్ సిటీ',
        natureAerial: 'ప్రకృతి ఏరియల్',
        documentary: 'డాక్యుమెంటరీ',
        animeMood: 'స్టైలైజ్డ్ డస్క్',
      },
      motions: {
        zoomIn: 'స్లో జూమ్ ఇన్',
        zoomOut: 'జూమ్ అవుట్',
        panLeft: 'ఎడమకు ప్యాన్',
        panRight: 'కుడికి ప్యాన్',
        orbitDrift: 'స్మూత్ డ్రిఫ్ట్',
        static: 'స్థిర కెమెరా',
      },
    },
    imageToVideo: {
      title: 'ఇమేజ్ టు వీడియో',
      subtitle: 'మీ ఫోన్ లేదా కంప్యూటర్ నుండి ఫోటోను అప్‌లోడ్ చేసి స్మూత్ కెమెరా మోషన్‌తో యానిమేట్ చేయండి.',
      uploadTitle: 'ఫోటో అప్‌లోడ్ చేయండి',
      uploadDesc: 'Android గ్యాలరీ లేదా డెస్క్‌టాప్ నుండి JPG, PNG, WebP ఫైళ్లను ఎంచుకోవచ్చు.',
      uploadBtn: 'ఫోటో ఎంచుకోండి',
      changeImageBtn: 'ఫోటో మార్చండి',
      sampleImagesLabel: 'లేదా స్టూడియో నమూనా ఫోటోతో ప్రయత్నించండి',
      motionPresetLabel: 'కెమెరా మోషన్ ప్రీసెట్',
      speedLabel: 'మోషన్ వేగం',
      durationLabel: 'క్లిప్ వ్యవధి',
      aspectLabel: 'ఫ్రేమ్ నిష్పత్తి',
      overlayCaptionLabel: 'ఐచ్ఛిక శీర్షిక క్యాప్షన్',
      overlayCaptionPlaceholder: 'చిన్న శీర్షిక లేదా సబ్‌టైటిల్ జోడించండి...',
      generateBtn: 'డెమో మోషన్ ప్రివ్యూ చూడు',
      generatingBtn: 'మోషన్ ప్రివ్యూ సిద్ధమవుతోంది...',
      saveBtn: 'ప్రాజెక్ట్ సేవ్ చేయి',
      savedBtn: 'సేవ్ అయింది',
      previewHeading: 'యానిమేటెడ్ ప్రివ్యూ ప్రాంతం',
      emptyPreviewTitle: 'యానిమేట్ చేయడానికి ఫోటోను ఎంచుకోండి',
      emptyPreviewDesc:
        'మీ ఫోటో మీ బ్రౌజర్‌లోనే సురక్షితంగా ఉంటుంది. మోషన్ ప్రీసెట్ ఎంచుకుని ఉచితంగా ప్రివ్యూ చూడండి.',
      stages: [
        'ఫోటో పరిమాణాన్ని పరిశీలిస్తోంది...',
        'కెమెరా కీఫ్రేమ్‌లను లెక్కిస్తోంది...',
        'కాన్వాస్ మోషన్ ప్లేయర్‌ను సిద్ధం చేస్తోంది...',
      ],
    },
    story: {
      title: 'ఏఐ కథల జనరేటర్',
      subtitle: 'శీర్షిక, పూర్తి కథ, దృశ్యాల వివరణ మరియు పాత్రల సంభాషణలను తక్షణమే రూపొందించండి.',
      topicLabel: 'కథ ఆలోచన లేదా అంశం',
      topicPlaceholder:
        'ఉదా: వర్షాకాలం రాత్రి హైదరాబాద్ వీధుల్లో ఓ యువ సంగీతకారుడు వింతైన రాగాన్ని కనుగొంటాడు...',
      genreLabel: 'కథ శైలి (Genre)',
      toneLabel: 'భావోద్వేగం (Tone)',
      scenesLabel: 'దృశ్యాల సంఖ్య',
      outputLangLabel: 'స్క్రిప్ట్ భాష',
      generateBtn: 'డెమో కథను రూపొందించు',
      generatingBtn: 'కథ & సంభాషణలు రాయబడుతున్నాయి...',
      regenerateBtn: 'కొత్త వెర్షన్',
      saveBtn: 'స్క్రిప్ట్ సేవ్ చేయి',
      savedBtn: 'సేవ్ అయింది',
      copyBtn: 'అంతా కాపీ చేయి',
      copiedBtn: 'కాపీ అయింది',
      sendToVideoBtn: 'టెక్స్ట్ టు వీడియోలో వాడు',
      sendToVoiceBtn: 'ఏఐ వాయిస్‌లో విను',
      narrativeHeading: 'కథా సారాంశం',
      scenesHeading: 'దృశ్యాల విభజన',
      dialoguesHeading: 'పాత్రల సంభాషణలు',
      emptyTitle: 'మీ తదుపరి కథను రూపొందించడానికి సిద్ధం',
      emptyDesc:
        'ఏదైనా అంశాన్ని నమోదు చేసి తెలుగు లేదా ఇంగ్లీష్‌లో పూర్తి షార్ట్-ఫిల్మ్ కథ మరియు డైలాగ్‌లను పొందండి.',
      genres: {
        scifi: 'సైన్స్ ఫిక్షన్',
        drama: 'డ్రామా',
        mystery: 'మిస్టరీ',
        inspirational: 'స్ఫూర్తిదాయకం',
        folklore: 'జానపదం & సంస్కృతి',
      },
      tones: {
        cinematic: 'సినిమాటిక్',
        emotional: 'భావోద్వేగభరితం',
        suspenseful: 'సస్పెన్స్',
        uplifting: 'ఉత్సాహభరితం',
      },
    },
    voice: {
      title: 'ఏఐ వాయిస్ జనరేటర్',
      subtitle: 'మీ బ్రౌజర్‌లోని ఉచిత స్పీచ్ ఇంజిన్ ద్వారా కథనాలు మరియు సంభాషణలను వాయిస్‌గా వినండి.',
      scriptLabel: 'వాయిస్‌ఓవర్ స్క్రిప్ట్',
      scriptPlaceholder: 'వినడానికి ఇక్కడ మీ డైలాగ్ లేదా కథనాన్ని టైప్ చేయండి...',
      sampleScriptsLabel: 'నమూనా స్క్రిప్ట్ లోడ్ చేయండి',
      voiceSelectLabel: 'బ్రౌజర్ వాయిస్',
      noVoicesNotice: 'డిఫాల్ట్ పరికర వాయిస్ ఉపయోగించబడుతోంది. అదనపు తెలుగు/ఇంగ్లీష్ వాయిస్‌లు మీ ఫోన్ TTS సెట్టింగ్‌లపై ఆధారపడతాయి.',
      presetLabel: 'వాయిస్ శైలి',
      rateLabel: 'వేగం',
      pitchLabel: 'పిచ్',
      volumeLabel: 'వాల్యూమ్',
      playBtn: 'వాయిస్ ప్లే చేయి',
      pauseBtn: 'పాజ్',
      resumeBtn: 'కొనసాగించు',
      stopBtn: 'ఆపు',
      saveBtn: 'వాయిస్ డ్రాఫ్ట్ సేవ్ చేయి',
      savedBtn: 'సేవ్ అయింది',
      statusReady: 'ప్లే చేయడానికి సిద్ధం',
      statusSpeaking: 'బ్రౌజర్ వాయిస్ ఇంజిన్ ద్వారా ప్లే అవుతోంది',
      statusPaused: 'ప్లేబ్యాక్ ఆపివేయబడింది',
      statusUnsupported: 'ఈ బ్రౌజర్‌లో స్పీచ్ సింథసిస్ అందుబాటులో లేదు.',
      presets: {
        narrator: 'స్టూడియో వ్యాఖ్యాత',
        energetic: 'ఉత్సాహభరిత రీల్',
        calm: 'ప్రశాంత డాక్యుమెంటరీ',
        trailer: 'గంభీర ట్రైలర్',
      },
      charCount: 'అక్షరాలు',
      estDuration: 'అంచనా సమయం',
      freeNote: 'Web Speech API ద్వారా 100% ఉచితంగా మీ పరికరంలోనే పనిచేస్తుంది.',
    },
    projects: {
      title: 'ప్రాజెక్టులు & హిస్టరీ',
      subtitle: 'మీరు సేవ్ చేసిన డ్రాఫ్ట్‌లు మరియు నమూనా డెమో ప్రాజెక్టులను చూడండి మరియు నిర్వహించండి.',
      searchPlaceholder: 'శీర్షిక లేదా ప్రాంప్ట్ ద్వారా వెతకండి...',
      filters: {
        all: 'అన్నీ',
        textToVideo: 'టెక్స్ట్ టు వీడియో',
        imageToVideo: 'ఇమేజ్ టు వీడియో',
        story: 'కథలు',
        voice: 'వాయిస్',
      },
      sortNewest: 'తాజావి',
      sortName: 'పేరు క్రమం',
      previewBtn: 'ప్రివ్యూ',
      openStudioBtn: 'స్టూడియోలో తెరువు',
      duplicateBtn: 'నకలు చేయి',
      deleteBtn: 'తొలగించు',
      sampleLabel: 'నమూనా డెమో',
      demoLabel: 'డెమో డ్రాఫ్ట్',
      emptyTitle: 'సరిపోయే ప్రాజెక్టులు లేవు',
      emptyDesc: 'ఫిల్టర్‌ను మార్చండి లేదా కొత్త డెమో వీడియో, కథ లేదా వాయిస్ ప్రాజెక్ట్ రూపొందించండి.',
      emptyAction: 'మొదటి వీడియో రూపొందించు',
      historyHeading: 'యాక్టివిటీ హిస్టరీ',
      clearHistoryBtn: 'హిస్టరీ క్లియర్ చేయి',
      restoreSamplesBtn: 'నమూనా డెమోలు పునరుద్ధరించు',
      noHistoryText: 'ఇంకా ఎలాంటి స్టూడియో యాక్టివిటీ నమోదు కాలేదు.',
      confirmDelete: 'ఈ ప్రాజెక్ట్‌ను తొలగించాలా?',
      cancel: 'రద్దు',
      confirm: 'తొలగించు',
    },
    settings: {
      title: 'సెట్టింగ్‌లు',
      subtitle: 'భాష, డిఫాల్ట్ వీడియో ఫ్రేమ్, యానిమేషన్ సౌలభ్యం మరియు లోకల్ స్టోరేజ్‌ను నియంత్రించండి.',
      languageHeading: 'యాప్ భాష',
      languageDesc: 'VibeCut AI మొత్తం ఇంటర్‌ఫేస్‌ను తక్షణమే తెలుగు మరియు ఇంగ్లీష్ మధ్య మార్చండి.',
      englishLabel: 'English',
      englishSub: 'అంతర్జాతీయ స్టూడియో ఇంటర్‌ఫేస్',
      teluguLabel: 'తెలుగు (Telugu)',
      teluguSub: 'పూర్తి తెలుగు ఇంటర్‌ఫేస్ మరియు నమూనా ప్రాంప్ట్‌లు',
      defaultsHeading: 'స్టూడియో డిఫాల్ట్‌లు',
      defaultsDesc: 'కొత్త టెక్స్ట్ టు వీడియో మరియు ఇమేజ్ టు వీడియో సెషన్ల కోసం ప్రాధాన్యతలు.',
      defaultAspect: 'డిఫాల్ట్ నిష్పత్తి',
      defaultDuration: 'డిఫాల్ట్ ప్రివ్యూ వ్యవధి',
      autoLoop: 'వీడియో ప్రివ్యూ ఆటో-లూప్',
      autoLoopDesc: 'టైమ్‌లైన్ ముగిసినప్పుడు డెమో ప్రివ్యూ స్వయంచాలకంగా మళ్లీ ప్లే అవుతుంది.',
      reducedMotion: 'యానిమేషన్లను తగ్గించండి',
      reducedMotionDesc: 'మొబైల్‌లో బ్యాటరీ ఆదా మరియు సౌకర్యం కోసం UI యానిమేషన్లను తగ్గిస్తుంది.',
      storageHeading: 'లోకల్ స్టోరేజ్ & బ్యాకప్',
      storageDesc: 'ఖాతా అవసరం లేకుండానే మీ అన్ని ప్రాజెక్టులు మీ బ్రౌజర్‌లో సురక్షితంగా సేవ్ అవుతాయి.',
      projectsStored: 'సేవ్ చేసిన ప్రాజెక్టులు',
      historyStored: 'హిస్టరీ ఎంట్రీలు',
      exportJsonBtn: 'బ్యాకప్ ఎగుమతి (JSON)',
      restoreDemoBtn: 'నమూనా ప్రాజెక్టులు పునరుద్ధరించు',
      clearDataBtn: 'డేటా రీసెట్ చేయి',
      clearConfirmText: 'ఇది ఈ పరికరంలోని మీ కస్టమ్ ప్రాజెక్టులు మరియు హిస్టరీని తొలగిస్తుంది. నమూనా డెమోలు తిరిగి వస్తాయి.',
      cancelBtn: 'రద్దు',
      confirmClearBtn: 'రీసెట్ నిర్ధారించు',
      aboutHeading: 'VibeCut AI గురించి · డెమో ఎడిషన్',
      aboutItems: {
        freeToolsTitle: 'నిజమైన ఉచిత బ్రౌజర్ ఫీచర్లు',
        freeToolsDesc:
          'ఇంటరాక్టివ్ HTML5 కాన్వాస్ మోషన్ ప్లేయర్, ఫోటో యానిమేషన్, లైవ్ Web Speech వాయిస్ ప్లేబ్యాక్, WebM క్లిప్ రికార్డింగ్ మరియు లోకల్ ప్రాజెక్ట్ స్టోరేజ్.',
        demoToolsTitle: 'స్పష్టంగా గుర్తించబడిన డెమో సిమ్యులేషన్లు',
        demoToolsDesc:
          'API కీలు లేదా చెల్లింపులు లేకుండా పూర్తి వర్క్‌ఫ్లోను పరీక్షించడానికి టెక్స్ట్ టు వీడియో మరియు ఏఐ స్టోరీ స్థానిక డెమో సిమ్యులేషన్‌లుగా పనిచేస్తాయి.',
        privacyTitle: 'పరికరంలోనే గోప్యత',
        privacyDesc:
          'మీరు అప్‌లోడ్ చేసిన ఫోటోలు, ప్రాంప్ట్‌లు మరియు కథలు మీ బ్రౌజర్‌లోనే ఉంటాయి—ఎక్స్‌టర్నల్ సర్వర్‌లకు పంపబడవు.',
      },
      savedToast: 'సెట్టింగ్‌లు సేవ్ చేయబడ్డాయి',
    },
    player: {
      play: 'ప్లే',
      pause: 'పాజ్',
      restart: 'మళ్లీ ప్రారంభించు',
      exportWebm: 'WebM క్లిప్ రికార్డ్',
      exporting: 'డెమో క్లిప్ రికార్డ్ అవుతోంది...',
      exportUnsupported: 'ఈ బ్రౌజర్‌లో WebM రికార్డింగ్ అందుబాటులో లేదు.',
      exportDone: 'డెమో WebM క్లిప్ డౌన్‌లోడ్ అయింది',
      demoOverlay: 'డెమో ప్రివ్యూ · సిమ్యులేటెడ్',
      fullscreen: 'పెద్దది చేయి',
      closeFullscreen: 'మూసివేయి',
    },
  },
};
