import React, { useEffect, useMemo, useState } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import { StampMark, ConveyorArrow } from "./components/icons.jsx";
import { fetchTasks, createTask, updateTask, deleteTask } from "./api.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const { data } = await fetchTasks();
      setTasks(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = async (taskData) => {
    const { data } = await createTask(taskData);
    setTasks((prev) => [data, ...prev]);
  };

  const handleUpdate = async (id, updates) => {
    const { data } = await updateTask(id, updates);
    setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
    setEditingTask(null);
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const handleStatusCycle = async (task) => {
    const order = ["pending", "in-progress", "completed"];
    const next = order[(order.indexOf(task.status) + 1) % order.length];
    await handleUpdate(task._id, { status: next });
  };

  const counts = useMemo(() => {
    return {
      all: tasks.length,
      pending: tasks.filter((t) => t.status === "pending").length,
      "in-progress": tasks.filter((t) => t.status === "in-progress").length,
      completed: tasks.filter((t) => t.status === "completed").length,
    };
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    if (filter === "all") return tasks;
    return tasks.filter((t) => t.status === filter);
  }, [tasks, filter]);

  return (
    <div className="board">
      <header className="board-header">
        <div className="board-title">
          <StampMark className="board-logo" />
          <div>
            <span className="board-eyebrow">MANIFEST No. 001</span>
            <h1>Task Dispatch Board</h1>
          </div>
        </div>
        <div className="board-stats">
          <div className="stat">
            <span className="stat-value" key={`all-${counts.all}`}>{counts.all}</span>
            <span className="stat-label">total</span>
          </div>
          <ConveyorArrow className="stat-arrow" />
          <div className="stat">
            <span className="stat-value" key={`pending-${counts.pending}`}>{counts.pending}</span>
            <span className="stat-label">pending</span>
          </div>
          <ConveyorArrow className="stat-arrow" />
          <div className="stat">
            <span className="stat-value" key={`active-${counts["in-progress"]}`}>{counts["in-progress"]}</span>
            <span className="stat-label">active</span>
          </div>
          <ConveyorArrow className="stat-arrow" />
          <div className="stat">
            <span className="stat-value" key={`cleared-${counts.completed}`}>{counts.completed}</span>
            <span className="stat-label">cleared</span>
          </div>
        </div>
      </header>

      <main className="board-main">
        <section className="panel form-panel">
          <h2 className="panel-title">
            {editingTask ? "Amend Manifest Entry" : "File New Entry"}
          </h2>
          <TaskForm
            key={editingTask ? editingTask._id : "new"}
            initialTask={editingTask}
            onSubmit={editingTask ? (data) => handleUpdate(editingTask._id, data) : handleCreate}
            onCancel={editingTask ? () => setEditingTask(null) : null}
          />
        </section>

        <section className="panel list-panel">
          <div className="filter-row">
            {["all", "pending", "in-progress", "completed"].map((f) => (
              <button
                key={f}
                className={`filter-tab ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f.replace("-", " ")} ({counts[f]})
              </button>
            ))}
          </div>

          {error && <p className="error-banner">⚠ {error}</p>}
          {loading ? (
            <p className="empty-state">Loading manifest…</p>
          ) : (
            <TaskList
              tasks={visibleTasks}
              onEdit={setEditingTask}
              onDelete={handleDelete}
              onCycleStatus={handleStatusCycle}
            />
          )}
        </section>
      </main>
    </div>
  );
}
