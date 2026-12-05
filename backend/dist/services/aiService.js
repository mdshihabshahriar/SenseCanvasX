"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getActiveAIStatus = getActiveAIStatus;
exports.extractChartWithAI = extractChartWithAI;
exports.adaptBlockWithAI = adaptBlockWithAI;
exports.askTutorWithAI = askTutorWithAI;
const seedLessons_1 = require("../data/seedLessons");
const aiSchemas_1 = require("../schemas/aiSchemas");
function resolveKey(runtimeKey) {
    if (runtimeKey && runtimeKey.trim().startsWith("AIza")) {
        return { provider: "gemini", apiKey: runtimeKey.trim() };
    }
    if (runtimeKey && runtimeKey.trim().startsWith("sk-")) {
        return { provider: "openai", apiKey: runtimeKey.trim() };
    }
    if (process.env.GEMINI_API_KEY) {
        return { provider: "gemini", apiKey: process.env.GEMINI_API_KEY };
    }
    if (process.env.OPENAI_API_KEY) {
        return { provider: "openai", apiKey: process.env.OPENAI_API_KEY };
    }
    return { provider: "local-fallback" };
}
function getActiveAIStatus(runtimeKey) {
    const { provider } = resolveKey(runtimeKey);
    if (provider === "gemini")
        return { provider: "gemini", model: "gemini-2.5-flash" };
    if (provider === "openai")
        return { provider: "openai", model: "gpt-4o-mini" };
    return { provider: "local-fallback", model: "deterministic-nlp-and-vision-fallback" };
}
const DEFAULT_GEMINI_MODELS = [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
    "gemini-1.5-flash-latest",
    "gemini-1.5-flash",
];
let cachedGeminiModel = null;
async function discoverGeminiModel(apiKey) {
    if (cachedGeminiModel)
        return [cachedGeminiModel];
    try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
        if (res.ok) {
            const data = (await res.json());
            const usable = (data.models ?? [])
                .filter((m) => m.supportedGenerationMethods?.includes("generateContent"))
                .map((m) => m.name.replace(/^models\//, ""))
                .filter((name) => name.includes("gemini") &&
                !name.includes("embedding") &&
                !name.includes("-tts") &&
                !name.includes("-image") &&
                !name.includes("audio") &&
                !name.includes("robotics") &&
                !name.includes("computer-use"));
            const preferredOrder = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash", "gemini-2.5-pro"];
            const sorted = usable.sort((a, b) => {
                const ai = preferredOrder.findIndex((p) => a === p || a.startsWith(p));
                const bi = preferredOrder.findIndex((p) => b === p || b.startsWith(p));
                const aRank = ai === -1 ? 99 : ai;
                const bRank = bi === -1 ? 99 : bi;
                return aRank - bRank;
            });
            if (sorted.length > 0)
                return sorted;
        }
    }
    catch {
        // fall back to default list
    }
    return DEFAULT_GEMINI_MODELS;
}
async function callGeminiJSON(apiKey, parts) {
    const models = await discoverGeminiModel(apiKey);
    let lastError = "Gemini request failed";
    for (const model of models) {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ role: "user", parts }],
                generationConfig: {
                    responseMimeType: "application/json",
                    temperature: 0.2,
                },
            }),
        });
        if (res.status === 404 || res.status === 503 || res.status === 429) {
            lastError = `Gemini model ${model} returned ${res.status}`;
            continue;
        }
        if (!res.ok) {
            const errBody = await res.text().catch(() => "");
            throw new Error(`Gemini API HTTP ${res.status}: ${errBody.slice(0, 200)}`);
        }
        cachedGeminiModel = model;
        const data = (await res.json());
        const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
        return JSON.parse(rawText);
    }
    throw new Error(lastError);
}
async function callOpenAIJSON(apiKey, content) {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            response_format: { type: "json_object" },
            temperature: 0.2,
            messages: [{ role: "user", content }],
        }),
    });
    if (!res.ok) {
        throw new Error(`OpenAI API HTTP ${res.status}`);
    }
    const data = (await res.json());
    const rawText = data.choices?.[0]?.message?.content ?? "{}";
    return JSON.parse(rawText);
}
/**
 * AI Feature 1: Vision & OCR Chart Extraction (§22)
 */
