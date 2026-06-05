import { useState } from "react";
import MainLayout from "../layout/MainLayout";
import { useAppData } from "../context/AppDataContext";

const Tasks = () => {
  const { tasks, setTasks } = useAppData();
  const [title, setTitle] = useState("");

  const addTask = () => {
    if (!title.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), title, priority: "Medium", status: "Pending", due: "Today" },
    ]);
    setTitle("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "Completed" ? "Pending" : "Completed" }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold">Task Manager</h1>
      <p className="text-slate-500 mt-2 mb-8">Add, complete and delete tasks.</p>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 mb-8 flex gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add new task"
          className="flex-1 px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200"
        />
        <button onClick={addTask} className="bg-blue-600 text-white px-6 rounded-2xl">
          Add
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white border border-slate-200 rounded-3xl p-6">
            <h3 className="text-xl font-bold">{task.title}</h3>
            <p className="text-slate-500 mt-2">Status: {task.status}</p>

            <div className="flex gap-3 mt-5">
              <button
                onClick={() => toggleTask(task.id)}
                className="bg-slate-900 text-white px-5 py-2 rounded-xl"
              >
                Toggle
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="border border-red-200 text-red-600 px-5 py-2 rounded-xl"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </MainLayout>
  );
};

export default Tasks;