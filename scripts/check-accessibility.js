import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";

const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const pageUrl = new URL("../docs/index.html", import.meta.url);
const browser = await chromium.launch();
try {
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(pageUrl.href);
    await page.addScriptTag({ path: axe });
    const check = async () => {
      const violations = await page.evaluate(async () => {
        const { violations } = await window.axe.run({
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        });
        return violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }));
      });
      assert.deepEqual(violations, [], `Accessibility violations at width ${width}`);
    };
    await check();
    await page.getByRole("button", { name: "Try the fix" }).press("Enter");
    await page.getByText("No findings", { exact: true }).waitFor();
    await check();
    await page.getByRole("button", { name: "Reset example" }).press("Enter");
    await page.getByText("1 finding", { exact: true }).waitFor();
    await page.close();
  }
} finally {
  await browser.close();
}
