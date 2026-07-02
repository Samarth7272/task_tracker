import React from "react";
import TaskItem from "./TaskItem.jsx";
import { CrateIllustration } from "./icons.jsx";

export default function TaskList({ tasks, onEdit, onDelete, onCycleStatus }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <CrateIllustration className="empty-illustration" />
        <p>No entries here.</p>
        <span>File a new task on the left to get started.</span>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task, index) => (
        <TaskItem
          key={task._id}
          task={task}
          index={index}
          onEdit={() => onEdit(task)}
          onDelete={() => onDelete(task._id)}
          onCycleStatus={() => onCycleStatus(task)}
        />
      ))}
    </div>
  );
}
