import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const root = new URL("../docs/", import.meta.url);
const domain = new URL("CNAME", root);
const host = existsSync(domain) ? readFileSync(domain, "utf8").trim() : "hexybot.github.io";
assert.ok(["hexybot.github.io", "hexybot.dev"].includes(host), "Unexpected Pages domain");
const base = new URL("https://" + host);

async function verify(local, route = local, status = 200) {
  const url = new URL(route, base);
  const response = await fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });
  assert.equal(response.status, status, url.href);
  const body = Buffer.from(await response.arrayBuffer());
  assert.ok(body.equals(readFileSync(new URL(local, root))), "Unexpected content at " + url.href);
  console.log(response.status, url.href);
}

await verify("index.html", "/");
await verify("404.html", "/missing-page-for-deployment-check/", 404);
await verify("site.css");
await verify("site.js");
for (const file of readdirSync(new URL("assets/", root))) {
  await verify("assets/" + file);
}
