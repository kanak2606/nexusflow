import test from "node:test";
import assert from "node:assert/strict";

import { formatLinkedInPost } from "../agent/connectors/linkedin.js";
import { buildYouTubeMetadata } from "../agent/connectors/youtube.js";
import { buildInstagramPost } from "../agent/connectors/instagram.js";
import { buildSheetsAppendRequest, buildGmailDraft } from "../agent/connectors/google-workspace.js";
import { buildCdpEndpoint } from "../agent/control/browser-cdp.js";
import { evaluateDesktopAction } from "../agent/control/computer-use.js";
import { searchSkills } from "../agent/skill-sync.js";

test("social and workspace connectors build valid payloads", () => {
  const li = formatLinkedInPost({ topic: "Agents", takeaways: ["Fast", "Local"], cta: "Try it" });
  assert.ok(li.includes("- Fast") && li.includes("Try it"));

  const yt = buildYouTubeMetadata({ title: "Demo", summary: "Overview", tags: ["ai", "cli"] });
  assert.equal(yt.title, "Demo");
  assert.deepEqual(yt.tags, ["ai", "cli"]);

  const ig = buildInstagramPost({ caption: "Shipped", hashtags: ["ai", "#dev"], mediaType: "reel" });
  assert.equal(ig.mediaType, "reel");
  assert.ok(ig.caption.includes("#ai #dev"));

  const sheet = buildSheetsAppendRequest({ spreadsheetId: "s1", range: "A1:B2", values: [["a", "b"]] });
  assert.equal(sheet.service, "sheets");
  assert.equal(buildGmailDraft({ to: "a@b.com", subject: "Hi", body: "Text" }).service, "gmail");
});

test("control helpers enforce guardrails and build CDP endpoints", () => {
  assert.equal(buildCdpEndpoint(9222), "http://127.0.0.1:9222/json/version");
  assert.equal(evaluateDesktopAction({ type: "click" }).allowed, true);
  assert.equal(evaluateDesktopAction({ type: "format_disk" }).allowed, false);
});

test("searchSkills returns ranked skill matches", () => {
  const results = searchSkills("youtube");
  assert.ok(results.length > 0);
  assert.ok(results.some((s) => s.name.includes("youtube")));
});
