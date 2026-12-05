"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  PlusCircle,
  ClipboardCheck,
  Activity,
  History,
} from "lucide-react";
import {
  AuditEntry,
  ChartType,
  Language,
  LearnerProfile,
  Lesson,
} from "@/types/sensecanvas";

interface TeacherDashboardViewProps {
  lessons: Lesson[];
  auditLog: AuditEntry[];
  profile: LearnerProfile;
  language: Language;
  onApproveBlock: (lessonId: string, blockId: string, updatedBn?: string, updatedSimplifiedEn?: string) => void;
  onCreateLesson: (lesson: Lesson) => void;
}

export function TeacherDashboardView({
  lessons,
  auditLog,
  profile,
  language,
  onApproveBlock,
  onCreateLesson,
}: TeacherDashboardViewProps) {
  const bn = language === "bn";

  // Author new lesson once -> auto-generates universal blocks
  const [titleEn, setTitleEn] = useState("Class 9 Physics: Distance vs Time");
  const [titleBn, setTitleBn] = useState("নবম শ্রেণির পদার্থবিজ্ঞান: দূরত্ব ও সময়");
  const [paraEn, setParaEn] = useState(
    "As a bicycle speeds up over 4 seconds, the distance covered grows faster each second."
  );
  const [paraBn, setParaBn] = useState(
    "একটি সাইকেল ৪ সেকেন্ডে বেগ বাড়ানোর সাথে সাথে প্রতি সেকেন্ডে অতিক্রান্ত দূরত্ব দ্রুত বৃদ্ধি পায়।"
  );
  const [chartType, setChartType] = useState<ChartType>("line");
  const [seriesCsv, setSeriesCsv] = useState("1s:2, 2s:6, 3s:12, 4s:20");
  const [unit, setUnit] = useState("m");

  // Inline review edit state
  const [editsBn, setEditsBn] = useState<Record<string, string>>({});
  const [editsSimpleEn, setEditsSimpleEn] = useState<Record<string, string>>({});

  const pendingItems = lessons.flatMap((l) =>
    l.blocks
      .filter((b) => b.reviewStatus !== "approved")
      .map((b) => ({ lesson: l, block: b }))
  );

  const handlePublishLesson = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPoints = seriesCsv
      .split(",")
      .map((pair) => pair.trim())
      .filter(Boolean)
      .map((pair, idx) => {
        const [labelRaw, valRaw] = pair.split(":");
        const label = (labelRaw ?? `P${idx + 1}`).trim();
        const val = Number((valRaw ?? "0").trim()) || 0;
        return {
          id: `pt-${idx}-${Date.now()}`,
          label,
          labelBn: label,
          value: val,
          confidence: 0.94,
        };
      });

    const newLesson: Lesson = {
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
            standard: { en: titleEn, bn: titleBn },
            simplified: { en: titleEn, bn: titleBn },
            literal: { en: titleEn, bn: titleBn },
            chunksEn: [titleEn],
            chunksBn: [titleBn],
            captions: { en: `[Lesson] ${titleEn}`, bn: `[পাঠ] ${titleBn}` },
          },
        },
        {
          id: `blk-p-${Date.now()}`,
          type: "paragraph",
          reviewStatus: "pending_review",
          confidenceScore: 0.9,
          representations: {
            standard: { en: paraEn, bn: paraBn },
            simplified: { en: paraEn.split(",")[0] + ".", bn: paraBn.split("।")[0] + "।" },
            literal: { en: paraEn, bn: paraBn },
            chunksEn: paraEn.split(/,\s*/),
            chunksBn: paraBn.split(/,\s*/),
            captions: { en: `Visual Note: ${paraEn}`, bn: `ভিজ্যুয়াল নোট: ${paraBn}` },
          },
        },
        {
          id: `blk-g-${Date.now()}`,
          type: "graph",
          reviewStatus: "pending_review",
          confidenceScore: 0.94,
          representations: {
            standard: {
              en: "Generated multi-modal chart ready for speech, sonification, and haptics.",
              bn: "বাংলা কণ্ঠ, সাউন্ড গ্রাফ ও হ্যাপটিকের জন্য গ্রাফ প্রস্তুত।",
            },
            simplified: { en: "Explore points step by step.", bn: "এক এক করে বিন্দু দেখো।" },
            literal: { en: `${chartType} chart for ${titleEn}`, bn: titleBn },
            chunksEn: ["Interactive chart block"],
            chunksBn: ["ইন্টারঅ্যাক্টিভ গ্রাফ ব্লক"],
            captions: { en: "Direct value labels printed on graph.", bn: "মানগুলো সরাসরি গ্রাফে দেওয়া আছে।" },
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
              points: parsedPoints,
            },
          },
        },
      ],
    };

    onCreateLesson(newLesson);
  };

  return (
    <div className="space-y-6">
      {/* KPI Summary Strip (§8 & §25) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-bold uppercase text-slate-500">
            {bn ? "মোট রূপান্তরিত পাঠ" : "Universal Lessons Cached"}
          </div>
          <div className="mt-1 text-3xl font-extrabold text-teal-700">{lessons.length}</div>
          <div className="mt-1 text-xs text-slate-600">
            {bn ? "প্রতিটি পাঠে ৫টি প্রোফাইল সংস্করণ" : "5 adaptive modes generated per lesson"}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-bold uppercase text-slate-500">
            {bn ? "পর্যালোচনার অপেক্ষায়" : "Pending Human Review"}
          </div>
          <div className="mt-1 text-3xl font-extrabold text-amber-600">{pendingItems.length}</div>
          <div className="mt-1 text-xs text-slate-600">
            {bn ? "কম কনফিডেন্স ও নতুন ব্লক" : "Low-confidence & new adaptations"}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-bold uppercase text-slate-500">
            {bn ? "স্বাধীনভাবে উত্তরদানের হার (পাইলট লক্ষ্য)" : "Comprehension Accuracy (Target)"}
          </div>
          <div className="mt-1 text-3xl font-extrabold text-sky-700">42% → 89%</div>
          <div className="mt-1 text-xs text-slate-600">
            {bn ? "দৃষ্টিপ্রতিবন্ধী শিক্ষার্থীর গ্রাফ কুইজ" : "Pilot pre/post graph quiz benchmark"}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-bold uppercase text-slate-500">
            {bn ? "লাইভ লার্নিং ইভেন্ট" : "Live Telemetry Events"}
          </div>
          <div className="mt-1 text-3xl font-extrabold text-emerald-700">
            {profile.liveState.events.length}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            {bn
              ? `রিপ্লে: ${profile.liveState.replaysCount} • স্পিড পরিবর্তন: ${profile.liveState.speedLoweredCount}`
              : `Replays: ${profile.liveState.replaysCount} • Speed lowered: ${profile.liveState.speedLoweredCount}`}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Human-in-the-loop Review Queue */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
            <ClipboardCheck className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <span>
              {bn
                ? "হিউম্যান-ইন-দ্য-লুপ পর্যালোচনা সারি (§১৪ & §২২)"
                : "Human-in-the-Loop Review Queue (§14 & §22)"}
            </span>
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            {bn
              ? "শিক্ষক বা বিশেষজ্ঞ বাংলা ও সহজ সংস্করণ যাচাই ও অনুমোদন করলে তবেই শিক্ষার্থীরা ব্যবহার করবে।"
              : "Teachers & special educators review low-confidence extractions and adaptations before caching."}
          </p>

          <div className="mt-4 space-y-3">
            {pendingItems.length === 0 ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-900">
                <CheckCircle2 className="mr-1.5 inline h-4 w-4" aria-hidden="true" />
                {bn
                  ? "সব ব্লক অনুমোদিত ও ক্যাশ করা আছে!"
                  : "All lesson blocks are reviewed, approved, and cached!"}
              </div>
            ) : (
              pendingItems.map(({ lesson, block }) => {
                const bnVal = editsBn[block.id] ?? block.representations.standard.bn;
                const simpVal = editsSimpleEn[block.id] ?? block.representations.simplified.en;
                return (
                  <div key={block.id} className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-slate-800">
                        {lesson.title} • {block.type.toUpperCase()}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        {Math.round(block.confidenceScore * 100)}% confidence
                      </span>
                    </div>

                    <div className="mt-3 space-y-2">
                      <label className="block text-xs font-bold text-slate-700">
                        {bn ? "বাংলা অনুবাদ / ব্যাখ্যা সম্পাদনা:" : "Review Bangla Explanation:"}
                        <textarea
                          rows={2}
                          value={bnVal}
                          onChange={(e) => setEditsBn({ ...editsBn, [block.id]: e.target.value })}
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 text-xs font-medium"
                        />
                      </label>
                      <label className="block text-xs font-bold text-slate-700">
                        {bn ? "সহজ ইংরেজি সংস্করণ:" : "Review Simplified English:"}
                        <input
                          type="text"
                          value={simpVal}
                          onChange={(e) =>
                            setEditsSimpleEn({ ...editsSimpleEn, [block.id]: e.target.value })
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 text-xs font-medium"
                        />
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={() => onApproveBlock(lesson.id, block.id, bnVal, simpVal)}
                      className="mt-3 inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>{bn ? "অনুমোদন ও ক্যাশ করুন" : "Approve & Cache Adaptation"}</span>
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Upload / Author Lesson Once */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
            <PlusCircle className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <span>
              {bn
                ? "একবার পাঠ তৈরি করুন → সবার জন্য রূপান্তর (§১৩)"
                : "Upload / Create Lesson Once (§13)"}
            </span>
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            {bn
              ? "একটি পাঠ যোগ করলে তা স্বয়ংক্রিয়ভাবে ৫টি প্রোফাইল ও সাউন্ড/হ্যাপটিকে প্রস্তুত হয়।"
              : "Publish structured content blocks once; SenseCanvas X renders all 5 adaptive experiences automatically."}
          </p>

          <form onSubmit={handlePublishLesson} className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-bold text-slate-700">
                Title (English)
                <input
                  type="text"
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-xs font-bold text-slate-700">
                শিরোনাম (বাংলা)
                <input
                  type="text"
                  required
                  value={titleBn}
                  onChange={(e) => setTitleBn(e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </label>
            </div>

            <label className="block text-xs font-bold text-slate-700">
              Paragraph (English)
              <textarea
                rows={2}
                required
                value={paraEn}
                onChange={(e) => setParaEn(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 p-2.5 text-sm"
              />
            </label>

            <label className="block text-xs font-bold text-slate-700">
              পাঠ্য অনুচ্ছেদ (বাংলা)
              <textarea
                rows={2}
                required
                value={paraBn}
                onChange={(e) => setParaBn(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 p-2.5 text-sm"
              />
            </label>

            <div className="grid gap-3 sm:grid-cols-3">
              <label className="block text-xs font-bold text-slate-700">
                Chart Type
                <select
                  value={chartType}
                  onChange={(e) => setChartType(e.target.value as ChartType)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm"
                >
                  <option value="line">Line Graph</option>
                  <option value="bar">Bar Chart</option>
                  <option value="pie">Pie Chart</option>
                  <option value="scatter">Scatter Plot</option>
                </select>
              </label>
              <label className="block text-xs font-bold text-slate-700 sm:col-span-2">
                Data Points (Label:Value, ...)
                <input
                  type="text"
                  required
                  value={seriesCsv}
                  onChange={(e) => setSeriesCsv(e.target.value)}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </label>
            </div>

            <label className="block w-36 text-xs font-bold text-slate-700">
              Unit
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </label>

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              <span>{bn ? "পাঠ প্রকাশ ও ৫ প্রোফাইলে রূপান্তর করুন" : "Publish Lesson to All 5 Profiles"}</span>
            </button>
          </form>
        </section>
      </div>

      {/* Audit Log & Live Learning Events (§21 & §22 Guardrails) */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-slate-700">
            <History className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>{bn ? "অডিট লগ (নিরাপত্তা ও জবাবদিহিতা)" : "Governance Audit Log (§21)"}</span>
          </h3>
          <ul className="mt-3 space-y-2 text-xs">
            {auditLog.map((entry) => (
              <li key={entry.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                <div className="flex items-center justify-between font-bold text-slate-900">
                  <span>{entry.actor} — {entry.action}</span>
                  <span className="text-slate-500">{entry.timestamp}</span>
                </div>
                <p className="mt-0.5 text-slate-600">{entry.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-slate-700">
            <Activity className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <span>{bn ? "লাইভ লার্নিং স্টেট ইভেন্ট" : "Live Learning State Telemetry (§15 & §22)"}</span>
          </h3>
          {profile.liveState.events.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">
              {bn
                ? "শিক্ষার্থী পাঠ শুনলে, গ্রাফে হাঁটলে বা কুইজ দিলে এখানে রিয়েল-টাইম ইভেন্ট দেখা যাবে।"
                : "Interact with any lesson (replay audio, step through graph points, answer quiz) to see adaptive telemetry here."}
            </p>
          ) : (
            <ul className="mt-3 max-h-56 space-y-2 overflow-y-auto text-xs">
              {profile.liveState.events.map((ev) => (
                <li key={ev.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span>
                    <strong className="uppercase text-teal-800">{ev.type}</strong>: {ev.detail}
                  </span>
                  <span className="text-slate-500">{ev.timestamp}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
