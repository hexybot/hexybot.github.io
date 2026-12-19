import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const read = (name) => readFileSync(new URL("../docs/" + name, import.meta.url), "utf8");

test("every local navigation target and asset is deployed with Pages", () => {
  for (const file of ["index.html", "404.html", "site.css"]) {
    const page = read(file);
    const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(ids.length, new Set(ids).size, file);
    for (const [, target] of page.matchAll(/(?:(?:href|src)="|url\(")([^"]+)"/g)) {
      if (target.startsWith("https:")) continue;
      if (target.startsWith("#")) {
        assert.ok(ids.includes(target.slice(1)), target);
      } else {
        assert.ok(existsSync(new URL("../docs/" + target.replace(/^\//, ""), import.meta.url)), target);
      }
    }
  }
});

test("each copy button points to its own command block", () => {
  const page = read("index.html");
  const targets = Array.from(page.matchAll(/class="copy"[^>]*aria-controls="([\w-]+)"/g), m => m[1]);
  assert.deepEqual(targets, ["build-commands", "check-commands"]);
  for (const id of targets) assert.ok(page.includes('<code id="' + id + '">'));
});

test("the sample demonstrates the sorting regression and its fix", () => {
  const page = read("index.html").replace(/<[^>]*>/g, "").replaceAll("&gt;", ">");
  assert.ok(page.includes("[2, 10].sort()"));
  assert.ok(page.includes("[2, 10].sort((a, b) => a - b)"));
  assert.deepEqual([2,10].sort(), [10,2]);
  assert.deepEqual([2,10].sort((a,b) => a-b), [2,10]);
});

test("the first run stays local and needs no provider key", () => {
  const page = read("index.html");
  assert.match(page, /npm ci --ignore-scripts/);
  assert.match(page, /review --staged --dry-run/);
  assert.match(page, /analyze --staged/);
  assert.doesNotMatch(page, /<script[^>]*src="(?:https?:)?\/\//i);
});

test("the home page links to published GitHub guides and keeps the cloud disclosure by its hero link", () => {
  const page = read("index.html");
  const links = [...page.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(match => match[1]);
  const docs = "https://github.com/hexybot/hexybot/blob/main/docs/";
  assert.ok(page.includes('class="button primary" href="#start"'));
  for (const guide of ["drafts.md", "scenarios.md#follow-another-reviewer", "readiness.md"]) {
    assert.ok(links.includes(docs + guide), guide);
  }
  const hero = page.match(/<div class="pitch">([\s\S]*?)<div class="illustration">/)?.[1] ?? "";
  assert.match(hero, /<a\b[^>]*href="https:\/\/hexybot\.savage-apps\.workers\.dev\/">Cloud preview<\/a>[^<]*· Free during rollout/);
});

test("the footer identifies the license of the public HexyBot project", () => {
  const page = read("index.html");
  assert.match(page, /href="https:\/\/github\.com\/hexybot\/hexybot\/blob\/main\/LICENSE">Software license \(AGPL-3\.0-only\)<\/a>/);
  assert.ok(page.includes('href="https://github.com/hexybot/hexybot.github.io/blob/main/LICENSE">Website license (HexyBot Community License)</a>'));
  assert.doesNotMatch(page, /requires separate written permission/);
});

test("the interactive demo exposes its controls and announces changes", () => {
  const page = read("index.html");
  const status = page.match(/<[^>]*\bid="result"[^>]*>/)?.[0] ?? "";
  assert.match(status, /\b(?:role="status"|aria-live="polite")/);
});
