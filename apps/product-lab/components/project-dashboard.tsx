"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

import type {
  DashboardMode,
  ProjectManifest,
  ProjectType,
} from "@/lib/projects";
import type { RuntimeStatus } from "@/lib/runtime";

type Props = {
  initialProjects: ProjectManifest[];
  mode: DashboardMode;
};

type Filters = {
  query: string;
  projectType: string;
  projectStatus: string;
  lifecycleStage: string;
};

const initialFilters: Filters = {
  query: "",
  projectType: "all",
  projectStatus: "all",
  lifecycleStage: "all",
};

const typeLabels: Record<ProjectType, string> = {
  "product-experiment": "Product experiment",
  "architecture-proof": "Architecture proof",
  "imported-project": "Imported project",
};

function humanize(value: string) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

function projectHref(project: ProjectManifest, mode: DashboardMode) {
  const base =
    mode === "workspace" ? project.run.localUrl : project.run.deployedUrl;
  return base ? new URL(project.links.coversheet, base).toString() : null;
}

function ProjectMark({ project }: { project: ProjectManifest }) {
  const initials = project.name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  return (
    <div className={`project-image project-image--${project.projectType}`}>
      {project.cardImage ? (
        <Image
          className="project-image__custom"
          src={`/api/projects/${project.slug}/image`}
          alt={project.cardImage.alt}
          fill
          sizes="(max-width: 920px) 100vw, 50vw"
        />
      ) : (
        <>
          <span aria-hidden="true">{initials}</span>
          <span className="sr-only">No project image supplied</span>
        </>
      )}
    </div>
  );
}

