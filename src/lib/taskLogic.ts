import type {
  Agent,
  AgentContributor,
  AgentTask,
  PermissionScope,
  ReadinessScore,
  ReviewEvaluation,
  RiskLevel,
  TaskStatus
} from "./types";

export function scoreTaskReadiness(input: {
  title: string;
  objective: string;
  acceptanceCriteria: string[];
  contextSummary?: string;
  contextLinks?: unknown[];
  plan?: string[];
  permissions?: PermissionScope;
}): ReadinessScore {
  const issues: string[] = [];
  const title = input.title.trim();
  const objective = input.objective.trim();
  const criteria = input.acceptanceCriteria.filter(Boolean);
  const plan = input.plan?.filter(Boolean) ?? [];
  const contextSummary = input.contextSummary?.trim() ?? "";
  const contextLinks = input.contextLinks ?? [];
  const permissions = input.permissions;

  const vagueWords = ["improve", "better", "optimize", "fix", "clean up", "enhance"];
  const vaguePenalty = vagueWords.some((word) => `${title} ${objective}`.toLowerCase().includes(word)) ? 18 : 0;

  const clarity = clamp(
    45 +
      (title.length > 16 ? 14 : 0) +
      (objective.length > 60 ? 24 : objective.length > 30 ? 12 : 0) +
      (criteria.length > 0 ? 10 : 0) -
      vaguePenalty
  );
  if (clarity < 70) issues.push("Clarify the task objective with a specific deliverable and user-visible outcome.");

  const completeness = clamp(
    35 +
      Math.min(criteria.length, 5) * 8 +
      (contextSummary.length > 40 ? 15 : 0) +
      (contextLinks.length > 0 ? 8 : 0) +
      (plan.length >= 3 ? 12 : 0)
  );
  if (criteria.length < 3) issues.push("Add at least three acceptance criteria.");
  if (contextSummary.length < 30 && contextLinks.length === 0) issues.push("Add context summary or source links.");

  const testability = clamp(
    40 +
      criteria.filter((criterion) => /test|verify|show|render|copy|generate|score|open|paste|pass/i.test(criterion)).length * 10 +
      (criteria.length >= 3 ? 12 : 0) +
      (plan.some((step) => /test|build|verify|screenshot/i.test(step)) ? 14 : 0)
  );
  if (testability < 70) issues.push("Describe how completion will be verified with tests, screenshots, or review evidence.");

  const contextSufficiency = clamp(
    30 +
      (contextSummary.length > 60 ? 24 : contextSummary.length > 20 ? 12 : 0) +
      (permissions?.allowedTools.length ? 10 : 0) +
      (permissions?.allowedPaths.length ? 10 : 0) +
      (permissions?.forbiddenTools.length ? 8 : 0) +
      Math.min(plan.length, 5) * 4
  );
  if (!permissions?.allowedTools.length || !permissions.allowedPaths.length) {
    issues.push("Define permission scope, allowed tools, and allowed paths.");
  }
  if (plan.length < 3) issues.push("Add a short implementation plan for the agent.");

  const overall = Math.round((clarity + completeness + testability + contextSufficiency) / 4);
  const ambiguityRisk = overall >= 80 ? "low" : overall >= 62 ? "medium" : "high";

  return {
    overall,
    clarity,
    completeness,
    testability,
    contextSufficiency,
    ambiguityRisk,
    issues
  };
}

