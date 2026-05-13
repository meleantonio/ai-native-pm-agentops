# AI-Native PM Tool: 12-Hour Hackathon Implementation Plan

> For Hermes: Use subagent-driven-development skill to implement this plan task-by-task if turning this research package into a working app.

Goal: Build AgentOps Board, an AI-native PM MVP that turns product ideas into agent-ready tasks, briefs coding agents, and verifies outputs with evidence.

Architecture: A small Next.js app with local persistence and LLM-backed API routes. Keep integrations optional; demo value comes from strong structured workflows and realistic seeded data.

Tech Stack: Next.js, TypeScript, Tailwind/shadcn, OpenAI or Anthropic API, SQLite/Prisma or localStorage for fastest demo, Vercel deployment.

---

## Task 1: Scaffold app

Objective: Create a minimal Next.js app with TypeScript and Tailwind.

Files:
- Create: `package.json`
- Create: `src/app/page.tsx`
- Create: `src/app/layout.tsx`
- Create: `src/lib/types.ts`

Steps:
1. Generate app with Next.js or Vite.
2. Add Tailwind/shadcn if time permits.
3. Commit scaffold.

Verification:
- `npm run dev` opens local app.

---

## Task 2: Define task schema

Objective: Implement the agent-ready task data model.

Files:
- Create: `src/lib/types.ts`
- Create: `src/lib/seed.ts`

Include types for:
- Task
- Agent
- ReadinessScore
- PermissionScope
- Evidence
- AuditEvent

Verification:
- TypeScript compiles.

---

## Task 3: Build board UI

Objective: Render task cards in AgentOps columns.

Files:
- Create: `src/components/Board.tsx`
- Create: `src/components/TaskCard.tsx`
- Modify: `src/app/page.tsx`

Columns:
- Backlog
- Ready for Agent
- Planning
- Running
- Needs Review
- Verified Done
- Blocked

Verification:
- Seed tasks render in correct columns.

---

## Task 4: Build task detail panel

Objective: Show context, acceptance criteria, plan, permissions, evidence, and audit log.

Files:
- Create: `src/components/TaskDetail.tsx`

Verification:
- Clicking a card opens details.

---

## Task 5: Build Spec-to-Sprint generator

Objective: Convert product idea into structured tasks.

Files:
- Create: `src/components/SpecToSprint.tsx`
- Create: `src/app/api/generate-sprint/route.ts`
- Create: `src/lib/llm.ts`

LLM output must be strict JSON.

Verification:
- Product idea generates at least 5 tasks with acceptance criteria and suggested agents.

---

## Task 6: Build Requirements Linter

Objective: Score each task for agent readiness.

Files:
- Create: `src/app/api/lint-task/route.ts`
- Create: `src/components/ReadinessScore.tsx`

Score:
- clarity
- completeness
- testability
- context sufficiency
- ambiguity risk

Verification:
- Low-quality task receives low score and actionable issues.

---

## Task 7: Build Rewrite for Agent

Objective: Rewrite weak tasks into agent-executable tasks.

Files:
- Create: `src/app/api/rewrite-task/route.ts`
- Modify: `src/components/TaskDetail.tsx`

Verification:
- Rewritten task includes objective, context, acceptance criteria, constraints, and verification checklist.

---

## Task 8: Build Agent Brief modal

Objective: Generate a coding-agent prompt.

Files:
- Create: `src/app/api/generate-brief/route.ts`
- Create: `src/components/AgentBriefModal.tsx`

Prompt includes:
- objective
- context
- constraints
- allowed tools
- forbidden actions
- acceptance criteria
- test plan
- expected output format

Verification:
- Copy-to-clipboard works.

---

## Task 9: Build Review Output evaluator

Objective: Paste agent output and evaluate completion against acceptance criteria.

Files:
- Create: `src/app/api/review-output/route.ts`
- Create: `src/components/ReviewOutputModal.tsx`

Verification:
- Missing evidence keeps card in Needs Review.
- Strong evidence recommends Verified Done.

---

## Task 10: Add demo polish

Objective: Make the hackathon demo self-explanatory.

Files:
- Modify: `src/app/page.tsx`
- Modify: components as needed

Add:
- tagline
- sample project
- demo button
- risk/readiness filters
- empty states

Verification:
- A judge can understand the product in 30 seconds.

---

## Task 11: Deploy

Objective: Ship demo.

Steps:
1. Add env var for LLM API key.
2. Deploy to Vercel.
3. Test live URL.

Verification:
- Live app can generate sprint, brief agent, and review output.
