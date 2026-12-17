
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc
} from "firebase/firestore";

import { db } from "../firebase";
import { useAuth } from "./AuthContext";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load tasks from Firestore
  useEffect(() => {
    if (!user) {
      setTasks([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const tasksRef = collection(db, "users", user.uid, "tasks");

    const unsubscribe = onSnapshot(
      tasksRef,
      (snapshot) => {
        const taskList = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data()
        }));

        setTasks(taskList);
        setLoading(false);
      },
      (error) => {
        console.error("Error loading tasks:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  // Add a new task
  const addTask = async (taskData) => {
    if (!user) return;

    try {
      await addDoc(
        collection(db, "users", user.uid, "tasks"),
        taskData
      );
    } catch (error) {
      console.error("Error adding task:", error);
      throw error;
    }
  };

  // Update an existing task
const updateTask = async (taskId, updatedData) => {
  if (!user) return;

  try {
    const taskRef = doc(
      db,
      "users",
      user.uid,
      "tasks",
      taskId
    );

    await updateDoc(taskRef, updatedData);
  } catch (error) {
    console.error("Error updating task:", error);
    throw error;
  }
};

// Delete an existing task
const deleteTask = async (taskId) => {
  if (!user) return;

  try {
    const taskRef = doc(
      db,
      "users",
      user.uid,
      "tasks",
      taskId
    );

    await deleteDoc(taskRef);
  } catch (error) {
    console.error("Error deleting task:", error);
    throw error;
  }
};

  return (
    <TaskContext.Provider
      value={{
  tasks,
  loading,
  addTask,
  updateTask,
  deleteTask
}}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}
