import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const hubs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/hubs" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()),
    badge: z.string(),
    order: z.number(),
    readingTime: z.string(),
    updatedDate: z.string(),
    heroStat: z.object({
      value: z.string(),
      label: z.string(),
    }),
    cliCommand: z.string(),
    keyTakeaways: z.array(z.string()),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
    relatedHubs: z.array(z.string()).default([]),
    relatedCaseStudies: z.array(z.string()).default([]),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/case-studies" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    primaryKeyword: z.string(),
    category: z.string(),
    scenarioLabel: z.string(),
    order: z.number(),
    updatedDate: z.string(),
    stack: z.array(z.string()),
    cloudTarget: z.string(),
    metrics: z.array(
      z.object({
        value: z.string(),
        label: z.string(),
        detail: z.string(),
      }),
    ),
    beforeAfter: z.object({
      beforeLabel: z.string(),
      afterLabel: z.string(),
      rows: z.array(
        z.object({
          dimension: z.string(),
          before: z.string(),
          after: z.string(),
        }),
      ),
    }),
    cliSnippet: z.string(),
    relatedHubs: z.array(z.string()).default([]),
  }),
});

export const collections = { hubs, caseStudies };
