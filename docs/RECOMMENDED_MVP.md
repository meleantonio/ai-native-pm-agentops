# Recommended MVP: AgentOps Board

## One-line pitch

A project-management board for the era where AI agents do the work: turn vague product goals into agent-ready tasks, brief agents, track execution, and verify completion with evidence.

## Target user

A founder, PM, or engineering lead coordinating humans and multiple AI coding agents during fast product development.

## Job to be done

When I want AI agents to build product features, help me turn vague ideas into safe, executable tasks, assign them to agents, understand what is blocked, and verify that finished work is actually done.

## Core problem

Current PM tools are systems of record. Agentic teams need systems of control.

They need to know:

- which work is ready for AI execution;
- which work is too ambiguous;
- which agent should handle each task;
- what context the agent needs;
- what the agent is allowed to do;
- what evidence proves completion;
- what humans must approve.

## MVP user flow

### Step 1: Create sprint from idea

User enters:

`Build a lightweight customer feedback dashboard for a B2B SaaS founder. Users can upload CSV feedback, cluster themes, and create roadmap tasks.`

The app generates:

- epics;
- stories;
- acceptance criteria;
- dependencies;
- agent role suggestion;
- complexity;
- risk;
- verification checklist.

### Step 2: Lint requirements

Each generated task receives an agent-readiness score.

Example:

- Clarity: 82
- Completeness: 74
- Testability: 69
- Context sufficiency: 61
- Ambiguity risk: medium
- Overall agent-readiness: 72

If score is low, app highlights missing details and offers `Rewrite for Agent`.

### Step 3: Push to AgentOps board

Columns:

- Backlog
- Ready for Agent
- Planning
- Running
- Needs Review
- Verified Done
- Blocked

Each card shows:

- title;
- human owner;
- agent contributor;
- readiness score;
- risk level;
- phase;
- next action;
- evidence status.

### Step 4: Brief agent

User clicks `Brief Agent` and selects:

- Cursor
- Claude Code
- Codex
- Devin
- GitHub Copilot coding agent
- Generic agent prompt

App generates a structured agent prompt:

- objective;
- context;
- constraints;
- files/components likely affected;
- acceptance criteria;
- test plan;
- allowed tools;
- forbidden actions;
- expected output format;
- when to ask for human approval.

### Step 5: Review output

User pastes:

- PR link;
- diff summary;
- test output;
- agent summary;
- screenshots/logs.

App evaluates:

- acceptance criteria coverage;
- missing evidence;
- risk level;
- recommended status;
- human-review checklist.

### Step 6: Verify done

Only move to `Verified Done` if required evidence is present.

## Core data objects

### Task

- id
- title
- description
- human_owner
- agent_contributors
- status
- readiness_score
- risk_level
- acceptance_criteria
- context_links
- dependencies
- suggested_agent_role
- allowed_tools
- forbidden_actions
- plan
- artifacts
- verification_evidence
- audit_log

### Agent

- id
- name
- type
- capabilities
- preferred_task_types
- permission_profile
- average_success_score
- average_review_burden

### Evidence

- id
- type: test, CI, PR, screenshot, doc, human approval, deploy URL, log
- source
- summary
- linked_task
- accepted_by
- created_at

## 12-hour build plan

### Hour 0-1: Setup

- Next.js or Vite React app
- Tailwind or shadcn/ui
- Local JSON/SQLite/Supabase persistence
- LLM API route

### Hour 1-3: Spec-to-Sprint

- Product-idea input
- Prompt to generate structured JSON tasks
- Render tasks in list
- Regenerate selected task

### Hour 3-5: Requirements Linter

- Prompt to score each task
- Render score badge and breakdown
- `Rewrite for Agent` action

### Hour 5-7: AgentOps Board

- Kanban columns
- Drag/drop or status buttons
- Card detail panel
- Agent assignment
- Risk and readiness filters

### Hour 7-9: Brief Agent

- Prompt generator modal
- Agent selector
- Copy-to-clipboard
- Include allowed tools and expected output

### Hour 9-10: Review Output

- Paste PR/output modal
- AI checks against acceptance criteria
- Recommended status update
- Evidence checklist

### Hour 10-11: Demo polish

- Seed realistic sample project
- Add empty states
- Add landing page
- Add clear tagline and demo flow

### Hour 11-12: Test, record, deploy

- Fix bugs
- Deploy to Vercel
- Prepare 3-minute demo script

## Minimal tech stack

Option A: fastest web MVP

- Next.js
- TypeScript
- Tailwind/shadcn
- OpenAI/Anthropic API
- LocalStorage or SQLite
- Vercel

Option B: if coding agents prefer full-stack starter

- Next.js + Prisma + SQLite
- tRPC or server actions
- shadcn/ui
- Vercel

Option C: no backend demo

- Vite React
- LocalStorage
- LLM calls via small proxy/serverless endpoint

## LLM prompts needed

1. `generate_sprint_from_spec`
2. `lint_agent_readiness`
3. `rewrite_task_for_agent`
4. `generate_agent_brief`
5. `review_agent_output`

## Demo data

Seed project:

`AI-native PM tool MVP`

Tasks:

1. Build landing page
2. Create task data model
3. Implement spec-to-sprint generator
4. Implement readiness linter
5. Build Kanban board
6. Add agent brief modal
7. Add review output evaluator
8. Deploy demo

## Hackathon judging narrative

Opening:

`AI agents are becoming the workforce. But Jira, Trello, Asana, GitHub Projects, and Linear were designed to track human work. AgentOps Board is project management for human-agent teams.`

Problem:

`Agents fail when tasks are vague, context is missing, permissions are unclear, and done is not verified.`

Solution:

`We convert goals into agent-ready tasks, score readiness, generate agent briefs, track execution, and require evidence before completion.`

Demo:

1. Enter product idea.
2. Generate sprint.
3. Show readiness scores.
4. Rewrite weak task.
5. Move task to Ready for Agent.
6. Generate Claude Code/Cursor prompt.
7. Paste agent output.
8. Verify against acceptance criteria.

Close:

`This is not another task tracker. It is the control plane for AI-agent execution.`
