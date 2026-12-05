import { ChartData, Language, Lesson } from "@/types/sensecanvas";
import { generateGraphNarrative, toBanglaNumber } from "./insightEngine";

export interface VoiceActionResult {
  replyEn: string;
  replyBn: string;
  action?:
    | { type: "play_all" }
    | { type: "play_last_n"; count: number }
    | { type: "step_point"; index: number }
    | { type: "play_haptic" }
    | { type: "next_point" }
    | { type: "prev_point" }
    | { type: "simplify" };
}

class SpeechEngine {
  private activeTimer: number | null = null;

  public isTTSSupported(): boolean {
    return typeof window !== "undefined" && "speechSynthesis" in window;
  }

  public isSTTSupported(): boolean {
    if (typeof window === "undefined") return false;
    return "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
  }

  public stopSpeaking(): void {
    if (this.activeTimer !== null) {
      window.clearInterval(this.activeTimer);
      this.activeTimer = null;
    }
    if (this.isTTSSupported()) {
      window.speechSynthesis.cancel();
    }
  }

  public speak(
    text: string,
    options: {
      language: Language;
      rate?: number;
      onWordIndex?: (wordIndex: number) => void;
      onEnd?: () => void;
    }
  ): void {
    this.stopSpeaking();
    const words = text.trim().split(/\s+/).filter(Boolean);
    const rate = options.rate ?? 1;

    // Fallback timed word highlighter so Dyslexia word-by-word highlight works consistently across all OS voices
    const msPerWord = Math.max(180, Math.round(350 / Math.max(0.6, rate)));
    let currentWord = 0;
    if (options.onWordIndex && words.length > 0) {
      options.onWordIndex(0);
      this.activeTimer = window.setInterval(() => {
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
      window.setTimeout(() => {
        options.onWordIndex?.(-1);
        options.onEnd?.();
      }, words.length * msPerWord);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const preferredLang = options.language === "bn" ? "bn" : "en";
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith(options.language === "bn" ? "bn-bd" : "en")) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(preferredLang));

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }
    utterance.lang = options.language === "bn" ? "bn-BD" : "en-US";
    utterance.rate = rate;
    utterance.pitch = 1;

    utterance.onend = () => {
      if (this.activeTimer !== null) {
        window.clearInterval(this.activeTimer);
        this.activeTimer = null;
      }
      options.onWordIndex?.(-1);
      options.onEnd?.();
    };

    utterance.onerror = () => {
      if (this.activeTimer !== null) {
        window.clearInterval(this.activeTimer);
        this.activeTimer = null;
      }
      options.onWordIndex?.(-1);
      options.onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
  }

  public startListening(
    language: Language,
    onResult: (transcript: string) => void,
    onError: (message: string) => void,
    onEnd: () => void
  ): () => void {
    if (!this.isSTTSupported()) {
      onError("Voice recognition is unavailable in this browser. Type your question below.");
      onEnd();
      return () => undefined;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: (e: { error: string }) => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: (e: { error: string }) => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };

    const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!RecognitionCtor) {
      onEnd();
      return () => undefined;
    }

    const recognition = new RecognitionCtor();
    recognition.lang = language === "bn" ? "bn-BD" : "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? "";
      if (transcript) onResult(transcript);
    };
    recognition.onerror = (event) => {
      onError(event.error || "Microphone permission needed for voice commands.");
    };
    recognition.onend = onEnd;

    recognition.start();
    return () => {
      try {
        recognition.stop();
      } catch {
        // already stopped
      }
    };
  }
}

export const speechEngine = new SpeechEngine();

/**
 * Curriculum-grounded deterministic interpreter for voice commands & AI tutor Q&A.
 * Follows Section 22 guardrail: answer strictly from the lesson & extracted chart data.
 */
