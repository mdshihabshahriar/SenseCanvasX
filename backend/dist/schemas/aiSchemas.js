"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TutorResponseSchema = exports.AdaptiveRewriteSchema = exports.ExtractedChartSchema = void 0;
const zod_1 = require("zod");
exports.ExtractedChartSchema = zod_1.z.object({
    title: zod_1.z.string().min(1),
    titleBn: zod_1.z.string().min(1),
    bodyTextEn: zod_1.z.string().min(1),
    bodyTextBn: zod_1.z.string().min(1),
    sections: zod_1.z
        .array(zod_1.z.object({
        headingEn: zod_1.z.string().default(""),
        headingBn: zod_1.z.string().default(""),
        bodyEn: zod_1.z.string().min(1),
        bodyBn: zod_1.z.string().min(1),
    }))
        .default([]),
    chartType: zod_1.z.enum(["line", "bar", "pie", "scatter"]).default("bar"),
    xAxisLabel: zod_1.z.string().default(""),
    xAxisLabelBn: zod_1.z.string().default(""),
    yAxisLabel: zod_1.z.string().default(""),
    yAxisLabelBn: zod_1.z.string().default(""),
    unit: zod_1.z.string().default(""),
    unitBn: zod_1.z.string().default(""),
    overallConfidence: zod_1.z.number().min(0).max(1).default(0.9),
    points: zod_1.z
        .array(zod_1.z.object({
        label: zod_1.z.string().min(1),
        labelBn: zod_1.z.string().min(1),
        value: zod_1.z.number(),
        confidence: zod_1.z.number().min(0).max(1).default(0.9),
        noteEn: zod_1.z.string().optional(),
        noteBn: zod_1.z.string().optional(),
    }))
        .default([]),
});
exports.AdaptiveRewriteSchema = zod_1.z.object({
    simplifiedEn: zod_1.z.string().min(1),
    simplifiedBn: zod_1.z.string().min(1),
    literalEn: zod_1.z.string().min(1),
    literalBn: zod_1.z.string().min(1),
    chunksEn: zod_1.z.array(zod_1.z.string().min(1)).min(1),
    chunksBn: zod_1.z.array(zod_1.z.string().min(1)).min(1),
    captionsEn: zod_1.z.string().min(1),
    captionsBn: zod_1.z.string().min(1),
    keyWords: zod_1.z.array(zod_1.z.string()).default([]),
});
exports.TutorResponseSchema = zod_1.z.object({
    replyEn: zod_1.z.string().min(1),
    replyBn: zod_1.z.string().min(1),
    citations: zod_1.z.array(zod_1.z.string()).default([]),
});