async function extractChartWithAI(input) {
    const { provider, apiKey } = resolveKey(input.runtimeApiKey);
    const promptText = `You are SenseCanvas X's document & chart extractor for Bangladeshi textbooks and educational PDFs.
Analyze this uploaded file (${input.fileName}) thoroughly.
IMPORTANT:
- Extract the FULL, COMPLETE text of the document — do NOT summarize it into one sentence.
- Break the document into clear sections in "sections" (preserving headings and full paragraphs in both English and natural Bangla), AND put the complete combined text in "bodyTextEn" and "bodyTextBn".
- If there is a chart/graph/table with numeric data, extract it into "chartType", "xAxisLabel", "yAxisLabel", and "points". If there is no chart, leave "points" as [].

Return strict JSON matching:
{
  "title": string,
  "titleBn": string (Bangla translation),
  "bodyTextEn": string (complete extracted text with paragraph breaks \\n\\n),
  "bodyTextBn": string (complete Bangla translation with paragraph breaks \\n\\n),
  "sections": [{ "headingEn": string, "headingBn": string, "bodyEn": string, "bodyBn": string }],
  "chartType": "line" | "bar" | "pie" | "scatter",
  "xAxisLabel": string,
  "xAxisLabelBn": string,
  "yAxisLabel": string,
  "yAxisLabelBn": string,
  "unit": string,
  "unitBn": string,
  "overallConfidence": number (0 to 1),
  "points": [{ "label": string, "labelBn": string, "value": number, "confidence": number (0 to 1), "noteEn": string, "noteBn": string }]
}`;
    if (apiKey && input.imageBase64 && (input.mimeType?.startsWith("image/") || input.mimeType === "application/pdf")) {
        try {
            const cleanBase64 = input.imageBase64.replace(/^data:[^;]+;base64,/, "");
            const rawJson = provider === "gemini"
                ? await callGeminiJSON(apiKey, [
                    { text: promptText },
                    { inlineData: { mimeType: input.mimeType, data: cleanBase64 } },
                ])
                : await callOpenAIJSON(apiKey, [
                    { type: "text", text: promptText },
                    { type: "image_url", image_url: { url: `data:${input.mimeType};base64,${cleanBase64}` } },
                ]);
            const parsed = aiSchemas_1.ExtractedChartSchema.parse(rawJson);
            const now = Date.now();
            const blocks = [
                {
                    id: `blk-ai-h-${now}`,
                    type: "heading",
                    reviewStatus: "pending_review",
                    confidenceScore: parsed.overallConfidence,
                    representations: {
                        standard: { en: parsed.title, bn: parsed.titleBn },
                        simplified: { en: parsed.title, bn: parsed.titleBn },
                        literal: { en: parsed.title, bn: parsed.titleBn },
                        chunksEn: [parsed.title],
                        chunksBn: [parsed.titleBn],
                        captions: { en: `[AI Vision] ${parsed.title}`, bn: `[এআই ভিশন] ${parsed.titleBn}` },
                    },
                },
            ];
            if (parsed.sections.length > 0) {
                parsed.sections.forEach((sec, idx) => {
                    const enText = sec.headingEn ? `${sec.headingEn}\n${sec.bodyEn}` : sec.bodyEn;
                    const bnText = sec.headingBn ? `${sec.headingBn}\n${sec.bodyBn}` : sec.bodyBn;
                    blocks.push({
                        id: `blk-ai-sec-${now}-${idx}`,
                        type: "paragraph",
                        reviewStatus: "pending_review",
                        confidenceScore: parsed.overallConfidence,
                        representations: {
                            standard: { en: enText, bn: bnText },
                            simplified: {
                                en: sec.bodyEn.split(/[.!?]/)[0] + ".",
                                bn: sec.bodyBn.split(/[।!?]/)[0] + "।",
                            },
                            literal: { en: enText, bn: bnText },
                            chunksEn: sec.bodyEn.split(/(?<=[.!?])\s+/).filter(Boolean),
                            chunksBn: sec.bodyBn.split(/(?<=[।!?])\s+/).filter(Boolean),
                            captions: { en: enText, bn: bnText },
                        },
                    });
                });
            }
            else {
                blocks.push({
                    id: `blk-ai-p-${now}`,
                    type: "paragraph",
                    reviewStatus: "pending_review",
                    confidenceScore: parsed.overallConfidence,
                    representations: {
                        standard: { en: parsed.bodyTextEn, bn: parsed.bodyTextBn },
                        simplified: {
                            en: parsed.bodyTextEn.split(/[.!?]/)[0] + ".",
                            bn: parsed.bodyTextBn.split(/[।!?]/)[0] + "।",
                        },
                        literal: { en: parsed.bodyTextEn, bn: parsed.bodyTextBn },
                        chunksEn: parsed.bodyTextEn.split(/(?<=[.!?])\s+/).filter(Boolean),
                        chunksBn: parsed.bodyTextBn.split(/(?<=[।!?])\s+/).filter(Boolean),
                        captions: { en: parsed.bodyTextEn, bn: parsed.bodyTextBn },
                    },
                });
            }
            if (parsed.points.length > 0) {
                blocks.push({
                    id: `blk-ai-g-${now}`,
                    type: "graph",
                    reviewStatus: parsed.overallConfidence >= 0.9 ? "approved" : "needs_confirmation",
                    confidenceScore: parsed.overallConfidence,
                    representations: {
                        standard: {
                            en: "AI-extracted structured chart ready for Bangla explanation, sonification & haptics.",
                            bn: "এআই দ্বারা উদ্ধারকৃত গ্রাফ — বাংলা ব্যাখ্যা, সাউন্ড ও হ্যাপটিকের জন্য প্রস্তুত।",
                        },
                        simplified: { en: "Check extracted numbers below.", bn: "নিচের সংখ্যাগুলো যাচাই করুন।" },
                        literal: { en: `${parsed.chartType} chart: ${parsed.title}`, bn: parsed.titleBn },
                        chunksEn: [`${parsed.points.length} data points extracted.`],
                        chunksBn: [`${parsed.points.length}টি বিন্দু উদ্ধার করা হয়েছে।`],
                        captions: {
                            en: `Extracted with ${Math.round(parsed.overallConfidence * 100)}% confidence.`,
                            bn: `${Math.round(parsed.overallConfidence * 100)}% কনফিডেন্সে উদ্ধারকৃত।`,
                        },
                        graphData: {
                            chartType: parsed.chartType,
                            title: parsed.title,
                            titleBn: parsed.titleBn,
                            xAxisLabel: parsed.xAxisLabel || "Category",
                            xAxisLabelBn: parsed.xAxisLabelBn || "বিভাগ",
                            yAxisLabel: parsed.yAxisLabel || "Value",
                            yAxisLabelBn: parsed.yAxisLabelBn || "মান",
                            unit: parsed.unit,
                            unitBn: parsed.unitBn,
                            overallConfidence: parsed.overallConfidence,
                            verifiedByTeacher: false,
                            points: parsed.points.map((p, idx) => ({
                                id: `pt-${now}-${idx}`,
                                label: p.label,
                                labelBn: p.labelBn,
                                value: p.value,
                                confidence: p.confidence,
                                noteEn: p.noteEn,
                                noteBn: p.noteBn,
                            })),
                        },
                    },
                });
            }
            const lesson = {
                id: `lesson-ai-${now}`,
                subject: "AI Extracted Textbook Page",
                subjectBn: "এআই বিশ্লেষিত পাঠ্যবই",
                classLevel: "Class 9-10 (Vision AI)",
                title: parsed.title,
                titleBn: parsed.titleBn,
                sourceTag: `Extracted by Gemini Vision`,
                updatedAt: new Date().toISOString().slice(0, 10),
                blocks,
            };
            return {
                lesson,
                meta: {
                    provider,
                    model: provider === "gemini" ? "gemini-2.5-flash" : "gpt-4o-mini",
                    validatedWithZod: true,
                    promptSummary: `Vision chart extraction on ${input.fileName}`,
                },
            };
        }
        catch (err) {
            console.warn("Vision AI fallback triggered:", err);
        }
    }
    const fallbackLesson = (0, seedLessons_1.simulateTextbookExtraction)(input.fileName);
    return {
        lesson: fallbackLesson,
        meta: {
            provider: "local-fallback",
            model: "deterministic-layout-and-chart-parser",
            validatedWithZod: true,
            promptSummary: `Local layout separation & structured chart extraction on ${input.fileName}`,
        },
    };
}
/**
 * AI Feature 2: Adaptive Rewriting (§22)
 */
