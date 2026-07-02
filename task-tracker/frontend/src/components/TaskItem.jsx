import React, { useState } from "react";

const statusLabel = {
  pending: "PENDING",
  "in-progress": "IN PROGRESS",
  completed: "CLEARED",
};

function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" });
}

export default function TaskItem({ task, index = 0, onEdit, onDelete, onCycleStatus }) {
  const [stamping, setStamping] = useState(false);

  const handleStampClick = () => {
    setStamping(true);
    onCycleStatus();
    setTimeout(() => setStamping(false), 260);
  };

  return (
    <article
      className={`ticket status-${task.status} priority-${task.priority}`}
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      <div className="ticket-top">
        <span className="ticket-id">#{task._id.slice(-6).toUpperCase()}</span>
        <span className={`priority-tag ${task.priority}`}>{task.priority}</span>
      </div>

      <h3 className="ticket-title">{task.title}</h3>
      {task.description && <p className="ticket-desc">{task.description}</p>}

      <div className="ticket-meta">
        {task.dueDate && <span>Due {formatDate(task.dueDate)}</span>}
        <span>Filed {formatDate(task.createdAt)}</span>
      </div>

      <div className="ticket-footer">
        <button
          className={`status-stamp ${stamping ? "is-stamping" : ""}`}
          onClick={handleStampClick}
          title="Click to advance status"
        >
          {statusLabel[task.status]}
        </button>
        <div className="ticket-actions">
          <button className="icon-btn" onClick={onEdit} aria-label="Edit task">
            Edit
          </button>
          <button className="icon-btn danger" onClick={onDelete} aria-label="Delete task">
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
