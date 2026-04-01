import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/dashboard", label: "All Courses", shortLabel: "Courses" },
  { to: "/create", label: "Create Course", shortLabel: "Create" },
  { to: "/delete-course", label: "Delete Course", shortLabel: "Delete" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand-mark">CMS</div>

      <nav className="sidebar-nav" aria-label="Primary">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `sidebar-link${isActive ? " active" : ""}`
            }
          >
            <span>{item.shortLabel}</span>
            <small>{item.label}</small>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
