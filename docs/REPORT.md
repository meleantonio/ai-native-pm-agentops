# Research Report: AI-Native Project Management for the Agentic Work Era

Date: 2026-05-13

## Executive summary

Current project-management tools are rapidly adding AI assistants, automation, and MCP/API access, but most still assume humans are the primary executors of work. They track tasks, owners, statuses, dates, and comments. In an agentic development environment, the more important questions become:

- Is this task clear enough for an AI agent to execute?
- Which agent should do it?
- What context and permissions does the agent need?
- What plan did the agent produce before acting?
- What tools/files/repos/environments may the agent touch?
- What evidence proves the work is complete?
- Which human remains accountable?
- What requires approval before status changes or merges?
- How do we audit and reverse agent actions?

The opportunity is therefore not to build a prettier Jira, Linear, Asana, Trello, or GitHub Projects clone. The opportunity is to build an AgentOps layer for project execution: a control plane that turns human intent into agent-ready work, routes that work to agents, tracks execution, enforces policy, captures proof, and keeps humans in the accountability loop.

Recommended hackathon direction: build an `AgentOps Board` with integrated `Spec-to-Sprint` and `Requirements Linter` flows. It is visual, demoable, hackathon-feasible, and clearly differentiated from existing PM tools.

---

## 1. Market shift: from task tracking to agent orchestration

The software development workflow is changing from:

`PM writes ticket -> engineer implements -> PM tracks status`

Toward:

`PM/founder states goal -> AI decomposes work -> agents execute -> humans review exceptions, approvals, and strategy`

Coding agents are already able to plan, edit files, run commands, open pull requests, fix CI, and operate from GitHub, IDEs, CLIs, Slack/Teams, and PM systems. The PM bottleneck moves from manually assigning and tracking human tasks to:

- defining unambiguous goals;
- decomposing work into safe execution units;
- granting scoped autonomy;
- coordinating parallel agents;
- resolving ambiguity and blockers;
- verifying evidence;
- preserving accountability and auditability.

This creates a new category: AI-native PM / AgentOps for product development.

---

## 2. Current PM tools: strengths, weaknesses, and agent-readiness gaps

### 2.1 GitHub Projects

Strengths:

- Deeply integrated with issues and pull requests.
- Strong for engineering teams already living in GitHub.
- Supports tables, boards, roadmaps/timelines, fields, charts, templates, status updates, and automation.
- GraphQL API and GitHub Actions enable programmable automation.

Pain points:

- Primarily issue/PR-centered; weaker for cross-functional work and non-code artifacts.
- Rich agent execution concepts must be forced into comments or custom fields.
- Custom fields can become insufficient for metadata-heavy agent workflows.
- The planning layer is not the same as an execution-governance layer.

Agent-readiness gaps:

- No first-class `agent run`, `agent plan`, `agent permission scope`, `agent confidence`, `execution trace`, or `verification evidence` object.
- Status can be manually or automatically updated without proof that acceptance criteria were met.
- Cross-repo initiatives and multi-agent coordination are awkward.

Opportunity:

Build an overlay that converts GitHub issues into agent-executable tasks, tracks plans/PRs/tests as evidence, and only marks work done after verification.

Source: https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects

---

### 2.2 Asana

Strengths:

- Mature work-management system with projects, portfolios, rules, custom workflows, and enterprise controls.
- AI features include AI teammates, AI Studio, smart workflows, and smart assists.
- Strong business-work orientation beyond software.
- Asana MCP server exposes the Asana Work Graph to AI assistants.

Pain points:

- Can become configuration-heavy: projects, portfolios, rules, fields, permissions, templates.
- Rules are useful but still mostly trigger/action automation, not autonomous management.
- Advanced workflow features are tier-gated.

Agent-readiness gaps:

- Human-defined workflows remain central.
- Missing native delegation contracts: success criteria, allowed tools, approval gates, reasoning trace, rollback plan, and evidence-based completion.
- AI teammate UX does not fully solve external coding-agent orchestration.

Opportunity:

An `agent delegation card` that wraps an Asana task with scope, context, tool permissions, plan approval, execution evidence, and human sign-off.

Sources:

