"use client";

import React, { useEffect, useState } from "react";
import {
  Volume2,
  Sparkles,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Subtitles,
  Eye,
  Brain,
  Sliders,
} from "lucide-react";
import {
  ChartData,
  ContentBlock,
  Language,
  LearnerProfile,
  Lesson,
  ProfilePresetId,
} from "@/types/sensecanvas";
import { PROFILE_PRESETS, selectBlockText } from "@/lib/adaptationEngine";
import { speechEngine } from "@/lib/speechEngine";
import { sonificationEngine } from "@/lib/sonificationEngine";
import { AccessibleChartExplorer } from "./AccessibleChartExplorer";

interface AdaptiveLessonViewProps {
  lesson: Lesson;
  lessons: Lesson[];
  onSelectLesson: (lessonId: string) => void;
  profile: LearnerProfile;
  onUpdateProfile: (next: LearnerProfile) => void;
  onSwitchPreset: (presetId: ProfilePresetId) => void;
  onUpdateChartInLesson: (lessonId: string, blockId: string, chart: ChartData) => void;
  onRecordEvent: (
    type: "replay" | "speed_change" | "quiz_answer" | "help_request" | "point_step" | "voice_command",
    detail: string
  ) => void;
  language: Language;
  runtimeApiKey?: string;
}

