"use client";

import React, { useCallback, useEffect, useState } from "react";
import { INITIAL_AUDIT_LOG, INITIAL_LESSONS } from "@/data/curriculumLessons";
import {
  createDefaultProfile,
  PROFILE_PRESETS,
  recordLearningEvent,
} from "@/lib/adaptationEngine";
import {
  AuditEntry,
  ChartData,
  Language,
  LearnerProfile,
  Lesson,
  ProfilePresetId,
} from "@/types/sensecanvas";
import { AppTab, Navbar, PortalRole } from "@/components/Navbar";
import { OnboardingModal } from "@/components/OnboardingModal";
import { AISettingsModal } from "@/components/AISettingsModal";
import { AdaptiveLessonView } from "@/components/AdaptiveLessonView";
import { TextbookCaptureView } from "@/components/TextbookCaptureView";
import { JudgeDemoView } from "@/components/JudgeDemoView";
import { TeacherDashboardView } from "@/components/TeacherDashboardView";
import { ImpactModelView } from "@/components/ImpactModelView";
import { apiUrl } from "@/lib/apiClient";

const PROFILE_STORAGE_KEY = "sensecanvas_x_profile_v1";
const AI_KEY_STORAGE_KEY = "sensecanvas_x_ai_key_v1";

interface HealthStatus {
  backend: string;
  storage: string;
  aiProvider: string;
  aiModel: string;
  counts?: { lessons: number; pendingReviews: number; auditEntries: number };
}

