
import { NavLink } from "react-router-dom";

function Sidebar() {
  const navItems = [
    { to: "/", label: "Home" },
    { to: "/tasks", label: "My Tasks" },
    { to: "/notes", label: "Journal" },
    { to: "/calendar", label: "Calendar" },
    { to: "/focus", label: "Focus" }
  ];

  return (
    <nav className="floating-navigation">
      <NavLink to="/" end className="navigation-brand">
        <span className="brand-mark">M</span>
        <span>MindSpace</span>
      </NavLink>

      <div className="navigation-links">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              isActive ? "navigation-link active" : "navigation-link"
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Sidebar;