- https://asana.com/product/ai
- https://help.asana.com/s/article/rules?language=en_US
- https://developers.asana.com/docs/mcp-server
- https://developers.asana.com/docs/rate-limits

---

### 2.3 Trello

Strengths:

- Simple, visual, low-friction Kanban.
- Easy mental model: boards, lists, cards.
- Built-in automation handles repetitive moves/updates.

Pain points:

- Too flat for complex dependencies, portfolios, rigorous verification, or multi-agent coordination.
- Automation is rule-based and quota-limited.
- Weak native support for acceptance tests, artifact proof, or detailed requirements.

Agent-readiness gaps:

- Trello cards are easy for agents to manipulate but semantically thin.
- No native primitives for context packs, permitted tools, generated plans, confidence, or verification evidence.

Opportunity:

A Trello-like agent Kanban: keep the simplicity of cards, but add hidden agent semantics such as readiness, context, plan, artifacts, and approval state.

Source: https://support.atlassian.com/trello/docs/automation-overview/

---

### 2.4 Jira / Atlassian

Strengths:

- Deep issue tracking, workflow customization, boards, reports, dashboards, JQL, permissions, and advanced planning.
- Strong enterprise adoption.
- Atlassian Rovo emphasizes organizational context through the Teamwork Graph, connectors, and agents.
- Forge enables custom Rovo agents.

Pain points:

- Power creates admin overhead: workflows, issue types, schemes, fields, permissions, boards, automations.
- Often optimized for process compliance rather than reducing PM labor.
- Custom schemas vary by team, making AI-agent interpretation brittle.

Agent-readiness gaps:

- Access to organizational context is useful, but agents need normalized execution semantics.
- Need first-class tracking of why an agent acted, what it touched, and what evidence supports completion.
- Enterprise permission models are necessary but not sufficient for per-task autonomy control.

Opportunity:

A Jira agent-control dashboard that proposes workflow moves, generates PRD/test subtasks, detects stale/blocked work, and requires approval for risky transitions.

Sources:

- https://www.atlassian.com/software/jira/guides/getting-started/basics
- https://www.atlassian.com/software/rovo
- https://developer.atlassian.com/platform/forge/build-a-hello-world-rovo-agent/

---

### 2.5 Linear

Strengths:

- Fast, opinionated issue/project tracker for product and engineering teams.
- Strong project model with issues, documents, milestones, dependencies, status, graphs, labels, templates.
- MCP server provides secure access for AI agents.
- Linear Agents positions AI agents as teammates/contributors that can be assigned, mentioned, and added to projects.
- Human remains primary assignee while agent is added as contributor — a strong accountability model.

Pain points:

- Less general-purpose for broad enterprise workflows.
- Opinionated model may not fit process-heavy organizations.
- Best for product/engineering execution, less for rich cross-department work.

Agent-readiness gaps:

- Linear is one of the most advanced incumbents conceptually, but deeper governance remains open:
  - task-agent matching;
  - risk scoring;
  - approval policies;
  - execution evidence;
  - agent capability registry;
  - multi-agent dependency maps;
  - cost and quality analytics.

Opportunity:

A Linear-native agent scrum master: decompose specs into issues, detect blockers, write updates, propose cycle changes, and generate verification checklists.

Sources:

- https://linear.app/docs/projects
- https://linear.app/docs/mcp
- https://linear.app/agents

---

### 2.6 Notion

Strengths:

- Flexible workspace for docs, wiki, databases, projects, automations, charts, dependencies, sprints, and integrations.
- Strong knowledge-context layer: docs and project work live together.
- Notion MCP connects AI agents to the workspace.
- Notion AI can answer using workspace, connected apps, and web; create docs/databases; summarize meetings; and autofill insights.

Pain points:

- Extreme flexibility creates inconsistent databases and informal schemas.
- Teams often reinvent PM conventions.
- API/block/database structure can complicate high-frequency agent operations.

Agent-readiness gaps:

- Flexible docs are great for context but weak as strict execution contracts.
- Agents need normalized schemas, provenance, and stable definitions of done.
- Need visibility into which AI changed which page/property, why, and using what evidence.

Opportunity:

