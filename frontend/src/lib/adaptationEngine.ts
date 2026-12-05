import {
  AccessNeeds,
  BlockRepresentations,
  Language,
  LearnerProfile,
  LearningEvent,
  ProfilePresetId,
} from "@/types/sensecanvas";

export interface PresetMeta {
  id: ProfilePresetId;
  titleEn: string;
  titleBn: string;
  badgeEn: string;
  badgeBn: string;
  summaryEn: string;
  summaryBn: string;
  needs: AccessNeeds;
  preferencesPatch: Partial<LearnerProfile["preferences"]>;
}

export const PROFILE_PRESETS: Record<ProfilePresetId, PresetMeta> = {
  standard: {
    id: "standard",
    titleEn: "Standard Classroom Mode",
    titleBn: "সাধারণ ক্লাসরুম মোড",
    badgeEn: "Default",
    badgeBn: "ডিফল্ট",
    summaryEn: "Clean layout, visual graph, concise explanation and quiz.",
    summaryBn: "পরিচ্ছন্ন লেআউট, সাধারণ গ্রাফ, সংক্ষিপ্ত ব্যাখ্যা ও কুইজ।",
    needs: {
      screenReaderAudio: false,
      largeTextHighContrast: false,
      colorSafePatterns: false,
      captionsVisualFirst: false,
      dyslexiaFriendly: false,
      calmStructuredPacing: false,
      motorVoiceKeyboard: false,
    },
    preferencesPatch: {
      fontSize: "normal",
      highContrast: false,
      speechRate: 1.0,
      lessonLength: "full",
      calmMode: false,
      soundEnabled: true,
      hapticsEnabled: false,
    },
  },
  blind: {
    id: "blind",
    titleEn: "Blind & Low Vision",
    titleBn: "দৃষ্টিপ্রতিবন্ধী ও স্বল্পদৃষ্টি",
    badgeEn: "Audio + Sound + Haptic",
    badgeBn: "কণ্ঠ + শব্দ + স্পর্শ",
    summaryEn: "Bangla spoken summary, sonified graph, point-by-point keyboard/touch explorer, haptics & high contrast.",
    summaryBn: "বাংলা কণ্ঠে ব্যাখ্যা, সাউন্ড গ্রাফ, কিবোর্ড ও টাচ এক্সপ্লোরার, হ্যাপটিক ভাইব্রেশন এবং হাই-কনট্রাস্ট।",
    needs: {
      screenReaderAudio: true,
      largeTextHighContrast: true,
      colorSafePatterns: true,
      captionsVisualFirst: false,
      dyslexiaFriendly: false,
      calmStructuredPacing: false,
      motorVoiceKeyboard: true,
    },
    preferencesPatch: {
      fontSize: "xlarge",
      highContrast: true,
      speechRate: 0.95,
      lessonLength: "full",
      calmMode: false,
      soundEnabled: true,
      hapticsEnabled: true,
    },
  },
  dyslexia: {
    id: "dyslexia",
    titleEn: "Dyslexia & Reading Support",
    titleBn: "ডিসলেক্সিয়া ও পঠন সহায়তা",
    badgeEn: "Chunked + Word Highlight",
    badgeBn: "ছোট অনুচ্ছেদ + শব্দ হাইলাইট",
    summaryEn: "Wide spacing, warm cream surface, short chunked paragraphs, and synchronized read-aloud highlighting.",
    summaryBn: "পড়ার উপযোগী ফন্ট ও স্পেসিং, ছোট ছোট অংশ এবং শব্দ ধরে ধরে অডিও হাইলাইট।",
    needs: {
      screenReaderAudio: true,
      largeTextHighContrast: false,
      colorSafePatterns: false,
      captionsVisualFirst: false,
      dyslexiaFriendly: true,
      calmStructuredPacing: false,
      motorVoiceKeyboard: false,
    },
    preferencesPatch: {
      fontSize: "large",
      highContrast: false,
      speechRate: 0.9,
      lessonLength: "10min",
      calmMode: true,
      soundEnabled: true,
      hapticsEnabled: false,
    },
  },
  deaf: {
    id: "deaf",
    titleEn: "Deaf & Hard of Hearing",
    titleBn: "শ্রবণপ্রতিবন্ধী সহায়তা",
    badgeEn: "Visual-First + Captions",
    badgeBn: "ভিজ্যুয়াল + ক্যাপশন",
    summaryEn: "Full captions, plain visual-first insights, pattern-safe labeled charts, zero audio-dependent steps.",
    summaryBn: "সম্পূর্ণ ক্যাপশন ও ট্রান্সক্রিপ্ট, ভিজ্যুয়াল-ফার্স্ট ব্যাখ্যা এবং শব্দ-নির্ভর কোনো ধাপ নয়।",
    needs: {
      screenReaderAudio: false,
      largeTextHighContrast: false,
      colorSafePatterns: true,
      captionsVisualFirst: true,
      dyslexiaFriendly: false,
      calmStructuredPacing: false,
      motorVoiceKeyboard: false,
    },
    preferencesPatch: {
      fontSize: "normal",
      highContrast: false,
      speechRate: 1.0,
      lessonLength: "full",
      calmMode: false,
      soundEnabled: false,
      hapticsEnabled: true,
    },
  },
  cognitive: {
    id: "cognitive",
    titleEn: "Attention & Cognitive Support",
    titleBn: "মনোযোগ ও সহজ-বোধ সহায়তা",
    badgeEn: "Micro-Steps + Calm",
    badgeBn: "ধাপে ধাপে + শান্ত মোড",
    summaryEn: "5-minute micro-lessons, one block per screen, calm colours, literal plain language, progress bar & gentle rewards.",
    summaryBn: "এক পর্দায় একটি ধাপ, সহজ-সরল ও আক্ষরিক ভাষা, শান্ত রঙ, অগ্রগতি বার এবং উৎসাহ।",
    needs: {
      screenReaderAudio: false,
      largeTextHighContrast: false,
      colorSafePatterns: true,
      captionsVisualFirst: true,
      dyslexiaFriendly: true,
      calmStructuredPacing: true,
      motorVoiceKeyboard: true,
    },
    preferencesPatch: {
      fontSize: "large",
      highContrast: false,
      speechRate: 0.85,
      lessonLength: "5min",
      calmMode: true,
      soundEnabled: false,
      hapticsEnabled: false,
    },
  },
};

