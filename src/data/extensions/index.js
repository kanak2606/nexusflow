import { conn69ItemConnector, conn69ItemIntegration } from "./items/conn-desktop-notify.js";
import { conn68ItemConnector, conn68ItemIntegration } from "./items/conn-local-file-sync.js";
import { conn67ItemConnector, conn67ItemIntegration } from "./items/conn-grafana-annot.js";
import { conn66ItemConnector, conn66ItemIntegration } from "./items/conn-sentry-triage.js";
import { conn65ItemConnector, conn65ItemIntegration } from "./items/conn-zendesk-reply.js";
import { conn64ItemConnector, conn64ItemIntegration } from "./items/conn-asana-task.js";
import { conn63ItemConnector, conn63ItemIntegration } from "./items/conn-trello-card.js";
import { conn62ItemConnector, conn62ItemIntegration } from "./items/conn-substack-note.js";
import { conn61ItemConnector, conn61ItemIntegration } from "./items/conn-medium-story.js";
import { conn60ItemConnector, conn60ItemIntegration } from "./items/conn-reddit-post.js";
import { conn59ItemConnector, conn59ItemIntegration } from "./items/conn-x-thread-post.js";
import { conn58ItemConnector, conn58ItemIntegration } from "./items/conn-newsletter-gen.js";
import { conn57ItemConnector, conn57ItemIntegration } from "./items/conn-podcast-notes.js";
import { conn56ItemConnector, conn56ItemIntegration } from "./items/conn-email-html.js";
import { conn55ItemConnector, conn55ItemIntegration } from "./items/conn-webhook-retry.js";
import { conn54ItemConnector, conn54ItemIntegration } from "./items/conn-webhook-hmac.js";
import { conn53ItemConnector, conn53ItemIntegration } from "./items/conn-redis-cache-key.js";
import { conn52ItemConnector, conn52ItemIntegration } from "./items/conn-pg-query-plan.js";
import { conn51ItemConnector, conn51ItemIntegration } from "./items/conn-s3-manifest.js";
import { conn50ItemConnector, conn50ItemIntegration } from "./items/conn-cf-kv-sync.js";
import { conn49ItemConnector, conn49ItemIntegration } from "./items/conn-vercel-deploy.js";
import { conn48ItemConnector, conn48ItemIntegration } from "./items/conn-figma-tokens.js";
import { conn47ItemConnector, conn47ItemIntegration } from "./items/conn-shopify-desc.js";
import { conn46ItemConnector, conn46ItemIntegration } from "./items/conn-whatsapp-tpl.js";
import { conn45ItemConnector, conn45ItemIntegration } from "./items/conn-telegram-bot.js";
import { conn44ItemConnector, conn44ItemIntegration } from "./items/conn-rss-digest.js";
import { conn43ItemConnector, conn43ItemIntegration } from "./items/conn-stripe-summary.js";
import { conn42ItemConnector, conn42ItemIntegration } from "./items/conn-hubspot-contact.js";
import { conn41ItemConnector, conn41ItemIntegration } from "./items/conn-airtable-record.js";
import { conn40ItemConnector, conn40ItemIntegration } from "./items/conn-jira-ticket.js";
import { conn39ItemConnector, conn39ItemIntegration } from "./items/conn-linear-issue.js";
import { conn38ItemConnector, conn38ItemIntegration } from "./items/conn-notion-db-row.js";
import { conn37ItemConnector, conn37ItemIntegration } from "./items/conn-notion-blocks.js";
import { conn36ItemConnector, conn36ItemIntegration } from "./items/conn-discord-embed.js";
import { conn35ItemConnector, conn35ItemIntegration } from "./items/conn-slack-standup.js";
import { conn34ItemConnector, conn34ItemIntegration } from "./items/conn-slack-blocks.js";
import { conn33ItemConnector, conn33ItemIntegration } from "./items/conn-gh-branch-namer.js";
import { conn32ItemConnector, conn32ItemIntegration } from "./items/conn-gh-action-dispatch.js";
import { conn31ItemConnector, conn31ItemIntegration } from "./items/conn-gh-release-gen.js";
import { conn30ItemConnector, conn30ItemIntegration } from "./items/conn-gh-pr-comment.js";
import { conn29ItemConnector, conn29ItemIntegration } from "./items/conn-gh-issue-create.js";
import { conn28ItemConnector, conn28ItemIntegration } from "./items/conn-gw-quota-guard.js";
import { conn27ItemConnector, conn27ItemIntegration } from "./items/conn-gc-focus-block.js";
import { conn26ItemConnector, conn26ItemIntegration } from "./items/conn-gc-event-prep.js";
import { conn25ItemConnector, conn25ItemIntegration } from "./items/conn-gv-folder-org.js";
import { conn24ItemConnector, conn24ItemIntegration } from "./items/conn-gd-meeting-doc.js";
import { conn23ItemConnector, conn23ItemIntegration } from "./items/conn-gd-outline.js";
import { conn22ItemConnector, conn22ItemIntegration } from "./items/conn-gs-formula-gen.js";
import { conn21ItemConnector, conn21ItemIntegration } from "./items/conn-gs-batch-upsert.js";
import { conn20ItemConnector, conn20ItemIntegration } from "./items/conn-gm-auto-label.js";
import { conn19ItemConnector, conn19ItemIntegration } from "./items/conn-gm-thread-sum.js";
import { conn18ItemConnector, conn18ItemIntegration } from "./items/conn-ig-bio-utm.js";
import { conn17ItemConnector, conn17ItemIntegration } from "./items/conn-ig-audio-cue.js";
import { conn16ItemConnector, conn16ItemIntegration } from "./items/conn-ig-carousel-split.js";
import { conn15ItemConnector, conn15ItemIntegration } from "./items/conn-ig-story-poll.js";
import { conn14ItemConnector, conn14ItemIntegration } from "./items/conn-ig-reel-cover.js";
import { conn13ItemConnector, conn13ItemIntegration } from "./items/conn-li-bio-sync.js";
import { conn12ItemConnector, conn12ItemIntegration } from "./items/conn-li-digest.js";
import { conn11ItemConnector, conn11ItemIntegration } from "./items/conn-li-comment-cta.js";
import { conn10ItemConnector, conn10ItemIntegration } from "./items/conn-li-hashtags.js";
import { conn9ItemConnector, conn9ItemIntegration } from "./items/conn-li-hook-check.js";
import { conn8ItemConnector, conn8ItemIntegration } from "./items/conn-li-carousel.js";
import { conn7ItemConnector, conn7ItemIntegration } from "./items/conn-yt-slot-picker.js";
import { conn6ItemConnector, conn6ItemIntegration } from "./items/conn-yt-captions-srt.js";
import { conn5ItemConnector, conn5ItemIntegration } from "./items/conn-yt-playlist.js";
import { conn4ItemConnector, conn4ItemIntegration } from "./items/conn-yt-community.js";
import { conn3ItemConnector, conn3ItemIntegration } from "./items/conn-yt-ab-title.js";
import { conn2ItemConnector, conn2ItemIntegration } from "./items/conn-yt-tag-scorer.js";
import { conn1ItemConnector, conn1ItemIntegration } from "./items/conn-yt-chapters.js";
import { conn0ItemConnector, conn0ItemIntegration } from "./items/conn-yt-shorts-hook.js";
import { formatCardNode } from "./items/proc-summary-card.js";
import { checkLatencyNode } from "./items/proc-latency-budget.js";
import { sortQueueNode } from "./items/proc-queue-prioritizer.js";
import { hashPayloadNode } from "./items/proc-hash-digest.js";
import { prependFrontmatterNode } from "./items/proc-doc-frontmatter.js";
import { buildVariantsNode } from "./items/proc-ab-variant.js";
import { cleanTranscriptNode } from "./items/proc-transcript-clean.js";
import { linkTermsNode } from "./items/proc-glossary-linker.js";
import { redactPiiNode } from "./items/proc-pii-redactor.js";
import { computeJitterNode } from "./items/proc-cron-jitter.js";
import { summarizeDiffSizeNode } from "./items/proc-diff-stat.js";
import { flattenObjectNode } from "./items/proc-json-flattener.js";
import { extractCodeNode } from "./items/proc-code-fence-strip.js";
import { buildOutlineNode } from "./items/proc-outline-builder.js";
import { extractFaqNode } from "./items/proc-faq-extractor.js";
import { formatAlertNode } from "./items/proc-alert-formatter.js";
import { normalizeScoreNode } from "./items/proc-score-normalizer.js";
import { chunkBatchNode } from "./items/proc-batch-chunker.js";
import { evalConditionNode } from "./items/proc-branch-condition.js";
import { tagTopicNode } from "./items/proc-topic-tagger.js";
import { compressPromptNode } from "./items/proc-prompt-compressor.js";
import { lintPayloadNode } from "./items/proc-api-payload-lint.js";
import { buildChecklistNode } from "./items/proc-checklist-builder.js";
import { formatDeltaNode } from "./items/proc-kpi-formatter.js";
import { resolveWindowNode } from "./items/proc-date-window.js";
import { classifyFailureNode } from "./items/proc-retry-classifier.js";
import { mergeBlocksNode } from "./items/proc-template-merger.js";
import { countStatsNode } from "./items/proc-word-counter.js";
import { stripHtmlTagsNode } from "./items/proc-html-stripper.js";
import { normalizeUrlNode } from "./items/proc-url-normalizer.js";
import { maskSecretsNode } from "./items/proc-env-sanitizer.js";
import { buildChangelogNode } from "./items/proc-changelog-diff.js";
import { splitThreadNode } from "./items/proc-thread-splitter.js";
import { buildCtasNode } from "./items/proc-cta-generator.js";
import { estimateSpeechNode } from "./items/proc-reading-time.js";
import { rankItemsNode } from "./items/proc-priority-ranker.js";
import { dedupeItemsNode } from "./items/proc-dedupe-list.js";
import { mapKeyValuesNode } from "./items/proc-kv-mapper.js";
import { parseCsvNode } from "./items/proc-csv-parser.js";
import { makeSlugNode } from "./items/proc-slug-generator.js";
import { cleanHashtagsNode } from "./items/proc-hashtag-cleaner.js";
import { scoreHeadlineNode } from "./items/proc-headline-scorer.js";
import { validateShapeNode } from "./items/proc-schema-validator.js";
import { routeFallbackNode } from "./items/proc-fallback-router.js";
import { injectExamplesNode } from "./items/proc-few-shot-injector.js";
import { buildPersonaNode } from "./items/proc-persona-builder.js";
import { formatCitationsNode } from "./items/proc-citation-formatter.js";
import { sanitizeTextNode } from "./items/proc-output-sanitizer.js";
import { chunkTextNode } from "./items/proc-chunk-splitter.js";
import { estimateTokensNode } from "./items/proc-token-budget.js";
import { verifyClaimsNode } from "./items/proc-fact-guard.js";
import { adaptToneNode } from "./items/proc-tone-rewriter.js";
import { compileReleaseNode } from "./items/proc-release-notes.js";
import { buildPrBodyNode } from "./items/proc-pr-description.js";
import { analyzeErrorNode } from "./items/proc-root-cause.js";
import { findFreeSlotNode } from "./items/proc-slot-finder.js";
import { classifyEmailNode } from "./items/proc-email-triage.js";
import { extractActionsNode } from "./items/proc-meeting-actions.js";
import { clusterKeywordsNode } from "./items/proc-seo-keywords.js";
import { repurposeTextNode } from "./items/proc-repurposer.js";
import { matchRegexNode } from "./items/proc-regex-matcher.js";
import { checkSqlNode } from "./items/proc-sql-guard.js";
import { draftCommitNode } from "./items/proc-commit-drafter.js";
import { inspectDiffNode } from "./items/proc-diff-reviewer.js";
import { buildTableNode } from "./items/proc-markdown-table.js";
import { extractEntitiesNode } from "./items/proc-entity-extractor.js";
import { summarizeBulletsNode } from "./items/proc-bullet-summarizer.js";
import { reviewDraftNode } from "./items/proc-critic-reviewer.js";
import { planStepsNode } from "./items/proc-cot-planner.js";
import { extractJsonNode } from "./items/proc-json-extractor.js";
export const EXTRA_CONNECTORS = [];
export const EXTRA_INTEGRATIONS = [];
export const EXTRA_TEMPLATES = {};
export const EXTRA_INTEGRATION_MAP = {
  "conn-desktop-notify": "conn-desktop-notify",
  "conn-local-file-sync": "conn-local-file-sync",
  "conn-grafana-annot": "conn-grafana-annot",
  "conn-sentry-triage": "conn-sentry-triage",
  "conn-zendesk-reply": "conn-zendesk-reply",
  "conn-asana-task": "conn-asana-task",
  "conn-trello-card": "conn-trello-card",
  "conn-substack-note": "conn-substack-note",
  "conn-medium-story": "conn-medium-story",
  "conn-reddit-post": "conn-reddit-post",
  "conn-x-thread-post": "conn-x-thread-post",
  "conn-newsletter-gen": "conn-newsletter-gen",
  "conn-podcast-notes": "conn-podcast-notes",
  "conn-email-html": "conn-email-html",
  "conn-webhook-retry": "conn-webhook-retry",
  "conn-webhook-hmac": "conn-webhook-hmac",
  "conn-redis-cache-key": "conn-redis-cache-key",
  "conn-pg-query-plan": "conn-pg-query-plan",
  "conn-s3-manifest": "conn-s3-manifest",
  "conn-cf-kv-sync": "conn-cf-kv-sync",
  "conn-vercel-deploy": "conn-vercel-deploy",
  "conn-figma-tokens": "conn-figma-tokens",
  "conn-shopify-desc": "conn-shopify-desc",
  "conn-whatsapp-tpl": "conn-whatsapp-tpl",
  "conn-telegram-bot": "conn-telegram-bot",
  "conn-rss-digest": "conn-rss-digest",
  "conn-stripe-summary": "conn-stripe-summary",
  "conn-hubspot-contact": "conn-hubspot-contact",
  "conn-airtable-record": "conn-airtable-record",
  "conn-jira-ticket": "conn-jira-ticket",
  "conn-linear-issue": "conn-linear-issue",
  "conn-notion-db-row": "conn-notion-db-row",
  "conn-notion-blocks": "conn-notion-blocks",
  "conn-discord-embed": "conn-discord-embed",
  "conn-slack-standup": "conn-slack-standup",
  "conn-slack-blocks": "conn-slack-blocks",
  "conn-gh-branch-namer": "conn-gh-branch-namer",
  "conn-gh-action-dispatch": "conn-gh-action-dispatch",
  "conn-gh-release-gen": "conn-gh-release-gen",
  "conn-gh-pr-comment": "conn-gh-pr-comment",
  "conn-gh-issue-create": "conn-gh-issue-create",
  "conn-gw-quota-guard": "conn-gw-quota-guard",
  "conn-gc-focus-block": "conn-gc-focus-block",
  "conn-gc-event-prep": "conn-gc-event-prep",
  "conn-gv-folder-org": "conn-gv-folder-org",
  "conn-gd-meeting-doc": "conn-gd-meeting-doc",
  "conn-gd-outline": "conn-gd-outline",
  "conn-gs-formula-gen": "conn-gs-formula-gen",
  "conn-gs-batch-upsert": "conn-gs-batch-upsert",
  "conn-gm-auto-label": "conn-gm-auto-label",
  "conn-gm-thread-sum": "conn-gm-thread-sum",
  "conn-ig-bio-utm": "conn-ig-bio-utm",
  "conn-ig-audio-cue": "conn-ig-audio-cue",
  "conn-ig-carousel-split": "conn-ig-carousel-split",
  "conn-ig-story-poll": "conn-ig-story-poll",
  "conn-ig-reel-cover": "conn-ig-reel-cover",
  "conn-li-bio-sync": "conn-li-bio-sync",
  "conn-li-digest": "conn-li-digest",
  "conn-li-comment-cta": "conn-li-comment-cta",
  "conn-li-hashtags": "conn-li-hashtags",
  "conn-li-hook-check": "conn-li-hook-check",
  "conn-li-carousel": "conn-li-carousel",
  "conn-yt-slot-picker": "conn-yt-slot-picker",
  "conn-yt-captions-srt": "conn-yt-captions-srt",
  "conn-yt-playlist": "conn-yt-playlist",
  "conn-yt-community": "conn-yt-community",
  "conn-yt-ab-title": "conn-yt-ab-title",
  "conn-yt-tag-scorer": "conn-yt-tag-scorer",
  "conn-yt-chapters": "conn-yt-chapters",
  "conn-yt-shorts-hook": "conn-yt-shorts-hook",};
