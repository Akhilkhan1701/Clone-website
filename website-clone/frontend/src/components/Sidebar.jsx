
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const [employeeOpen, setEmployeeOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const menuLinkClass = ({ isActive }) =>
    `sidebar-link ${isActive ? "active" : ""}`;

  const moreOptions = [
    { name: "Multiple Tabs", path: "multiple-tabs", icon: "" },
    { name: "Menu", path: "menu", icon: "" },
    { name: "Autocomplete", path: "autocomplete", icon: "" },
    { name: "Collapsible Content", path: "collapsiblecontent", icon: "" },
    { name: "Images", path: "images", icon: "" },
    { name: "Slider", path: "slider", icon: "" },
    { name: "Tooltips", path: "tooltips", icon: "" },
    { name: "Popups", path: "popups", icon: "" },
    { name: "Links", path: "links", icon: "" },
    { name: "CSS Properties", path: "cssproperties", icon: "" },
    { name: "iFrames", path: "iframes", icon: "" }
  ];

  return (
    <aside className="sidebar">

      <div className="user-profile">
        <div className="user-avatar">👤</div>
        <div>
          <strong>Guest User</strong>
          <p> User</p>
        </div>
      </div>

      <NavLink to="/home" className={menuLinkClass}>
        <span></span> Home
      </NavLink>

      {/* Employee */}
      <div>
        <div
          className="sidebar-link menu-heading"
          onClick={() => setEmployeeOpen(!employeeOpen)}
        >
          <span></span>
          Employee
          <span className="menu-arrow">
            {employeeOpen ? "⌄" : "‹"}
          </span>
        </div>

        {employeeOpen && (
          <div className="submenu">
            <NavLink to="/employee/create" className={menuLinkClass}>
               Create
            </NavLink>

            <NavLink to="/employee/search" className={menuLinkClass}>
               Search
            </NavLink>
          </div>
        )}
      </div>

      {/* More */}
      <div>
        <div
          className="sidebar-link menu-heading"
          onClick={() => setMoreOpen(!moreOpen)}
        >
          <span></span>
          More
          <span className="menu-arrow">
            {moreOpen ? "⌄" : "‹"}
          </span>
        </div>

        {moreOpen && (
          <div className="submenu">
            {moreOptions.map((item) => (
              <NavLink
                key={item.path}
                to={`/more/${item.path}`}
                className={menuLinkClass}
              >
                <span>{item.icon}</span>
                {item.name}
              </NavLink>
            ))}
          </div>
        )}
      </div>

      {/* Settings */}
      <div>
        <div
          className="sidebar-link menu-heading"
          onClick={() => setSettingsOpen(!settingsOpen)}
        >
          <span>⚙</span>
          Settings
          <span className="menu-arrow">
            {settingsOpen ? "⌄" : "‹"}
          </span>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
