import type { Language } from '../types';

export interface UIStrings {
  brand: string;
  tagline: string;
  nav: {
    home: string;
    dashboard: string;
    disasters: string;
    guides: string;
    assistant: string;
    simulator: string;
    contacts: string;
    quiz: string;
    settings: string;
    cover: string;
    openDashboard: string;
    menu: string;
    close: string;
  };
  landing: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    heroImageCaption: string;
    statsTitle: string;
    statsDisclaimer: string;
    stats: { value: string; label: string; context: string }[];
    categoriesTitle: string;
    categoriesSubtitle: string;
    learnMore: string;
    workflowTitle: string;
    workflowSubtitle: string;
    workflowSteps: { index: string; title: string; desc: string }[];
    footerNote: string;
    footerCredits: string;
    footerSafetyReminder: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    disclaimerBanner: string;
    scoreLabel: string;
    scoreUnit: string;
    scoreHint: string;
    scoreReady: string;
    scoreBuilding: string;
    scoreStart: string;
    checklistCompleted: string;
    quizBestLabel: string;
    scenariosDoneLabel: string;
    categoriesHeading: string;
    checklistHeading: string;
    checklistSubtitle: string;
    viewAllGuides: string;
    updatesHeading: string;
    updatesBadge: string;
    updates: { date: string; category: string; title: string; summary: string }[];
    quickAccessHeading: string;
  };
  disasters: {
    title: string;
    subtitle: string;
    tabs: {
      whatIs: string;
      warningSigns: string;
      before: string;
      during: string;
      after: string;
      mistakes: string;
    };
    keyReminderLabel: string;
    askAssistantCta: string;
    trySimulatorCta: string;
  };
  guides: {
    title: string;
    subtitle: string;
    preparednessHeading: string;
    kitHeading: string;
    resetChecklist: string;
    resetConfirm: string;
    familyPlanHeading: string;
    familyPlanSubtitle: string;
    evacuationHeading: string;
    evacuationSubtitle: string;
    emergencyBannerHeading: string;
    emergencyBannerNote: string;
    tapToCall: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    modeLive: string;
    modeDemo: string;
    modeChecking: string;
    disclaimer: string;
    placeholder: string;
    send: string;
    thinking: string;
    clearChat: string;
    suggestedHeading: string;
    suggestedQuestions: string[];
    welcomeMessage: string;
    demoNote: string;
    retry: string;
  };
  simulator: {
    title: string;
    subtitle: string;
    fictionalBanner: string;
    chooseScenario: string;
    startScenario: string;
    stepOf: string;
    scoreLabel: string;
    nextStep: string;
    viewResults: string;
    restart: string;
    backToScenarios: string;
    completeHeading: string;
    outcomeSafe: string;
    outcomePartial: string;
    outcomeRisky: string;
    completedLabel: string;
  };
  contacts: {
    title: string;
    subtitle: string;
    indiaHeading: string;
    indiaSubnote: string;
    notDispatchWarning: string;
    callNow: string;
    remindersHeading: string;
    authorityHeading: string;
    authorityBody: string;
  };
  quiz: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterBeginner: string;
    filterIntermediate: string;
    questionOf: string;
    score: string;
    next: string;
    finish: string;
    restart: string;
    resultsHeading: string;
    bestScore: string;
    correctLabel: string;
    incorrectLabel: string;
    explanationHeading: string;
    beginnerLabel: string;
    intermediateLabel: string;
  };
  settings: {
    title: string;
    subtitle: string;
    appearanceHeading: string;
    appearanceDesc: string;
    darkMode: string;
    lightMode: string;
    languageHeading: string;
    languageDesc: string;
    english: string;
    hindi: string;
    textSizeHeading: string;
    textSizeDesc: string;
    sizeCompact: string;
    sizeDefault: string;
    sizeLarge: string;
    accessibilityHeading: string;
    accessibilityPoints: string[];
    dataHeading: string;
    dataDesc: string;
    resetAllData: string;
    dataClearedMessage: string;
  };
  common: {
    essential: string;
    recommended: string;
    sampleDataTag: string;
    educationalOnly: string;
  };
}