export function interpretVoiceOrTutorQuery(
  rawQuery: string,
  chart: ChartData | undefined,
  lesson: Lesson
): VoiceActionResult {
  const q = rawQuery.trim().toLowerCase();

  if (chart && chart.points.length > 0) {
    const narrative = generateGraphNarrative(chart);
    let peak = chart.points[0];
    let trough = chart.points[0];
    for (const p of chart.points) {
      if (p.value > peak.value) peak = p;
      if (p.value < trough.value) trough = p;
    }
    const peakIndex = chart.points.findIndex((p) => p.id === peak.id);
    const troughIndex = chart.points.findIndex((p) => p.id === trough.id);

    if (q.includes("last three") || q.includes("last 3") || q.includes("শেষ ৩") || q.includes("শেষ তিন")) {
      const lastThree = chart.points.slice(-3);
      const listEn = lastThree.map((p) => `${p.label} (${p.value})`).join(", ");
      const listBn = lastThree.map((p) => `${p.labelBn} (${toBanglaNumber(p.value)})`).join(", ");
      return {
        replyEn: `Playing the last 3 points: ${listEn} ${chart.unit}.`,
        replyBn: `শেষ ৩টি পয়েন্ট বাজানো হচ্ছে: ${listBn} ${chart.unitBn}।`,
        action: { type: "play_last_n", count: 3 },
      };
    }

    if (q.includes("highest") || q.includes("max") || q.includes("peak") || q.includes("সর্বোচ্চ") || q.includes("বেশি")) {
      return {
        replyEn: `The highest point is ${peak.label} with ${peak.value} ${chart.unit}. Jumping to that point now.`,
        replyBn: `সবচেয়ে বেশি মান ${peak.labelBn}-এ ${toBanglaNumber(peak.value)} ${chart.unitBn}। এখন সেই বিন্দুতে যাচ্ছি।`,
        action: { type: "step_point", index: peakIndex },
      };
    }

    if (q.includes("lowest") || q.includes("min") || q.includes("least") || q.includes("সর্বনিম্ন") || q.includes("কম")) {
      return {
        replyEn: `The lowest point is ${trough.label} with ${trough.value} ${chart.unit}. Jumping to that point now.`,
        replyBn: `সবচেয়ে কম মান ${trough.labelBn}-এ ${toBanglaNumber(trough.value)} ${chart.unitBn}। এখন সেই বিন্দুতে যাচ্ছি।`,
        action: { type: "step_point", index: troughIndex },
      };
    }

    if (q.includes("play") || q.includes("sound") || q.includes("শোনাও") || q.includes("বাজাও")) {
      return {
        replyEn: `Playing the full sound graph for "${chart.title}" from left to right.`,
        replyBn: `"${chart.titleBn}"-এর পুরো সাউন্ড গ্রাফ বাম থেকে ডানে বাজানো হচ্ছে।`,
        action: { type: "play_all" },
      };
    }

    if (q.includes("vibrat") || q.includes("haptic") || q.includes("feel") || q.includes("ভাইব্রে") || q.includes("অনুভব")) {
      return {
        replyEn: "Triggering the haptic vibration pattern for this graph.",
        replyBn: "এই গ্রাফের হ্যাপটিক ভাইব্রেশন প্যাটার্ন চালু করা হচ্ছে।",
        action: { type: "play_haptic" },
      };
    }

    if (q.includes("next") || q.includes("পরের")) {
      return {
        replyEn: "Moving to the next data point.",
        replyBn: "পরবর্তী ডেটা পয়েন্টে যাচ্ছি।",
        action: { type: "next_point" },
      };
    }

    if (q.includes("previous") || q.includes("back") || q.includes("আগের")) {
      return {
        replyEn: "Moving to the previous data point.",
        replyBn: "আগের ডেটা পয়েন্টে যাচ্ছি।",
        action: { type: "prev_point" },
      };
    }

    if (q.includes("simple") || q.includes("easier") || q.includes("সহজ")) {
      return {
        replyEn: `${narrative.simpleSummaryEn} ${narrative.conclusionEn}`,
        replyBn: `${narrative.simpleSummaryBn} ${narrative.conclusionBn}`,
        action: { type: "simplify" },
      };
    }

    if (q.includes("trend") || q.includes("summary") || q.includes("explain") || q.includes("ট্রেন্ড") || q.includes("ব্যাখ্যা") || q.includes("সারসংক্ষেপ")) {
      return {
        replyEn: narrative.summaryEn,
        replyBn: narrative.summaryBn,
      };
    }

    // Check if the query mentions a specific point label
    const matchedPointIndex = chart.points.findIndex(
      (p) => q.includes(p.label.toLowerCase()) || q.includes(p.labelBn.toLowerCase())
    );
    if (matchedPointIndex >= 0) {
      const pt = chart.points[matchedPointIndex];
      return {
        replyEn: `In ${pt.label}, the value is ${pt.value} ${chart.unit}.${pt.noteEn ? ` ${pt.noteEn}` : ""}`,
        replyBn: `${pt.labelBn}-এ মান হলো ${toBanglaNumber(pt.value)} ${chart.unitBn}।${pt.noteBn ? ` ${pt.noteBn}` : ""}`,
        action: { type: "step_point", index: matchedPointIndex },
      };
    }
  }

  // Fallback grounded strictly in the lesson's paragraph blocks
  const paraBlocks = lesson.blocks.filter((b) => b.type === "paragraph");
  const firstPara = paraBlocks[0];
  if (firstPara) {
    return {
      replyEn: `Based on "${lesson.title}": ${firstPara.representations.simplified.en} You can also ask "Which was highest?", "What is the trend?", or "Play only the last three points."`,
      replyBn: `"${lesson.titleBn}" পাঠ অনুযায়ী: ${firstPara.representations.simplified.bn} আপনি আরও জিজ্ঞাসা করতে পারেন "কোনটি সবচেয়ে বেশি?", "ট্রেন্ড কী?", অথবা "শেষ ৩টি পয়েন্ট শোনাও"।`,
    };
  }

  return {
    replyEn: `Ask me about "${lesson.title}" — for example, "Which was highest?" or "Play the last three points."`,
    replyBn: `"${lesson.titleBn}" নিয়ে যেকোনো প্রশ্ন করুন — যেমন "কোনটি সবচেয়ে বেশি?" বা "শেষ ৩টি পয়েন্ট শোনাও"।`,
  };
}
