import { NextResponse } from "next/server";
import { generateAgentBrief } from "@/lib/taskLogic";
import type { AgentTask } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { task?: AgentTask; agentTarget?: string };

  if (!body.task) {
    return NextResponse.json({ error: "Missing task" }, { status: 400 });
  }

  return NextResponse.json({ brief: generateAgentBrief(body.task, body.agentTarget || "Codex") });
}
