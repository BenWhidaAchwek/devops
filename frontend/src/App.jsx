
import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  ClipboardList,
  Settings as SettingsIcon,
  CalendarDays,
  Search,
  Bell,
  Plus,
  CheckCircle2,
  Clock3,
  ListTodo,
  TrendingUp,
  LoaderCircle,
  AlertCircle,
  Pencil,
  Trash2,
  X,
  Save
} from "lucide-react";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "./services/taskService";

import Calendar from "./components/Calendar";
import Parametre from "./components/parametre";

import "./App.css";

function App() {

  // Navigation
  const [activePage, setActivePage] = useState("dashboard");

  // Formulaire
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "TODO",
    priority: "MEDIUM",
    due_date: ""
  });

  // Tâches
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Récupérer les tâches
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTasks();
      setTasks(data);

    } catch (err) {
      console.error("Erreur API:", err);
      setError("Impossible de récupérer les tâches. Vérifiez le Backend.");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Réinitialiser le formulaire
  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      status: "TODO",
      priority: "MEDIUM",
      due_date: ""
    });

    setEditingId(null);
  };

  // Statistiques
  const totalTasks = tasks.length;

  const todoTasks = tasks.filter(
    task => task.status === "TODO"
  ).length;

  const inProgressTasks = tasks.filter(
    task => task.status === "IN_PROGRESS"
  ).length;

  const completedTasks = tasks.filter(
    task => task.status === "DONE"
  ).length;

  // Recherche
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  // Traduire les statuts
  const getStatusLabel = (status) => {
    const labels = {
      TODO: "To Do",
      IN_PROGRESS: "In Progress",
      DONE: "Completed"
    };

    return labels[status] || status;
  };

  // Traduire les priorités
  const getPriorityLabel = (priority) => {
    const labels = {
      LOW: "Low",
      MEDIUM: "Medium",
      HIGH: "High"
    };

    return labels[priority] || priority;
  };

  // Changement des champs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Ajouter
  const handleAdd = () => {
    resetForm();
    setShowForm(true);
  };

  // Modifier
  const handleEdit = (task) => {
    setEditingId(task.id);

    setFormData({
      title: task.title || "",
      description: task.description || "",
      status: task.status || "TODO",
      priority: task.priority || "MEDIUM",
      due_date: task.due_date
        ? String(task.due_date).slice(0, 10)
        : ""
    });

    setShowForm(true);
  };

  // Fermer le formulaire
  const handleCloseForm = () => {
    setShowForm(false);
    resetForm();
  };

  // Ajouter ou modifier
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Le titre est obligatoire !");
      return;
    }

    try {
      setSaving(true);

      const taskData = {
        ...formData,
        title: formData.title.trim(),
        due_date: formData.due_date || null
      };

      if (editingId !== null) {
        await updateTask(editingId, taskData);
      } else {
        await createTask(taskData);
      }

      await fetchTasks();
      handleCloseForm();

    } catch (err) {
      console.error("Erreur:", err);
      alert("Impossible d'enregistrer la tâche.");

    } finally {
      setSaving(false);
    }
  };

  // Supprimer
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await deleteTask(id);
      await fetchTasks();

    } catch (err) {
      console.error("Erreur:", err);
      alert("Impossible de supprimer cette tâche.");
    }
  };

  // Tableau des tâches réutilisable
  function renderTasks() {
    return (
      <>
        <div className="table-tools">
          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading && (
          <div className="message-state">
            <LoaderCircle className="loading-icon" size={30} />
            <p>Loading tasks...</p>
          </div>
        )}

        {!loading && error && (
          <div className="message-state error-message">
            <AlertCircle size={30} />
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="table-container">
            <table className="tasks-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Task</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Due Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredTasks.map((task) => (
                  <tr key={task.id}>

                    <td>#{task.id}</td>

                    <td>
                      <div className="task-title">
                        <strong>{task.title}</strong>
                        <span>
                          {task.description || "No description"}
                        </span>
                      </div>
                    </td>

                    <td>
                      <span className={`status-badge ${task.status?.toLowerCase()}`}>
                        {getStatusLabel(task.status)}
                      </span>
                    </td>

                    <td>
                      <span className={`priority-badge ${task.priority?.toLowerCase()}`}>
                        {getPriorityLabel(task.priority)}
                      </span>
                    </td>

                    <td>
                      {task.due_date
                        ? String(task.due_date).slice(0, 10)
                        : "—"}
                    </td>

                    <td>
                      <div className="action-buttons">

                        <button
                          type="button"
                          className="edit-button"
                          title="Edit Task"
                          onClick={() => handleEdit(task)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          className="delete-button"
                          title="Delete Task"
                          onClick={() => handleDelete(task.id)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {filteredTasks.length === 0 && (
                  <tr>
                    <td colSpan="6" className="no-tasks">
                      No tasks found.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <h2 className="logo">
          Task<span>Flow</span>
        </h2>

        <p className="menu-label">MENU</p>

        <nav className="sidebar-nav">

          <button
            className={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
            onClick={() => setActivePage("dashboard")}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>

          <button
            className={`nav-item ${activePage === "tasks" ? "active" : ""}`}
            onClick={() => setActivePage("tasks")}
          >
            <ClipboardList size={20} />
            My Tasks
          </button>

          <button
            className={`nav-item ${activePage === "calendar" ? "active" : ""}`}
            onClick={() => setActivePage("calendar")}
          >
            <CalendarDays size={20} />
            Calendar
          </button>

          <button
            className={`nav-item ${activePage === "settings" ? "active" : ""}`}
            onClick={() => setActivePage("settings")}
          >
            <SettingsIcon size={20} /> 
            Settings
          </button>

        </nav>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* HEADER */}
        <header className="topbar">

          <div>
            <h1>
              {activePage === "dashboard" && "Dashboard"}
              {activePage === "tasks" && "My Tasks"}
              {activePage === "calendar" && "Calendar"}
              {activePage === "settings" && "Settings"}
            </h1>

            <p>
              {activePage === "dashboard" && "Welcome back! Here's your task overview."}
              {activePage === "tasks" && "Manage and organize your tasks."}
              {activePage === "calendar" && "Manage your tasks and deadlines."}
              {activePage === "settings" && "Customize your TaskFlow experience."}
            </p>
          </div>

          <div className="topbar-right">
            <button className="icon-button" type="button">
              <Bell size={20} />
            </button>

            <div className="profile">
              <div className="avatar">U</div>
              <span>User</span>
            </div>
          </div>

        </header>

        {/* MODAL ADD / EDIT */}
        {showForm && (
          <div className="modal-overlay">

            <div className="task-modal">

              <div className="modal-header">
                <div>
                  <h2>
                    {editingId !== null ? "Edit Task" : "Create New Task"}
                  </h2>

                  <p>
                    {editingId !== null
                      ? "Update your task information."
                      : "Add a new task to your project."}
                  </p>
                </div>

                <button
                  className="close-button"
                  type="button"
                  onClick={handleCloseForm}
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="form-group">
                  <label>Task Title *</label>
                  <input
                    type="text"
                    name="title"
                    placeholder="Enter task title..."
                    value={formData.title}
                    onChange={handleChange}
                    required
                    maxLength={150}
                  />
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    placeholder="Describe your task..."
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                  />
                </div>

                <div className="form-row">

                  <div className="form-group">
                    <label>Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="TODO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="DONE">Completed</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Priority</label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleChange}
                    >
                      <option value="LOW">Low</option>
                      <option value="MEDIUM">Medium</option>
                      <option value="HIGH">High</option>
                    </select>
                  </div>

                </div>

                <div className="form-group">
                  <label>Due Date</label>
                  <input
                    type="date"
                    name="due_date"
                    value={formData.due_date}
                    onChange={handleChange}
                  />
                </div>

                <div className="modal-actions">

                  <button
                    type="button"
                    className="cancel-button"
                    onClick={handleCloseForm}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="save-button"
                    disabled={saving}
                  >
                    <Save size={17} />
                    {saving
                      ? "Saving..."
                      : editingId !== null
                        ? "Update Task"
                        : "Save Task"}
                  </button>

                </div>

              </form>
            </div>
          </div>
        )}

        {/* DASHBOARD PAGE */}
        {activePage === "dashboard" && (
          <>
            <section className="stats-grid">

              <div className="stat-card">
                <div className="stat-icon purple">
                  <ListTodo size={23} />
                </div>
                <p>Total Tasks</p>
                <h2>{totalTasks}</h2>
                <span>All project tasks</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon orange">
                  <Clock3 size={23} />
                </div>
                <p>To Do</p>
                <h2>{todoTasks}</h2>
                <span>Tasks not started</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon blue">
                  <TrendingUp size={23} />
                </div>
                <p>In Progress</p>
                <h2>{inProgressTasks}</h2>
                <span>Currently working</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon green">
                  <CheckCircle2 size={23} />
                </div>
                <p>Completed</p>
                <h2>{completedTasks}</h2>
                <span>Successfully completed</span>
              </div>

            </section>

            <section className="tasks-section">
              <div className="section-header">
                <div>
                  <h2>Recent Tasks</h2>
                  <p>Your latest project tasks.</p>
                </div>

                <button
                  className="add-button"
                  onClick={handleAdd}
                >
                  <Plus size={19} />
                  Add Task
                </button>
              </div>

              {renderTasks()}
            </section>
          </>
        )}

        {/* MY TASKS PAGE */}
        {activePage === "tasks" && (
          <section className="tasks-section">

            <div className="section-header">
              <div>
                <h2>My Tasks</h2>
                <p>Manage and track all your tasks.</p>
              </div>

              <button className="add-button" onClick={handleAdd}>
                <Plus size={19} />
                Add Task
              </button>
            </div>

            {renderTasks()}

          </section>
        )}

        {/* CALENDAR PAGE */}
        {activePage === "calendar" && (
          <Calendar
            tasks={tasks}
            onEditTask={handleEdit}
          />
        )}

        {/* SETTINGS PAGE - TEMPORAIRE */}
        {activePage === "settings" && <Parametre />}
        

      </main>
    </div>
  );
}

export default App;
