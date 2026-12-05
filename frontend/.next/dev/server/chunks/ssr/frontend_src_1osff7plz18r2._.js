(()=>{"use strict";module.exports=["[project]/frontend/src/app/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SenseCanvasHomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$curriculumLessons$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/curriculumLessons.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/adaptationEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/components/Navbar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$OnboardingModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/components/OnboardingModal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$AISettingsModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/components/AISettingsModal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$AdaptiveLessonView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/components/AdaptiveLessonView.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$TextbookCaptureView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/components/TextbookCaptureView.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$JudgeDemoView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/components/JudgeDemoView.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$TeacherDashboardView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/components/TeacherDashboardView.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$ImpactModelView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/components/ImpactModelView.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/apiClient.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
const PROFILE_STORAGE_KEY = "sensecanvas_x_profile_v1";
const AI_KEY_STORAGE_KEY = "sensecanvas_x_ai_key_v1";
function SenseCanvasHomePage() {
    const [portal, setPortal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("student");
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("learn");
    const [lessons, setLessons] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$curriculumLessons$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_LESSONS"]);
    const [activeLessonId, setActiveLessonId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$curriculumLessons$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_LESSONS"][0].id);
    const [profile, setProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createDefaultProfile"])("standard"));
    const [auditLog, setAuditLog] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$curriculumLessons$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_AUDIT_LOG"]);
    const [onboardingOpen, setOnboardingOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [aiSettingsOpen, setAiSettingsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [runtimeApiKey, setRuntimeApiKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [health, setHealth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const refreshHealth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (keyOverride)=>{
        try {
            const keyToUse = keyOverride ?? runtimeApiKey;
            const res = await fetch((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiUrl"])("/api/health"), {
                cache: "no-store",
                headers: keyToUse ? {
                    "x-sensecanvas-ai-key": keyToUse
                } : undefined
            });
            if (res.ok) {
                const data = await res.json();
                setHealth(data);
            }
        } catch  {
            setHealth(null);
        }
    }, [
        runtimeApiKey
    ]);
    // Hydrate saved profile + load server database state on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let loadedKey = "";
        try {
            const savedKey = window.localStorage.getItem(AI_KEY_STORAGE_KEY);
            if (savedKey) {
                loadedKey = savedKey;
                setRuntimeApiKey(savedKey);
            }
            const saved = window.localStorage.getItem(PROFILE_STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (parsed && parsed.preferences && parsed.needs) {
                    setProfile(parsed);
                }
            }
        } catch  {
        // ignore storage errors
        }
        // Load lessons & audit log from backend API
        fetch((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiUrl"])("/api/lessons"), {
            cache: "no-store"
        }).then((res)=>res.ok ? res.json() : null).then((data)=>{
            if (data?.lessons && data.lessons.length > 0) {
                setLessons(data.lessons);
                setActiveLessonId(data.lessons[0].id);
            }
            if (data?.auditLog) {
                setAuditLog(data.auditLog);
            }
        }).catch(()=>undefined);
        void refreshHealth(loadedKey);
        if ("serviceWorker" in navigator) {
            navigator.serviceWorker.register("/sw.js").catch(()=>undefined);
        }
    }, [
        refreshHealth
    ]);
    const persistProfile = (next)=>{
        setProfile(next);
        try {
            window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(next));
        } catch  {
        // ignore quota errors
        }
        // Persist asynchronously to backend API
        fetch((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiUrl"])("/api/profile"), {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                profile: next
            })
        }).catch(()=>undefined);
    };
    const handlePortalChange = (nextPortal)=>{
        setPortal(nextPortal);
        if (nextPortal === "student") setActiveTab("learn");
        else if (nextPortal === "teacher") setActiveTab("teacher");
        else setActiveTab("demo");
    };
    const language = profile.preferences.language;
    const handleToggleLanguage = ()=>{
        const nextLang = language === "bn" ? "en" : "bn";
        persistProfile({
            ...profile,
            preferences: {
                ...profile.preferences,
                language: nextLang
            }
        });
    };
    const handleSwitchPreset = (presetId)=>{
        const preset = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][presetId];
        persistProfile({
            ...profile,
            presetId,
            needs: {
                ...preset.needs
            },
            preferences: {
                ...profile.preferences,
                ...preset.preferencesPatch
            }
        });
    };
    const handleRecordEvent = (type, detail)=>{
        persistProfile((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["recordLearningEvent"])(profile, type, detail));
    };
    const handleUpdateChartInLesson = async (lessonId, blockId, nextChart)=>{
        setLessons((prev)=>prev.map((l)=>l.id !== lessonId ? l : {
                    ...l,
                    blocks: l.blocks.map((b)=>b.id !== blockId ? b : {
                            ...b,
                            reviewStatus: nextChart.verifiedByTeacher ? "approved" : b.reviewStatus,
                            confidenceScore: nextChart.overallConfidence,
                            representations: {
                                ...b.representations,
                                graphData: nextChart
                            }
                        })
                }));
        try {
            const res = await fetch((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiUrl"])("/api/lessons/confirm-chart"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    lessonId,
                    blockId,
                    chart: nextChart
                })
            });
            if (res.ok) {
                const data = await res.json();
                setLessons(data.lessons);
                setAuditLog(data.auditLog);
            }
        } catch  {
        // local state already updated
        }
    };
    const handleApproveBlock = async (lessonId, blockId, updatedBn, updatedSimplifiedEn)=>{
        try {
            const res = await fetch((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiUrl"])("/api/teacher/approve"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    lessonId,
                    blockId,
                    updatedBn,
                    updatedSimplifiedEn
                })
            });
            if (res.ok) {
                const data = await res.json();
                setLessons(data.lessons);
                setAuditLog(data.auditLog);
                void refreshHealth();
                return;
            }
        } catch  {
        // ignore and fall back to local update
        }
        setLessons((prev)=>prev.map((l)=>l.id !== lessonId ? l : {
                    ...l,
                    blocks: l.blocks.map((b)=>b.id !== blockId ? b : {
                            ...b,
                            reviewStatus: "approved",
                            confidenceScore: 1
                        })
                }));
    };
    const handleCreateLessonFromTeacher = async (newLesson)=>{
        try {
            const res = await fetch((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiUrl"])("/api/lessons"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    lesson: newLesson,
                    runtimeApiKey: runtimeApiKey || undefined
                })
            });
            if (res.ok) {
                const data = await res.json();
                setLessons((prev)=>[
                        data.lesson,
                        ...prev
                    ]);
                setActiveLessonId(data.lesson.id);
                setAuditLog(data.auditLog);
                setPortal("student");
                setActiveTab("learn");
                void refreshHealth();
                return;
            }
        } catch  {
        // offline fallback
        }
        setLessons((prev)=>[
                newLesson,
                ...prev
            ]);
        setActiveLessonId(newLesson.id);
        setPortal("student");
        setActiveTab("learn");
    };
    const handleLessonExtracted = (extracted, updatedAudit)=>{
        setLessons((prev)=>[
                extracted,
                ...prev.filter((l)=>l.id !== extracted.id)
            ]);
        setActiveLessonId(extracted.id);
        if (updatedAudit) setAuditLog(updatedAudit);
        setPortal("student");
        setActiveTab("learn");
        void refreshHealth();
    };
    const handleSaveApiKey = (key)=>{
        setRuntimeApiKey(key);
        try {
            if (key) window.localStorage.setItem(AI_KEY_STORAGE_KEY, key);
            else window.localStorage.removeItem(AI_KEY_STORAGE_KEY);
        } catch  {
        // ignore storage errors
        }
        void refreshHealth(key);
    };
    const activeLesson = lessons.find((l)=>l.id === activeLessonId) ?? lessons[0];
    const highContrast = profile.preferences.highContrast;
    const aiStatusLabel = health ? `Backend + AI (${health.aiProvider})` : "Backend + AI";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `min-h-screen transition-colors ${highContrast ? "high-contrast-surface" : profile.needs.dyslexiaFriendly ? "dyslexia-surface" : "bg-slate-50 text-slate-900"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Navbar"], {
                portal: portal,
                onPortalChange: handlePortalChange,
                activeTab: activeTab,
                onTabChange: setActiveTab,
                language: language,
                onToggleLanguage: handleToggleLanguage,
                profile: profile,
                onOpenOnboarding: ()=>setOnboardingOpen(true),
                onOpenAISettings: ()=>setAiSettingsOpen(true),
                aiStatusLabel: aiStatusLabel,
                backendOnline: Boolean(health)
            }, void 0, false, {
                fileName: "[project]/frontend/src/app/page.tsx",
                lineNumber: 300,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                id: "main-content",
                className: "mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8",
                children: [
                    activeTab === "learn" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$AdaptiveLessonView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AdaptiveLessonView"], {
                        lesson: activeLesson,
                        lessons: lessons,
                        onSelectLesson: setActiveLessonId,
                        profile: profile,
                        onUpdateProfile: persistProfile,
                        onSwitchPreset: handleSwitchPreset,
                        onUpdateChartInLesson: handleUpdateChartInLesson,
                        onRecordEvent: handleRecordEvent,
                        language: language,
                        runtimeApiKey: runtimeApiKey
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/app/page.tsx",
                        lineNumber: 316,
                        columnNumber: 11
                    }, this),
                    activeTab === "capture" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$TextbookCaptureView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TextbookCaptureView"], {
                        language: language,
                        runtimeApiKey: runtimeApiKey,
                        onLessonExtracted: handleLessonExtracted
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/app/page.tsx",
                        lineNumber: 331,
                        columnNumber: 11
                    }, this),
                    activeTab === "demo" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$JudgeDemoView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["JudgeDemoView"], {
                        lesson: lessons[0],
                        language: language,
                        onActivateProfileAndLearn: (presetId)=>{
                            handleSwitchPreset(presetId);
                            setActiveLessonId(lessons[0].id);
                            setPortal("student");
                            setActiveTab("learn");
                        }
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/app/page.tsx",
                        lineNumber: 339,
                        columnNumber: 11
                    }, this),
                    activeTab === "teacher" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$TeacherDashboardView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TeacherDashboardView"], {
                        lessons: lessons,
                        auditLog: auditLog,
                        profile: profile,
                        language: language,
                        onApproveBlock: handleApproveBlock,
                        onCreateLesson: handleCreateLessonFromTeacher
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/app/page.tsx",
                        lineNumber: 352,
                        columnNumber: 11
                    }, this),
                    activeTab === "impact" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$ImpactModelView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ImpactModelView"], {
                        language: language
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/app/page.tsx",
                        lineNumber: 362,
                        columnNumber: 36
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/app/page.tsx",
                lineNumber: 314,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: `mt-12 border-t py-6 text-center text-xs ${highContrast ? "border-yellow-400 text-zinc-300" : "border-slate-200 text-slate-500"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-semibold",
                        children: "SenseCanvas X: Education Without Barriers • One lesson. Every learner."
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/app/page.tsx",
                        lineNumber: 370,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1",
                        children: "Full-Stack Next.js App Router + Zod-Validated AI API + Persistent JSON Store • SDG 4.5, 4.a, 10.2 & 10.3"
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/app/page.tsx",
                        lineNumber: 373,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/app/page.tsx",
                lineNumber: 365,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$OnboardingModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["OnboardingModal"], {
                isOpen: onboardingOpen,
                onClose: ()=>setOnboardingOpen(false),
                profile: profile,
                onSaveProfile: persistProfile,
                language: language
            }, void 0, false, {
                fileName: "[project]/frontend/src/app/page.tsx",
                lineNumber: 378,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$AISettingsModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AISettingsModal"], {
                isOpen: aiSettingsOpen,
                onClose: ()=>setAiSettingsOpen(false),
                language: language,
                runtimeApiKey: runtimeApiKey,
                onSaveApiKey: handleSaveApiKey,
                health: health
            }, void 0, false, {
                fileName: "[project]/frontend/src/app/page.tsx",
                lineNumber: 386,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/src/app/page.tsx",
        lineNumber: 291,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/src/components/AISettingsModal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AISettingsModal",
    ()=>AISettingsModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/cpu.mjs [app-ssr] (ecmascript) <export default as Cpu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/database.mjs [app-ssr] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2d$round$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__KeyRound$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/key-round.mjs [app-ssr] (ecmascript) <export default as KeyRound>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-ssr] (ecmascript) <export default as CheckCircle2>");
"use client";
;
;
;
function AISettingsModal({ isOpen, onClose, language, runtimeApiKey, onSaveApiKey, health }) {
    const [keyDraft, setKeyDraft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(runtimeApiKey);
    if (!isOpen) return null;
    const bn = language === "bn";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "ai-settings-title",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-4 border-b border-slate-200 pb-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "ai-settings-title",
                                    className: "flex items-center gap-2 text-xl font-extrabold",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__["Cpu"], {
                                            className: "h-5 w-5 text-teal-700",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 46,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: bn ? "ব্যাকএন্ড ও AI ইঞ্জিন অবস্থা" : "Backend API & AI Engine Architecture"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 47,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                    lineNumber: 45,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs text-slate-600",
                                    children: bn ? "SenseCanvas X কোথায় AI এবং কোথায় ডেটাবেস ব্যবহার করে তা এখানে দেখুন।" : "Inspect live Next.js API routes, persistent storage, and Zod-validated AI pipelines."
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                    lineNumber: 49,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                            lineNumber: 44,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: onClose,
                            "aria-label": "Close",
                            className: "inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-300 hover:bg-slate-100",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "h-5 w-5",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                lineNumber: 61,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-4 space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-xl border border-emerald-200 bg-emerald-50/70 p-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-950",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                                                    className: "h-4 w-4 text-emerald-700",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 70,
                                                    columnNumber: 17
                                                }, this),
                                                bn ? "সার্ভার ব্যাকএন্ড সংযুক্ত" : "Next.js Full-Stack Backend Active"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 69,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2.5 py-0.5 text-xs font-bold text-white",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                    className: "h-3 w-3",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 74,
                                                    columnNumber: 17
                                                }, this),
                                                health?.backend ?? "online"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 73,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                    lineNumber: 68,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "mt-2 space-y-1 text-xs text-slate-700",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                "• ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: "Persistence:"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 79,
                                                    columnNumber: 21
                                                }, this),
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                    children: health?.storage ?? "data/sensecanvas-db.json"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 79,
                                                    columnNumber: 51
                                                }, this),
                                                " (Lessons, Profiles, Audit Log)"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 79,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                "• ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: "REST Routes:"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 80,
                                                    columnNumber: 21
                                                }, this),
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                    children: "/api/lessons"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 80,
                                                    columnNumber: 51
                                                }, this),
                                                ", ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                    children: "/api/profile"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 80,
                                                    columnNumber: 78
                                                }, this),
                                                ", ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                    children: "/api/teacher/approve"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 80,
                                                    columnNumber: 105
                                                }, this),
                                                ", ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                    children: "/api/charts/confirm"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 80,
                                                    columnNumber: 140
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 80,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                "• ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: "AI Endpoints:"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 81,
                                                    columnNumber: 21
                                                }, this),
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                    children: "/api/ai/extract-chart"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 81,
                                                    columnNumber: 52
                                                }, this),
                                                " (Vision OCR), ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                    children: "/api/ai/tutor"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 81,
                                                    columnNumber: 101
                                                }, this),
                                                " (Grounded RAG), ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                    children: "/api/lessons"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 81,
                                                    columnNumber: 144
                                                }, this),
                                                " (Adaptive Rewriting)"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 81,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "font-extrabold uppercase tracking-wider text-slate-700",
                                    children: bn ? "কীভাবে AI ও নিজস্ব লজিক একসাথে কাজ করে" : "Hybrid AI + Deterministic Architecture (§5 & §22)"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                    lineNumber: 87,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "mt-2 space-y-1.5 text-slate-700",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                "1. ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: "Vision Chart Extraction (AI):"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 91,
                                                    columnNumber: 22
                                                }, this),
                                                " Extracts chart type, axes & data points into Zod-validated JSON."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 91,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                "2. ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: "Adaptive Rewriting (AI):"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 92,
                                                    columnNumber: 22
                                                }, this),
                                                " Rewrites paragraphs into Bangla, simplified (≤10 words), literal, & dyslexia chunks."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 92,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                "3. ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: "Curriculum RAG Tutor (AI):"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 93,
                                                    columnNumber: 22
                                                }, this),
                                                " Answers student questions strictly from retrieved lesson blocks."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 93,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                "4. ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: "Sonification & Haptics (Deterministic Code):"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 94,
                                                    columnNumber: 22
                                                }, this),
                                                " Zero-latency offline Web Audio + Vibration mapping."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 94,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                    lineNumber: 90,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                            lineNumber: 86,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-xl border border-slate-200 p-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    htmlFor: "ai-key-input",
                                    className: "flex items-center gap-1.5 text-sm font-extrabold text-slate-900",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2d$round$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__KeyRound$3e$__["KeyRound"], {
                                            className: "h-4 w-4 text-amber-600",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 101,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: bn ? "লাইভ Gemini / OpenAI API Key (ঐচ্ছিক)" : "Optional Live Gemini or OpenAI API Key"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 102,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                    lineNumber: 100,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs text-slate-600",
                                    children: bn ? "কী না দিলে সিস্টেম স্বয়ংক্রিয়ভাবে লোকাল ফলব্যাক ইঞ্জিনে চলবে। লাইভ ভিশন AI টেস্ট করতে চাইলে GEMINI_API_KEY (AIza...) বা OpenAI (sk-...) দিন।" : "Without a key, the backend uses deterministic local fallbacks so demos never fail. Paste a Gemini (AIza...) or OpenAI (sk-...) key or set GEMINI_API_KEY in .env.local to test live Vision & LLM rewriting."
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                    lineNumber: 108,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 flex gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            id: "ai-key-input",
                                            type: "password",
                                            value: keyDraft,
                                            onChange: (e)=>setKeyDraft(e.target.value),
                                            placeholder: "AIza... or sk-... (optional)",
                                            className: "min-h-[42px] flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 114,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>{
                                                onSaveApiKey(keyDraft.trim());
                                                onClose();
                                            },
                                            className: "min-h-[42px] rounded-xl bg-teal-700 px-4 py-2 text-xs font-extrabold text-white hover:bg-teal-800",
                                            children: bn ? "সংরক্ষণ করুন" : "Apply"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 122,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                    lineNumber: 113,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                            className: "h-3.5 w-3.5 text-teal-700",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 134,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                "Active engine: ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: health?.aiProvider ?? "local-fallback"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                                    lineNumber: 136,
                                                    columnNumber: 32
                                                }, this),
                                                " (",
                                                health?.aiModel ?? "deterministic-nlp-and-vision-fallback",
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                            lineNumber: 135,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                                    lineNumber: 133,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                            lineNumber: 99,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
                    lineNumber: 65,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
            lineNumber: 42,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/src/components/AISettingsModal.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/src/components/AccessibleChartExplorer.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AccessibleChartExplorer",
    ()=>AccessibleChartExplorer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/volume-2.mjs [app-ssr] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eighth$2d$notes$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/eighth-notes.mjs [app-ssr] (ecmascript) <export default as Music>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$vibrate$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Vibrate$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/vibrate.mjs [app-ssr] (ecmascript) <export default as Vibrate>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/mic.mjs [app-ssr] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/mic-off.mjs [app-ssr] (ecmascript) <export default as MicOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-ssr] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/square.mjs [app-ssr] (ecmascript) <export default as Square>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/send.mjs [app-ssr] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs [app-ssr] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$table$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Table$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/table.mjs [app-ssr] (ecmascript) <export default as Table>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/insightEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$sonificationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/sonificationEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$hapticEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/hapticEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/speechEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/apiClient.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
