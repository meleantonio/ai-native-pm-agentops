import type { AgentTask, TaskStatus } from "@/lib/types";
import { statusColumns } from "./Board";
import { ReadinessScore } from "./ReadinessScore";

interface TaskDetailProps {
  task?: AgentTask;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onRewrite: (task: AgentTask) => void;
  onBrief: (task: AgentTask) => void;
  onReview: (task: AgentTask) => void;
}

export function TaskDetail({ task, onStatusChange, onRewrite, onBrief, onReview }: TaskDetailProps) {
  if (!task) {
    return (
      <aside className="detail-panel">
        <div className="detail-empty">
          <h2>Select a task</h2>
          <p>Inspect context, criteria, permissions, evidence, and the audit trail before briefing an agent.</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="detail-panel">
      <div className="detail-heading">
        <span>{task.phase}</span>
        <h2>{task.title}</h2>
        <p>{task.objective}</p>
      </div>

      <div className="detail-actions">
        <button type="button" onClick={() => onBrief(task)}>
          Brief Agent
        </button>
        <button type="button" className="secondary" onClick={() => onReview(task)}>
          Review Output
        </button>
        <button type="button" className="secondary" onClick={() => onRewrite(task)}>
          Rewrite
        </button>
      </div>

      <div className="status-control" aria-label="Task status">
        {statusColumns.map((column) => (
          <button
            className={task.status === column.status ? "active" : ""}
            key={column.status}
            onClick={() => onStatusChange(task.id, column.status)}
            type="button"
          >
            {column.label}
          </button>
        ))}
      </div>

      <ReadinessScore score={task.readiness} />

      <DetailSection title="Acceptance Criteria" items={task.acceptanceCriteria} />
      <DetailSection title="Agent Plan" items={task.plan} />
      <DetailSection title="Verification Checklist" items={task.verificationChecklist} />

      <section className="detail-section">
        <h3>Context Pack</h3>
        <p>{task.contextSummary}</p>
        <ul>
          {task.contextLinks.map((link) => (
            <li key={`${link.label}-${link.url}`}>
              {link.label}: {link.url}
            </li>
          ))}
        </ul>
      </section>

      <section className="detail-section">
        <h3>Permissions</h3>
        <dl className="permission-grid">
          <div>
            <dt>Allowed tools</dt>
            <dd>{task.permissions.allowedTools.join(", ")}</dd>
          </div>
          <div>
            <dt>Forbidden actions</dt>
            <dd>{task.permissions.forbiddenTools.join(", ")}</dd>
          </div>
          <div>
            <dt>Allowed paths</dt>
            <dd>{task.permissions.allowedPaths.join(", ")}</dd>
          </div>
          <div>
            <dt>Protected paths</dt>
            <dd>{task.permissions.protectedPaths.join(", ")}</dd>
          </div>
        </dl>
      </section>

      <section className="detail-section">
        <h3>Evidence</h3>
        {task.evidence.length ? (
          <ul>
            {task.evidence.map((item) => (
              <li key={item.id}>
                {item.type}: {item.summary} ({item.accepted ? "accepted" : "pending"})
              </li>
            ))}
          </ul>
        ) : (
          <p>No evidence submitted yet.</p>
        )}
      </section>

      <section className="detail-section">
        <h3>Audit Log</h3>
        <ol>
          {task.auditLog.map((item) => (
            <li key={item.id}>
              {item.timestamp.slice(0, 10)} - {item.actor}: {item.event}
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
}

function DetailSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="detail-section">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
