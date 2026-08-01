import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const errors = [];
const warnings = [];

function filesIn(directory, predicate = () => true) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory()
      ? filesIn(path, predicate)
      : predicate(path)
        ? [path]
        : [];
  });
}

function frontmatter(source) {
  const match = source.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;
  return Object.fromEntries(
    match[1]
      .split("\n")
      .map((line) => line.match(/^([a-zA-Z][\w-]*):\s*["']?(.*?)["']?$/))
      .filter(Boolean)
      .map((match) => [match[1], match[2]]),
  );
}

const skillsRoot = join(root, ".agents", "skills");
if (!existsSync(skillsRoot)) {
  errors.push("Missing canonical .agents/skills directory.");
} else {
  for (const entry of readdirSync(skillsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const skillFile = join(skillsRoot, entry.name, "SKILL.md");
    if (!existsSync(skillFile)) {
      errors.push(`Skill ${entry.name} is missing SKILL.md.`);
      continue;
    }
    const metadata = frontmatter(readFileSync(skillFile, "utf8"));
    if (!metadata)
      errors.push(`Skill ${entry.name} is missing YAML frontmatter.`);
    else if (metadata.name !== entry.name) {
      errors.push(
        `Skill directory ${entry.name} does not match frontmatter name ${metadata.name ?? "<missing>"}.`,
      );
    }
    if (!metadata?.description)
      errors.push(`Skill ${entry.name} is missing a frontmatter description.`);
  }
}

const agentFiles = filesIn(join(root, ".github", "agents"), (path) =>
  path.endsWith(".agent.md"),
);
if (agentFiles.length === 0)
  errors.push("No repository custom agents found in .github/agents.");
for (const agentFile of agentFiles) {
  const source = readFileSync(agentFile, "utf8");
  const metadata = frontmatter(source);
  const display = relative(root, agentFile);
  if (!metadata?.description)
    errors.push(`${display} is missing a frontmatter description.`);
}

const requiredAgentSkills = {
  "product-strategist.agent.md": [
    "problem-opportunity-framing",
    "prototype-strategy",
    "validation-learning",
  ],
  "experience-designer.agent.md": [
    "application-experience-design",
    "interaction-state-coverage",
  ],
  "experience-reviewer.agent.md": ["design-critique", "accessibility-review"],
};
for (const [fileName, skillNames] of Object.entries(requiredAgentSkills)) {
  const agentFile = join(root, ".github", "agents", fileName);
  if (!existsSync(agentFile)) continue;
  const source = readFileSync(agentFile, "utf8");
  for (const skillName of skillNames) {
    if (!existsSync(join(skillsRoot, skillName, "SKILL.md"))) {
      errors.push(`${fileName} references missing skill ${skillName}.`);
    } else if (!source.includes(`\`${skillName}\``)) {
      errors.push(`${fileName} must invoke ${skillName}.`);
    }
  }
}

const appsRoot = join(root, "apps");
if (existsSync(appsRoot)) {
  for (const app of readdirSync(appsRoot, { withFileTypes: true }).filter(
    (entry) => entry.isDirectory(),
  )) {
    const appRoot = join(appsRoot, app.name);
    if (
      existsSync(join(appRoot, "product")) &&
      !existsSync(join(appRoot, "AGENTS.md"))
    ) {
      errors.push(`Product app apps/${app.name} is missing AGENTS.md.`);
    }
  }
}

for (const nestedSkills of filesIn(appsRoot, (path) =>
  path.endsWith("SKILL.md"),
)) {
  errors.push(
    `Project-local skill body is not allowed: ${relative(root, nestedSkills)}.`,
  );
}

if (existsSync(join(root, "packages", "skills"))) {
  errors.push(
    "Obsolete packages/skills workspace remains after native skill consolidation.",
  );
}

for (const warning of warnings) console.warn(`warning: ${warning}`);
if (errors.length) {
  for (const error of errors) console.error(`error: ${error}`);
  process.exit(1);
}

console.log(
  `Agent system validation passed (${agentFiles.length} custom agents).`,
);