const PATTERN_IDS = [
    "pat-solid",
    "pat-stripe",
    "pat-dots",
    "pat-cross",
    "pat-diag",
    "pat-grid"
];
const SERIES_COLORS = [
    "#0D9488",
    "#0284C7",
    "#D97706",
    "#7C3AED",
    "#E11D48",
    "#059669"
];
function AccessibleChartExplorer({ chart, lesson, profile, language, runtimeApiKey, onUpdateChart, onLearningEvent, compact = false }) {
    const bn = language === "bn";
    const highContrast = profile.preferences.highContrast;
    const colorSafe = profile.needs.colorSafePatterns;
    const deafMode = profile.needs.captionsVisualFirst && !profile.needs.screenReaderAudio;
    const calmMode = profile.preferences.calmMode;
    const [activeIndex, setActiveIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isPlayingSound, setIsPlayingSound] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeHapticStep, setActiveHapticStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isListening, setIsListening] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [voiceInput, setVoiceInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [tutorReply, setTutorReply] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isAskingTutor, setIsAskingTutor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [highlightedWord, setHighlightedWord] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(-1);
    const [showTable, setShowTable] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(!compact && !chart.verifiedByTeacher);
    const [liveAnnouncement, setLiveAnnouncement] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [hapticSupported, setHapticSupported] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const stopListeningRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const narrative = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generateGraphNarrative"])(chart), [
        chart
    ]);
    const { minVal, maxVal } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (chart.points.length === 0) return {
            minVal: 0,
            maxVal: 100
        };
        let min = chart.points[0].value;
        let max = chart.points[0].value;
        for (const p of chart.points){
            if (p.value < min) min = p.value;
            if (p.value > max) max = p.value;
        }
        return {
            minVal: min,
            maxVal: max
        };
    }, [
        chart.points
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setHapticSupported(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$hapticEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hapticEngine"].isSupported());
        return ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$sonificationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sonificationEngine"].stop();
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$hapticEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hapticEngine"].stop();
            stopListeningRef.current?.();
        };
    }, []);
    const currentPoint = chart.points[activeIndex] ?? chart.points[0];
    const currentFreq = currentPoint ? __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$sonificationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sonificationEngine"].valueToFrequency(currentPoint.value, minVal, maxVal) : 440;
    const announcePoint = (idx, playAudio = true)=>{
        const pt = chart.points[idx];
        if (!pt) return;
        setActiveIndex(idx);
        const msg = bn ? `${pt.labelBn}: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(pt.value)} ${chart.unitBn}` : `${pt.label}: ${pt.value} ${chart.unit}`;
        setLiveAnnouncement(msg);
        onLearningEvent?.("point_step", `${pt.label}: ${pt.value} ${chart.unit}`);
        if (playAudio && profile.preferences.soundEnabled && !deafMode) {
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$sonificationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sonificationEngine"].playSinglePoint(pt, minVal, maxVal, idx, chart.points.length, pt.value === maxVal);
        }
        if (profile.preferences.hapticsEnabled) {
            const span = maxVal - minVal;
            const intensity = span <= 0 ? 0.5 : (pt.value - minVal) / span;
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$hapticEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hapticEngine"].pulsePoint(intensity, pt.value === maxVal);
        }
    };
    const handlePlaySeries = (lastN)=>{
        if (chart.points.length === 0) return;
        setIsPlayingSound(true);
        const startIndex = lastN ? Math.max(0, chart.points.length - lastN) : 0;
        onLearningEvent?.("replay", lastN ? `Play last ${lastN} points` : "Play full sound graph");
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$sonificationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sonificationEngine"].playSeries(chart.points, {
            startIndex,
            calmMode,
            onStep: (idx)=>{
                setActiveIndex(idx);
                const pt = chart.points[idx];
                if (pt) {
                    setLiveAnnouncement(bn ? `${pt.labelBn}: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(pt.value)} ${chart.unitBn}` : `${pt.label}: ${pt.value} ${chart.unit}`);
                }
            },
            onComplete: ()=>{
                setIsPlayingSound(false);
            }
        });
    };
    const handleStopAll = ()=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$sonificationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sonificationEngine"].stop();
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$hapticEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hapticEngine"].stop();
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["speechEngine"].stopSpeaking();
        setIsPlayingSound(false);
        setActiveHapticStep(null);
        setHighlightedWord(-1);
    };
    const handleSpeakSummary = ()=>{
        const text = profile.needs.calmStructuredPacing ? bn ? narrative.simpleSummaryBn : narrative.simpleSummaryEn : bn ? narrative.summaryBn : narrative.summaryEn;
        onLearningEvent?.("replay", "Spoken graph summary");
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["speechEngine"].speak(text, {
            language,
            rate: profile.preferences.speechRate,
            onWordIndex: (idx)=>setHighlightedWord(idx)
        });
    };
    const handlePlayHaptics = ()=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$hapticEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hapticEngine"].playPattern(chart.points, {
            onStep: (step)=>{
                setActiveHapticStep(step);
                setActiveIndex(step.index);
            },
            onComplete: ()=>{
                setActiveHapticStep(null);
            }
        });
    };
    const handleChartKeyDown = (e)=>{
        if (e.key === "ArrowRight") {
            e.preventDefault();
            announcePoint(Math.min(chart.points.length - 1, activeIndex + 1));
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            announcePoint(Math.max(0, activeIndex - 1));
        } else if (e.key === "Home") {
            e.preventDefault();
            announcePoint(0);
        } else if (e.key === "End") {
            e.preventDefault();
            announcePoint(chart.points.length - 1);
        } else if (e.key === " ") {
            e.preventDefault();
            if (currentPoint) {
                announcePoint(activeIndex, true);
                if (!deafMode) {
                    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["speechEngine"].speak(bn ? `${currentPoint.labelBn}, ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(currentPoint.value)} ${chart.unitBn}` : `${currentPoint.label}, ${currentPoint.value} ${chart.unit}`, {
                        language,
                        rate: profile.preferences.speechRate
                    });
                }
            }
        } else if (e.key.toLowerCase() === "h") {
            e.preventDefault();
            handlePlayHaptics();
        }
    };
    const executeQuery = async (queryText)=>{
        if (!queryText.trim()) return;
        onLearningEvent?.("voice_command", queryText);
        setIsAskingTutor(true);
        let result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["interpretVoiceOrTutorQuery"])(queryText, chart, lesson);
        let citations = [];
        let modelName = "rag-context-grounder-v1";
        try {
            const res = await fetch((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiUrl"])("/api/ai/tutor"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    query: queryText,
                    lessonId: lesson.id,
                    chart,
                    profile,
                    language,
                    runtimeApiKey: runtimeApiKey || undefined
                })
            });
            if (res.ok) {
                const data = await res.json();
                result = data.result;
                citations = data.citations ?? [];
                modelName = data.meta ? `${data.meta.provider}:${data.meta.model}` : modelName;
            }
        } catch  {
        // Offline PWA fallback stays responsive
        } finally{
            setIsAskingTutor(false);
        }
        setTutorReply({
            en: result.replyEn,
            bn: result.replyBn,
            citations,
            model: modelName
        });
        if (result.action) {
            switch(result.action.type){
                case "play_all":
                    handlePlaySeries();
                    break;
                case "play_last_n":
                    handlePlaySeries(result.action.count);
                    break;
                case "step_point":
                    announcePoint(result.action.index);
                    break;
                case "play_haptic":
                    handlePlayHaptics();
                    break;
                case "next_point":
                    announcePoint(Math.min(chart.points.length - 1, activeIndex + 1));
                    break;
                case "prev_point":
                    announcePoint(Math.max(0, activeIndex - 1));
                    break;
                case "simplify":
                    onLearningEvent?.("help_request", "Requested simpler graph summary");
                    break;
            }
        }
        if (!deafMode) {
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["speechEngine"].speak(bn ? result.replyBn : result.replyEn, {
                language,
                rate: profile.preferences.speechRate
            });
        }
    };
    const toggleMic = ()=>{
        if (isListening) {
            stopListeningRef.current?.();
            setIsListening(false);
            return;
        }
        setIsListening(true);
        stopListeningRef.current = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["speechEngine"].startListening(language, (transcript)=>{
            setVoiceInput(transcript);
            executeQuery(transcript);
        }, (err)=>{
            setTutorReply({
                en: err,
                bn: err
            });
        }, ()=>setIsListening(false));
    };
    const handlePointValueChange = (pointId, nextValRaw)=>{
        if (!onUpdateChart) return;
        const parsed = Number(nextValRaw);
        if (Number.isNaN(parsed)) return;
        const nextPoints = chart.points.map((p)=>p.id === pointId ? {
                ...p,
                value: parsed,
                confidence: 1.0
            } : p);
        onUpdateChart({
            ...chart,
            points: nextPoints,
            overallConfidence: 1.0,
            verifiedByTeacher: true
        });
    };
    const summaryText = profile.needs.calmStructuredPacing ? bn ? narrative.simpleSummaryBn : narrative.simpleSummaryEn : bn ? narrative.summaryBn : narrative.summaryEn;
    const summaryWords = summaryText.split(/\s+/);
    // SVG Geometry Calculations
    const svgW = 640;
    const svgH = 260;
    const padL = 56;
    const padR = 28;
    const padT = 30;
    const padB = 42;
    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;
    const yMaxCeil = Math.max(10, Math.ceil(maxVal * 1.15 / 10) * 10);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-label": bn ? chart.titleBn : chart.title,
        className: `rounded-2xl border p-4 sm:p-6 ${highContrast ? "high-contrast-card" : profile.needs.dyslexiaFriendly ? "dyslexia-surface border-amber-300" : "border-slate-200 bg-white shadow-sm"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sr-only",
                "aria-live": "polite",
                "aria-atomic": "true",
                children: liveAnnouncement
            }, void 0, false, {
                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                lineNumber: 368,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-start justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${highContrast ? "bg-yellow-400 text-zinc-950" : "bg-teal-100 text-teal-900"}`,
                                        children: chart.chartType.toUpperCase()
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 376,
                                        columnNumber: 13
                                    }, this),
                                    chart.verifiedByTeacher ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                className: "h-3.5 w-3.5",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 385,
                                                columnNumber: 17
                                            }, this),
                                            bn ? "যাচাইকৃত উপাত্ত" : "Verified Data"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 384,
                                        columnNumber: 15
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                className: "h-3.5 w-3.5",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 390,
                                                columnNumber: 17
                                            }, this),
                                            bn ? `কনফিডেন্স ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(Math.round(chart.overallConfidence * 100))}% — যাচাই করুন` : `${Math.round(chart.overallConfidence * 100)}% Confidence — Confirm Values`
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 389,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 375,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "mt-1.5 text-xl font-extrabold",
                                children: bn ? chart.titleBn : chart.title
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 397,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: `text-xs ${highContrast ? "text-zinc-300" : "text-slate-500"}`,
                                children: bn ? `${chart.xAxisLabelBn} বনাম ${chart.yAxisLabelBn} (${chart.unitBn}) • কিবোর্ডের ← / → চেপে পয়েন্ট ঘুরুন` : `${chart.xAxisLabel} vs ${chart.yAxisLabel} (${chart.unit}) • Use ← / → arrow keys or tap points to explore`
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 398,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 374,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setShowTable(!showTable),
                        className: `inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${highContrast ? "border-yellow-400 bg-zinc-900 text-yellow-200" : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$table$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Table$3e$__["Table"], {
                                className: "h-4 w-4",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 414,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: showTable ? bn ? "টেবিল লুকান" : "Hide Data Table" : bn ? "টেবিল দেখুন / যাচাই" : "Data Table & Confirm"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 415,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 405,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                lineNumber: 373,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                tabIndex: 0,
                role: "application",
                "aria-label": bn ? `${chart.titleBn} ইন্টারঅ্যাক্টিভ গ্রাফ। বাম ও ডান তীর কী দিয়ে প্রতিটি মান শুনুন।` : `${chart.title} interactive chart. Press Left and Right arrow keys to explore each point, Space to speak, H for haptics.`,
                onKeyDown: handleChartKeyDown,
                className: `mt-4 rounded-xl border p-3 focus:ring-2 focus:ring-amber-500 ${highContrast ? "border-yellow-400 bg-zinc-950" : "border-slate-200 bg-slate-50"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: `0 0 ${svgW} ${svgH}`,
                        className: "h-auto w-full select-none",
                        role: "img",
                        "aria-label": bn ? chart.titleBn : chart.title,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pattern", {
                                        id: "pat-solid",
                                        width: "8",
                                        height: "8",
                                        patternUnits: "userSpaceOnUse",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                            width: "8",
                                            height: "8",
                                            fill: "#0D9488"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                            lineNumber: 437,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 436,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pattern", {
                                        id: "pat-stripe",
                                        width: "8",
                                        height: "8",
                                        patternUnits: "userSpaceOnUse",
                                        patternTransform: "rotate(45)",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                width: "8",
                                                height: "8",
                                                fill: "#0284C7"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 440,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                x1: "0",
                                                y1: "0",
                                                x2: "0",
                                                y2: "8",
                                                stroke: "#FFFFFF",
                                                strokeWidth: "3"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 441,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 439,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pattern", {
                                        id: "pat-dots",
                                        width: "10",
                                        height: "10",
                                        patternUnits: "userSpaceOnUse",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                width: "10",
                                                height: "10",
                                                fill: "#D97706"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 444,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "5",
                                                cy: "5",
                                                r: "2.2",
                                                fill: "#FFFFFF"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 445,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 443,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pattern", {
                                        id: "pat-cross",
                                        width: "10",
                                        height: "10",
                                        patternUnits: "userSpaceOnUse",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                width: "10",
                                                height: "10",
                                                fill: "#7C3AED"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 448,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M0 5 H10 M5 0 V10",
                                                stroke: "#FFFFFF",
                                                strokeWidth: "1.8"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 449,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 447,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pattern", {
                                        id: "pat-diag",
                                        width: "8",
                                        height: "8",
                                        patternUnits: "userSpaceOnUse",
                                        patternTransform: "rotate(-45)",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                width: "8",
                                                height: "8",
                                                fill: "#E11D48"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 452,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                x1: "0",
                                                y1: "0",
                                                x2: "0",
                                                y2: "8",
                                                stroke: "#FFFFFF",
                                                strokeWidth: "2.5"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 453,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 451,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pattern", {
                                        id: "pat-grid",
                                        width: "8",
                                        height: "8",
                                        patternUnits: "userSpaceOnUse",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                width: "8",
                                                height: "8",
                                                fill: "#059669"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 456,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "2",
                                                cy: "2",
                                                r: "1.5",
                                                fill: "#FFFFFF"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 457,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 455,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 434,
                                columnNumber: 11
                            }, this),
                            chart.chartType === "pie" ? (()=>{
                                const total = chart.points.reduce((acc, p)=>acc + Math.max(0, p.value), 0) || 1;
                                let startAngle = -Math.PI / 2;
                                const cx = 190;
                                const cy = 130;
                                const r = 95;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    children: chart.points.map((pt, idx)=>{
                                        const frac = Math.max(0, pt.value) / total;
                                        const endAngle = startAngle + frac * Math.PI * 2;
                                        const x1 = cx + r * Math.cos(startAngle);
                                        const y1 = cy + r * Math.sin(startAngle);
                                        const x2 = cx + r * Math.cos(endAngle);
                                        const y2 = cy + r * Math.sin(endAngle);
                                        const largeArc = frac > 0.5 ? 1 : 0;
                                        const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
                                        const isActive = idx === activeIndex;
                                        const midAngle = (startAngle + endAngle) / 2;
                                        const lx = cx + r * 0.62 * Math.cos(midAngle);
                                        const ly = cy + r * 0.62 * Math.sin(midAngle);
                                        startAngle = endAngle;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                            onClick: ()=>announcePoint(idx),
                                            className: "cursor-pointer",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: d,
                                                    fill: colorSafe ? `url(#${PATTERN_IDS[idx % PATTERN_IDS.length]})` : SERIES_COLORS[idx % SERIES_COLORS.length],
                                                    stroke: isActive ? "#F59E0B" : highContrast ? "#09090B" : "#FFFFFF",
                                                    strokeWidth: isActive ? 4 : 2
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 490,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                    x: lx,
                                                    y: ly,
                                                    textAnchor: "middle",
                                                    dominantBaseline: "middle",
                                                    fill: "#FFFFFF",
                                                    fontSize: "12",
                                                    fontWeight: "800",
                                                    children: [
                                                        pt.value,
                                                        "%"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 496,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                    x: 330,
                                                    y: 44 + idx * 44,
                                                    width: 22,
                                                    height: 22,
                                                    rx: 4,
                                                    fill: colorSafe ? `url(#${PATTERN_IDS[idx % PATTERN_IDS.length]})` : SERIES_COLORS[idx % SERIES_COLORS.length],
                                                    stroke: isActive ? "#F59E0B" : "none",
                                                    strokeWidth: 3
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 508,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                    x: 362,
                                                    y: 60 + idx * 44,
                                                    fill: highContrast ? "#FEF08A" : "#0F172A",
                                                    fontSize: "14",
                                                    fontWeight: isActive ? "800" : "600",
                                                    children: bn ? `${pt.labelBn}: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(pt.value)}%` : `${pt.label}: ${pt.value}%`
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 518,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, pt.id, true, {
                                            fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                            lineNumber: 485,
                                            columnNumber: 23
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                    lineNumber: 469,
                                    columnNumber: 17
                                }, this);
                            })() : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                children: [
                                    [
                                        0,
                                        0.25,
                                        0.5,
                                        0.75,
                                        1
                                    ].map((t)=>{
                                        const y = padT + plotH * (1 - t);
                                        const val = Math.round(yMaxCeil * t);
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                    x1: padL,
                                                    y1: y,
                                                    x2: svgW - padR,
                                                    y2: y,
                                                    stroke: highContrast ? "#3F3F46" : "#E2E8F0",
                                                    strokeDasharray: "4 4"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 541,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                    x: padL - 8,
                                                    y: y + 4,
                                                    textAnchor: "end",
                                                    fontSize: "11",
                                                    fill: highContrast ? "#E4E4E7" : "#64748B",
                                                    children: bn ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(val) : val
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 549,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, t, true, {
                                            fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                            lineNumber: 540,
                                            columnNumber: 19
                                        }, this);
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: padL,
                                        y1: padT,
                                        x2: padL,
                                        y2: padT + plotH,
                                        stroke: highContrast ? "#FACC15" : "#475569",
                                        strokeWidth: "2"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 563,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: padL,
                                        y1: padT + plotH,
                                        x2: svgW - padR,
                                        y2: padT + plotH,
                                        stroke: highContrast ? "#FACC15" : "#475569",
                                        strokeWidth: "2"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 564,
                                        columnNumber: 15
                                    }, this),
                                    chart.chartType === "bar" ? chart.points.map((pt, idx)=>{
                                        const slotW = plotW / Math.max(1, chart.points.length);
                                        const barW = Math.min(64, slotW * 0.58);
                                        const x = padL + slotW * idx + (slotW - barW) / 2;
                                        const barH = pt.value / yMaxCeil * plotH;
                                        const y = padT + plotH - barH;
                                        const isActive = idx === activeIndex;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                            onClick: ()=>announcePoint(idx),
                                            className: "cursor-pointer",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                    x: x,
                                                    y: y,
                                                    width: barW,
                                                    height: Math.max(2, barH),
                                                    rx: 6,
                                                    fill: colorSafe ? `url(#${PATTERN_IDS[idx % PATTERN_IDS.length]})` : highContrast ? isActive ? "#FACC15" : "#38BDF8" : isActive ? "#0F766E" : "#14B8A6",
                                                    stroke: isActive ? "#F59E0B" : "none",
                                                    strokeWidth: isActive ? 4 : 0
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 576,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                    x: x + barW / 2,
                                                    y: y - 8,
                                                    textAnchor: "middle",
                                                    fontSize: "12",
                                                    fontWeight: "800",
                                                    fill: highContrast ? "#FEF08A" : "#0F172A",
                                                    children: bn ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(pt.value) : pt.value
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 596,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                    x: x + barW / 2,
                                                    y: padT + plotH + 22,
                                                    textAnchor: "middle",
                                                    fontSize: "12",
                                                    fontWeight: isActive ? "800" : "600",
                                                    fill: highContrast ? "#FFFFFF" : "#334155",
                                                    children: bn ? pt.labelBn : pt.label
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 606,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, pt.id, true, {
                                            fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                            lineNumber: 575,
                                            columnNumber: 21
                                        }, this);
                                    }) : // Line or Scatter
                                    (()=>{
                                        const coords = chart.points.map((pt, idx)=>{
                                            const x = chart.points.length <= 1 ? padL + plotW / 2 : padL + idx / (chart.points.length - 1) * plotW;
                                            const y = padT + plotH - pt.value / yMaxCeil * plotH;
                                            return {
                                                x,
                                                y,
                                                pt,
                                                idx
                                            };
                                        });
                                        const polylineStr = coords.map((c)=>`${c.x},${c.y}`).join(" ");
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                            children: [
                                                chart.chartType === "line" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                                    fill: "none",
                                                    stroke: highContrast ? "#38BDF8" : "#0D9488",
                                                    strokeWidth: "4",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    points: polylineStr
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 634,
                                                    columnNumber: 25
                                                }, this),
                                                coords.map(({ x, y, pt, idx })=>{
                                                    const isActive = idx === activeIndex;
                                                    const isPeak = pt.value === maxVal;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                        onClick: ()=>announcePoint(idx),
                                                        className: "cursor-pointer",
                                                        children: [
                                                            isActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                cx: x,
                                                                cy: y,
                                                                r: 14,
                                                                fill: "none",
                                                                stroke: "#F59E0B",
                                                                strokeWidth: "3"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                                lineNumber: 649,
                                                                columnNumber: 31
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                cx: x,
                                                                cy: y,
                                                                r: isActive ? 8 : isPeak ? 7 : 6,
                                                                fill: isPeak ? "#F59E0B" : highContrast ? "#FACC15" : "#0F766E",
                                                                stroke: "#FFFFFF",
                                                                strokeWidth: "2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                                lineNumber: 658,
                                                                columnNumber: 29
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                                x: x,
                                                                y: y - 14,
                                                                textAnchor: "middle",
                                                                fontSize: "12",
                                                                fontWeight: "800",
                                                                fill: highContrast ? "#FEF08A" : "#0F172A",
                                                                children: bn ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(pt.value) : pt.value
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                                lineNumber: 666,
                                                                columnNumber: 29
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                                x: x,
                                                                y: padT + plotH + 22,
                                                                textAnchor: "middle",
                                                                fontSize: "12",
                                                                fontWeight: isActive ? "800" : "600",
                                                                fill: highContrast ? "#FFFFFF" : "#334155",
                                                                children: bn ? pt.labelBn : pt.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                                lineNumber: 676,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, pt.id, true, {
                                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                        lineNumber: 647,
                                                        columnNumber: 27
                                                    }, this);
                                                })
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                            lineNumber: 632,
                                            columnNumber: 21
                                        }, this);
                                    })()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 534,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 433,
                        columnNumber: 9
                    }, this),
                    currentPoint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 ${highContrast ? "border-yellow-400 bg-zinc-900" : "border-slate-200 bg-white"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-xs font-bold uppercase tracking-wider text-teal-600",
                                        children: bn ? `নির্বাচিত বিন্দু (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(activeIndex + 1)} / ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(chart.points.length)})` : `Selected Point (${activeIndex + 1} of ${chart.points.length})`
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 705,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-0.5 text-lg font-extrabold",
                                        children: [
                                            bn ? currentPoint.labelBn : currentPoint.label,
                                            ":",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    bn ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(currentPoint.value) : currentPoint.value,
                                                    " ",
                                                    bn ? chart.unitBn : chart.unit
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 712,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "ml-2 text-xs font-semibold text-sky-600",
                                                children: [
                                                    "(",
                                                    currentFreq,
                                                    " Hz)"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 715,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 710,
                                        columnNumber: 15
                                    }, this),
                                    (currentPoint.noteEn || currentPoint.noteBn) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: `text-xs ${highContrast ? "text-zinc-300" : "text-slate-600"}`,
                                        children: bn ? currentPoint.noteBn : currentPoint.noteEn
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 720,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 704,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>announcePoint(Math.max(0, activeIndex - 1)),
                                        disabled: activeIndex === 0,
                                        className: "inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold disabled:opacity-40",
                                        "aria-label": bn ? "আগের বিন্দু" : "Previous data point",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                                className: "h-5 w-5",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 734,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: bn ? "আগে" : "Prev"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 735,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 727,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>announcePoint(Math.min(chart.points.length - 1, activeIndex + 1)),
                                        disabled: activeIndex >= chart.points.length - 1,
                                        className: "inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold disabled:opacity-40",
                                        "aria-label": bn ? "পরের বিন্দু" : "Next data point",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: bn ? "পরে" : "Next"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 744,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                className: "h-5 w-5",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 745,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 737,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 726,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 699,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                lineNumber: 420,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4 grid gap-4 lg:grid-cols-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `rounded-xl border p-4 ${highContrast ? "border-yellow-400 bg-zinc-900" : "border-teal-200 bg-teal-50/60"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                                className: "h-4 w-4 text-teal-700",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 762,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: bn ? "১. অর্থ শুনুন (বাংলা ব্যাখ্যা)" : "1. Hear the Meaning"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 763,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 761,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: handleSpeakSummary,
                                        className: "inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-800",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                                className: "h-4 w-4",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 770,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: bn ? "ব্যাখ্যা শুনুন" : "Speak"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 771,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 765,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 760,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-sm leading-relaxed",
                                children: summaryWords.map((w, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: highlightedWord === i ? "rounded bg-amber-300 px-1 font-bold text-slate-950" : undefined,
                                        children: [
                                            w,
                                            " "
                                        ]
                                    }, i, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 777,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 775,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-3 space-y-1.5 text-xs",
                                children: narrative.insights.slice(0, 3).map((ins)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "rounded-lg bg-white/80 px-2.5 py-1.5 font-medium text-slate-800",
                                        children: [
                                            "• ",
                                            bn ? ins.bn : ins.en
                                        ]
                                    }, ins.id, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 792,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 790,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 755,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `rounded-xl border p-4 ${highContrast ? "border-yellow-400 bg-zinc-900" : "border-sky-200 bg-sky-50/60"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eighth$2d$notes$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__["Music"], {
                                        className: "h-4 w-4 text-sky-700",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 806,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? "২. আকার শুনুন (সাউন্ড গ্রাফ)" : "2. Hear the Shape (Sound)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 807,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 805,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: `mt-1 text-xs ${highContrast ? "text-zinc-300" : "text-slate-600"}`,
                                children: bn ? "মান বাড়লে সুরের তীক্ষ্ণতা বাড়ে এবং শব্দ বাম থেকে ডানে যায়।" : "Pitch rises with value; sound sweeps left-to-right across the x-axis."
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 809,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 flex h-14 items-end gap-1.5 rounded-lg bg-slate-900/90 p-2",
                                "aria-hidden": "true",
                                children: chart.points.map((pt, idx)=>{
                                    const span = maxVal - minVal;
                                    const pct = span <= 0 ? 50 : Math.max(18, Math.round((pt.value - minVal) / span * 100));
                                    const isAct = idx === activeIndex;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `flex-1 rounded-t transition-all ${isAct ? "bg-amber-400" : "bg-sky-400/70"}`,
                                        style: {
                                            height: `${pct}%`
                                        }
                                    }, pt.id, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 822,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 816,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 flex flex-wrap gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>handlePlaySeries(),
                                        className: "inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-700 px-3 py-2 text-xs font-bold text-white hover:bg-sky-800",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eighth$2d$notes$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__["Music"], {
                                                className: "h-4 w-4",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 839,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: bn ? "পুরো গ্রাফ শোনাও" : "Play Full Graph"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 840,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 834,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>handlePlaySeries(3),
                                        className: "inline-flex min-h-[44px] items-center justify-center rounded-xl border border-sky-700 bg-white px-3 py-2 text-xs font-bold text-sky-900 hover:bg-sky-50",
                                        children: bn ? "শেষ ৩টি পয়েন্ট" : "Last 3 Points"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 842,
                                        columnNumber: 13
                                    }, this),
                                    isPlayingSound && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: handleStopAll,
                                        className: "inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-rose-600 px-3 py-2 text-xs font-bold text-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__["Square"], {
                                                className: "h-3.5 w-3.5",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 855,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: bn ? "থামান" : "Stop"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 856,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 850,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 833,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 800,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `rounded-xl border p-4 ${highContrast ? "border-yellow-400 bg-zinc-900" : "border-amber-200 bg-amber-50/60"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$vibrate$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Vibrate$3e$__["Vibrate"], {
                                        className: "h-4 w-4 text-amber-700",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 869,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? "৩. আকার অনুভব করুন (হ্যাপটিক)" : "3. Feel the Shape (Haptics)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 870,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 868,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: `mt-1 text-xs ${highContrast ? "text-zinc-300" : "text-slate-600"}`,
                                children: hapticSupported ? bn ? "আপনার ফোনে মান অনুযায়ী কম্পনের তীব্রতা ওঠানামা করবে।" : "Device vibration supported: pulse length rises with higher values." : bn ? "এই ডিভাইসে কম্পন না থাকলে নিচের ভিজ্যুয়াল পালস ও শব্দ সহায়ক হিসেবে কাজ করবে।" : "Enhancement mode: visual pulse meter mirrors the phone vibration pattern."
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 872,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 rounded-lg bg-slate-900/90 p-3 text-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between text-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: bn ? "পালস মিটার" : "Haptic Pulse Meter"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 884,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-amber-300",
                                                children: activeHapticStep ? `${activeHapticStep.label}: ${activeHapticStep.durationMs}ms${activeHapticStep.isPeak ? " (PEAK)" : ""}` : bn ? "প্রস্তুত" : "Ready"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 885,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 883,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-700",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-full rounded-full bg-amber-400 transition-all",
                                            style: {
                                                width: activeHapticStep ? `${Math.round(20 + activeHapticStep.intensity * 80)}%` : "8%"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                            lineNumber: 894,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 893,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 882,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: handlePlayHaptics,
                                className: "mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-3 py-2 text-xs font-bold text-white hover:bg-amber-700",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$vibrate$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Vibrate$3e$__["Vibrate"], {
                                        className: "h-4 w-4",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 908,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? "ভাইব্রেশন প্যাটার্ন অনুভব করুন" : "Feel Vibration Pattern"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 909,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 903,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 863,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                lineNumber: 753,
                columnNumber: 7
            }, this),
            !compact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `mt-4 rounded-xl border p-4 ${highContrast ? "border-yellow-400 bg-zinc-900" : "border-slate-200 bg-slate-50"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-between gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-extrabold",
                                children: bn ? "ভয়েস কমান্ড ও পাঠভিত্তিক প্রশ্নোত্তর" : "Voice Commands & Grounded Graph Q&A"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 922,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-1.5",
                                children: (bn ? [
                                    "কোন মাসে সবচেয়ে বেশি?",
                                    "শেষ ৩টি পয়েন্ট শোনাও",
                                    "সবচেয়ে কম কোনটি?"
                                ] : [
                                    "Which month was highest?",
                                    "Play only the last three points",
                                    "What is the lowest value?"
                                ]).map((chip)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>{
                                            setVoiceInput(chip);
                                            executeQuery(chip);
                                        },
                                        className: "min-h-[36px] rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-teal-50",
                                        children: chip
                                    }, chip, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 938,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 925,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 921,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        onSubmit: (e)=>{
                            e.preventDefault();
                            executeQuery(voiceInput);
                        },
                        className: "mt-3 flex flex-wrap gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: toggleMic,
                                "aria-label": isListening ? "Stop voice input" : "Start voice command",
                                className: `inline-flex min-h-[48px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold ${isListening ? "bg-rose-600 text-white" : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-100"}`,
                                children: [
                                    isListening ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__["MicOff"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 970,
                                        columnNumber: 30
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                        className: "h-4 w-4 text-teal-700"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 970,
                                        columnNumber: 63
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: isListening ? bn ? "শুনছি..." : "Listening..." : bn ? "ভয়েস" : "Voice"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 971,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 960,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                value: voiceInput,
                                onChange: (e)=>setVoiceInput(e.target.value),
                                placeholder: bn ? 'প্রশ্ন লিখুন বা বলুন: যেমন "শেষ ৩টি পয়েন্ট শোনাও"' : 'Ask or command: e.g., "Which month was highest?" or "Play last 3 points"',
                                "aria-label": bn ? "গ্রাফ সম্পর্কিত প্রশ্ন লিখুন" : "Ask a question about this graph",
                                className: "min-h-[48px] flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 974,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "submit",
                                disabled: isAskingTutor,
                                className: "inline-flex min-h-[48px] items-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                        className: "h-4 w-4",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 992,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: isAskingTutor ? bn ? "চিন্তা করছে..." : "Thinking..." : bn ? "জিজ্ঞাসা করুন" : "Ask AI Tutor"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 993,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 987,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 953,
                        columnNumber: 11
                    }, this),
                    tutorReply && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "status",
                        className: "mt-3 rounded-xl border border-teal-200 bg-white p-3 text-sm font-medium text-slate-900",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: bn ? tutorReply.bn : tutorReply.en
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 1002,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rounded bg-slate-100 px-2 py-0.5 font-bold text-teal-800",
                                        children: [
                                            "AI Tutor: ",
                                            tutorReply.model ?? "rag-context-grounder-v1"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 1004,
                                        columnNumber: 17
                                    }, this),
                                    tutorReply.citations && tutorReply.citations.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "Grounded in: ",
                                            tutorReply.citations.slice(0, 3).join(", ")
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 1008,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 1003,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 998,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                lineNumber: 916,
                columnNumber: 9
            }, this),
            showTable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 text-slate-900",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-2 flex items-center justify-between gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "text-sm font-extrabold",
                                children: bn ? "উদ্ধারকৃত উপাত্ত টেবিল (শিক্ষক বা শিক্ষার্থী মান সংশোধন করতে পারবেন)" : "Extracted Structured Table (Confirm or Edit Values)"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 1020,
                                columnNumber: 13
                            }, this),
                            onUpdateChart && !chart.verifiedByTeacher && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>onUpdateChart({
                                        ...chart,
                                        verifiedByTeacher: true,
                                        overallConfidence: 1.0
                                    }),
                                className: "min-h-[40px] rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800",
                                children: bn ? "সব মান নিশ্চিত করুন" : "Confirm All Values"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 1026,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 1019,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                        className: "w-full text-left text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "border-b border-slate-200 text-xs uppercase text-slate-500",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-2 pr-3",
                                            children: bn ? chart.xAxisLabelBn : chart.xAxisLabel
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                            lineNumber: 1040,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-2 pr-3",
                                            children: bn ? `${chart.yAxisLabelBn} (${chart.unitBn})` : `${chart.yAxisLabel} (${chart.unit})`
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                            lineNumber: 1041,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-2 pr-3",
                                            children: bn ? "কনফিডেন্স" : "Confidence"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                            lineNumber: 1042,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-2",
                                            children: bn ? "নোট" : "Note"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                            lineNumber: 1043,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                    lineNumber: 1039,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 1038,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                children: chart.points.map((pt)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        className: "border-b border-slate-100 last:border-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-2 pr-3 font-semibold",
                                                children: bn ? pt.labelBn : pt.label
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 1049,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-2 pr-3",
                                                children: onUpdateChart ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "number",
                                                    value: pt.value,
                                                    onChange: (e)=>handlePointValueChange(pt.id, e.target.value),
                                                    "aria-label": `${pt.label} value`,
                                                    className: "w-24 rounded-lg border border-slate-300 px-2 py-1 text-sm font-bold"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 1052,
                                                    columnNumber: 23
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: pt.value
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 1060,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 1050,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-2 pr-3",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `rounded-full px-2 py-0.5 text-xs font-bold ${pt.confidence >= 0.9 ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`,
                                                    children: [
                                                        Math.round(pt.confidence * 100),
                                                        "%"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                    lineNumber: 1064,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 1063,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-2 text-xs text-slate-600",
                                                children: bn ? pt.noteBn : pt.noteEn
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                                lineNumber: 1074,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, pt.id, true, {
                                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                        lineNumber: 1048,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                                lineNumber: 1046,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                        lineNumber: 1037,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
                lineNumber: 1018,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/src/components/AccessibleChartExplorer.tsx",
        lineNumber: 357,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/src/components/AdaptiveLessonView.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AdaptiveLessonView",
    ()=>AdaptiveLessonView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/volume-2.mjs [app-ssr] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/award.mjs [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-ssr] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs [app-ssr] (ecmascript) <export default as HelpCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$captions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Subtitles$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/captions.mjs [app-ssr] (ecmascript) <export default as Subtitles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/eye.mjs [app-ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/brain.mjs [app-ssr] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$vertical$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sliders$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/sliders-vertical.mjs [app-ssr] (ecmascript) <export default as Sliders>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/adaptationEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/speechEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$sonificationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/sonificationEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$AccessibleChartExplorer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/components/AccessibleChartExplorer.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function AdaptiveLessonView({ lesson, lessons, onSelectLesson, profile, onUpdateProfile, onSwitchPreset, onUpdateChartInLesson, onRecordEvent, language, runtimeApiKey }) {
    const bn = language === "bn";
    const highContrast = profile.preferences.highContrast;
    const dyslexia = profile.needs.dyslexiaFriendly;
    const cognitive = profile.needs.calmStructuredPacing;
    const deaf = profile.needs.captionsVisualFirst && !profile.needs.screenReaderAudio;
    const blind = profile.needs.screenReaderAudio;
    const [microStep, setMicroStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [speakingBlockId, setSpeakingBlockId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [highlightedWordIdx, setHighlightedWordIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(-1);
    const [selectedQuizOptions, setSelectedQuizOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [quizFeedback, setQuizFeedback] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [showHint, setShowHint] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [dismissedAdaptiveHint, setDismissedAdaptiveHint] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setMicroStep(0);
        setSpeakingBlockId(null);
        setHighlightedWordIdx(-1);
    }, [
        lesson.id
    ]);
    const fontClass = profile.preferences.fontSize === "xlarge" ? "text-xl" : profile.preferences.fontSize === "large" ? "text-lg" : "text-base";
    const speakBlock = (block, text)=>{
        onRecordEvent("replay", `Listened to ${block.type} block`);
        setSpeakingBlockId(block.id);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["speechEngine"].speak(text, {
            language,
            rate: profile.preferences.speechRate,
            onWordIndex: (idx)=>setHighlightedWordIdx(idx),
            onEnd: ()=>{
                setSpeakingBlockId(null);
                setHighlightedWordIdx(-1);
            }
        });
    };
    const handleSpeedChange = (delta)=>{
        const nextRate = Math.round(Math.max(0.7, Math.min(1.4, profile.preferences.speechRate + delta)) * 10) / 10;
        onRecordEvent("speed_change", delta < 0 ? `slower (${nextRate}x)` : `faster (${nextRate}x)`);
        onUpdateProfile({
            ...profile,
            preferences: {
                ...profile.preferences,
                speechRate: nextRate
            }
        });
    };
    const handleAnswerQuiz = (block, optionId)=>{
        const quiz = block.representations.quizData;
        if (!quiz) return;
        const isCorrect = optionId === quiz.correctId;
        setSelectedQuizOptions({
            ...selectedQuizOptions,
            [block.id]: optionId
        });
        setQuizFeedback({
            ...quizFeedback,
            [block.id]: isCorrect
        });
        onRecordEvent("quiz_answer", isCorrect ? "Answered correctly" : "Tried quiz option");
        if (isCorrect && profile.preferences.soundEnabled && !deaf && !profile.preferences.calmMode) {
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$sonificationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sonificationEngine"].playCue("reward");
        }
    };
    const visibleBlocks = cognitive ? [
        lesson.blocks[Math.min(microStep, lesson.blocks.length - 1)]
    ].filter(Boolean) : lesson.blocks;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `space-y-6 ${profile.preferences.calmMode ? "calm-motion" : ""}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `rounded-2xl border p-4 ${highContrast ? "high-contrast-card" : "border-slate-200 bg-white shadow-sm"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-between gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-extrabold uppercase tracking-wider text-teal-700",
                                        children: bn ? "পাঠ বাছাই করুন:" : "Select Lesson:"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                        lineNumber: 135,
                                        columnNumber: 13
                                    }, this),
                                    lessons.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>onSelectLesson(l.id),
                                            className: `min-h-[44px] rounded-xl px-3.5 py-2 text-sm font-bold transition ${l.id === lesson.id ? highContrast ? "bg-yellow-400 text-zinc-950" : "bg-teal-700 text-white" : highContrast ? "border border-zinc-700 bg-zinc-900 text-zinc-200" : "bg-slate-100 text-slate-800 hover:bg-slate-200"}`,
                                            children: bn ? l.titleBn : l.title
                                        }, l.id, false, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 139,
                                            columnNumber: 15
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-semibold opacity-75",
                                        children: [
                                            bn ? "স্পিড:" : "Speed:",
                                            " ",
                                            profile.preferences.speechRate,
                                            "x"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                        lineNumber: 160,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>handleSpeedChange(-0.1),
                                        className: "min-h-[40px] rounded-lg border border-slate-300 px-2.5 text-xs font-bold",
                                        "aria-label": bn ? "কথার গতি কমান" : "Slow down speech rate",
                                        children: "-"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                        lineNumber: 163,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>handleSpeedChange(0.1),
                                        className: "min-h-[40px] rounded-lg border border-slate-300 px-2.5 text-xs font-bold",
                                        "aria-label": bn ? "কথার গতি বাড়ান" : "Increase speech rate",
                                        children: "+"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                        lineNumber: 171,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 159,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4 border-t border-slate-200/70 pt-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-slate-500",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$vertical$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sliders$3e$__["Sliders"], {
                                            className: "h-3.5 w-3.5",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 186,
                                            columnNumber: 15
                                        }, this),
                                        bn ? "তাৎক্ষণিক লার্নার প্রোফাইল:" : "Switch Learner Mode Live:"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 185,
                                    columnNumber: 13
                                }, this),
                                Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"]).map((pid)=>{
                                    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][pid];
                                    const active = profile.presetId === pid;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>onSwitchPreset(pid),
                                        className: `min-h-[40px] rounded-full border px-3 py-1 text-xs font-bold transition ${active ? highContrast ? "border-yellow-400 bg-yellow-400 text-zinc-950" : "border-teal-700 bg-teal-700 text-white" : highContrast ? "border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-yellow-400" : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"}`,
                                        children: bn ? meta.titleBn : meta.titleEn
                                    }, pid, false, {
                                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                        lineNumber: 193,
                                        columnNumber: 17
                                    }, this);
                                })
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                            lineNumber: 184,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                        lineNumber: 183,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this),
            profile.liveState.suggestedSimplification && !dismissedAdaptiveHint && !cognitive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "status",
                className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 text-slate-900",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-start gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                className: "mt-0.5 h-5 w-5 shrink-0 text-amber-700",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 222,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-extrabold",
                                        children: bn ? "অ্যাডাপ্টিভ সহায়তা: আপনি এই অংশটি ৩ বার শুনেছেন" : "Adaptive Suggestion: We noticed 3 replays on this lesson"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                        lineNumber: 224,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-slate-700",
                                        children: bn ? "আমরা কি এটিকে আরও সহজ বাক্যে ও ধাপে ধাপে মোডে দেখাব?" : "Would you like to switch to shorter, step-by-step plain-language explanations?"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                        lineNumber: 229,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 223,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                        lineNumber: 221,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>onSwitchPreset("cognitive"),
                                className: "min-h-[44px] rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700",
                                children: bn ? "হ্যাঁ, সহজ করুন" : "Switch to Step-by-Step"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 237,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setDismissedAdaptiveHint(true),
                                className: "min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold",
                                children: bn ? "থাক" : "Keep Current"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 244,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                        lineNumber: 236,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                lineNumber: 217,
                columnNumber: 9
            }, this),
            (blind || deaf || dyslexia || cognitive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${highContrast ? "border-yellow-400 bg-zinc-900 text-yellow-200" : deaf ? "border-sky-300 bg-sky-50 text-sky-950" : dyslexia ? "dyslexia-surface border-amber-300" : "border-emerald-300 bg-emerald-50 text-emerald-950"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2.5 text-sm font-bold",
                        children: [
                            deaf && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$captions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Subtitles$3e$__["Subtitles"], {
                                className: "h-5 w-5 text-sky-700",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 269,
                                columnNumber: 22
                            }, this),
                            blind && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                className: "h-5 w-5 text-yellow-500",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 270,
                                columnNumber: 23
                            }, this),
                            cognitive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                className: "h-5 w-5 text-emerald-700",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 271,
                                columnNumber: 27
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: bn ? `${__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][profile.presetId].titleBn} সক্রিয় — ${__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][profile.presetId].summaryBn}` : `${__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][profile.presetId].titleEn} Active — ${__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][profile.presetId].summaryEn}`
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 272,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                        lineNumber: 268,
                        columnNumber: 11
                    }, this),
                    blind && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>{
                            const fullText = lesson.blocks.map((b)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["selectBlockText"])(b.representations, profile, language).text).join(" ");
                            onRecordEvent("replay", "Listen to full adapted lesson");
                            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["speechEngine"].speak(fullText, {
                                language,
                                rate: profile.preferences.speechRate
                            });
                        },
                        className: "inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2 text-sm font-extrabold text-zinc-950",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                className: "h-4 w-4",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 294,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: bn ? "পুরো পাঠ শুনুন" : "Listen to Full Page"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 295,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                        lineNumber: 280,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                lineNumber: 257,
                columnNumber: 9
            }, this),
            cognitive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between text-sm font-bold text-emerald-900",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: bn ? `৫-মিনিট মাইক্রো-লেসন • ধাপ ${microStep + 1} / ${lesson.blocks.length}` : `5-Minute Micro-Lesson • Step ${microStep + 1} of ${lesson.blocks.length}`
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 305,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    Math.round((microStep + 1) / lesson.blocks.length * 100),
                                    "%"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 310,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                        lineNumber: 304,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 h-3 w-full overflow-hidden rounded-full bg-emerald-100",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-full rounded-full bg-emerald-600",
                            style: {
                                width: `${(microStep + 1) / lesson.blocks.length * 100}%`
                            }
                        }, void 0, false, {
                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                            lineNumber: 313,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                        lineNumber: 312,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                lineNumber: 303,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `space-y-5 ${fontClass}`,
                children: visibleBlocks.map((block)=>{
                    const adapted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["selectBlockText"])(block.representations, profile, language);
                    const words = adapted.text.split(/\s+/);
                    if (block.type === "heading") {
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `rounded-2xl border p-6 ${highContrast ? "high-contrast-card" : dyslexia ? "dyslexia-surface border-amber-300" : "border-slate-200 bg-white shadow-sm"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center justify-between gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "rounded-full bg-teal-100 px-3 py-0.5 text-xs font-bold text-teal-900",
                                            children: [
                                                bn ? lesson.subjectBn : lesson.subject,
                                                " • ",
                                                lesson.classLevel
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 340,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs font-semibold opacity-75",
                                            children: adapted.badge
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 343,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 339,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "mt-2 text-2xl font-extrabold sm:text-3xl",
                                    children: adapted.text
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 345,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, block.id, true, {
                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                            lineNumber: 329,
                            columnNumber: 15
                        }, this);
                    }
                    if (block.type === "paragraph") {
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                            className: `rounded-2xl border p-5 sm:p-6 ${highContrast ? "high-contrast-card" : dyslexia ? "dyslexia-surface border-amber-300" : "border-slate-200 bg-white shadow-sm"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-3 flex flex-wrap items-center justify-between gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs font-bold uppercase tracking-wider text-teal-700",
                                            children: adapted.badge
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 363,
                                            columnNumber: 19
                                        }, this),
                                        !deaf && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>speakBlock(block, adapted.text),
                                            className: "inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                                    className: "h-4 w-4 text-teal-700",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                                    lineNumber: 372,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: bn ? "পড়ে শোনাও" : "Read Aloud"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                                    lineNumber: 373,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 367,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 362,
                                    columnNumber: 17
                                }, this),
                                dyslexia ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-3",
                                    children: [
                                        adapted.chunks.map((chunk, cIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "rounded-xl border border-amber-200 bg-white/80 p-3.5 font-medium",
                                                children: chunk
                                            }, cIdx, false, {
                                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                                lineNumber: 381,
                                                columnNumber: 23
                                            }, this)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 text-sm opacity-90",
                                            children: words.map((w, wIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: speakingBlockId === block.id && highlightedWordIdx === wIdx ? "rounded bg-amber-300 px-1 font-bold text-slate-950" : undefined,
                                                    children: [
                                                        w,
                                                        " "
                                                    ]
                                                }, wIdx, true, {
                                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                                    lineNumber: 387,
                                                    columnNumber: 25
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 385,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 379,
                                    columnNumber: 19
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "whitespace-pre-line leading-relaxed",
                                    children: words.map((w, wIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: speakingBlockId === block.id && highlightedWordIdx === wIdx ? "rounded bg-amber-300 px-1 font-bold text-slate-950" : undefined,
                                            children: [
                                                w,
                                                " "
                                            ]
                                        }, wIdx, true, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 403,
                                            columnNumber: 23
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 401,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, block.id, true, {
                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                            lineNumber: 352,
                            columnNumber: 15
                        }, this);
                    }
                    if (block.type === "graph" && block.representations.graphData) {
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$components$2f$AccessibleChartExplorer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AccessibleChartExplorer"], {
                            chart: block.representations.graphData,
                            lesson: lesson,
                            profile: profile,
                            language: language,
                            runtimeApiKey: runtimeApiKey,
                            onUpdateChart: (nextChart)=>onUpdateChartInLesson(lesson.id, block.id, nextChart),
                            onLearningEvent: (type, detail)=>onRecordEvent(type, detail)
                        }, block.id, false, {
                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                            lineNumber: 422,
                            columnNumber: 15
                        }, this);
                    }
                    if (block.type === "formula" && block.representations.formulaData) {
                        const f = block.representations.formulaData;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `rounded-2xl border p-5 ${highContrast ? "high-contrast-card" : dyslexia ? "dyslexia-surface border-amber-300" : "border-slate-200 bg-white shadow-sm"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center justify-between gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-extrabold",
                                            children: bn ? "গড় নির্ণয়ের সূত্র (ধাপে ধাপে)" : "Step-by-Step Formula"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 449,
                                            columnNumber: 19
                                        }, this),
                                        !deaf && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>speakBlock(block, bn ? f.spoken.bn : f.spoken.en),
                                            className: "inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                                    className: "h-4 w-4 text-teal-700",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                                    lineNumber: 458,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: bn ? "সূত্র শুনুন" : "Hear Formula"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                                    lineNumber: 459,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 453,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 448,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-3 rounded-xl bg-slate-900 p-3.5 font-mono text-sm font-bold text-teal-300",
                                    children: f.expression
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 463,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                    className: "mt-3 list-inside list-decimal space-y-1.5 text-sm",
                                    children: (bn ? f.stepsBn : f.stepsEn).map((st, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: st
                                        }, idx, false, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 468,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 466,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, block.id, true, {
                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                            lineNumber: 438,
                            columnNumber: 15
                        }, this);
                    }
                    if (block.type === "quiz" && block.representations.quizData) {
                        const q = block.representations.quizData;
                        const chosen = selectedQuizOptions[block.id];
                        const isCorrect = quizFeedback[block.id];
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `rounded-2xl border p-5 sm:p-6 ${highContrast ? "high-contrast-card" : dyslexia ? "dyslexia-surface border-amber-300" : "border-slate-200 bg-white shadow-sm"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center justify-between gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                    className: "h-4 w-4",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                                    lineNumber: 492,
                                                    columnNumber: 21
                                                }, this),
                                                bn ? "নিজে যাচাই করুন (সময়সীমা নেই)" : "Comprehension Check (Untimed)"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 491,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>{
                                                setShowHint({
                                                    ...showHint,
                                                    [block.id]: !showHint[block.id]
                                                });
                                                onRecordEvent("help_request", "Opened quiz hint");
                                            },
                                            className: "inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs font-bold",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"], {
                                                    className: "h-4 w-4",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                                    lineNumber: 503,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: bn ? "ইঙ্গিত দেখুন" : "Hint"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                                    lineNumber: 504,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 495,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 490,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "mt-3 text-lg font-extrabold",
                                    children: cognitive ? bn ? q.simpleQuestion.bn : q.simpleQuestion.en : bn ? q.question.bn : q.question.en
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 508,
                                    columnNumber: 17
                                }, this),
                                showHint[block.id] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 rounded-xl bg-amber-50 p-3 text-sm font-medium text-amber-950",
                                    children: bn ? q.hint.bn : q.hint.en
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 519,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4 grid gap-2.5 sm:grid-cols-3",
                                    children: q.options.map((opt)=>{
                                        const selected = chosen === opt.id;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>handleAnswerQuiz(block, opt.id),
                                            className: `min-h-[54px] rounded-xl border-2 px-4 py-3 text-left text-sm font-bold transition ${selected ? opt.id === q.correctId ? "border-emerald-600 bg-emerald-50 text-emerald-950" : "border-rose-500 bg-rose-50 text-rose-950" : highContrast ? "border-yellow-400 bg-zinc-900 text-white" : "border-slate-200 bg-slate-50 text-slate-900 hover:border-teal-500"}`,
                                            children: bn ? opt.bn : opt.en
                                        }, opt.id, false, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 528,
                                            columnNumber: 23
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 524,
                                    columnNumber: 17
                                }, this),
                                chosen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    role: "status",
                                    className: `mt-4 flex items-center gap-2 rounded-xl p-3.5 text-sm font-bold ${isCorrect ? "bg-emerald-100 text-emerald-950" : "bg-amber-100 text-amber-950"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                            className: "h-5 w-5 shrink-0",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 557,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: isCorrect ? bn ? q.encouragement.bn : q.encouragement.en : bn ? "আরেকবার চেষ্টা করুন — উপরের গ্রাফ বা ইঙ্গিত দেখে নিন।" : "Almost! Try checking the peak value on the graph above."
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                            lineNumber: 558,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                    lineNumber: 549,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, block.id, true, {
                            fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                            lineNumber: 480,
                            columnNumber: 15
                        }, this);
                    }
                    return null;
                })
            }, void 0, false, {
                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                lineNumber: 322,
                columnNumber: 7
            }, this),
            cognitive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-white p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: microStep === 0,
                        onClick: ()=>setMicroStep(Math.max(0, microStep - 1)),
                        className: "inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold disabled:opacity-40",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                className: "h-5 w-5",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 586,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: bn ? "আগের ধাপ" : "Previous Step"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 587,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                        lineNumber: 580,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: microStep >= lesson.blocks.length - 1,
                        onClick: ()=>setMicroStep(Math.min(lesson.blocks.length - 1, microStep + 1)),
                        className: "inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-emerald-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-40",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: bn ? "পরবর্তী ধাপ" : "Next Step"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 596,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                className: "h-5 w-5",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                                lineNumber: 597,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                        lineNumber: 590,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
                lineNumber: 579,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/src/components/AdaptiveLessonView.tsx",
        lineNumber: 126,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/src/components/ImpactModelView.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ImpactModelView",
    ()=>ImpactModelView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$earth$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/earth.mjs [app-ssr] (ecmascript) <export default as Globe2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$complex$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/building-complex.mjs [app-ssr] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/target.mjs [app-ssr] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$check$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarCheck2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/calendar-check-2.mjs [app-ssr] (ecmascript) <export default as CalendarCheck2>");
"use client";
;
;
function ImpactModelView({ language }) {
    const bn = language === "bn";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-extrabold text-teal-900",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                className: "h-3.5 w-3.5",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                lineNumber: 14,
                                columnNumber: 11
                            }, this),
                            "Aethermind 2026 • Education (Edtech)"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                        lineNumber: 13,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "mt-2 text-2xl font-extrabold text-slate-900",
                        children: bn ? "SDG লক্ষ্যমাত্রা, বিজনেস মডেল ও ১০ দিনের বাস্তবায়ন পরিকল্পনা" : "SDG Alignment, Institutional Business Model & Build Roadmap"
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-sm text-slate-600",
                        children: bn ? "শিক্ষার্থীরা সম্পূর্ণ বিনামূল্যে ব্যবহার করবে। বিদ্যালয়, এনজিও, প্রকাশক ও পরীক্ষা বোর্ড প্রতিষ্ঠানের লাইসেন্সের মাধ্যমে আয় হবে।" : "Students and families never pay. Revenue comes from schools, NGOs, textbook publishers, and exam boards serving mixed classrooms."
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-4 md:grid-cols-4",
                children: [
                    {
                        code: "SDG 4.5",
                        title: "Equal Access in Education",
                        desc: "Gives visually impaired and diverse learners equal access to graph-heavy STEM content."
                    },
                    {
                        code: "SDG 4.a",
                        title: "Inclusive Learning Environments",
                        desc: "Zero-install PWA works on low-cost Android phones across mainstream and special schools."
                    },
                    {
                        code: "SDG 10.2",
                        title: "Social Inclusion of All",
                        desc: "Normal mode by default eliminates stigma — one platform for every learner in the room."
                    },
                    {
                        code: "SDG 10.3",
                        title: "Reduced Inequality of Outcome",
                        desc: "Closes the STEM, university admission, and employment gap for marginalised students."
                    }
                ].map((sdg)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl border border-slate-200 bg-white p-4 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "inline-flex items-center gap-1.5 text-sm font-extrabold text-teal-700",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$earth$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe2$3e$__["Globe2"], {
                                        className: "h-4 w-4",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 55,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: sdg.code
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 56,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "mt-1.5 font-extrabold text-slate-900",
                                children: sdg.title
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                lineNumber: 58,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-xs text-slate-600",
                                children: sdg.desc
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, this)
                        ]
                    }, sdg.code, true, {
                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-6 lg:grid-cols-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "flex items-center gap-2 text-lg font-extrabold text-slate-900",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$complex$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"], {
                                        className: "h-5 w-5 text-teal-700",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 68,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? "প্রতিষ্ঠানভিত্তিক বিজনেস মডেল (§২৪)" : "Institutional Business Model (§7 & §24)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 69,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 overflow-x-auto",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                    className: "w-full text-left text-xs sm:text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                className: "border-b border-slate-200 text-slate-500",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "py-2 pr-3",
                                                        children: "Customer"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                        lineNumber: 75,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "py-2 pr-3",
                                                        children: "Offer"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                        lineNumber: 76,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "py-2",
                                                        children: "Pricing (Working Assumption)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                        lineNumber: 77,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                lineNumber: 74,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                            lineNumber: 73,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                            className: "divide-y divide-slate-100",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5 pr-3 font-bold",
                                                            children: "Mainstream & Special Schools"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 82,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5 pr-3",
                                                            children: "Inclusive-learning licence + teacher dashboard"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 83,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5",
                                                            children: "BDT 15,000–40,000 / year or per student"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 84,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                    lineNumber: 81,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5 pr-3 font-bold",
                                                            children: "NGOs & Disability Orgs"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 87,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5 pr-3",
                                                            children: "Funded pilot programmes, training & reporting"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 88,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5",
                                                            children: "Project-based / grant-supported"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 89,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                    lineNumber: 86,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5 pr-3 font-bold",
                                                            children: "Publishers & Edtech"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 92,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5 pr-3",
                                                            children: "Accessibility API converting content blocks"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 93,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5",
                                                            children: "Per-page or per-block fee"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 94,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                    lineNumber: 91,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5 pr-3 font-bold",
                                                            children: "Exam Boards"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 97,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5 pr-3",
                                                            children: "Accessible exam-material conversion"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 98,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-2.5",
                                                            children: "Per-exam or annual contract"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                            lineNumber: 99,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                    lineNumber: 96,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                            lineNumber: 80,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "flex items-center gap-2 text-lg font-extrabold text-slate-900",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                        className: "h-5 w-5 text-teal-700",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 108,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? "নিরাপত্তা, গোপনীয়তা ও নৈতিক মানদণ্ড (§২৩)" : "Privacy, Ethics & WCAG 2.2 AA (§23)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 109,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                lineNumber: 107,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-3 space-y-2 text-sm text-slate-700",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            "• ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Needs, not labels:"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                lineNumber: 112,
                                                columnNumber: 19
                                            }, this),
                                            " Full access without mandatory disability disclosure."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 112,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            "• ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Support, never diagnose:"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                lineNumber: 113,
                                                columnNumber: 19
                                            }, this),
                                            " Adapts presentation & pacing; never makes medical claims."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 113,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            "• ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Human in the loop:"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                lineNumber: 114,
                                                columnNumber: 19
                                            }, this),
                                            " Teachers confirm low-confidence chart extractions and review AI adaptations."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 114,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            "• ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Local-first privacy:"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                lineNumber: 115,
                                                columnNumber: 19
                                            }, this),
                                            " Preferences stay on-device when possible, with explicit guardian consent."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 115,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            "• ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Round 1 Compliance:"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                                lineNumber: 116,
                                                columnNumber: 19
                                            }, this),
                                            " 100% static TypeScript/Next.js PWA mockup; zero backend/AI calls prior to Dec 11."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 116,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                lineNumber: 111,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "flex items-center gap-2 text-lg font-extrabold text-slate-900",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$check$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarCheck2$3e$__["CalendarCheck2"], {
                                className: "h-5 w-5 text-teal-700",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                lineNumber: 124,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: bn ? "১০ দিনের পূর্ণাঙ্গ নির্মাণ পরিকল্পনা (ডিসেম্বর ১১–২০)" : "Ten-Day Build Plan (Dec 11–20)"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                lineNumber: 125,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                        lineNumber: 123,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4",
                        children: [
                            {
                                d: "Days 1–2",
                                t: "Auth, PostgreSQL + JSONB schema, accessible onboarding & profile"
                            },
                            {
                                d: "Days 3–4",
                                t: "Universal Content Model, lesson upload, normal learner renderer"
                            },
                            {
                                d: "Day 5",
                                t: "Blind & low-vision profile: Bangla TTS, graph insights, sonification & haptics"
                            },
                            {
                                d: "Day 6",
                                t: "Dyslexia & Deaf profiles: chunking, word highlight, captions & patterns"
                            },
                            {
                                d: "Day 7",
                                t: "Cognitive profile: simplification, 5-min micro-lessons, gentle rewards"
                            },
                            {
                                d: "Day 8",
                                t: "pgvector RAG AI Tutor + Teacher review queue & confidence confirmation"
                            },
                            {
                                d: "Day 9",
                                t: "WCAG 2.2 AA audit, screen-reader testing & feedback from visually impaired learners"
                            },
                            {
                                d: "Day 10",
                                t: "Pre-cached demo rehearsal, README with third-party AI disclosure"
                            }
                        ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-xl border border-slate-100 bg-slate-50 p-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-xs font-extrabold text-teal-700",
                                        children: item.d
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 139,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-1 text-xs font-medium text-slate-700",
                                        children: item.t
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                        lineNumber: 140,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, item.d, true, {
                                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                                lineNumber: 138,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/src/components/ImpactModelView.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/src/components/JudgeDemoView.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "JudgeDemoView",
    ()=>JudgeDemoView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/volume-2.mjs [app-ssr] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eighth$2d$notes$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/eighth-notes.mjs [app-ssr] (ecmascript) <export default as Music>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$captions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Subtitles$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/captions.mjs [app-ssr] (ecmascript) <export default as Subtitles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/brain.mjs [app-ssr] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/adaptationEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/insightEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$sonificationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/sonificationEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/speechEngine.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function JudgeDemoView({ lesson, language, onActivateProfileAndLearn }) {
    const bn = language === "bn";
    const graphBlock = lesson.blocks.find((b)=>b.type === "graph" && b.representations.graphData);
    const paraBlock = lesson.blocks.find((b)=>b.type === "paragraph");
    const chart = graphBlock?.representations.graphData;
    const narrative = chart ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generateGraphNarrative"])(chart) : null;
    const presetOrder = [
        "standard",
        "blind",
        "dyslexia",
        "deaf",
        "cognitive"
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-2xl border border-teal-200 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 p-6 text-white shadow-lg",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-center justify-between gap-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-extrabold text-teal-200",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                        className: "h-3.5 w-3.5",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                        lineNumber: 36,
                                        columnNumber: 15
                                    }, this),
                                    bn ? "বিচারকদের জন্য লাইভ ডেমো (§১৯ & §২৭)" : "Live Judge Demo (§19 & §27)"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                lineNumber: 35,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "mt-2 text-2xl font-extrabold sm:text-3xl",
                                children: bn ? "একটি পাঠ। পাঁচজন শিক্ষার্থী। তাৎক্ষণিক রূপান্তর।" : "One Lesson. Five Learners. Real-Time Transformation."
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                lineNumber: 39,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1.5 max-w-3xl text-sm text-slate-300",
                                children: bn ? `পাঠ "${lesson.titleBn}" একই ইউনিভার্সাল কনটেন্ট ব্লক থেকে ৫টি ভিন্ন চাহিদার শিক্ষার্থীর জন্য কীভাবে রূপ নেয় তা পাশাপাশি দেখুন।` : `The teacher uploads "${lesson.title}" once. Below, the exact same Universal Content Blocks render live for five learners across one inclusive classroom.`
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                lineNumber: 44,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                        lineNumber: 34,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
                children: presetOrder.map((pid)=>{
                    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][pid];
                    const simProfile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createDefaultProfile"])(pid);
                    const adaptedPara = paraBlock ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["selectBlockText"])(paraBlock.representations, simProfile, language) : null;
                    const cardTheme = pid === "blind" ? "border-yellow-400 bg-zinc-950 text-yellow-100" : pid === "dyslexia" ? "dyslexia-surface border-amber-300" : pid === "deaf" ? "border-sky-300 bg-sky-50/70 text-slate-900" : pid === "cognitive" ? "border-emerald-300 bg-emerald-50/60 text-slate-900" : "border-slate-200 bg-white text-slate-900";
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: `flex flex-col justify-between rounded-2xl border-2 p-5 shadow-sm ${cardTheme}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `rounded-full px-2.5 py-0.5 text-xs font-extrabold ${pid === "blind" ? "bg-yellow-400 text-zinc-950" : "bg-slate-900 text-white"}`,
                                                children: bn ? meta.badgeBn : meta.badgeEn
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 80,
                                                columnNumber: 19
                                            }, this),
                                            pid === "blind" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                                className: "h-5 w-5 text-yellow-400",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 89,
                                                columnNumber: 39
                                            }, this),
                                            pid === "dyslexia" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                className: "h-5 w-5 text-amber-700",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 90,
                                                columnNumber: 42
                                            }, this),
                                            pid === "deaf" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$captions$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Subtitles$3e$__["Subtitles"], {
                                                className: "h-5 w-5 text-sky-700",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 91,
                                                columnNumber: 38
                                            }, this),
                                            pid === "cognitive" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                                className: "h-5 w-5 text-emerald-700",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 92,
                                                columnNumber: 43
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                        lineNumber: 79,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mt-2.5 text-xl font-extrabold",
                                        children: bn ? meta.titleBn : meta.titleEn
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                        lineNumber: 95,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: `mt-1 text-xs ${pid === "blind" ? "text-zinc-300" : "text-slate-600"}`,
                                        children: bn ? meta.summaryBn : meta.summaryEn
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                        lineNumber: 98,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `mt-4 rounded-xl border p-3.5 text-sm ${pid === "blind" ? "border-zinc-700 bg-zinc-900 text-white" : "border-slate-200 bg-white text-slate-900"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xs font-extrabold uppercase tracking-wider text-teal-700",
                                                children: adaptedPara?.badge
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 110,
                                                columnNumber: 19
                                            }, this),
                                            pid === "dyslexia" && adaptedPara ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-2 space-y-1.5",
                                                children: adaptedPara.chunks.map((c, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "rounded bg-amber-50 px-2 py-1 text-xs font-semibold",
                                                        children: c
                                                    }, idx, false, {
                                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                        lineNumber: 116,
                                                        columnNumber: 25
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 114,
                                                columnNumber: 21
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1.5 text-xs leading-relaxed",
                                                children: pid === "blind" && narrative ? bn ? narrative.summaryBn : narrative.summaryEn : adaptedPara?.text
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 122,
                                                columnNumber: 21
                                            }, this),
                                            pid === "deaf" && narrative && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-2 rounded bg-sky-50 p-2 text-xs font-bold text-sky-900",
                                                children: bn ? `ভিজ্যুয়াল ইনসাইট: ${narrative.insights[0]?.bn}` : `Visual Callout: ${narrative.insights[0]?.en}`
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 132,
                                                columnNumber: 21
                                            }, this),
                                            pid === "cognitive" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between text-[11px] font-bold text-emerald-800",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: bn ? "ধাপ ১ / ৫" : "Step 1 of 5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                                lineNumber: 140,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "20%"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                                lineNumber: 141,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                        lineNumber: 139,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-1 h-2 w-full rounded-full bg-emerald-100",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "h-full w-1/5 rounded-full bg-emerald-600"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                            lineNumber: 144,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                        lineNumber: 143,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 138,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                        lineNumber: 103,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                lineNumber: 78,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4 flex flex-wrap gap-2",
                                children: [
                                    pid === "blind" && chart && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$sonificationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sonificationEngine"].playSeries(chart.points),
                                                className: "inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-yellow-400 px-3 py-2 text-xs font-extrabold text-zinc-950",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eighth$2d$notes$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__["Music"], {
                                                        className: "h-4 w-4",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                        lineNumber: 159,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: bn ? "সাউন্ড গ্রাফ" : "Hear Sound Graph"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                        lineNumber: 160,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 154,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>narrative && __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["speechEngine"].speak(bn ? narrative.summaryBn : narrative.summaryEn, {
                                                        language
                                                    }),
                                                className: "inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-yellow-400 px-3 py-2 text-xs font-extrabold text-yellow-200",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                                        className: "h-4 w-4",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                        lineNumber: 172,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: bn ? "শুনুন" : "Speak"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 162,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                        lineNumber: 153,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>onActivateProfileAndLearn(pid),
                                        className: `inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold ${pid === "blind" ? "border border-zinc-600 bg-zinc-900 text-white hover:border-yellow-400" : "bg-teal-700 text-white hover:bg-teal-800"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: bn ? `${meta.titleBn}-এ পূর্ণ পাঠ খুলুন` : `Open Full Lesson as ${meta.titleEn}`
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 187,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                className: "h-4 w-4",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                                lineNumber: 192,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                        lineNumber: 178,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                                lineNumber: 151,
                                columnNumber: 15
                            }, this)
                        ]
                    }, pid, true, {
                        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                        lineNumber: 74,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/src/components/JudgeDemoView.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/src/components/Navbar.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/camera.mjs [app-ssr] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs [app-ssr] (ecmascript) <export default as SlidersHorizontal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/users.mjs [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/chart-column.mjs [app-ssr] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/globe.mjs [app-ssr] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs [app-ssr] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/cpu.mjs [app-ssr] (ecmascript) <export default as Cpu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/award.mjs [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/adaptationEngine.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function Navbar({ portal, onPortalChange, activeTab, onTabChange, language, onToggleLanguage, profile, onOpenOnboarding, onOpenAISettings, aiStatusLabel, backendOnline }) {
    const bn = language === "bn";
    const highContrast = profile.preferences.highContrast;
    const preset = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][profile.presetId];
    const portalTabs = {
        student: [
            {
                id: "learn",
                labelEn: "My Lessons",
                labelBn: "আমার পাঠ",
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                    className: "h-4 w-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/frontend/src/components/Navbar.tsx",
                    lineNumber: 58,
                    columnNumber: 72
                }, this)
            },
            {
                id: "capture",
                labelEn: "Scan Textbook (AI)",
                labelBn: "বই স্ক্যান (AI)",
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                    className: "h-4 w-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/frontend/src/components/Navbar.tsx",
                    lineNumber: 59,
                    columnNumber: 89
                }, this)
            }
        ],
        teacher: [
            {
                id: "teacher",
                labelEn: "Review & Publish Studio",
                labelBn: "পর্যালোচনা ও পাঠ প্রকাশ",
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                    className: "h-4 w-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/frontend/src/components/Navbar.tsx",
                    lineNumber: 62,
                    columnNumber: 102
                }, this)
            },
            {
                id: "capture",
                labelEn: "Extract Page (AI)",
                labelBn: "পাতা বিশ্লেষণ (AI)",
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                    className: "h-4 w-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/frontend/src/components/Navbar.tsx",
                    lineNumber: 63,
                    columnNumber: 91
                }, this)
            }
        ],
        judge: [
            {
                id: "demo",
                labelEn: "5-Profile Live Demo",
                labelBn: "৫-প্রোফাইল লাইভ ডেমো",
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                    className: "h-4 w-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/frontend/src/components/Navbar.tsx",
                    lineNumber: 66,
                    columnNumber: 92
                }, this)
            },
            {
                id: "impact",
                labelEn: "Architecture, AI & SDG",
                labelBn: "আর্কিটেকচার, AI ও SDG",
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
                    className: "h-4 w-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/frontend/src/components/Navbar.tsx",
                    lineNumber: 67,
                    columnNumber: 98
                }, this)
            }
        ]
    };
    const roles = [
        {
            id: "student",
            labelEn: "Student Portal",
            labelBn: "শিক্ষার্থী পোর্টাল",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                className: "h-4 w-4",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/frontend/src/components/Navbar.tsx",
                lineNumber: 82,
                columnNumber: 13
            }, this),
            activeClass: "bg-teal-700 text-white shadow-sm"
        },
        {
            id: "teacher",
            labelEn: "Teacher Studio",
            labelBn: "শিক্ষক প্যানেল",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                className: "h-4 w-4",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/frontend/src/components/Navbar.tsx",
                lineNumber: 89,
                columnNumber: 13
            }, this),
            activeClass: "bg-indigo-700 text-white shadow-sm"
        },
        {
            id: "judge",
            labelEn: "Platform Preview",
            labelBn: "প্ল্যাটফর্ম প্রিভিউ",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                className: "h-4 w-4",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/frontend/src/components/Navbar.tsx",
                lineNumber: 96,
                columnNumber: 13
            }, this),
            activeClass: "bg-amber-600 text-white shadow-sm"
        }
    ];
    const tabs = portalTabs[portal];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `sticky top-0 z-40 border-b ${highContrast ? "border-yellow-400 bg-zinc-950 text-yellow-200" : "border-slate-200 bg-white/95 text-slate-900 backdrop-blur"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `flex h-10 w-10 items-center justify-center rounded-xl font-extrabold ${highContrast ? "bg-yellow-400 text-zinc-950" : "bg-teal-600 text-white"}`,
                                "aria-hidden": "true",
                                children: "SX"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/Navbar.tsx",
                                lineNumber: 114,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-lg font-extrabold tracking-tight",
                                                children: "SenseCanvas X"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/Navbar.tsx",
                                                lineNumber: 124,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `hidden rounded-full px-2 py-0.5 text-[11px] font-bold sm:inline-block ${highContrast ? "bg-yellow-400/20 text-yellow-300" : "bg-teal-50 text-teal-800"}`,
                                                children: bn ? "এক পাঠ। সবার জন্য।" : "One lesson. Every learner."
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/Navbar.tsx",
                                                lineNumber: 125,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                                        lineNumber: 123,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: `text-xs ${highContrast ? "text-zinc-300" : "text-slate-500"}`,
                                        children: portal === "student" ? bn ? `শিক্ষার্থী মোড • ${preset.titleBn}` : `Student View • ${preset.titleEn}` : portal === "teacher" ? bn ? "শিক্ষক ও বিশেষজ্ঞ কর্মক্ষেত্র — পাঠ তৈরি ও অনুমোদন" : "Teacher & Specialist Workspace — Author & Review" : bn ? "হ্যাকাথন বিচারক মোড — ৫ প্রোফাইল তুলনা ও সিস্টেম আর্কিটেকচার" : "Judge Showcase — 5-Profile Live Comparison & Architecture"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                                        lineNumber: 133,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/Navbar.tsx",
                                lineNumber: 122,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "group",
                        "aria-label": bn ? "ব্যবহারকারীর ধরন পরিবর্তন করুন" : "Switch portal role",
                        className: `flex flex-wrap items-center gap-1 rounded-2xl border p-1 ${highContrast ? "border-yellow-400 bg-zinc-900" : "border-slate-200 bg-slate-100"}`,
                        children: roles.map((r)=>{
                            const isActive = portal === r.id;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>onPortalChange(r.id),
                                "aria-pressed": isActive,
                                className: `inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${isActive ? highContrast ? "bg-yellow-400 text-zinc-950" : r.activeClass : highContrast ? "text-zinc-200 hover:bg-zinc-800" : "text-slate-700 hover:bg-white"}`,
                                children: [
                                    r.icon,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? r.labelBn : r.labelEn
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                                        lineNumber: 176,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, r.id, true, {
                                fileName: "[project]/frontend/src/components/Navbar.tsx",
                                lineNumber: 160,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onOpenAISettings,
                                className: `inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${highContrast ? "border-yellow-400 bg-zinc-900 text-yellow-200" : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"}`,
                                title: "Configure Backend & AI Engine",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `h-2 w-2 rounded-full ${backendOnline ? "bg-emerald-500" : "bg-amber-500"}`,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                                        lineNumber: 194,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__["Cpu"], {
                                        className: "h-3.5 w-3.5 text-teal-700",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                                        lineNumber: 198,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden md:inline",
                                        children: aiStatusLabel
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                                        lineNumber: 199,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/Navbar.tsx",
                                lineNumber: 184,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onToggleLanguage,
                                "aria-label": bn ? "Switch language to English" : "ভাষা বাংলায় পরিবর্তন করুন",
                                className: `inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold ${highContrast ? "border-yellow-400 bg-zinc-900 text-yellow-300" : "border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
                                        className: "h-4 w-4",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                                        lineNumber: 212,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? "বাংলা | EN" : "EN | বাংলা"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                                        lineNumber: 213,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/Navbar.tsx",
                                lineNumber: 202,
                                columnNumber: 11
                            }, this),
                            portal === "student" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onOpenOnboarding,
                                className: `inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold ${highContrast ? "border-yellow-400 bg-zinc-900 text-white" : "border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__["SlidersHorizontal"], {
                                        className: "h-4 w-4",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                                        lineNumber: 226,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? "শেখার সেটআপ" : "My Setup"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                                        lineNumber: 227,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/Navbar.tsx",
                                lineNumber: 217,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/Navbar.tsx",
                        lineNumber: 183,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/Navbar.tsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `border-t px-4 py-2 ${highContrast ? "border-zinc-800 bg-zinc-900" : "border-slate-100 bg-slate-50/80"}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            "aria-label": "Workspace navigation",
                            className: "flex flex-wrap items-center gap-2",
                            children: tabs.map((tab)=>{
                                const active = activeTab === tab.id;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>onTabChange(tab.id),
                                    "aria-current": active ? "page" : undefined,
                                    className: `inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-1.5 text-sm font-bold transition ${active ? highContrast ? "bg-yellow-400 text-zinc-950" : portal === "teacher" ? "bg-indigo-700 text-white" : portal === "judge" ? "bg-amber-600 text-white" : "bg-teal-700 text-white" : highContrast ? "text-zinc-200 hover:bg-zinc-800" : "text-slate-700 hover:bg-white"}`,
                                    children: [
                                        tab.icon,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: bn ? tab.labelBn : tab.labelEn
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/Navbar.tsx",
                                            lineNumber: 264,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, tab.id, true, {
                                    fileName: "[project]/frontend/src/components/Navbar.tsx",
                                    lineNumber: 244,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/frontend/src/components/Navbar.tsx",
                            lineNumber: 240,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `text-xs font-medium ${highContrast ? "text-zinc-400" : "text-slate-500"}`,
                            children: portal === "student" ? bn ? "শিক্ষার্থীরা বিনামূল্যে ব্যবহার করতে পারে • শুধু শেখার সরঞ্জাম" : "Free for students • Distraction-free learning tools only" : portal === "teacher" ? bn ? "শিক্ষক অনুমোদন ছাড়া কোনো AI পরিবর্তন শিক্ষার্থীদের কাছে যায় না" : "Human-in-the-loop: teachers verify AI adaptations & chart numbers" : bn ? "বিচারকদের জন্য ৩ মিনিটের লাইভ ডেমো ভিউ" : "Judge view: compare all 5 accessibility modes side by side"
                        }, void 0, false, {
                            fileName: "[project]/frontend/src/components/Navbar.tsx",
                            lineNumber: 270,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/src/components/Navbar.tsx",
                    lineNumber: 239,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/src/components/Navbar.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/src/components/Navbar.tsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/src/components/OnboardingModal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "OnboardingModal",
    ()=>OnboardingModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/check.mjs [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/volume-2.mjs [app-ssr] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/adaptationEngine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/speechEngine.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function OnboardingModal({ isOpen, onClose, profile, onSaveProfile, language }) {
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [draft, setDraft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(profile);
    if (!isOpen) return null;
    const bn = language === "bn";
    const speakPrompt = (textEn, textBn)=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$speechEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["speechEngine"].speak(bn ? textBn : textEn, {
            language,
            rate: draft.preferences.speechRate
        });
    };
    const toggleNeed = (key)=>{
        const nextNeeds = {
            ...draft.needs,
            [key]: !draft.needs[key]
        };
        // Infer nearest preset label for display while preserving multi-need flags
        let nextPreset = "standard";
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
                hapticsEnabled: nextNeeds.screenReaderAudio || nextNeeds.captionsVisualFirst
            }
        });
    };
    const applyPreset = (presetId)=>{
        const preset = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][presetId];
        setDraft({
            ...draft,
            presetId,
            needs: {
                ...preset.needs
            },
            preferences: {
                ...draft.preferences,
                ...preset.preferencesPatch
            }
        });
    };
    const handleFinish = ()=>{
        onSaveProfile(draft);
        onClose();
    };
    const checklistItems = [
        {
            key: "screenReaderAudio",
            qEn: "Do you prefer listening to reading, or use a screen reader?",
            qBn: "আপনি কি পড়ার চেয়ে শুনে বুঝতে বেশি পছন্দ করেন, বা স্ক্রিন রিডার ব্যবহার করেন?",
            hintEn: "Enables Bangla spoken summaries, sound graphs & keyboard/touch stepping",
            hintBn: "বাংলা কণ্ঠ ব্যাখ্যা, সাউন্ড গ্রাফ ও কিবোর্ড নেভিগেশন চালু করে"
        },
        {
            key: "largeTextHighContrast",
            qEn: "Do small letters or low contrast make reading hard?",
            qBn: "ছোট লেখা বা হালকা রঙ পড়তে কি কষ্ট হয়?",
            hintEn: "Enables large text, high-contrast theme & zoomable layouts",
            hintBn: "বড় লেখা ও হাই-কনট্রাস্ট দৃশ্যমানতা চালু করে"
        },
        {
            key: "dyslexiaFriendly",
            qEn: "Do long paragraphs feel tiring or jumpy to decode?",
            qBn: "লম্বা অনুচ্ছেদ পড়তে কি অক্ষরগুলো একসাথে জড়িয়ে যায়?",
            hintEn: "Enables wide letter spacing, short chunks & word-highlighted read-aloud",
            hintBn: "প্রশস্ত অক্ষর ফাঁকা, ছোট অংশ ও শব্দ হাইলাইট চালু করে"
        },
        {
            key: "captionsVisualFirst",
            qEn: "Do you find it hard to hear videos or audio?",
            qBn: "অডিও বা ভিডিও শুনতে কি অসুবিধা হয়?",
            hintEn: "Enables full captions, visual-first insights & pattern-safe charts (no audio required)",
            hintBn: "সম্পূর্ণ ক্যাপশন, ভিজ্যুয়াল-ফার্স্ট ব্যাখ্যা ও রঙ-নিরাপদ প্যাটার্ন চালু করে"
        },
        {
            key: "calmStructuredPacing",
            qEn: "Do you prefer short, calm, step-by-step lessons?",
            qBn: "আপনি কি শান্ত ও ছোট ছোট ধাপে পাঠ নিতে পছন্দ করেন?",
            hintEn: "Enables 5-minute micro-lessons, one task per screen & literal wording",
            hintBn: "এক পর্দায় একটি ধাপ, শান্ত রঙ ও সহজ ভাষা চালু করে"
        },
        {
            key: "motorVoiceKeyboard",
            qEn: "Is it hard to use a small touchscreen target or mouse?",
            qBn: "ছোট বোতামে ট্যাপ করতে বা মাউস ব্যবহার করতে কি অসুবিধা হয়?",
            hintEn: "Enables extra-large targets, voice commands & keyboard-only stepping",
            hintBn: "বড় বোতাম, ভয়েস কমান্ড ও কিবোর্ড নিয়ন্ত্রণ চালু করে"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "onboarding-title",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-4 border-b border-slate-200 pb-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-bold uppercase tracking-wider text-teal-700",
                                    children: bn ? `ধাপ ${step} / ৫ — চাহিদাভিত্তিক সেটআপ` : `Step ${step} of 5 — Needs, Not Labels`
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 140,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "onboarding-title",
                                    className: "mt-1 text-2xl font-extrabold",
                                    children: bn ? "আপনি কীভাবে শিখতে পছন্দ করেন?" : "How do you like to learn?"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 143,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                            lineNumber: 139,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>speakPrompt("How do you like to learn? You can skip at any time or choose what feels comfortable.", "আপনি কীভাবে শিখতে পছন্দ করেন? যেকোনো সময় এটি এড়িয়ে যেতে পারেন অথবা আপনার সুবিধামতো অপশন বেছে নিন।"),
                                    className: "inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100",
                                    "aria-label": bn ? "নির্দেশনা শুনুন" : "Read instructions aloud",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                            className: "h-4 w-4 text-teal-700",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 160,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: bn ? "শুনুন" : "Listen"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 161,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 149,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onClose,
                                    className: "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-300 hover:bg-slate-100",
                                    "aria-label": bn ? "বন্ধ করুন" : "Close setup",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "h-5 w-5",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                        lineNumber: 169,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 163,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                            lineNumber: 148,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                    lineNumber: 138,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-full rounded-full bg-teal-600 transition-all",
                        style: {
                            width: `${step / 5 * 100}%`
                        }
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                        lineNumber: 176,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                    lineNumber: 175,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-6 space-y-5",
                    children: [
                        step === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-lg font-bold",
                                    children: bn ? "১. অ্যাপটি কে ব্যবহার করছেন?" : "1. Who is using SenseCanvas X?"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 185,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid gap-3 sm:grid-cols-3",
                                    children: [
                                        {
                                            id: "learner",
                                            en: "Learner",
                                            bn: "শিক্ষার্থী"
                                        },
                                        {
                                            id: "guardian",
                                            en: "Parent / Guardian",
                                            bn: "অভিভাবক"
                                        },
                                        {
                                            id: "teacher",
                                            en: "Teacher / Educator",
                                            bn: "শিক্ষক"
                                        }
                                    ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setDraft({
                                                    ...draft,
                                                    role: item.id
                                                }),
                                            className: `min-h-[60px] rounded-xl border-2 px-4 py-3 text-left font-bold transition ${draft.role === item.id ? "border-teal-600 bg-teal-50 text-teal-900" : "border-slate-200 hover:border-slate-300"}`,
                                            children: bn ? item.bn : item.en
                                        }, item.id, false, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 196,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 188,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                            lineNumber: 184,
                            columnNumber: 13
                        }, this),
                        step === 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-lg font-bold",
                                    children: bn ? "২. শ্রেণি ও বয়স নির্বাচন করুন" : "2. Age group and class level"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 215,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid gap-3 sm:grid-cols-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    htmlFor: "class-level-select",
                                                    className: "block text-sm font-semibold text-slate-700",
                                                    children: bn ? "শ্রেণি / স্তর" : "Class Level"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                    lineNumber: 220,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                    id: "class-level-select",
                                                    value: draft.classLevel,
                                                    onChange: (e)=>setDraft({
                                                            ...draft,
                                                            classLevel: e.target.value
                                                        }),
                                                    className: "mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 px-3 py-2 font-medium",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "Class 6-8 (NCTB)",
                                                            children: "Class 6–8 (NCTB)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                            lineNumber: 229,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "Class 9-10 (NCTB)",
                                                            children: "Class 9–10 (NCTB)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                            lineNumber: 230,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "HSC / College",
                                                            children: "HSC / College"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                            lineNumber: 231,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "University",
                                                            children: "University"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                            lineNumber: 232,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                    lineNumber: 223,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 219,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    htmlFor: "pref-lang-select",
                                                    className: "block text-sm font-semibold text-slate-700",
                                                    children: bn ? "প্রধান ভাষা" : "Preferred Language"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                    lineNumber: 236,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                    id: "pref-lang-select",
                                                    value: draft.preferences.language,
                                                    onChange: (e)=>setDraft({
                                                            ...draft,
                                                            preferences: {
                                                                ...draft.preferences,
                                                                language: e.target.value
                                                            }
                                                        }),
                                                    className: "mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 px-3 py-2 font-medium",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "bn",
                                                            children: "বাংলা (Bangla First)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                            lineNumber: 250,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "en",
                                                            children: "English"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                            lineNumber: 251,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                    lineNumber: 239,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 235,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 218,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                            lineNumber: 214,
                            columnNumber: 13
                        }, this),
                        step === 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-lg font-bold",
                                    children: bn ? "৩. আপনার জন্য কোনগুলো সহায়ক? (একাধিক বাছাই করতে পারেন)" : "3. What helps you learn best? (Combine as many as needed)"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 260,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-slate-600",
                                    children: bn ? "কোনো মেডিকেল লেবেল ছাড়াই আপনার পছন্দের সহায়তাগুলো চালু করুন।" : "A learner can have several needs at once — no diagnosis or label required."
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 265,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2.5",
                                    children: checklistItems.map((item)=>{
                                        const checked = draft.needs[item.key];
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            role: "checkbox",
                                            "aria-checked": checked,
                                            onClick: ()=>toggleNeed(item.key),
                                            className: `flex min-h-[60px] w-full items-start gap-3 rounded-xl border-2 p-3.5 text-left transition ${checked ? "border-teal-600 bg-teal-50" : "border-slate-200 hover:bg-slate-50"}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${checked ? "border-teal-600 bg-teal-600 text-white" : "border-slate-400 bg-white"}`,
                                                    children: checked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        className: "h-4 w-4",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                        lineNumber: 289,
                                                        columnNumber: 37
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                    lineNumber: 284,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "block font-bold",
                                                            children: bn ? item.qBn : item.qEn
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                            lineNumber: 292,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "mt-0.5 block text-xs text-slate-600",
                                                            children: bn ? item.hintBn : item.hintEn
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                            lineNumber: 293,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                    lineNumber: 291,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, item.key, true, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 274,
                                            columnNumber: 21
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 270,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                            lineNumber: 259,
                            columnNumber: 13
                        }, this),
                        step === 4 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-lg font-bold",
                                    children: bn ? "৪. আপনার পাঠের লাইভ প্রিভিউ" : "4. Live preview of your lesson style"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 304,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-slate-600",
                                    children: bn ? "এটি কি আপনার জন্য আরামদায়ক মনে হচ্ছে? না হলে নিচে থেকে বদলাতে পারেন।" : 'See how a lesson block looks with your chosen settings. Say "Yes, this feels right" or adjust.'
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 307,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `rounded-2xl border-2 p-5 ${draft.preferences.highContrast ? "border-yellow-400 bg-zinc-950 text-yellow-100" : draft.needs.dyslexiaFriendly ? "dyslexia-surface border-amber-300" : "border-teal-200 bg-slate-50 text-slate-900"} ${draft.preferences.fontSize === "xlarge" ? "text-xl" : draft.preferences.fontSize === "large" ? "text-lg" : "text-base"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-block rounded-full bg-teal-700 px-2.5 py-0.5 text-xs font-bold text-white",
                                            children: bn ? __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][draft.presetId].titleBn : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][draft.presetId].titleEn
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 327,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 font-medium",
                                            children: bn ? "জুলাই মাসে ঢাকায় ৪১০ মিলিমিটার বৃষ্টিপাত হয়েছে, যা ছয় মাসের মধ্যে সর্বোচ্চ।" : "Dhaka recorded 410 mm of rain in July — the highest peak across all six months."
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 330,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 312,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                            lineNumber: 303,
                            columnNumber: 13
                        }, this),
                        step === 5 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-lg font-bold",
                                    children: bn ? "৫. ঐচ্ছিক প্রিসেট ও গোপনীয়তা সম্মতি" : "5. Optional specialised presets & privacy consent"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 341,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-slate-600",
                                    children: bn ? "আপনি চাইলে একটি দ্রুত প্রিসেট বেছে নিতে পারেন (সম্পূর্ণ ঐচ্ছিক)।" : "Declaring a disability is completely optional. Normal mode works by default."
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 344,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid gap-2.5 sm:grid-cols-2",
                                    children: Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"]).map((pid)=>{
                                        const p = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$adaptationEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROFILE_PRESETS"][pid];
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>applyPreset(pid),
                                            className: `min-h-[56px] rounded-xl border-2 p-3 text-left transition ${draft.presetId === pid ? "border-teal-600 bg-teal-50" : "border-slate-200 hover:bg-slate-50"}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "font-bold",
                                                    children: bn ? p.titleBn : p.titleEn
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                    lineNumber: 361,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-slate-600",
                                                    children: bn ? p.badgeBn : p.badgeEn
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                    lineNumber: 362,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, pid, true, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 353,
                                            columnNumber: 21
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 349,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "checkbox",
                                            checked: draft.consentGiven,
                                            onChange: (e)=>setDraft({
                                                    ...draft,
                                                    consentGiven: e.target.checked
                                                }),
                                            className: "mt-1 h-5 w-5 rounded border-slate-300 text-teal-600"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 369,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "inline-flex items-center gap-1 font-bold text-slate-900",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                                            className: "h-4 w-4 text-teal-700",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                            lineNumber: 377,
                                                            columnNumber: 21
                                                        }, this),
                                                        bn ? "লোকাল-ফার্স্ট সম্মতি" : "Local-first privacy consent"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                    lineNumber: 376,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mt-0.5 block text-slate-600",
                                                    children: bn ? "আমার শেখার পছন্দসমূহ কেবল এই ডিভাইসে সংরক্ষিত থাকবে এবং কোনো মেডিকেল নির্ণয়ের জন্য ব্যবহৃত হবে না।" : "Keep my preferences stored locally on this device. SenseCanvas X adapts support without diagnosing any condition."
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                                    lineNumber: 380,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 375,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 368,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                            lineNumber: 340,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                    lineNumber: 182,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                step > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setStep(step - 1),
                                    className: "inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                            className: "h-4 w-4",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 400,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: bn ? "পিছনে" : "Back"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                            lineNumber: 401,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 395,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onClose,
                                    className: "min-h-[44px] rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100",
                                    children: bn ? "এড়িয়ে যান" : "Skip setup"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 404,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                            lineNumber: 393,
                            columnNumber: 11
                        }, this),
                        step < 5 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>setStep(step + 1),
                            className: "inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: bn ? "পরবর্তী ধাপ" : "Continue"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 419,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 420,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                            lineNumber: 414,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: handleFinish,
                            className: "inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 428,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: bn ? "হ্যাঁ, এটিই ঠিক আছে" : "Yes, this feels right"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                                    lineNumber: 429,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                            lineNumber: 423,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
                    lineNumber: 392,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
            lineNumber: 137,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/src/components/OnboardingModal.tsx",
        lineNumber: 131,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/src/components/TeacherDashboardView.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TeacherDashboardView",
    ()=>TeacherDashboardView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs [app-ssr] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$plus$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PlusCircle$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/circle-plus.mjs [app-ssr] (ecmascript) <export default as PlusCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/clipboard-check.mjs [app-ssr] (ecmascript) <export default as ClipboardCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/activity.mjs [app-ssr] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2d$clock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/rotate-ccw-clock.mjs [app-ssr] (ecmascript) <export default as History>");
"use client";
;
;
;
function TeacherDashboardView({ lessons, auditLog, profile, language, onApproveBlock, onCreateLesson }) {
    const bn = language === "bn";
    // Author new lesson once -> auto-generates universal blocks
    const [titleEn, setTitleEn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("Class 9 Physics: Distance vs Time");
    const [titleBn, setTitleBn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("নবম শ্রেণির পদার্থবিজ্ঞান: দূরত্ব ও সময়");
    const [paraEn, setParaEn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("As a bicycle speeds up over 4 seconds, the distance covered grows faster each second.");
    const [paraBn, setParaBn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("একটি সাইকেল ৪ সেকেন্ডে বেগ বাড়ানোর সাথে সাথে প্রতি সেকেন্ডে অতিক্রান্ত দূরত্ব দ্রুত বৃদ্ধি পায়।");
    const [chartType, setChartType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("line");
    const [seriesCsv, setSeriesCsv] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("1s:2, 2s:6, 3s:12, 4s:20");
    const [unit, setUnit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("m");
    // Inline review edit state
    const [editsBn, setEditsBn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [editsSimpleEn, setEditsSimpleEn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const pendingItems = lessons.flatMap((l)=>l.blocks.filter((b)=>b.reviewStatus !== "approved").map((b)=>({
                lesson: l,
                block: b
            })));
    const handlePublishLesson = (e)=>{
        e.preventDefault();
        const parsedPoints = seriesCsv.split(",").map((pair)=>pair.trim()).filter(Boolean).map((pair, idx)=>{
            const [labelRaw, valRaw] = pair.split(":");
            const label = (labelRaw ?? `P${idx + 1}`).trim();
            const val = Number((valRaw ?? "0").trim()) || 0;
            return {
                id: `pt-${idx}-${Date.now()}`,
                label,
                labelBn: label,
                value: val,
                confidence: 0.94
            };
        });
        const newLesson = {
            id: `lesson-custom-${Date.now()}`,
            subject: "Teacher Authored",
            subjectBn: "শিক্ষক প্রণীত পাঠ",
            classLevel: "Class 9-10 (NCTB)",
            title: titleEn,
            titleBn,
            sourceTag: "Created Once → Adapted to 5 Profiles",
            updatedAt: new Date().toISOString().slice(0, 10),
            blocks: [
                {
                    id: `blk-h-${Date.now()}`,
                    type: "heading",
                    reviewStatus: "approved",
                    confidenceScore: 1,
                    representations: {
                        standard: {
                            en: titleEn,
                            bn: titleBn
                        },
                        simplified: {
                            en: titleEn,
                            bn: titleBn
                        },
                        literal: {
                            en: titleEn,
                            bn: titleBn
                        },
                        chunksEn: [
                            titleEn
                        ],
                        chunksBn: [
                            titleBn
                        ],
                        captions: {
                            en: `[Lesson] ${titleEn}`,
                            bn: `[পাঠ] ${titleBn}`
                        }
                    }
                },
                {
                    id: `blk-p-${Date.now()}`,
                    type: "paragraph",
                    reviewStatus: "pending_review",
                    confidenceScore: 0.9,
                    representations: {
                        standard: {
                            en: paraEn,
                            bn: paraBn
                        },
                        simplified: {
                            en: paraEn.split(",")[0] + ".",
                            bn: paraBn.split("।")[0] + "।"
                        },
                        literal: {
                            en: paraEn,
                            bn: paraBn
                        },
                        chunksEn: paraEn.split(/,\s*/),
                        chunksBn: paraBn.split(/,\s*/),
                        captions: {
                            en: `Visual Note: ${paraEn}`,
                            bn: `ভিজ্যুয়াল নোট: ${paraBn}`
                        }
                    }
                },
                {
                    id: `blk-g-${Date.now()}`,
                    type: "graph",
                    reviewStatus: "pending_review",
                    confidenceScore: 0.94,
                    representations: {
                        standard: {
                            en: "Generated multi-modal chart ready for speech, sonification, and haptics.",
                            bn: "বাংলা কণ্ঠ, সাউন্ড গ্রাফ ও হ্যাপটিকের জন্য গ্রাফ প্রস্তুত।"
                        },
                        simplified: {
                            en: "Explore points step by step.",
                            bn: "এক এক করে বিন্দু দেখো।"
                        },
                        literal: {
                            en: `${chartType} chart for ${titleEn}`,
                            bn: titleBn
                        },
                        chunksEn: [
                            "Interactive chart block"
                        ],
                        chunksBn: [
                            "ইন্টারঅ্যাক্টিভ গ্রাফ ব্লক"
                        ],
                        captions: {
                            en: "Direct value labels printed on graph.",
                            bn: "মানগুলো সরাসরি গ্রাফে দেওয়া আছে।"
                        },
                        graphData: {
                            chartType,
                            title: titleEn,
                            titleBn,
                            xAxisLabel: "Step",
                            xAxisLabelBn: "ধাপ",
                            yAxisLabel: "Value",
                            yAxisLabelBn: "মান",
                            unit,
                            unitBn: unit,
                            overallConfidence: 0.94,
                            verifiedByTeacher: false,
                            points: parsedPoints
                        }
                    }
                }
            ]
        };
        onCreateLesson(newLesson);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl border border-slate-200 bg-white p-4 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs font-bold uppercase text-slate-500",
                                children: bn ? "মোট রূপান্তরিত পাঠ" : "Universal Lessons Cached"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 161,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 text-3xl font-extrabold text-teal-700",
                                children: lessons.length
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 164,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 text-xs text-slate-600",
                                children: bn ? "প্রতিটি পাঠে ৫টি প্রোফাইল সংস্করণ" : "5 adaptive modes generated per lesson"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 165,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                        lineNumber: 160,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl border border-slate-200 bg-white p-4 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs font-bold uppercase text-slate-500",
                                children: bn ? "পর্যালোচনার অপেক্ষায়" : "Pending Human Review"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 170,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 text-3xl font-extrabold text-amber-600",
                                children: pendingItems.length
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 173,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 text-xs text-slate-600",
                                children: bn ? "কম কনফিডেন্স ও নতুন ব্লক" : "Low-confidence & new adaptations"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 174,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl border border-slate-200 bg-white p-4 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs font-bold uppercase text-slate-500",
                                children: bn ? "স্বাধীনভাবে উত্তরদানের হার (পাইলট লক্ষ্য)" : "Comprehension Accuracy (Target)"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 179,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 text-3xl font-extrabold text-sky-700",
                                children: "42% → 89%"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 182,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 text-xs text-slate-600",
                                children: bn ? "দৃষ্টিপ্রতিবন্ধী শিক্ষার্থীর গ্রাফ কুইজ" : "Pilot pre/post graph quiz benchmark"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 183,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                        lineNumber: 178,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl border border-slate-200 bg-white p-4 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs font-bold uppercase text-slate-500",
                                children: bn ? "লাইভ লার্নিং ইভেন্ট" : "Live Telemetry Events"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 188,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 text-3xl font-extrabold text-emerald-700",
                                children: profile.liveState.events.length
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 191,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 text-xs text-slate-600",
                                children: bn ? `রিপ্লে: ${profile.liveState.replaysCount} • স্পিড পরিবর্তন: ${profile.liveState.speedLoweredCount}` : `Replays: ${profile.liveState.replaysCount} • Speed lowered: ${profile.liveState.speedLoweredCount}`
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 194,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                        lineNumber: 187,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                lineNumber: 159,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-6 lg:grid-cols-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "flex items-center gap-2 text-lg font-extrabold text-slate-900",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__["ClipboardCheck"], {
                                        className: "h-5 w-5 text-teal-700",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 206,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? "হিউম্যান-ইন-দ্য-লুপ পর্যালোচনা সারি (§১৪ & §২২)" : "Human-in-the-Loop Review Queue (§14 & §22)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 207,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 205,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-xs text-slate-600",
                                children: bn ? "শিক্ষক বা বিশেষজ্ঞ বাংলা ও সহজ সংস্করণ যাচাই ও অনুমোদন করলে তবেই শিক্ষার্থীরা ব্যবহার করবে।" : "Teachers & special educators review low-confidence extractions and adaptations before caching."
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 213,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4 space-y-3",
                                children: pendingItems.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-900",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                            className: "mr-1.5 inline h-4 w-4",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                            lineNumber: 222,
                                            columnNumber: 17
                                        }, this),
                                        bn ? "সব ব্লক অনুমোদিত ও ক্যাশ করা আছে!" : "All lesson blocks are reviewed, approved, and cached!"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                    lineNumber: 221,
                                    columnNumber: 15
                                }, this) : pendingItems.map(({ lesson, block })=>{
                                    const bnVal = editsBn[block.id] ?? block.representations.standard.bn;
                                    const simpVal = editsSimpleEn[block.id] ?? block.representations.simplified.en;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-xl border border-amber-200 bg-amber-50/40 p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-extrabold text-slate-800",
                                                        children: [
                                                            lesson.title,
                                                            " • ",
                                                            block.type.toUpperCase()
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 234,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                                className: "h-3 w-3",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                                lineNumber: 238,
                                                                columnNumber: 25
                                                            }, this),
                                                            Math.round(block.confidenceScore * 100),
                                                            "% confidence"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 237,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 233,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3 space-y-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-xs font-bold text-slate-700",
                                                        children: [
                                                            bn ? "বাংলা অনুবাদ / ব্যাখ্যা সম্পাদনা:" : "Review Bangla Explanation:",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                                rows: 2,
                                                                value: bnVal,
                                                                onChange: (e)=>setEditsBn({
                                                                        ...editsBn,
                                                                        [block.id]: e.target.value
                                                                    }),
                                                                className: "mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 text-xs font-medium"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                                lineNumber: 246,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 244,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-xs font-bold text-slate-700",
                                                        children: [
                                                            bn ? "সহজ ইংরেজি সংস্করণ:" : "Review Simplified English:",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: simpVal,
                                                                onChange: (e)=>setEditsSimpleEn({
                                                                        ...editsSimpleEn,
                                                                        [block.id]: e.target.value
                                                                    }),
                                                                className: "mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 text-xs font-medium"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                                lineNumber: 255,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 253,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 243,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>onApproveBlock(lesson.id, block.id, bnVal, simpVal),
                                                className: "mt-3 inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                        className: "h-4 w-4",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 271,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: bn ? "অনুমোদন ও ক্যাশ করুন" : "Approve & Cache Adaptation"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 272,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 266,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, block.id, true, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 232,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 219,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                        lineNumber: 204,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "flex items-center gap-2 text-lg font-extrabold text-slate-900",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$plus$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PlusCircle$3e$__["PlusCircle"], {
                                        className: "h-5 w-5 text-teal-700",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 284,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? "একবার পাঠ তৈরি করুন → সবার জন্য রূপান্তর (§১৩)" : "Upload / Create Lesson Once (§13)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 285,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 283,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-xs text-slate-600",
                                children: bn ? "একটি পাঠ যোগ করলে তা স্বয়ংক্রিয়ভাবে ৫টি প্রোফাইল ও সাউন্ড/হ্যাপটিকে প্রস্তুত হয়।" : "Publish structured content blocks once; SenseCanvas X renders all 5 adaptive experiences automatically."
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 291,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handlePublishLesson,
                                className: "mt-4 space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid gap-3 sm:grid-cols-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-xs font-bold text-slate-700",
                                                children: [
                                                    "Title (English)",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "text",
                                                        required: true,
                                                        value: titleEn,
                                                        onChange: (e)=>setTitleEn(e.target.value),
                                                        className: "mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 301,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 299,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-xs font-bold text-slate-700",
                                                children: [
                                                    "শিরোনাম (বাংলা)",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "text",
                                                        required: true,
                                                        value: titleBn,
                                                        onChange: (e)=>setTitleBn(e.target.value),
                                                        className: "mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 311,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 309,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 298,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-xs font-bold text-slate-700",
                                        children: [
                                            "Paragraph (English)",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                rows: 2,
                                                required: true,
                                                value: paraEn,
                                                onChange: (e)=>setParaEn(e.target.value),
                                                className: "mt-1 w-full rounded-xl border border-slate-300 p-2.5 text-sm"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 323,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 321,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-xs font-bold text-slate-700",
                                        children: [
                                            "পাঠ্য অনুচ্ছেদ (বাংলা)",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                rows: 2,
                                                required: true,
                                                value: paraBn,
                                                onChange: (e)=>setParaBn(e.target.value),
                                                className: "mt-1 w-full rounded-xl border border-slate-300 p-2.5 text-sm"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 334,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 332,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid gap-3 sm:grid-cols-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-xs font-bold text-slate-700",
                                                children: [
                                                    "Chart Type",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        value: chartType,
                                                        onChange: (e)=>setChartType(e.target.value),
                                                        className: "mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "line",
                                                                children: "Line Graph"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                                lineNumber: 351,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "bar",
                                                                children: "Bar Chart"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                                lineNumber: 352,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "pie",
                                                                children: "Pie Chart"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                                lineNumber: 353,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "scatter",
                                                                children: "Scatter Plot"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                                lineNumber: 354,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 346,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 344,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-xs font-bold text-slate-700 sm:col-span-2",
                                                children: [
                                                    "Data Points (Label:Value, ...)",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "text",
                                                        required: true,
                                                        value: seriesCsv,
                                                        onChange: (e)=>setSeriesCsv(e.target.value),
                                                        className: "mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 359,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 357,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 343,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block w-36 text-xs font-bold text-slate-700",
                                        children: [
                                            "Unit",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                value: unit,
                                                onChange: (e)=>setUnit(e.target.value),
                                                className: "mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 371,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 369,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        className: "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$plus$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PlusCircle$3e$__["PlusCircle"], {
                                                className: "h-4 w-4",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 383,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: bn ? "পাঠ প্রকাশ ও ৫ প্রোফাইলে রূপান্তর করুন" : "Publish Lesson to All 5 Profiles"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 384,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 379,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 297,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                        lineNumber: 282,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-6 lg:grid-cols-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-slate-700",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2d$clock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__["History"], {
                                        className: "h-4 w-4 text-teal-700",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 394,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? "অডিট লগ (নিরাপত্তা ও জবাবদিহিতা)" : "Governance Audit Log (§21)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 395,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 393,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-3 space-y-2 text-xs",
                                children: auditLog.map((entry)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "rounded-xl border border-slate-100 bg-slate-50 p-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between font-bold text-slate-900",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: [
                                                            entry.actor,
                                                            " — ",
                                                            entry.action
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 401,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-slate-500",
                                                        children: entry.timestamp
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 402,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 400,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-0.5 text-slate-600",
                                                children: entry.detail
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 404,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, entry.id, true, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 399,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 397,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                        lineNumber: 392,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-slate-700",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                        className: "h-4 w-4 text-sky-700",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 412,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: bn ? "লাইভ লার্নিং স্টেট ইভেন্ট" : "Live Learning State Telemetry (§15 & §22)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 413,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 411,
                                columnNumber: 11
                            }, this),
                            profile.liveState.events.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-xs text-slate-500",
                                children: bn ? "শিক্ষার্থী পাঠ শুনলে, গ্রাফে হাঁটলে বা কুইজ দিলে এখানে রিয়েল-টাইম ইভেন্ট দেখা যাবে।" : "Interact with any lesson (replay audio, step through graph points, answer quiz) to see adaptive telemetry here."
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 416,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-3 max-h-56 space-y-2 overflow-y-auto text-xs",
                                children: profile.liveState.events.map((ev)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        className: "uppercase text-teal-800",
                                                        children: ev.type
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                        lineNumber: 426,
                                                        columnNumber: 21
                                                    }, this),
                                                    ": ",
                                                    ev.detail
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 425,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-slate-500",
                                                children: ev.timestamp
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                                lineNumber: 428,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, ev.id, true, {
                                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                        lineNumber: 424,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                                lineNumber: 422,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                        lineNumber: 410,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
                lineNumber: 391,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/src/components/TeacherDashboardView.tsx",
        lineNumber: 157,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/src/components/TextbookCaptureView.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TextbookCaptureView",
    ()=>TextbookCaptureView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/upload.mjs [app-ssr] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/file-text.mjs [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/layers.mjs [app-ssr] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lucide-react/dist/esm/icons/cpu.mjs [app-ssr] (ecmascript) <export default as Cpu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$curriculumLessons$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/curriculumLessons.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/apiClient.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function TextbookCaptureView({ language, runtimeApiKey, onLessonExtracted }) {
    const bn = language === "bn";
    const [previewUrl, setPreviewUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [fileName, setFileName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [extractedLesson, setExtractedLesson] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [latestAuditLog, setLatestAuditLog] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(undefined);
    const [aiMeta, setAiMeta] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isProcessing, setIsProcessing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [stepIndex, setStepIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const pipelineSteps = [
        {
            en: "1. Capture PDF / Photo",
            bn: "১. পিডিএফ / ছবি গ্রহণ"
        },
        {
            en: "2. Layout Separation (Text vs Figure)",
            bn: "২. লেখা ও চিত্র পৃথকীকরণ"
        },
        {
            en: "3. Vision AI & Zod Chart Extraction",
            bn: "৩. ভিশন AI ও Zod চার্ট বিশ্লেষণ"
        },
        {
            en: "4. Bangla & Insight Generation",
            bn: "৪. বাংলা ব্যাখ্যা ও ইনসাইট তৈরি"
        },
        {
            en: "5. Saved to Backend + 5 Modes Ready",
            bn: "৫. ব্যাকএন্ডে সংরক্ষিত ও ৫ মোড প্রস্তুত"
        }
    ];
    const runAIPipeline = async (name, url, imageBase64, mimeType)=>{
        setFileName(name);
        setPreviewUrl(url);
        setIsProcessing(true);
        setStepIndex(2);
        try {
            const res = await fetch((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$apiClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiUrl"])("/api/ai/extract-chart"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    fileName: name,
                    imageBase64,
                    mimeType,
                    runtimeApiKey: runtimeApiKey || undefined
                })
            });
            if (res.ok) {
                const data = await res.json();
                setStepIndex(5);
                setExtractedLesson(data.lesson);
                setLatestAuditLog(data.auditLog);
                setAiMeta(data.aiMeta);
                return;
            }
        } catch  {
        // Fallback below if offline
        } finally{
            setIsProcessing(false);
        }
        const fallback = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$curriculumLessons$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["simulateTextbookExtraction"])(name);
        setExtractedLesson(fallback);
        setAiMeta({
            provider: "local-fallback",
            model: "offline-pwa-parser",
            validatedWithZod: true,
            promptSummary: `Offline extraction on ${name}`
        });
        setStepIndex(5);
    };
    const handleFileChange = (e)=>{
        const file = e.target.files?.[0];
        if (!file) return;
        const isImage = file.type.startsWith("image/");
        const preview = isImage ? URL.createObjectURL(file) : null;
        const reader = new FileReader();
        reader.onload = ()=>{
            const base64 = typeof reader.result === "string" ? reader.result : undefined;
            void runAIPipeline(file.name, preview, base64, file.type || "application/pdf");
        };
        reader.readAsDataURL(file);
        e.target.value = "";
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-start justify-between gap-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-extrabold text-teal-900",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                        className: "h-3.5 w-3.5",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                        lineNumber: 120,
                                        columnNumber: 15
                                    }, this),
                                    bn ? "AI ভিশন ও লেআউট পাইপলাইন (/api/ai/extract-chart)" : "AI Vision & Layout Pipeline (/api/ai/extract-chart)"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                lineNumber: 119,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "mt-2 text-2xl font-extrabold text-slate-900",
                                children: bn ? "পাঠ্যবইয়ের পাতা বা পিডিএফ আপলোড করুন" : "Upload a Textbook Page or PDF"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                lineNumber: 125,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-sm text-slate-600",
                                children: bn ? "সার্ভার AI মূল লেখা থেকে গ্রাফ আলাদা করে Zod স্কিমা দিয়ে যাচাই করে বাংলা ব্যাখ্যা, সাউন্ড ও ৫টি প্রোফাইলে সংরক্ষণ করে।" : "Sends the page to our backend AI route, separates text from charts, validates extracted values with Zod, and saves all 5 learner adaptations to the database."
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                lineNumber: 128,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                        lineNumber: 118,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                    lineNumber: 117,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-5 grid gap-4 md:grid-cols-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-teal-400 bg-teal-50/40 p-6 text-center transition hover:bg-teal-50",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                    className: "h-10 w-10 text-teal-700",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                    lineNumber: 139,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-3 text-base font-extrabold text-slate-900",
                                    children: bn ? "ছবি বা PDF বেছে নিন" : "Choose Textbook Photo or PDF"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                    lineNumber: 140,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-1 text-xs text-slate-600",
                                    children: bn ? "ছবি দিলে Gemini/OpenAI Vision বা লোকাল পার্সার দিয়ে বিশ্লেষণ হবে" : "Images use Vision AI (if API key configured) or deterministic fallback"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                    lineNumber: 143,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "file",
                                    accept: "image/*,.pdf",
                                    onChange: handleFileChange,
                                    className: "sr-only"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                    lineNumber: 148,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                            lineNumber: 138,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-sm font-extrabold uppercase tracking-wider text-slate-700",
                                            children: bn ? "অথবা নমুনা পাঠ্যবই দিয়ে পরীক্ষা করুন" : "Or try a sample Bangladeshi textbook page"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 153,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1 text-xs text-slate-600",
                                            children: bn ? "ক্যামেরা ছাড়াই ১ ক্লিকে ব্যাকএন্ড AI পাইপলাইন টেস্ট করুন।" : "Trigger the full backend extraction and database persistence pipeline in one click."
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 156,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                    lineNumber: 152,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4 space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            disabled: isProcessing,
                                            onClick: ()=>void runAIPipeline("NCTB_Class9_Science_Solar_Page42.png", null),
                                            className: "flex min-h-[48px] w-full items-center justify-between rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-left text-sm font-bold text-slate-800 hover:border-teal-600 disabled:opacity-50",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "inline-flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                            className: "h-4 w-4 text-teal-700",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                            lineNumber: 170,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Class 9 Science — Rural Solar Output (Bar Chart)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                            lineNumber: 171,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 169,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                    className: "h-4 w-4 text-amber-600",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 173,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 163,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            disabled: isProcessing,
                                            onClick: ()=>void runAIPipeline("NCTB_Class10_Economics_Budget_Page78.pdf", null),
                                            className: "flex min-h-[48px] w-full items-center justify-between rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-left text-sm font-bold text-slate-800 hover:border-teal-600 disabled:opacity-50",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "inline-flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                            className: "h-4 w-4 text-teal-700",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                            lineNumber: 182,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Class 10 Economics — School Energy PDF"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                            lineNumber: 183,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 181,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                    className: "h-4 w-4 text-amber-600",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 185,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 175,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                    lineNumber: 162,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                            lineNumber: 151,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                    lineNumber: 137,
                    columnNumber: 9
                }, this),
                fileName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center justify-between gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-sm font-extrabold text-slate-900",
                                    children: bn ? `প্রক্রিয়াকরণ পাইপলাইন: ${fileName}` : `Pipeline Progress: ${fileName}`
                                }, void 0, false, {
                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                    lineNumber: 195,
                                    columnNumber: 15
                                }, this),
                                aiMeta && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold text-indigo-900",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__["Cpu"], {
                                            className: "h-3.5 w-3.5",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 200,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                aiMeta.provider,
                                                ":",
                                                aiMeta.model,
                                                " • Zod Verified"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 201,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                    lineNumber: 199,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                            lineNumber: 194,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-3 grid gap-2 sm:grid-cols-5",
                            children: pipelineSteps.map((st, idx)=>{
                                const done = stepIndex >= idx + 1;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `flex items-center gap-2 rounded-xl border p-2.5 text-xs font-bold ${done ? "border-emerald-300 bg-emerald-50 text-emerald-950" : "border-slate-200 bg-white text-slate-500"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                            className: `h-4 w-4 shrink-0 ${done ? "text-emerald-600" : "text-slate-300"}`,
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 220,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: bn ? st.bn : st.en
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 224,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, st.en, true, {
                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                    lineNumber: 212,
                                    columnNumber: 19
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                            lineNumber: 208,
                            columnNumber: 13
                        }, this),
                        extractedLesson && stepIndex >= 5 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-5 grid gap-4 md:grid-cols-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rounded-xl border border-slate-200 bg-white p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-xs font-bold uppercase text-slate-500",
                                            children: bn ? "মূল ইনপুট পাতা" : "Captured Input Page"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 233,
                                            columnNumber: 19
                                        }, this),
                                        previewUrl ? // eslint-disable-next-line @next/next/no-img-element
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: previewUrl,
                                            alt: `Uploaded textbook page ${fileName}`,
                                            className: "mt-2 max-h-56 w-full rounded-lg bg-slate-100 object-contain"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 238,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-2 flex h-44 flex-col items-center justify-center rounded-lg bg-slate-100 p-4 text-center text-xs text-slate-600",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                    className: "h-8 w-8 text-teal-700",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 245,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mt-2 font-bold",
                                                    children: fileName
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 246,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: bn ? "শনাক্তকৃত: ১টি পাঠ্য ব্লক + ১টি স্তম্ভচিত্র" : "Detected: 1 Body Text Block + 1 Structured Chart"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 247,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 244,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                    lineNumber: 232,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col justify-between rounded-xl border border-teal-200 bg-white p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs font-bold uppercase text-teal-700",
                                                    children: bn ? "সার্ভার ডেটাবেসে সংরক্ষিত" : "Saved to Backend Database"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 258,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                    className: "mt-1 text-lg font-extrabold",
                                                    children: bn ? extractedLesson.titleBn : extractedLesson.title
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 261,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-1 text-xs text-slate-600",
                                                    children: aiMeta?.promptSummary
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 264,
                                                    columnNumber: 21
                                                }, this),
                                                extractedLesson.blocks.some((b)=>b.type === "paragraph") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-2 max-h-60 space-y-2 overflow-y-auto rounded-lg bg-slate-50 p-3 text-xs whitespace-pre-line text-slate-800",
                                                    children: extractedLesson.blocks.filter((b)=>b.type === "paragraph").map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: bn ? b.representations.standard.bn : b.representations.standard.en
                                                        }, b.id, false, {
                                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                            lineNumber: 270,
                                                            columnNumber: 29
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 266,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    className: "mt-2 space-y-1 text-xs text-slate-700",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: [
                                                                "• ",
                                                                bn ? "ব্লক ১: শিরোনাম ও সারাংশ" : "Block 1: Heading (Standard + Simplified + Captions)"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                            lineNumber: 277,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: [
                                                                "• ",
                                                                bn ? "ব্লক ২: মূল পাঠ্য পৃথকীকৃত" : "Block 2: Separated Body Text (Chunked + Bangla)"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                            lineNumber: 278,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: [
                                                                "• ",
                                                                bn ? "ব্লক ৩: ইন্টারঅ্যাক্টিভ গ্রাফ (সাউন্ড + হ্যাপটিক + টেবিল যাচাই)" : "Block 3: Interactive Chart (Audio + Sonification + Haptics + Table Confirmation)"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                            lineNumber: 279,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 276,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 257,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>onLessonExtracted(extractedLesson, latestAuditLog),
                                            className: "mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: bn ? "অ্যাডাপ্টিভ পাঠে খুলুন" : "Open in Student Lesson Workspace"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 288,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "h-4 w-4",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                                    lineNumber: 289,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                            lineNumber: 283,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                                    lineNumber: 256,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                            lineNumber: 231,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
                    lineNumber: 193,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
            lineNumber: 116,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/src/components/TextbookCaptureView.tsx",
        lineNumber: 115,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/src/data/curriculumLessons.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "INITIAL_AUDIT_LOG",
    ()=>INITIAL_AUDIT_LOG,
    "INITIAL_LESSONS",
    ()=>INITIAL_LESSONS,
    "simulateTextbookExtraction",
    ()=>simulateTextbookExtraction
]);
const INITIAL_LESSONS = [
    {
        id: "lesson-monsoon-rainfall",
        subject: "Geography & Math",
        subjectBn: "ভূগোল ও গণিত",
        classLevel: "Class 9-10 (NCTB)",
        title: "Six-Month Monsoon Rainfall in Dhaka",
        titleBn: "ঢাকায় ছয় মাসের মৌসুমি বৃষ্টিপাত",
        sourceTag: "Flagship Demo (Proposal §19)",
        updatedAt: "2026-12-05",
        blocks: [
            {
                id: "block-rain-heading",
                type: "heading",
                reviewStatus: "approved",
                confidenceScore: 0.99,
                reviewedBy: "Farhana Rahman (Special Educator)",
                representations: {
                    standard: {
                        en: "Understanding Seasonal Rainfall Trends Through Line Graphs",
                        bn: "রেখাচিত্রের মাধ্যমে মৌসুমি বৃষ্টিপাতের ধারা বোঝা"
                    },
                    simplified: {
                        en: "Let us read a rainfall graph step by step.",
                        bn: "চলো ধাপে ধাপে বৃষ্টিপাতের গ্রাফটি পড়ি।"
                    },
                    literal: {
                        en: "Lesson 1: Six-month rainfall measurement in Dhaka (millimetres).",
                        bn: "পাঠ ১: ঢাকায় ছয় মাসের বৃষ্টিপাতের পরিমাপ (মিলিমিটার)।"
                    },
                    chunksEn: [
                        "Lesson 1: Rainfall Graph.",
                        "Measure rainfall in Dhaka over 6 months."
                    ],
                    chunksBn: [
                        "পাঠ ১: বৃষ্টিপাতের গ্রাফ।",
                        "ঢাকায় ৬ মাসের বৃষ্টির হিসাব।"
                    ],
                    captions: {
                        en: "[Visual Lesson] Line graph of Dhaka rainfall from May to October (mm).",
                        bn: "[ভিজ্যুয়াল পাঠ] মে থেকে অক্টোবর পর্যন্ত ঢাকার বৃষ্টিপাতের রেখাচিত্র (মিমি)।"
                    }
                }
            },
            {
                id: "block-rain-intro",
                type: "paragraph",
                reviewStatus: "approved",
                confidenceScore: 0.97,
                reviewedBy: "Farhana Rahman (Special Educator)",
                representations: {
                    standard: {
                        en: "In Bangladesh, monsoon winds bring heavy rain between June and September. Geographers plot monthly rainfall on a line graph so students can quickly spot the wettest month, sudden rises, and the post-monsoon drop.",
                        bn: "বাংলাদেশে জুন থেকে সেপ্টেম্বর মাসে মৌসুমি বায়ুর প্রভাবে প্রচুর বৃষ্টিপাত হয়। ভূগোলে মাসিক বৃষ্টিপাতকে রেখাচিত্রের মাধ্যমে দেখানো হয়, যাতে শিক্ষার্থীরা সহজেই সর্বোচ্চ বৃষ্টির মাস, হঠাৎ পরিবর্তন এবং বর্ষা-পরবর্তী হ্রাস বুঝতে পারে।"
                    },
                    simplified: {
                        en: "Monsoon rain starts in May. Rain grows fast in June and July. July has the most rain. After July, rain slowly goes down.",
                        bn: "মে মাসে বর্ষার বৃষ্টি শুরু হয়। জুন ও জুলাই মাসে বৃষ্টি দ্রুত বাড়ে। জুলাই মাসে সবচেয়ে বেশি বৃষ্টি হয়। এরপর ধীরে ধীরে বৃষ্টি কমে।"
                    },
                    literal: {
                        en: "Monsoon winds carry moisture from the Bay of Bengal between May and October. Rainfall is measured in millimetres (mm) each month.",
                        bn: "মে থেকে অক্টোবর মাসে বঙ্গোপসাগর থেকে আসা মৌসুমি বায়ু বৃষ্টি ঘটায়। প্রতি মাসে বৃষ্টিপাত মিলিমিটার (মিমি) এককে মাপা হয়।"
                    },
                    chunksEn: [
                        "Monsoon winds bring heavy rain from June to September.",
                        "Each point on the line graph shows one month's rainfall in millimetres.",
                        "Look at the steepest rise and the highest peak."
                    ],
                    chunksBn: [
                        "জুন থেকে সেপ্টেম্বর মাসে মৌসুমি বায়ুতে ভারী বৃষ্টি হয়।",
                        "গ্রাফের প্রতিটি বিন্দু একটি মাসের বৃষ্টিপাত মিলিমিটারে দেখায়।",
                        "কোথায় দ্রুত বেড়েছে এবং কোথায় সর্বোচ্চ হয়েছে তা লক্ষ্য করো।"
                    ],
                    captions: {
                        en: "Visual Key: X-axis shows Months (May–Oct). Y-axis shows Rainfall (mm). Follow the upward slope to July, then downward to October.",
                        bn: "ভিজ্যুয়াল নির্দেশিকা: নিচে X-অক্ষে মাস (মে–অক্টোবর) এবং পাশে Y-অক্ষে বৃষ্টিপাত (মিমি)। জুলাই পর্যন্ত রেখা উপরে ওঠে, তারপর নামে।"
                    }
                }
            },
            {
                id: "block-rain-graph",
                type: "graph",
                reviewStatus: "approved",
                confidenceScore: 0.96,
                reviewedBy: "Farhana Rahman (Special Educator)",
                representations: {
                    standard: {
                        en: "Interactive 3-layer graph: Bangla/English spoken meaning, Web Audio pitch sonification, and haptic pulse pattern.",
                        bn: "ত্রিস্তরীয় গ্রাফ: বাংলা ও ইংরেজি ব্যাখ্যা, সাউন্ড গ্রাফ এবং হ্যাপটিক স্পন্দন।"
                    },
                    simplified: {
                        en: "Explore each month one by one.",
                        bn: "প্রতিটি মাস এক এক করে দেখো বা শোনো।"
                    },
                    literal: {
                        en: "Line graph showing rainfall in mm for 6 months: May to October.",
                        bn: "মে থেকে অক্টোবর ৬ মাসের বৃষ্টিপাতের রেখাচিত্র (মিমি)।"
                    },
                    chunksEn: [
                        "6 months of rainfall data."
                    ],
                    chunksBn: [
                        "৬ মাসের বৃষ্টিপাতের উপাত্ত।"
                    ],
                    captions: {
                        en: "All data labels and peak markers are printed directly on the chart. No audio is required.",
                        bn: "সব মান ও সর্বোচ্চ বিন্দু সরাসরি চার্টে লেখা আছে। কোনো অডিও ছাড়াই পড়া যাবে।"
                    },
                    graphData: {
                        chartType: "line",
                        title: "Dhaka Monthly Monsoon Rainfall",
                        titleBn: "ঢাকার মাসিক মৌসুমি বৃষ্টিপাত",
                        xAxisLabel: "Month",
                        xAxisLabelBn: "মাস",
                        yAxisLabel: "Rainfall",
                        yAxisLabelBn: "বৃষ্টিপাত",
                        unit: "mm",
                        unitBn: "মিমি",
                        overallConfidence: 0.96,
                        verifiedByTeacher: true,
                        points: [
                            {
                                id: "may",
                                label: "May",
                                labelBn: "মে",
                                value: 185,
                                confidence: 0.98,
                                noteEn: "Pre-monsoon showers begin",
                                noteBn: "প্রাক-মৌসুমি বৃষ্টি শুরু"
                            },
                            {
                                id: "jun",
                                label: "June",
                                labelBn: "জুন",
                                value: 340,
                                confidence: 0.97,
                                noteEn: "Sharp rise as monsoon arrives",
                                noteBn: "বর্ষার আগমনে দ্রুত বৃদ্ধি"
                            },
                            {
                                id: "jul",
                                label: "July",
                                labelBn: "জুলাই",
                                value: 410,
                                confidence: 0.99,
                                noteEn: "Peak monsoon rainfall",
                                noteBn: "সর্বোচ্চ মৌসুমি বৃষ্টিপাত"
                            },
                            {
                                id: "aug",
                                label: "August",
                                labelBn: "আগস্ট",
                                value: 325,
                                confidence: 0.95,
                                noteEn: "Steady heavy rain",
                                noteBn: "মাঝারি-ভারী বৃষ্টি অব্যাহত"
                            },
                            {
                                id: "sep",
                                label: "September",
                                labelBn: "সেপ্টেম্বর",
                                value: 260,
                                confidence: 0.96,
                                noteEn: "Monsoon starts retreating",
                                noteBn: "মৌসুমি বায়ু দুর্বল হতে শুরু"
                            },
                            {
                                id: "oct",
                                label: "October",
                                labelBn: "অক্টোবর",
                                value: 145,
                                confidence: 0.92,
                                noteEn: "Lowest in this 6-month window",
                                noteBn: "এই ৬ মাসে সর্বনিম্ন"
                            }
                        ]
                    }
                }
            },
            {
                id: "block-rain-formula",
                type: "formula",
                reviewStatus: "approved",
                confidenceScore: 0.98,
                representations: {
                    standard: {
                        en: "Calculate the average monthly rainfall across the six-month monsoon window.",
                        bn: "ছয় মাসের গড় মাসিক বৃষ্টিপাত নির্ণয়ের সূত্র।"
                    },
                    simplified: {
                        en: "Add all 6 numbers. Divide by 6.",
                        bn: "৬টি সংখ্যা যোগ করো। তারপর ৬ দিয়ে ভাগ করো।"
                    },
                    literal: {
                        en: "Average Rainfall = (Sum of 6 months) / 6 = 1665 / 6 = 277.5 mm.",
                        bn: "গড় বৃষ্টিপাত = (৬ মাসের মোট বৃষ্টি) ÷ ৬ = ১৬৬৫ ÷ ৬ = ২৭৭.৫ মিমি।"
                    },
                    chunksEn: [
                        "Step 1: Add May to October = 1665 mm.",
                        "Step 2: Divide 1665 by 6.",
                        "Answer: 277.5 mm per month."
                    ],
                    chunksBn: [
                        "ধাপ ১: মে থেকে অক্টোবর যোগফল = ১৬৬৫ মিমি।",
                        "ধাপ ২: ১৬৬৫ কে ৬ দিয়ে ভাগ করো।",
                        "উত্তর: গড় বৃষ্টিপাত ২৭৭.৫ মিমি।"
                    ],
                    captions: {
                        en: "Formula: Mean = Sum ÷ Count = (185 + 340 + 410 + 325 + 260 + 145) ÷ 6 = 277.5 mm.",
                        bn: "সূত্র: গড় = মোট ÷ সংখ্যা = (১৮৫+৩৪০+৪১০+৩২৫+২৬০+১৪৫) ÷ ৬ = ২৭৭.৫ মিমি।"
                    },
                    formulaData: {
                        expression: "Mean = (185 + 340 + 410 + 325 + 260 + 145) / 6 = 277.5 mm",
                        spoken: {
                            en: "Mean equals total rainfall of 1,665 millimetres divided by 6 months, which gives 277.5 millimetres.",
                            bn: "গড় বৃষ্টিপাত সমান মোট ১,৬৬৫ মিলিমিটার ভাগ ৬ মাস, অর্থাৎ ২৭৭.৫ মিলিমিটার।"
                        },
                        stepsEn: [
                            "Add all six monthly values: 185 + 340 + 410 + 325 + 260 + 145 = 1,665 mm",
                            "Count the total number of months: 6",
                            "Divide 1,665 by 6 = 277.5 mm"
                        ],
                        stepsBn: [
                            "৬ মাসের মান যোগ করি: ১৮৫ + ৩৪০ + ৪১০ + ৩২৫ + ২৬০ + ১৪৫ = ১,৬৬৫ মিমি",
                            "মোট মাসের সংখ্যা = ৬",
                            "১,৬৬৫ ÷ ৬ = ২৭৭.৫ মিমি"
                        ]
                    }
                }
            },
            {
                id: "block-rain-quiz",
                type: "quiz",
                reviewStatus: "approved",
                confidenceScore: 0.99,
                representations: {
                    standard: {
                        en: "Check your understanding without needing a sighted helper.",
                        bn: "কারো সাহায্য ছাড়াই নিজে গ্রাফ পড়ে উত্তর দাও।"
                    },
                    simplified: {
                        en: "Pick one answer below. Take your time.",
                        bn: "নিচ থেকে একটি উত্তর বেছে নাও। তাড়াহুড়ো নেই।"
                    },
                    literal: {
                        en: "Question 1 of 1: Identify the peak month from the Dhaka rainfall line graph.",
                        bn: "প্রশ্ন ১/১: ঢাকার বৃষ্টিপাতের গ্রাফ থেকে সর্বোচ্চ বৃষ্টির মাসটি চিহ্নিত করো।"
                    },
                    chunksEn: [
                        "Read the peak value on the graph.",
                        "Select the month with 410 mm."
                    ],
                    chunksBn: [
                        "গ্রাফের সর্বোচ্চ মানটি দেখো বা শোনো।",
                        "৪১০ মিমি বৃষ্টির মাসটি বেছে নাও।"
                    ],
                    captions: {
                        en: "Quiz (No timer): Which month had the highest rainfall?",
                        bn: "কুইজ (সময়সীমা নেই): কোন মাসে সবচেয়ে বেশি বৃষ্টিপাত হয়েছিল?"
                    },
                    quizData: {
                        question: {
                            en: "According to the Dhaka rainfall graph, which month recorded the highest rainfall and how much?",
                            bn: "ঢাকার বৃষ্টিপাতের গ্রাফ অনুযায়ী, কোন মাসে সর্বোচ্চ বৃষ্টিপাত হয়েছিল এবং তার পরিমাণ কত?"
                        },
                        simpleQuestion: {
                            en: "Which month had the MOST rain?",
                            bn: "কোন মাসে সবচেয়ে বেশি বৃষ্টি হয়েছিল?"
                        },
                        options: [
                            {
                                id: "opt-jun",
                                en: "June (340 mm)",
                                bn: "জুন (৩৪০ মিমি)"
                            },
                            {
                                id: "opt-jul",
                                en: "July (410 mm)",
                                bn: "জুলাই (৪১০ মিমি)"
                            },
                            {
                                id: "opt-aug",
                                en: "August (325 mm)",
                                bn: "আগস্ট (৩২৫ মিমি)"
                            }
                        ],
                        correctId: "opt-jul",
                        hint: {
                            en: "Listen for the highest pitch note, or step to the 3rd point on the graph.",
                            bn: "সাউন্ড গ্রাফে সবচেয়ে উঁচু সুর অথবা গ্রাফের ৩য় বিন্দুটি পরীক্ষা করো।"
                        },
                        encouragement: {
                            en: "Great job! July reached 410 mm — the highest peak of the monsoon.",
                            bn: "দারুণ হয়েছে! জুলাই মাসে ৪১০ মিমি বৃষ্টিপাত ছিল মৌসুমের সর্বোচ্চ শিখর।"
                        }
                    }
                }
            }
        ]
    },
    {
        id: "lesson-literacy-bar",
        subject: "Economics & Civics",
        subjectBn: "অর্থনীতি ও পৌরনীতি",
        classLevel: "Class 9-10 (NCTB)",
        title: "Youth Literacy Rate by Division (Bar Chart)",
        titleBn: "বিভাগভিত্তিক তরুণ সাক্ষরতার হার (স্তম্ভচিত্র)",
        sourceTag: "Class 9-10 Economics Sample",
        updatedAt: "2026-12-05",
        blocks: [
            {
                id: "block-lit-heading",
                type: "heading",
                reviewStatus: "approved",
                confidenceScore: 0.98,
                representations: {
                    standard: {
                        en: "Comparing Regional Education Indicators Using Bar Charts",
                        bn: "স্তম্ভচিত্রের মাধ্যমে আঞ্চলিক শিক্ষার হার তুলনা"
                    },
                    simplified: {
                        en: "Compare literacy across 5 divisions.",
                        bn: "৫টি বিভাগের সাক্ষরতার হার তুলনা করি।"
                    },
                    literal: {
                        en: "Bar chart showing youth literacy percentages across five divisions in Bangladesh.",
                        bn: "বাংলাদেশের পাঁচটি বিভাগে তরুণ সাক্ষরতার শতকরা হারের স্তম্ভচিত্র।"
                    },
                    chunksEn: [
                        "Compare 5 divisions.",
                        "Higher bar means higher literacy rate."
                    ],
                    chunksBn: [
                        "৫টি বিভাগের তুলনা।",
                        "বড় স্তম্ভ মানে বেশি সাক্ষরতার হার।"
                    ],
                    captions: {
                        en: "[Visual Lesson] Bar chart comparing youth literacy (%) across Dhaka, Barishal, Chattogram, Rajshahi, Sylhet.",
                        bn: "[ভিজ্যুয়াল পাঠ] ঢাকা, বরিশাল, চট্টগ্রাম, রাজশাহী ও সিলেটের সাক্ষরতার হার (%)"
                    }
                }
            },
            {
                id: "block-lit-intro",
                type: "paragraph",
                reviewStatus: "needs_confirmation",
                confidenceScore: 0.84,
                representations: {
                    standard: {
                        en: "Bar charts make it easy to compare separate categories side by side. Notice how Barishal and Dhaka lead while Sylhet shows room for targeted inclusive school investment.",
                        bn: "স্তম্ভচিত্রের মাধ্যমে বিভিন্ন বিভাগের তথ্য পাশাপাশি তুলনা করা সহজ হয়। এখানে বরিশাল ও ঢাকা এগিয়ে আছে, আর সিলেটে অন্তর্ভুক্তিমূলক শিক্ষায় বাড়তি উদ্যোগের সুযোগ দেখা যায়।"
                    },
                    simplified: {
                        en: "Each bar is one division. Tall bars mean more people can read. Barishal is tallest at 86%.",
                        bn: "প্রতিটি স্তম্ভ একটি বিভাগ। বড় স্তম্ভ মানে বেশি মানুষ পড়তে পারে। বরিশাল সবচেয়ে এগিয়ে, ৮৬%।"
                    },
                    literal: {
                        en: "Five divisions are plotted on the x-axis. The y-axis shows literacy percentage from 0 to 100.",
                        bn: "X-অক্ষে ৫টি বিভাগ এবং Y-অক্ষে ০ থেকে ১০০ শতাংশ সাক্ষরতার হার দেখানো হয়েছে।"
                    },
                    chunksEn: [
                        "Bar charts compare separate categories.",
                        "Barishal leads at 86%.",
                        "Sylhet is lowest here at 71%."
                    ],
                    chunksBn: [
                        "স্তম্ভচিত্র আলাদা আলাদা বিভাগের তুলনা করে।",
                        "বরিশাল ৮৬% নিয়ে সবার উপরে।",
                        "সিলেট ৭১% নিয়ে তুলনামূলক পিছিয়ে।"
                    ],
                    captions: {
                        en: "Direct values are labelled above each bar and shaded with distinct patterns for colour-blind accessibility.",
                        bn: "প্রতিটি স্তম্ভের উপরে সরাসরি মান লেখা আছে এবং রঙের পাশাপাশি আলাদা প্যাটার্ন ব্যবহার করা হয়েছে।"
                    }
                }
            },
            {
                id: "block-lit-graph",
                type: "graph",
                reviewStatus: "needs_confirmation",
                confidenceScore: 0.84,
                representations: {
                    standard: {
                        en: "Compare each division using pitch, vibration pulse, or pattern-safe bars.",
                        bn: "সুর, স্পন্দন এবং প্যাটার্নযুক্ত স্তম্ভের মাধ্যমে প্রতিটি বিভাগ তুলনা করো।"
                    },
                    simplified: {
                        en: "Tap or press arrow keys to hear each division.",
                        bn: "প্রতিটি বিভাগ শুনতে তীর চিহ্ন বা বোতাম চাপো।"
                    },
                    literal: {
                        en: "Bar chart of youth literacy percentage by division.",
                        bn: "বিভাগভিত্তিক তরুণ সাক্ষরতার হারের স্তম্ভচিত্র।"
                    },
                    chunksEn: [
                        "5 division bars."
                    ],
                    chunksBn: [
                        "৫টি বিভাগের স্তম্ভ।"
                    ],
                    captions: {
                        en: "Pattern-coded bars with printed percentages above each bar.",
                        bn: "প্রতিটি স্তম্ভের উপর শতকরা মান মুদ্রিত আছে।"
                    },
                    graphData: {
                        chartType: "bar",
                        title: "Youth Literacy Rate by Division",
                        titleBn: "বিভাগভিত্তিক তরুণ সাক্ষরতার হার",
                        xAxisLabel: "Division",
                        xAxisLabelBn: "বিভাগ",
                        yAxisLabel: "Literacy Rate",
                        yAxisLabelBn: "সাক্ষরতার হার",
                        unit: "%",
                        unitBn: "%",
                        overallConfidence: 0.84,
                        verifiedByTeacher: false,
                        points: [
                            {
                                id: "dhaka",
                                label: "Dhaka",
                                labelBn: "ঢাকা",
                                value: 84,
                                confidence: 0.91
                            },
                            {
                                id: "barishal",
                                label: "Barishal",
                                labelBn: "বরিশাল",
                                value: 86,
                                confidence: 0.93
                            },
                            {
                                id: "ctg",
                                label: "Chattogram",
                                labelBn: "চট্টগ্রাম",
                                value: 81,
                                confidence: 0.89
                            },
                            {
                                id: "raj",
                                label: "Rajshahi",
                                labelBn: "রাজশাহী",
                                value: 78,
                                confidence: 0.86
                            },
                            {
                                id: "syl",
                                label: "Sylhet",
                                labelBn: "সিলেট",
                                value: 71,
                                confidence: 0.72,
                                noteEn: "Low OCR confidence — confirm 71%",
                                noteBn: "কম কনফিডেন্স — ৭১% যাচাই করুন"
                            }
                        ]
                    }
                }
            },
            {
                id: "block-lit-quiz",
                type: "quiz",
                reviewStatus: "approved",
                confidenceScore: 0.95,
                representations: {
                    standard: {
                        en: "Compare the highest and lowest divisions.",
                        bn: "সর্বোচ্চ ও সর্বনিম্ন বিভাগের পার্থক্য যাচাই করো।"
                    },
                    simplified: {
                        en: "Find the gap between Barishal and Sylhet.",
                        bn: "বরিশাল ও সিলেটের পার্থক্য কত?"
                    },
                    literal: {
                        en: "Question: What is the difference between the highest (86%) and lowest (71%) divisions?",
                        bn: "প্রশ্ন: সর্বোচ্চ (৮৬%) ও সর্বনিম্ন (৭১%) বিভাগের মধ্যে পার্থক্য কত শতাংশ?"
                    },
                    chunksEn: [
                        "Highest: 86%",
                        "Lowest: 71%",
                        "Subtract 71 from 86."
                    ],
                    chunksBn: [
                        "সর্বোচ্চ: ৮৬%",
                        "সর্বনিম্ন: ৭১%",
                        "৮৬ থেকে ৭১ বিয়োগ করো।"
                    ],
                    captions: {
                        en: "Quiz: Calculate the gap between highest and lowest bar.",
                        bn: "কুইজ: সর্বোচ্চ ও সর্বনিম্ন স্তম্ভের পার্থক্য নির্ণয় করো।"
                    },
                    quizData: {
                        question: {
                            en: "How many percentage points higher is Barishal (86%) than Sylhet (71%)?",
                            bn: "সিলেটের (৭১%) তুলনায় বরিশালের (৮৬%) সাক্ষরতার হার কত শতাংশ বেশি?"
                        },
                        simpleQuestion: {
                            en: "86 minus 71 equals what?",
                            bn: "৮৬ বিয়োগ ৭১ কত হয়?"
                        },
                        options: [
                            {
                                id: "opt-12",
                                en: "12 percentage points",
                                bn: "১২ শতাংশ"
                            },
                            {
                                id: "opt-15",
                                en: "15 percentage points",
                                bn: "১৫ শতাংশ"
                            },
                            {
                                id: "opt-18",
                                en: "18 percentage points",
                                bn: "১৮ শতাংশ"
                            }
                        ],
                        correctId: "opt-15",
                        hint: {
                            en: "86 - 71 = 15.",
                            bn: "৮৬ - ৭১ = ১৫।"
                        },
                        encouragement: {
                            en: "Correct! A 15-point gap shows where inclusive programs can help most.",
                            bn: "সঠিক উত্তর! ১৫ শতাংশের এই ব্যবধান দূর করতে অন্তর্ভুক্তিমূলক শিক্ষা জরুরি।"
                        }
                    }
                }
            }
        ]
    },
    {
        id: "lesson-budget-pie",
        subject: "Science & Budgeting",
        subjectBn: "বিজ্ঞান ও বাজেট",
        classLevel: "Class 9-10 (NCTB)",
        title: "Accessible School Science Lab Budget (Pie Chart)",
        titleBn: "অন্তর্ভুক্তিমূলক বিজ্ঞান ল্যাব বাজেট (পাই চার্ট)",
        sourceTag: "Class 9-10 General Science / Civics",
        updatedAt: "2026-12-05",
        blocks: [
            {
                id: "block-bud-heading",
                type: "heading",
                reviewStatus: "approved",
                confidenceScore: 0.99,
                representations: {
                    standard: {
                        en: "Reading Proportional Shares in a Pie Chart",
                        bn: "পাই চার্টে আনুপাতিক অংশ পড়া"
                    },
                    simplified: {
                        en: "See how a school splits 100% of its lab budget.",
                        bn: "স্কুলের ল্যাব বাজেটের ১০০% কীভাবে ভাগ করা হয়েছে দেখো।"
                    },
                    literal: {
                        en: "Pie chart showing 4 budget categories totalling 100%.",
                        bn: "মোট ১০০% বাজেটের ৪টি খাতের বৃত্তচিত্র।"
                    },
                    chunksEn: [
                        "A pie chart totals 100%.",
                        "Bigger slice = bigger share."
                    ],
                    chunksBn: [
                        "পাই চার্টের মোট মান ১০০%।",
                        "বড় অংশ মানে বেশি বরাদ্দ।"
                    ],
                    captions: {
                        en: "[Visual Lesson] Pie chart of school lab budget with pattern-safe slices.",
                        bn: "[ভিজ্যুয়াল পাঠ] স্কুল বিজ্ঞান ল্যাব বাজেটের প্যাটার্নযুক্ত পাই চার্ট।"
                    }
                }
            },
            {
                id: "block-bud-graph",
                type: "graph",
                reviewStatus: "approved",
                confidenceScore: 0.95,
                representations: {
                    standard: {
                        en: "Explore each budget slice by sound pitch, Bangla voice, and vibration.",
                        bn: "প্রতিটি খাতের বাজেট শব্দ, বাংলা বর্ণনা ও স্পন্দনে অনুভব করো।"
                    },
                    simplified: {
                        en: "Step through all 4 slices.",
                        bn: "৪টি অংশ এক এক করে দেখো।"
                    },
                    literal: {
                        en: "Pie chart showing lab budget split across 4 categories.",
                        bn: "৪টি খাতে ল্যাব বাজেট বণ্টনের পাই চার্ট।"
                    },
                    chunksEn: [
                        "4 slices total 100%."
                    ],
                    chunksBn: [
                        "৪টি অংশের যোগফল ১০০%।"
                    ],
                    captions: {
                        en: "Each slice displays both its label and percentage directly.",
                        bn: "প্রতিটি অংশের নাম ও শতকরা হার সরাসরি দেওয়া আছে।"
                    },
                    graphData: {
                        chartType: "pie",
                        title: "Inclusive School Lab Budget",
                        titleBn: "অন্তর্ভুক্তিমূলক স্কুল ল্যাব বাজেট",
                        xAxisLabel: "Category",
                        xAxisLabelBn: "খাত",
                        yAxisLabel: "Share",
                        yAxisLabelBn: "বরাদ্দের হার",
                        unit: "%",
                        unitBn: "%",
                        overallConfidence: 0.95,
                        verifiedByTeacher: true,
                        points: [
                            {
                                id: "equip",
                                label: "Lab Equipment",
                                labelBn: "ল্যাব যন্ত্রপাতি",
                                value: 42,
                                confidence: 0.97
                            },
                            {
                                id: "access",
                                label: "Assistive Tech",
                                labelBn: "সহায়ক প্রযুক্তি",
                                value: 28,
                                confidence: 0.95
                            },
                            {
                                id: "books",
                                label: "Tactile & Bangla Guides",
                                labelBn: "বাংলা ও ব্রেইল গাইড",
                                value: 18,
                                confidence: 0.94
                            },
                            {
                                id: "train",
                                label: "Teacher Training",
                                labelBn: "শিক্ষক প্রশিক্ষণ",
                                value: 12,
                                confidence: 0.93
                            }
                        ]
                    }
                }
            }
        ]
    }
];
const INITIAL_AUDIT_LOG = [
    {
        id: "aud-1",
        timestamp: "10:15",
        actor: "Farhana Rahman (Specialist)",
        action: "Approved",
        lessonId: "lesson-monsoon-rainfall",
        blockId: "block-rain-graph",
        detail: "Verified 6 extracted rainfall points (96% confidence) and Bangla summary."
    },
    {
        id: "aud-2",
        timestamp: "10:28",
        actor: "Adaptation Pipeline (Cached)",
        action: "Flagged Low Confidence",
        lessonId: "lesson-literacy-bar",
        blockId: "block-lit-graph",
        detail: "Sylhet value (71%) scored 72% OCR confidence — queued for teacher confirmation."
    }
];
function simulateTextbookExtraction(fileName) {
    const cleanName = fileName.replace(/\.[^/.]+$/, "");
    return {
        id: `lesson-upload-${Date.now()}`,
        subject: "Uploaded Textbook Page",
        subjectBn: "আপলোডকৃত পাঠ্যবই পাতা",
        classLevel: "Class 9-10 (Extracted Mockup)",
        title: `Extracted Figure: ${cleanName}`,
        titleBn: `পাঠ্যবই চিত্র বিশ্লেষণ: ${cleanName}`,
        sourceTag: "Client-Side Mock Extraction (Round 1)",
        updatedAt: new Date().toISOString().slice(0, 10),
        blocks: [
            {
                id: `blk-up-head-${Date.now()}`,
                type: "heading",
                reviewStatus: "pending_review",
                confidenceScore: 0.89,
                representations: {
                    standard: {
                        en: `Document Layout Separated: "${fileName}"`,
                        bn: `পৃষ্ঠা বিন্যাস পৃথক করা হয়েছে: "${fileName}"`
                    },
                    simplified: {
                        en: "Text and graph separated from your page.",
                        bn: "আপনার পাতা থেকে লেখা ও গ্রাফ আলাদা করা হয়েছে।"
                    },
                    literal: {
                        en: `Simulated Round 1 extraction of ${fileName}. Confirm table values below.`,
                        bn: `${fileName} থেকে রাউন্ড ১ সিমুলেটেড এক্সট্র্যাকশন। নিচের মান যাচাই করুন।`
                    },
                    chunksEn: [
                        "Body text separated from chart.",
                        "Structured table ready for confirmation."
                    ],
                    chunksBn: [
                        "মূল লেখা ও গ্রাফ আলাদা করা হয়েছে।",
                        "মান যাচাইয়ের জন্য টেবিল তৈরি।"
                    ],
                    captions: {
                        en: "Uploaded page separated into 1 text block and 1 interactive graph block.",
                        bn: "আপলোডকৃত পাতাটি ১টি পাঠ্য ব্লক ও ১টি ইন্টারঅ্যাক্টিভ গ্রাফে ভাগ করা হয়েছে।"
                    }
                }
            },
            {
                id: `blk-up-para-${Date.now()}`,
                type: "paragraph",
                reviewStatus: "pending_review",
                confidenceScore: 0.88,
                representations: {
                    standard: {
                        en: "Body Text Detected: Notice how solar power generation in rural schools rises steadily across four quarters as battery storage expands.",
                        bn: "শনাক্তকৃত পাঠ্য: গ্রামীণ বিদ্যালয়গুলোতে ব্যাটারি সংরক্ষণ বাড়ার সাথে সাথে চার প্রান্তিকে সৌরবিদ্যুৎ উৎপাদন ক্রমাগত বৃদ্ধি পাচ্ছে।"
                    },
                    simplified: {
                        en: "Solar power grows every quarter. Quarter 4 has the highest power.",
                        bn: "প্রতি প্রান্তিকে সৌরবিদ্যুৎ বেড়েছে। চতুর্থ প্রান্তিকে সবচেয়ে বেশি।"
                    },
                    literal: {
                        en: "Quarterly school solar generation measured in kilowatt-hours (kWh).",
                        bn: "বিদ্যালয়ে প্রতি প্রান্তিকে সৌরবিদ্যুৎ উৎপাদন (কিলোওয়াট-ঘণ্টা)।"
                    },
                    chunksEn: [
                        "Solar power rises across 4 quarters.",
                        "Peak reaches 520 kWh in Q4."
                    ],
                    chunksBn: [
                        "৪ প্রান্তিকে সৌরবিদ্যুৎ বেড়েছে।",
                        "চতুর্থ প্রান্তিকে সর্বোচ্চ ৫২০ একক।"
                    ],
                    captions: {
                        en: "Extracted paragraph + structured figure ready for all 5 learner profiles.",
                        bn: "পাঁচটি শিক্ষার্থী প্রোফাইলের জন্য উপযোগী রূপান্তর প্রস্তুত।"
                    }
                }
            },
            {
                id: `blk-up-graph-${Date.now()}`,
                type: "graph",
                reviewStatus: "needs_confirmation",
                confidenceScore: 0.82,
                representations: {
                    standard: {
                        en: "Extracted figure ready for Bangla audio, sound graph, and haptic exploration.",
                        bn: "চিত্রটি বাংলা বর্ণনা, সাউন্ড গ্রাফ ও হ্যাপটিক অভিজ্ঞতার জন্য প্রস্তুত।"
                    },
                    simplified: {
                        en: "Check the numbers and listen to the graph.",
                        bn: "সংখ্যাগুলো যাচাই করো এবং গ্রাফ শোনো।"
                    },
                    literal: {
                        en: "Bar chart extracted from uploaded page with 82% confidence.",
                        bn: "আপলোডকৃত পাতা থেকে ৮২% কনফিডেন্সে প্রাপ্ত স্তম্ভচিত্র।"
                    },
                    chunksEn: [
                        "Confirm Q3 value (82% confidence)."
                    ],
                    chunksBn: [
                        "তৃতীয় প্রান্তিকের মান যাচাই করুন।"
                    ],
                    captions: {
                        en: "Extracted chart with editable confirmation table.",
                        bn: "সম্পাদনাযোগ্য কনফার্মেশন টেবিলসহ প্রাপ্ত গ্রাফ।"
                    },
                    graphData: {
                        chartType: "bar",
                        title: "Rural School Solar Output",
                        titleBn: "গ্রামীণ বিদ্যালয়ের সৌরবিদ্যুৎ উৎপাদন",
                        xAxisLabel: "Quarter",
                        xAxisLabelBn: "প্রান্তিক",
                        yAxisLabel: "Energy",
                        yAxisLabelBn: "শক্তি",
                        unit: "kWh",
                        unitBn: "ইউনিট",
                        overallConfidence: 0.82,
                        verifiedByTeacher: false,
                        points: [
                            {
                                id: "q1",
                                label: "Q1",
                                labelBn: "১ম প্রান্তিক",
                                value: 210,
                                confidence: 0.94
                            },
                            {
                                id: "q2",
                                label: "Q2",
                                labelBn: "২য় প্রান্তিক",
                                value: 315,
                                confidence: 0.91
                            },
                            {
                                id: "q3",
                                label: "Q3",
                                labelBn: "৩য় প্রান্তিক",
                                value: 390,
                                confidence: 0.71,
                                noteEn: "Verify blur on textbook scan",
                                noteBn: "ঝাপসা স্ক্যান — মান যাচাই করুন"
                            },
                            {
                                id: "q4",
                                label: "Q4",
                                labelBn: "৪র্থ প্রান্তিক",
                                value: 520,
                                confidence: 0.95
                            }
                        ]
                    }
                }
            }
        ]
    };
}
}),"[project]/frontend/src/lib/adaptationEngine.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PROFILE_PRESETS",
    ()=>PROFILE_PRESETS,
    "createDefaultProfile",
    ()=>createDefaultProfile,
    "recordLearningEvent",
    ()=>recordLearningEvent,
    "selectBlockText",
    ()=>selectBlockText
]);
const PROFILE_PRESETS = {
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
            motorVoiceKeyboard: false
        },
        preferencesPatch: {
            fontSize: "normal",
            highContrast: false,
            speechRate: 1.0,
            lessonLength: "full",
            calmMode: false,
            soundEnabled: true,
            hapticsEnabled: false
        }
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
            motorVoiceKeyboard: true
        },
        preferencesPatch: {
            fontSize: "xlarge",
            highContrast: true,
            speechRate: 0.95,
            lessonLength: "full",
            calmMode: false,
            soundEnabled: true,
            hapticsEnabled: true
        }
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
            motorVoiceKeyboard: false
        },
        preferencesPatch: {
            fontSize: "large",
            highContrast: false,
            speechRate: 0.9,
            lessonLength: "10min",
            calmMode: true,
            soundEnabled: true,
            hapticsEnabled: false
        }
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
            motorVoiceKeyboard: false
        },
        preferencesPatch: {
            fontSize: "normal",
            highContrast: false,
            speechRate: 1.0,
            lessonLength: "full",
            calmMode: false,
            soundEnabled: false,
            hapticsEnabled: true
        }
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
            motorVoiceKeyboard: true
        },
        preferencesPatch: {
            fontSize: "large",
            highContrast: false,
            speechRate: 0.85,
            lessonLength: "5min",
            calmMode: true,
            soundEnabled: false,
            hapticsEnabled: false
        }
    }
};
function createDefaultProfile(presetId = "standard") {
    const preset = PROFILE_PRESETS[presetId];
    return {
        id: "learner-demo-1",
        name: "Nusrat / Tanvir",
        role: "learner",
        ageGroup: "14-16",
        classLevel: "Class 9-10 (NCTB)",
        presetId,
        consentGiven: true,
        needs: {
            ...preset.needs
        },
        preferences: {
            language: "bn",
            fontSize: "normal",
            highContrast: false,
            speechRate: 1.0,
            lessonLength: "full",
            hapticsEnabled: false,
            soundEnabled: true,
            calmMode: false,
            ...preset.preferencesPatch
        },
        liveState: {
            replaysCount: 0,
            speedLoweredCount: 0,
            completedQuizIds: [],
            correctQuizCount: 0,
            attemptedQuizCount: 0,
            suggestedSimplification: false,
            suggestedMicroLesson: false,
            events: []
        }
    };
}
function selectBlockText(rep, profile, lang) {
    const { needs, liveState } = profile;
    if (needs.calmStructuredPacing || liveState.suggestedSimplification) {
        return {
            text: rep.simplified[lang],
            chunks: lang === "bn" ? rep.chunksBn : rep.chunksEn,
            badge: lang === "bn" ? "সহজ ও ধাপে ধাপে সংস্করণ" : "Simplified Step-by-Step"
        };
    }
    if (needs.captionsVisualFirst && !needs.screenReaderAudio) {
        return {
            text: rep.captions[lang] || rep.literal[lang],
            chunks: lang === "bn" ? rep.chunksBn : rep.chunksEn,
            badge: lang === "bn" ? "ভিজ্যুয়াল ও ক্যাপশন সংস্করণ" : "Visual & Captioned"
        };
    }
    if (needs.dyslexiaFriendly) {
        return {
            text: rep.literal[lang],
            chunks: lang === "bn" ? rep.chunksBn : rep.chunksEn,
            badge: lang === "bn" ? "ছোট অনুচ্ছেদ ও পড়ার সহায়ক" : "Chunked Reading Mode"
        };
    }
    return {
        text: rep.standard[lang],
        chunks: [
            rep.standard[lang]
        ],
        badge: lang === "bn" ? "মূল পাঠ্য" : "Standard Text"
    };
}
function recordLearningEvent(profile, type, detail) {
    const newEvent = {
        id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        }),
        type,
        detail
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
            events: [
                newEvent,
                ...profile.liveState.events
            ].slice(0, 20)
        }
    };
}
}),"[project]/frontend/src/lib/apiClient.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "API_BASE_URL",
    ()=>API_BASE_URL,
    "apiUrl",
    ()=>apiUrl
]);
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
function apiUrl(path) {
    return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
}),"[project]/frontend/src/lib/hapticEngine.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "hapticEngine",
    ()=>hapticEngine
]);
/**
 * Deterministic Haptic Engine using the Device Vibration API (navigator.vibrate)
 * with synchronized visual pulse callbacks so desktop/unsupported devices still
 * demonstrate the exact tactile pattern cleanly.
 */ class HapticEngine {
    timers = [];
    isSupported() {
        return typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
    }
    buildPattern(points) {
        if (points.length === 0) return [];
        let min = points[0].value;
        let max = points[0].value;
        for (const p of points){
            if (p.value < min) min = p.value;
            if (p.value > max) max = p.value;
        }
        const span = max - min;
        return points.map((pt, index)=>{
            const intensity = span <= 0 ? 0.5 : (pt.value - min) / span;
            const durationMs = Math.round(50 + intensity * 210);
            return {
                index,
                label: pt.label,
                durationMs,
                intensity,
                isPeak: pt.value === max
            };
        });
    }
    stop() {
        for (const t of this.timers){
            window.clearTimeout(t);
        }
        this.timers = [];
        if (this.isSupported()) {
            navigator.vibrate(0);
        }
    }
    pulsePoint(intensity, isPeak = false) {
        if (!this.isSupported()) return;
        const ms = Math.round(45 + Math.max(0, Math.min(1, intensity)) * 180);
        if (isPeak) {
            navigator.vibrate([
                ms,
                60,
                Math.round(ms * 0.7)
            ]);
        } else {
            navigator.vibrate(ms);
        }
    }
    playPattern(points, options = {}) {
        this.stop();
        const steps = this.buildPattern(points);
        if (steps.length === 0) return [];
        // Trigger native vibration pattern as a single timeline on supported Android devices
        if (this.isSupported()) {
            const rawPattern = [];
            steps.forEach((s, idx)=>{
                if (s.isPeak) {
                    rawPattern.push(s.durationMs, 65, Math.round(s.durationMs * 0.7));
                } else {
                    rawPattern.push(s.durationMs);
                }
                if (idx < steps.length - 1) {
                    rawPattern.push(210);
                }
            });
            navigator.vibrate(rawPattern);
        }
        // Mirror step timing visually in the UI
        let elapsed = 0;
        steps.forEach((step, idx)=>{
            const t = window.setTimeout(()=>{
                options.onStep?.(step);
                if (idx === steps.length - 1) {
                    const endTimer = window.setTimeout(()=>{
                        options.onComplete?.();
                    }, step.durationMs + 180);
                    this.timers.push(endTimer);
                }
            }, elapsed);
            this.timers.push(t);
            elapsed += step.durationMs + (step.isPeak ? 120 : 0) + 210;
        });
        return steps;
    }
}
const hapticEngine = new HapticEngine();
}),"[project]/frontend/src/lib/insightEngine.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "generateGraphNarrative",
    ()=>generateGraphNarrative,
    "toBanglaNumber",
    ()=>toBanglaNumber
]);
const BN_DIGITS = [
    "০",
    "১",
    "২",
    "৩",
    "৪",
    "৫",
    "৬",
    "৭",
    "৮",
    "৯"
];
function toBanglaNumber(value) {
    return String(value).split("").map((ch)=>{
        const code = ch.charCodeAt(0) - 48;
        return code >= 0 && code <= 9 ? BN_DIGITS[code] : ch;
    }).join("");
}
function chartTypeLabelEn(type) {
    switch(type){
        case "line":
            return "line graph";
        case "bar":
            return "bar chart";
        case "pie":
            return "pie chart";
        case "scatter":
            return "scatter plot";
    }
}
function chartTypeLabelBn(type) {
    switch(type){
        case "line":
            return "রেখাচিত্র (লাইন গ্রাফ)";
        case "bar":
            return "স্তম্ভচিত্র (বার চার্ট)";
        case "pie":
            return "বৃত্তচিত্র (পাই চার্ট)";
        case "scatter":
            return "বিন্দুচিত্র (স্ক্যাটার প্লট)";
    }
}
function generateGraphNarrative(chart) {
    const points = chart.points;
    if (points.length === 0) {
        return {
            insights: [],
            summaryEn: "No data points extracted yet.",
            summaryBn: "এখনও কোনো তথ্য পাওয়া যায়নি।",
            simpleSummaryEn: "No points yet.",
            simpleSummaryBn: "কোনো তথ্য নেই।",
            conclusionEn: "Add or confirm data points to generate insights.",
            conclusionBn: "ব্যাখ্যা পেতে উপাত্ত নিশ্চিত করুন।"
        };
    }
    let peak = points[0];
    let trough = points[0];
    let sum = 0;
    for (const pt of points){
        if (pt.value > peak.value) peak = pt;
        if (pt.value < trough.value) trough = pt;
        sum += pt.value;
    }
    const avg = Math.round(sum / points.length * 10) / 10;
    const first = points[0];
    const last = points[points.length - 1];
    const netDelta = last.value - first.value;
    // Largest single step change between consecutive points
    let maxJumpAbs = 0;
    let jumpFrom = null;
    let jumpTo = null;
    let jumpDelta = 0;
    for(let i = 1; i < points.length; i++){
        const d = points[i].value - points[i - 1].value;
        if (Math.abs(d) > maxJumpAbs) {
            maxJumpAbs = Math.abs(d);
            jumpFrom = points[i - 1];
            jumpTo = points[i];
            jumpDelta = d;
        }
    }
    // Trend classification
    let trendEn = "stays fairly steady";
    let trendBn = "মোটামুটি স্থিতিশীল থাকে";
    if (chart.chartType === "pie") {
        const sharePct = sum > 0 ? Math.round(peak.value / sum * 100) : 0;
        trendEn = `${peak.label} holds the largest share at ${sharePct}% of the total`;
        trendBn = `${peak.labelBn} মোট অংশের ${toBanglaNumber(sharePct)}% নিয়ে সবচেয়ে বড় ভাগ দখল করেছে`;
    } else if (peak.id !== first.id && peak.id !== last.id && peak.value > first.value && peak.value > last.value) {
        trendEn = `rises to a peak at ${peak.label} (${peak.value} ${chart.unit}) and then declines toward ${last.label}`;
        trendBn = `শুরু থেকে বেড়ে ${peak.labelBn}-এ সর্বোচ্চ (${toBanglaNumber(peak.value)} ${chart.unitBn}) হয় এবং পরে ${last.labelBn} পর্যন্ত কমে আসে`;
    } else if (netDelta > Math.max(1, (peak.value - trough.value) * 0.15)) {
        trendEn = `shows an overall upward trend from ${first.value} to ${last.value} ${chart.unit}`;
        trendBn = `${first.labelBn} থেকে ${last.labelBn} পর্যন্ত সামগ্রিকভাবে ঊর্ধ্বমুখী প্রবণতা দেখা যায়`;
    } else if (netDelta < -Math.max(1, (peak.value - trough.value) * 0.15)) {
        trendEn = `shows an overall downward trend from ${first.value} to ${last.value} ${chart.unit}`;
        trendBn = `${first.labelBn} থেকে ${last.labelBn} পর্যন্ত সামগ্রিকভাবে নিম্নমুখী প্রবণতা দেখা যায়`;
    }
    const insights = [
        {
            id: "insight-peak",
            importance: 1,
            kind: "peak",
            en: `Highest value: ${peak.label} at ${peak.value} ${chart.unit}.`,
            bn: `সর্বোচ্চ মান: ${peak.labelBn}-এ ${toBanglaNumber(peak.value)} ${chart.unitBn}।`
        },
        {
            id: "insight-trough",
            importance: 1,
            kind: "trough",
            en: `Lowest value: ${trough.label} at ${trough.value} ${chart.unit}.`,
            bn: `সর্বনিম্ন মান: ${trough.labelBn}-এ ${toBanglaNumber(trough.value)} ${chart.unitBn}।`
        },
        {
            id: "insight-trend",
            importance: 2,
            kind: "trend",
            en: `Overall pattern: ${trendEn}.`,
            bn: `সামগ্রিক ধারা: ${trendBn}।`
        }
    ];
    if (jumpFrom && jumpTo && chart.chartType !== "pie") {
        const dirEn = jumpDelta >= 0 ? "jumped up" : "dropped";
        const dirBn = jumpDelta >= 0 ? "বেড়েছে" : "কমেছে";
        insights.push({
            id: "insight-jump",
            importance: 2,
            kind: "jump",
            en: `Sharpest change: ${dirEn} by ${Math.abs(jumpDelta)} ${chart.unit} from ${jumpFrom.label} to ${jumpTo.label}.`,
            bn: `সবচেয়ে বড় পরিবর্তন: ${jumpFrom.labelBn} থেকে ${jumpTo.labelBn}-এ ${toBanglaNumber(Math.abs(jumpDelta))} ${chart.unitBn} ${dirBn}।`
        });
    }
    insights.push({
        id: "insight-avg",
        importance: 3,
        kind: "average",
        en: `Average across ${points.length} items is ${avg} ${chart.unit}.`,
        bn: `মোট ${toBanglaNumber(points.length)}টি ধাপের গড় মান ${toBanglaNumber(avg)} ${chart.unitBn}।`
    });
    const typeEn = chartTypeLabelEn(chart.chartType);
    const typeBn = chartTypeLabelBn(chart.chartType);
    const summaryEn = `This ${typeEn} is titled "${chart.title}". It compares ${chart.yAxisLabel} (in ${chart.unit}) across ${chart.xAxisLabel}. The highest value is ${peak.label} (${peak.value} ${chart.unit}), and the lowest is ${trough.label} (${trough.value} ${chart.unit}). Overall, the data ${trendEn}.`;
    const summaryBn = `এটি একটি ${typeBn}, শিরোনাম "${chart.titleBn}"। এখানে ${chart.xAxisLabelBn} অনুযায়ী ${chart.yAxisLabelBn} (${chart.unitBn}) দেখানো হয়েছে। সবচেয়ে বেশি মান ${peak.labelBn}-এ (${toBanglaNumber(peak.value)} ${chart.unitBn}) এবং সবচেয়ে কম ${trough.labelBn}-এ (${toBanglaNumber(trough.value)} ${chart.unitBn})। সামগ্রিকভাবে গ্রাফটি ${trendBn}।`;
    const simpleSummaryEn = `Title: ${chart.title}. Biggest: ${peak.label} (${peak.value} ${chart.unit}). Smallest: ${trough.label} (${trough.value} ${chart.unit}).`;
    const simpleSummaryBn = `বিষয়: ${chart.titleBn}। সবচেয়ে বেশি: ${peak.labelBn}, ${toBanglaNumber(peak.value)} ${chart.unitBn}। সবচেয়ে কম: ${trough.labelBn}, ${toBanglaNumber(trough.value)} ${chart.unitBn}।`;
    const conclusionEn = `In plain words: ${peak.label} stands out at the top (${peak.value} ${chart.unit}), while ${trough.label} is the lowest (${trough.value} ${chart.unit}).`;
    const conclusionBn = `সহজ কথায়: ${peak.labelBn} সবচেয়ে এগিয়ে (${toBanglaNumber(peak.value)} ${chart.unitBn}) এবং ${trough.labelBn} সবচেয়ে নিচে (${toBanglaNumber(trough.value)} ${chart.unitBn})।`;
    return {
        insights,
        summaryEn,
        summaryBn,
        simpleSummaryEn,
        simpleSummaryBn,
        conclusionEn,
        conclusionBn
    };
}
}),"[project]/frontend/src/lib/sonificationEngine.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "sonificationEngine",
    ()=>sonificationEngine
]);
/**
 * Deterministic Web Audio API Sonification Engine (works 100% offline).
 * Maps numeric data values -> musical pitch (240Hz to 840Hz)
 * Maps x-axis position -> time & stereo panning (-0.75 left to +0.75 right)
 * Adds gentle gain accent for peak / sudden-change points.
 */ class SonificationEngine {
    ctx = null;
    timers = [];
    activeOscillators = [];
    isPlaying = false;
    ensureContext() {
        if ("TURBOPACK compile-time truthy", 1) return null;
        //TURBOPACK unreachable
        ;
    }
    valueToFrequency(value, min, max) {
        const span = max - min;
        const norm = span <= 0 ? 0.5 : (value - min) / span;
        // Smooth logarithmic pitch mapping between C4 (261.6Hz) and A5 (880Hz)
        return Math.round(261.63 * Math.pow(3.36, Math.max(0, Math.min(1, norm))));
    }
    stop() {
        for (const t of this.timers){
            window.clearTimeout(t);
        }
        this.timers = [];
        for (const osc of this.activeOscillators){
            try {
                osc.stop();
                osc.disconnect();
            } catch  {
            // oscillator already stopped
            }
        }
        this.activeOscillators = [];
        this.isPlaying = false;
    }
    playSinglePoint(point, min, max, index, total, isPeak = false, durationMs = 340) {
        const ctx = this.ensureContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        const freq = this.valueToFrequency(point.value, min, max);
        const pan = total <= 1 ? 0 : -0.75 + index / (total - 1) * 1.5;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const panner = typeof ctx.createStereoPanner === "function" ? ctx.createStereoPanner() : null;
        osc.type = isPeak ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);
        const peakGain = isPeak ? 0.28 : 0.2;
        const durSec = durationMs / 1000;
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + durSec);
        if (panner) {
            panner.pan.setValueAtTime(pan, now);
            osc.connect(gain);
            gain.connect(panner);
            panner.connect(ctx.destination);
        } else {
            osc.connect(gain);
            gain.connect(ctx.destination);
        }
        osc.start(now);
        osc.stop(now + durSec + 0.02);
        this.activeOscillators.push(osc);
    }
    playSeries(allPoints, options = {}) {
        this.stop();
        if (allPoints.length === 0) return;
        const startIndex = Math.max(0, options.startIndex ?? 0);
        const stepMs = options.calmMode ? Math.max(580, options.stepMs ?? 580) : options.stepMs ?? 440;
        let min = allPoints[0].value;
        let max = allPoints[0].value;
        for (const p of allPoints){
            if (p.value < min) min = p.value;
            if (p.value > max) max = p.value;
        }
        this.isPlaying = true;
        const slice = allPoints.slice(startIndex);
        slice.forEach((pt, offset)=>{
            const globalIdx = startIndex + offset;
            const t = window.setTimeout(()=>{
                if (!this.isPlaying) return;
                const isPeak = pt.value === max;
                this.playSinglePoint(pt, min, max, globalIdx, allPoints.length, isPeak, stepMs * 0.78);
                options.onStep?.(globalIdx);
                if (offset === slice.length - 1) {
                    const endTimer = window.setTimeout(()=>{
                        this.isPlaying = false;
                        options.onComplete?.();
                    }, stepMs);
                    this.timers.push(endTimer);
                }
            }, offset * stepMs);
            this.timers.push(t);
        });
    }
    playCue(kind) {
        const ctx = this.ensureContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        const freqs = kind === "reward" ? [
            523.25,
            659.25,
            783.99
        ] : kind === "confirm" ? [
            440,
            554.37
        ] : [
            392
        ];
        freqs.forEach((f, idx)=>{
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(f, now + idx * 0.08);
            gain.gain.setValueAtTime(0.001, now + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.08 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.14);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + idx * 0.08);
            osc.stop(now + idx * 0.08 + 0.16);
        });
    }
}
const sonificationEngine = new SonificationEngine();
}),"[project]/frontend/src/lib/speechEngine.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "interpretVoiceOrTutorQuery",
    ()=>interpretVoiceOrTutorQuery,
    "speechEngine",
    ()=>speechEngine
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/lib/insightEngine.ts [app-ssr] (ecmascript)");
;
class SpeechEngine {
    activeTimer = null;
    isTTSSupported() {
        return ("TURBOPACK compile-time value", "undefined") !== "undefined" && "speechSynthesis" in window;
    }
    isSTTSupported() {
        if ("TURBOPACK compile-time truthy", 1) return false;
        //TURBOPACK unreachable
        ;
    }
    stopSpeaking() {
        if (this.activeTimer !== null) {
            window.clearInterval(this.activeTimer);
            this.activeTimer = null;
        }
        if (this.isTTSSupported()) {
            window.speechSynthesis.cancel();
        }
    }
    speak(text, options) {
        this.stopSpeaking();
        const words = text.trim().split(/\s+/).filter(Boolean);
        const rate = options.rate ?? 1;
        // Fallback timed word highlighter so Dyslexia word-by-word highlight works consistently across all OS voices
        const msPerWord = Math.max(180, Math.round(350 / Math.max(0.6, rate)));
        let currentWord = 0;
        if (options.onWordIndex && words.length > 0) {
            options.onWordIndex(0);
            this.activeTimer = window.setInterval(()=>{
                currentWord += 1;
                if (currentWord >= words.length) {
                    if (this.activeTimer !== null) {
                        window.clearInterval(this.activeTimer);
                        this.activeTimer = null;
                    }
                    options.onWordIndex?.(-1);
                } else {
                    options.onWordIndex?.(currentWord);
                }
            }, msPerWord);
        }
        if (!this.isTTSSupported()) {
            window.setTimeout(()=>{
                options.onWordIndex?.(-1);
                options.onEnd?.();
            }, words.length * msPerWord);
            return;
        }
        const utterance = new SpeechSynthesisUtterance(text);
        const voices = window.speechSynthesis.getVoices();
        const preferredLang = options.language === "bn" ? "bn" : "en";
        const matchedVoice = voices.find((v)=>v.lang.toLowerCase().startsWith(options.language === "bn" ? "bn-bd" : "en")) || voices.find((v)=>v.lang.toLowerCase().startsWith(preferredLang));
        if (matchedVoice) {
            utterance.voice = matchedVoice;
        }
        utterance.lang = options.language === "bn" ? "bn-BD" : "en-US";
        utterance.rate = rate;
        utterance.pitch = 1;
        utterance.onend = ()=>{
            if (this.activeTimer !== null) {
                window.clearInterval(this.activeTimer);
                this.activeTimer = null;
            }
            options.onWordIndex?.(-1);
            options.onEnd?.();
        };
        utterance.onerror = ()=>{
            if (this.activeTimer !== null) {
                window.clearInterval(this.activeTimer);
                this.activeTimer = null;
            }
            options.onWordIndex?.(-1);
            options.onEnd?.();
        };
        window.speechSynthesis.speak(utterance);
    }
    startListening(language, onResult, onError, onEnd) {
        if (!this.isSTTSupported()) {
            onError("Voice recognition is unavailable in this browser. Type your question below.");
            onEnd();
            return ()=>undefined;
        }
        const win = window;
        const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
        if (!RecognitionCtor) {
            onEnd();
            return ()=>undefined;
        }
        const recognition = new RecognitionCtor();
        recognition.lang = language === "bn" ? "bn-BD" : "en-US";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.onresult = (event)=>{
            const transcript = event.results[0]?.[0]?.transcript ?? "";
            if (transcript) onResult(transcript);
        };
        recognition.onerror = (event)=>{
            onError(event.error || "Microphone permission needed for voice commands.");
        };
        recognition.onend = onEnd;
        recognition.start();
        return ()=>{
            try {
                recognition.stop();
            } catch  {
            // already stopped
            }
        };
    }
}
const speechEngine = new SpeechEngine();
function interpretVoiceOrTutorQuery(rawQuery, chart, lesson) {
    const q = rawQuery.trim().toLowerCase();
    if (chart && chart.points.length > 0) {
        const narrative = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generateGraphNarrative"])(chart);
        let peak = chart.points[0];
        let trough = chart.points[0];
        for (const p of chart.points){
            if (p.value > peak.value) peak = p;
            if (p.value < trough.value) trough = p;
        }
        const peakIndex = chart.points.findIndex((p)=>p.id === peak.id);
        const troughIndex = chart.points.findIndex((p)=>p.id === trough.id);
        if (q.includes("last three") || q.includes("last 3") || q.includes("শেষ ৩") || q.includes("শেষ তিন")) {
            const lastThree = chart.points.slice(-3);
            const listEn = lastThree.map((p)=>`${p.label} (${p.value})`).join(", ");
            const listBn = lastThree.map((p)=>`${p.labelBn} (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(p.value)})`).join(", ");
            return {
                replyEn: `Playing the last 3 points: ${listEn} ${chart.unit}.`,
                replyBn: `শেষ ৩টি পয়েন্ট বাজানো হচ্ছে: ${listBn} ${chart.unitBn}।`,
                action: {
                    type: "play_last_n",
                    count: 3
                }
            };
        }
        if (q.includes("highest") || q.includes("max") || q.includes("peak") || q.includes("সর্বোচ্চ") || q.includes("বেশি")) {
            return {
                replyEn: `The highest point is ${peak.label} with ${peak.value} ${chart.unit}. Jumping to that point now.`,
                replyBn: `সবচেয়ে বেশি মান ${peak.labelBn}-এ ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(peak.value)} ${chart.unitBn}। এখন সেই বিন্দুতে যাচ্ছি।`,
                action: {
                    type: "step_point",
                    index: peakIndex
                }
            };
        }
        if (q.includes("lowest") || q.includes("min") || q.includes("least") || q.includes("সর্বনিম্ন") || q.includes("কম")) {
            return {
                replyEn: `The lowest point is ${trough.label} with ${trough.value} ${chart.unit}. Jumping to that point now.`,
                replyBn: `সবচেয়ে কম মান ${trough.labelBn}-এ ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(trough.value)} ${chart.unitBn}। এখন সেই বিন্দুতে যাচ্ছি।`,
                action: {
                    type: "step_point",
                    index: troughIndex
                }
            };
        }
        if (q.includes("play") || q.includes("sound") || q.includes("শোনাও") || q.includes("বাজাও")) {
            return {
                replyEn: `Playing the full sound graph for "${chart.title}" from left to right.`,
                replyBn: `"${chart.titleBn}"-এর পুরো সাউন্ড গ্রাফ বাম থেকে ডানে বাজানো হচ্ছে।`,
                action: {
                    type: "play_all"
                }
            };
        }
        if (q.includes("vibrat") || q.includes("haptic") || q.includes("feel") || q.includes("ভাইব্রে") || q.includes("অনুভব")) {
            return {
                replyEn: "Triggering the haptic vibration pattern for this graph.",
                replyBn: "এই গ্রাফের হ্যাপটিক ভাইব্রেশন প্যাটার্ন চালু করা হচ্ছে।",
                action: {
                    type: "play_haptic"
                }
            };
        }
        if (q.includes("next") || q.includes("পরের")) {
            return {
                replyEn: "Moving to the next data point.",
                replyBn: "পরবর্তী ডেটা পয়েন্টে যাচ্ছি।",
                action: {
                    type: "next_point"
                }
            };
        }
        if (q.includes("previous") || q.includes("back") || q.includes("আগের")) {
            return {
                replyEn: "Moving to the previous data point.",
                replyBn: "আগের ডেটা পয়েন্টে যাচ্ছি।",
                action: {
                    type: "prev_point"
                }
            };
        }
        if (q.includes("simple") || q.includes("easier") || q.includes("সহজ")) {
            return {
                replyEn: `${narrative.simpleSummaryEn} ${narrative.conclusionEn}`,
                replyBn: `${narrative.simpleSummaryBn} ${narrative.conclusionBn}`,
                action: {
                    type: "simplify"
                }
            };
        }
        if (q.includes("trend") || q.includes("summary") || q.includes("explain") || q.includes("ট্রেন্ড") || q.includes("ব্যাখ্যা") || q.includes("সারসংক্ষেপ")) {
            return {
                replyEn: narrative.summaryEn,
                replyBn: narrative.summaryBn
            };
        }
        // Check if the query mentions a specific point label
        const matchedPointIndex = chart.points.findIndex((p)=>q.includes(p.label.toLowerCase()) || q.includes(p.labelBn.toLowerCase()));
        if (matchedPointIndex >= 0) {
            const pt = chart.points[matchedPointIndex];
            return {
                replyEn: `In ${pt.label}, the value is ${pt.value} ${chart.unit}.${pt.noteEn ? ` ${pt.noteEn}` : ""}`,
                replyBn: `${pt.labelBn}-এ মান হলো ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$lib$2f$insightEngine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toBanglaNumber"])(pt.value)} ${chart.unitBn}।${pt.noteBn ? ` ${pt.noteBn}` : ""}`,
                action: {
                    type: "step_point",
                    index: matchedPointIndex
                }
            };
        }
    }
    // Fallback grounded strictly in the lesson's paragraph blocks
    const paraBlocks = lesson.blocks.filter((b)=>b.type === "paragraph");
    const firstPara = paraBlocks[0];
    if (firstPara) {
        return {
            replyEn: `Based on "${lesson.title}": ${firstPara.representations.simplified.en} You can also ask "Which was highest?", "What is the trend?", or "Play only the last three points."`,
            replyBn: `"${lesson.titleBn}" পাঠ অনুযায়ী: ${firstPara.representations.simplified.bn} আপনি আরও জিজ্ঞাসা করতে পারেন "কোনটি সবচেয়ে বেশি?", "ট্রেন্ড কী?", অথবা "শেষ ৩টি পয়েন্ট শোনাও"।`
        };
    }
    return {
        replyEn: `Ask me about "${lesson.title}" — for example, "Which was highest?" or "Play the last three points."`,
        replyBn: `"${lesson.titleBn}" নিয়ে যেকোনো প্রশ্ন করুন — যেমন "কোনটি সবচেয়ে বেশি?" বা "শেষ ৩টি পয়েন্ট শোনাও"।`
    };
}
})];})()

//# sourceMappingURL=frontend_src_1osff7plz18r2._.js.map