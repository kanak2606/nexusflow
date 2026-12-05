import test from "node:test";
import assert from "node:assert/strict";
import { createAppServer } from "../server.js";

test("POST /api/control/computer/evaluate blocks destructive actions", async () => {
  const srv = createAppServer();
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const port = srv.address().port;
  try {
    const blocked = await (await fetch(`http://127.0.0.1:${port}/api/control/computer/evaluate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ actionType: "format_disk" })
    })).json();
    assert.equal(blocked.allowed, false);
  } finally {
    await new Promise((r) => srv.close(r));
  }
});
