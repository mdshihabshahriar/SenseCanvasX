export type Language = "bn" | "en";

export type UserRole = "learner" | "guardian" | "teacher" | "specialist";

export type ProfilePresetId = "standard" | "blind" | "dyslexia" | "deaf" | "cognitive";

export interface AccessNeeds {
  screenReaderAudio: boolean;
  largeTextHighContrast: boolean;
  colorSafePatterns: boolean;
  captionsVisualFirst: boolean;
  dyslexiaFriendly: boolean;
  calmStructuredPacing: boolean;
  motorVoiceKeyboard: boolean;
}

export interface LearnerPreferences {
  language: Language;
  fontSize: "normal" | "large" | "xlarge";
  highContrast: boolean;
  speechRate: number;
  lessonLength: "5min" | "10min" | "full";
  hapticsEnabled: boolean;
  soundEnabled: boolean;
  calmMode: boolean;
}

export interface LearningEvent {
  id: string;
  timestamp: string;
  type: "replay" | "speed_change" | "quiz_answer" | "help_request" | "point_step" | "voice_command";
  detail: string;
}

export interface LiveLearningState {
  replaysCount: number;
  speedLoweredCount: number;
  completedQuizIds: string[];
  correctQuizCount: number;
  attemptedQuizCount: number;
  suggestedSimplification: boolean;
  suggestedMicroLesson: boolean;
  events: LearningEvent[];
}

export interface LearnerProfile {
  id: string;
  name: string;
  role: UserRole;
  ageGroup: string;
  classLevel: string;
  presetId: ProfilePresetId;
  optionalDeclaration?: string;
  consentGiven: boolean;
  needs: AccessNeeds;
  preferences: LearnerPreferences;
  liveState: LiveLearningState;
}

export type ChartType = "line" | "bar" | "pie" | "scatter";

export interface DataPoint {
  id: string;
  label: string;
  labelBn: string;
  value: number;
  confidence: number;
  noteEn?: string;
  noteBn?: string;
}

export interface ChartData {
  chartType: ChartType;
  title: string;
  titleBn: string;
  xAxisLabel: string;
  xAxisLabelBn: string;
  yAxisLabel: string;
  yAxisLabelBn: string;
  unit: string;
  unitBn: string;
  points: DataPoint[];
  overallConfidence: number;
  verifiedByTeacher: boolean;
}

export interface BilingualText {
  en: string;
  bn: string;
}

export interface QuizRepresentation {
  question: BilingualText;
  simpleQuestion: BilingualText;
  options: Array<{ id: string; en: string; bn: string }>;
  correctId: string;
  hint: BilingualText;
  encouragement: BilingualText;
}

export interface FormulaRepresentation {
  expression: string;
  spoken: BilingualText;
  stepsEn: string[];
  stepsBn: string[];
}

export interface BlockRepresentations {
  standard: BilingualText;
  simplified: BilingualText;
  literal: BilingualText;
  chunksEn: string[];
  chunksBn: string[];
  captions: BilingualText;
  graphData?: ChartData;
  formulaData?: FormulaRepresentation;
  quizData?: QuizRepresentation;
}

export type BlockType = "heading" | "paragraph" | "graph" | "formula" | "quiz";

export type ReviewStatus = "approved" | "pending_review" | "needs_confirmation";

export interface ContentBlock {
  id: string;
  type: BlockType;
  representations: BlockRepresentations;
  reviewStatus: ReviewStatus;
  confidenceScore: number;
  reviewedBy?: string;
}

export interface Lesson {
  id: string;
  subject: string;
  subjectBn: string;
  classLevel: string;
  title: string;
  titleBn: string;
  sourceTag: string;
  blocks: ContentBlock[];
  updatedAt: string;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  lessonId: string;
  blockId?: string;
  detail: string;
}

export interface ChartInsight {
  id: string;
  importance: 1 | 2 | 3;
  kind: "peak" | "trough" | "trend" | "jump" | "average";
  en: string;
  bn: string;
}

export interface GeneratedGraphNarrative {
  insights: ChartInsight[];
  summaryEn: string;
  summaryBn: string;
  simpleSummaryEn: string;
  simpleSummaryBn: string;
  conclusionEn: string;
  conclusionBn: string;
}
