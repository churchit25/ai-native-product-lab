import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const appsRoot = join(root, "apps");
let changed = 0;

if (existsSync(appsRoot)) {
  for (const entry of readdirSync(appsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const findingsPath = join(
      appsRoot,
      entry.name,
      "product",
      "validation",
      "findings.md",
    );
    if (!existsSync(findingsPath)) continue;

    const source = readFileSync(findingsPath, "utf8");
    const start = source.indexOf("## Observations");
    const end = source.indexOf("## Decision readout");
    if (start < 0 || end <= start) continue;

    const before = source.slice(0, start);
    const findings = source
      .slice(start, end)
      .replace(/\bO-(\d{3,})\b/g, "OBS-$1");
    const after = source.slice(end);
    const migrated = `${before}${findings}${after}`;

    if (migrated !== source) {
      writeFileSync(findingsPath, migrated);
      changed += 1;
      console.log(`migrated apps/${entry.name}/product/validation/findings.md`);
    }
  }
}

console.log(
  `Product Lab 1.1.0 identifier migration complete (${changed} changed).`,
);
