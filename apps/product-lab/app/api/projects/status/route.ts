import { NextResponse } from "next/server";

import { getDashboardMode, getProjects } from "@/lib/projects";
import { runtimeStatus } from "@/lib/runtime";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (getDashboardMode() !== "workspace") {
    return NextResponse.json(
      { error: "Runtime controls are unavailable." },
      { status: 404 },
    );
  }

  try {
    const projects = await getProjects();
    const statuses = await Promise.all(
      projects.map((project) => runtimeStatus(project.slug)),
    );
    return NextResponse.json({ statuses });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 },
    );
  }
}
