import { useState, useEffect } from "react";
import axios from "axios";

export default function TaskModal({ isOpen, onClose, onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [projectId, setProjectId] = useState("");
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (isOpen) {
      fetchData();
    }
  }, [isOpen]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: token };
      
      const [usersRes, projectsRes] = await Promise.all([
        axios.get("/api/auth/users", { headers }),
        axios.get("/api/projects", { headers })
      ]);
      
      setUsers(usersRes.data);
      setProjects(projectsRes.data);
      
      if (usersRes.data.length > 0) setAssignedTo(usersRes.data[0]._id);
      if (projectsRes.data.length > 0) setProjectId(projectsRes.data[0]._id);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "/api/tasks",
        { title, description, assignedTo, project: projectId },
        { headers: { Authorization: token } }
      );
      
      onTaskCreated();
      onClose();
      setTitle("");
      setDescription("");
    } catch (error) {
      console.error(error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2>Create New Task</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "1.5rem" }}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Title</label>
            <input 
              type="text" 
              className="input-control" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              required 
            />
          </div>
          
          <div className="input-group">
            <label>Description</label>
            <textarea 
              className="input-control" 
              rows="3" 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
            />
          </div>

          <div className="input-group">
            <label>Assign To</label>
            <select 
              className="input-control" 
              value={assignedTo} 
              onChange={(e) => setAssignedTo(e.target.value)}
            >
              {users.map(user => (
                <option key={user._id} value={user._id}>{user.name}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>Project</label>
            <select 
              className="input-control" 
              value={projectId} 
              onChange={(e) => setProjectId(e.target.value)}
            >
              {projects.length === 0 && <option value="">No projects available</option>}
              {projects.map(p => (
                <option key={p._id} value={p._id}>{p.title}</option>
              ))}
            </select>
          </div>
          
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem", marginTop: "2rem" }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary">Create Task</button>
          </div>
        </form>
      </div>
    </div>
  );
}