export function createDefaultProfile(presetId: ProfilePresetId = "standard"): LearnerProfile {
  const preset = PROFILE_PRESETS[presetId];
  return {
    id: "learner-demo-1",
    name: "Nusrat / Tanvir",
    role: "learner",
    ageGroup: "14-16",
    classLevel: "Class 9-10 (NCTB)",
    presetId,
    consentGiven: true,
    needs: { ...preset.needs },
    preferences: {
      language: "bn",
      fontSize: "normal",
      highContrast: false,
      speechRate: 1.0,
      lessonLength: "full",
      hapticsEnabled: false,
      soundEnabled: true,
      calmMode: false,
      ...preset.preferencesPatch,
    },
    liveState: {
      replaysCount: 0,
      speedLoweredCount: 0,
      completedQuizIds: [],
      correctQuizCount: 0,
      attemptedQuizCount: 0,
      suggestedSimplification: false,
      suggestedMicroLesson: false,
      events: [],
    },
  };
}

export function selectBlockText(
  rep: BlockRepresentations,
  profile: LearnerProfile,
  lang: Language
): { text: string; chunks: string[]; badge: string } {
  const { needs, liveState } = profile;

  if (needs.calmStructuredPacing || liveState.suggestedSimplification) {
    return {
      text: rep.simplified[lang],
      chunks: lang === "bn" ? rep.chunksBn : rep.chunksEn,
      badge: lang === "bn" ? "সহজ ও ধাপে ধাপে সংস্করণ" : "Simplified Step-by-Step",
    };
  }

  if (needs.captionsVisualFirst && !needs.screenReaderAudio) {
    return {
      text: rep.captions[lang] || rep.literal[lang],
      chunks: lang === "bn" ? rep.chunksBn : rep.chunksEn,
      badge: lang === "bn" ? "ভিজ্যুয়াল ও ক্যাপশন সংস্করণ" : "Visual & Captioned",
    };
  }

  if (needs.dyslexiaFriendly) {
    return {
      text: rep.literal[lang],
      chunks: lang === "bn" ? rep.chunksBn : rep.chunksEn,
      badge: lang === "bn" ? "ছোট অনুচ্ছেদ ও পড়ার সহায়ক" : "Chunked Reading Mode",
    };
  }

  return {
    text: rep.standard[lang],
    chunks: [rep.standard[lang]],
    badge: lang === "bn" ? "মূল পাঠ্য" : "Standard Text",
  };
}

/**
 * Rule-based Adaptive Learning Engine (Section 22 AI feature 6):
 * Logs interaction events and triggers transparent, explainable adaptations.
 */
export function recordLearningEvent(
  profile: LearnerProfile,
  type: LearningEvent["type"],
  detail: string
): LearnerProfile {
  const newEvent: LearningEvent = {
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
    type,
    detail,
  };

  let replaysCount = profile.liveState.replaysCount;
  let speedLoweredCount = profile.liveState.speedLoweredCount;
  let suggestedSimplification = profile.liveState.suggestedSimplification;
  let suggestedMicroLesson = profile.liveState.suggestedMicroLesson;

  if (type === "replay") {
    replaysCount += 1;
    if (replaysCount >= 3) {
      suggestedSimplification = true;
    }
  }

  if (type === "speed_change" && detail.includes("slower")) {
    speedLoweredCount += 1;
  }

  if (type === "help_request") {
    suggestedMicroLesson = true;
  }

  return {
    ...profile,
    liveState: {
      ...profile.liveState,
      replaysCount,
      speedLoweredCount,
      suggestedSimplification,
      suggestedMicroLesson,
      events: [newEvent, ...profile.liveState.events].slice(0, 20),
    },
  };
}