export function generateSprintFromIdea(idea: string, constraint = "12-hour MVP"): AgentTask[] {
  const normalizedIdea = idea.trim() || "Build an AI-native product MVP";
  const createdAt = new Date("2026-05-13T12:00:00.000Z").toISOString();
  const specs: Array<{
    id: string;
    title: string;
    objective: string;
    role: Agent["type"];
    status: TaskStatus;
    risk: RiskLevel;
    phase: string;
    criteria: string[];
    plan: string[];
    verification: string[];
    nextAction: string;
  }> = [
    {
      id: "task_spec_to_sprint",
      title: "Generate sprint plan from product idea",
      objective: `Convert the product idea "${normalizedIdea}" into a structured sprint with epics, executable tasks, dependencies, acceptance criteria, risk, and suggested agent roles for a ${constraint}.`,
      role: "pm",
      status: "ready_for_agent",
      risk: "medium",
      phase: "Spec-to-Sprint",
      criteria: [
        "User can submit a product idea and constraint",
        "System generates at least five structured tasks",
        "Each generated task includes acceptance criteria, dependencies, risk, and suggested agent role",
        "Generated tasks can be pushed directly onto the AgentOps board"
      ],
      plan: [
        "Parse the product idea into core user workflows",
        "Split the workflow into implementation tasks",
        "Attach acceptance criteria and verification checklist to each task",
        "Score and sort tasks by readiness and execution phase"
      ],
      verification: [
        "Run sprint-generation unit test",
        "Generate demo sprint from the sample feedback-dashboard idea",
        "Confirm generated cards render on the board"
      ],
      nextAction: "Generate sprint JSON and inspect task quality"
    },
    {
      id: "task_readiness_linter",
      title: "Score requirements for agent readiness",
      objective:
        "Evaluate each generated task for clarity, completeness, testability, context sufficiency, and ambiguity risk before an AI agent can execute it.",
      role: "qa",
      status: "planning",
      risk: "low",
      phase: "Requirements Linter",
      criteria: [
        "Every task displays an overall readiness score",
        "Score breakdown includes clarity, completeness, testability, context sufficiency, and ambiguity risk",
        "Low-quality tasks show actionable issues",
        "Readiness filters expose weak tasks quickly"
      ],
      plan: [
        "Implement scoring rubric",
        "Render score badge and breakdown",
        "Highlight missing acceptance criteria, context, plan, or permissions",
        "Wire filters for low readiness and high risk"
      ],
      verification: [
        "Run low-quality task scoring unit test",
        "Confirm weak task receives low score and specific issues"
      ],
      nextAction: "Review low-scoring tasks and rewrite them"
    },
    {
      id: "task_rewrite_for_agent",
      title: "Rewrite weak task for agent execution",
      objective:
        "Transform ambiguous task descriptions into agent-executable instructions with objective, context, constraints, acceptance criteria, permissions, and verification checklist.",
      role: "pm",
      status: "backlog",
      risk: "medium",
      phase: "Task Rewrite",
      criteria: [
        "Rewrite action improves weak task objective and description",
        "Rewritten task contains at least three acceptance criteria",
        "Rewritten task includes permission scope and verification checklist",
        "Audit log records the rewrite event"
      ],
      plan: [
        "Detect missing task fields",
        "Generate structured replacement fields",
        "Re-score the rewritten task",
        "Append audit event and next action"
      ],
      verification: [
        "Run rewrite unit test",
        "Compare readiness score before and after rewrite"
      ],
      nextAction: "Rewrite and re-score the selected task"
    },
    {
      id: "task_agent_board",
      title: "Render AgentOps execution board",
      objective:
        "Display tasks across Backlog, Ready for Agent, Planning, Running, Needs Review, Verified Done, and Blocked with readiness, risk, owner, agent, evidence, and next action visible.",
      role: "frontend",
      status: "running",
      risk: "medium",
      phase: "AgentOps Board",
      criteria: [
        "Board renders all seven AgentOps columns",
        "Cards show title, owner, agent contributor, readiness score, risk, next action, and evidence status",
        "Clicking a card opens detailed task context",
        "Status controls move tasks between columns"
      ],
      plan: [
        "Create board column layout",
        "Build reusable task card",
        "Implement selected task state",
        "Add status transition controls"
      ],
      verification: [
        "Render seeded tasks in their correct columns",
        "Click card and verify details open",
        "Move a card and confirm the board updates"
      ],
      nextAction: "Inspect running task evidence"
    },
    {
      id: "task_agent_brief",
      title: "Generate coding-agent brief",
      objective:
        "Create a structured prompt for Cursor, Claude Code, Codex, Devin, GitHub Copilot coding agent, or a generic coding agent from a selected task.",
      role: "docs",
      status: "needs_review",
      risk: "low",
      phase: "Brief Agent",
      criteria: [
        "Brief includes objective, context, constraints, allowed tools, forbidden actions, acceptance criteria, and test plan",
        "User can select target agent style",
        "Copy-to-clipboard copies the generated prompt",
        "Prompt states when to ask for human approval"
      ],
      plan: [
        "Create prompt template",
        "Add agent target selector",
        "Implement modal and clipboard action",
        "Record audit event when brief is generated"
      ],
      verification: [
        "Run brief-generation unit test",
        "Copy generated brief from UI and confirm required sections are present"
      ],
      nextAction: "Copy brief into the selected coding agent"
    },
    {
      id: "task_review_output",
      title: "Evaluate agent output against evidence contract",
      objective:
        "Let the user paste PR links, diff summaries, test output, screenshots, or logs, then evaluate whether acceptance criteria and required evidence are satisfied.",
      role: "qa",
      status: "blocked",
      risk: "high",
      phase: "Review Output",
      criteria: [
        "Review form accepts pasted agent output or PR summary",
        "Evaluator maps evidence to each acceptance criterion",
        "Missing evidence keeps task in Needs Review",
        "Strong evidence recommends Verified Done"
      ],
      plan: [
        "Parse pasted output for tests, PRs, screenshots, and approval signals",
        "Compare output against acceptance criteria",
        "Return missing evidence and recommended status",
        "Append accepted evidence to the task"
      ],
      verification: [
        "Run review-output unit test for missing evidence",
        "Run review-output unit test for strong evidence",
        "Confirm UI updates recommended status"
      ],
      nextAction: "Paste agent output with test and PR evidence"
    }
  ];

  return specs.map((spec, index) =>
    buildTask({
      id: spec.id,
      title: spec.title,
      objective: spec.objective,
      description: `${spec.objective} This task is part of the ${constraint} path for: ${normalizedIdea}`,
      status: spec.status,
      phase: spec.phase,
      role: spec.role,
      riskLevel: spec.risk,
      acceptanceCriteria: spec.criteria,
      verificationChecklist: spec.verification,
      plan: spec.plan,
      contextSummary:
        "MVP uses a Next.js app with local state, typed AgentOps task objects, API routes for structured workflow actions, and optional LLM-backed generation.",
      dependencies: index === 0 ? [] : [specs[Math.max(0, index - 1)].id],
      nextAction: spec.nextAction,
      createdAt
    })
  );
}

