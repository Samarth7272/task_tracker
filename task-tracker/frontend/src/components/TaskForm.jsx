import React, { useState } from "react";

const emptyForm = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
  dueDate: "",
};

export default function TaskForm({ initialTask, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    initialTask
      ? {
          title: initialTask.title || "",
          description: initialTask.description || "",
          status: initialTask.status || "pending",
          priority: initialTask.priority || "medium",
          dueDate: initialTask.dueDate ? initialTask.dueDate.substring(0, 10) : "",
        }
      : emptyForm
  );
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const validate = () => {
    const next = {};
    if (!form.title.trim()) {
      next.title = "Title is required";
    } else if (form.title.trim().length < 3) {
      next.title = "Title must be at least 3 characters";
    } else if (form.title.trim().length > 100) {
      next.title = "Title cannot exceed 100 characters";
    }

    if (form.description.length > 500) {
      next.description = "Description cannot exceed 500 characters";
    }

    if (form.dueDate) {
      const chosen = new Date(form.dueDate);
      if (Number.isNaN(chosen.getTime())) {
        next.dueDate = "Enter a valid date";
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    try {
      setSubmitting(true);
      await onSubmit({
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        dueDate: form.dueDate || null,
      });
      if (!initialTask) setForm(emptyForm);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Draft submission report"
          aria-invalid={!!errors.title}
        />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={3}
          value={form.description}
          onChange={handleChange}
          placeholder="Optional details…"
        />
        {errors.description && <span className="field-error">{errors.description}</span>}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="pending">Pending</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="dueDate">Due date</label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
          />
          {errors.dueDate && <span className="field-error">{errors.dueDate}</span>}
        </div>
      </div>

      {serverError && <p className="field-error server">{serverError}</p>}

      <div className="form-actions">
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? "Saving…" : initialTask ? "Save changes" : "Add to manifest"}
        </button>
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