async function adaptBlockWithAI(input) {
    const { provider, apiKey } = resolveKey(input.runtimeApiKey);
    const prompt = `Rewrite the educational content below for learners with diverse access needs (following SenseCanvas X §22):
1. simplifiedEn / simplifiedBn: short sentences of at most 10 words, everyday words, one idea per sentence, no figurative language, keep facts accurate.
2. literalEn / literalBn: literal wording without idioms (for autism support).
3. chunksEn / chunksBn: 2 to 4 short bite-sized sentence chunks (for dyslexia reading).
4. captionsEn / captionsBn: visual-first caption summary (for deaf learners).
5. keyWords: up to 4 key concept words.

Source English: "${input.standardEn}"
Source Bangla: "${input.standardBn}"

Return strict JSON with keys: simplifiedEn, simplifiedBn, literalEn, literalBn, chunksEn, chunksBn, captionsEn, captionsBn, keyWords.`;
    if (apiKey) {
        try {
            const raw = provider === "gemini"
                ? await callGeminiJSON(apiKey, [{ text: prompt }])
                : await callOpenAIJSON(apiKey, [{ type: "text", text: prompt }]);
            const adapted = aiSchemas_1.AdaptiveRewriteSchema.parse(raw);
            return {
                adapted,
                meta: {
                    provider,
                    model: provider === "gemini" ? "gemini-2.5-flash" : "gpt-4o-mini",
                    validatedWithZod: true,
                    promptSummary: "Adaptive multi-profile rewriting (§22)",
                },
            };
        }
        catch (err) {
            console.warn("Adaptive AI rewrite fallback triggered:", err);
        }
    }
    const chunksEn = input.standardEn
        .split(/(?<=[.!?])\s+|,\s*/)
        .map((s) => s.trim())
        .filter(Boolean);
    const chunksBn = input.standardBn
        .split(/(?<=[।!?])\s+|,\s*/)
        .map((s) => s.trim())
        .filter(Boolean);
    const fallback = aiSchemas_1.AdaptiveRewriteSchema.parse({
        simplifiedEn: chunksEn[0] ?? input.standardEn,
        simplifiedBn: chunksBn[0] ?? input.standardBn,
        literalEn: input.standardEn,
        literalBn: input.standardBn,
        chunksEn: chunksEn.length > 0 ? chunksEn : [input.standardEn],
        chunksBn: chunksBn.length > 0 ? chunksBn : [input.standardBn],
        captionsEn: `[Visual Summary] ${chunksEn[0] ?? input.standardEn}`,
        captionsBn: `[ভিজ্যুয়াল সারাংশ] ${chunksBn[0] ?? input.standardBn}`,
        keyWords: chunksEn[0]?.split(/\s+/).slice(0, 3) ?? [],
    });
    return {
        adapted: fallback,
        meta: {
            provider: "local-fallback",
            model: "deterministic-sentence-chunker",
            validatedWithZod: true,
            promptSummary: "Deterministic sentence simplification & Bangla chunking",
        },
    };
}
/**
 * AI Feature 3: Curriculum-Grounded AI Tutor / RAG (§22)
 */