export function rewriteTaskForAgent(task: AgentTask): AgentTask {
  const rewrittenCriteria =
    task.acceptanceCriteria.length >= 3
      ? task.acceptanceCriteria
      : [
          "Define the exact user-visible dashboard improvement before editing code",
          "Implement the smallest UI or workflow change that satisfies the approved objective",
          "Add or update verification evidence covering the changed behavior",
          "Document any assumptions or unresolved questions in the task audit log"
        ];

  const rewrittenPlan =
    task.plan.length >= 3
      ? task.plan
      : [
          "Inspect the current dashboard structure and relevant docs",
          "Confirm the specific deliverable, affected files, and acceptance criteria",
          "Implement the approved change in the scoped files only",
          "Run tests or capture UI evidence and map results to the acceptance criteria"
        ];

  const permissions = normalizePermissions(task.permissions);
  const objective =
    task.objective.length > 40 && !/improve dashboard/i.test(task.objective)
      ? task.objective
      : "Implement a specific, verified dashboard improvement by clarifying the target workflow, editing only approved UI files, and producing evidence for each acceptance criterion.";

  const updated: AgentTask = {
    ...task,
    objective,
    description:
      "Agent-executable rewrite: deliver the specified dashboard outcome, stay within the permission scope, ask before expanding scope, and provide test or screenshot evidence before requesting review.",
    status: task.status === "backlog" ? "ready_for_agent" : task.status,
    agentContributors:
      task.agentContributors.length > 0
        ? task.agentContributors
        : [agentContributorForRole(task.suggestedAgentRole === "generic" ? "frontend" : task.suggestedAgentRole)],
    acceptanceCriteria: rewrittenCriteria,
    verificationChecklist:
      task.verificationChecklist.length >= 3
        ? task.verificationChecklist
        : ["Run the relevant test or build command", "Capture screenshot or log evidence for UI changes", "Map output to every acceptance criterion"],
    contextSummary:
      task.contextSummary ||
      "Use the existing app structure, design conventions, and AgentOps task schema. Do not invent unrelated product scope.",
    permissions,
    plan: rewrittenPlan,
    readiness: scoreTaskReadiness({
      title: task.title,
      objective,
      acceptanceCriteria: rewrittenCriteria,
      contextSummary:
        task.contextSummary ||
        "Use the existing app structure, design conventions, and AgentOps task schema. Do not invent unrelated product scope.",
      contextLinks: task.contextLinks,
      plan: rewrittenPlan,
      permissions
    }),
    auditLog: [
      ...task.auditLog,
      {
        id: `${task.id}_audit_rewrite`,
        timestamp: new Date("2026-05-13T12:05:00.000Z").toISOString(),
        actor: "requirements_linter",
        event: "Rewrote task into agent-executable format"
      }
    ],
    nextAction: "Brief the selected coding agent"
  };

  return updated;
}

