import DashboardLayout from "../../components/DashboardLayout";
import React, { useState } from "react";

function CssProperties() {
  const [activeTab, setActiveTab] = useState("Links");

  const [alerts, setAlerts] = useState([
    { id: 1, type: "success", title: "Success!", message: "Indicates a successful or positive action." },
    { id: 2, type: "info", title: "Info!", message: "Indicates a neutral informative change or action." },
    { id: 3, type: "warning", title: "Warning!", message: "Indicates a warning that might need attention." },
    { id: 4, type: "danger", title: "Danger!", message: "Indicates a dangerous or potentially negative action." }
  ]);

  const tabs = ["Links", "Labels", "Buttons", "Alerts", "Progress Bars"];

  const closeAlert = (id) => {
    setAlerts(alerts.filter((alert) => alert.id !== id));
  };

  return (
    <DashboardLayout>
    <div className="cssprop-page">
      <div className="cssprop-heading">
        <h2>Css Properties</h2>
        <p>Home &gt; More &gt; Css Properties</p>
      </div>

      <div className="cssprop-container">

        <div className="cssprop-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="cssprop-content">

          {activeTab === "Links" && (
            <div className="cssprop-links">
              <a href="https://www.google.com" target="_blank" rel="noreferrer">Link 1</a>
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer">Link 2</a>
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer">Link 3</a>
              <a href="https://www.wikipedia.org" target="_blank" rel="noreferrer">Link 4</a>
              <a href="https://jalatechnologies.com/" target="_blank" rel="noreferrer">Link 5</a>
            </div>
          )}

          {activeTab === "Labels" && (
            <div className="cssprop-labels">
              <span className="label-default">Default</span>
              <span className="label-primary">Primary</span>
              <span className="label-success">Success</span>
              <span className="label-info">Info</span>
              <span className="label-warning">Warning</span>
              <span className="label-danger">Danger</span>
            </div>
          )}

          {activeTab === "Buttons" && (
            <div className="cssprop-buttons">
              <button className="btn-default">Default</button>
              <button className="btn-primary">Primary</button>
              <button className="btn-success">Success</button>
              <button className="btn-warning">Warning</button>
              <button className="btn-danger">Danger</button>
            </div>
          )}

          {activeTab === "Alerts" && (
            <div className="cssprop-alerts">
              {alerts.map((alert) => (
                <div className={`alert-${alert.type}`} key={alert.id}>
                  <span>
                    <strong>{alert.title}</strong> {alert.message}
                  </span>
                  <button onClick={() => closeAlert(alert.id)}>×</button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Progress Bars" && (
            <div className="cssprop-progress">
              <div className="progress-track">
                <div className="progress-fill progress-green" style={{ width: "40%" }}></div>
              </div>

              <div className="progress-track">
                <div className="progress-fill progress-blue" style={{ width: "20%" }}></div>
              </div>

              <div className="progress-track">
                <div className="progress-fill progress-orange" style={{ width: "60%" }}></div>
              </div>

              <div className="progress-track">
                <div className="progress-fill progress-red" style={{ width: "80%" }}></div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
    </DashboardLayout>
  );
}

export default CssProperties;