export function AdaptiveLessonView({
  lesson,
  lessons,
  onSelectLesson,
  profile,
  onUpdateProfile,
  onSwitchPreset,
  onUpdateChartInLesson,
  onRecordEvent,
  language,
  runtimeApiKey,
}: AdaptiveLessonViewProps) {
  const bn = language === "bn";
  const highContrast = profile.preferences.highContrast;
  const dyslexia = profile.needs.dyslexiaFriendly;
  const cognitive = profile.needs.calmStructuredPacing;
  const deaf = profile.needs.captionsVisualFirst && !profile.needs.screenReaderAudio;
  const blind = profile.needs.screenReaderAudio;

  const [microStep, setMicroStep] = useState<number>(0);
  const [speakingBlockId, setSpeakingBlockId] = useState<string | null>(null);
  const [highlightedWordIdx, setHighlightedWordIdx] = useState<number>(-1);
  const [selectedQuizOptions, setSelectedQuizOptions] = useState<Record<string, string>>({});
  const [quizFeedback, setQuizFeedback] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});
  const [dismissedAdaptiveHint, setDismissedAdaptiveHint] = useState<boolean>(false);

  useEffect(() => {
    setMicroStep(0);
    setSpeakingBlockId(null);
    setHighlightedWordIdx(-1);
  }, [lesson.id]);

  const fontClass =
    profile.preferences.fontSize === "xlarge"
      ? "text-xl"
      : profile.preferences.fontSize === "large"
        ? "text-lg"
        : "text-base";

  const speakBlock = (block: ContentBlock, text: string) => {
    onRecordEvent("replay", `Listened to ${block.type} block`);
    setSpeakingBlockId(block.id);
    speechEngine.speak(text, {
      language,
      rate: profile.preferences.speechRate,
      onWordIndex: (idx) => setHighlightedWordIdx(idx),
      onEnd: () => {
        setSpeakingBlockId(null);
        setHighlightedWordIdx(-1);
      },
    });
  };

  const handleSpeedChange = (delta: number) => {
    const nextRate = Math.round(Math.max(0.7, Math.min(1.4, profile.preferences.speechRate + delta)) * 10) / 10;
    onRecordEvent("speed_change", delta < 0 ? `slower (${nextRate}x)` : `faster (${nextRate}x)`);
    onUpdateProfile({
      ...profile,
      preferences: { ...profile.preferences, speechRate: nextRate },
    });
  };

  const handleAnswerQuiz = (block: ContentBlock, optionId: string) => {
    const quiz = block.representations.quizData;
    if (!quiz) return;
    const isCorrect = optionId === quiz.correctId;
    setSelectedQuizOptions({ ...selectedQuizOptions, [block.id]: optionId });
    setQuizFeedback({ ...quizFeedback, [block.id]: isCorrect });
    onRecordEvent("quiz_answer", isCorrect ? "Answered correctly" : "Tried quiz option");
    if (isCorrect && profile.preferences.soundEnabled && !deaf && !profile.preferences.calmMode) {
      sonificationEngine.playCue("reward");
    }
  };

  const visibleBlocks = cognitive
    ? [lesson.blocks[Math.min(microStep, lesson.blocks.length - 1)]].filter(Boolean)
    : lesson.blocks;

  return (
    <div className={`space-y-6 ${profile.preferences.calmMode ? "calm-motion" : ""}`}>
      {/* Lesson Picker & Quick Live Profile Strip */}
      <div
        className={`rounded-2xl border p-4 ${
          highContrast ? "high-contrast-card" : "border-slate-200 bg-white shadow-sm"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
              {bn ? "পাঠ বাছাই করুন:" : "Select Lesson:"}
            </span>
            {lessons.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => onSelectLesson(l.id)}
                className={`min-h-[44px] rounded-xl px-3.5 py-2 text-sm font-bold transition ${
                  l.id === lesson.id
                    ? highContrast
                      ? "bg-yellow-400 text-zinc-950"
                      : "bg-teal-700 text-white"
                    : highContrast
                      ? "border border-zinc-700 bg-zinc-900 text-zinc-200"
                      : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                }`}
              >
                {bn ? l.titleBn : l.title}
              </button>
            ))}
          </div>

          {/* Speech Rate & Font Controls (Learner Stays in Control — §14) */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold opacity-75">
              {bn ? "স্পিড:" : "Speed:"} {profile.preferences.speechRate}x
            </span>
            <button
              type="button"
              onClick={() => handleSpeedChange(-0.1)}
              className="min-h-[40px] rounded-lg border border-slate-300 px-2.5 text-xs font-bold"
              aria-label={bn ? "কথার গতি কমান" : "Slow down speech rate"}
            >
              -
            </button>
            <button
              type="button"
              onClick={() => handleSpeedChange(0.1)}
              className="min-h-[40px] rounded-lg border border-slate-300 px-2.5 text-xs font-bold"
              aria-label={bn ? "কথার গতি বাড়ান" : "Increase speech rate"}
            >
              +
            </button>
          </div>
        </div>

        {/* Instant 5-Profile Switcher Bar */}
        <div className="mt-4 border-t border-slate-200/70 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-slate-500">
              <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
              {bn ? "তাৎক্ষণিক লার্নার প্রোফাইল:" : "Switch Learner Mode Live:"}
            </span>
            {(Object.keys(PROFILE_PRESETS) as ProfilePresetId[]).map((pid) => {
              const meta = PROFILE_PRESETS[pid];
              const active = profile.presetId === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => onSwitchPreset(pid)}
                  className={`min-h-[40px] rounded-full border px-3 py-1 text-xs font-bold transition ${
                    active
                      ? highContrast
                        ? "border-yellow-400 bg-yellow-400 text-zinc-950"
                        : "border-teal-700 bg-teal-700 text-white"
                      : highContrast
                        ? "border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-yellow-400"
                        : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {bn ? meta.titleBn : meta.titleEn}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Rule-Based Adaptive Suggestion Banner (§22 AI Feature 6) */}
      {profile.liveState.suggestedSimplification && !dismissedAdaptiveHint && !cognitive && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 text-slate-900"
        >
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-extrabold">
                {bn
                  ? "অ্যাডাপ্টিভ সহায়তা: আপনি এই অংশটি ৩ বার শুনেছেন"
                  : "Adaptive Suggestion: We noticed 3 replays on this lesson"}
              </p>
              <p className="text-slate-700">
                {bn
                  ? "আমরা কি এটিকে আরও সহজ বাক্যে ও ধাপে ধাপে মোডে দেখাব?"
                  : "Would you like to switch to shorter, step-by-step plain-language explanations?"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSwitchPreset("cognitive")}
              className="min-h-[44px] rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
            >
              {bn ? "হ্যাঁ, সহজ করুন" : "Switch to Step-by-Step"}
            </button>
            <button
              type="button"
              onClick={() => setDismissedAdaptiveHint(true)}
              className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold"
            >
              {bn ? "থাক" : "Keep Current"}
            </button>
          </div>
        </div>
      )}

      {/* Active Adaptation Banner (Visual-First / Blind / Dyslexia / Cognitive cues) */}
      {(blind || deaf || dyslexia || cognitive) && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
            highContrast
              ? "border-yellow-400 bg-zinc-900 text-yellow-200"
              : deaf
                ? "border-sky-300 bg-sky-50 text-sky-950"
                : dyslexia
                  ? "dyslexia-surface border-amber-300"
                  : "border-emerald-300 bg-emerald-50 text-emerald-950"
          }`}
        >
          <div className="flex items-center gap-2.5 text-sm font-bold">
            {deaf && <Subtitles className="h-5 w-5 text-sky-700" aria-hidden="true" />}
            {blind && <Eye className="h-5 w-5 text-yellow-500" aria-hidden="true" />}
            {cognitive && <Brain className="h-5 w-5 text-emerald-700" aria-hidden="true" />}
            <span>
              {bn
                ? `${PROFILE_PRESETS[profile.presetId].titleBn} সক্রিয় — ${PROFILE_PRESETS[profile.presetId].summaryBn}`
                : `${PROFILE_PRESETS[profile.presetId].titleEn} Active — ${PROFILE_PRESETS[profile.presetId].summaryEn}`}
            </span>
          </div>

          {blind && (
            <button
              type="button"
              onClick={() => {
                const fullText = lesson.blocks
                  .map((b) => selectBlockText(b.representations, profile, language).text)
                  .join(" ");
                onRecordEvent("replay", "Listen to full adapted lesson");
                speechEngine.speak(fullText, {
                  language,
                  rate: profile.preferences.speechRate,
                });
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2 text-sm font-extrabold text-zinc-950"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>{bn ? "পুরো পাঠ শুনুন" : "Listen to Full Page"}</span>
            </button>
          )}
        </div>
      )}

      {/* Micro-Lesson Progress Bar for Attention / Cognitive Profile */}
      {cognitive && (
        <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-sm font-bold text-emerald-900">
            <span>
              {bn
                ? `৫-মিনিট মাইক্রো-লেসন • ধাপ ${microStep + 1} / ${lesson.blocks.length}`
                : `5-Minute Micro-Lesson • Step ${microStep + 1} of ${lesson.blocks.length}`}
            </span>
            <span>{Math.round(((microStep + 1) / lesson.blocks.length) * 100)}%</span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-emerald-100">
            <div
              className="h-full rounded-full bg-emerald-600"
              style={{ width: `${((microStep + 1) / lesson.blocks.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Lesson Blocks Rendered Through the Adaptation Engine */}
      <div className={`space-y-5 ${fontClass}`}>
        {visibleBlocks.map((block) => {
          const adapted = selectBlockText(block.representations, profile, language);
          const words = adapted.text.split(/\s+/);

          if (block.type === "heading") {
            return (
              <div
                key={block.id}
                className={`rounded-2xl border p-6 ${
                  highContrast
                    ? "high-contrast-card"
                    : dyslexia
                      ? "dyslexia-surface border-amber-300"
                      : "border-slate-200 bg-white shadow-sm"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-teal-100 px-3 py-0.5 text-xs font-bold text-teal-900">
                    {bn ? lesson.subjectBn : lesson.subject} • {lesson.classLevel}
                  </span>
                  <span className="text-xs font-semibold opacity-75">{adapted.badge}</span>
                </div>
                <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">{adapted.text}</h1>
              </div>
            );
          }

          if (block.type === "paragraph") {
            return (
              <article
                key={block.id}
                className={`rounded-2xl border p-5 sm:p-6 ${
                  highContrast
                    ? "high-contrast-card"
                    : dyslexia
                      ? "dyslexia-surface border-amber-300"
                      : "border-slate-200 bg-white shadow-sm"
                }`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                    {adapted.badge}
                  </span>
                  {!deaf && (
                    <button
                      type="button"
                      onClick={() => speakBlock(block, adapted.text)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                    >
                      <Volume2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                      <span>{bn ? "পড়ে শোনাও" : "Read Aloud"}</span>
                    </button>
                  )}
                </div>

                {dyslexia ? (
                  <div className="space-y-3">
                    {adapted.chunks.map((chunk, cIdx) => (
                      <p key={cIdx} className="rounded-xl border border-amber-200 bg-white/80 p-3.5 font-medium">
                        {chunk}
                      </p>
                    ))}
                    <p className="mt-2 text-sm opacity-90">
                      {words.map((w, wIdx) => (
                        <span
                          key={wIdx}
                          className={
                            speakingBlockId === block.id && highlightedWordIdx === wIdx
                              ? "rounded bg-amber-300 px-1 font-bold text-slate-950"
                              : undefined
                          }
                        >
                          {w}{" "}
                        </span>
                      ))}
                    </p>
                  </div>
                ) : (
                  <p className="whitespace-pre-line leading-relaxed">
                    {words.map((w, wIdx) => (
                      <span
                        key={wIdx}
                        className={
                          speakingBlockId === block.id && highlightedWordIdx === wIdx
                            ? "rounded bg-amber-300 px-1 font-bold text-slate-950"
                            : undefined
                        }
                      >
                        {w}{" "}
                      </span>
                    ))}
                  </p>
                )}
              </article>
            );
          }

          if (block.type === "graph" && block.representations.graphData) {
            return (
              <AccessibleChartExplorer
                key={block.id}
                chart={block.representations.graphData}
                lesson={lesson}
                profile={profile}
                language={language}
                runtimeApiKey={runtimeApiKey}
                onUpdateChart={(nextChart) => onUpdateChartInLesson(lesson.id, block.id, nextChart)}
                onLearningEvent={(type, detail) => onRecordEvent(type, detail)}
              />
            );
          }

          if (block.type === "formula" && block.representations.formulaData) {
            const f = block.representations.formulaData;
            return (
              <div
                key={block.id}
                className={`rounded-2xl border p-5 ${
                  highContrast
                    ? "high-contrast-card"
                    : dyslexia
                      ? "dyslexia-surface border-amber-300"
                      : "border-slate-200 bg-white shadow-sm"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold">
                    {bn ? "গড় নির্ণয়ের সূত্র (ধাপে ধাপে)" : "Step-by-Step Formula"}
                  </h3>
                  {!deaf && (
                    <button
                      type="button"
                      onClick={() => speakBlock(block, bn ? f.spoken.bn : f.spoken.en)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800"
                    >
                      <Volume2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                      <span>{bn ? "সূত্র শুনুন" : "Hear Formula"}</span>
                    </button>
                  )}
                </div>
                <div className="mt-3 rounded-xl bg-slate-900 p-3.5 font-mono text-sm font-bold text-teal-300">
                  {f.expression}
                </div>
                <ol className="mt-3 list-inside list-decimal space-y-1.5 text-sm">
                  {(bn ? f.stepsBn : f.stepsEn).map((st, idx) => (
                    <li key={idx}>{st}</li>
                  ))}
                </ol>
              </div>
            );
          }

          if (block.type === "quiz" && block.representations.quizData) {
            const q = block.representations.quizData;
            const chosen = selectedQuizOptions[block.id];
            const isCorrect = quizFeedback[block.id];
            return (
              <div
                key={block.id}
                className={`rounded-2xl border p-5 sm:p-6 ${
                  highContrast
                    ? "high-contrast-card"
                    : dyslexia
                      ? "dyslexia-surface border-amber-300"
                      : "border-slate-200 bg-white shadow-sm"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {bn ? "নিজে যাচাই করুন (সময়সীমা নেই)" : "Comprehension Check (Untimed)"}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setShowHint({ ...showHint, [block.id]: !showHint[block.id] });
                      onRecordEvent("help_request", "Opened quiz hint");
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs font-bold"
                  >
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{bn ? "ইঙ্গিত দেখুন" : "Hint"}</span>
                  </button>
                </div>

                <h3 className="mt-3 text-lg font-extrabold">
                  {cognitive
                    ? bn
                      ? q.simpleQuestion.bn
                      : q.simpleQuestion.en
                    : bn
                      ? q.question.bn
                      : q.question.en}
                </h3>

                {showHint[block.id] && (
                  <p className="mt-2 rounded-xl bg-amber-50 p-3 text-sm font-medium text-amber-950">
                    {bn ? q.hint.bn : q.hint.en}
                  </p>
                )}

                <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                  {q.options.map((opt) => {
                    const selected = chosen === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleAnswerQuiz(block, opt.id)}
                        className={`min-h-[54px] rounded-xl border-2 px-4 py-3 text-left text-sm font-bold transition ${
                          selected
                            ? opt.id === q.correctId
                              ? "border-emerald-600 bg-emerald-50 text-emerald-950"
                              : "border-rose-500 bg-rose-50 text-rose-950"
                            : highContrast
                              ? "border-yellow-400 bg-zinc-900 text-white"
                              : "border-slate-200 bg-slate-50 text-slate-900 hover:border-teal-500"
                        }`}
                      >
                        {bn ? opt.bn : opt.en}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <div
                    role="status"
                    className={`mt-4 flex items-center gap-2 rounded-xl p-3.5 text-sm font-bold ${
                      isCorrect
                        ? "bg-emerald-100 text-emerald-950"
                        : "bg-amber-100 text-amber-950"
                    }`}
                  >
                    <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>
                      {isCorrect
                        ? bn
                          ? q.encouragement.bn
                          : q.encouragement.en
                        : bn
                          ? "আরেকবার চেষ্টা করুন — উপরের গ্রাফ বা ইঙ্গিত দেখে নিন।"
                          : "Almost! Try checking the peak value on the graph above."}
                    </span>
                  </div>
                )}
              </div>
            );
          }

          return null;
        })}
      </div>

      {/* Micro-lesson Step Navigation */}
      {cognitive && (
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-white p-4">
          <button
            type="button"
            disabled={microStep === 0}
            onClick={() => setMicroStep(Math.max(0, microStep - 1))}
            className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            <span>{bn ? "আগের ধাপ" : "Previous Step"}</span>
          </button>

          <button
            type="button"
            disabled={microStep >= lesson.blocks.length - 1}
            onClick={() => setMicroStep(Math.min(lesson.blocks.length - 1, microStep + 1))}
            className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-emerald-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-40"
          >
            <span>{bn ? "পরবর্তী ধাপ" : "Next Step"}</span>
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
