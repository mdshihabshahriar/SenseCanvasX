import { z } from "zod";

export const ExtractedChartSchema = z.object({
  title: z.string().min(1),
  titleBn: z.string().min(1),
  bodyTextEn: z.string().min(1),
  bodyTextBn: z.string().min(1),
  sections: z
    .array(
      z.object({
        headingEn: z.string().default(""),
        headingBn: z.string().default(""),
        bodyEn: z.string().min(1),
        bodyBn: z.string().min(1),
      })
    )
    .default([]),
  chartType: z.enum(["line", "bar", "pie", "scatter"]).default("bar"),
  xAxisLabel: z.string().default(""),
  xAxisLabelBn: z.string().default(""),
  yAxisLabel: z.string().default(""),
  yAxisLabelBn: z.string().default(""),
  unit: z.string().default(""),
  unitBn: z.string().default(""),
  overallConfidence: z.number().min(0).max(1).default(0.9),
  points: z
    .array(
      z.object({
        label: z.string().min(1),
        labelBn: z.string().min(1),
        value: z.number(),
        confidence: z.number().min(0).max(1).default(0.9),
        noteEn: z.string().optional(),
        noteBn: z.string().optional(),
      })
    )
    .default([]),
});

export const AdaptiveRewriteSchema = z.object({
  simplifiedEn: z.string().min(1),
  simplifiedBn: z.string().min(1),
  literalEn: z.string().min(1),
  literalBn: z.string().min(1),
  chunksEn: z.array(z.string().min(1)).min(1),
  chunksBn: z.array(z.string().min(1)).min(1),
  captionsEn: z.string().min(1),
  captionsBn: z.string().min(1),
  keyWords: z.array(z.string()).default([]),
});

export const TutorResponseSchema = z.object({
  replyEn: z.string().min(1),
  replyBn: z.string().min(1),
  citations: z.array(z.string()).default([]),
});
