import { getArticles } from "./articles";

/** Homepage strip — queries that already get impressions in Search Console. */
export const HOMEPAGE_GUIDE_SLUGS = [
  "best-chinese-llm-2026",
  "glm-4-selection-guide-2026",
  "china-llm-coding-assistant-2026",
  "deepseek-v4-selection-guide-2026",
  "china-llm-context-window-2026",
  "top-chinese-ai-models-2026",
] as const;

/** Second click from the pages Google already shows. */
const NEXT_BY_SLUG: Record<string, readonly string[]> = {
  "best-chinese-llm-2026": [
    "china-llm-coding-assistant-2026",
    "deepseek-v4-selection-guide-2026",
    "glm-4-selection-guide-2026",
    "top-chinese-ai-models-2026",
  ],
  "china-llm-coding-assistant-2026": [
    "deepseek-v4-selection-guide-2026",
    "best-chinese-llm-2026",
    "glm-4-selection-guide-2026",
  ],
  "deepseek-v4-selection-guide-2026": [
    "china-llm-coding-assistant-2026",
    "best-chinese-llm-2026",
    "deepseek-api-overseas-quickstart-2026",
  ],
  "glm-4-selection-guide-2026": [
    "china-llm-context-window-2026",
    "best-chinese-llm-2026",
    "glm-api-overseas-quickstart-2026",
  ],
  "china-llm-context-window-2026": [
    "glm-4-selection-guide-2026",
    "deepseek-v4-selection-guide-2026",
    "best-chinese-llm-2026",
  ],
};

export const MATCH_PAGE_GUIDE_SLUGS = [
  "best-chinese-llm-2026",
  "glm-4-selection-guide-2026",
  "top-chinese-ai-models-2026",
  "kimi-vs-glm-selection-guide-2026",
] as const;

/** Hub pages that should receive internal links from other articles. */
const RELATED_PRIORITY_SLUGS = [
  "best-chinese-llm-2026",
  "china-llm-coding-assistant-2026",
  "deepseek-v4-selection-guide-2026",
  "glm-4-selection-guide-2026",
  "china-llm-context-window-2026",
  "top-chinese-ai-models-2026",
] as const;

const RELATED_GUIDE_POOL = [
  ...RELATED_PRIORITY_SLUGS,
  "chinese-llms-global-guide-2026",
  "china-llm-agent-tool-calling-2026",
  "kimi-vs-glm-selection-guide-2026",
  "china-llm-compliance-overseas-2026",
  "deepseek-api-overseas-quickstart-2026",
  "chinese-llm-self-hosting-guide-2026",
  "china-llm-vs-chatgpt-2026",
  "qwen-api-overseas-quickstart-2026",
  "china-llm-coding-assistant-2026",
  "glm-api-overseas-quickstart-2026",
  "kimi-api-overseas-quickstart-2026",
  "china-llm-openai-compatible-sdk-2026",
  "china-llm-latency-failover-2026",
  "china-llm-vs-claude-2026",
  "china-llm-benchmarks-guide-2026",
  "china-llm-multimodal-vision-2026",
  "china-llm-json-structured-output-2026",
  "china-llm-optimization-guide-2026",
  "deepseek-r1-reasoning-guide-2026",
  "china-llm-embedding-rag-setup-2026",
  "china-llm-enterprise-buyers-guide-2026",
  "deepseek-vs-kimi-selection-guide-2026",
  "china-llm-langchain-integration-2026",
  "china-llm-translation-localization-2026",
  "china-llm-startup-mvp-guide-2026",
  "china-llm-fine-tuning-vs-api-2026",
  "qwen-vs-glm-selection-guide-2026",
  "deepseek-vs-glm-selection-guide-2026",
  "china-llm-prompt-engineering-2026",
  "china-llm-vs-gemini-2026",
  "china-llm-customer-support-chatbot-2026",
  "deepseek-vs-qwen-selection-guide",
  "china-llm-rag-selection-guide",
  "what-is-a-chinese-llm-2026",
  "qwen3-selection-guide-2026",
  "deepseek-v4-selection-guide-2026",
  "kimi-k2-selection-guide-2026",
  "china-llm-context-window-2026",
  "china-llm-seo-geo-citation-2026",
  "top-cuda-chinese-llm-2026",
  "hunyuan-hy3-specs-2026",
  "ernie-4-5-turbo-guide-2026",
  "glm-4-7-vs-glm-5-2026",
  "qwen-long-document-guide-2026",
  "chinese-llm-canonical-url-2026",
] as const;

const prioritySet = new Set<string>(RELATED_PRIORITY_SLUGS);

export function getRelatedGuideSlugs(currentSlug: string, limit = 4): string[] {
  const rest = RELATED_GUIDE_POOL.filter(
    (slug) => slug !== currentSlug && !prioritySet.has(slug)
  );
  const priority = RELATED_PRIORITY_SLUGS.filter((slug) => slug !== currentSlug);
  const pinned = NEXT_BY_SLUG[currentSlug] ?? [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const slug of [...pinned, ...priority, ...rest]) {
    if (slug === currentSlug || seen.has(slug)) continue;
    seen.add(slug);
    out.push(slug);
    if (out.length >= limit) break;
  }
  return out;
}

/** Guides that list this model — used on model detail pages. */
export function getGuideSlugsForModel(modelId: string, limit = 3): string[] {
  const related = getArticles()
    .filter((article) => article.relatedModelIds?.includes(modelId))
    .map((article) => article.slug);

  const ranked = [
    ...RELATED_PRIORITY_SLUGS.filter((slug) => related.includes(slug)),
    ...related.filter((slug) => !prioritySet.has(slug)),
  ];

  return Array.from(new Set(ranked)).slice(0, limit);
}