export function generateAgentBrief(task: AgentTask, agentTarget = "Codex"): string {
  return [
    `Target agent: ${agentTarget}`,
    "",
    "Objective",
    task.objective,
    "",
    "Context",
    task.contextSummary,
    task.contextLinks.length
      ? task.contextLinks.map((link) => `- ${link.label}: ${link.url}`).join("\n")
      : "- No external context links supplied; inspect the repository and ask before assuming missing product behavior.",
    "",
    "Constraints",
    `- Human accountable owner: ${task.humanOwner.name} (${task.humanOwner.role})`,
    `- Risk level: ${task.riskLevel}`,
    `- Allowed paths: ${task.permissions.allowedPaths.join(", ")}`,
    `- Protected paths: ${task.permissions.protectedPaths.join(", ")}`,
    `- Network access: ${task.permissions.networkAccess ? "allowed with care" : "not allowed unless explicitly approved"}`,
    `- Budget: ${task.permissions.maxMinutes} minutes / $${task.permissions.maxCostUsd}`,
    "- Ask for human approval before touching protected files, expanding scope, deleting data, deploying, merging, or changing auth/billing.",
    "",
    "Allowed tools",
    bulletList(task.permissions.allowedTools),
    "",
    "Forbidden actions",
    bulletList(task.permissions.forbiddenTools),
    "",
    "Acceptance criteria",
    bulletList(task.acceptanceCriteria),
    "",
    "Implementation plan",
    bulletList(task.plan),
    "",
    "Test plan",
    bulletList(task.verificationChecklist),
    "",
    "Expected output format",
    "1. Summary of changes",
    "2. Files changed",
    "3. Commands run and exact output summary",
    "4. Evidence mapped to each acceptance criterion",
    "5. Risks, assumptions, or blockers",
    "6. Human approval requested, if required"
  ].join("\n");
}

