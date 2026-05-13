# AI-Native PM Tool Research + Hackathon MVP Ideas

This repo contains a working MVP plus the research report and product ideation package for an innovative project-management tool designed for the era where AI agents perform most project execution.

Core thesis: the next PM tool should not be another board. It should be an AgentOps control plane for human accountability, AI-agent delegation, scoped permissions, execution evidence, and verification-first completion.

## Contents

- `src/app/page.tsx` — working AgentOps Board MVP built with Next.js, TypeScript, and Tailwind.
- `src/components/` — board, task card, task detail, spec-to-sprint, brief, review, and readiness UI components.
- `src/app/api/` — API routes for sprint generation, readiness linting, task rewriting, agent brief generation, and output review.
- `src/lib/` — typed AgentOps task schema, seed data, workflow logic, and optional LLM helper.
- `tests/taskLogic.test.ts` — workflow tests for sprint generation, readiness scoring, rewrite, brief, and evidence review.
- `docs/REPORT.md` — full research report on current PM tools, pain points, AI-agent readiness, and product gaps.
- `docs/HACKATHON_IDEAS.md` — 6 ranked MVP ideas implementable in a 12-hour sprint using AI coding agents.
- `docs/RECOMMENDED_MVP.md` — recommended hackathon build: AgentOps Board + Spec-to-Sprint + Requirements Linter.
- `docs/AGENT_READY_TASK_SCHEMA.md` — proposed core data model for an AI-native PM system.
- `docs/SOURCES.md` — cited sources used in the research.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify

```bash
npm test
npm run typecheck
npm run build
```

The MVP works without an API key using deterministic demo generation. If `OPENAI_API_KEY` is present, `src/lib/llm.ts` can call an LLM-backed JSON route and falls back to deterministic output if the provider is unavailable.

## Deploy

```bash
npx vercel deploy
```

For production:

```bash
npx vercel deploy --prod
```

Deployment requires Vercel authentication through `vercel login` or a `VERCEL_TOKEN`. The app has no required server-side secrets unless you want LLM-backed generation, in which case set `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in Vercel.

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
