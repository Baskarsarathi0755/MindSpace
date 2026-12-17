
import { useState } from "react";

function Calendar({ tasks }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  // Today's date in YYYY-MM-DD format
  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  // Month name
  const monthName = currentDate.toLocaleString("default", {
    month: "long"
  });

  // Month navigation
  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Generate calendar dates
  const calendarDays = [];

  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= totalDays; day++) {
    calendarDays.push(day);
  }

  // Complete the final calendar row
  while (calendarDays.length % 7 !== 0) {
    calendarDays.push(null);
  }

  // Format dates
  const formatDate = (day) => {
    return [
      year,
      String(month + 1).padStart(2, "0"),
      String(day).padStart(2, "0")
    ].join("-");
  };

  // Tasks for selected date
  const selectedTasks = selectedDate
    ? tasks.filter((task) => task.dueDate === selectedDate)
    : [];

  // Monthly task statistics
  const monthTasks = tasks.filter((task) => {
    if (!task.dueDate) return false;

    const taskDate = new Date(`${task.dueDate}T00:00:00`);

    return (
      taskDate.getFullYear() === year &&
      taskDate.getMonth() === month
    );
  });

  const completedTasks = monthTasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = monthTasks.length - completedTasks;

  return (
    <div className="editorial-calendar-page">

      {/* Calendar introduction */}
      <section className="calendar-hero">

        <div>
          <span className="dashboard-eyebrow">
            YOUR PERSONAL PLANNER
          </span>

          <h1>
            Make time for <span>what matters.</span>
          </h1>

          <p>
            A little planning today creates more space
            for the things you love tomorrow.
          </p>
        </div>

        <div className="calendar-hero-date">
          <span>{today.toLocaleString("default", {
            month: "long"
          })}</span>

          <strong>{today.getDate()}</strong>

          <small>{today.getFullYear()}</small>
        </div>

      </section>

      {/* Monthly overview */}
      <section className="calendar-overview">

        <div className="calendar-overview-card">
          <span className="overview-symbol">✳</span>
          <div>
            <strong>{monthTasks.length}</strong>
            <span>Total tasks</span>
          </div>
        </div>

        <div className="calendar-overview-card">
          <span className="overview-symbol completed-symbol">✓</span>
          <div>
            <strong>{completedTasks}</strong>
            <span>Completed</span>
          </div>
        </div>

        <div className="calendar-overview-card">
          <span className="overview-symbol pending-symbol">○</span>
          <div>
            <strong>{pendingTasks}</strong>
            <span>Remaining</span>
          </div>
        </div>

      </section>

      {/* Calendar workspace */}
      <section className="calendar-workspace">

        <div className="calendar-workspace-heading">

          <div>
            <span className="dashboard-eyebrow">
              PLAN YOUR DAYS
            </span>

            <h2>Your calendar.</h2>

            <p>
              Select any date to explore its scheduled tasks.
            </p>
          </div>

          <div className="calendar-navigation">
            <button
              type="button"
              onClick={previousMonth}
              aria-label="Previous month"
            >
              ←
            </button>

            <h3>{monthName} {year}</h3>

            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
            >
              →
            </button>
          </div>

        </div>

        {/* Weekday headings */}
        <div className="calendar-grid calendar-weekdays">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
            (day) => (
              <div key={day}>{day}</div>
            )
          )}
        </div>

        {/* Calendar dates */}
        <div className="calendar-grid editorial-calendar-grid">

          {calendarDays.map((day, index) => {
            const dateString = day ? formatDate(day) : null;

            const dayTasks = day
              ? tasks.filter(
                  (task) => task.dueDate === dateString
                )
              : [];

            const completedCount = dayTasks.filter(
              (task) => task.completed
            ).length;

            const isToday = dateString === todayString;
            const isSelected = dateString === selectedDate;

            return (
              <button
                type="button"
                className={`calendar-day ${
                  isToday ? "today" : ""
                } ${
                  isSelected ? "selected" : ""
                } ${!day ? "empty-day" : ""}`}
                key={index}
                disabled={!day}
                onClick={() => {
                  if (day) {
                    setSelectedDate(dateString);
                  }
                }}
              >

                {day && (
                  <>
                    <div className="calendar-date-row">
                      <span className="calendar-date">
                        {day}
                      </span>

                      {dayTasks.length > 0 && (
                        <span className="calendar-task-count">
                          {dayTasks.length}
                        </span>
                      )}
                    </div>

                    {dayTasks.length > 0 && (
                      <div className="calendar-completion">
                        {completedCount}/{dayTasks.length} done
                      </div>
                    )}

                    <div className="calendar-day-tasks">
                      {dayTasks.slice(0, 3).map((task) => (
                        <div
                          key={task.id}
                          className={`calendar-task ${
                            (task.priority || "Medium").toLowerCase()
                          } ${
                            task.completed
                              ? "calendar-task-completed"
                              : ""
                          }`}
                          title={task.title}
                        >
                          {task.title}
                        </div>
                      ))}

                      {dayTasks.length > 3 && (
                        <span className="calendar-more-tasks">
                          +{dayTasks.length - 3} more
                        </span>
                      )}
                    </div>
                  </>
                )}

              </button>
            );
          })}

        </div>

        {/* Calendar legend */}
        <div className="calendar-legend">
          <span>
            <i className="legend-dot high-dot" />
            High priority
          </span>

          <span>
            <i className="legend-dot medium-dot" />
            Medium priority
          </span>

          <span>
            <i className="legend-dot low-dot" />
            Low priority
          </span>
        </div>

      </section>

      {/* Selected date details */}
      {selectedDate && (
        <section className="selected-date-panel">

          <div className="selected-date-heading">

            <div>
              <span className="dashboard-eyebrow">
                YOUR DAILY PLAN
              </span>

              <h3>
                {new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
                  "en-IN",
                  {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                  }
                )}
              </h3>
            </div>

            <span className="selected-date-count">
              {selectedTasks.length}{" "}
              {selectedTasks.length === 1 ? "TASK" : "TASKS"}
            </span>

          </div>

          {selectedTasks.length === 0 ? (
            <div className="selected-date-empty">
              <span>✳</span>
              <p>No tasks planned for this day.</p>
            </div>
          ) : (
            <div className="selected-date-tasks">

              {selectedTasks.map((task) => (
                <article
                  key={task.id}
                  className="selected-date-task"
                >

                  <span className={
                    task.completed
                      ? "selected-task-check done"
                      : "selected-task-check"
                  }>
                    {task.completed ? "✓" : "○"}
                  </span>

                  <span className="selected-task-title">
                    {task.title}
                  </span>

                  <span className={`selected-task-priority ${
                    (task.priority || "Medium").toLowerCase()
                  }`}>
                    {task.priority || "Medium"}
                  </span>

                </article>
              ))}

            </div>
          )}

        </section>
      )}

    </div>
  );
}

export default Calendar;
