import { NextResponse } from "next/server";

import { hasTrustedOrigin } from "@/lib/request";
import { startProject } from "@/lib/runtime";

export const runtime = "nodejs";

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  if (!hasTrustedOrigin(request)) {
    return NextResponse.json(
      { error: "Untrusted request origin." },
      { status: 403 },
    );
  }
  try {
    return NextResponse.json(await startProject((await context.params).slug));
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 409 },
    );
  }
}