A Notion `agent workspace compiler`: turn messy docs into structured tasks, dependencies, owners, acceptance criteria, and an agent-ready dashboard.

Sources:

- https://www.notion.com/product/projects
- https://developers.notion.com/guides/mcp/overview
- https://developers.notion.com/reference/request-limits
- https://www.notion.com/help/notion-ai-security-practices

---

### 2.7 ClickUp

Strengths:

- All-in-one positioning across tasks, docs, chat, decisions, dashboards, and knowledge.
- ClickUp Brain claims to index tasks, docs, chat, and decisions and understand connections.
- Public API, webhooks, OAuth, and MCP support.

Pain points:

- Breadth creates complexity and clutter.
- Object model can become inconsistent without strong conventions.
- Agent quality depends heavily on workspace hygiene and permission discipline.

Agent-readiness gaps:

- Retrieval over work context is not enough; autonomous execution needs safety, gates, and evidence.
- Need action-level audit logs and permission scopes beyond ordinary user permissions.

Opportunity:

A ClickUp-compatible agent runbook: map every autonomous action to task/doc/chat context and produce a signed execution log plus approval queue.

Sources:

- https://clickup.com/brain
- https://developer.clickup.com/

---

### 2.8 monday.com

Strengths:

- Visual work OS with boards, automations, dashboards, docs, forms, integrations, and business apps.
- MCP positioning connects AI tools like Claude, Cursor, ChatGPT, and Microsoft Copilot to monday.com.
- AI tools can update data, create tasks, provide analysis, and act on behalf of users, with permissions following the user account.

Pain points:

- Broad configurability can produce inconsistent boards and unclear schemas.
- Visual boards are useful for humans but often semantically underspecified for agents.
- User-permission inheritance is necessary but insufficient for safe autonomous action.

Agent-readiness gaps:

- Need task-level intent scopes, dry-run previews, reversible mutations, risk grading, affected-automation previews, and audit trails.

Opportunity:

A monday MCP safety layer: before an AI mutates boards, show natural-language summary, JSON diff, risk level, affected dependencies, and approve/reject controls.

Source: https://monday.com/mcp

---

## 3. AI-agent workflow findings

### 3.1 GitHub Copilot coding agent

GitHub Copilot cloud agent can work independently in the background, research repositories, create implementation plans, fix bugs, implement features, improve tests, update docs, address tech debt, resolve merge conflicts, run tests/linters in ephemeral GitHub Actions environments, and open PRs.

Important constraints:

- Works only in GitHub-hosted repositories.
- Can only change the specified repository.
- Defaults to repository-local context unless more access is configured.
- Can work on one branch at a time.
- Opens one PR per assigned task.
- May be blocked by branch protection/rulesets.
- Some PM integrations only create PRs directly, rather than supporting deep planning/iteration before PR creation.

Product implication:

A PM tool can manage work above Copilot: cross-repo decomposition, context packs, PR topology, protected-file policy, plan approval, and verification.

Source: https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent

---

### 3.2 Cursor

Cursor is becoming both an AI editor and coding-agent platform, with concepts including Agent, Plan Mode, Agent Review, Rules, Skills, Subagents, Hooks, MCP, Cloud Agents, Automations, Slack, Linear, GitHub, GitLab, CLI, and headless/CI.

Product implication:

Execution can happen in many surfaces: IDE, CLI, cloud agent, Slack, Linear, GitHub. A PM tool should not assume one coding agent or one platform. It should normalize agent work across vendors.

Source: https://cursor.com/docs

---

### 3.3 Claude Code

Claude Code is an agentic coding tool that can read codebases, edit files, run commands, and integrate across terminal, IDE, desktop, and browser.

Claude Code’s permission modes show where agent PM is headed:

- `default`: prompts before first use of each tool.
- `acceptEdits`: auto-accepts file edits/common filesystem commands.
- `plan`: read-only planning; no source edits.
- `auto`: auto-approves tool calls with safety checks.
- `dontAsk`: denies tools unless pre-approved.
- `bypassPermissions`: skips prompts, suitable only for isolated environments.

Product implication:

Permission mode should become a PM primitive. A task should declare allowed files, repos, tools, environments, network access, budgets, protected paths, destructive-command gates, and escalation rules.

