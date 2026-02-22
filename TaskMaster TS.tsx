// App.tsx
import React, { useState, createContext, useContext, ReactNode } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from "react-router-dom";

// ----- Types -----
interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

// ----- Context -----
interface TaskContextType {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (task: Task) => setTasks([...tasks, task]);
  const updateTask = (task: Task) => setTasks(tasks.map(t => (t.id === task.id ? task : t)));
  const deleteTask = (id: string) => setTasks(tasks.filter(t => t.id !== id));

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};

// ----- Components -----
const TaskList = () => {
  const context = useContext(TaskContext);
  if (!context) return null;

  return (
    <div>
      {context.tasks.map(task => (
        <div key={task.id} style={{ border: "1px solid #ccc", padding: "10px", margin: "5px" }}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <Link to={`/task/${task.id}`}>View</Link> | <Link to={`/task/edit/${task.id}`}>Edit</Link>
        </div>
      ))}
    </div>
  );
};

const TaskForm = ({ existingTask }: { existingTask?: Task }) => {
  const context = useContext(TaskContext);
  const navigate = useNavigate();
  if (!context) return null;

  const [title, setTitle] = useState(existingTask?.title || "");
  const [description, setDescription] = useState(existingTask?.description || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (existingTask) {
      context.updateTask({ ...existingTask, title, description });
    } else {
      context.addTask({ id: Date.now().toString(), title, description, completed: false });
    }
    navigate("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />
      <br />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
      <br />
      <button type="submit">{existingTask ? "Update" : "Create"} Task</button>
    </form>
  );
};

const TaskDetails = () => {
  const { id } = useParams<{ id: string }>();
  const context = useContext(TaskContext);
  if (!context) return null;

  const task = context.tasks.find(t => t.id === id);
  if (!task) return <p>Task not found</p>;

  return (
    <div>
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <Link to={`/task/edit/${task.id}`}>Edit</Link>
    </div>
  );
};

// ----- Pages -----
const DashboardPage = () => (
  <div>
    <h1>Task Dashboard</h1>
    <Link to="/task/new">Create New Task</Link>
    <TaskList />
  </div>
);

const TaskCreatePage = () => (
  <div>
    <h1>Create Task</h1>
    <TaskForm />
  </div>
);

const TaskEditPage = () => {
  const { id } = useParams<{ id: string }>();
  const context = useContext(TaskContext);
  if (!context) return null;
  const task = context.tasks.find(t => t.id === id);
  if (!task) return <p>Task not found</p>;

  return (
    <div>
      <h1>Edit Task</h1>
      <TaskForm existingTask={task} />
    </div>
  );
};

const TaskDetailPage = () => <TaskDetails />;

// ----- Main App -----
const App = () => {
  return (
    <TaskProvider>
      <Router>
        <Routes>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/task/new" element={<TaskCreatePage />} />
          <Route path="/task/edit/:id" element={<TaskEditPage />} />
          <Route path="/task/:id" element={<TaskDetailPage />} />
          <Route path="*" element={<DashboardPage />} />
        </Routes>
      </Router>
    </TaskProvider>
  );
};