export const STRINGS: Record<Language, UIStrings> = {
  en: {
    brand: 'RescueX AI',
    tagline: 'Prepare. Respond. Recover.',
    nav: {
      home: 'Home',
      dashboard: 'Dashboard',
      disasters: 'Disasters',
      guides: 'Safety Guide',
      assistant: 'AI Assistant',
      simulator: 'Simulator',
      contacts: 'Contacts',
      quiz: 'Quiz',
      settings: 'Settings',
      cover: 'Cover Page',
      openDashboard: 'Explore Dashboard',
      menu: 'Menu',
      close: 'Close',
    },
    landing: {
      eyebrow: 'Educational Disaster Preparedness Platform',
      headline: 'Smarter Preparedness. Safer Tomorrow.',
      subtitle:
        'RescueX AI helps students, families, and communities understand natural hazards, build practical emergency checklists, practice safe decisions, and learn recognized public safety steps.',
      primaryCta: 'Explore Dashboard',
      secondaryCta: 'Learn Emergency Safety',
      heroImageCaption:
        'Conceptual visualization for educational planning only — RescueX AI does not display live hazard telemetry or dispatch responders.',
      statsTitle: 'Illustrative Preparedness Snapshot',
      statsDisclaimer:
        'Sample figures shown for educational demonstration only, representing platform content and practice benchmarks.',
      stats: [
        { value: '6', label: 'Hazard Guides', context: 'Earthquake, flood, cyclone, landslide, wildfire, heatwave' },
        { value: '16', label: 'Checklist Items', context: 'Practical home readiness and emergency kit actions' },
        { value: '4', label: 'Practice Scenarios', context: 'Fictional decision-making drills with feedback' },
        { value: '10', label: 'Safety Questions', context: 'Beginner and intermediate knowledge checks' },
      ],
      categoriesTitle: 'Featured Disaster Categories',
      categoriesSubtitle:
        'Explore scientifically grounded warning signs, prevention checklists, during-event actions, and recovery precautions.',
      learnMore: 'Open Guide',
      workflowTitle: 'How RescueX AI Builds Readiness',
      workflowSubtitle: 'Three focused learning pillars designed for clarity under pressure.',
      workflowSteps: [
        {
          index: '01.',
          title: 'Understand Hazards Before They Strike',
          desc: 'Read structured guides covering warning signs, preparation measures, safe responses, and common mistakes to avoid.',
        },
        {
          index: '02.',
          title: 'Practice Decisions Safely',
          desc: 'Step through fictional earthquake, flood, cyclone, and fire situations to learn why specific choices reduce risk.',
        },
        {
          index: '03.',
          title: 'Track Family Readiness',
          desc: 'Complete your persistent preparedness and emergency kit checklists saved locally in your browser.',
        },
      ],
      footerNote:
        'RescueX AI is an educational school project created to promote public safety awareness. Always follow official local authorities and emergency services during real incidents.',
      footerCredits: 'RescueX AI Educational Project · Prepare. Respond. Recover.',
      footerSafetyReminder: 'India Emergency Helpline: 112 · Fire: 101 · Ambulance: 108',
    },
    dashboard: {
      title: 'Preparedness Command Center',
      subtitle: 'Track your learning progress, complete essential safety checklists, and access bilingual emergency guides.',
      disclaimerBanner:
        'Educational Overview: All checklist scores, updates, and drills below are local learning tools and sample educational references—not live disaster monitoring data.',
      scoreLabel: 'Preparedness Score',
      scoreUnit: 'of 100',
      scoreHint: 'Calculated directly from your completed checklist items saved on this device.',
      scoreReady: 'Strong readiness baseline',
      scoreBuilding: 'Making steady progress',
      scoreStart: 'Start checking off items below',
      checklistCompleted: 'Checklist Items Done',
      quizBestLabel: 'Best Quiz Score',
      scenariosDoneLabel: 'Scenarios Completed',
      categoriesHeading: 'Disaster Awareness Library',
      checklistHeading: 'Emergency Preparedness Checklist',
      checklistSubtitle: 'Toggle items as you prepare them. Changes save automatically in local storage.',
      viewAllGuides: 'Full Safety Guide',
      updatesHeading: 'Recent Educational Safety Notes',
      updatesBadge: 'Sample Educational Briefs',
      updates: [
        {
          date: 'Reference Note',
          category: 'Monsoon Readiness',
          title: 'Review household drainage and high-ground routes',
          summary:
            'Keep emergency documents inside sealed waterproof pouches and identify at least two routes away from low-lying streets before heavy rainfall seasons.',
        },
        {
          date: 'Reference Note',
          category: 'Heat Safety',
          title: 'Plan hydration and shade schedules during peak afternoon hours',
          summary:
            'Recognize early symptoms of heat exhaustion—heavy sweating, dizziness, and nausea—and shift outdoor exercise to early morning or evening.',
        },
        {
          date: 'Reference Note',
          category: 'Home Safety',
          title: 'Test flashlights and verify contact cards quarterly',
          summary:
            'Replace weak batteries, refresh stored drinking water, and review your family meeting point with every household member including children.',
        },
      ],
      quickAccessHeading: 'Quick Access Tools',
    },
    disasters: {
      title: 'Disaster Information Center',
      subtitle: 'Recognized, scientifically sound educational safety guidance across six major natural hazards.',
      tabs: {
        whatIs: 'Overview',
        warningSigns: 'Warning Signs',
        before: 'Before',
        during: 'During',
        after: 'Recovery',
        mistakes: 'Avoid',
      },
      keyReminderLabel: 'Core Safety Principle',
      askAssistantCta: 'Ask AI About This',
      trySimulatorCta: 'Practice in Simulator',
    },
    guides: {
      title: 'Emergency Safety Guide',
      subtitle: 'Actionable checklists, communication planning, evacuation rules, and emergency contact details.',
      preparednessHeading: 'Home Preparedness Checklist',
      kitHeading: 'Basic Emergency Kit Checklist',
      resetChecklist: 'Reset Checklist',
      resetConfirm: 'Checklist cleared. You can start fresh anytime.',
      familyPlanHeading: 'Family Emergency Communication Plan',
      familyPlanSubtitle: 'Agree on these four details before an emergency disrupts mobile networks or travel.',
      evacuationHeading: 'Safe Evacuation Principles',
      evacuationSubtitle: 'Follow these core rules whenever official authorities advise moving to safer ground.',
      emergencyBannerHeading: 'Emergency Numbers (India)',
      emergencyBannerNote:
        'Availability can vary by region. Follow instructions from local authorities and rescue personnel. RescueX AI does not place calls automatically—tapping opens your device phone app.',
      tapToCall: 'Call',
    },
    assistant: {
      title: 'RescueX AI Assistant',
      subtitle: 'Ask educational questions about hazard science, emergency kits, warning signs, and preparedness steps.',
      modeLive: 'Connected to AI Server',
      modeDemo: 'Local Educational Demo Mode',
      modeChecking: 'Checking assistant mode',
      disclaimer:
        'Important Notice: AI responses are strictly for education and preparedness awareness. They are not a substitute for official alerts, medical advice, or emergency services (call 112 in India during an emergency).',
      placeholder: 'Ask a safety or preparedness question...',
      send: 'Send',
      thinking: 'Preparing guidance...',
      clearChat: 'Clear Chat',
      suggestedHeading: 'Suggested Questions',
      suggestedQuestions: [
        'What should I pack in a 72-hour emergency kit?',
        'What are the safest steps during an earthquake indoors?',
        'How can my family prepare for heavy monsoon flooding?',
        'What should I do if a cyclone warning is issued?',
        'How do I recognize heat exhaustion versus heatstroke?',
        'Why should I avoid elevators during a fire or earthquake?',
      ],
      welcomeMessage:
        'Welcome to the RescueX AI educational assistant. Ask me how to prepare for earthquakes, floods, cyclones, landslides, wildfires, heatwaves, or how to assemble an emergency kit.',
      demoNote:
        'Gemini API is not currently configured on this server, so RescueX AI is answering using its built-in educational FAQ guide (Demo Mode).',
      retry: 'Try Again',
    },
    simulator: {
      title: 'Disaster Preparedness Simulator',
      subtitle: 'Practice safety decisions across fictional educational scenarios with immediate explanations.',
      fictionalBanner:
        'Fictional Educational Simulation: All situations below are practice drills for learning. RescueX AI does not detect disasters or simulate real emergency dispatch.',
      chooseScenario: 'Select a Practice Scenario',
      startScenario: 'Start Scenario',
      stepOf: 'Decision',
      scoreLabel: 'Scenario Score',
      nextStep: 'Next Decision',
      viewResults: 'View Summary',
      restart: 'Replay Scenario',
      backToScenarios: 'All Scenarios',
      completeHeading: 'Simulation Complete',
      outcomeSafe: 'Recommended Safe Choice',
      outcomePartial: 'Partially Safe — Can Improve',
      outcomeRisky: 'High Risk Choice',
      completedLabel: 'Completed',
    },
    contacts: {
      title: 'Emergency Contact Center',
      subtitle: 'Verified national helpline numbers for India along with essential caller safety guidelines.',
      indiaHeading: 'National Emergency Helplines (India)',
      indiaSubnote:
        'Service coverage and local dispatch numbers can vary by state and district. Always confirm local disaster helpline numbers posted by your district administration.',
      notDispatchWarning:
        'Important: RescueX AI is an educational platform only. It never contacts emergency services, tracks your location, or dispatches responders on your behalf. Clicking a number opens your device dialer directly.',
      callNow: 'Dial Number',
      remindersHeading: 'When Calling Emergency Services',
      authorityHeading: 'Following Official Local Authorities',
      authorityBody:
        'During severe weather or structural hazards, prioritize updates from official agencies such as the National Disaster Management Authority (NDMA), State Disaster Management Authorities (SDMAs), India Meteorological Department (IMD), and local police or municipal advisories. Avoid forwarding unverified rumors on social media.',
    },
    quiz: {
      title: 'Quiz & Knowledge Center',
      subtitle: 'Test your disaster preparedness knowledge across 10 beginner and intermediate questions.',
      filterAll: 'All (10)',
      filterBeginner: 'Beginner (5)',
      filterIntermediate: 'Intermediate (5)',
      questionOf: 'Question',
      score: 'Score',
      next: 'Next Question',
      finish: 'See Results',
      restart: 'Restart Quiz',
      resultsHeading: 'Quiz Results',
      bestScore: 'Saved Best Score',
      correctLabel: 'Correct',
      incorrectLabel: 'Incorrect',
      explanationHeading: 'Why this matters',
      beginnerLabel: 'Beginner',
      intermediateLabel: 'Intermediate',
    },
    settings: {
      title: 'Settings & Accessibility',
      subtitle: 'Customize display theme, language, text size, and locally stored learning progress.',
      appearanceHeading: 'Display Theme',
      appearanceDesc: 'Switch between the dark command center theme and a high-contrast light reading theme.',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      languageHeading: 'Interface Language',
      languageDesc: 'Switch all navigation, educational guides, quizzes, and checklists between English and Hindi.',
      english: 'English',
      hindi: 'हिन्दी (Hindi)',
      textSizeHeading: 'Text Size',
      textSizeDesc: 'Adjust base typography scale for comfortable reading on desktop, projector, or mobile.',
      sizeCompact: 'Compact',
      sizeDefault: 'Standard',
      sizeLarge: 'Large',
      accessibilityHeading: 'Accessibility Features Built In',
      accessibilityPoints: [
        'WCAG-aware contrast across both dark and light themes.',
        'Dual-coded status indicators pairing text labels with color and icons.',
        'Full keyboard navigation with visible focus outlines.',
        'Automatic support for reduced-motion system preferences.',
      ],
      dataHeading: 'Local Progress Storage',
      dataDesc:
        'Checklist progress, quiz best scores, and completed scenarios are stored privately inside this browser using localStorage.',
      resetAllData: 'Clear Saved Progress',
      dataClearedMessage: 'All locally saved checklist, quiz, and simulator progress has been reset.',
    },
    common: {
      essential: 'Essential',
      recommended: 'Recommended',
      sampleDataTag: 'Illustrative sample data',
      educationalOnly: 'Educational only',
    },
  },
  hi: {
    brand: 'RescueX AI',
    tagline: 'तैयारी। प्रतिक्रिया। पुनर्वास।',
    nav: {
      home: 'होम',
      dashboard: 'डैशबोर्ड',
      disasters: 'आपदाएं',
      guides: 'सुरक्षा गाइड',
      assistant: 'AI सहायक',
      simulator: 'सिम्युलेटर',
      contacts: 'संपर्क',
      quiz: 'क्विज़',
      settings: 'सेटिंग्स',
      cover: 'कवर पेज',
      openDashboard: 'डैशबोर्ड खोलें',
      menu: 'मेनू',
      close: 'बंद करें',
    },
    landing: {
      eyebrow: 'शैक्षिक आपदा तैयारी मंच',
      headline: 'समझदार तैयारी। सुरक्षित कल।',
      subtitle:
        'RescueX AI छात्रों, परिवारों और समुदायों को प्राकृतिक आपदाओं को समझने, आपातकालीन चेकलिस्ट बनाने, सुरक्षित निर्णय का अभ्यास करने और मान्यता प्राप्त सुरक्षा उपाय सीखने में मदद करता है।',
      primaryCta: 'डैशबोर्ड देखें',
      secondaryCta: 'आपातकालीन सुरक्षा सीखें',
      heroImageCaption:
        'शैक्षिक योजना के लिए वैचारिक दृश्य — RescueX AI वास्तविक समय की आपदा चेतावनी या आपातकालीन सेवा संचालन नहीं करता है।',
      statsTitle: 'उदाहरणात्मक तैयारी झलक',
      statsDisclaimer:
        'ये संख्याएं केवल शैक्षिक प्रदर्शन के लिए हैं और इस मंच की सामग्री व अभ्यास मॉड्यूल को दर्शाती हैं।',
      stats: [
        { value: '6', label: 'आपदा मार्गदर्शिकाएं', context: 'भूकंप, बाढ़, चक्रवात, भूस्खलन, वनाग्नि, लू' },
        { value: '16', label: 'चेकलिस्ट बिंदु', context: 'घरेलू तैयारी और आपातकालीन किट के व्यावहारिक कदम' },
        { value: '4', label: 'अभ्यास परिदृश्य', context: 'व्याख्या सहित काल्पनिक निर्णय अभ्यास' },
        { value: '10', label: 'सुरक्षा प्रश्न', context: 'शुरुआती और मध्यम स्तर का ज्ञान परीक्षण' },
      ],
      categoriesTitle: 'प्रमुख आपदा श्रेणियां',
      categoriesSubtitle:
        'चेतावनी के संकेत, तैयारी के उपाय, आपदा के दौरान सुरक्षित कदम और बाद की सावधानियां पढ़ें।',
      learnMore: 'गाइड खोलें',
      workflowTitle: 'RescueX AI तैयारी कैसे बढ़ाता है',
      workflowSubtitle: 'स्पष्टता और सुरक्षा अभ्यास के लिए तीन मुख्य शैक्षिक स्तंभ।',
      workflowSteps: [
        {
          index: '01.',
          title: 'आपदा आने से पहले उसे समझें',
          desc: 'चेतावनी के संकेतों, पूर्व तैयारी, सुरक्षित प्रतिक्रिया और सामान्य गलतियों पर आधारित सरल मार्गदर्शिकाएं पढ़ें।',
        },
        {
          index: '02.',
          title: 'सुरक्षित रूप से निर्णय का अभ्यास करें',
          desc: 'भूकंप, बाढ़, चक्रवात और आग की काल्पनिक स्थितियों में सही विकल्प चुनें और उनका कारण समझें।',
        },
        {
          index: '03.',
          title: 'परिवार की तैयारी ट्रैक करें',
          desc: 'अपने ब्राउज़र में सहेजी जाने वाली तैयारी और आपातकालीन किट चेकलिस्ट पूरी करें।',
        },
      ],
      footerNote:
        'RescueX AI जन सुरक्षा जागरूकता के लिए बनाया गया एक शैक्षिक परियोजना मंच है। वास्तविक आपदा के समय हमेशा स्थानीय प्रशासन और आपातकालीन सेवाओं के निर्देश मानें।',
      footerCredits: 'RescueX AI शैक्षिक परियोजना · तैयारी। प्रतिक्रिया। पुनर्वास।',
      footerSafetyReminder: 'भारत आपातकालीन हेल्पलाइन: 112 · अग्निशमन: 101 · एम्बुलेंस: 108',
    },
    dashboard: {
      title: 'तैयारी नियंत्रण केंद्र',
      subtitle: 'अपनी सीखने की प्रगति देखें, सुरक्षा चेकलिस्ट पूरी करें और द्विभाषी गाइड खोलें।',
      disclaimerBanner:
        'शैक्षिक विवरण: नीचे दिखाए गए स्कोर, अपडेट और अभ्यास केवल स्थानीय सीखने के साधन हैं — यह लाइव आपदा निगरानी डेटा नहीं है।',
      scoreLabel: 'तैयारी स्कोर',
      scoreUnit: 'में से 100',
      scoreHint: 'आपके इस डिवाइस पर पूरी की गई चेकलिस्ट के आधार पर गणना की गई।',
      scoreReady: 'मजबूत तैयारी स्तर',
      scoreBuilding: 'लगातार प्रगति हो रही है',
      scoreStart: 'नीचे दिए गए बिंदुओं से शुरुआत करें',
      checklistCompleted: 'पूर्ण चेकलिस्ट बिंदु',
      quizBestLabel: 'सर्वश्रेष्ठ क्विज़ स्कोर',
      scenariosDoneLabel: 'पूर्ण अभ्यास परिदृश्य',
      categoriesHeading: 'आपदा जागरूकता पुस्तकालय',
      checklistHeading: 'आपातकालीन तैयारी चेकलिस्ट',
      checklistSubtitle: 'जैसे-जैसे तैयारी पूरी हो, बिंदुओं को चिह्नित करें। यह अपने आप सहेजा जाता है।',
      viewAllGuides: 'पूरी सुरक्षा गाइड',
      updatesHeading: 'हालिया शैक्षिक सुरक्षा नोट्स',
      updatesBadge: 'उदाहरणात्मक शैक्षिक संदेश',
      updates: [
        {
          date: 'संदर्भ नोट',
          category: 'मानसून तैयारी',
          title: 'घर की जल निकासी और ऊंचे रास्तों की जांच करें',
          summary:
            'जरूरी दस्तावेज वाटरप्रूफ पाउच में रखें और भारी बारिश से पहले निचली सड़कों से बचने के लिए दो सुरक्षित रास्ते तय करें।',
        },
        {
          date: 'संदर्भ नोट',
          category: 'लू से सुरक्षा',
          title: 'दोपहर की तेज धूप में पानी और छाया की योजना बनाएं',
          summary:
            'हीट एग्जॉशन के शुरुआती लक्षण—अधिक पसीना, चक्कर और मतली—को पहचानें और बाहरी गतिविधियां सुबह या शाम करें।',
        },
        {
          date: 'संदर्भ नोट',
          category: 'घरेलू सुरक्षा',
          title: 'टॉर्च और आपातकालीन संपर्क कार्ड हर तिमाही जांचें',
          summary:
            'पुरानी बैटरियां बदलें, पीने का पानी ताजा करें और बच्चों सहित पूरे परिवार को मिलने का स्थान याद दिलाएं।',
        },
      ],
      quickAccessHeading: 'त्वरित उपयोग उपकरण',
    },
    disasters: {
      title: 'आपदा सूचना केंद्र',
      subtitle: 'छह प्रमुख प्राकृतिक आपदाओं के लिए वैज्ञानिक और व्यावहारिक सुरक्षा मार्गदर्शन।',
      tabs: {
        whatIs: 'परिचय',
        warningSigns: 'चेतावनी संकेत',
        before: 'पहले',
        during: 'दौरान',
        after: 'पुनर्वास',
        mistakes: 'क्या न करें',
      },
      keyReminderLabel: 'मुख्य सुरक्षा सिद्धांत',
      askAssistantCta: 'AI से पूछें',
      trySimulatorCta: 'सिम्युलेटर में अभ्यास करें',
    },
    guides: {
      title: 'आपातकालीन सुरक्षा गाइड',
      subtitle: 'व्यावहारिक चेकलिस्ट, परिवार संवाद योजना, निकासी सिद्धांत और आपातकालीन संपर्क।',
      preparednessHeading: 'घरेलू तैयारी चेकलिस्ट',
      kitHeading: 'बुनियादी आपातकालीन किट चेकलिस्ट',
      resetChecklist: 'चेकलिस्ट रीसेट करें',
      resetConfirm: 'चेकलिस्ट साफ कर दी गई है। आप फिर से शुरुआत कर सकते हैं।',
      familyPlanHeading: 'पारिवारिक आपातकालीन संवाद योजना',
      familyPlanSubtitle: 'किसी आपात स्थिति में नेटवर्क बाधित होने से पहले ये चार बातें तय करें।',
      evacuationHeading: 'सुरक्षित निकासी के सिद्धांत',
      evacuationSubtitle: 'जब प्रशासन सुरक्षित स्थान पर जाने की सलाह दे, तो इन नियमों का पालन करें।',
      emergencyBannerHeading: 'आपातकालीन नंबर (भारत)',
      emergencyBannerNote:
        'सेवा की उपलब्धता स्थान के अनुसार अलग हो सकती है। स्थानीय प्रशासन के निर्देश मानें। RescueX AI स्वतः कॉल नहीं करता—नंबर पर टैप करने से आपके फोन का डायलर खुलता है।',
      tapToCall: 'कॉल करें',
    },
    assistant: {
      title: 'RescueX AI सहायक',
      subtitle: 'आपदा विज्ञान, आपातकालीन किट, चेतावनी संकेतों और तैयारी के बारे में सवाल पूछें।',
      modeLive: 'AI सर्वर से जुड़ा है',
      modeDemo: 'स्थानीय शैक्षिक डेमो मोड',
      modeChecking: 'सहायक स्थिति जांच रहे हैं',
      disclaimer:
        'महत्वपूर्ण सूचना: AI उत्तर केवल शिक्षा और जागरूकता के लिए हैं। ये आधिकारिक चेतावनियों, चिकित्सा सलाह या आपातकालीन सेवाओं (भारत में 112 पर कॉल करें) का विकल्प नहीं हैं।',
      placeholder: 'सुरक्षा या तैयारी से जुड़ा प्रश्न पूछें...',
      send: 'भेजें',
      thinking: 'जानकारी तैयार की जा रही है...',
      clearChat: 'चैट साफ करें',
      suggestedHeading: 'सुझाए गए प्रश्न',
      suggestedQuestions: [
        '72 घंटे की आपातकालीन किट में क्या रखना चाहिए?',
        'घर के अंदर भूकंप आने पर सबसे सुरक्षित कदम क्या हैं?',
        'भारी मानसून और बाढ़ के लिए परिवार कैसे तैयार रहे?',
        'चक्रवात की चेतावनी मिलने पर क्या करना चाहिए?',
        'हीट एग्जॉशन और हीटस्ट्रोक में क्या अंतर है?',
        'आग या भूकंप के दौरान लिफ्ट का उपयोग क्यों नहीं करना चाहिए?',
      ],
      welcomeMessage:
        'RescueX AI शैक्षिक सहायक में आपका स्वागत है। आप भूकंप, बाढ़, चक्रवात, भूस्खलन, वनाग्नि, लू या आपातकालीन किट से जुड़े सवाल पूछ सकते हैं।',
      demoNote:
        'इस सर्वर पर अभी Gemini API कुंजी सेट नहीं है, इसलिए RescueX AI अपने अंतर्निर्मित शैक्षिक FAQ मोड (डेमो मोड) से उत्तर दे रहा है।',
      retry: 'पुनः प्रयास करें',
    },
    simulator: {
      title: 'आपदा तैयारी सिम्युलेटर',
      subtitle: 'तुरंत व्याख्या के साथ काल्पनिक शैक्षिक परिदृश्यों में सुरक्षित निर्णय का अभ्यास करें।',
      fictionalBanner:
        'काल्पनिक शैक्षिक अभ्यास: नीचे दी गई सभी स्थितियां सीखने के लिए बनाई गई हैं। RescueX AI वास्तविक आपदा का पता नहीं लगाता या डिस्पैच नहीं करता।',
      chooseScenario: 'अभ्यास परिदृश्य चुनें',
      startScenario: 'अभ्यास शुरू करें',
      stepOf: 'निर्णय',
      scoreLabel: 'परिदृश्य स्कोर',
      nextStep: 'अगला निर्णय',
      viewResults: 'परिणाम देखें',
      restart: 'फिर से खेलें',
      backToScenarios: 'सभी परिदृश्य',
      completeHeading: 'अभ्यास पूरा हुआ',
      outcomeSafe: 'सुरक्षित और अनुशंसित विकल्प',
      outcomePartial: 'आंशिक रूप से सुरक्षित — सुधार संभव',
      outcomeRisky: 'उच्च जोखिम वाला विकल्प',
      completedLabel: 'पूर्ण',
    },
    contacts: {
      title: 'आपातकालीन संपर्क केंद्र',
      subtitle: 'भारत के प्रमुख राष्ट्रीय हेल्पलाइन नंबर और कॉल करते समय ध्यान रखने योग्य बातें।',
      indiaHeading: 'राष्ट्रीय आपातकालीन हेल्पलाइन (भारत)',
      indiaSubnote:
        'क्षेत्र और राज्य के अनुसार स्थानीय हेल्पलाइन नंबर अलग हो सकते हैं। कृपया अपने जिला प्रशासन द्वारा जारी स्थानीय नंबर भी लिखकर रखें।',
      notDispatchWarning:
        'महत्वपूर्ण: RescueX AI केवल एक शैक्षिक मंच है। यह आपकी ओर से किसी आपातकालीन सेवा को कॉल या संदेश नहीं भेजता। नंबर दबाने पर आपके डिवाइस का फोन डायलर खुलेगा।',
      callNow: 'डायल करें',
      remindersHeading: 'आपातकालीन कॉल करते समय',
      authorityHeading: 'स्थानीय प्रशासन के निर्देशों का पालन',
      authorityBody:
        'गंभीर मौसम या आपदा के दौरान राष्ट्रीय आपदा प्रबंधन प्राधिकरण (NDMA), राज्य आपदा प्रबंधन प्राधिकरण (SDMA), भारत मौसम विज्ञान विभाग (IMD) और स्थानीय प्रशासन की आधिकारिक सूचनाओं पर ही भरोसा करें। सोशल मीडिया पर अफवाहें न फैलाएं।',
    },
    quiz: {
      title: 'क्विज़ और ज्ञान केंद्र',
      subtitle: 'शुरुआती और मध्यम स्तर के 10 प्रश्नों के साथ अपनी आपदा सुरक्षा समझ जांचें।',
      filterAll: 'सभी (10)',
      filterBeginner: 'शुरुआती (5)',
      filterIntermediate: 'मध्यम (5)',
      questionOf: 'प्रश्न',
      score: 'स्कोर',
      next: 'अगला प्रश्न',
      finish: 'परिणाम देखें',
      restart: 'क्विज़ पुनः शुरू करें',
      resultsHeading: 'क्विज़ परिणाम',
      bestScore: 'सहेजा गया सर्वश्रेष्ठ स्कोर',
      correctLabel: 'सही',
      incorrectLabel: 'गलत',
      explanationHeading: 'यह क्यों महत्वपूर्ण है',
      beginnerLabel: 'शुरुआती',
      intermediateLabel: 'मध्यम',
    },
    settings: {
      title: 'सेटिंग्स और सुगमता',
      subtitle: 'थीम, भाषा, टेक्स्ट आकार और स्थानीय रूप से सहेजी गई प्रगति को बदलें।',
      appearanceHeading: 'प्रदर्शन थीम',
      appearanceDesc: 'डार्क कमांड सेंटर थीम और उज्ज्वल लाइट रीडिंग थीम के बीच स्विच करें।',
      darkMode: 'डार्क मोड',
      lightMode: 'लाइट मोड',
      languageHeading: 'इंटरफ़ेस भाषा',
      languageDesc: 'सभी मेनू, सुरक्षा गाइड, क्विज़ और चेकलिस्ट को अंग्रेज़ी या हिन्दी में बदलें।',
      english: 'English',
      hindi: 'हिन्दी (Hindi)',
      textSizeHeading: 'टेक्स्ट आकार',
      textSizeDesc: 'मोबाइल, डेस्कटॉप या प्रोजेक्टर के अनुसार पढ़ने योग्य आकार चुनें।',
      sizeCompact: 'छोटा',
      sizeDefault: 'सामान्य',
      sizeLarge: 'बड़ा',
      accessibilityHeading: 'शामिल सुगमता सुविधाएं',
      accessibilityPoints: [
        'डार्क और लाइट दोनों थीम में स्पष्ट पठनीय कंट्रास्ट।',
        'रंग के साथ-साथ टेक्स्ट लेबल और आइकन द्वारा स्पष्ट संकेत।',
        'कीबोर्ड नेविगेशन और स्पष्ट फोकस आउटलाइन।',
        'कम एनीमेशन (reduced-motion) प्राथमिकता के लिए स्वतः समर्थन।',
      ],
      dataHeading: 'स्थानीय प्रगति संग्रहण',
      dataDesc:
        'चेकलिस्ट प्रगति, क्विज़ स्कोर और पूर्ण अभ्यास आपके ब्राउज़र के localStorage में निजी रूप से सहेजे जाते हैं।',
      resetAllData: 'सहेजी गई प्रगति मिटाएं',
      dataClearedMessage: 'आपकी सभी स्थानीय चेकलिस्ट, क्विज़ और सिम्युलेटर प्रगति साफ कर दी गई है।',
    },
    common: {
      essential: 'आवश्यक',
      recommended: 'अनुशंसित',
      sampleDataTag: 'उदाहरणात्मक डेटा',
      educationalOnly: 'केवल शिक्षा के लिए',
    },
  },
};
