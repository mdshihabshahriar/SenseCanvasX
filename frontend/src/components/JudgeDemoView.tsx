"use client";

import React from "react";
import { Sparkles, Volume2, Music, Subtitles, Brain, BookOpen, ArrowRight } from "lucide-react";
import { Language, Lesson, ProfilePresetId } from "@/types/sensecanvas";
import { createDefaultProfile, PROFILE_PRESETS, selectBlockText } from "@/lib/adaptationEngine";
import { generateGraphNarrative } from "@/lib/insightEngine";
import { sonificationEngine } from "@/lib/sonificationEngine";
import { speechEngine } from "@/lib/speechEngine";

interface JudgeDemoViewProps {
  lesson: Lesson;
  language: Language;
  onActivateProfileAndLearn: (presetId: ProfilePresetId) => void;
}

export function JudgeDemoView({
  lesson,
  language,
  onActivateProfileAndLearn,
}: JudgeDemoViewProps) {
  const bn = language === "bn";
  const graphBlock = lesson.blocks.find((b) => b.type === "graph" && b.representations.graphData);
  const paraBlock = lesson.blocks.find((b) => b.type === "paragraph");
  const chart = graphBlock?.representations.graphData;
  const narrative = chart ? generateGraphNarrative(chart) : null;

  const presetOrder: ProfilePresetId[] = ["standard", "blind", "dyslexia", "deaf", "cognitive"];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-extrabold text-teal-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {bn ? "বিচারকদের জন্য লাইভ ডেমো (§১৯ & §২৭)" : "Live Judge Demo (§19 & §27)"}
            </span>
            <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              {bn
                ? "একটি পাঠ। পাঁচজন শিক্ষার্থী। তাৎক্ষণিক রূপান্তর।"
                : "One Lesson. Five Learners. Real-Time Transformation."}
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-300">
              {bn
                ? `পাঠ "${lesson.titleBn}" একই ইউনিভার্সাল কনটেন্ট ব্লক থেকে ৫টি ভিন্ন চাহিদার শিক্ষার্থীর জন্য কীভাবে রূপ নেয় তা পাশাপাশি দেখুন।`
                : `The teacher uploads "${lesson.title}" once. Below, the exact same Universal Content Blocks render live for five learners across one inclusive classroom.`}
            </p>
          </div>
        </div>
      </div>

      {/* Five Profiles Side-by-Side Matrix */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {presetOrder.map((pid) => {
          const meta = PROFILE_PRESETS[pid];
          const simProfile = createDefaultProfile(pid);
          const adaptedPara = paraBlock
            ? selectBlockText(paraBlock.representations, simProfile, language)
            : null;

          const cardTheme =
            pid === "blind"
              ? "border-yellow-400 bg-zinc-950 text-yellow-100"
              : pid === "dyslexia"
                ? "dyslexia-surface border-amber-300"
                : pid === "deaf"
                  ? "border-sky-300 bg-sky-50/70 text-slate-900"
                  : pid === "cognitive"
                    ? "border-emerald-300 bg-emerald-50/60 text-slate-900"
                    : "border-slate-200 bg-white text-slate-900";

          return (
            <article
              key={pid}
              className={`flex flex-col justify-between rounded-2xl border-2 p-5 shadow-sm ${cardTheme}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                      pid === "blind"
                        ? "bg-yellow-400 text-zinc-950"
                        : "bg-slate-900 text-white"
                    }`}
                  >
                    {bn ? meta.badgeBn : meta.badgeEn}
                  </span>
                  {pid === "blind" && <Volume2 className="h-5 w-5 text-yellow-400" aria-hidden="true" />}
                  {pid === "dyslexia" && <BookOpen className="h-5 w-5 text-amber-700" aria-hidden="true" />}
                  {pid === "deaf" && <Subtitles className="h-5 w-5 text-sky-700" aria-hidden="true" />}
                  {pid === "cognitive" && <Brain className="h-5 w-5 text-emerald-700" aria-hidden="true" />}
                </div>

                <h2 className="mt-2.5 text-xl font-extrabold">
                  {bn ? meta.titleBn : meta.titleEn}
                </h2>
                <p className={`mt-1 text-xs ${pid === "blind" ? "text-zinc-300" : "text-slate-600"}`}>
                  {bn ? meta.summaryBn : meta.summaryEn}
                </p>

                {/* Live Rendered Output Sample */}
                <div
                  className={`mt-4 rounded-xl border p-3.5 text-sm ${
                    pid === "blind"
                      ? "border-zinc-700 bg-zinc-900 text-white"
                      : "border-slate-200 bg-white text-slate-900"
                  }`}
                >
                  <div className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                    {adaptedPara?.badge}
                  </div>
                  {pid === "dyslexia" && adaptedPara ? (
                    <div className="mt-2 space-y-1.5">
                      {adaptedPara.chunks.map((c, idx) => (
                        <p key={idx} className="rounded bg-amber-50 px-2 py-1 text-xs font-semibold">
                          {c}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-1.5 text-xs leading-relaxed">
                      {pid === "blind" && narrative
                        ? bn
                          ? narrative.summaryBn
                          : narrative.summaryEn
                        : adaptedPara?.text}
                    </p>
                  )}

                  {pid === "deaf" && narrative && (
                    <div className="mt-2 rounded bg-sky-50 p-2 text-xs font-bold text-sky-900">
                      {bn ? `ভিজ্যুয়াল ইনসাইট: ${narrative.insights[0]?.bn}` : `Visual Callout: ${narrative.insights[0]?.en}`}
                    </div>
                  )}

                  {pid === "cognitive" && (
                    <div className="mt-2">
                      <div className="flex justify-between text-[11px] font-bold text-emerald-800">
                        <span>{bn ? "ধাপ ১ / ৫" : "Step 1 of 5"}</span>
                        <span>20%</span>
                      </div>
                      <div className="mt-1 h-2 w-full rounded-full bg-emerald-100">
                        <div className="h-full w-1/5 rounded-full bg-emerald-600" />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {pid === "blind" && chart && (
                  <>
                    <button
                      type="button"
                      onClick={() => sonificationEngine.playSeries(chart.points)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-yellow-400 px-3 py-2 text-xs font-extrabold text-zinc-950"
                    >
                      <Music className="h-4 w-4" aria-hidden="true" />
                      <span>{bn ? "সাউন্ড গ্রাফ" : "Hear Sound Graph"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        narrative &&
                        speechEngine.speak(bn ? narrative.summaryBn : narrative.summaryEn, {
                          language,
                        })
                      }
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-yellow-400 px-3 py-2 text-xs font-extrabold text-yellow-200"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                      <span>{bn ? "শুনুন" : "Speak"}</span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => onActivateProfileAndLearn(pid)}
                  className={`inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold ${
                    pid === "blind"
                      ? "border border-zinc-600 bg-zinc-900 text-white hover:border-yellow-400"
                      : "bg-teal-700 text-white hover:bg-teal-800"
                  }`}
                >
                  <span>
                    {bn
                      ? `${meta.titleBn}-এ পূর্ণ পাঠ খুলুন`
                      : `Open Full Lesson as ${meta.titleEn}`}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
