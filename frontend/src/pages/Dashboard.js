import { useEffect, useState } from "react";
import axios from "axios";
import TaskModal from "../components/TaskModal";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("/api/tasks", {
        headers: { Authorization: token },
      });
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `/api/tasks/${taskId}`,
        { status: newStatus },
        { headers: { Authorization: token } }
      );
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const renderTaskCol = (status, title) => {
    const colTasks = tasks.filter(t => t.status === status);
    
    return (
      <div className="kanban-col">
        <div className="kanban-header">
          <span>{title}</span>
          <span className="badge" style={{ background: "var(--bg-color)" }}>{colTasks.length}</span>
        </div>
        <div className="kanban-cards">
          {colTasks.map((task) => (
            <div key={task._id} className="task-card">
              <h4>{task.title}</h4>
              <p>{task.description}</p>
              
              {task.assignedTo && (
                <div style={{ marginBottom: "0.5rem", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                  Assignee: {task.assignedTo.name}
                </div>
              )}
              
              <div className="task-meta">
                <select 
                  style={{ 
                    background: "transparent", 
                    color: "inherit", 
                    border: "1px solid var(--border)", 
                    borderRadius: "0.25rem",
                    padding: "0.25rem"
                  }}
                  value={task.status}
                  onChange={(e) => updateTaskStatus(task._id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                
                <span className={`badge badge-${task.status}`}>
                  {task.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ marginBottom: "0.5rem" }}>Task Board</h1>
          <p style={{ color: "var(--text-muted)" }}>Manage your team tasks effectively.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          + Create Task
        </button>
      </div>

      <div className="kanban-board">
        {renderTaskCol("pending", "To Do")}
        {renderTaskCol("in-progress", "In Progress")}
        {renderTaskCol("completed", "Done")}
      </div>

      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onTaskCreated={fetchTasks} 
      />
    </>
  );
}

export default Dashboard;