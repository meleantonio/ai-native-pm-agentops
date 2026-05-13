import { NextResponse } from "next/server";
import { rewriteTaskForAgent } from "@/lib/taskLogic";
import type { AgentTask } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { task?: AgentTask };

  if (!body.task) {
    return NextResponse.json({ error: "Missing task" }, { status: 400 });
  }

  return NextResponse.json({ task: rewriteTaskForAgent(body.task) });
}