Sources:

- https://code.claude.com/docs/en/overview
- https://code.claude.com/docs/en/permissions

---

### 3.4 Devin

Devin is explicitly designed for autonomous engineering tasks and parallel agent execution. Its docs emphasize clear success criteria, sufficient context, focused sessions, tests/CI/lint/verifiable outcomes, parallel Devins, draft PRs for review, auto-fixing review comments and CI failures, MCP integrations, scheduled sessions, and Slack/Teams starts.

Product implication:

PM systems need agent portfolio management: parallel sessions, dependency control, collision avoidance, cost/budgeting, quality gates, review queues, and human intervention criteria.

Source: https://docs.devin.ai/essential-guidelines/when-to-use-devin

---

### 3.5 Linear Agents

Linear’s agent model is one of the clearest incumbent signals: agents can be assigned to issues, added to projects, and mentioned in comments. A human remains primary assignee while the agent is a contributor. Linear emphasizes that agents act on the user’s behalf but not “in the dark,” and users can inspect changes and reasoning.

Product implication:

The human-accountable-owner + agent-contributor model is likely the right accountability primitive. A new product can go deeper on governance and orchestration.

Source: https://linear.app/agents

---

### 3.6 Atlassian Rovo

Rovo focuses on organizational context, third-party connectors, Teamwork Graph, agents, and governed AI across Atlassian apps and other surfaces.

Product implication:

Enterprise buyers care about trust, policy, and organizational context. A startup/hackathon MVP can start with a narrower engineering-focused trust layer: safe delegation, approvals, evidence, and audit logs.

Source: https://www.atlassian.com/software/rovo

---

### 3.7 Security and governance

OWASP highlights expanded risks in agentic AI systems and frames agentic AI security through threats and mitigations.

Product implication:

An AI-native PM tool should not only track delivery; it should enforce operational safety:

- least-privilege scopes;
- prompt/context provenance;
- tool-access policies;
- secrets exposure controls;
- human-in-the-loop gates;
- immutable audit trails;
- rollback plans;
- compliance evidence.

Source: https://genai.owasp.org/resource/agentic-ai-threats-and-mitigations/

---

## 4. Cross-tool pain points

### Pain point 1: status does not equal truth

Traditional tools let users move cards to `Done`. In agentic workflows, `Done` must be evidence-based. An AI agent may claim completion without satisfying acceptance criteria, updating docs, adding tests, or passing CI.

Needed primitive: verification-first completion.

---

### Pain point 2: requirements are not agent-readable

Many tickets are written for humans who can ask clarifying questions, infer context, or make judgment calls. Agents amplify ambiguity into wrong code.

Needed primitive: agent-readiness linting.

---

### Pain point 3: automations are not autonomous management

Rules and automations move work around, notify people, or update fields. They do not continuously reason over goals, blockers, dependencies, quality, policy, or context.

Needed primitive: AI project autopilot with approvals.

---

### Pain point 4: APIs and MCP expose data but not intent

Agents can read/update tasks, but task objects often lack acceptance criteria, rationale, context, constraints, verification methods, and permission scopes.

Needed primitive: agent-ready task schema.

---

### Pain point 5: flexible workspaces become messy workspaces

Notion, ClickUp, monday, Asana, and Jira can be configured in many ways. This helps humans but hurts agents that need stable structure.

Needed primitive: schema normalizer and context compiler.

---

### Pain point 6: permission models are too coarse

Most tools rely on user permissions. But agent permissions must be task-specific and intent-specific.

Needed primitive: per-task autonomy policy.

Examples:

- Agent can draft but not publish.
- Agent can create PR but not merge.
- Agent can update status only after tests pass.
- Agent can spend up to a fixed token/API budget.
- Agent must ask before deleting, changing priority, editing production config, or touching protected files.

---

### Pain point 7: auditability is too weak

Agent-era PM must answer:

- What changed?
- Which agent changed it?
- Why?
- What context was used?
- What tools were called?
- What files/repos/tasks were touched?
- What approvals were granted?
- What tests passed?
- Can we revert it?

Needed primitive: agent execution ledger.

---

## 5. Product opportunity map

