"use client";

import { useState } from "react";
import type { AgentTask, ReviewEvaluation } from "@/lib/types";

interface ReviewOutputModalProps {
  task?: AgentTask;
  open: boolean;
  onClose: () => void;
  onApplyEvaluation: (task: AgentTask, evaluation: ReviewEvaluation, output: string) => void;
}

export function ReviewOutputModal({ task, open, onClose, onApplyEvaluation }: ReviewOutputModalProps) {
  const [output, setOutput] = useState("");
  const [evaluation, setEvaluation] = useState<ReviewEvaluation>();
  const [busy, setBusy] = useState(false);

  if (!open || !task) return null;

  async function review() {
    setBusy(true);
    try {
      const response = await fetch("/api/review-output", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task, output })
      });
      const payload = (await response.json()) as { evaluation?: ReviewEvaluation };
      setEvaluation(payload.evaluation);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Review output">
      <div className="modal-panel">
        <header className="modal-header">
          <div>
            <span>Review output</span>
            <h2>{task.title}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close">
            x
          </button>
        </header>
        <label>
          Agent output, PR summary, test log, screenshots, or approval notes
          <textarea
            rows={9}
            value={output}
            onChange={(event) => setOutput(event.target.value)}
            placeholder="PR: https://github.com/org/repo/pull/12&#10;Tests: npm test passed&#10;Screenshot: attached&#10;Summary: ..."
          />
        </label>
        <div className="modal-actions">
          <button type="button" onClick={review} disabled={busy}>
            {busy ? "Reviewing..." : "Evaluate Evidence"}
          </button>
          {evaluation ? (
            <button type="button" className="secondary" onClick={() => onApplyEvaluation(task, evaluation, output)}>
              Apply Recommendation
            </button>
          ) : null}
        </div>
        {evaluation ? (
          <section className="evaluation-panel">
            <h3>Recommendation: {evaluation.recommendedStatus.replaceAll("_", " ")}</h3>
            <p>{evaluation.summary}</p>
            {evaluation.missingEvidence.length ? (
              <>
                <h4>Missing evidence</h4>
                <ul>
                  {evaluation.missingEvidence.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            ) : null}
            <h4>Acceptance coverage</h4>
            <ul>
              {evaluation.coverage.map((item) => (
                <li key={item.criterion}>
                  {item.satisfied ? "Covered" : "Missing"}: {item.criterion}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
