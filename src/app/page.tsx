"use client";

import { useEffect, useMemo, useState } from "react";
import { AgentBriefModal } from "@/components/AgentBriefModal";
import { Board } from "@/components/Board";
import { ReviewOutputModal } from "@/components/ReviewOutputModal";
import { SpecToSprint } from "@/components/SpecToSprint";
import { TaskDetail } from "@/components/TaskDetail";
import { sampleIdea, seedTasks } from "@/lib/seed";
import type { AgentTask, Evidence, ReviewEvaluation, RiskLevel, TaskStatus } from "@/lib/types";

const storageKey = "agentops-board-tasks";

export default function Home() {
  const [tasks, setTasks] = useState<AgentTask[]>(seedTasks);
  const [selectedTaskId, setSelectedTaskId] = useState(seedTasks[0]?.id);
  const [readinessFilter, setReadinessFilter] = useState<"all" | "weak" | "ready">("all");
  const [riskFilter, setRiskFilter] = useState<"all" | RiskLevel>("all");
  const [briefTaskId, setBriefTaskId] = useState<string>();
  const [reviewTaskId, setReviewTaskId] = useState<string>();
  const [notice, setNotice] = useState("Seeded demo loaded with local persistence.");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (stored) {
      const parsed = JSON.parse(stored) as AgentTask[];
      setTasks(parsed);
      setSelectedTaskId(parsed[0]?.id);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem(storageKey, JSON.stringify(tasks));
    }
  }, [hydrated, tasks]);

  const filteredTasks = useMemo(
    () =>
      tasks.filter((task) => {
        const readinessMatch =
          readinessFilter === "all" ||
          (readinessFilter === "weak" && task.readiness.overall < 70) ||
          (readinessFilter === "ready" && task.readiness.overall >= 70);
        const riskMatch = riskFilter === "all" || task.riskLevel === riskFilter;
        return readinessMatch && riskMatch;
      }),
    [readinessFilter, riskFilter, tasks]
  );

  const selectedTask = tasks.find((task) => task.id === selectedTaskId);
  const briefTask = tasks.find((task) => task.id === briefTaskId);
  const reviewTask = tasks.find((task) => task.id === reviewTaskId);
  const averageReadiness = Math.round(tasks.reduce((sum, task) => sum + task.readiness.overall, 0) / Math.max(tasks.length, 1));
  const tasksNeedingReview = tasks.filter((task) => task.status === "needs_review" || task.status === "blocked").length;
  const evidenceCount = tasks.flatMap((task) => task.evidence).filter((item) => item.accepted).length;

  async function generateSprint(idea: string, constraint: string) {
    const response = await fetch("/api/generate-sprint", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea, constraint })
    });
    const payload = (await response.json()) as { tasks?: AgentTask[] };
    const generatedTasks = payload.tasks ?? [];
    setTasks(generatedTasks);
    setSelectedTaskId(generatedTasks[0]?.id);
    setNotice(`Generated ${generatedTasks.length} agent-ready tasks from the product idea.`);
  }

  async function rewriteTask(task: AgentTask) {
    const response = await fetch("/api/rewrite-task", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task })
    });
    const payload = (await response.json()) as { task?: AgentTask };
    if (!payload.task) return;

    setTasks((current) => current.map((item) => (item.id === task.id ? payload.task! : item)));
    setSelectedTaskId(payload.task.id);
    setNotice(`Rewrote "${task.title}" into an agent-executable task.`);
  }

  function changeStatus(taskId: string, status: TaskStatus) {
    const currentTask = tasks.find((task) => task.id === taskId);
    const acceptedEvidence = currentTask?.evidence.filter((item) => item.accepted).length ?? 0;
    const requestedVerifiedDone = status === "verified_done";
    const allowedStatus = requestedVerifiedDone && acceptedEvidence === 0 ? "needs_review" : status;

    if (requestedVerifiedDone && allowedStatus !== "verified_done") {
      setNotice("Verified Done requires accepted evidence. Task stayed in Needs Review.");
    }

    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task;

        const event =
          requestedVerifiedDone && allowedStatus !== "verified_done"
            ? "Blocked Verified Done move because accepted evidence is missing"
            : `Status changed to ${allowedStatus}`;

        return {
          ...task,
          status: allowedStatus,
          nextAction: allowedStatus === "needs_review" ? "Submit evidence before verification" : task.nextAction,
          auditLog: [
            ...task.auditLog,
            {
              id: `${task.id}_audit_${Date.now()}`,
              timestamp: new Date().toISOString(),
              actor: "human_owner",
              event
            }
          ]
        };
      })
    );
  }

  function applyEvaluation(task: AgentTask, evaluation: ReviewEvaluation, output: string) {
    const evidence: Evidence = {
      id: `${task.id}_evidence_${Date.now()}`,
      type: output.toLowerCase().includes("pull") || output.toLowerCase().includes("pr:") ? "pull_request" : "log",
      source: "pasted_agent_output",
      summary: evaluation.summary,
      accepted: evaluation.recommendedStatus === "verified_done",
      createdAt: new Date().toISOString()
    };

    setTasks((current) =>
      current.map((item) =>
        item.id === task.id
          ? {
              ...item,
              status: evaluation.recommendedStatus,
              evidence: [...item.evidence, evidence],
              nextAction:
                evaluation.recommendedStatus === "verified_done"
                  ? "Archive or prepare deployment evidence"
                  : "Collect missing evidence and request human review",
              auditLog: [
                ...item.auditLog,
                {
                  id: `${item.id}_audit_review_${Date.now()}`,
                  timestamp: new Date().toISOString(),
                  actor: "review_output_evaluator",
                  event: `Recommended ${evaluation.recommendedStatus}`
                }
              ]
            }
          : item
      )
    );
    setReviewTaskId(undefined);
    setNotice(`Review evaluator recommended ${evaluation.recommendedStatus.replaceAll("_", " ")}.`);
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="product-label">AgentOps Board</p>
          <h1>Project management for human-agent execution.</h1>
          <p>
            Convert vague product goals into agent-ready tasks, brief coding agents, track execution, and require evidence before work is
            verified.
          </p>
        </div>
        <div className="metric-strip" aria-label="Project health summary">
          <div>
            <span>{tasks.length}</span>
            <p>Tasks</p>
          </div>
          <div>
            <span>{averageReadiness}</span>
            <p>Avg readiness</p>
          </div>
          <div>
            <span>{tasksNeedingReview}</span>
            <p>Review risks</p>
          </div>
          <div>
            <span>{evidenceCount}</span>
            <p>Accepted evidence</p>
          </div>
        </div>
      </header>

      <SpecToSprint
        defaultIdea={sampleIdea}
        onGenerate={generateSprint}
        readinessFilter={readinessFilter}
        riskFilter={riskFilter}
        onReadinessFilterChange={setReadinessFilter}
        onRiskFilterChange={setRiskFilter}
      />

      <div className="notice" role="status">
        {notice}
      </div>

      <div className="workspace-grid">
        <Board tasks={filteredTasks} selectedTaskId={selectedTaskId} onSelectTask={setSelectedTaskId} />
        <TaskDetail
          task={selectedTask}
          onStatusChange={changeStatus}
          onRewrite={rewriteTask}
          onBrief={(task) => setBriefTaskId(task.id)}
          onReview={(task) => setReviewTaskId(task.id)}
        />
      </div>

      <AgentBriefModal task={briefTask} open={Boolean(briefTaskId)} onClose={() => setBriefTaskId(undefined)} />
      <ReviewOutputModal
        task={reviewTask}
        open={Boolean(reviewTaskId)}
        onClose={() => setReviewTaskId(undefined)}
        onApplyEvaluation={applyEvaluation}
      />
    </main>
  );
}
