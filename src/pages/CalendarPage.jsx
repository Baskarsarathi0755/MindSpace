
import { useTasks } from "../context/TaskContext";
import Calendar from "../components/Calendar";

function CalendarPage() {
  // Get tasks from Firestore through TaskContext
  const { tasks, loading } = useTasks();

  // Show loading while tasks are being fetched
  if (loading) {
    return (
      <div className="auth-loading">
        Loading your calendar...
      </div>
    );
  }

  return <Calendar tasks={tasks} />;
}

export default CalendarPage;