export function reviewAgentOutput(task: AgentTask, output: string): ReviewEvaluation {
  const normalized = output.toLowerCase();
  const hasPr = /https?:\/\/\S+\/pull\/\d+|pr:|pull request/i.test(output);
  const hasTests = /test[s]?:|npm test|vitest|passed|build passed|ci_status|lint/i.test(output);
  const hasScreenshot = /screenshot|screen shot|image|video|deploy/i.test(output);
  const hasHumanApproval = /human approval|reviewed by|approved by|reviewer approved/i.test(output);
  const missingEvidence: string[] = [];

  if (!hasPr) missingEvidence.push("PR or diff summary evidence is missing.");
  if (!hasTests) missingEvidence.push("Test, build, lint, or CI output is missing.");
  if (task.riskLevel !== "low" && !hasHumanApproval) missingEvidence.push("Human approval is required for medium or high risk work.");
  if (task.suggestedAgentRole === "frontend" && !hasScreenshot) missingEvidence.push("Screenshot or UI evidence is missing for frontend work.");

  const coverage = task.acceptanceCriteria.map((criterion) => {
    const tokens = importantTokens(criterion);
    const matchedTokens = tokens.filter((token) => normalized.includes(token));
    const satisfied = matchedTokens.length >= Math.min(2, tokens.length) || normalized.includes(criterion.toLowerCase());
    return {
      criterion,
      satisfied,
      evidence: satisfied ? `Matched evidence terms: ${matchedTokens.join(", ") || criterion}` : "No matching evidence found"
    };
  });

  const uncovered = coverage.filter((item) => !item.satisfied).length;
  if (uncovered > 0) {
    missingEvidence.push(`${uncovered} acceptance criterion${uncovered === 1 ? " is" : " are"} not explicitly covered.`);
  }

  const recommendedStatus: TaskStatus = missingEvidence.length === 0 ? "verified_done" : "needs_review";

  return {
    recommendedStatus,
    coverage,
    missingEvidence,
    riskLevel: missingEvidence.length > 2 ? "high" : missingEvidence.length > 0 ? "medium" : "low",
    summary:
      recommendedStatus === "verified_done"
        ? "All required evidence is present and acceptance criteria are covered."
        : "Keep this task in review until missing evidence is provided.",
    humanReviewRequired: task.riskLevel !== "low" || missingEvidence.length > 0
  };
}

function buildTask(input: {
  id: string;
  title: string;
  objective: string;
  description: string;
  status: TaskStatus;
  phase: string;
  role: Agent["type"];
  riskLevel: RiskLevel;
  acceptanceCriteria: string[];
  verificationChecklist: string[];
  plan: string[];
  contextSummary: string;
  dependencies: string[];
  nextAction: string;
  createdAt: string;
}): AgentTask {
  const permissions = defaultPermissions(input.role, input.riskLevel);
  const readiness = scoreTaskReadiness({
    title: input.title,
    objective: input.objective,
    acceptanceCriteria: input.acceptanceCriteria,
    contextSummary: input.contextSummary,
    contextLinks: [{ type: "doc", label: "Recommended MVP", url: "docs/RECOMMENDED_MVP.md" }],
    plan: input.plan,
    permissions
  });

  return {
    id: input.id,
    title: input.title,
    objective: input.objective,
    description: input.description,
    status: input.status,
    phase: input.phase,
    humanOwner: { id: "owner_antonio", name: "Antonio", role: "Product owner" },
    agentContributors: [agentContributorForRole(input.role)],
    suggestedAgentRole: input.role,
    readiness,
    riskLevel: input.riskLevel,
    riskReasons: riskReasonsFor(input.riskLevel),
    acceptanceCriteria: input.acceptanceCriteria,
    verificationChecklist: input.verificationChecklist,
    contextSummary: input.contextSummary,
    contextLinks: [
      { type: "doc", label: "Recommended MVP", url: "docs/RECOMMENDED_MVP.md" },
      { type: "doc", label: "Agent-ready schema", url: "docs/AGENT_READY_TASK_SCHEMA.md" }
    ],
    dependencies: input.dependencies,
    permissions,
    plan: input.plan,
    artifacts:
      input.status === "needs_review"
        ? [
            {
              type: "pull_request",
              label: "Draft implementation PR",
              url: "https://github.com/example/agentops-board/pull/12",
              status: "open"
            }
          ]
        : [],
    evidence:
      input.status === "verified_done"
        ? [
            {
              id: `${input.id}_evidence_tests`,
              type: "unit_test_output",
              source: "pasted_log",
              summary: "Unit tests passed",
              accepted: true,
              createdAt: input.createdAt
            }
          ]
        : [],
    auditLog: [
      {
        id: `${input.id}_audit_created`,
        timestamp: input.createdAt,
        actor: "spec_to_sprint",
        event: "Task created from product idea"
      }
    ],
    nextAction: input.nextAction
  };
}

