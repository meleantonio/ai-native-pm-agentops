import type { AgentTask } from "@/lib/types";
import { ReadinessScore } from "./ReadinessScore";

interface TaskCardProps {
  task: AgentTask;
  selected: boolean;
  onSelect: (taskId: string) => void;
}

export function TaskCard({ task, selected, onSelect }: TaskCardProps) {
  const evidenceCount = task.evidence.filter((item) => item.accepted).length;
  const contributor = task.agentContributors[0]?.name ?? "Unassigned agent";

  return (
    <button className={`task-card ${selected ? "selected" : ""}`} onClick={() => onSelect(task.id)} type="button">
      <span className={`phase-strip ${task.riskLevel}`} />
      <span className="card-topline">
        <span>{task.phase}</span>
        <ReadinessScore score={task.readiness} compact />
      </span>
      <strong>{task.title}</strong>
      <span className="card-objective">{task.objective}</span>
      <span className="card-meta">
        <span>{task.humanOwner.name}</span>
        <span>{contributor}</span>
      </span>
      <span className="card-footer">
        <span className={`risk-chip ${task.riskLevel}`}>Risk {task.riskLevel}</span>
        <span>{evidenceCount}/{task.verificationChecklist.length} evidence</span>
      </span>
    </button>
  );
}
