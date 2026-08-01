import { promises as fs } from "node:fs";
import path from "node:path";

import { NextResponse } from "next/server";

import { getProject, getRepoRoot } from "@/lib/projects";

export const runtime = "nodejs";

const contentTypes: Record<string, string> = {
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const project = await getProject((await context.params).slug);
  if (!project?.cardImage) {
    return NextResponse.json(
      { error: "Project image not found." },
      { status: 404 },
    );
  }

  const relativePath = project.cardImage.path;
  if (
    path.isAbsolute(relativePath) ||
    relativePath.split(path.sep).includes("..")
  ) {
    return NextResponse.json(
      { error: "Invalid project image path." },
      { status: 400 },
    );
  }

  const contentType = contentTypes[path.extname(relativePath).toLowerCase()];
  if (!contentType) {
    return NextResponse.json(
      { error: "Unsupported project image type." },
      { status: 415 },
    );
  }

  try {
    const image = await fs.readFile(
      path.join(getRepoRoot(), "apps", project.slug, relativePath),
    );
    return new NextResponse(image, {
      headers: {
        "Cache-Control": "public, max-age=300",
        "Content-Type": contentType,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Project image not found." },
      { status: 404 },
    );
  }
}
