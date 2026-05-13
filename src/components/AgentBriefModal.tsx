"use client";

import { useEffect, useState } from "react";
import type { AgentTask } from "@/lib/types";

interface AgentBriefModalProps {
  task?: AgentTask;
  open: boolean;
  onClose: () => void;
}

const agentTargets = ["Codex", "Claude Code", "Cursor", "Devin", "GitHub Copilot coding agent", "Generic agent"];

export function AgentBriefModal({ task, open, onClose }: AgentBriefModalProps) {
  const [agentTarget, setAgentTarget] = useState("Codex");
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open || !task) return;

    fetch("/api/generate-brief", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task, agentTarget })
    })
      .then((response) => response.json())
      .then((payload: { brief?: string }) => setBrief(payload.brief ?? ""))
      .catch(() => setBrief(""));
  }, [agentTarget, open, task]);

  if (!open || !task) return null;

  async function copyBrief() {
    await navigator.clipboard.writeText(brief);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Agent brief">
      <div className="modal-panel">
        <header className="modal-header">
          <div>
            <span>Agent brief</span>
            <h2>{task.title}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close">
            x
          </button>
        </header>
        <label>
          Target agent
          <select value={agentTarget} onChange={(event) => setAgentTarget(event.target.value)}>
            {agentTargets.map((target) => (
              <option key={target}>{target}</option>
            ))}
          </select>
        </label>
        <pre className="prompt-output">{brief}</pre>
        <div className="modal-actions">
          <button type="button" onClick={copyBrief}>
            {copied ? "Copied" : "Copy Brief"}
          </button>
          <button type="button" className="secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
