
import { useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/TaskContext";

function Dashboard() {
  const { user } = useAuth();
  const { tasks, loading, addTask } = useTasks();

  // Get today's date
  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  // Add task form states
  const [taskInput, setTaskInput] = useState("");
  const [category, setCategory] = useState("Personal");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState(todayString);

  // Get the user's name
  const userName = (
    user?.displayName ||
    user?.email?.split("@")[0] ||
    "Friend"
  );

  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });

  // Dynamic greeting
  const hour = today.getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 17
      ? "Good afternoon"
      : "Good evening";

  // Task statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const productivity = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

  // Today's tasks
  const dueTodayTasks = tasks.filter(
    (task) =>
      !task.completed &&
      task.dueDate === todayString
  );

  // Overdue tasks
  const overdueTasks = tasks.filter(
    (task) =>
      !task.completed &&
      task.dueDate &&
      task.dueDate < todayString
  );

  // Upcoming tasks
  const upcomingTasks = tasks
    .filter(
      (task) =>
        !task.completed &&
        task.dueDate &&
        task.dueDate >= todayString
    )
    .sort((a, b) =>
      a.dueDate.localeCompare(b.dueDate)
    )
    .slice(0, 4);

  // Recent tasks
  const recentTasks = tasks.slice(0, 4);

  // Add task
  const handleAddTask = async (event) => {
    event.preventDefault();

    if (!taskInput.trim() || !dueDate) return;

    try {
      await addTask({
        title: taskInput.trim(),
        completed: false,
        category,
        priority,
        dueDate
      });

      // Reset form after adding
      setTaskInput("");
      setCategory("Personal");
      setPriority("Medium");
      setDueDate(todayString);

    } catch (error) {
      console.error("Failed to add task:", error);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="auth-loading">
        Loading your dashboard...
      </div>
    );
  }

  return (
    <div className="mindspace-dashboard">

      {/* Welcome section */}
      <section className="dashboard-hero">

        <div className="dashboard-hero-content">
          <span className="dashboard-eyebrow">
            {formattedDate}
          </span>

          <h1>
            {greeting},{" "}
            <span>{userName.split(" ")[0]}.</span>
          </h1>

          <p>
            Make space for what matters.
            Every small step brings you closer
            to the person you want to become.
          </p>

          <Link to="/tasks" className="hero-action">
            Plan your day <span>→</span>
          </Link>
        </div>

        <div className="dashboard-quote">
          <span className="quote-mark">“</span>

          <p>
            Great things are done by a series
            of small things brought together.
          </p>

          <span className="quote-author">
            — Vincent van Gogh
          </span>
        </div>

      </section>

      {/* Statistics */}
      <section className="dashboard-stats">

        <div className="dashboard-section-heading">
          <div>
            <span className="dashboard-eyebrow">
              YOUR JOURNEY
            </span>

            <h2>Little steps, big progress.</h2>
          </div>
        </div>

        <div className="dashboard-stats-grid">

          <article className="dashboard-stat-card">
            <span className="stat-label">
              Total tasks
            </span>

            <strong>{totalTasks}</strong>

            <span className="stat-description">
              Tasks in your space
            </span>
          </article>

          <article className="dashboard-stat-card">
            <span className="stat-label">
              Completed
            </span>

            <strong>{completedTasks}</strong>

            <span className="stat-description">
              Steps you've finished
            </span>
          </article>

          <article className="dashboard-stat-card">
            <span className="stat-label">
              Remaining
            </span>

            <strong>{pendingTasks}</strong>

            <span className="stat-description">
              Things still to do
            </span>
          </article>

          <article className="dashboard-stat-card stat-highlight">
            <span className="stat-label">
              Your progress
            </span>

            <strong>{productivity}%</strong>

            <span className="stat-description">
              Overall completion
            </span>
          </article>

        </div>
      </section>

      {/* Progress and focus */}
      <section className="dashboard-middle-grid">

        <article className="daily-progress-card">
          <span className="dashboard-eyebrow">
            DAILY REFLECTION
          </span>

          <h2>You're making progress.</h2>

          <p>
            Every completed task is a promise
            you kept to yourself.
          </p>

          <div className="daily-progress-value">
            <strong>{productivity}%</strong>

            <span>
              {completedTasks} of {totalTasks} completed
            </span>
          </div>

          <div className="daily-progress-track">
            <div
              className="daily-progress-fill"
              style={{ width: `${productivity}%` }}
            />
          </div>

          <span className="progress-message">
            {productivity === 100 && totalTasks > 0
              ? "Wonderful! You've completed everything."
              : productivity >= 50
              ? "You're doing well. Keep moving forward."
              : "Start small. Your progress begins here."}
          </span>
        </article>

        <article className="focus-today-card">
          <span className="dashboard-eyebrow">
            MAKE TIME FOR YOURSELF
          </span>

          <div className="focus-decoration">✳</div>

          <h2>Find your focus.</h2>

          <p>
            Give yourself a little quiet time.
            One moment of focus can change your day.
          </p>

          <Link to="/focus" className="focus-action">
            Enter focus mode <span>→</span>
          </Link>
        </article>

      </section>

      {/* Today's overview */}
      <section className="dashboard-today-grid">

        <article className="today-overview-card">

          <div className="dashboard-card-heading">
            <div>
              <span className="dashboard-eyebrow">
                STAY ON TRACK
              </span>

              <h2>Today's overview</h2>
            </div>

            <Link to="/tasks">View all →</Link>
          </div>

          <div className="today-overview-item">
            <span>Due today</span>
            <strong>{dueTodayTasks.length}</strong>
          </div>

          <div className="today-overview-item">
            <span>Overdue</span>
            <strong>{overdueTasks.length}</strong>
          </div>

          <div className="today-overview-item">
            <span>Upcoming</span>
            <strong>{upcomingTasks.length}</strong>
          </div>

        </article>

        {/* Add task */}
        <article className="quick-task-card">

          <span className="dashboard-eyebrow">
            A LITTLE AT A TIME
          </span>

          <h2>What's on your mind?</h2>

          <p>
            Add one small thing you'd like to accomplish.
          </p>

          <form onSubmit={handleAddTask}>

            <input
              type="text"
              placeholder="Enter your task..."
              value={taskInput}
              onChange={(event) =>
                setTaskInput(event.target.value)
              }
              maxLength={100}
              required
            />

            <label htmlFor="task-category">
              Category
            </label>

            <select
              id="task-category"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value)
              }
            >
              <option value="Personal">Personal</option>
              <option value="Work">Work</option>
              <option value="Study">Study</option>
              <option value="Health">Health</option>
              <option value="Other">Other</option>
            </select>

            <label htmlFor="task-priority">
              Priority
            </label>

            <select
              id="task-priority"
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value)
              }
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <label htmlFor="task-due-date">
              Due Date
            </label>

            <input
              id="task-due-date"
              type="date"
              value={dueDate}
              min={todayString}
              onChange={(event) =>
                setDueDate(event.target.value)
              }
              required
            />

            <button type="submit">
              Add task +
            </button>

          </form>

        </article>

      </section>

      {/* Upcoming tasks */}
      <section className="dashboard-upcoming">

        <div className="dashboard-card-heading">
          <div>
            <span className="dashboard-eyebrow">
              LOOKING AHEAD
            </span>

            <h2>Coming up next</h2>
          </div>

          <Link to="/calendar">Open calendar →</Link>
        </div>

        {upcomingTasks.length === 0 ? (
          <div className="dashboard-empty-state">
            <span>✳</span>
            <p>
              No upcoming tasks. Enjoy the space
              you've created for yourself.
            </p>
          </div>
        ) : (
          <div className="dashboard-upcoming-list">

            {upcomingTasks.map((task) => (
              <div
                className="dashboard-upcoming-item"
                key={task.id}
              >
                <div className="upcoming-task-dot" />

                <div className="upcoming-task-details">
                  <h3>{task.title}</h3>

                  <span>
                    {task.category || "Personal"}
                  </span>
                </div>

                <time>
                  {task.dueDate}
                </time>
              </div>
            ))}

          </div>
        )}

      </section>

      {/* Recent tasks */}
      <section className="dashboard-recent">

        <div className="dashboard-card-heading">
          <div>
            <span className="dashboard-eyebrow">
              YOUR WORKSPACE
            </span>

            <h2>Recent tasks</h2>
          </div>

          <Link to="/tasks">Manage tasks →</Link>
        </div>

        {recentTasks.length === 0 ? (
          <div className="dashboard-empty-state">
            <span>✳</span>
            <p>
              Your journey starts with one task.
              Add something you'd like to accomplish.
            </p>
          </div>
        ) : (
          <div className="dashboard-recent-list">

            {recentTasks.map((task) => (
              <div
                className="dashboard-recent-item"
                key={task.id}
              >
                <span
                  className={
                    task.completed
                      ? "recent-task-check completed"
                      : "recent-task-check"
                  }
                >
                  {task.completed ? "✓" : ""}
                </span>

                <span
                  className={
                    task.completed
                      ? "recent-task-title completed"
                      : "recent-task-title"
                  }
                >
                  {task.title}
                </span>

                <span className="recent-task-category">
                  {task.category || "Personal"}
                </span>
              </div>
            ))}

          </div>
        )}

      </section>

    </div>
  );
}

export default Dashboard;
