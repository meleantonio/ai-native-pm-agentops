import { describe, expect, it } from "vitest";
import {
  generateAgentBrief,
  generateSprintFromIdea,
  reviewAgentOutput,
  rewriteTaskForAgent,
  scoreTaskReadiness
} from "../src/lib/taskLogic";
import type { AgentTask } from "../src/lib/types";

function weakTask(): AgentTask {
  const readiness = scoreTaskReadiness({
    title: "Improve dashboard",
    objective: "Improve dashboard",
    acceptanceCriteria: [],
    contextSummary: "",
    contextLinks: [],
    plan: [],
    permissions: {
      allowedTools: [],
      forbiddenTools: [],
      allowedPaths: [],
      protectedPaths: [],
      networkAccess: false,
      maxMinutes: 0,
      maxCostUsd: 0
    }
  });

  return {
    id: "task_weak",
    title: "Improve dashboard",
    objective: "Improve dashboard",
    description: "Make it better.",
    status: "backlog",
    phase: "Requirements",
    humanOwner: { id: "owner_1", name: "Antonio", role: "Founder" },
    agentContributors: [],
    suggestedAgentRole: "generic",
    readiness,
    riskLevel: "medium",
    riskReasons: ["Ambiguous scope"],
    acceptanceCriteria: [],
    verificationChecklist: [],
    contextSummary: "",
    contextLinks: [],
    dependencies: [],
    permissions: {
      allowedTools: [],
      forbiddenTools: [],
      allowedPaths: [],
      protectedPaths: [],
      networkAccess: false,
      maxMinutes: 0,
      maxCostUsd: 0
    },
    plan: [],
    artifacts: [],
    evidence: [],
    auditLog: [],
    nextAction: "Clarify the requirement"
  };
}

describe("AgentOps workflow logic", () => {
  it("generates a sprint with at least five agent-ready tasks from a vague idea", () => {
    const tasks = generateSprintFromIdea(
      "Build a lightweight customer feedback dashboard. Users upload CSV feedback, cluster themes, and create roadmap tasks.",
      "12-hour MVP"
    );

    expect(tasks.length).toBeGreaterThanOrEqual(5);
    expect(tasks.every((task) => task.acceptanceCriteria.length >= 3)).toBe(true);
    expect(tasks.every((task) => task.verificationChecklist.length >= 2)).toBe(true);
    expect(tasks.every((task) => task.suggestedAgentRole.length > 0)).toBe(true);
  });

  it("scores vague tasks low and reports actionable readiness issues", () => {
    const score = scoreTaskReadiness({
      title: "Improve dashboard",
      objective: "Improve dashboard",
      acceptanceCriteria: [],
      contextSummary: "",
      contextLinks: [],
      plan: [],
      permissions: {
        allowedTools: [],
        forbiddenTools: [],
        allowedPaths: [],
        protectedPaths: [],
        networkAccess: false,
        maxMinutes: 0,
        maxCostUsd: 0
      }
    });

    expect(score.overall).toBeLessThan(60);
    expect(score.ambiguityRisk).toBe("high");
    expect(score.issues.join(" ")).toMatch(/acceptance criteria|context|plan|permission/i);
  });

  it("rewrites weak tasks into executable agent tasks with a higher readiness score", () => {
    const rewritten = rewriteTaskForAgent(weakTask());

    expect(rewritten.objective).toMatch(/specific|implement|deliver|verify/i);
    expect(rewritten.acceptanceCriteria.length).toBeGreaterThanOrEqual(3);
    expect(rewritten.verificationChecklist.length).toBeGreaterThanOrEqual(3);
    expect(rewritten.permissions.allowedTools.length).toBeGreaterThan(0);
    expect(rewritten.readiness.overall).toBeGreaterThan(weakTask().readiness.overall);
  });

  it("generates a coding-agent brief with constraints, tools, criteria, and expected output", () => {
    const task = generateSprintFromIdea("Build the AgentOps Board MVP", "12-hour MVP")[0];
    const brief = generateAgentBrief(task, "Codex");

    expect(brief).toContain("Objective");
    expect(brief).toContain("Allowed tools");
    expect(brief).toContain("Forbidden actions");
    expect(brief).toContain("Acceptance criteria");
    expect(brief).toContain("Test plan");
    expect(brief).toContain("Expected output format");
    expect(brief).toContain("Codex");
  });

  it("keeps incomplete agent output in review and recommends verified done only with strong evidence", () => {
    const task = generateSprintFromIdea("Build the AgentOps Board MVP", "12-hour MVP")[0];
    const incomplete = reviewAgentOutput(task, "Implemented the feature.");

    expect(incomplete.recommendedStatus).toBe("needs_review");
    expect(incomplete.missingEvidence.length).toBeGreaterThan(0);

    const strong = reviewAgentOutput(
      task,
      `PR: https://github.com/example/repo/pull/12
Tests: npm test passed, npm run build passed
Screenshot: dashboard.png
Summary: implemented ${task.acceptanceCriteria.join("; ")}
Human approval: reviewed by PM`
    );

    expect(strong.recommendedStatus).toBe("verified_done");
    expect(strong.missingEvidence).toEqual([]);
  });
});
