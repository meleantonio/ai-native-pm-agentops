import type { AgentTask, TaskStatus } from "@/lib/types";
import { TaskCard } from "./TaskCard";

export const statusColumns: Array<{ status: TaskStatus; label: string; hint: string }> = [
  { status: "backlog", label: "Backlog", hint: "Needs shaping" },
  { status: "ready_for_agent", label: "Ready for Agent", hint: "Briefable work" },
  { status: "planning", label: "Planning", hint: "Plan or approval needed" },
  { status: "running", label: "Running", hint: "Agent executing" },
  { status: "needs_review", label: "Needs Review", hint: "Evidence required" },
  { status: "verified_done", label: "Verified Done", hint: "Evidence accepted" },
  { status: "blocked", label: "Blocked", hint: "Human intervention" }
];

interface BoardProps {
  tasks: AgentTask[];
  selectedTaskId?: string;
  onSelectTask: (taskId: string) => void;
}

export function Board({ tasks, selectedTaskId, onSelectTask }: BoardProps) {
  return (
    <section className="board-shell" aria-label="AgentOps board">
      {statusColumns.map((column) => {
        const columnTasks = tasks.filter((task) => task.status === column.status);

        return (
          <section className="board-column" key={column.status}>
            <header className="column-header">
              <div>
                <h2>{column.label}</h2>
                <p>{column.hint}</p>
              </div>
              <span>{columnTasks.length}</span>
            </header>
            <div className="column-stack">
              {columnTasks.length ? (
                columnTasks.map((task) => (
                  <TaskCard key={task.id} task={task} selected={task.id === selectedTaskId} onSelect={onSelectTask} />
                ))
              ) : (
                <div className="empty-column">No tasks</div>
              )}
            </div>
          </section>
        );
      })}
    </section>
  );
}
