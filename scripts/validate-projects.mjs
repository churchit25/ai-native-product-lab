import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const appsRoot = join(root, "apps");
const errors = [];
let projectCount = 0;
const ports = new Map();

const requiredProjectPaths = [
  "AGENTS.md",
  "product/README.md",
  "product/brief.md",
  "product/assumptions.md",
  "product/evidence/evidence-log.md",
  "product/evidence/sources/README.md",
  "product/solution/solution-options.md",
  "product/solution/requirements.md",
  "product/design/experience-direction.md",
  "product/decisions/decision-log.md",
  "product/validation/validation-plan.md",
  "product/validation/findings.md",
  "product/project.json",
];

function readJson(path, label) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`${label} is not valid JSON: ${error.message}`);
    return null;
  }
}

function requireString(value, label) {
  if (typeof value !== "string" || !value.trim()) {
    errors.push(`${label} must be a non-empty string.`);
  }
}

if (existsSync(appsRoot)) {
  for (const entry of readdirSync(appsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const appRoot = join(appsRoot, entry.name);
    const productRoot = join(appRoot, "product");
    if (!existsSync(productRoot)) continue;
    projectCount += 1;

    const label = `apps/${entry.name}`;

    for (const relativePath of requiredProjectPaths) {
      if (!existsSync(join(appRoot, relativePath))) {
        errors.push(
          `${label} is missing required project path ${relativePath}.`,
        );
      }
    }

    const manifestPath = join(productRoot, "project.json");
    const packagePath = join(appRoot, "package.json");
    const nextConfigPath = join(appRoot, "next.config.ts");
    if (!existsSync(manifestPath)) {
      errors.push(`${label} is missing product/project.json.`);
      continue;
    }
    if (!existsSync(packagePath)) {
      errors.push(`${label} is missing package.json.`);
      continue;
    }
    if (!existsSync(nextConfigPath)) {
      errors.push(`${label} is missing next.config.ts.`);
      continue;
    }

    const briefPath = join(productRoot, "brief.md");
    const evidencePath = join(productRoot, "evidence", "evidence-log.md");
    const sourceInstructionsPath = join(
      productRoot,
      "evidence",
      "sources",
      "README.md",
    );
    if (
      existsSync(briefPath) &&
      existsSync(evidencePath) &&
      existsSync(sourceInstructionsPath)
    ) {
      const briefContent = readFileSync(briefPath, "utf8");
      const evidenceContent = readFileSync(evidencePath, "utf8");
      const sourceInstructions = readFileSync(sourceInstructionsPath, "utf8");
      if (
        !briefContent.includes("## Customer job") ||
        !briefContent.includes("Critical job tasks")
      ) {
        errors.push(
          `${label} brief must define or explicitly leave unresolved the customer job and critical job tasks.`,
        );
      }
      if (!evidenceContent.includes("## Source register")) {
        errors.push(`${label} evidence log must include a source register.`);
      }
      if (!sourceInstructions.includes("source")) {
        errors.push(
          `${label} evidence source instructions must distinguish source artifacts from evidence signals.`,
        );
      }
    }

    const manifest = readJson(manifestPath, `${label}/product/project.json`);
    const appPackage = readJson(packagePath, `${label}/package.json`);
    if (!manifest || !appPackage) continue;

    const nextConfig = readFileSync(nextConfigPath, "utf8");
    if (
      !nextConfig.includes("X-Product-Lab-Project") ||
      !nextConfig.includes(entry.name)
    ) {
      errors.push(
        `${label} next.config.ts must expose its X-Product-Lab-Project identity header.`,
      );
    }

    if (manifest.schemaVersion !== 2) {
      errors.push(`${label} must use project manifest schemaVersion 2.`);
    }
    if (manifest.slug !== entry.name || manifest.slug !== appPackage.name) {
      errors.push(
        `${label} slug must match its directory and package name (${entry.name}).`,
      );
    }

    for (const field of [
      "name",
      "projectType",
      "description",
      "projectStatus",
      "lifecycleStage",
      "currentGate",
      "prototypeStatus",
      "validationStatus",
      "nextAction",
    ]) {
      requireString(manifest[field], `${label} ${field}`);
    }

    if (
      !new Set([
        "product-experiment",
        "architecture-proof",
        "imported-project",
      ]).has(manifest.projectType)
    ) {
      errors.push(
        `${label} projectType must be product-experiment, architecture-proof, or imported-project.`,
      );
    }

    if (
      !Array.isArray(manifest.keywords) ||
      manifest.keywords.some(
        (keyword) => typeof keyword !== "string" || !keyword.trim(),
      )
    ) {
      errors.push(`${label} keywords must be an array of non-empty strings.`);
    }

    for (const dateField of ["createdAt", "updatedAt"]) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(manifest[dateField] ?? "")) {
        errors.push(`${label} ${dateField} must use YYYY-MM-DD.`);
      }
    }
    if (
      typeof manifest.createdAt === "string" &&
      typeof manifest.updatedAt === "string" &&
      manifest.updatedAt < manifest.createdAt
    ) {
      errors.push(`${label} updatedAt cannot be earlier than createdAt.`);
    }

    if (manifest.cardImage !== null) {
      const imagePath = manifest.cardImage?.path;
      if (
        typeof imagePath !== "string" ||
        !imagePath.trim() ||
        imagePath.startsWith("/") ||
        imagePath.split("/").includes("..")
      ) {
        errors.push(`${label} cardImage.path must be a safe relative path.`);
      } else if (!existsSync(join(appRoot, imagePath))) {
        errors.push(`${label} cardImage.path points to missing ${imagePath}.`);
      }
      if (typeof manifest.cardImage?.alt !== "string") {
        errors.push(`${label} cardImage.alt must be a string.`);
      }
    }

    const expectedCommand = `pnpm --filter ${entry.name} dev`;
    if (manifest.run?.command !== expectedCommand) {
      errors.push(
        `${label} run.command must be ${JSON.stringify(expectedCommand)}.`,
      );
    }
    if (
      !Number.isInteger(manifest.run?.port) ||
      manifest.run.port < 3101 ||
      manifest.run.port > 3999
    ) {
      errors.push(`${label} run.port must be an integer from 3101 to 3999.`);
    } else if (ports.has(manifest.run.port)) {
      errors.push(
        `${label} run.port ${manifest.run.port} conflicts with ${ports.get(manifest.run.port)}.`,
      );
    } else {
      ports.set(manifest.run.port, label);
    }

    const expectedLocalUrl = `http://localhost:${manifest.run?.port}`;
    if (manifest.run?.localUrl !== expectedLocalUrl) {
      errors.push(
        `${label} run.localUrl must be ${JSON.stringify(expectedLocalUrl)}.`,
      );
    }
    if (
      manifest.run?.deployedUrl !== null &&
      (typeof manifest.run?.deployedUrl !== "string" ||
        !/^https?:\/\//.test(manifest.run.deployedUrl))
    ) {
      errors.push(`${label} run.deployedUrl must be null or an HTTP(S) URL.`);
    }

    const expectedDevScript = `next dev --port ${manifest.run?.port}`;
    if (appPackage.scripts?.dev !== expectedDevScript) {
      errors.push(
        `${label} package dev script must be ${JSON.stringify(expectedDevScript)}.`,
      );
    }

    for (const input of ["customer", "problem", "hypothesis"]) {
      const status = manifest.initiation?.[`${input}Status`];
      const summary = manifest.initiation?.[`${input}Summary`];
      if (!new Set(["provided", "missing"]).has(status)) {
        errors.push(`${label} ${input}Status must be provided or missing.`);
      }
      if (typeof summary !== "string") {
        errors.push(`${label} ${input}Summary must be a string.`);
      } else if (status === "provided" && !summary.trim()) {
        errors.push(`${label} ${input}Summary cannot be empty when provided.`);
      } else if (status === "missing" && summary.trim()) {
        errors.push(`${label} ${input}Summary must be empty when missing.`);
      }
    }

    for (const routeName of ["coversheet", "prototype"]) {
      const route = manifest.links?.[routeName];
      if (routeName === "prototype" && route === null) continue;
      if (typeof route !== "string" || !route.startsWith("/")) {
        errors.push(
          `${label} link ${routeName} must be an app-relative route.`,
        );
      }
    }

    for (const [linkName, relativePath] of Object.entries(
      manifest.links ?? {},
    ).filter(
      ([linkName]) => !new Set(["coversheet", "prototype"]).has(linkName),
    )) {
      if (typeof relativePath !== "string" || !relativePath.trim()) {
        errors.push(`${label} link ${linkName} must be a relative path.`);
      } else if (!existsSync(join(appRoot, relativePath))) {
        errors.push(
          `${label} link ${linkName} points to missing ${relativePath}.`,
        );
      }
    }
  }
}

if (projectCount === 0) {
  errors.push("No active product projects found under apps/.");
}

if (errors.length) {
  for (const error of errors) console.error(`error: ${error}`);
  process.exit(1);
}

console.log(`Project validation passed (${projectCount} active project).`);
