import { generateSprintFromIdea } from "./taskLogic";
import type { Agent, AgentTask } from "./types";

export const sampleIdea =
  "Build a lightweight customer feedback dashboard for a B2B SaaS founder. Users can upload CSV feedback, cluster themes, and create roadmap tasks.";

export const agents: Agent[] = [
  {
    id: "agent_frontend",
    name: "Frontend coding agent",
    type: "frontend",
    capabilities: ["React UI", "responsive layout", "stateful forms", "browser QA"],
    preferredTaskTypes: ["board UI", "modals", "CSV preview"],
    permissionProfile: "Low-risk write",
    averageSuccessScore: 87,
    averageReviewBurden: "medium"
  },
  {
    id: "agent_backend",
    name: "Backend/API agent",
    type: "backend",
    capabilities: ["API routes", "JSON schemas", "LLM prompts", "data validation"],
    preferredTaskTypes: ["server actions", "generation routes", "review evaluators"],
    permissionProfile: "Execution with review",
    averageSuccessScore: 84,
    averageReviewBurden: "medium"
  },
  {
    id: "agent_qa",
    name: "QA verification agent",
    type: "qa",
    capabilities: ["test planning", "evidence review", "risk analysis"],
    preferredTaskTypes: ["readiness linting", "acceptance coverage", "CI review"],
    permissionProfile: "Read-only planning",
    averageSuccessScore: 91,
    averageReviewBurden: "low"
  },
  {
    id: "agent_pm",
    name: "PM planning agent",
    type: "pm",
    capabilities: ["task decomposition", "acceptance criteria", "agent briefs"],
    preferredTaskTypes: ["spec-to-sprint", "task rewrite", "stakeholder summaries"],
    permissionProfile: "Draft only",
    averageSuccessScore: 89,
    averageReviewBurden: "low"
  }
];

export const seedTasks: AgentTask[] = [
  ...generateSprintFromIdea(sampleIdea, "12-hour MVP"),
  {
    ...generateSprintFromIdea("Deploy AgentOps Board demo to Vercel", "demo deploy")[0],
    id: "task_deploy_demo",
    title: "Deploy live demo and verify URL",
    objective:
      "Deploy the AgentOps Board demo to a hosted URL, verify sprint generation, briefing, and output review on the live environment, and capture evidence.",
    description:
      "Ship the demo only after build, typecheck, unit tests, and core browser workflow are verified locally.",
    status: "needs_review",
    phase: "Deploy",
    suggestedAgentRole: "backend",
    riskLevel: "medium",
    riskReasons: ["Live deployment requires environment variable handling and production verification"],
    acceptanceCriteria: [
      "Live URL loads the AgentOps Board",
      "Generate Sprint works on the deployed app",
      "Brief Agent and Review Output flows work on the deployed app",
      "Deployment evidence is recorded on the task"
    ],
    verificationChecklist: ["Run npm run build", "Open deployed URL", "Capture deploy URL and smoke-test output"],
    nextAction: "Verify hosted demo URL",
    evidence: [
      {
        id: "evidence_demo_placeholder",
        type: "deploy_url",
        source: "demo_seed",
        summary: "Seed task shows the required deploy evidence contract; replace with live URL after deployment.",
        accepted: false,
        createdAt: "2026-05-13T12:00:00.000Z"
      }
    ]
  }
];