export default function SenseCanvasHomePage() {
  const [portal, setPortal] = useState<PortalRole>("student");
  const [activeTab, setActiveTab] = useState<AppTab>("learn");
  const [lessons, setLessons] = useState<Lesson[]>(INITIAL_LESSONS);
  const [activeLessonId, setActiveLessonId] = useState<string>(INITIAL_LESSONS[0].id);
  const [profile, setProfile] = useState<LearnerProfile>(() => createDefaultProfile("standard"));
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(INITIAL_AUDIT_LOG);
  const [onboardingOpen, setOnboardingOpen] = useState<boolean>(false);
  const [aiSettingsOpen, setAiSettingsOpen] = useState<boolean>(false);
  const [runtimeApiKey, setRuntimeApiKey] = useState<string>("");
  const [health, setHealth] = useState<HealthStatus | null>(null);

  const refreshHealth = useCallback(async (keyOverride?: string) => {
    try {
      const keyToUse = keyOverride ?? runtimeApiKey;
      const res = await fetch(apiUrl("/api/health"), {
        cache: "no-store",
        headers: keyToUse ? { "x-sensecanvas-ai-key": keyToUse } : undefined,
      });
      if (res.ok) {
        const data = (await res.json()) as HealthStatus;
        setHealth(data);
      }
    } catch {
      setHealth(null);
    }
  }, [runtimeApiKey]);

  // Hydrate saved profile + load server database state on mount
  useEffect(() => {
    let loadedKey = "";
    try {
      const savedKey = window.localStorage.getItem(AI_KEY_STORAGE_KEY);
      if (savedKey) {
        loadedKey = savedKey;
        setRuntimeApiKey(savedKey);
      }
      const saved = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as LearnerProfile;
        if (parsed && parsed.preferences && parsed.needs) {
          setProfile(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }

    // Load lessons & audit log from backend API
    fetch(apiUrl("/api/lessons"), { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { lessons?: Lesson[]; auditLog?: AuditEntry[] } | null) => {
        if (data?.lessons && data.lessons.length > 0) {
          setLessons(data.lessons);
          setActiveLessonId(data.lessons[0].id);
        }
        if (data?.auditLog) {
          setAuditLog(data.auditLog);
        }
      })
      .catch(() => undefined);

    void refreshHealth(loadedKey);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, [refreshHealth]);

  const persistProfile = (next: LearnerProfile) => {
    setProfile(next);
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
    // Persist asynchronously to backend API
    fetch(apiUrl("/api/profile"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile: next }),
    }).catch(() => undefined);
  };

  const handlePortalChange = (nextPortal: PortalRole) => {
    setPortal(nextPortal);
    if (nextPortal === "student") setActiveTab("learn");
    else if (nextPortal === "teacher") setActiveTab("teacher");
    else setActiveTab("demo");
  };

  const language: Language = profile.preferences.language;

  const handleToggleLanguage = () => {
    const nextLang: Language = language === "bn" ? "en" : "bn";
    persistProfile({
      ...profile,
      preferences: { ...profile.preferences, language: nextLang },
    });
  };

  const handleSwitchPreset = (presetId: ProfilePresetId) => {
    const preset = PROFILE_PRESETS[presetId];
    persistProfile({
      ...profile,
      presetId,
      needs: { ...preset.needs },
      preferences: {
        ...profile.preferences,
        ...preset.preferencesPatch,
      },
    });
  };

  const handleRecordEvent = (
    type: "replay" | "speed_change" | "quiz_answer" | "help_request" | "point_step" | "voice_command",
    detail: string
  ) => {
    persistProfile(recordLearningEvent(profile, type, detail));
  };

  const handleUpdateChartInLesson = async (lessonId: string, blockId: string, nextChart: ChartData) => {
    setLessons((prev) =>
      prev.map((l) =>
        l.id !== lessonId
          ? l
          : {
              ...l,
              blocks: l.blocks.map((b) =>
                b.id !== blockId
                  ? b
                  : {
                      ...b,
                      reviewStatus: nextChart.verifiedByTeacher ? "approved" : b.reviewStatus,
                      confidenceScore: nextChart.overallConfidence,
                      representations: { ...b.representations, graphData: nextChart },
                    }
              ),
            }
      )
    );

    try {
      const res = await fetch(apiUrl("/api/lessons/confirm-chart"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId, blockId, chart: nextChart }),
      });
      if (res.ok) {
        const data = (await res.json()) as { lessons: Lesson[]; auditLog: AuditEntry[] };
        setLessons(data.lessons);
        setAuditLog(data.auditLog);
      }
    } catch {
      // local state already updated
    }
  };

  const handleApproveBlock = async (
    lessonId: string,
    blockId: string,
    updatedBn?: string,
    updatedSimplifiedEn?: string
  ) => {
    try {
      const res = await fetch(apiUrl("/api/teacher/approve"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId, blockId, updatedBn, updatedSimplifiedEn }),
      });
      if (res.ok) {
        const data = (await res.json()) as { lessons: Lesson[]; auditLog: AuditEntry[] };
        setLessons(data.lessons);
        setAuditLog(data.auditLog);
        void refreshHealth();
        return;
      }
    } catch {
      // ignore and fall back to local update
    }

    setLessons((prev) =>
      prev.map((l) =>
        l.id !== lessonId
          ? l
          : {
              ...l,
              blocks: l.blocks.map((b) =>
                b.id !== blockId ? b : { ...b, reviewStatus: "approved", confidenceScore: 1 }
              ),
            }
      )
    );
  };

  const handleCreateLessonFromTeacher = async (newLesson: Lesson) => {
    try {
      const res = await fetch(apiUrl("/api/lessons"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lesson: newLesson,
          runtimeApiKey: runtimeApiKey || undefined,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { lesson: Lesson; auditLog: AuditEntry[] };
        setLessons((prev) => [data.lesson, ...prev]);
        setActiveLessonId(data.lesson.id);
        setAuditLog(data.auditLog);
        setPortal("student");
        setActiveTab("learn");
        void refreshHealth();
        return;
      }
    } catch {
      // offline fallback
    }

    setLessons((prev) => [newLesson, ...prev]);
    setActiveLessonId(newLesson.id);
    setPortal("student");
    setActiveTab("learn");
  };

  const handleLessonExtracted = (extracted: Lesson, updatedAudit?: AuditEntry[]) => {
    setLessons((prev) => [extracted, ...prev.filter((l) => l.id !== extracted.id)]);
    setActiveLessonId(extracted.id);
    if (updatedAudit) setAuditLog(updatedAudit);
    setPortal("student");
    setActiveTab("learn");
    void refreshHealth();
  };

  const handleSaveApiKey = (key: string) => {
    setRuntimeApiKey(key);
    try {
      if (key) window.localStorage.setItem(AI_KEY_STORAGE_KEY, key);
      else window.localStorage.removeItem(AI_KEY_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    void refreshHealth(key);
  };

  const activeLesson = lessons.find((l) => l.id === activeLessonId) ?? lessons[0];
  const highContrast = profile.preferences.highContrast;
  const aiStatusLabel = health
    ? `Backend + AI (${health.aiProvider})`
    : "Backend + AI";

  return (
    <div
      className={`min-h-screen transition-colors ${
        highContrast
          ? "high-contrast-surface"
          : profile.needs.dyslexiaFriendly
            ? "dyslexia-surface"
            : "bg-slate-50 text-slate-900"
      }`}
    >
      <Navbar
        portal={portal}
        onPortalChange={handlePortalChange}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        language={language}
        onToggleLanguage={handleToggleLanguage}
        profile={profile}
        onOpenOnboarding={() => setOnboardingOpen(true)}
        onOpenAISettings={() => setAiSettingsOpen(true)}
        aiStatusLabel={aiStatusLabel}
        backendOnline={Boolean(health)}
      />

      <main id="main-content" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === "learn" && (
          <AdaptiveLessonView
            lesson={activeLesson}
            lessons={lessons}
            onSelectLesson={setActiveLessonId}
            profile={profile}
            onUpdateProfile={persistProfile}
            onSwitchPreset={handleSwitchPreset}
            onUpdateChartInLesson={handleUpdateChartInLesson}
            onRecordEvent={handleRecordEvent}
            language={language}
            runtimeApiKey={runtimeApiKey}
          />
        )}

        {activeTab === "capture" && (
          <TextbookCaptureView
            language={language}
            runtimeApiKey={runtimeApiKey}
            onLessonExtracted={handleLessonExtracted}
          />
        )}

        {activeTab === "demo" && (
          <JudgeDemoView
            lesson={lessons[0]}
            language={language}
            onActivateProfileAndLearn={(presetId) => {
              handleSwitchPreset(presetId);
              setActiveLessonId(lessons[0].id);
              setPortal("student");
              setActiveTab("learn");
            }}
          />
        )}

        {activeTab === "teacher" && (
          <TeacherDashboardView
            lessons={lessons}
            auditLog={auditLog}
            profile={profile}
            language={language}
            onApproveBlock={handleApproveBlock}
            onCreateLesson={handleCreateLessonFromTeacher}
          />
        )}

        {activeTab === "impact" && <ImpactModelView language={language} />}
      </main>

      <footer
        className={`mt-12 border-t py-6 text-center text-xs ${
          highContrast ? "border-yellow-400 text-zinc-300" : "border-slate-200 text-slate-500"
        }`}
      >
        <p className="font-semibold">
          SenseCanvas X: Education Without Barriers • One lesson. Every learner.
        </p>
        <p className="mt-1">
          Full-Stack Next.js App Router + Zod-Validated AI API + Persistent JSON Store • SDG 4.5, 4.a, 10.2 & 10.3
        </p>
      </footer>

      <OnboardingModal
        isOpen={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
        profile={profile}
        onSaveProfile={persistProfile}
        language={language}
      />

      <AISettingsModal
        isOpen={aiSettingsOpen}
        onClose={() => setAiSettingsOpen(false)}
        language={language}
        runtimeApiKey={runtimeApiKey}
        onSaveApiKey={handleSaveApiKey}
        health={health}
      />
    </div>
  );
}
