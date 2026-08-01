import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";

export type ProjectType =
  | "product-experiment"
  | "architecture-proof"
  | "imported-project";

export type ProjectManifest = {
  schemaVersion: 2;
  slug: string;
  name: string;
  projectType: ProjectType;
  description: string;
  keywords: string[];
  createdAt: string;
  updatedAt: string;
  projectStatus: string;
  lifecycleStage: string;
  currentGate: string;
  prototypeStatus: string;
  validationStatus: string;
  nextAction: string;
  cardImage: null | { path: string; alt: string };
  initiation: {
    customerStatus: "provided" | "missing";
    customerSummary: string;
    problemStatus: "provided" | "missing";
    problemSummary: string;
    hypothesisStatus: "provided" | "missing";
    hypothesisSummary: string;
  };
  run: {
    command: string;
    port: number;
    localUrl: string;
    deployedUrl: string | null;
  };
  links: {
    coversheet: string;
    prototype: string | null;
    [key: string]: string | null;
  };
};

export type DashboardMode = "workspace" | "portfolio";

export function getDashboardMode(): DashboardMode {
  return process.env.PRODUCT_LAB_MODE === "portfolio"
    ? "portfolio"
    : "workspace";
}

export function getRepoRoot() {
  return process.env.PRODUCT_LAB_REPO_ROOT
    ? path.resolve(process.env.PRODUCT_LAB_REPO_ROOT)
    : path.resolve(process.cwd(), "../..");
}

function isManifest(value: unknown): value is ProjectManifest {
  if (!value || typeof value !== "object") return false;
  const manifest = value as Partial<ProjectManifest>;
  return (
    manifest.schemaVersion === 2 &&
    typeof manifest.slug === "string" &&
    typeof manifest.name === "string" &&
    typeof manifest.description === "string" &&
    Array.isArray(manifest.keywords) &&
    typeof manifest.initiation?.problemSummary === "string" &&
    Number.isInteger(manifest.run?.port) &&
    typeof manifest.run?.localUrl === "string" &&
    typeof manifest.links?.coversheet === "string"
  );
}

export async function getProjects(): Promise<ProjectManifest[]> {
  const appsRoot = path.join(getRepoRoot(), "apps");
  const entries = await fs.readdir(appsRoot, { withFileTypes: true });
  const manifests: ProjectManifest[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name === "product-lab") continue;
    const manifestPath = path.join(
      appsRoot,
      entry.name,
      "product",
      "project.json",
    );

    try {
      const value: unknown = JSON.parse(
        await fs.readFile(manifestPath, "utf8"),
      );
      if (!isManifest(value) || value.slug !== entry.name) {
        throw new Error("manifest does not satisfy dashboard schema v2");
      }
      manifests.push(value);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") continue;
      throw new Error(
        `Cannot load apps/${entry.name}/product/project.json: ${(error as Error).message}`,
      );
    }
  }

  return manifests.sort(
    (a, b) =>
      b.updatedAt.localeCompare(a.updatedAt) || a.name.localeCompare(b.name),
  );
}

export async function getProject(slug: string) {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

export function projectUrl(project: ProjectManifest, mode: DashboardMode) {
  const base =
    mode === "workspace" ? project.run.localUrl : project.run.deployedUrl;
  return base ? new URL(project.links.coversheet, base).toString() : null;
}
