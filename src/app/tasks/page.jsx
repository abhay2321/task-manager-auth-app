"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch("/api/tasks");
        if (res.status === 401) {
          router.push("/login");
          return;
        }
        if (res.ok) {
          const data = await res.json();
          setTasks(data);
        }
      } catch (error) {
        console.error("Failed to fetch tasks", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [router]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTaskTitle }),
      });

      if (res.ok) {
        const createdTask = await res.json();
        setTasks([...tasks, createdTask]);
        setNewTaskTitle("");
      }
    } catch (error) {
      console.error("Failed to create task", error);
    }
  };

  const toggleTaskCompletion = async (taskId, currentStatus) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isCompleted: !currentStatus }),
      });

      if (res.ok) {
        setTasks(
          tasks.map((t) =>
            t.id === taskId ? { ...t, isCompleted: !currentStatus } : t
          )
        );
      }
    } catch (error) {
      console.error("Failed to update task", error);
    }
  };

  const handleLogout = () => {
    fetch("/api/auth/logout", { method: "POST" }).finally(() => {
      router.push("/login");
      router.refresh();
    });
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-white bg-slate-900">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-900 p-4 md:p-8">
      <div className="glass-card max-w-4xl mx-auto p-6 md:p-8 min-h-[80vh]">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
            My Tasks
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-500/10 text-red-500 border border-red-500/20 px-4 py-2 rounded-lg font-semibold hover:bg-red-500/20 transition-all text-sm"
          >
            Logout
          </button>
        </header>

        <section className="mb-8">
          <form onSubmit={handleCreateTask} className="flex gap-4">
            <input
              className="input-field flex-1"
              type="text"
              placeholder="What needs to be done?"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
            />
            <button
              type="submit"
              className="btn-primary w-auto px-8 whitespace-nowrap"
            >
              Add Task
            </button>
          </form>
        </section>

        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                task.isCompleted
                  ? "bg-white/5 border-white/5 opacity-60"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span
                  className={`truncate ${
                    task.isCompleted
                      ? "line-through text-slate-400"
                      : "text-slate-100"
                  }`}
                >
                  {task.title}
                </span>
              </div>

              <button
                onClick={() => toggleTaskCompletion(task.id, task.isCompleted)}
                className={`ml-4 px-3 py-1.5 rounded-md text-sm font-medium border transition-all min-w-[100px] ${
                  task.isCompleted
                    ? "bg-emerald-500/20 text-emerald-500 border-emerald-500/30 hover:bg-emerald-500/30"
                    : "bg-indigo-500/20 text-indigo-400 border-indigo-500/30 hover:bg-indigo-500/30"
                }`}
              >
                {task.isCompleted ? "Completed" : "Complete"}
              </button>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && (
          <div className="text-center py-12 text-slate-500 border-2 border-dashed border-white/10 rounded-lg">
            <p>No tasks yet. Start by adding one above!</p>
          </div>
        )}
      </div>
    </div>
  );
}
