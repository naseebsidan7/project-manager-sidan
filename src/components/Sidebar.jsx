import { NavLink } from "react-router-dom";
 

const Sidebar = () => {
  return (
    <aside className="sidebar">
    <h2 className="sidebar-title" onClick={() => window.location.reload()}  >
                PMU Tool
        </h2>
      <nav className="sidebar-nav">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/reminders"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Reminders
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
