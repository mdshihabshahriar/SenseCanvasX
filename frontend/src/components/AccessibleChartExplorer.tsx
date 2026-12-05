"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Volume2,
  Music,
  Vibrate,
  Mic,
  MicOff,
  ChevronLeft,
  ChevronRight,
  Square,
  Send,
  CheckCircle2,
  AlertTriangle,
  Table as TableIcon,
} from "lucide-react";
import { ChartData, Language, LearnerProfile, Lesson } from "@/types/sensecanvas";
import { generateGraphNarrative, toBanglaNumber } from "@/lib/insightEngine";
import { sonificationEngine } from "@/lib/sonificationEngine";
import { hapticEngine, HapticPulseStep } from "@/lib/hapticEngine";
import { interpretVoiceOrTutorQuery, speechEngine } from "@/lib/speechEngine";
import { apiUrl } from "@/lib/apiClient";

interface AccessibleChartExplorerProps {
  chart: ChartData;
  lesson: Lesson;
  profile: LearnerProfile;
  language: Language;
  runtimeApiKey?: string;
  onUpdateChart?: (updated: ChartData) => void;
  onLearningEvent?: (
    type: "replay" | "speed_change" | "point_step" | "voice_command" | "help_request",
    detail: string
  ) => void;
  compact?: boolean;
}

const PATTERN_IDS = ["pat-solid", "pat-stripe", "pat-dots", "pat-cross", "pat-diag", "pat-grid"];
const SERIES_COLORS = ["#0D9488", "#0284C7", "#D97706", "#7C3AED", "#E11D48", "#059669"];

