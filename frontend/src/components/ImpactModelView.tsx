"use client";

import React from "react";
import { Globe2, ShieldCheck, Building2, Target, CalendarCheck2 } from "lucide-react";
import { Language } from "@/types/sensecanvas";

export function ImpactModelView({ language }: { language: Language }) {
  const bn = language === "bn";

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-extrabold text-teal-900">
          <Target className="h-3.5 w-3.5" aria-hidden="true" />
          Aethermind 2026 • Education (Edtech)
        </span>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
          {bn
            ? "SDG লক্ষ্যমাত্রা, বিজনেস মডেল ও ১০ দিনের বাস্তবায়ন পরিকল্পনা"
            : "SDG Alignment, Institutional Business Model & Build Roadmap"}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {bn
            ? "শিক্ষার্থীরা সম্পূর্ণ বিনামূল্যে ব্যবহার করবে। বিদ্যালয়, এনজিও, প্রকাশক ও পরীক্ষা বোর্ড প্রতিষ্ঠানের লাইসেন্সের মাধ্যমে আয় হবে।"
            : "Students and families never pay. Revenue comes from schools, NGOs, textbook publishers, and exam boards serving mixed classrooms."}
        </p>
      </div>

      {/* SDG Alignment */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          {
            code: "SDG 4.5",
            title: "Equal Access in Education",
            desc: "Gives visually impaired and diverse learners equal access to graph-heavy STEM content.",
          },
          {
            code: "SDG 4.a",
            title: "Inclusive Learning Environments",
            desc: "Zero-install PWA works on low-cost Android phones across mainstream and special schools.",
          },
          {
            code: "SDG 10.2",
            title: "Social Inclusion of All",
            desc: "Normal mode by default eliminates stigma — one platform for every learner in the room.",
          },
          {
            code: "SDG 10.3",
            title: "Reduced Inequality of Outcome",
            desc: "Closes the STEM, university admission, and employment gap for marginalised students.",
          },
        ].map((sdg) => (
          <div key={sdg.code} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-teal-700">
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              <span>{sdg.code}</span>
            </div>
            <h2 className="mt-1.5 font-extrabold text-slate-900">{sdg.title}</h2>
            <p className="mt-1 text-xs text-slate-600">{sdg.desc}</p>
          </div>
        ))}
      </div>

      {/* B2B Business Model + Ethics */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
            <Building2 className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <span>{bn ? "প্রতিষ্ঠানভিত্তিক বিজনেস মডেল (§২৪)" : "Institutional Business Model (§7 & §24)"}</span>
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3">Customer</th>
                  <th className="py-2 pr-3">Offer</th>
                  <th className="py-2">Pricing (Working Assumption)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 pr-3 font-bold">Mainstream & Special Schools</td>
                  <td className="py-2.5 pr-3">Inclusive-learning licence + teacher dashboard</td>
                  <td className="py-2.5">BDT 15,000–40,000 / year or per student</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-bold">NGOs & Disability Orgs</td>
                  <td className="py-2.5 pr-3">Funded pilot programmes, training & reporting</td>
                  <td className="py-2.5">Project-based / grant-supported</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-bold">Publishers & Edtech</td>
                  <td className="py-2.5 pr-3">Accessibility API converting content blocks</td>
                  <td className="py-2.5">Per-page or per-block fee</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-bold">Exam Boards</td>
                  <td className="py-2.5 pr-3">Accessible exam-material conversion</td>
                  <td className="py-2.5">Per-exam or annual contract</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
            <ShieldCheck className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <span>{bn ? "নিরাপত্তা, গোপনীয়তা ও নৈতিক মানদণ্ড (§২৩)" : "Privacy, Ethics & WCAG 2.2 AA (§23)"}</span>
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>• <strong>Needs, not labels:</strong> Full access without mandatory disability disclosure.</li>
            <li>• <strong>Support, never diagnose:</strong> Adapts presentation & pacing; never makes medical claims.</li>
            <li>• <strong>Human in the loop:</strong> Teachers confirm low-confidence chart extractions and review AI adaptations.</li>
            <li>• <strong>Local-first privacy:</strong> Preferences stay on-device when possible, with explicit guardian consent.</li>
            <li>• <strong>Round 1 Compliance:</strong> 100% static TypeScript/Next.js PWA mockup; zero backend/AI calls prior to Dec 11.</li>
          </ul>
        </section>
      </div>

      {/* Round 1 -> Round 2 10-Day Build Plan */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
          <CalendarCheck2 className="h-5 w-5 text-teal-700" aria-hidden="true" />
          <span>{bn ? "১০ দিনের পূর্ণাঙ্গ নির্মাণ পরিকল্পনা (ডিসেম্বর ১১–২০)" : "Ten-Day Build Plan (Dec 11–20)"}</span>
        </h2>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { d: "Days 1–2", t: "Auth, PostgreSQL + JSONB schema, accessible onboarding & profile" },
            { d: "Days 3–4", t: "Universal Content Model, lesson upload, normal learner renderer" },
            { d: "Day 5", t: "Blind & low-vision profile: Bangla TTS, graph insights, sonification & haptics" },
            { d: "Day 6", t: "Dyslexia & Deaf profiles: chunking, word highlight, captions & patterns" },
            { d: "Day 7", t: "Cognitive profile: simplification, 5-min micro-lessons, gentle rewards" },
            { d: "Day 8", t: "pgvector RAG AI Tutor + Teacher review queue & confidence confirmation" },
            { d: "Day 9", t: "WCAG 2.2 AA audit, screen-reader testing & feedback from visually impaired learners" },
            { d: "Day 10", t: "Pre-cached demo rehearsal, README with third-party AI disclosure" },
          ].map((item) => (
            <div key={item.d} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
              <div className="text-xs font-extrabold text-teal-700">{item.d}</div>
              <div className="mt-1 text-xs font-medium text-slate-700">{item.t}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
