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

test("the home page leads with GitHub handoff and keeps setup and cloud preview accessible", () => {
  const page = read("index.html");
  assert.ok(page.includes('class="button primary" href="#start"'));
  assert.ok(page.includes('docs/handoff.md'));
  assert.ok(page.includes('docs/readiness.md'));
  assert.ok(page.includes('href="https://hexybot.savage-apps.workers.dev/"'));
});
