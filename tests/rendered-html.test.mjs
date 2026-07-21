import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the FeedbackRx Coach landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>FeedbackRx Coach \| Private Product Demo<\/title>/i);
  assert.match(html, /Make feedback easy and clear\./);
  assert.match(html, /See the full feedback loop\./);
  assert.match(html, /Prepare/);
  assert.match(html, /Record/);
  assert.match(html, /Summarize/);
  assert.match(html, /Coach/);
  assert.match(html, /Private feature demo/);
  assert.match(html, /Q&amp;A/);
  assert.match(html, /Webinar dates will appear here/);
});

test("keeps webinar scheduling plug-and-play and accessibility safeguards present", async () => {
  const [walkthrough, sessions, css] = await Promise.all([
    readFile(new URL("../app/walkthrough-demo.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/webinar-sessions.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(sessions, /export const webinarSessions: WebinarSession\[\] = \[\]/);
  assert.match(walkthrough, /role="tablist"/);
  assert.match(walkthrough, /aria-selected/);
  assert.match(walkthrough, /<select/);
  assert.match(walkthrough, /webinarSessions\.map/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
