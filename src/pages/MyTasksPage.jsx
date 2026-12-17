
import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function MyTasksPage() {
  const {
    tasks,
    loading,
    updateTask,
    deleteTask: removeTask
  } = useTasks();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  // Schedule editing states
  const [editingDateId, setEditingDateId] = useState(null);
  const [newDueDate, setNewDueDate] = useState("");
  const [savingDate, setSavingDate] = useState(false);
  const [dateError, setDateError] = useState("");

  // Get today's date in YYYY-MM-DD format
  const getTodayString = () => {
    const today = new Date();

    return [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0")
    ].join("-");
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = (task.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      status === "All" ||
      (status === "Completed" && task.completed) ||
      (status === "Pending" && !task.completed);

    return matchesSearch && matchesStatus;
  });

  // Task statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const remainingTasks = totalTasks - completedTasks;

  const progress = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

  // Open date editor
  const startDateEdit = (task) => {
    setEditingDateId(task.id);
    setNewDueDate(task.dueDate || getTodayString());
    setDateError("");
  };

  // Cancel date editing
  const cancelDateEdit = () => {
    setEditingDateId(null);
    setNewDueDate("");
    setDateError("");
  };

  // Save new due date to Firestore
  const saveDueDate = async (id) => {
    if (!newDueDate) {
      setDateError("Please select a date.");
      return;
    }

    if (newDueDate < getTodayString()) {
      setDateError("Please select today or a future date.");
      return;
    }

    try {
      setSavingDate(true);
      setDateError("");

      await updateTask(id, {
        dueDate: newDueDate
      });

      cancelDateEdit();

    } catch (error) {
      console.error("Failed to update due date:", error);
      setDateError("Could not update the date. Please try again.");
    } finally {
      setSavingDate(false);
    }
  };

  // Complete or undo task
  const toggleTask = async (id) => {
    const task = tasks.find((task) => task.id === id);

    if (!task) return;

    try {
      await updateTask(id, {
        completed: !task.completed
      });
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await removeTask(id);

      if (editingDateId === id) {
        cancelDateEdit();
      }
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="auth-loading">
        Loading your tasks...
      </div>
    );
  }

  return (
    <div className="editorial-tasks-page">

      {/* Page heading */}
      <section className="tasks-hero">
        <div>
          <span className="dashboard-eyebrow">
            YOUR PERSONAL WORKSPACE
          </span>

          <h1>
            Make room for <span>what matters.</span>
          </h1>

          <p>
            Organize your thoughts, focus on your priorities,
            and take one step forward at a time.
          </p>
        </div>

        <div className="tasks-hero-count">
          <strong>{remainingTasks}</strong>
          <span>Tasks to complete</span>
        </div>
      </section>

      {/* Progress overview */}
      <section className="tasks-progress-card">

        <div className="tasks-progress-heading">
          <div>
            <span className="dashboard-eyebrow">
              YOUR PROGRESS
            </span>

            <h2>Look how far you've come.</h2>
          </div>

          <strong>{progress}%</strong>
        </div>

        <div className="tasks-progress-track">
          <div
            className="tasks-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="tasks-progress-stats">
          <span>{completedTasks} completed</span>
          <span>{remainingTasks} remaining</span>
          <span>{totalTasks} total tasks</span>
        </div>

      </section>

      {/* Task workspace */}
      <section className="tasks-workspace">

        <div className="tasks-workspace-heading">
          <div>
            <span className="dashboard-eyebrow">
              PLAN YOUR DAY
            </span>

            <h2>Your task list</h2>

            <p>
              Keep your attention on the next small step.
            </p>
          </div>

          <span className="tasks-result-count">
            {filteredTasks.length} tasks
          </span>
        </div>

        {/* Search and filters */}
        <div className="tasks-controls">

          <div className="tasks-search">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search your tasks..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </div>

          <div className="tasks-filter">
            {["All", "Pending", "Completed"].map((item) => (
              <button
                type="button"
                key={item}
                className={
                  status === item ? "active" : ""
                }
                onClick={() => setStatus(item)}
              >
                {item}
              </button>
            ))}
          </div>

        </div>

        {/* Task list */}
        <div className="editorial-task-list">

          {filteredTasks.length === 0 ? (
            <div className="tasks-empty-state">
              <span>✳</span>

              <h3>
                {search
                  ? "No matching tasks"
                  : status === "Completed"
                  ? "Nothing completed yet"
                  : status === "Pending"
                  ? "You're all caught up"
                  : "Your space is waiting"}
              </h3>

              <p>
                {search
                  ? "Try searching with another keyword."
                  : "Head to your Dashboard to add something you'd like to accomplish."}
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <article
                className={`editorial-task-item ${
                  task.completed ? "completed" : ""
                }`}
                key={task.id}
              >

                {/* Complete task */}
                <button
                  type="button"
                  className={`editorial-task-check ${
                    task.completed ? "checked" : ""
                  }`}
                  onClick={() => toggleTask(task.id)}
                  aria-label={
                    task.completed
                      ? "Mark task as pending"
                      : "Mark task as completed"
                  }
                >
                  {task.completed ? "✓" : ""}
                </button>

                {/* Task information */}
                <div className="editorial-task-info">

                  <h3>{task.title}</h3>

                  <div className="editorial-task-meta">

                    <span className="editorial-task-category">
                      {task.category || "Personal"}
                    </span>

                    <span
                      className={`editorial-priority ${
                        (task.priority || "Medium").toLowerCase()
                      }`}
                    >
                      {task.priority || "Medium"} priority
                    </span>

                    {task.dueDate && (
                      <span className="editorial-task-date">
                        Due {task.dueDate}
                      </span>
                    )}

                  </div>

                  {/* Date editor */}
                  {editingDateId === task.id && (
                    <div className="task-date-editor">

                      <label htmlFor={`due-date-${task.id}`}>
                        Choose a new due date
                      </label>

                      <input
                        id={`due-date-${task.id}`}
                        type="date"
                        min={getTodayString()}
                        value={newDueDate}
                        onChange={(event) => {
                          setNewDueDate(event.target.value);
                          setDateError("");
                        }}
                      />

                      {dateError && (
                        <p className="task-date-error">
                          {dateError}
                        </p>
                      )}

                      <div className="task-date-actions">

                        <button
                          type="button"
                          onClick={cancelDateEdit}
                          disabled={savingDate}
                        >
                          Cancel
                        </button>

                        <button
                          type="button"
                          onClick={() => saveDueDate(task.id)}
                          disabled={savingDate || !newDueDate}
                        >
                          {savingDate ? "Saving..." : "Save Date"}
                        </button>

                      </div>

                    </div>
                  )}

                </div>

                {/* Task actions */}
                <div className="editorial-task-actions">

                  <span
                    className={
                      task.completed
                        ? "editorial-task-status done"
                        : "editorial-task-status pending"
                    }
                  >
                    {task.completed ? "Completed" : "In progress"}
                  </span>

                  <button
                    type="button"
                    className="task-reschedule-button"
                    onClick={() => startDateEdit(task)}
                  >
                    {editingDateId === task.id
                      ? "Change Date"
                      : "Reschedule"}
                  </button>

                  <button
                    type="button"
                    className="editorial-delete-button"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>

                </div>

              </article>
            ))
          )}

        </div>

      </section>

    </div>
  );
}

export default MyTasksPage;
