
import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function Menu() {
  const [activeTab, setActiveTab] = useState("single");

  const [selectedSingle, setSelectedSingle] = useState("ASP.NET");

  const [expandedMenu, setExpandedMenu] = useState("");

  const [selectedSubMenu, setSelectedSubMenu] = useState("");

  const singleMenus = [
    "Testing",
    "JAVA",
    ".Net",
    "Database"
  ];

  const subMenus = {
    Testing: ["Selenium", "Manual Testing", "Db Test","Unit Test"],
    JAVA: ["Adv Java", "Core Java", "Spring","Hibernate"],
    ".Net": ["ASP.NET", "C#", "ADO.NET","MVC"],
    Database: ["SQL","MySQL", "Oracle", "H2"]
  };

  return (
    <DashboardLayout>

      <div className="page-heading">
        <h2>Menu</h2>

        <div className="breadcrumb">
          Home &gt; More &gt; Menu
        </div>
      </div>

      <div className="menu-page-card">

        {/* Tabs */}
        <div className="menu-tabs">

          <button
            className={
              activeTab === "single"
                ? "tab active-tab"
                : "tab"
            }
            onClick={() => setActiveTab("single")}
          >
            Single Menus
          </button>

          <button
            className={
              activeTab === "sub"
                ? "tab active-tab"
                : "tab"
            }
            onClick={() => setActiveTab("sub")}
          >
            Sub Menus
          </button>

        </div>

        <div className="menu-content">

          {/* SINGLE MENUS */}
          {activeTab === "single" && (
            <>
              <div className="menu-options">

                {singleMenus.map((item) => (
                  <button
                    key={item}
                    className="single-menu-item"
                    onClick={() => setSelectedSingle(item)}
                  >
                    {item}
                  </button>
                ))}

              </div>

              <div className="menu-result">
                You Have Selected {selectedSingle} Menu Option.
              </div>
            </>
          )}

          {/* SUB MENUS */}
          {activeTab === "sub" && (
            <>
              <div className="menu-options">

                {Object.entries(subMenus).map(
                  ([parent, children]) => (
                    <div key={parent}>

                      <button
                        className="single-menu-item"
                        onClick={() => {
                          setExpandedMenu(
                            expandedMenu === parent ? "" : parent
                          );
                          setSelectedSubMenu("");
                        }}
                      >
                        {parent}

                        <span className="submenu-indicator">
                          {expandedMenu === parent ? "−" : "+"}
                        </span>
                      </button>

                      {expandedMenu === parent && (
                        <div className="nested-menu">

                          {children.map((child) => (
                            <button
                              key={child}
                              className="nested-menu-item"
                              onClick={() => setSelectedSubMenu(child)}
                            >
                              {child}
                            </button>
                          ))}

                        </div>
                      )}

                    </div>
                  )
                )}

              </div>

              <div className="menu-result">
                {selectedSubMenu
                  ? `You Have Selected ${selectedSubMenu} Menu Option.`
                  : "Please select a submenu option."}
              </div>
            </>
          )}

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Menu;
