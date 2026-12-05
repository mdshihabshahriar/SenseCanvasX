import { ChartData, ChartInsight, DataPoint, GeneratedGraphNarrative } from "@/types/sensecanvas";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBanglaNumber(value: number | string): string {
  return String(value)
    .split("")
    .map((ch) => {
      const code = ch.charCodeAt(0) - 48;
      return code >= 0 && code <= 9 ? BN_DIGITS[code] : ch;
    })
    .join("");
}

function chartTypeLabelEn(type: ChartData["chartType"]): string {
  switch (type) {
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

function chartTypeLabelBn(type: ChartData["chartType"]): string {
  switch (type) {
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

export function generateGraphNarrative(chart: ChartData): GeneratedGraphNarrative {
  const points = chart.points;
  if (points.length === 0) {
    return {
      insights: [],
      summaryEn: "No data points extracted yet.",
      summaryBn: "এখনও কোনো তথ্য পাওয়া যায়নি।",
      simpleSummaryEn: "No points yet.",
      simpleSummaryBn: "কোনো তথ্য নেই।",
      conclusionEn: "Add or confirm data points to generate insights.",
      conclusionBn: "ব্যাখ্যা পেতে উপাত্ত নিশ্চিত করুন।",
    };
  }

  let peak: DataPoint = points[0];
  let trough: DataPoint = points[0];
  let sum = 0;

  for (const pt of points) {
    if (pt.value > peak.value) peak = pt;
    if (pt.value < trough.value) trough = pt;
    sum += pt.value;
  }

  const avg = Math.round((sum / points.length) * 10) / 10;
  const first = points[0];
  const last = points[points.length - 1];
  const netDelta = last.value - first.value;

  // Largest single step change between consecutive points
  let maxJumpAbs = 0;
  let jumpFrom: DataPoint | null = null;
  let jumpTo: DataPoint | null = null;
  let jumpDelta = 0;

  for (let i = 1; i < points.length; i++) {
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
    const sharePct = sum > 0 ? Math.round((peak.value / sum) * 100) : 0;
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

  const insights: ChartInsight[] = [
    {
      id: "insight-peak",
      importance: 1,
      kind: "peak",
      en: `Highest value: ${peak.label} at ${peak.value} ${chart.unit}.`,
      bn: `সর্বোচ্চ মান: ${peak.labelBn}-এ ${toBanglaNumber(peak.value)} ${chart.unitBn}।`,
    },
    {
      id: "insight-trough",
      importance: 1,
      kind: "trough",
      en: `Lowest value: ${trough.label} at ${trough.value} ${chart.unit}.`,
      bn: `সর্বনিম্ন মান: ${trough.labelBn}-এ ${toBanglaNumber(trough.value)} ${chart.unitBn}।`,
    },
    {
      id: "insight-trend",
      importance: 2,
      kind: "trend",
      en: `Overall pattern: ${trendEn}.`,
      bn: `সামগ্রিক ধারা: ${trendBn}।`,
    },
  ];

  if (jumpFrom && jumpTo && chart.chartType !== "pie") {
    const dirEn = jumpDelta >= 0 ? "jumped up" : "dropped";
    const dirBn = jumpDelta >= 0 ? "বেড়েছে" : "কমেছে";
    insights.push({
      id: "insight-jump",
      importance: 2,
      kind: "jump",
      en: `Sharpest change: ${dirEn} by ${Math.abs(jumpDelta)} ${chart.unit} from ${jumpFrom.label} to ${jumpTo.label}.`,
      bn: `সবচেয়ে বড় পরিবর্তন: ${jumpFrom.labelBn} থেকে ${jumpTo.labelBn}-এ ${toBanglaNumber(Math.abs(jumpDelta))} ${chart.unitBn} ${dirBn}।`,
    });
  }

  insights.push({
    id: "insight-avg",
    importance: 3,
    kind: "average",
    en: `Average across ${points.length} items is ${avg} ${chart.unit}.`,
    bn: `মোট ${toBanglaNumber(points.length)}টি ধাপের গড় মান ${toBanglaNumber(avg)} ${chart.unitBn}।`,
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
    conclusionBn,
  };
}
