
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function DashboardLayout({ children }) {
  return (
    <div className="dashboard">

      <Navbar />

      <div className="dashboard-body">

        <Sidebar />

        <main className="main-content">
          {children}
        </main>

      </div>

      <footer className="dashboard-footer">
        Copyright © 2026{" "}
        <a href="https://jalatechnologies.com">
          JALA Technologies
        </a>
        . All rights reserved.
      </footer>

    </div>
  );
}

export default DashboardLayout;

