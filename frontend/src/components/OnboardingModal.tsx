"use client";

import React, { useState } from "react";
import { Check, Volume2, X, ShieldCheck, ArrowRight, ArrowLeft } from "lucide-react";
import { AccessNeeds, Language, LearnerProfile, ProfilePresetId, UserRole } from "@/types/sensecanvas";
import { PROFILE_PRESETS } from "@/lib/adaptationEngine";
import { speechEngine } from "@/lib/speechEngine";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: LearnerProfile;
  onSaveProfile: (updated: LearnerProfile) => void;
  language: Language;
}

export function OnboardingModal({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  language,
}: OnboardingModalProps) {
  const [step, setStep] = useState<number>(1);
  const [draft, setDraft] = useState<LearnerProfile>(profile);

  if (!isOpen) return null;

  const bn = language === "bn";

  const speakPrompt = (textEn: string, textBn: string) => {
    speechEngine.speak(bn ? textBn : textEn, {
      language,
      rate: draft.preferences.speechRate,
    });
  };

  const toggleNeed = (key: keyof AccessNeeds) => {
    const nextNeeds = { ...draft.needs, [key]: !draft.needs[key] };
    // Infer nearest preset label for display while preserving multi-need flags
    let nextPreset: ProfilePresetId = "standard";
    if (nextNeeds.screenReaderAudio && nextNeeds.largeTextHighContrast) nextPreset = "blind";
    else if (nextNeeds.calmStructuredPacing) nextPreset = "cognitive";
    else if (nextNeeds.dyslexiaFriendly) nextPreset = "dyslexia";
    else if (nextNeeds.captionsVisualFirst) nextPreset = "deaf";

    setDraft({
      ...draft,
      presetId: nextPreset,
      needs: nextNeeds,
      preferences: {
        ...draft.preferences,
        highContrast: nextNeeds.largeTextHighContrast,
        fontSize: nextNeeds.largeTextHighContrast ? "xlarge" : nextNeeds.dyslexiaFriendly ? "large" : "normal",
        calmMode: nextNeeds.calmStructuredPacing,
        hapticsEnabled: nextNeeds.screenReaderAudio || nextNeeds.captionsVisualFirst,
      },
    });
  };

  const applyPreset = (presetId: ProfilePresetId) => {
    const preset = PROFILE_PRESETS[presetId];
    setDraft({
      ...draft,
      presetId,
      needs: { ...preset.needs },
      preferences: {
        ...draft.preferences,
        ...preset.preferencesPatch,
      },
    });
  };

  const handleFinish = () => {
    onSaveProfile(draft);
    onClose();
  };

  const checklistItems: Array<{
    key: keyof AccessNeeds;
    qEn: string;
    qBn: string;
    hintEn: string;
    hintBn: string;
  }> = [
    {
      key: "screenReaderAudio",
      qEn: "Do you prefer listening to reading, or use a screen reader?",
      qBn: "আপনি কি পড়ার চেয়ে শুনে বুঝতে বেশি পছন্দ করেন, বা স্ক্রিন রিডার ব্যবহার করেন?",
      hintEn: "Enables Bangla spoken summaries, sound graphs & keyboard/touch stepping",
      hintBn: "বাংলা কণ্ঠ ব্যাখ্যা, সাউন্ড গ্রাফ ও কিবোর্ড নেভিগেশন চালু করে",
    },
    {
      key: "largeTextHighContrast",
      qEn: "Do small letters or low contrast make reading hard?",
      qBn: "ছোট লেখা বা হালকা রঙ পড়তে কি কষ্ট হয়?",
      hintEn: "Enables large text, high-contrast theme & zoomable layouts",
      hintBn: "বড় লেখা ও হাই-কনট্রাস্ট দৃশ্যমানতা চালু করে",
    },
    {
      key: "dyslexiaFriendly",
      qEn: "Do long paragraphs feel tiring or jumpy to decode?",
      qBn: "লম্বা অনুচ্ছেদ পড়তে কি অক্ষরগুলো একসাথে জড়িয়ে যায়?",
      hintEn: "Enables wide letter spacing, short chunks & word-highlighted read-aloud",
      hintBn: "প্রশস্ত অক্ষর ফাঁকা, ছোট অংশ ও শব্দ হাইলাইট চালু করে",
    },
    {
      key: "captionsVisualFirst",
      qEn: "Do you find it hard to hear videos or audio?",
      qBn: "অডিও বা ভিডিও শুনতে কি অসুবিধা হয়?",
      hintEn: "Enables full captions, visual-first insights & pattern-safe charts (no audio required)",
      hintBn: "সম্পূর্ণ ক্যাপশন, ভিজ্যুয়াল-ফার্স্ট ব্যাখ্যা ও রঙ-নিরাপদ প্যাটার্ন চালু করে",
    },
    {
      key: "calmStructuredPacing",
      qEn: "Do you prefer short, calm, step-by-step lessons?",
      qBn: "আপনি কি শান্ত ও ছোট ছোট ধাপে পাঠ নিতে পছন্দ করেন?",
      hintEn: "Enables 5-minute micro-lessons, one task per screen & literal wording",
      hintBn: "এক পর্দায় একটি ধাপ, শান্ত রঙ ও সহজ ভাষা চালু করে",
    },
    {
      key: "motorVoiceKeyboard",
      qEn: "Is it hard to use a small touchscreen target or mouse?",
      qBn: "ছোট বোতামে ট্যাপ করতে বা মাউস ব্যবহার করতে কি অসুবিধা হয়?",
      hintEn: "Enables extra-large targets, voice commands & keyboard-only stepping",
      hintBn: "বড় বোতাম, ভয়েস কমান্ড ও কিবোর্ড নিয়ন্ত্রণ চালু করে",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
              {bn ? `ধাপ ${step} / ৫ — চাহিদাভিত্তিক সেটআপ` : `Step ${step} of 5 — Needs, Not Labels`}
            </p>
            <h2 id="onboarding-title" className="mt-1 text-2xl font-extrabold">
              {bn ? "আপনি কীভাবে শিখতে পছন্দ করেন?" : "How do you like to learn?"}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                speakPrompt(
                  "How do you like to learn? You can skip at any time or choose what feels comfortable.",
                  "আপনি কীভাবে শিখতে পছন্দ করেন? যেকোনো সময় এটি এড়িয়ে যেতে পারেন অথবা আপনার সুবিধামতো অপশন বেছে নিন।"
                )
              }
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100"
              aria-label={bn ? "নির্দেশনা শুনুন" : "Read instructions aloud"}
            >
              <Volume2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>{bn ? "শুনুন" : "Listen"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-300 hover:bg-slate-100"
              aria-label={bn ? "বন্ধ করুন" : "Close setup"}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
          <div
            className="h-full rounded-full bg-teal-600 transition-all"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>

        <div className="mt-6 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold">
                {bn ? "১. অ্যাপটি কে ব্যবহার করছেন?" : "1. Who is using SenseCanvas X?"}
              </h3>
              <div className="grid gap-3 sm:grid-cols-3">
                {(
                  [
                    { id: "learner", en: "Learner", bn: "শিক্ষার্থী" },
                    { id: "guardian", en: "Parent / Guardian", bn: "অভিভাবক" },
                    { id: "teacher", en: "Teacher / Educator", bn: "শিক্ষক" },
                  ] as Array<{ id: UserRole; en: string; bn: string }>
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDraft({ ...draft, role: item.id })}
                    className={`min-h-[60px] rounded-xl border-2 px-4 py-3 text-left font-bold transition ${
                      draft.role === item.id
                        ? "border-teal-600 bg-teal-50 text-teal-900"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {bn ? item.bn : item.en}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold">
                {bn ? "২. শ্রেণি ও বয়স নির্বাচন করুন" : "2. Age group and class level"}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="class-level-select" className="block text-sm font-semibold text-slate-700">
                    {bn ? "শ্রেণি / স্তর" : "Class Level"}
                  </label>
                  <select
                    id="class-level-select"
                    value={draft.classLevel}
                    onChange={(e) => setDraft({ ...draft, classLevel: e.target.value })}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 px-3 py-2 font-medium"
                  >
                    <option value="Class 6-8 (NCTB)">Class 6–8 (NCTB)</option>
                    <option value="Class 9-10 (NCTB)">Class 9–10 (NCTB)</option>
                    <option value="HSC / College">HSC / College</option>
                    <option value="University">University</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="pref-lang-select" className="block text-sm font-semibold text-slate-700">
                    {bn ? "প্রধান ভাষা" : "Preferred Language"}
                  </label>
                  <select
                    id="pref-lang-select"
                    value={draft.preferences.language}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        preferences: { ...draft.preferences, language: e.target.value as Language },
                      })
                    }
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 px-3 py-2 font-medium"
                  >
                    <option value="bn">বাংলা (Bangla First)</option>
                    <option value="en">English</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold">
                {bn
                  ? "৩. আপনার জন্য কোনগুলো সহায়ক? (একাধিক বাছাই করতে পারেন)"
                  : "3. What helps you learn best? (Combine as many as needed)"}
              </h3>
              <p className="text-sm text-slate-600">
                {bn
                  ? "কোনো মেডিকেল লেবেল ছাড়াই আপনার পছন্দের সহায়তাগুলো চালু করুন।"
                  : "A learner can have several needs at once — no diagnosis or label required."}
              </p>
              <div className="space-y-2.5">
                {checklistItems.map((item) => {
                  const checked = draft.needs[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleNeed(item.key)}
                      className={`flex min-h-[60px] w-full items-start gap-3 rounded-xl border-2 p-3.5 text-left transition ${
                        checked ? "border-teal-600 bg-teal-50" : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                          checked ? "border-teal-600 bg-teal-600 text-white" : "border-slate-400 bg-white"
                        }`}
                      >
                        {checked && <Check className="h-4 w-4" aria-hidden="true" />}
                      </span>
                      <span>
                        <span className="block font-bold">{bn ? item.qBn : item.qEn}</span>
                        <span className="mt-0.5 block text-xs text-slate-600">{bn ? item.hintBn : item.hintEn}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold">
                {bn ? "৪. আপনার পাঠের লাইভ প্রিভিউ" : "4. Live preview of your lesson style"}
              </h3>
              <p className="text-sm text-slate-600">
                {bn
                  ? "এটি কি আপনার জন্য আরামদায়ক মনে হচ্ছে? না হলে নিচে থেকে বদলাতে পারেন।"
                  : 'See how a lesson block looks with your chosen settings. Say "Yes, this feels right" or adjust.'}
              </p>
              <div
                className={`rounded-2xl border-2 p-5 ${
                  draft.preferences.highContrast
                    ? "border-yellow-400 bg-zinc-950 text-yellow-100"
                    : draft.needs.dyslexiaFriendly
                      ? "dyslexia-surface border-amber-300"
                      : "border-teal-200 bg-slate-50 text-slate-900"
                } ${
                  draft.preferences.fontSize === "xlarge"
                    ? "text-xl"
                    : draft.preferences.fontSize === "large"
                      ? "text-lg"
                      : "text-base"
                }`}
              >
                <span className="inline-block rounded-full bg-teal-700 px-2.5 py-0.5 text-xs font-bold text-white">
                  {bn ? PROFILE_PRESETS[draft.presetId].titleBn : PROFILE_PRESETS[draft.presetId].titleEn}
                </span>
                <p className="mt-3 font-medium">
                  {bn
                    ? "জুলাই মাসে ঢাকায় ৪১০ মিলিমিটার বৃষ্টিপাত হয়েছে, যা ছয় মাসের মধ্যে সর্বোচ্চ।"
                    : "Dhaka recorded 410 mm of rain in July — the highest peak across all six months."}
                </p>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold">
                {bn ? "৫. ঐচ্ছিক প্রিসেট ও গোপনীয়তা সম্মতি" : "5. Optional specialised presets & privacy consent"}
              </h3>
              <p className="text-sm text-slate-600">
                {bn
                  ? "আপনি চাইলে একটি দ্রুত প্রিসেট বেছে নিতে পারেন (সম্পূর্ণ ঐচ্ছিক)।"
                  : "Declaring a disability is completely optional. Normal mode works by default."}
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {(Object.keys(PROFILE_PRESETS) as ProfilePresetId[]).map((pid) => {
                  const p = PROFILE_PRESETS[pid];
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => applyPreset(pid)}
                      className={`min-h-[56px] rounded-xl border-2 p-3 text-left transition ${
                        draft.presetId === pid ? "border-teal-600 bg-teal-50" : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <div className="font-bold">{bn ? p.titleBn : p.titleEn}</div>
                      <div className="text-xs text-slate-600">{bn ? p.badgeBn : p.badgeEn}</div>
                    </button>
                  );
                })}
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <input
                  type="checkbox"
                  checked={draft.consentGiven}
                  onChange={(e) => setDraft({ ...draft, consentGiven: e.target.checked })}
                  className="mt-1 h-5 w-5 rounded border-slate-300 text-teal-600"
                />
                <span className="text-sm">
                  <span className="inline-flex items-center gap-1 font-bold text-slate-900">
                    <ShieldCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    {bn ? "লোকাল-ফার্স্ট সম্মতি" : "Local-first privacy consent"}
                  </span>
                  <span className="mt-0.5 block text-slate-600">
                    {bn
                      ? "আমার শেখার পছন্দসমূহ কেবল এই ডিভাইসে সংরক্ষিত থাকবে এবং কোনো মেডিকেল নির্ণয়ের জন্য ব্যবহৃত হবে না।"
                      : "Keep my preferences stored locally on this device. SenseCanvas X adapts support without diagnosing any condition."}
                  </span>
                </span>
              </label>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{bn ? "পিছনে" : "Back"}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              {bn ? "এড়িয়ে যান" : "Skip setup"}
            </button>
          </div>

          {step < 5 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800"
            >
              <span>{bn ? "পরবর্তী ধাপ" : "Continue"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>{bn ? "হ্যাঁ, এটিই ঠিক আছে" : "Yes, this feels right"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
