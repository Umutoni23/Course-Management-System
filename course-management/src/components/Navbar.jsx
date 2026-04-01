import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate("/");
  };

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Supervisor Workspace</p>
        <h1>Course Management System</h1>
      </div>

      <button type="button" className="ghost-button" onClick={handleLogout}>
        Log Out
      </button>
    </header>
  );
}
