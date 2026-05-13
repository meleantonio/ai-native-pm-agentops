# Agent-Ready Task Schema

This schema is the conceptual core of an AI-native PM tool.

## Why a new schema is needed

Traditional task schema:

- title
- description
- assignee
- due date
- priority
- status
- comments

Agent-era task schema:

- objective
- human accountable owner
- agent contributors
- context pack
- permission scope
- acceptance criteria
- verification contract
- risk score
- execution trace
- artifacts
- approvals
- audit log

## JSON example

```json
{
  "id": "task_001",
  "title": "Implement CSV upload for feedback dashboard",
  "objective": "Allow users to upload a CSV of customer feedback and preview parsed rows before clustering.",
  "human_owner": {
    "id": "user_antonio",
    "name": "Antonio",
    "role": "Product owner"
  },
  "agent_contributors": [
    {
      "id": "agent_frontend_1",
      "name": "Cursor frontend agent",
      "role": "frontend",
      "status": "briefed"
    }
  ],
  "status": "ready_for_agent",
  "readiness": {
    "overall_score": 84,
    "clarity": 90,
    "completeness": 80,
    "testability": 82,
    "context_sufficiency": 79,
    "ambiguity_risk": "low",
    "issues": [
      "CSV max size not specified",
      "Allowed column names should be clarified"
    ]
  },
  "risk": {
    "level": "medium",
    "reasons": [
      "File upload parsing can create security and UX edge cases"
    ],
    "requires_plan_approval": true,
    "requires_human_review": true
  },
  "context_pack": {
    "summary": "MVP app uses Next.js, local state, and a simple feedback clustering flow.",
    "links": [
      {
        "type": "repo",
        "url": "https://github.com/example/repo"
      },
      {
        "type": "doc",
        "url": "docs/product-brief.md"
      }
    ],
    "assumptions": [
      "No authentication in MVP",
      "CSV parsing can happen client-side"
    ]
  },
  "permissions": {
    "allowed_tools": ["read_files", "edit_files", "run_tests"],
    "forbidden_tools": ["deploy_production", "delete_database"],
    "allowed_paths": ["src/components/**", "src/lib/**", "tests/**"],
    "protected_paths": [".env", "infra/**"],
    "network_access": false,
    "budget": {
      "max_minutes": 45,
      "max_cost_usd": 3
    }
  },
  "acceptance_criteria": [
    "User can select a CSV file from the browser",
    "App parses rows and displays first 10 rows as a preview",
    "App shows helpful error for invalid CSV",
    "No data is uploaded to a server in the MVP",
    "Unit test covers parsing valid and invalid CSV"
  ],
  "verification_contract": {
    "required_evidence": [
      "unit_test_output",
      "screenshot",
      "code_diff_summary",
      "human_review"
    ],
    "done_policy": "Task cannot move to verified_done until all required evidence is present."
  },
  "agent_plan": {
    "status": "pending_approval",
    "steps": [
      "Inspect existing app structure",
      "Create CSV parser helper",
      "Create upload and preview component",
      "Add parser tests",
      "Run test suite"
    ]
  },
  "artifacts": [
    {
      "type": "pull_request",
      "url": "https://github.com/example/repo/pull/12",
      "status": "open"
    }
  ],
  "evidence": [
    {
      "type": "unit_test_output",
      "summary": "5 parser tests passed",
      "source": "pasted_log",
      "accepted": true
    }
  ],
  "audit_log": [
    {
      "timestamp": "2026-05-13T10:00:00Z",
      "actor": "system",
      "event": "task_created_from_spec"
    },
    {
      "timestamp": "2026-05-13T10:04:00Z",
      "actor": "agent_frontend_1",
      "event": "plan_generated"
    }
  ]
}
```

## Core statuses

- `backlog`
- `needs_clarification`
- `ready_for_agent`
- `planning`
- `plan_needs_approval`
- `running`
- `blocked`
- `needs_human_review`
- `changes_requested`
- `verified_done`

## Readiness score dimensions

### Clarity

Is the goal unambiguous?

Bad:

`Improve dashboard.`

Good:

`Add a CSV upload component to the feedback dashboard that previews the first 10 parsed rows before clustering.`

### Completeness

Does the task include all required product, design, data, and technical constraints?

### Testability

Can completion be objectively verified?

### Context sufficiency

Does the agent know where to work, what exists, and what assumptions are allowed?

### Ambiguity risk

How likely is the agent to make a wrong assumption?

## Permission levels

### Level 0: Draft only

Agent can propose plans and rewritten tasks but cannot edit files or mutate PM state.

### Level 1: Read-only planning

Agent can inspect context and generate plan. No writes.

### Level 2: Low-risk write

Agent can edit approved paths and create draft artifacts.

### Level 3: Execution with review

Agent can open PRs and update task status to `needs_human_review`, but cannot mark verified done.

### Level 4: Verified autonomy

Agent can mark low-risk tasks done only if required evidence is present.

### Level 5: Dangerous autonomy

Agent can deploy, delete, migrate, or merge. Avoid in MVP; require explicit approvals.

## Verification evidence types

- `unit_test_output`
- `ci_status`
- `lint_output`
- `pull_request`
- `code_diff_summary`
- `screenshot`
- `video_recording`
- `deploy_url`
- `documentation_update`
- `human_approval`
- `customer_acceptance`

## Design implication

The schema should be visible in UX but not overwhelming. The card face should show only:

- title;
- status;
- human owner;
- agent;
- readiness score;
- risk;
- next action;
- evidence status.

The card detail panel should show full plan, context, criteria, permissions, and audit log.
