import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const errors = [];

function readJson(path, label) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`${label} is not valid JSON: ${error.message}`);
    return null;
  }
}

const architecturePath = join(root, "product-lab.json");
if (!existsSync(architecturePath)) {
  errors.push("Missing canonical product-lab.json architecture manifest.");
}

const architecture = existsSync(architecturePath)
  ? readJson(architecturePath, "product-lab.json")
  : null;

if (architecture) {
  if (!/^\d+\.\d+\.\d+$/.test(architecture.architectureVersion ?? "")) {
    errors.push(
      "product-lab.json architectureVersion must use semantic versioning.",
    );
  }
  if (!Number.isInteger(architecture.projectSchemaVersion)) {
    errors.push("product-lab.json projectSchemaVersion must be an integer.");
  }
  if (!Number.isInteger(architecture.minimumProjectSchemaVersion)) {
    errors.push(
      "product-lab.json minimumProjectSchemaVersion must be an integer.",
    );
  }
  if (
    architecture.minimumProjectSchemaVersion > architecture.projectSchemaVersion
  ) {
    errors.push(
      "minimumProjectSchemaVersion cannot exceed projectSchemaVersion.",
    );
  }
  if (architecture.canonicalBranch !== "main") {
    errors.push("The canonical Product Lab branch must be main.");
  }
  if (architecture.workspaceType !== "public-canonical") {
    errors.push(
      "This repository must identify as the public-canonical workspace.",
    );
  }
}

const templateManifest = join(
  root,
  "templates",
  "product-app",
  "product",
  "project.json",
);
const manifests = [];
const appsRoot = join(root, "apps");
if (existsSync(appsRoot)) {
  for (const entry of readdirSync(appsRoot, { withFileTypes: true })) {
    const path = join(appsRoot, entry.name, "product", "project.json");
    if (entry.isDirectory() && existsSync(path)) manifests.push(path);
  }
}

if (architecture) {
  const templateSource = readFileSync(templateManifest, "utf8");
  const templateSchemaVersion = Number(
    templateSource.match(/"schemaVersion":\s*(\d+)/)?.[1],
  );
  if (templateSchemaVersion !== architecture.projectSchemaVersion) {
    errors.push(
      `templates/product-app/product/project.json schemaVersion ${templateSchemaVersion || "<missing>"} must match canonical projectSchemaVersion ${architecture.projectSchemaVersion}.`,
    );
  }

  const identifierGuide = join(root, "docs", "product-identifiers.md");
  if (!existsSync(identifierGuide)) {
    errors.push("Missing canonical docs/product-identifiers.md.");
  }

  const templateBrief = readFileSync(
    join(root, "templates", "product-app", "product", "brief.md"),
    "utf8",
  );
  for (const identifier of ["O-001", "PO-001", "LO-001"]) {
    if (!templateBrief.includes(identifier)) {
      errors.push(`Canonical product brief must include ${identifier}.`);
    }
  }

  const findingsPaths = [
    join(
      root,
      "templates",
      "product-app",
      "product",
      "validation",
      "findings.md",
    ),
    ...manifests.map((manifestPath) =>
      join(manifestPath, "..", "validation", "findings.md"),
    ),
  ];
  for (const findingsPath of findingsPaths) {
    if (!existsSync(findingsPath)) continue;
    const findings = readFileSync(findingsPath, "utf8");
    const label = findingsPath.replace(`${root}/`, "");
    if (!/\bOBS-\d{3,}\b/.test(findings)) {
      errors.push(`${label} must use OBS-* for validation observations.`);
    }
    if (/^\|\s*O-\d{3,}\s*\|/m.test(findings)) {
      errors.push(
        `${label} uses O-* for an observation; O-* is reserved for outcomes.`,
      );
    }
  }

  for (const manifestPath of manifests) {
    const manifest = readJson(
      manifestPath,
      manifestPath.replace(`${root}/`, ""),
    );
    if (!manifest) continue;
    if (
      manifest.schemaVersion < architecture.minimumProjectSchemaVersion ||
      manifest.schemaVersion > architecture.projectSchemaVersion
    ) {
      errors.push(
        `${manifestPath.replace(`${root}/`, "")} schemaVersion ${manifest.schemaVersion} is outside the supported range ${architecture.minimumProjectSchemaVersion}-${architecture.projectSchemaVersion}.`,
      );
    }
  }
}

if (!existsSync(join(root, "migrations", "product-lab", "README.md"))) {
  errors.push("Missing Product Lab architecture migration contract.");
}

for (const migrationPath of [
  join(root, "migrations", "product-lab", "1.0.0-to-1.1.0", "README.md"),
  join(root, "migrations", "product-lab", "1.0.0-to-1.1.0", "migrate.mjs"),
]) {
  if (!existsSync(migrationPath)) {
    errors.push(
      `Missing Product Lab 1.0.0-to-1.1.0 identifier migration artifact ${migrationPath.replace(`${root}/`, "")}.`,
    );
  }
}

if (errors.length) {
  for (const error of errors) console.error(`error: ${error}`);
  process.exit(1);
}

console.log(
  `Architecture validation passed (${architecture.architectureVersion}; ${manifests.length + 1} project contracts).`,
);
