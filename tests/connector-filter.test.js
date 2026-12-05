import test from "node:test";
import assert from "node:assert/strict";
import { filterIntegrations } from "../src/utils/connector-filter.js";
import { INTEGRATIONS } from "../src/data/catalog.js";

test("filterIntegrations filters by group and search text", () => {
  const media = filterIntegrations(INTEGRATIONS, "", "Media");
  assert.ok(media.length >= 2);
  assert.ok(media.every((i) => i.group === "Media"));
});
