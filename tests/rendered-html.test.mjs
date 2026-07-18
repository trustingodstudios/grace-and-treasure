import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("server-renders the Grace & Treasure mailing-list experience", async () => {
  const html = await readFile(new URL("../.next/server/app/index.html", import.meta.url), "utf8");
  assert.match(html, /Grace &amp; Treasure/);
  assert.match(html, /Stay close/);
  assert.match(html, /First name/);
  assert.match(html, /Email address/);
  assert.match(html, /Join the list/);
  assert.match(html, /never sell or share the list/i);
  assert.doesNotMatch(html, /Codex is working|react-loading-skeleton|codex-preview/i);
});