export function AccessibleChartExplorer({
  chart,
  lesson,
  profile,
  language,
  runtimeApiKey,
  onUpdateChart,
  onLearningEvent,
  compact = false,
}: AccessibleChartExplorerProps) {
  const bn = language === "bn";
  const highContrast = profile.preferences.highContrast;
  const colorSafe = profile.needs.colorSafePatterns;
  const deafMode = profile.needs.captionsVisualFirst && !profile.needs.screenReaderAudio;
  const calmMode = profile.preferences.calmMode;

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlayingSound, setIsPlayingSound] = useState<boolean>(false);
  const [activeHapticStep, setActiveHapticStep] = useState<HapticPulseStep | null>(null);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [voiceInput, setVoiceInput] = useState<string>("");
  const [tutorReply, setTutorReply] = useState<{
    en: string;
    bn: string;
    citations?: string[];
    model?: string;
  } | null>(null);
  const [isAskingTutor, setIsAskingTutor] = useState<boolean>(false);
  const [highlightedWord, setHighlightedWord] = useState<number>(-1);
  const [showTable, setShowTable] = useState<boolean>(!compact && !chart.verifiedByTeacher);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>("");
  const [hapticSupported, setHapticSupported] = useState<boolean>(false);

  const stopListeningRef = useRef<(() => void) | null>(null);

  const narrative = useMemo(() => generateGraphNarrative(chart), [chart]);

  const { minVal, maxVal } = useMemo(() => {
    if (chart.points.length === 0) return { minVal: 0, maxVal: 100 };
    let min = chart.points[0].value;
    let max = chart.points[0].value;
    for (const p of chart.points) {
      if (p.value < min) min = p.value;
      if (p.value > max) max = p.value;
    }
    return { minVal: min, maxVal: max };
  }, [chart.points]);

  useEffect(() => {
    setHapticSupported(hapticEngine.isSupported());
    return () => {
      sonificationEngine.stop();
      hapticEngine.stop();
      stopListeningRef.current?.();
    };
  }, []);

  const currentPoint = chart.points[activeIndex] ?? chart.points[0];
  const currentFreq = currentPoint
    ? sonificationEngine.valueToFrequency(currentPoint.value, minVal, maxVal)
    : 440;

  const announcePoint = (idx: number, playAudio = true) => {
    const pt = chart.points[idx];
    if (!pt) return;
    setActiveIndex(idx);
    const msg = bn
      ? `${pt.labelBn}: ${toBanglaNumber(pt.value)} ${chart.unitBn}`
      : `${pt.label}: ${pt.value} ${chart.unit}`;
    setLiveAnnouncement(msg);
    onLearningEvent?.("point_step", `${pt.label}: ${pt.value} ${chart.unit}`);

    if (playAudio && profile.preferences.soundEnabled && !deafMode) {
      sonificationEngine.playSinglePoint(
        pt,
        minVal,
        maxVal,
        idx,
        chart.points.length,
        pt.value === maxVal
      );
    }
    if (profile.preferences.hapticsEnabled) {
      const span = maxVal - minVal;
      const intensity = span <= 0 ? 0.5 : (pt.value - minVal) / span;
      hapticEngine.pulsePoint(intensity, pt.value === maxVal);
    }
  };

  const handlePlaySeries = (lastN?: number) => {
    if (chart.points.length === 0) return;
    setIsPlayingSound(true);
    const startIndex = lastN ? Math.max(0, chart.points.length - lastN) : 0;
    onLearningEvent?.("replay", lastN ? `Play last ${lastN} points` : "Play full sound graph");

    sonificationEngine.playSeries(chart.points, {
      startIndex,
      calmMode,
      onStep: (idx) => {
        setActiveIndex(idx);
        const pt = chart.points[idx];
        if (pt) {
          setLiveAnnouncement(
            bn
              ? `${pt.labelBn}: ${toBanglaNumber(pt.value)} ${chart.unitBn}`
              : `${pt.label}: ${pt.value} ${chart.unit}`
          );
        }
      },
      onComplete: () => {
        setIsPlayingSound(false);
      },
    });
  };

  const handleStopAll = () => {
    sonificationEngine.stop();
    hapticEngine.stop();
    speechEngine.stopSpeaking();
    setIsPlayingSound(false);
    setActiveHapticStep(null);
    setHighlightedWord(-1);
  };

  const handleSpeakSummary = () => {
    const text = profile.needs.calmStructuredPacing
      ? bn
        ? narrative.simpleSummaryBn
        : narrative.simpleSummaryEn
      : bn
        ? narrative.summaryBn
        : narrative.summaryEn;

    onLearningEvent?.("replay", "Spoken graph summary");
    speechEngine.speak(text, {
      language,
      rate: profile.preferences.speechRate,
      onWordIndex: (idx) => setHighlightedWord(idx),
    });
  };

  const handlePlayHaptics = () => {
    hapticEngine.playPattern(chart.points, {
      onStep: (step) => {
        setActiveHapticStep(step);
        setActiveIndex(step.index);
      },
      onComplete: () => {
        setActiveHapticStep(null);
      },
    });
  };

  const handleChartKeyDown = (e: React.KeyboardEvent) => {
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
          speechEngine.speak(
            bn
              ? `${currentPoint.labelBn}, ${toBanglaNumber(currentPoint.value)} ${chart.unitBn}`
              : `${currentPoint.label}, ${currentPoint.value} ${chart.unit}`,
            { language, rate: profile.preferences.speechRate }
          );
        }
      }
    } else if (e.key.toLowerCase() === "h") {
      e.preventDefault();
      handlePlayHaptics();
    }
  };

  const executeQuery = async (queryText: string) => {
    if (!queryText.trim()) return;
    onLearningEvent?.("voice_command", queryText);
    setIsAskingTutor(true);

    let result = interpretVoiceOrTutorQuery(queryText, chart, lesson);
    let citations: string[] = [];
    let modelName = "rag-context-grounder-v1";

    try {
      const res = await fetch(apiUrl("/api/ai/tutor"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: queryText,
          lessonId: lesson.id,
          chart,
          profile,
          language,
          runtimeApiKey: runtimeApiKey || undefined,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          result: typeof result;
          citations?: string[];
          meta?: { provider: string; model: string };
        };
        result = data.result;
        citations = data.citations ?? [];
        modelName = data.meta ? `${data.meta.provider}:${data.meta.model}` : modelName;
      }
    } catch {
      // Offline PWA fallback stays responsive
    } finally {
      setIsAskingTutor(false);
    }

    setTutorReply({ en: result.replyEn, bn: result.replyBn, citations, model: modelName });

    if (result.action) {
      switch (result.action.type) {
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
      speechEngine.speak(bn ? result.replyBn : result.replyEn, {
        language,
        rate: profile.preferences.speechRate,
      });
    }
  };

  const toggleMic = () => {
    if (isListening) {
      stopListeningRef.current?.();
      setIsListening(false);
      return;
    }
    setIsListening(true);
    stopListeningRef.current = speechEngine.startListening(
      language,
      (transcript) => {
        setVoiceInput(transcript);
        executeQuery(transcript);
      },
      (err) => {
        setTutorReply({ en: err, bn: err });
      },
      () => setIsListening(false)
    );
  };

  const handlePointValueChange = (pointId: string, nextValRaw: string) => {
    if (!onUpdateChart) return;
    const parsed = Number(nextValRaw);
    if (Number.isNaN(parsed)) return;
    const nextPoints = chart.points.map((p) =>
      p.id === pointId ? { ...p, value: parsed, confidence: 1.0 } : p
    );
    onUpdateChart({
      ...chart,
      points: nextPoints,
      overallConfidence: 1.0,
      verifiedByTeacher: true,
    });
  };

  const summaryText = profile.needs.calmStructuredPacing
    ? bn
      ? narrative.simpleSummaryBn
      : narrative.simpleSummaryEn
    : bn
      ? narrative.summaryBn
      : narrative.summaryEn;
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
  const yMaxCeil = Math.max(10, Math.ceil((maxVal * 1.15) / 10) * 10);

  return (
    <section
      aria-label={bn ? chart.titleBn : chart.title}
      className={`rounded-2xl border p-4 sm:p-6 ${
        highContrast
          ? "high-contrast-card"
          : profile.needs.dyslexiaFriendly
            ? "dyslexia-surface border-amber-300"
            : "border-slate-200 bg-white shadow-sm"
      }`}
    >
      {/* Screen-reader live region */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${
                highContrast ? "bg-yellow-400 text-zinc-950" : "bg-teal-100 text-teal-900"
              }`}
            >
              {chart.chartType.toUpperCase()}
            </span>
            {chart.verifiedByTeacher ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {bn ? "যাচাইকৃত উপাত্ত" : "Verified Data"}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                {bn
                  ? `কনফিডেন্স ${toBanglaNumber(Math.round(chart.overallConfidence * 100))}% — যাচাই করুন`
                  : `${Math.round(chart.overallConfidence * 100)}% Confidence — Confirm Values`}
              </span>
            )}
          </div>
          <h3 className="mt-1.5 text-xl font-extrabold">{bn ? chart.titleBn : chart.title}</h3>
          <p className={`text-xs ${highContrast ? "text-zinc-300" : "text-slate-500"}`}>
            {bn
              ? `${chart.xAxisLabelBn} বনাম ${chart.yAxisLabelBn} (${chart.unitBn}) • কিবোর্ডের ← / → চেপে পয়েন্ট ঘুরুন`
              : `${chart.xAxisLabel} vs ${chart.yAxisLabel} (${chart.unit}) • Use ← / → arrow keys or tap points to explore`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTable(!showTable)}
          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
            highContrast
              ? "border-yellow-400 bg-zinc-900 text-yellow-200"
              : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          <TableIcon className="h-4 w-4" aria-hidden="true" />
          <span>{showTable ? (bn ? "টেবিল লুকান" : "Hide Data Table") : bn ? "টেবিল দেখুন / যাচাই" : "Data Table & Confirm"}</span>
        </button>
      </div>

      {/* Interactive Accessible SVG Chart */}
      <div
        tabIndex={0}
        role="application"
        aria-label={
          bn
            ? `${chart.titleBn} ইন্টারঅ্যাক্টিভ গ্রাফ। বাম ও ডান তীর কী দিয়ে প্রতিটি মান শুনুন।`
            : `${chart.title} interactive chart. Press Left and Right arrow keys to explore each point, Space to speak, H for haptics.`
        }
        onKeyDown={handleChartKeyDown}
        className={`mt-4 rounded-xl border p-3 focus:ring-2 focus:ring-amber-500 ${
          highContrast ? "border-yellow-400 bg-zinc-950" : "border-slate-200 bg-slate-50"
        }`}
      >
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-auto w-full select-none" role="img" aria-label={bn ? chart.titleBn : chart.title}>
          <defs>
            {/* Color-blind safe SVG patterns */}
            <pattern id="pat-solid" width="8" height="8" patternUnits="userSpaceOnUse">
              <rect width="8" height="8" fill="#0D9488" />
            </pattern>
            <pattern id="pat-stripe" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" fill="#0284C7" />
              <line x1="0" y1="0" x2="0" y2="8" stroke="#FFFFFF" strokeWidth="3" />
            </pattern>
            <pattern id="pat-dots" width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="#D97706" />
              <circle cx="5" cy="5" r="2.2" fill="#FFFFFF" />
            </pattern>
            <pattern id="pat-cross" width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="#7C3AED" />
              <path d="M0 5 H10 M5 0 V10" stroke="#FFFFFF" strokeWidth="1.8" />
            </pattern>
            <pattern id="pat-diag" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
              <rect width="8" height="8" fill="#E11D48" />
              <line x1="0" y1="0" x2="0" y2="8" stroke="#FFFFFF" strokeWidth="2.5" />
            </pattern>
            <pattern id="pat-grid" width="8" height="8" patternUnits="userSpaceOnUse">
              <rect width="8" height="8" fill="#059669" />
              <circle cx="2" cy="2" r="1.5" fill="#FFFFFF" />
            </pattern>
          </defs>

          {chart.chartType === "pie" ? (
            (() => {
              const total = chart.points.reduce((acc, p) => acc + Math.max(0, p.value), 0) || 1;
              let startAngle = -Math.PI / 2;
              const cx = 190;
              const cy = 130;
              const r = 95;
              return (
                <g>
                  {chart.points.map((pt, idx) => {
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
                    const lx = cx + (r * 0.62) * Math.cos(midAngle);
                    const ly = cy + (r * 0.62) * Math.sin(midAngle);
                    startAngle = endAngle;
                    return (
                      <g
                        key={pt.id}
                        onClick={() => announcePoint(idx)}
                        className="cursor-pointer"
                      >
                        <path
                          d={d}
                          fill={colorSafe ? `url(#${PATTERN_IDS[idx % PATTERN_IDS.length]})` : SERIES_COLORS[idx % SERIES_COLORS.length]}
                          stroke={isActive ? "#F59E0B" : highContrast ? "#09090B" : "#FFFFFF"}
                          strokeWidth={isActive ? 4 : 2}
                        />
                        <text
                          x={lx}
                          y={ly}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill="#FFFFFF"
                          fontSize="12"
                          fontWeight="800"
                        >
                          {pt.value}%
                        </text>
                        {/* Legend item on right */}
                        <rect
                          x={330}
                          y={44 + idx * 44}
                          width={22}
                          height={22}
                          rx={4}
                          fill={colorSafe ? `url(#${PATTERN_IDS[idx % PATTERN_IDS.length]})` : SERIES_COLORS[idx % SERIES_COLORS.length]}
                          stroke={isActive ? "#F59E0B" : "none"}
                          strokeWidth={3}
                        />
                        <text
                          x={362}
                          y={60 + idx * 44}
                          fill={highContrast ? "#FEF08A" : "#0F172A"}
                          fontSize="14"
                          fontWeight={isActive ? "800" : "600"}
                        >
                          {bn ? `${pt.labelBn}: ${toBanglaNumber(pt.value)}%` : `${pt.label}: ${pt.value}%`}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })()
          ) : (
            <g>
              {/* Horizontal Grid Lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                const y = padT + plotH * (1 - t);
                const val = Math.round(yMaxCeil * t);
                return (
                  <g key={t}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={svgW - padR}
                      y2={y}
                      stroke={highContrast ? "#3F3F46" : "#E2E8F0"}
                      strokeDasharray="4 4"
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="11"
                      fill={highContrast ? "#E4E4E7" : "#64748B"}
                    >
                      {bn ? toBanglaNumber(val) : val}
                    </text>
                  </g>
                );
              })}

              {/* Axes */}
              <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke={highContrast ? "#FACC15" : "#475569"} strokeWidth="2" />
              <line x1={padL} y1={padT + plotH} x2={svgW - padR} y2={padT + plotH} stroke={highContrast ? "#FACC15" : "#475569"} strokeWidth="2" />

              {chart.chartType === "bar" ? (
                chart.points.map((pt, idx) => {
                  const slotW = plotW / Math.max(1, chart.points.length);
                  const barW = Math.min(64, slotW * 0.58);
                  const x = padL + slotW * idx + (slotW - barW) / 2;
                  const barH = (pt.value / yMaxCeil) * plotH;
                  const y = padT + plotH - barH;
                  const isActive = idx === activeIndex;
                  return (
                    <g key={pt.id} onClick={() => announcePoint(idx)} className="cursor-pointer">
                      <rect
                        x={x}
                        y={y}
                        width={barW}
                        height={Math.max(2, barH)}
                        rx={6}
                        fill={
                          colorSafe
                            ? `url(#${PATTERN_IDS[idx % PATTERN_IDS.length]})`
                            : highContrast
                              ? isActive
                                ? "#FACC15"
                                : "#38BDF8"
                              : isActive
                                ? "#0F766E"
                                : "#14B8A6"
                        }
                        stroke={isActive ? "#F59E0B" : "none"}
                        strokeWidth={isActive ? 4 : 0}
                      />
                      <text
                        x={x + barW / 2}
                        y={y - 8}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="800"
                        fill={highContrast ? "#FEF08A" : "#0F172A"}
                      >
                        {bn ? toBanglaNumber(pt.value) : pt.value}
                      </text>
                      <text
                        x={x + barW / 2}
                        y={padT + plotH + 22}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight={isActive ? "800" : "600"}
                        fill={highContrast ? "#FFFFFF" : "#334155"}
                      >
                        {bn ? pt.labelBn : pt.label}
                      </text>
                    </g>
                  );
                })
              ) : (
                // Line or Scatter
                (() => {
                  const coords = chart.points.map((pt, idx) => {
                    const x =
                      chart.points.length <= 1
                        ? padL + plotW / 2
                        : padL + (idx / (chart.points.length - 1)) * plotW;
                    const y = padT + plotH - (pt.value / yMaxCeil) * plotH;
                    return { x, y, pt, idx };
                  });
                  const polylineStr = coords.map((c) => `${c.x},${c.y}`).join(" ");
                  return (
                    <g>
                      {chart.chartType === "line" && (
                        <polyline
                          fill="none"
                          stroke={highContrast ? "#38BDF8" : "#0D9488"}
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          points={polylineStr}
                        />
                      )}
                      {coords.map(({ x, y, pt, idx }) => {
                        const isActive = idx === activeIndex;
                        const isPeak = pt.value === maxVal;
                        return (
                          <g key={pt.id} onClick={() => announcePoint(idx)} className="cursor-pointer">
                            {isActive && (
                              <circle
                                cx={x}
                                cy={y}
                                r={14}
                                fill="none"
                                stroke="#F59E0B"
                                strokeWidth="3"
                              />
                            )}
                            <circle
                              cx={x}
                              cy={y}
                              r={isActive ? 8 : isPeak ? 7 : 6}
                              fill={isPeak ? "#F59E0B" : highContrast ? "#FACC15" : "#0F766E"}
                              stroke="#FFFFFF"
                              strokeWidth="2"
                            />
                            <text
                              x={x}
                              y={y - 14}
                              textAnchor="middle"
                              fontSize="12"
                              fontWeight="800"
                              fill={highContrast ? "#FEF08A" : "#0F172A"}
                            >
                              {bn ? toBanglaNumber(pt.value) : pt.value}
                            </text>
                            <text
                              x={x}
                              y={padT + plotH + 22}
                              textAnchor="middle"
                              fontSize="12"
                              fontWeight={isActive ? "800" : "600"}
                              fill={highContrast ? "#FFFFFF" : "#334155"}
                            >
                              {bn ? pt.labelBn : pt.label}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  );
                })()
              )}
            </g>
          )}
        </svg>

        {/* Active Point Readout & Point-by-Point Stepper */}
        {currentPoint && (
          <div
            className={`mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 ${
              highContrast ? "border-yellow-400 bg-zinc-900" : "border-slate-200 bg-white"
            }`}
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-600">
                {bn
                  ? `নির্বাচিত বিন্দু (${toBanglaNumber(activeIndex + 1)} / ${toBanglaNumber(chart.points.length)})`
                  : `Selected Point (${activeIndex + 1} of ${chart.points.length})`}
              </div>
              <div className="mt-0.5 text-lg font-extrabold">
                {bn ? currentPoint.labelBn : currentPoint.label}:{" "}
                <span>
                  {bn ? toBanglaNumber(currentPoint.value) : currentPoint.value} {bn ? chart.unitBn : chart.unit}
                </span>
                <span className="ml-2 text-xs font-semibold text-sky-600">
                  ({currentFreq} Hz)
                </span>
              </div>
              {(currentPoint.noteEn || currentPoint.noteBn) && (
                <p className={`text-xs ${highContrast ? "text-zinc-300" : "text-slate-600"}`}>
                  {bn ? currentPoint.noteBn : currentPoint.noteEn}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => announcePoint(Math.max(0, activeIndex - 1))}
                disabled={activeIndex === 0}
                className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold disabled:opacity-40"
                aria-label={bn ? "আগের বিন্দু" : "Previous data point"}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                <span>{bn ? "আগে" : "Prev"}</span>
              </button>
              <button
                type="button"
                onClick={() => announcePoint(Math.min(chart.points.length - 1, activeIndex + 1))}
                disabled={activeIndex >= chart.points.length - 1}
                className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold disabled:opacity-40"
                aria-label={bn ? "পরের বিন্দু" : "Next data point"}
              >
                <span>{bn ? "পরে" : "Next"}</span>
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Three Sensory Layers: Meaning | Sound | Haptics */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Layer 1: Hear the Meaning */}
        <div
          className={`rounded-xl border p-4 ${
            highContrast ? "border-yellow-400 bg-zinc-900" : "border-teal-200 bg-teal-50/60"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide">
              <Volume2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>{bn ? "১. অর্থ শুনুন (বাংলা ব্যাখ্যা)" : "1. Hear the Meaning"}</span>
            </h4>
            <button
              type="button"
              onClick={handleSpeakSummary}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-800"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>{bn ? "ব্যাখ্যা শুনুন" : "Speak"}</span>
            </button>
          </div>

          <p className="mt-3 text-sm leading-relaxed">
            {summaryWords.map((w, i) => (
              <span
                key={i}
                className={
                  highlightedWord === i
                    ? "rounded bg-amber-300 px-1 font-bold text-slate-950"
                    : undefined
                }
              >
                {w}{" "}
              </span>
            ))}
          </p>

          <ul className="mt-3 space-y-1.5 text-xs">
            {narrative.insights.slice(0, 3).map((ins) => (
              <li key={ins.id} className="rounded-lg bg-white/80 px-2.5 py-1.5 font-medium text-slate-800">
                • {bn ? ins.bn : ins.en}
              </li>
            ))}
          </ul>
        </div>

        {/* Layer 2: Hear the Shape (Sonification) */}
        <div
          className={`rounded-xl border p-4 ${
            highContrast ? "border-yellow-400 bg-zinc-900" : "border-sky-200 bg-sky-50/60"
          }`}
        >
          <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide">
            <Music className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <span>{bn ? "২. আকার শুনুন (সাউন্ড গ্রাফ)" : "2. Hear the Shape (Sound)"}</span>
          </h4>
          <p className={`mt-1 text-xs ${highContrast ? "text-zinc-300" : "text-slate-600"}`}>
            {bn
              ? "মান বাড়লে সুরের তীক্ষ্ণতা বাড়ে এবং শব্দ বাম থেকে ডানে যায়।"
              : "Pitch rises with value; sound sweeps left-to-right across the x-axis."}
          </p>

          {/* Mini Sound Visualizer */}
          <div className="mt-3 flex h-14 items-end gap-1.5 rounded-lg bg-slate-900/90 p-2" aria-hidden="true">
            {chart.points.map((pt, idx) => {
              const span = maxVal - minVal;
              const pct = span <= 0 ? 50 : Math.max(18, Math.round(((pt.value - minVal) / span) * 100));
              const isAct = idx === activeIndex;
              return (
                <div
                  key={pt.id}
                  className={`flex-1 rounded-t transition-all ${
                    isAct ? "bg-amber-400" : "bg-sky-400/70"
                  }`}
                  style={{ height: `${pct}%` }}
                />
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handlePlaySeries()}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-700 px-3 py-2 text-xs font-bold text-white hover:bg-sky-800"
            >
              <Music className="h-4 w-4" aria-hidden="true" />
              <span>{bn ? "পুরো গ্রাফ শোনাও" : "Play Full Graph"}</span>
            </button>
            <button
              type="button"
              onClick={() => handlePlaySeries(3)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-sky-700 bg-white px-3 py-2 text-xs font-bold text-sky-900 hover:bg-sky-50"
            >
              {bn ? "শেষ ৩টি পয়েন্ট" : "Last 3 Points"}
            </button>
            {isPlayingSound && (
              <button
                type="button"
                onClick={handleStopAll}
                className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-rose-600 px-3 py-2 text-xs font-bold text-white"
              >
                <Square className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{bn ? "থামান" : "Stop"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Layer 3: Feel the Shape (Haptics) */}
        <div
          className={`rounded-xl border p-4 ${
            highContrast ? "border-yellow-400 bg-zinc-900" : "border-amber-200 bg-amber-50/60"
          }`}
        >
          <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide">
            <Vibrate className="h-4 w-4 text-amber-700" aria-hidden="true" />
            <span>{bn ? "৩. আকার অনুভব করুন (হ্যাপটিক)" : "3. Feel the Shape (Haptics)"}</span>
          </h4>
          <p className={`mt-1 text-xs ${highContrast ? "text-zinc-300" : "text-slate-600"}`}>
            {hapticSupported
              ? bn
                ? "আপনার ফোনে মান অনুযায়ী কম্পনের তীব্রতা ওঠানামা করবে।"
                : "Device vibration supported: pulse length rises with higher values."
              : bn
                ? "এই ডিভাইসে কম্পন না থাকলে নিচের ভিজ্যুয়াল পালস ও শব্দ সহায়ক হিসেবে কাজ করবে।"
                : "Enhancement mode: visual pulse meter mirrors the phone vibration pattern."}
          </p>

          <div className="mt-3 rounded-lg bg-slate-900/90 p-3 text-white">
            <div className="flex items-center justify-between text-xs">
              <span>{bn ? "পালস মিটার" : "Haptic Pulse Meter"}</span>
              <span className="font-mono text-amber-300">
                {activeHapticStep
                  ? `${activeHapticStep.label}: ${activeHapticStep.durationMs}ms${activeHapticStep.isPeak ? " (PEAK)" : ""}`
                  : bn
                    ? "প্রস্তুত"
                    : "Ready"}
              </span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-amber-400 transition-all"
                style={{
                  width: activeHapticStep ? `${Math.round(20 + activeHapticStep.intensity * 80)}%` : "8%",
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handlePlayHaptics}
            className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-3 py-2 text-xs font-bold text-white hover:bg-amber-700"
          >
            <Vibrate className="h-4 w-4" aria-hidden="true" />
            <span>{bn ? "ভাইব্রেশন প্যাটার্ন অনুভব করুন" : "Feel Vibration Pattern"}</span>
          </button>
        </div>
      </div>

      {/* Interactive Voice Command & Curriculum Q&A Bar */}
      {!compact && (
        <div
          className={`mt-4 rounded-xl border p-4 ${
            highContrast ? "border-yellow-400 bg-zinc-900" : "border-slate-200 bg-slate-50"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-extrabold">
              {bn ? "ভয়েস কমান্ড ও পাঠভিত্তিক প্রশ্নোত্তর" : "Voice Commands & Grounded Graph Q&A"}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(bn
                ? [
                    "কোন মাসে সবচেয়ে বেশি?",
                    "শেষ ৩টি পয়েন্ট শোনাও",
                    "সবচেয়ে কম কোনটি?",
                  ]
                : [
                    "Which month was highest?",
                    "Play only the last three points",
                    "What is the lowest value?",
                  ]
              ).map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setVoiceInput(chip);
                    executeQuery(chip);
                  }}
                  className="min-h-[36px] rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-teal-50"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              executeQuery(voiceInput);
            }}
            className="mt-3 flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={toggleMic}
              aria-label={isListening ? "Stop voice input" : "Start voice command"}
              className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold ${
                isListening
                  ? "bg-rose-600 text-white"
                  : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
              }`}
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4 text-teal-700" />}
              <span>{isListening ? (bn ? "শুনছি..." : "Listening...") : bn ? "ভয়েস" : "Voice"}</span>
            </button>

            <input
              type="text"
              value={voiceInput}
              onChange={(e) => setVoiceInput(e.target.value)}
              placeholder={
                bn
                  ? 'প্রশ্ন লিখুন বা বলুন: যেমন "শেষ ৩টি পয়েন্ট শোনাও"'
                  : 'Ask or command: e.g., "Which month was highest?" or "Play last 3 points"'
              }
              aria-label={bn ? "গ্রাফ সম্পর্কিত প্রশ্ন লিখুন" : "Ask a question about this graph"}
              className="min-h-[48px] flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900"
            />

            <button
              type="submit"
              disabled={isAskingTutor}
              className="inline-flex min-h-[48px] items-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{isAskingTutor ? (bn ? "চিন্তা করছে..." : "Thinking...") : bn ? "জিজ্ঞাসা করুন" : "Ask AI Tutor"}</span>
            </button>
          </form>

          {tutorReply && (
            <div
              role="status"
              className="mt-3 rounded-xl border border-teal-200 bg-white p-3 text-sm font-medium text-slate-900"
            >
              <p>{bn ? tutorReply.bn : tutorReply.en}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-teal-800">
                  AI Tutor: {tutorReply.model ?? "rag-context-grounder-v1"}
                </span>
                {tutorReply.citations && tutorReply.citations.length > 0 && (
                  <span>Grounded in: {tutorReply.citations.slice(0, 3).join(", ")}</span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Structured Data Table & Confidence Confirmation */}
      {showTable && (
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h4 className="text-sm font-extrabold">
              {bn
                ? "উদ্ধারকৃত উপাত্ত টেবিল (শিক্ষক বা শিক্ষার্থী মান সংশোধন করতে পারবেন)"
                : "Extracted Structured Table (Confirm or Edit Values)"}
            </h4>
            {onUpdateChart && !chart.verifiedByTeacher && (
              <button
                type="button"
                onClick={() =>
                  onUpdateChart({ ...chart, verifiedByTeacher: true, overallConfidence: 1.0 })
                }
                className="min-h-[40px] rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
              >
                {bn ? "সব মান নিশ্চিত করুন" : "Confirm All Values"}
              </button>
            )}
          </div>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-2 pr-3">{bn ? chart.xAxisLabelBn : chart.xAxisLabel}</th>
                <th className="py-2 pr-3">{bn ? `${chart.yAxisLabelBn} (${chart.unitBn})` : `${chart.yAxisLabel} (${chart.unit})`}</th>
                <th className="py-2 pr-3">{bn ? "কনফিডেন্স" : "Confidence"}</th>
                <th className="py-2">{bn ? "নোট" : "Note"}</th>
              </tr>
            </thead>
            <tbody>
              {chart.points.map((pt) => (
                <tr key={pt.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-2 pr-3 font-semibold">{bn ? pt.labelBn : pt.label}</td>
                  <td className="py-2 pr-3">
                    {onUpdateChart ? (
                      <input
                        type="number"
                        value={pt.value}
                        onChange={(e) => handlePointValueChange(pt.id, e.target.value)}
                        aria-label={`${pt.label} value`}
                        className="w-24 rounded-lg border border-slate-300 px-2 py-1 text-sm font-bold"
                      />
                    ) : (
                      <span>{pt.value}</span>
                    )}
                  </td>
                  <td className="py-2 pr-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                        pt.confidence >= 0.9
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {Math.round(pt.confidence * 100)}%
                    </span>
                  </td>
                  <td className="py-2 text-xs text-slate-600">{bn ? pt.noteBn : pt.noteEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
