import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div style={{ padding: "1.5rem", borderBottom: "1px solid var(--border)" }}>
          <h2 style={{ color: "var(--primary)" }}>TaskFlow</h2>
        </div>
        <nav style={{ padding: "1.5rem 0", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <Link 
            to="/dashboard" 
            style={{ 
              padding: "0.75rem 1.5rem", 
              display: "block",
              background: location.pathname === "/dashboard" ? "var(--surface-light)" : "transparent",
              color: location.pathname === "/dashboard" ? "var(--primary)" : "var(--text-main)"
            }}
          >
            Dashboard
          </Link>
          <Link 
            to="/projects" 
            style={{ 
              padding: "0.75rem 1.5rem", 
              display: "block",
              background: location.pathname === "/projects" ? "var(--surface-light)" : "transparent",
              color: location.pathname === "/projects" ? "var(--primary)" : "var(--text-main)"
            }}
          >
            Projects
          </Link>
        </nav>
      </aside>

      <main className="main-content">
        <header className="navbar">
          <div>
            <h3 style={{ fontSize: "1.25rem", margin: 0 }}>
              {location.pathname === "/dashboard" ? "Dashboard" : "Projects"}
            </h3>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <span>Welcome, <strong>{user.name}</strong></span>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: "0.4rem 1rem" }}>
              Logout
            </button>
          </div>
        </header>

        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
}
