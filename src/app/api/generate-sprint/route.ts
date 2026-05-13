import { NextResponse } from "next/server";
import { generateSprintFromIdea } from "@/lib/taskLogic";
import { generateStrictJson } from "@/lib/llm";
import type { AgentTask } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { idea?: string; constraint?: string };
  const idea = body.idea || "Build the AgentOps Board MVP";
  const constraint = body.constraint || "12-hour MVP";
  const fallback = { tasks: generateSprintFromIdea(idea, constraint) };

  const result = await generateStrictJson<{ tasks: AgentTask[] }>({
    system:
      "You generate strict JSON sprint tasks for an AI-native project-management board. Preserve the AgentTask shape supplied in the fallback.",
    prompt: `Create a sprint from this idea: ${idea}. Constraint: ${constraint}.`,
    fallback
  });

  return NextResponse.json(result);
}
