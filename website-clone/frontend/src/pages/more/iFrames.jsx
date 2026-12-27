import DashboardLayout from "../../components/DashboardLayout";
import React from "react";

function Iframe() {
  const homeContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: Arial;
          background: #eef1f7;
          padding: 15px;
        }
        h3 {
          text-align: center;
        }
        .content {
          background: white;
          border-top: 3px solid #4295b9;
          padding: 20px;
          margin: 15px;
        }
      </style>
    </head>
    <body>

      <div className="home-content">

        <section className="welcome-section">
          <h1>Welcome to JALA Academy</h1>
          <p>The world's best up-skilling academy</p>
        </section>

        <section className="home-information">

          <p>
            Do you want to learn Selenium/cucumber Automation
            completely with Practical Scenarios in 7 Days?
            Use this website to find all the scenarios at one place.
          </p>

          <p>
            To understand or test RESTful APIs, use the JALA Academy
            FREE live APIs. Search on Google with the keyword
            "JALA Academy Postman APIs"
          </p>

        </section>

        <div className="information-card">
          <p>
            You learn Everything by doing projects if you are very
            serious to get a software job in 90 days{" "}
            <a href="http://jalatechnologies.com">
              http://jalatechnologies.com
            </a>
          </p>

          <p>
            Don't forget to read our website JALA Academy completely
            to know more opportunities
          </p>
        </div>

        <div className="information-card promotion-card">
          <strong>
            If you are a working professional, Up-skill with JALA
            Academy Job Guarantee Programs to keep your Job secure
            for 10 Years
          </strong>
        </div>

      </div>
    </body>
    </html>
  `;

  return (
    <DashboardLayout>
    <div className="iframe-page">
      <h2>iFrames</h2>

      <div className="iframe-box">
        <div className="iframe-section">
          <h3>Frame One</h3>
          <iframe title="Frame One" srcDoc="<html></html>"></iframe>
        </div>

        <div className="iframe-section">
          <h3>Frame Two</h3>
          <iframe
            title="Frame Two"
            srcDoc={homeContent}
            scrolling="yes"
          ></iframe>
        </div>

        <div className="iframe-section">
          <h3>Frame Three</h3>
          <iframe title="Frame Three" srcDoc="<html></html>"></iframe>
        </div>
      </div>
    </div>
      </DashboardLayout>
  );
}

export default Iframe;