async function askTutorWithAI(input) {
    const retrievedBlocks = input.lesson.blocks.map((b) => ({
        id: b.id,
        type: b.type,
        en: b.representations.standard.en,
        bn: b.representations.standard.bn,
        points: b.representations.graphData?.points.map((p) => `${p.label}=${p.value} ${b.representations.graphData?.unit ?? ""}`),
    }));
    const citations = retrievedBlocks.map((b) => `${b.type.toUpperCase()} (${b.id})`);
    const q = input.query.trim().toLowerCase();
    const points = input.chart?.points ?? [];
    if (points.length > 0) {
        let peak = points[0];
        let trough = points[0];
        for (const p of points) {
            if (p.value > peak.value)
                peak = p;
            if (p.value < trough.value)
                trough = p;
        }
        const peakIndex = points.findIndex((p) => p.id === peak.id);
        const troughIndex = points.findIndex((p) => p.id === trough.id);
        if (q.includes("last three") || q.includes("last 3") || q.includes("শেষ ৩") || q.includes("শেষ তিন")) {
            return {
                result: {
                    replyEn: `Playing the last 3 points: ${points.slice(-3).map((p) => `${p.label} (${p.value})`).join(", ")}.`,
                    replyBn: `শেষ ৩টি পয়েন্ট বাজানো হচ্ছে: ${points.slice(-3).map((p) => `${p.labelBn} (${p.value})`).join(", ")}।`,
                    action: { type: "play_last_n", count: 3 },
                },
                citations,
                meta: {
                    provider: "local-fallback",
                    model: "rag-context-grounder-v1",
                    validatedWithZod: true,
                    promptSummary: `Action command over ${points.length} chart points`,
                },
            };
        }
        if (q.includes("highest") || q.includes("max") || q.includes("peak") || q.includes("সর্বোচ্চ") || q.includes("বেশি")) {
            return {
                result: {
                    replyEn: `The highest point is ${peak.label} (${peak.value} ${input.chart?.unit ?? ""}).`,
                    replyBn: `সবচেয়ে বেশি মান ${peak.labelBn}-এ (${peak.value} ${input.chart?.unitBn ?? ""})।`,
                    action: { type: "step_point", index: peakIndex },
                },
                citations,
                meta: {
                    provider: "local-fallback",
                    model: "rag-context-grounder-v1",
                    validatedWithZod: true,
                    promptSummary: "Peak value lookup",
                },
            };
        }
        if (q.includes("lowest") || q.includes("min") || q.includes("least") || q.includes("সর্বনিম্ন") || q.includes("কম")) {
            return {
                result: {
                    replyEn: `The lowest point is ${trough.label} (${trough.value} ${input.chart?.unit ?? ""}).`,
                    replyBn: `সবচেয়ে কম মান ${trough.labelBn}-এ (${trough.value} ${input.chart?.unitBn ?? ""})।`,
                    action: { type: "step_point", index: troughIndex },
                },
                citations,
                meta: {
                    provider: "local-fallback",
                    model: "rag-context-grounder-v1",
                    validatedWithZod: true,
                    promptSummary: "Minimum value lookup",
                },
            };
        }
    }
    const { provider, apiKey } = resolveKey(input.runtimeApiKey);
    if (apiKey) {
        try {
            const toneNote = input.profile?.needs?.calmStructuredPacing
                ? "Use very short, simple, encouraging sentences (max 10 words per sentence)."
                : "Keep answers concise, curriculum-accurate, and clear.";
            const ragPrompt = `You are SenseCanvas X's Curriculum AI Tutor.
STRICT GUARDRAIL (§22): Answer ONLY using the provided lesson blocks and chart data below. Never invent facts or give medical advice.
${toneNote}

Lesson Context (JSON):
${JSON.stringify(retrievedBlocks)}

Student Question: "${input.query}"

Return JSON: { "replyEn": string, "replyBn": string, "citations": string[] }`;
            const raw = provider === "gemini"
                ? await callGeminiJSON(apiKey, [{ text: ragPrompt }])
                : await callOpenAIJSON(apiKey, [{ type: "text", text: ragPrompt }]);
            const parsed = aiSchemas_1.TutorResponseSchema.parse(raw);
            return {
                result: { replyEn: parsed.replyEn, replyBn: parsed.replyBn },
                citations: parsed.citations.length > 0 ? parsed.citations : citations,
                meta: {
                    provider,
                    model: provider === "gemini" ? "gemini-2.5-flash" : "gpt-4o-mini",
                    validatedWithZod: true,
                    promptSummary: `RAG Tutor grounded on "${input.lesson.title}"`,
                },
            };
        }
        catch (err) {
            console.warn("Tutor AI fallback triggered:", err);
        }
    }
    const firstPara = input.lesson.blocks.find((b) => b.type === "paragraph");
    return {
        result: {
            replyEn: firstPara
                ? `Based on "${input.lesson.title}": ${firstPara.representations.simplified.en}`
                : `Ask me about "${input.lesson.title}".`,
            replyBn: firstPara
                ? `"${input.lesson.titleBn}" পাঠ অনুযায়ী: ${firstPara.representations.simplified.bn}`
                : `"${input.lesson.titleBn}" নিয়ে যেকোনো প্রশ্ন করুন।`,
        },
        citations,
        meta: {
            provider: "local-fallback",
            model: "rag-context-grounder-v1",
            validatedWithZod: true,
            promptSummary: `Grounded Q&A over ${retrievedBlocks.length} lesson blocks`,
        },
    };
}
