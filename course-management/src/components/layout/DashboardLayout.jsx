import Sidebar from "../Sidebar";
import Navbar from "../Navbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="shell">
      <Sidebar />

      <div className="shell-content">
        <Navbar />
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
