import { ProjectDashboard } from "@/components/project-dashboard";
import { getDashboardMode, getProjects } from "@/lib/projects";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const projects = await getProjects();
  const mode = getDashboardMode();

  return <ProjectDashboard initialProjects={projects} mode={mode} />;
}
