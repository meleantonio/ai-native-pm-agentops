import { NextResponse } from "next/server";
import { reviewAgentOutput } from "@/lib/taskLogic";
import type { AgentTask } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { task?: AgentTask; output?: string };

  if (!body.task) {
    return NextResponse.json({ error: "Missing task" }, { status: 400 });
  }

  return NextResponse.json({ evaluation: reviewAgentOutput(body.task, body.output || "") });
}
