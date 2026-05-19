import { useEffect, useState } from "react";
import axios from "axios";
import ProjectModal from "../components/ProjectModal";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("/api/projects", {
        headers: { Authorization: token },
      });
      setProjects(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ marginBottom: "0.5rem" }}>Projects</h1>
          <p style={{ color: "var(--text-muted)" }}>Manage all your team projects.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          + Create Project
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {projects.map((project) => (
          <div key={project._id} className="task-card">
            <h4>{project.title}</h4>
            <p>{project.description || "No description provided."}</p>
          </div>
        ))}
        {projects.length === 0 && (
          <div style={{ color: "var(--text-muted)", gridColumn: "1 / -1", textAlign: "center", padding: "3rem" }}>
            No projects found. Create one to get started.
          </div>
        )}
      </div>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onProjectCreated={fetchProjects}
      />
    </>
  );
}

export default Projects;
