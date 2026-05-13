export type TaskStatus =
  | "backlog"
  | "ready_for_agent"
  | "planning"
  | "running"
  | "needs_review"
  | "verified_done"
  | "blocked";

export type RiskLevel = "low" | "medium" | "high";
export type AmbiguityRisk = "low" | "medium" | "high";

export interface Agent {
  id: string;
  name: string;
  type: "frontend" | "backend" | "qa" | "docs" | "research" | "pm" | "generic";
  capabilities: string[];
  preferredTaskTypes: string[];
  permissionProfile: string;
  averageSuccessScore: number;
  averageReviewBurden: "low" | "medium" | "high";
}

export interface AgentContributor {
  id: string;
  name: string;
  role: Agent["type"];
  status: "suggested" | "briefed" | "running" | "reviewing" | "complete";
}

export interface HumanOwner {
  id: string;
  name: string;
  role: string;
}

export interface ReadinessScore {
  overall: number;
  clarity: number;
  completeness: number;
  testability: number;
  contextSufficiency: number;
  ambiguityRisk: AmbiguityRisk;
  issues: string[];
}

export interface PermissionScope {
  allowedTools: string[];
  forbiddenTools: string[];
  allowedPaths: string[];
  protectedPaths: string[];
  networkAccess: boolean;
  maxMinutes: number;
  maxCostUsd: number;
}

export interface Evidence {
  id: string;
  type:
    | "unit_test_output"
    | "ci_status"
    | "lint_output"
    | "pull_request"
    | "code_diff_summary"
    | "screenshot"
    | "deploy_url"
    | "human_approval"
    | "log";
  source: string;
  summary: string;
  accepted: boolean;
  createdAt: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  actor: string;
  event: string;
}

export interface ContextLink {
  type: "repo" | "doc" | "issue" | "design" | "artifact";
  label: string;
  url: string;
}

export interface Artifact {
  type: "pull_request" | "branch" | "deploy" | "doc" | "screenshot";
  label: string;
  url: string;
  status: "draft" | "open" | "merged" | "failed" | "accepted";
}

export interface AgentTask {
  id: string;
  title: string;
  objective: string;
  description: string;
  status: TaskStatus;
  phase: string;
  humanOwner: HumanOwner;
  agentContributors: AgentContributor[];
  suggestedAgentRole: Agent["type"];
  readiness: ReadinessScore;
  riskLevel: RiskLevel;
  riskReasons: string[];
  acceptanceCriteria: string[];
  verificationChecklist: string[];
  contextSummary: string;
  contextLinks: ContextLink[];
  dependencies: string[];
  permissions: PermissionScope;
  plan: string[];
  artifacts: Artifact[];
  evidence: Evidence[];
  auditLog: AuditEvent[];
  nextAction: string;
}

export interface ReviewEvaluation {
  recommendedStatus: TaskStatus;
  coverage: Array<{
    criterion: string;
    satisfied: boolean;
    evidence: string;
  }>;
  missingEvidence: string[];
  riskLevel: RiskLevel;
  summary: string;
  humanReviewRequired: boolean;
}