export function ProjectDashboard({ initialProjects, mode }: Props) {
  const [filters, setFilters] = useState(initialFilters);
  const [statuses, setStatuses] = useState<Record<string, RuntimeStatus>>({});
  const [pending, setPending] = useState<string | null>(null);
  const [runtimeError, setRuntimeError] = useState("");

  const options = useMemo(
    () => ({
      types: [
        ...new Set(initialProjects.map((project) => project.projectType)),
      ],
      statuses: [
        ...new Set(initialProjects.map((project) => project.projectStatus)),
      ],
      stages: [
        ...new Set(initialProjects.map((project) => project.lifecycleStage)),
      ],
    }),
    [initialProjects],
  );

  const filteredProjects = useMemo(() => {
    const query = filters.query.trim().toLocaleLowerCase();
    return initialProjects.filter((project) => {
      const searchable = [
        project.name,
        project.description,
        project.initiation.problemSummary,
        ...project.keywords,
      ]
        .join(" ")
        .toLocaleLowerCase();
      return (
        (!query || searchable.includes(query)) &&
        (filters.projectType === "all" ||
          project.projectType === filters.projectType) &&
        (filters.projectStatus === "all" ||
          project.projectStatus === filters.projectStatus) &&
        (filters.lifecycleStage === "all" ||
          project.lifecycleStage === filters.lifecycleStage)
      );
    });
  }, [filters, initialProjects]);

  useEffect(() => {
    if (mode !== "workspace") return;
    let active = true;

    async function refresh() {
      try {
        const response = await fetch("/api/projects/status", {
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Runtime status is unavailable.");
        const data = (await response.json()) as { statuses: RuntimeStatus[] };
        if (active) {
          setStatuses(
            Object.fromEntries(
              data.statuses.map((status) => [status.slug, status]),
            ),
          );
          setRuntimeError("");
        }
      } catch (error) {
        if (active) setRuntimeError((error as Error).message);
      }
    }

    void refresh();
    const interval = window.setInterval(refresh, 5000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [mode]);

  async function runtimeAction(slug: string, action: "run" | "stop") {
    const projectName =
      initialProjects.find((project) => project.slug === slug)?.name ?? slug;
    setPending(slug);
    setRuntimeError("");
    setStatuses((current) => ({
      ...current,
      [slug]: {
        slug,
        state: action === "run" ? "starting" : "stopped",
        message:
          action === "run"
            ? "Starting and checking project health…"
            : "Stopping…",
        localUrl: current[slug]?.localUrl ?? "",
        managed: action === "run",
      },
    }));
    try {
      const response = await fetch(`/api/projects/${slug}/${action}`, {
        method: "POST",
      });
      const data = (await response.json()) as RuntimeStatus & {
        error?: string;
      };
      if (!response.ok)
        throw new Error(data.error ?? `Could not ${action} project.`);
      setStatuses((current) => ({ ...current, [slug]: data }));
    } catch (error) {
      setRuntimeError(`${projectName}: ${(error as Error).message}`);
    } finally {
      setPending(null);
    }
  }

  return (
    <main>
      <header className="site-header">
        <div className="brand-lockup">
          {/* The title remains HTML text; the mark is intentionally replaceable. */}
          <Image
            src="/product-lab-mark.svg"
            alt=""
            width="48"
            height="48"
            priority
          />
          <div>
            <p className="eyebrow">Experiment portfolio</p>
            <p className="brand-title">Product Lab</p>
          </div>
        </div>
        <p className="mode-label">
          <span aria-hidden="true" className="mode-dot" />
          {mode === "workspace" ? "Local workspace" : "Portfolio view"}
        </p>
      </header>

      <section className="hero" aria-labelledby="collection-title">
        <div>
          <p className="eyebrow">Projects</p>
          <h1 id="collection-title">Ideas made tangible for learning.</h1>
          <p className="hero-copy">
            Explore each problem, its current learning stage, and the functional
            experience created to test it.
          </p>
        </div>
        <div
          className="collection-count"
          aria-label={`${initialProjects.length} projects`}
        >
          <strong>{initialProjects.length}</strong>
          <span>{initialProjects.length === 1 ? "project" : "projects"}</span>
        </div>
      </section>

      {initialProjects.length > 1 ? (
        <section className="filters" aria-label="Filter projects">
          <label className="search-field">
            <span>Search</span>
            <input
              type="search"
              value={filters.query}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  query: event.target.value,
                }))
              }
              placeholder="Name, problem, or keyword"
            />
          </label>
          <label>
            <span>Project type</span>
            <select
              value={filters.projectType}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  projectType: event.target.value,
                }))
              }
            >
              <option value="all">All types</option>
              {options.types.map((value) => (
                <option value={value} key={value}>
                  {typeLabels[value]}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Status</span>
            <select
              value={filters.projectStatus}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  projectStatus: event.target.value,
                }))
              }
            >
              <option value="all">All statuses</option>
              {options.statuses.map((value) => (
                <option value={value} key={value}>
                  {humanize(value)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Lifecycle stage</span>
            <select
              value={filters.lifecycleStage}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  lifecycleStage: event.target.value,
                }))
              }
            >
              <option value="all">All stages</option>
              {options.stages.map((value) => (
                <option value={value} key={value}>
                  {humanize(value)}
                </option>
              ))}
            </select>
          </label>
        </section>
      ) : null}

      <div className="runtime-announcement" role="status" aria-live="polite">
        {runtimeError}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        Showing {filteredProjects.length} of {initialProjects.length} projects.
      </p>

      {initialProjects.length === 0 ? (
        <section className="empty-state">
          <h2>No projects are registered yet.</h2>
          <p>
            Create a project with the canonical command-line generator to add it
            to this collection.
          </p>
        </section>
      ) : filteredProjects.length ? (
        <section className="project-grid" aria-label="Project collection">
          {filteredProjects.map((project) => {
            const status = statuses[project.slug];
            const href = projectHref(project, mode);
            const isRunning =
              status?.state === "running" ||
              status?.state === "running-external";
            const hasPortConflict = status?.state === "port-conflict";
            return (
              <article className="project-card" key={project.slug}>
                <ProjectMark project={project} />
                <div className="card-body">
                  <div className="card-kicker">
                    <span className="type-badge">
                      {typeLabels[project.projectType]}
                    </span>
                    <span>{humanize(project.projectStatus)}</span>
                  </div>
                  <h2>{project.name}</h2>
                  <p className="description">{project.description}</p>
                  <div className="problem">
                    <h3>Problem to solve</h3>
                    <p>
                      {project.initiation.problemSummary ||
                        "Problem input has not been provided."}
                    </p>
                  </div>
                  {project.keywords.length ? (
                    <ul className="keywords" aria-label="Keywords">
                      {project.keywords.map((keyword) => (
                        <li key={keyword}>{keyword}</li>
                      ))}
                    </ul>
                  ) : null}
                  <dl className="metadata">
                    <div>
                      <dt>Stage</dt>
                      <dd>{humanize(project.lifecycleStage)}</dd>
                    </div>
                    <div>
                      <dt>Current gate</dt>
                      <dd>{humanize(project.currentGate)}</dd>
                    </div>
                    <div>
                      <dt>Prototype</dt>
                      <dd>{humanize(project.prototypeStatus)}</dd>
                    </div>
                    <div>
                      <dt>Validation</dt>
                      <dd>{humanize(project.validationStatus)}</dd>
                    </div>
                  </dl>
                  <div className="next-action">
                    <span>Next action</span>
                    <p>{project.nextAction}</p>
                  </div>
                  <p className="dates">
                    Created {formatDate(project.createdAt)} · Updated{" "}
                    {formatDate(project.updatedAt)}
                  </p>
                </div>
                <footer className="card-actions">
                  {mode === "workspace" ? (
                    <>
                      {isRunning && href ? (
                        <a className="button button--primary" href={href}>
                          Open project
                        </a>
                      ) : (
                        <button
                          className="button button--primary"
                          type="button"
                          disabled={
                            pending === project.slug ||
                            status?.state === "starting" ||
                            hasPortConflict
                          }
                          onClick={() =>
                            void runtimeAction(project.slug, "run")
                          }
                        >
                          {pending === project.slug ||
                          status?.state === "starting"
                            ? "Starting…"
                            : hasPortConflict
                              ? "Port unavailable"
                              : "Run project"}
                        </button>
                      )}
                      {status?.managed && isRunning ? (
                        <button
                          className="button button--secondary"
                          type="button"
                          disabled={pending === project.slug}
                          onClick={() =>
                            void runtimeAction(project.slug, "stop")
                          }
                        >
                          Stop
                        </button>
                      ) : null}
                      <p className="runtime-status" aria-live="polite">
                        <span
                          className={`status-dot status-dot--${status?.state ?? "loading"}`}
                          aria-hidden="true"
                        />
                        {status?.message ?? "Checking local availability…"}
                      </p>
                      {status?.diagnostics ? (
                        <details>
                          <summary>Startup details</summary>
                          <pre>{status.diagnostics}</pre>
                        </details>
                      ) : null}
                    </>
                  ) : href ? (
                    <a className="button button--primary" href={href}>
                      View project
                    </a>
                  ) : (
                    <p className="unavailable">
                      A shareable project link is not available yet.
                    </p>
                  )}
                </footer>
              </article>
            );
          })}
        </section>
      ) : (
        <section className="empty-state">
          <h2>No projects match these filters.</h2>
          <p>
            Clear the current search and filters to return to the collection.
          </p>
          <button
            className="button button--secondary"
            type="button"
            onClick={() => setFilters(initialFilters)}
          >
            Clear filters
          </button>
        </section>
      )}
    </main>
  );
}
