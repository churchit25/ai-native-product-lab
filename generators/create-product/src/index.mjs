#!/usr/bin/env node

import {
  access,
  cp,
  mkdir,
  readFile,
  readdir,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const modulePath = fileURLToPath(import.meta.url);
const defaultRepoRoot = path.resolve(path.dirname(modulePath), "../../..");
const tokenPattern = /\{\{[A-Z0-9_]+\}\}/g;

function hasValue(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function normalizeInput(value) {
  return hasValue(value) ? value.trim() : "";
}

function oneLine(value) {
  return value.replace(/\s+/g, " ").trim();
}

function tableValue(value) {
  return value
    ? oneLine(value).replaceAll("|", "\\|")
    : "Not provided — clarify with the human owner.";
}

function proseValue(value, prompt) {
  return value || `Not provided — ${prompt}`;
}

function jsonStringContent(value) {
  return JSON.stringify(value).slice(1, -1);
}

function displayNameFromSlug(slug) {
  return slug
    .split("-")
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join(" ");
}

function validateSlug(slug) {
  if (!slug) {
    throw new Error("A project slug is required.");
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(
      `Invalid project slug "${slug}". Use lowercase letters, numbers, and single hyphens.`,
    );
  }
}

async function exists(target) {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const target = path.join(directory, entry.name);
      return entry.isDirectory() ? listFiles(target) : [target];
    }),
  );

  return nested.flat();
}

function buildReplacements({
  slug,
  name,
  customer,
  problem,
  hypothesis,
  createdDate,
  port,
}) {
  const customerProvided = hasValue(customer);
  const problemProvided = hasValue(problem);
  const hypothesisProvided = hasValue(hypothesis);
  const readyForDiscovery =
    customerProvided && problemProvided && hypothesisProvided;
  const nextLearningStep = readyForDiscovery
    ? "Review the supplied initiation inputs with the human owner, separate evidence from assumptions, and identify the first research questions."
    : "Clarify the missing initiation inputs with the human owner before solution generation.";

  return new Map([
    ["{{PROJECT_SLUG}}", slug],
    ["{{PROJECT_DISPLAY_NAME}}", name],
    ["{{PROJECT_DISPLAY_NAME_CODE}}", jsonStringContent(name)],
    ["{{PROJECT_DISPLAY_NAME_JSON}}", jsonStringContent(name)],
    ["{{CREATED_DATE}}", createdDate],
    ["{{PROJECT_PORT}}", String(port)],
    ["{{CUSTOMER_STATUS}}", customerProvided ? "Provided" : "Missing"],
    ["{{PROBLEM_STATUS}}", problemProvided ? "Provided" : "Missing"],
    ["{{HYPOTHESIS_STATUS}}", hypothesisProvided ? "Provided" : "Missing"],
    ["{{CUSTOMER_STATUS_LOWER}}", customerProvided ? "provided" : "missing"],
    ["{{PROBLEM_STATUS_LOWER}}", problemProvided ? "provided" : "missing"],
    [
      "{{HYPOTHESIS_STATUS_LOWER}}",
      hypothesisProvided ? "provided" : "missing",
    ],
    [
      "{{CUSTOMER_INPUT}}",
      proseValue(
        customer,
        "clarify the intended customer or audience with the human owner.",
      ),
    ],
    [
      "{{PROBLEM_INPUT}}",
      proseValue(
        problem,
        "clarify the problem or unmet need with the human owner.",
      ),
    ],
    ["{{CUSTOMER_INPUT_TABLE}}", tableValue(customer)],
    ["{{PROBLEM_INPUT_TABLE}}", tableValue(problem)],
    ["{{HYPOTHESIS_INPUT_TABLE}}", tableValue(hypothesis)],
    ["{{CUSTOMER_INPUT_JSON}}", jsonStringContent(oneLine(customer))],
    ["{{PROBLEM_INPUT_JSON}}", jsonStringContent(oneLine(problem))],
    ["{{HYPOTHESIS_INPUT_JSON}}", jsonStringContent(oneLine(hypothesis))],
    ["{{NEXT_LEARNING_STEP}}", nextLearningStep],
    ["{{NEXT_LEARNING_STEP_JSON}}", jsonStringContent(nextLearningStep)],
  ]);
}

async function nextProjectPort(appsRoot) {
  if (!(await exists(appsRoot))) return 3101;

  const ports = [];
  const entries = await readdir(appsRoot, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const manifestPath = path.join(
      appsRoot,
      entry.name,
      "product",
      "project.json",
    );
    if (!(await exists(manifestPath))) continue;

    try {
      const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
      if (Number.isInteger(manifest.run?.port)) ports.push(manifest.run.port);
    } catch {
      // Project validation owns malformed-manifest reporting. Port assignment
      // ignores unreadable candidates rather than inventing their contents.
    }
  }

  return Math.max(3100, ...ports) + 1;
}

