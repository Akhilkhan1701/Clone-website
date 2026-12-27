import DashboardLayout from "../../components/DashboardLayout";
import React, { useState } from "react";

function Links() {
  const [tab, setTab] = useState("working");

  const websites = [
    {
      name: "Google",
      url: "https://www.google.com",
      image: "https://www.google.com/favicon.ico"
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com",
      image: "https://www.youtube.com/favicon.ico"
    },
    {
      name: "Wikipedia",
      url: "https://www.wikipedia.org",
      image: "https://www.wikipedia.org/static/favicon/wikipedia.ico"
    },
    {
      name: "Jalatechnologies",
      url: "https://jalatechnologies.com/",
      image:""
    }
  ];

  const statusCodes = [
    { code: 200, url: "https://restapitutorial.com/httpstatuscodes.html" },
    { code: 301, url: "https://httpstat.us/301" },
    { code: 404, url: "https://httpstat.us/404" },
    { code: 500, url: "https://httpstat.us/500" }
  ];

  return (
      <DashboardLayout>
    <div className="links-page">
      <h2>Links</h2>

      <div className="links-box">

        <div className="links-tabs">
          <button
            className={tab === "working" ? "selected" : ""}
            onClick={() => setTab("working")}
          >
            Working Links
          </button>

          <button
            className={tab === "broken" ? "selected" : ""}
            onClick={() => setTab("broken")}
          >
            Broken Links
          </button>

          <button
            className={tab === "images" ? "selected" : ""}
            onClick={() => setTab("images")}
          >
            Image Links
          </button>

          <button
            className={tab === "status" ? "selected" : ""}
            onClick={() => setTab("status")}
          >
            Status Codes
          </button>
        </div>

        <div className="links-content">

          {tab === "working" && (
            <div className="working-links">
              <a href="https://www.google.com" target="_blank" rel="noreferrer">Link 1</a>
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer">Link 2</a>
              <a href="https://www.wikipedia.org" target="_blank" rel="noreferrer">Link 3</a>
            </div>
          )}

          {tab === "broken" && (
            <div className="broken-links">
              <a href="https://example.invalid/page1" target="_blank" rel="noreferrer">Broken Link 1</a>
              <a href="https://example.invalid/page2" target="_blank" rel="noreferrer">Broken Link 2</a>
              <a href="https://example.invalid/page3" target="_blank" rel="noreferrer">Broken Link 3</a>
            </div>
          )}

          {tab === "images" && (
            <div className="website-images">
              {websites.map((site) => (
                <a
                  href={site.url}
                  target="_blank"
                  rel="noreferrer"
                  key={site.name}
                >
                  <img src={site.image} alt={site.name} />
                  <p>{site.name}</p>
                </a>
              ))}
            </div>
          )}

          {tab === "status" && (
            <div className="status-links">
              {statusCodes.map((item) => (
                <a
                  key={item.code}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.code}
                </a>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
            
      </DashboardLayout>
  );
}

export default Links;