### 5.1 Agent-native task object

A task should include:

- human accountable owner;
- agent contributors;
- agent capability requirements;
- context pack;
- repo/file scope;
- allowed tools;
- autonomy level;
- success criteria;
- verification contract;
- risk score;
- cost/time budget;
- plan;
- execution trace;
- artifacts;
- PR/CI/review state;
- approval gates.

### 5.2 Human-agent accountability model

Linear’s model is excellent: the human remains primary assignee; the agent is a contributor. Extend it with:

- accountable owner;
- delegated agent;
- approving reviewer;
- escalation owner;
- policy owner;
- audit owner.

### 5.3 Agent orchestration across vendors

Teams will use Copilot, Cursor, Claude Code, Devin, Codex, Sentry, ChatPRD, and internal agents simultaneously.

Needed:

- one control plane;
- task-agent matching;
- normalized agent statuses;
- collision detection;
- multi-agent task splitting;
- quality/cost/latency analytics by agent.

### 5.4 Plan-first workflow

Before write access, require:

- agent plan;
- risk analysis;
- dependency check;
- acceptance tests;
- human approval for medium/high-risk tasks.

### 5.5 Evidence-based acceptance

Require proof such as:

- CI/lint/test results;
- screenshots/video;
- PR diffs;
- coverage deltas;
- docs updated;
- acceptance criteria mapping;
- reviewer approval;
- deployed URL or artifact.

### 5.6 Agent review inbox

As agents generate more PRs, review becomes the bottleneck. PM/engineering leads need a review queue sorted by:

- risk;
- confidence;
- affected files;
- missing evidence;
- acceptance-criteria coverage;
- policy violations;
- likely human-review time.

### 5.7 Context management and provenance

Agents need context, but context must be curated.

Needed:

- canonical context packs;
- source links;
- context versioning;
- stale-context detection;
- prompt snapshots;
- reusable project memory/playbooks.

### 5.8 Budgeting and capacity for agents

Agent teams need capacity planning:

- agent-hours;
- token/spend budgets;
- concurrency limits;
- success rate;
- cost per accepted PR;
- retry/rework rate;
- SLA for task types.

---

## 6. Product principles for the MVP

1. Do not build a generic PM board.
2. Make AI agents first-class contributors.
3. Keep humans accountable.
4. Convert vague work into agent-executable work.
5. Treat `Done` as evidence, not a label.
6. Make every agent action inspectable.
7. Prefer integration-light demo flows in the hackathon, but design for integrations.
8. Make the UX visually obvious: tasks should visibly move through `Briefed -> Planned -> Running -> Needs Review -> Verified`.
9. Use realistic mock data if API integrations would consume too much of the 12-hour sprint.
10. Build the wedge, not the whole platform.

---

## 7. Best hackathon wedge

The winning 12-hour MVP should combine three pieces:

### A. Spec-to-Sprint

Input: vague product idea, PRD, transcript, customer request.

Output:

- epics;
- user stories;
- dependencies;
- acceptance criteria;
- agent roles;
- estimated complexity;
- execution prompts.

### B. Agent-Readable Requirements Linter

For each task, score:

- clarity;
- completeness;
- testability;
- context sufficiency;
- ambiguity risk;
- agent-readiness.

Then generate an improved version.

### C. AgentOps Board

Show tasks by execution state:

- Backlog;
- Ready for Agent;
- Planning;
- Running;
- Needs Human Review;
- Verified Done;
- Blocked.

Each card includes:

- human accountable owner;
- AI agent contributor;
- readiness score;
- plan;
- context;
- allowed tools;
- artifacts;
- evidence;
- next action.

---

## 8. Why this can win a hackathon

It is:

- timely: directly tied to the rise of coding agents;
- visual: judges understand the board immediately;
- practical: every AI-native team already feels ticket ambiguity and review overload;
- differentiated: not a generic task tracker;
- feasible: can be built with LLM APIs, local state, and a simple web UI in 12 hours;
- extensible: future integrations with GitHub, Linear, Jira, Slack, MCP, Cursor, Claude Code, Devin.

The core story is compelling:

`Old PM tools track human work. This product manages human-agent execution.`
