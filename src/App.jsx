import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import MainLayout from "./components/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import { AuthProvider } from "./context/AuthContext";
import { TaskProvider } from "./context/TaskContext";
import { NotesProvider } from "./context/NotesContext";

import "./App.css";

// Load pages only when they are needed
const Dashboard = lazy(() => import("./pages/Dashboard"));
const CalendarPage = lazy(() => import("./pages/CalendarPage"));
const FocusPage = lazy(() => import("./pages/FocusPage"));
const MyTasksPage = lazy(() => import("./pages/MyTasksPage"));
const NotesPage = lazy(() => import("./pages/NotesPage"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));


function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <NotesProvider>
          <BrowserRouter>
            <Suspense fallback={<div className="page-loading">Loading...</div>}>
              <Routes>
                {/* Public Pages */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Protected Pages */}
                <Route element={<ProtectedRoute />}>
                  <Route element={<MainLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/tasks" element={<MyTasksPage />} />
                    <Route path="/notes" element={<NotesPage />} />
                    <Route path="/calendar" element={<CalendarPage />} />
                    <Route path="/focus" element={<FocusPage />} />
                  </Route>
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
        </NotesProvider>
      </TaskProvider>
    </AuthProvider>
  );
}

export default App;