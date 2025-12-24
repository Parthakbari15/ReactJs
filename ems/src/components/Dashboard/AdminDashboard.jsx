import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import StatCard from "./StatCard";
import NavItem from "./NavItem";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState(0);

  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    employee: "",
  });

  const employees = ["Rahul", "Priya", "Amit", "Sneha"];

  const addTask = () => {
    if (!form.title || !form.employee) return;
    setTasks([
      ...tasks,
      {
        ...form,
        status: "Pending",
        id: Date.now(),
      },
    ]);

    setForm({ title: "", description: "", date: "", employee: "" });
  };

  const stats = {
    pending: tasks.filter((t) => t.status === "Pending").length,
    progress: tasks.filter((t) => t.status === "In Progress").length,
    completed: tasks.filter((t) => t.status === "Completed").length,
  };

  return (
    <div className="h-screen flex bg-sky-50">
      {/* Sidebar (hidden on mobile) */}
      <aside className="hidden md:flex w-64 bg-sky-600 text-white flex-col">
        <div className="px-6 py-6 text-2xl font-bold border-b border-sky-500">
          Aim2Excel
        </div>

        <nav className="flex-1 px-4 py-6 space-y-3 text-sm">
          <NavItem
            label="Dashboard"
            active={activeNav === 0}
            onClick={() => setActiveNav(0)}
          />
          <NavItem
            label="Tasks"
            active={activeNav === 1}
            onClick={() => setActiveNav(1)}
          />
          <NavItem
            label="Employees"
            active={activeNav === 2}
            onClick={() => setActiveNav(2)}
          />
        </nav>

        <div className="px-4 py-4 border-t border-sky-500">
          <button
            onClick={() => navigate("/")}
            className="w-full bg-white text-sky-600 py-2 rounded-lg font-medium hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
          <h1 className="text-2xl font-semibold text-gray-800">
            Admin Dashboard
          </h1>
          <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl shadow-xl">
            <div className="text-right">
              <p className="text-sm font-medium">Admin</p>
              <p className="text-xs text-gray-500">admin@aim2excel.com</p>
            </div>
            <div className="w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold">
              A
            </div>
          </div>
        </div>

        {/* Dashboard */}
        {activeNav === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <StatCard title="Pending Tasks" count={stats.pending} />
            <StatCard title="In Progress" count={stats.progress} />
            <StatCard title="Completed Tasks" count={stats.completed} />
          </div>
        )}

        {/* Tasks */}
        {activeNav === 1 && (
          <div className="grid grid-cols-1 gap-6">
            {/* Create Task */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-lg font-semibold mb-4 text-sky-600">
                Create New Task
              </h2>

              <input
                placeholder="Task Title"
                className="w-full border rounded-lg px-4 py-2 mb-3 text-sm sm:text-base focus:ring-2 focus:ring-sky-400 outline-none"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />

              <textarea
                placeholder="Task Description"
                rows="3"
                className="w-full border rounded-lg px-4 py-2 mb-3 text-sm sm:text-base focus:ring-2 focus:ring-sky-400 outline-none"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />

              <input
                type="date"
                className="w-full border rounded-lg px-4 py-2 mb-3 text-sm sm:text-base focus:ring-2 focus:ring-sky-400 outline-none"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />

              <select
                className="w-full border rounded-lg px-4 pr-10 py-2 mb-4 text-sm sm:text-base focus:ring-2 focus:ring-sky-400 outline-none"
                value={form.employee}
                onChange={(e) => setForm({ ...form, employee: e.target.value })}
              >
                <option value="">Assign Employee</option>
                {employees.map((emp) => (
                  <option key={emp}>{emp}</option>
                ))}
              </select>

              <button
                onClick={addTask}
                className="w-full bg-sky-500 text-white py-2 rounded-lg font-medium hover:bg-sky-600 transition"
              >
                Create Task
              </button>
            </div>

            {/* Task List */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-lg font-semibold mb-4 text-sky-600">
                Assigned Tasks
              </h2>

              {tasks.length === 0 ? (
                <p className="text-gray-500 text-sm">No tasks created yet.</p>
              ) : (
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="border rounded-xl p-4 hover:shadow transition"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                        <div>
                          <h4 className="font-semibold">{task.title}</h4>
                          <p className="text-sm text-gray-600">
                            {task.description}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {task.employee} • {task.date}
                          </p>
                        </div>

                        <span className="text-xs px-3 py-1 rounded-full bg-amber-100 text-amber-700 w-fit">
                          {task.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Employees */}
        {activeNav === 2 && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-lg font-semibold mb-4 text-sky-600">
              Employees
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {employees.map((emp, index) => (
                <div
                  key={index}
                  className="border rounded-xl p-4 flex items-center justify-between hover:shadow transition"
                >
                  <div>
                    <p className="font-medium">{emp}</p>
                    <p className="text-xs text-gray-500">Employee</p>
                  </div>

                  <span className="text-xs px-3 py-1 rounded-full bg-sky-100 text-sky-600">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
