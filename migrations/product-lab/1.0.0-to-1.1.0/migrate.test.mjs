import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

const migration = path.resolve(import.meta.dirname, "migrate.mjs");

test("renames observations without changing outcome references and is idempotent", async (context) => {
  const root = await mkdtemp(path.join(os.tmpdir(), "product-lab-migration-"));
  context.after(() => rm(root, { recursive: true, force: true }));

  const validationRoot = path.join(
    root,
    "apps",
    "example",
    "product",
    "validation",
  );
  await mkdir(validationRoot, { recursive: true });
  const findingsPath = path.join(validationRoot, "findings.md");
  await writeFile(
    findingsPath,
    [
      "Outcome reference before findings: O-001",
      "",
      "## Observations",
      "",
      "| O-001 | Direct observation |",
      "",
      "## Interpretations",
      "",
      "| I-001 | O-001 |",
      "",
      "## Decision readout",
      "",
      "Outcome remains O-001.",
      "",
    ].join("\n"),
  );

  const first = spawnSync(process.execPath, [migration], {
    cwd: root,
    encoding: "utf8",
  });
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /1 changed/);

  const migrated = await readFile(findingsPath, "utf8");
  assert.match(migrated, /Outcome reference before findings: O-001/);
  assert.match(migrated, /\| OBS-001 \| Direct observation \|/);
  assert.match(migrated, /\| I-001 \| OBS-001 \|/);
  assert.match(migrated, /Outcome remains O-001/);

  const second = spawnSync(process.execPath, [migration], {
    cwd: root,
    encoding: "utf8",
  });
  assert.equal(second.status, 0, second.stderr);
  assert.match(second.stdout, /0 changed/);
  assert.equal(await readFile(findingsPath, "utf8"), migrated);
});