async function applyReplacements(directory, replacements) {
  const files = await listFiles(directory);

  for (const file of files) {
    let source = await readFile(file, "utf8");

    for (const [token, value] of replacements) {
      source = source.replaceAll(token, value);
    }

    const unresolved = source.match(tokenPattern);
    if (unresolved) {
      throw new Error(
        `Unresolved template token ${unresolved[0]} in ${path.relative(directory, file)}.`,
      );
    }

    await writeFile(file, source);
  }
}

export async function createProduct({
  slug,
  name,
  customer,
  problem,
  hypothesis,
  repoRoot = defaultRepoRoot,
  appsRoot = path.join(repoRoot, "apps"),
  dryRun = false,
  createdDate = new Date().toISOString().slice(0, 10),
}) {
  validateSlug(slug);

  const normalized = {
    slug,
    name: normalizeInput(name) || displayNameFromSlug(slug),
    customer: normalizeInput(customer),
    problem: normalizeInput(problem),
    hypothesis: normalizeInput(hypothesis),
    createdDate,
    port: await nextProjectPort(appsRoot),
  };
  const templateRoot = path.join(repoRoot, "templates", "product-app");
  const target = path.join(appsRoot, slug);

  if (!(await exists(templateRoot))) {
    throw new Error(`Canonical template not found at ${templateRoot}.`);
  }

  if (await exists(target)) {
    throw new Error(`Project already exists at ${target}.`);
  }

  const initiation = {
    customer: hasValue(normalized.customer) ? "provided" : "missing",
    problem: hasValue(normalized.problem) ? "provided" : "missing",
    hypothesis: hasValue(normalized.hypothesis) ? "provided" : "missing",
  };

  if (dryRun) {
    return { ...normalized, target, initiation, created: false };
  }

  await mkdir(appsRoot, { recursive: true });
  const temporaryTarget = path.join(
    appsRoot,
    `.${slug}.create-product-${process.pid}`,
  );

  try {
    await rm(temporaryTarget, { recursive: true, force: true });
    await cp(templateRoot, temporaryTarget, { recursive: true });
    await applyReplacements(temporaryTarget, buildReplacements(normalized));
    await Promise.all(
      ["components", "hooks", "lib"].map((directory) =>
        mkdir(path.join(temporaryTarget, directory), { recursive: true }),
      ),
    );
    await rename(temporaryTarget, target);
  } catch (error) {
    await rm(temporaryTarget, { recursive: true, force: true });
    throw error;
  }

  return { ...normalized, target, initiation, created: true };
}

function usage() {
  return `Usage:
  pnpm create:product <slug> [options]

Options:
  --name <display name>       Human-readable project name. Derived from the slug if omitted.
  --customer <summary>        Human-provided initial customer or intended audience.
  --problem <summary>         Human-provided initial problem or unmet need.
  --hypothesis <summary>      Human-provided initial hypothesis to investigate.
  --dry-run                   Validate and preview without creating files.
  --help                      Show this help.

Missing initiation inputs remain visibly marked. The generator never invents them or creates a product solution.`;
}

export function parseArguments(argv) {
  const options = {};
  const valueFlags = new Map([
    ["--name", "name"],
    ["--customer", "customer"],
    ["--problem", "problem"],
    ["--hypothesis", "hypothesis"],
  ]);

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];

    if (argument === "--help" || argument === "-h") {
      options.help = true;
      continue;
    }

    if (argument === "--dry-run") {
      options.dryRun = true;
      continue;
    }

    if (valueFlags.has(argument)) {
      const value = argv[index + 1];
      if (!value || value.startsWith("--")) {
        throw new Error(`${argument} requires a value.`);
      }
      options[valueFlags.get(argument)] = value;
      index += 1;
      continue;
    }

    if (argument.startsWith("--")) {
      throw new Error(`Unknown option ${argument}.`);
    }

    if (options.slug) {
      throw new Error(`Unexpected argument ${argument}.`);
    }

    options.slug = argument;
  }

  return options;
}

async function main() {
  const options = parseArguments(process.argv.slice(2));

  if (options.help) {
    console.log(usage());
    return;
  }

  const result = await createProduct(options);
  const action = result.created ? "Created" : "Would create";

  console.log(`${action} ${result.name} at ${result.target}`);
  console.log(
    `Initiation inputs: customer=${result.initiation.customer}, problem=${result.initiation.problem}, hypothesis=${result.initiation.hypothesis}`,
  );

  if (result.created) {
    console.log("Next steps:");
    console.log("  1. Review product/README.md with the human owner.");
    console.log("  2. Run pnpm install to register the new workspace package.");
    console.log(`  3. Run pnpm --filter ${result.slug} dev.`);
    console.log(
      "  4. Do not generate a solution until the initiation gate is satisfied.",
    );
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === modulePath) {
  main().catch((error) => {
    console.error(`create-product: ${error.message}`);
    process.exitCode = 1;
  });
}
