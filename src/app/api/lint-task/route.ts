import { NextResponse } from "next/server";
import { scoreTaskReadiness } from "@/lib/taskLogic";
import type { AgentTask } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { task?: AgentTask };

  if (!body.task) {
    return NextResponse.json({ error: "Missing task" }, { status: 400 });
  }

  return NextResponse.json({
    readiness: scoreTaskReadiness({
      title: body.task.title,
      objective: body.task.objective,
      acceptanceCriteria: body.task.acceptanceCriteria,
      contextSummary: body.task.contextSummary,
      contextLinks: body.task.contextLinks,
      plan: body.task.plan,
      permissions: body.task.permissions
    })
  });
}
