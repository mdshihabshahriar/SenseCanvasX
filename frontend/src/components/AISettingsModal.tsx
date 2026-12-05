"use client";

import React, { useState } from "react";
import { Cpu, Database, KeyRound, ShieldCheck, X, CheckCircle2 } from "lucide-react";
import { Language } from "@/types/sensecanvas";

interface AISettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  runtimeApiKey: string;
  onSaveApiKey: (key: string) => void;
  health: {
    backend: string;
    storage: string;
    aiProvider: string;
    aiModel: string;
    counts?: { lessons: number; pendingReviews: number; auditEntries: number };
  } | null;
}

export function AISettingsModal({
  isOpen,
  onClose,
  language,
  runtimeApiKey,
  onSaveApiKey,
  health,
}: AISettingsModalProps) {
  const [keyDraft, setKeyDraft] = useState(runtimeApiKey);
  if (!isOpen) return null;

  const bn = language === "bn";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-settings-title"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 id="ai-settings-title" className="flex items-center gap-2 text-xl font-extrabold">
              <Cpu className="h-5 w-5 text-teal-700" aria-hidden="true" />
              <span>{bn ? "ব্যাকএন্ড ও AI ইঞ্জিন অবস্থা" : "Backend API & AI Engine Architecture"}</span>
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              {bn
                ? "SenseCanvas X কোথায় AI এবং কোথায় ডেটাবেস ব্যবহার করে তা এখানে দেখুন।"
                : "Inspect live Next.js API routes, persistent storage, and Zod-validated AI pipelines."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-300 hover:bg-slate-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {/* Backend Status */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-950">
                <Database className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                {bn ? "সার্ভার ব্যাকএন্ড সংযুক্ত" : "Next.js Full-Stack Backend Active"}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2.5 py-0.5 text-xs font-bold text-white">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                {health?.backend ?? "online"}
              </span>
            </div>
            <ul className="mt-2 space-y-1 text-xs text-slate-700">
              <li>• <strong>Persistence:</strong> <code>{health?.storage ?? "data/sensecanvas-db.json"}</code> (Lessons, Profiles, Audit Log)</li>
              <li>• <strong>REST Routes:</strong> <code>/api/lessons</code>, <code>/api/profile</code>, <code>/api/teacher/approve</code>, <code>/api/charts/confirm</code></li>
              <li>• <strong>AI Endpoints:</strong> <code>/api/ai/extract-chart</code> (Vision OCR), <code>/api/ai/tutor</code> (Grounded RAG), <code>/api/lessons</code> (Adaptive Rewriting)</li>
            </ul>
          </div>

          {/* Where AI Is Used */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <div className="font-extrabold uppercase tracking-wider text-slate-700">
              {bn ? "কীভাবে AI ও নিজস্ব লজিক একসাথে কাজ করে" : "Hybrid AI + Deterministic Architecture (§5 & §22)"}
            </div>
            <ul className="mt-2 space-y-1.5 text-slate-700">
              <li>1. <strong>Vision Chart Extraction (AI):</strong> Extracts chart type, axes & data points into Zod-validated JSON.</li>
              <li>2. <strong>Adaptive Rewriting (AI):</strong> Rewrites paragraphs into Bangla, simplified (&le;10 words), literal, & dyslexia chunks.</li>
              <li>3. <strong>Curriculum RAG Tutor (AI):</strong> Answers student questions strictly from retrieved lesson blocks.</li>
              <li>4. <strong>Sonification & Haptics (Deterministic Code):</strong> Zero-latency offline Web Audio + Vibration mapping.</li>
            </ul>
          </div>

          {/* Optional Live Gemini / OpenAI Key */}
          <div className="rounded-xl border border-slate-200 p-4">
            <label htmlFor="ai-key-input" className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
              <KeyRound className="h-4 w-4 text-amber-600" aria-hidden="true" />
              <span>
                {bn
                  ? "লাইভ Gemini / OpenAI API Key (ঐচ্ছিক)"
                  : "Optional Live Gemini or OpenAI API Key"}
              </span>
            </label>
            <p className="mt-1 text-xs text-slate-600">
              {bn
                ? "কী না দিলে সিস্টেম স্বয়ংক্রিয়ভাবে লোকাল ফলব্যাক ইঞ্জিনে চলবে। লাইভ ভিশন AI টেস্ট করতে চাইলে GEMINI_API_KEY (AIza...) বা OpenAI (sk-...) দিন।"
                : "Without a key, the backend uses deterministic local fallbacks so demos never fail. Paste a Gemini (AIza...) or OpenAI (sk-...) key or set GEMINI_API_KEY in .env.local to test live Vision & LLM rewriting."}
            </p>
            <div className="mt-2 flex gap-2">
              <input
                id="ai-key-input"
                type="password"
                value={keyDraft}
                onChange={(e) => setKeyDraft(e.target.value)}
                placeholder="AIza... or sk-... (optional)"
                className="min-h-[42px] flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  onSaveApiKey(keyDraft.trim());
                  onClose();
                }}
                className="min-h-[42px] rounded-xl bg-teal-700 px-4 py-2 text-xs font-extrabold text-white hover:bg-teal-800"
              >
                {bn ? "সংরক্ষণ করুন" : "Apply"}
              </button>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
              <span>
                Active engine: <strong>{health?.aiProvider ?? "local-fallback"}</strong> ({health?.aiModel ?? "deterministic-nlp-and-vision-fallback"})
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
