"use client";

import { useState } from "react";

interface SpecToSprintProps {
  defaultIdea: string;
  onGenerate: (idea: string, constraint: string) => Promise<void>;
  readinessFilter: "all" | "weak" | "ready";
  riskFilter: "all" | "low" | "medium" | "high";
  onReadinessFilterChange: (value: "all" | "weak" | "ready") => void;
  onRiskFilterChange: (value: "all" | "low" | "medium" | "high") => void;
}

export function SpecToSprint({
  defaultIdea,
  onGenerate,
  readinessFilter,
  riskFilter,
  onReadinessFilterChange,
  onRiskFilterChange
}: SpecToSprintProps) {
  const [idea, setIdea] = useState(defaultIdea);
  const [constraint, setConstraint] = useState("12-hour MVP");
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    try {
      await onGenerate(idea, constraint);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="command-center">
      <div className="idea-input">
        <label htmlFor="idea">Product idea</label>
        <textarea id="idea" rows={4} value={idea} onChange={(event) => setIdea(event.target.value)} />
      </div>
      <div className="control-grid">
        <label>
          Constraint
          <select value={constraint} onChange={(event) => setConstraint(event.target.value)}>
            <option>12-hour MVP</option>
            <option>No backend demo</option>
            <option>Mobile-first</option>
            <option>Use existing codebase</option>
          </select>
        </label>
        <label>
          Readiness
          <select value={readinessFilter} onChange={(event) => onReadinessFilterChange(event.target.value as "all" | "weak" | "ready")}>
            <option value="all">All tasks</option>
            <option value="weak">Needs rewrite</option>
            <option value="ready">Ready only</option>
          </select>
        </label>
        <label>
          Risk
          <select value={riskFilter} onChange={(event) => onRiskFilterChange(event.target.value as "all" | "low" | "medium" | "high")}>
            <option value="all">All risk</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <button type="button" onClick={submit} disabled={busy}>
          {busy ? "Generating..." : "Generate Sprint"}
        </button>
      </div>
    </section>
  );
}