function defaultPermissions(role: Agent["type"], riskLevel: RiskLevel): PermissionScope {
  const commonTools = ["read_files", "edit_files", "run_tests"];
  const rolePaths: Record<Agent["type"], string[]> = {
    frontend: ["src/app/**", "src/components/**", "src/styles/**", "tests/**"],
    backend: ["src/app/api/**", "src/lib/**", "tests/**"],
    qa: ["tests/**", "src/lib/**", "src/components/**"],
    docs: ["docs/**", "README.md", "src/components/**"],
    research: ["docs/**", "src/lib/**"],
    pm: ["src/lib/**", "src/components/**", "docs/**"],
    generic: ["src/**", "tests/**"]
  };

  return {
    allowedTools: riskLevel === "high" ? ["read_files", "run_tests", "draft_changes"] : commonTools,
    forbiddenTools: ["deploy_production", "delete_database", "edit_secrets", "merge_without_review"],
    allowedPaths: rolePaths[role],
    protectedPaths: [".env", "infra/**", "prisma/migrations/**", "billing/**", "auth/**"],
    networkAccess: false,
    maxMinutes: riskLevel === "high" ? 30 : 45,
    maxCostUsd: riskLevel === "high" ? 2 : 3
  };
}

function normalizePermissions(permissions: PermissionScope): PermissionScope {
  return {
    allowedTools: permissions.allowedTools.length ? permissions.allowedTools : ["read_files", "edit_files", "run_tests"],
    forbiddenTools: permissions.forbiddenTools.length
      ? permissions.forbiddenTools
      : ["deploy_production", "delete_database", "edit_secrets", "merge_without_review"],
    allowedPaths: permissions.allowedPaths.length ? permissions.allowedPaths : ["src/components/**", "src/lib/**", "tests/**"],
    protectedPaths: permissions.protectedPaths.length ? permissions.protectedPaths : [".env", "infra/**"],
    networkAccess: permissions.networkAccess,
    maxMinutes: permissions.maxMinutes || 45,
    maxCostUsd: permissions.maxCostUsd || 3
  };
}

function agentContributorForRole(role: Agent["type"]): AgentContributor {
  const labels: Record<Agent["type"], string> = {
    frontend: "Frontend coding agent",
    backend: "Backend/API agent",
    qa: "QA verification agent",
    docs: "Documentation agent",
    research: "Research agent",
    pm: "PM planning agent",
    generic: "Generic coding agent"
  };

  return {
    id: `agent_${role}`,
    name: labels[role],
    role,
    status: "suggested"
  };
}

function riskReasonsFor(riskLevel: RiskLevel): string[] {
  if (riskLevel === "high") {
    return ["Output may affect verification policy or task status", "Human review is required before marking done"];
  }

  if (riskLevel === "medium") {
    return ["Scope requires clear acceptance criteria and evidence mapping"];
  }

  return ["Low blast radius and reversible local state changes"];
}

function bulletList(items: string[]): string {
  return items.length ? items.map((item) => `- ${item}`).join("\n") : "- None specified";
}

function importantTokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 4 && !["every", "includes", "criteria", "generated", "structured"].includes(token))
    .slice(0, 6);
}

function clamp(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}
