# AI-Native PM Tool Research + Hackathon MVP Ideas

This repo contains a research report and product ideation package for an innovative project-management tool designed for the era where AI agents perform most project execution.

Core thesis: the next PM tool should not be another board. It should be an AgentOps control plane for human accountability, AI-agent delegation, scoped permissions, execution evidence, and verification-first completion.

## Contents

- `docs/REPORT.md` — full research report on current PM tools, pain points, AI-agent readiness, and product gaps.
- `docs/HACKATHON_IDEAS.md` — 6 ranked MVP ideas implementable in a 12-hour sprint using AI coding agents.
- `docs/RECOMMENDED_MVP.md` — recommended hackathon build: AgentOps Board + Spec-to-Sprint + Requirements Linter.
- `docs/AGENT_READY_TASK_SCHEMA.md` — proposed core data model for an AI-native PM system.
- `docs/SOURCES.md` — cited sources used in the research.

## Recommended direction

Build `AgentOps Board`: a PM board where tasks are not just assigned to people but delegated to AI agents with:

- agent-readiness score
- task plan
- acceptance criteria
- context pack
- allowed tools/permissions
- execution state
- artifacts and PR links
- verification evidence
- human approval gates
- audit log

The strongest hackathon demo combines:

1. User enters a vague product idea.
2. App generates a sprint plan.
3. Each task gets an agent-readiness score.
4. Weak tasks are rewritten into agent-executable tasks.
5. Tasks appear on an AgentOps board.
6. User clicks `Brief Agent` to generate a coding-agent prompt.
7. User pastes back PR/agent output.
8. App updates status and flags verification/review risks.

## Suggested repo name

`ai-native-pm-agentops`
