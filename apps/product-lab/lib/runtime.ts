import "server-only";

import { spawn, type ChildProcess } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { getDashboardMode, getProject, getRepoRoot } from "./projects";

export type RuntimeState =
  | "stopped"
  | "starting"
  | "running"
  | "running-external"
  | "port-conflict"
  | "failed";

export type RuntimeStatus = {
  slug: string;
  state: RuntimeState;
  message: string;
  localUrl: string;
  managed: boolean;
  diagnostics?: string;
};

type ManagedProcess = {
  child: ChildProcess;
  state: RuntimeState;
  message: string;
  logPath: string;
};

const globalRuntime = globalThis as typeof globalThis & {
  productLabProcesses?: Map<string, ManagedProcess>;
};

const processes =
  globalRuntime.productLabProcesses ?? new Map<string, ManagedProcess>();
globalRuntime.productLabProcesses = processes;

async function probeProject(url: string, slug: string) {
  try {
    const response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(1200),
    });
    if (response.status >= 500) return "unavailable" as const;
    return response.headers.get("x-product-lab-project") === slug
      ? ("healthy" as const)
      : ("conflict" as const);
  } catch {
    return "unavailable" as const;
  }
}

function boundedLog(logPath: string) {
  try {
    const log = readFileSync(logPath, "utf8");
    return log.slice(-3000);
  } catch {
    return undefined;
  }
}

function assertWorkspace() {
  if (getDashboardMode() !== "workspace") {
    throw new Error("Runtime controls are unavailable in portfolio mode.");
  }
}

export async function runtimeStatus(slug: string): Promise<RuntimeStatus> {
  const project = await getProject(slug);
  if (!project) throw new Error("Unknown project.");

  const record = processes.get(slug);
  const probe = await probeProject(project.run.localUrl, slug);
  if (probe === "healthy") {
    return {
      slug,
      state: record ? "running" : "running-external",
      message: record
        ? "Running from Product Lab."
        : "Running outside Product Lab; open is available, stop is not.",
      localUrl: project.run.localUrl,
      managed: Boolean(record),
    };
  }

  if (probe === "conflict") {
    return {
      slug,
      state: "port-conflict",
      message: `Port ${project.run.port} is in use by a different local service.`,
      localUrl: project.run.localUrl,
      managed: false,
    };
  }

  if (record) {
    if (record.child.exitCode !== null || record.child.killed) {
      processes.delete(slug);
      return {
        slug,
        state: "failed",
        message: "The project process exited before becoming available.",
        localUrl: project.run.localUrl,
        managed: false,
        diagnostics: boundedLog(record.logPath),
      };
    }
    return {
      slug,
      state: record.state,
      message: record.message,
      localUrl: project.run.localUrl,
      managed: true,
      diagnostics:
        record.state === "failed" ? boundedLog(record.logPath) : undefined,
    };
  }

  return {
    slug,
    state: "stopped",
    message: "Ready to run locally.",
    localUrl: project.run.localUrl,
    managed: false,
  };
}

export async function startProject(slug: string) {
  assertWorkspace();
  const project = await getProject(slug);
  if (!project) throw new Error("Unknown project.");

  const existing = await runtimeStatus(slug);
  if (existing.state === "running" || existing.state === "running-external") {
    return existing;
  }
  if (existing.state === "port-conflict") return existing;
  if (processes.has(slug)) throw new Error("Project is already starting.");

  const runtimeRoot = path.join(getRepoRoot(), ".product-lab", "runtime");
  mkdirSync(runtimeRoot, { recursive: true });
  const logPath = path.join(runtimeRoot, `${slug}.log`);
  const child = spawn("pnpm", ["--filter", slug, "dev"], {
    cwd: getRepoRoot(),
    env: { ...process.env, NO_COLOR: "1" },
    shell: false,
    stdio: ["ignore", "pipe", "pipe"],
  });
  writeFileSync(logPath, "", "utf8");

  const record: ManagedProcess = {
    child,
    state: "starting",
    message: "Starting and checking project health…",
    logPath,
  };
  processes.set(slug, record);
  let log = "";
  const recordOutput = (chunk: Buffer) => {
    log = `${log}${chunk.toString("utf8")}`.slice(-50_000);
    writeFileSync(logPath, log, "utf8");
  };
  child.stdout?.on("data", recordOutput);
  child.stderr?.on("data", recordOutput);
  child.once("error", (error) => {
    record.state = "failed";
    record.message = `The project could not start: ${error.message}`;
  });
  child.once("exit", () => {
    record.state = "failed";
    record.message = "The project process exited unexpectedly.";
  });

  for (let attempt = 0; attempt < 20; attempt += 1) {
    if ((await probeProject(project.run.localUrl, slug)) === "healthy") {
      record.state = "running";
      record.message = "Running from Product Lab.";
      return runtimeStatus(slug);
    }
    if (child.exitCode !== null) break;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  record.state = "failed";
  record.message = "The project did not become available within 10 seconds.";
  child.kill("SIGTERM");
  return runtimeStatus(slug);
}

export async function stopProject(slug: string) {
  assertWorkspace();
  const project = await getProject(slug);
  if (!project) throw new Error("Unknown project.");
  const record = processes.get(slug);
  if (!record) throw new Error("Product Lab did not start this project.");

  record.child.kill("SIGTERM");
  for (let attempt = 0; attempt < 10; attempt += 1) {
    if ((await probeProject(project.run.localUrl, slug)) !== "healthy") {
      processes.delete(slug);
      return {
        slug,
        state: "stopped" as const,
        message: "Project stopped.",
        localUrl: project.run.localUrl,
        managed: false,
      };
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  record.state = "running";
  record.message = "The project did not stop; retry or use its terminal.";
  throw new Error(record.message);
}
