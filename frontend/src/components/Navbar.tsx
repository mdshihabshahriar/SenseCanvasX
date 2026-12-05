"use client";

import React from "react";
import {
  BookOpen,
  Camera,
  SlidersHorizontal,
  Sparkles,
  Users,
  BarChart3,
  Globe,
  GraduationCap,
  Cpu,
  Award,
} from "lucide-react";
import { Language, LearnerProfile } from "@/types/sensecanvas";
import { PROFILE_PRESETS } from "@/lib/adaptationEngine";

export type PortalRole = "student" | "teacher" | "judge";
export type AppTab = "learn" | "capture" | "demo" | "teacher" | "impact";

interface NavbarProps {
  portal: PortalRole;
  onPortalChange: (portal: PortalRole) => void;
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  language: Language;
  onToggleLanguage: () => void;
  profile: LearnerProfile;
  onOpenOnboarding: () => void;
  onOpenAISettings: () => void;
  aiStatusLabel: string;
  backendOnline: boolean;
}

export function Navbar({
  portal,
  onPortalChange,
  activeTab,
  onTabChange,
  language,
  onToggleLanguage,
  profile,
  onOpenOnboarding,
  onOpenAISettings,
  aiStatusLabel,
  backendOnline,
}: NavbarProps) {
  const bn = language === "bn";
  const highContrast = profile.preferences.highContrast;
  const preset = PROFILE_PRESETS[profile.presetId];

  const portalTabs: Record<
    PortalRole,
    Array<{ id: AppTab; labelEn: string; labelBn: string; icon: React.ReactNode }>
  > = {
    student: [
      { id: "learn", labelEn: "My Lessons", labelBn: "আমার পাঠ", icon: <BookOpen className="h-4 w-4" aria-hidden="true" /> },
      { id: "capture", labelEn: "Scan Textbook (AI)", labelBn: "বই স্ক্যান (AI)", icon: <Camera className="h-4 w-4" aria-hidden="true" /> },
    ],
    teacher: [
      { id: "teacher", labelEn: "Review & Publish Studio", labelBn: "পর্যালোচনা ও পাঠ প্রকাশ", icon: <Users className="h-4 w-4" aria-hidden="true" /> },
      { id: "capture", labelEn: "Extract Page (AI)", labelBn: "পাতা বিশ্লেষণ (AI)", icon: <Camera className="h-4 w-4" aria-hidden="true" /> },
    ],
    judge: [
      { id: "demo", labelEn: "5-Profile Live Demo", labelBn: "৫-প্রোফাইল লাইভ ডেমো", icon: <Sparkles className="h-4 w-4" aria-hidden="true" /> },
      { id: "impact", labelEn: "Architecture, AI & SDG", labelBn: "আর্কিটেকচার, AI ও SDG", icon: <BarChart3 className="h-4 w-4" aria-hidden="true" /> },
    ],
  };

  const roles: Array<{
    id: PortalRole;
    labelEn: string;
    labelBn: string;
    icon: React.ReactNode;
    activeClass: string;
  }> = [
    {
      id: "student",
      labelEn: "Student Portal",
      labelBn: "শিক্ষার্থী পোর্টাল",
      icon: <GraduationCap className="h-4 w-4" aria-hidden="true" />,
      activeClass: "bg-teal-700 text-white shadow-sm",
    },
    {
      id: "teacher",
      labelEn: "Teacher Studio",
      labelBn: "শিক্ষক প্যানেল",
      icon: <Users className="h-4 w-4" aria-hidden="true" />,
      activeClass: "bg-indigo-700 text-white shadow-sm",
    },
    {
      id: "judge",
      labelEn: "Platform Preview",
      labelBn: "প্ল্যাটফর্ম প্রিভিউ",
      icon: <Award className="h-4 w-4" aria-hidden="true" />,
      activeClass: "bg-amber-600 text-white shadow-sm",
    },
  ];

  const tabs = portalTabs[portal];

  return (
    <header
      className={`sticky top-0 z-40 border-b ${
        highContrast
          ? "border-yellow-400 bg-zinc-950 text-yellow-200"
          : "border-slate-200 bg-white/95 text-slate-900 backdrop-blur"
      }`}
    >
      {/* Top Row: Brand + Explicit Role Switcher + Status/Controls */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl font-extrabold ${
              highContrast ? "bg-yellow-400 text-zinc-950" : "bg-teal-600 text-white"
            }`}
            aria-hidden="true"
          >
            SX
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight">SenseCanvas X</span>
              <span
                className={`hidden rounded-full px-2 py-0.5 text-[11px] font-bold sm:inline-block ${
                  highContrast ? "bg-yellow-400/20 text-yellow-300" : "bg-teal-50 text-teal-800"
                }`}
              >
                {bn ? "এক পাঠ। সবার জন্য।" : "One lesson. Every learner."}
              </span>
            </div>
            <p className={`text-xs ${highContrast ? "text-zinc-300" : "text-slate-500"}`}>
              {portal === "student"
                ? bn
                  ? `শিক্ষার্থী মোড • ${preset.titleBn}`
                  : `Student View • ${preset.titleEn}`
                : portal === "teacher"
                  ? bn
                    ? "শিক্ষক ও বিশেষজ্ঞ কর্মক্ষেত্র — পাঠ তৈরি ও অনুমোদন"
                    : "Teacher & Specialist Workspace — Author & Review"
                  : bn
                    ? "হ্যাকাথন বিচারক মোড — ৫ প্রোফাইল তুলনা ও সিস্টেম আর্কিটেকচার"
                    : "Judge Showcase — 5-Profile Live Comparison & Architecture"}
            </p>
          </div>
        </div>

        {/* Role Switcher (Separates Student vs Teacher vs Judge cleanly) */}
        <div
          role="group"
          aria-label={bn ? "ব্যবহারকারীর ধরন পরিবর্তন করুন" : "Switch portal role"}
          className={`flex flex-wrap items-center gap-1 rounded-2xl border p-1 ${
            highContrast ? "border-yellow-400 bg-zinc-900" : "border-slate-200 bg-slate-100"
          }`}
        >
          {roles.map((r) => {
            const isActive = portal === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => onPortalChange(r.id)}
                aria-pressed={isActive}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                  isActive
                    ? highContrast
                      ? "bg-yellow-400 text-zinc-950"
                      : r.activeClass
                    : highContrast
                      ? "text-zinc-200 hover:bg-zinc-800"
                      : "text-slate-700 hover:bg-white"
                }`}
              >
                {r.icon}
                <span>{bn ? r.labelBn : r.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Right Controls: AI/Backend Status + Language + Student Setup */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenAISettings}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${
              highContrast
                ? "border-yellow-400 bg-zinc-900 text-yellow-200"
                : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
            title="Configure Backend & AI Engine"
          >
            <span
              className={`h-2 w-2 rounded-full ${backendOnline ? "bg-emerald-500" : "bg-amber-500"}`}
              aria-hidden="true"
            />
            <Cpu className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            <span className="hidden md:inline">{aiStatusLabel}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={bn ? "Switch language to English" : "ভাষা বাংলায় পরিবর্তন করুন"}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold ${
              highContrast
                ? "border-yellow-400 bg-zinc-900 text-yellow-300"
                : "border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100"
            }`}
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>{bn ? "বাংলা | EN" : "EN | বাংলা"}</span>
          </button>

          {portal === "student" && (
            <button
              type="button"
              onClick={onOpenOnboarding}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold ${
                highContrast
                  ? "border-yellow-400 bg-zinc-900 text-white"
                  : "border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>{bn ? "শেখার সেটআপ" : "My Setup"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Sub-navigation bar strictly scoped to the active portal */}
      <div
        className={`border-t px-4 py-2 ${
          highContrast ? "border-zinc-800 bg-zinc-900" : "border-slate-100 bg-slate-50/80"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <nav aria-label="Workspace navigation" className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-1.5 text-sm font-bold transition ${
                    active
                      ? highContrast
                        ? "bg-yellow-400 text-zinc-950"
                        : portal === "teacher"
                          ? "bg-indigo-700 text-white"
                          : portal === "judge"
                            ? "bg-amber-600 text-white"
                            : "bg-teal-700 text-white"
                      : highContrast
                        ? "text-zinc-200 hover:bg-zinc-800"
                        : "text-slate-700 hover:bg-white"
                  }`}
                >
                  {tab.icon}
                  <span>{bn ? tab.labelBn : tab.labelEn}</span>
                </button>
              );
            })}
          </nav>

          <span className={`text-xs font-medium ${highContrast ? "text-zinc-400" : "text-slate-500"}`}>
            {portal === "student"
              ? bn
                ? "শিক্ষার্থীরা বিনামূল্যে ব্যবহার করতে পারে • শুধু শেখার সরঞ্জাম"
                : "Free for students • Distraction-free learning tools only"
              : portal === "teacher"
                ? bn
                  ? "শিক্ষক অনুমোদন ছাড়া কোনো AI পরিবর্তন শিক্ষার্থীদের কাছে যায় না"
                  : "Human-in-the-loop: teachers verify AI adaptations & chart numbers"
                : bn
                  ? "বিচারকদের জন্য ৩ মিনিটের লাইভ ডেমো ভিউ"
                  : "Judge view: compare all 5 accessibility modes side by side"}
          </span>
        </div>
      </div>
    </header>
  );
}
