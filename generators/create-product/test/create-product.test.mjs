import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { createProduct, parseArguments } from "../src/index.mjs";

const repoRoot = path.resolve(import.meta.dirname, "../../..");

test("creates a localized pre-solution project from human inputs", async (context) => {
  const appsRoot = await mkdtemp(path.join(os.tmpdir(), "product-lab-create-"));
  context.after(() => rm(appsRoot, { recursive: true, force: true }));

  const result = await createProduct({
    repoRoot,
    appsRoot,
    slug: "cash-flow-guide",
    name: 'Cash Flow "Guide"',
    customer: "Small-business owners | with irregular income",
    problem: "They cannot confidently anticipate near-term cash constraints.",
    hypothesis: "Transaction patterns may support useful projections.",
    createdDate: "2026-07-13",
  });

  assert.equal(result.created, true);
  assert.deepEqual(result.initiation, {
    customer: "provided",
    problem: "provided",
    hypothesis: "provided",
  });

  const manifest = JSON.parse(
    await readFile(path.join(result.target, "product", "project.json"), "utf8"),
  );
  assert.equal(manifest.name, 'Cash Flow "Guide"');
  assert.equal(manifest.schemaVersion, 2);
  assert.equal(manifest.projectType, "product-experiment");
  assert.equal(manifest.createdAt, "2026-07-13");
  assert.equal(manifest.updatedAt, "2026-07-13");
  assert.equal(manifest.currentGate, "initiation");
  assert.equal(manifest.initiation.customerStatus, "provided");
  assert.equal(manifest.run.command, "pnpm --filter cash-flow-guide dev");
  assert.equal(manifest.run.port, 3101);
  assert.equal(manifest.run.localUrl, "http://localhost:3101");
  assert.equal(manifest.links.coversheet, "/");
  assert.equal(manifest.links.evidence, "product/evidence/evidence-log.md");
  assert.equal(manifest.links.findings, "product/validation/findings.md");

  const nextConfig = await readFile(
    path.join(result.target, "next.config.ts"),
    "utf8",
  );
  assert.match(nextConfig, /X-Product-Lab-Project/);
  assert.match(nextConfig, /cash-flow-guide/);

  const findings = await readFile(
    path.join(result.target, "product", "validation", "findings.md"),
    "utf8",
  );
  assert.match(
    findings,
    /Do not complete this artifact before research occurs/,
  );
  assert.match(findings, /OBS-001/);
  assert.doesNotMatch(findings, /\| O-001 \|/);

  const packageIndex = await readFile(
    path.join(result.target, "product", "README.md"),
    "utf8",
  );
  assert.match(packageIndex, /Small-business owners \\| with irregular income/);
  assert.doesNotMatch(packageIndex, /\{\{[A-Z0-9_]+\}\}/);
  assert.match(
    packageIndex,
    /customer job and solution-independent critical tasks/i,
  );

  const brief = await readFile(
    path.join(result.target, "product", "brief.md"),
    "utf8",
  );
  assert.match(brief, /\*\*Job ID:\*\* J-001/);
  assert.match(brief, /CT-001/);
  assert.match(brief, /O-001 — Customer job outcome/);
  assert.match(brief, /PO-001 — Prototype outcome/);
  assert.match(brief, /LO-001 — Learning outcome/);

  const evidenceLog = await readFile(
    path.join(result.target, "product", "evidence", "evidence-log.md"),
    "utf8",
  );
  assert.match(evidenceLog, /## Source register/);
  assert.match(evidenceLog, /sources\/file\.ext/);

  const sourceInstructions = await readFile(
    path.join(result.target, "product", "evidence", "sources", "README.md"),
    "utf8",
  );
  assert.match(sourceInstructions, /A stored file is a source/);

  const page = await readFile(
    path.join(result.target, "app", "page.tsx"),
    "utf8",
  );
  assert.match(page, /Cash Flow \\\"Guide\\\"/);

  const solutionOptions = await readFile(
    path.join(result.target, "product", "solution", "solution-options.md"),
    "utf8",
  );
  assert.match(solutionOptions, /### Option 1: \[Name\]/);
  assert.doesNotMatch(solutionOptions, /Cash Flow/);
});

test("keeps missing initiation inputs explicit", async (context) => {
  const appsRoot = await mkdtemp(path.join(os.tmpdir(), "product-lab-create-"));
  context.after(() => rm(appsRoot, { recursive: true, force: true }));

  const result = await createProduct({
    repoRoot,
    appsRoot,
    slug: "unframed-opportunity",
    createdDate: "2026-07-13",
  });
  const manifest = JSON.parse(
    await readFile(path.join(result.target, "product", "project.json"), "utf8"),
  );

  assert.deepEqual(result.initiation, {
    customer: "missing",
    problem: "missing",
    hypothesis: "missing",
  });
  assert.equal(manifest.initiation.customerSummary, "");
  assert.equal(manifest.initiation.problemStatus, "missing");

  const brief = await readFile(
    path.join(result.target, "product", "brief.md"),
    "utf8",
  );
  assert.match(brief, /Not provided/);
  assert.match(brief, /requires human acceptance before solution exploration/);
  assert.doesNotMatch(brief, /\{\{[A-Z0-9_]+\}\}/);
});

test("rejects invalid slugs and existing project paths", async (context) => {
  const appsRoot = await mkdtemp(path.join(os.tmpdir(), "product-lab-create-"));
  context.after(() => rm(appsRoot, { recursive: true, force: true }));

  await assert.rejects(
    createProduct({ repoRoot, appsRoot, slug: "Invalid Project" }),
    /Invalid project slug/,
  );

  await createProduct({ repoRoot, appsRoot, slug: "existing-project" });
  await assert.rejects(
    createProduct({ repoRoot, appsRoot, slug: "existing-project" }),
    /Project already exists/,
  );
});

test("assigns the next deterministic project port", async (context) => {
  const appsRoot = await mkdtemp(path.join(os.tmpdir(), "product-lab-create-"));
  context.after(() => rm(appsRoot, { recursive: true, force: true }));

  const first = await createProduct({
    repoRoot,
    appsRoot,
    slug: "first-project",
  });
  const second = await createProduct({
    repoRoot,
    appsRoot,
    slug: "second-project",
  });
  const firstManifest = JSON.parse(
    await readFile(path.join(first.target, "product", "project.json"), "utf8"),
  );
  const secondManifest = JSON.parse(
    await readFile(path.join(second.target, "product", "project.json"), "utf8"),
  );

  assert.equal(firstManifest.run.port, 3101);
  assert.equal(secondManifest.run.port, 3102);
});

test("parses CLI arguments without inventing initiation inputs", () => {
  assert.deepEqual(
    parseArguments([
      "travel-planner",
      "--name",
      "Travel Planner",
      "--customer",
      "Frequent travelers",
      "--dry-run",
    ]),
    {
      slug: "travel-planner",
      name: "Travel Planner",
      customer: "Frequent travelers",
      dryRun: true,
    },
  );
});
