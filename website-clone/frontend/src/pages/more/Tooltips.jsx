import DashboardLayout from "../../components/DashboardLayout";
import React, { useState } from "react";

function Tooltip() {
  const [clicked, setClicked] = useState(false);

  return (
    <DashboardLayout>

  
    <div className="tooltip-page">
      <h2>Tooltip</h2>

      <div className="tooltip-box">

        <button
          className="tooltip-button"
          onClick={() => setClicked(true)}
        >
          Check the Tooltip Before You Click.
        </button>

        <div className="tooltip-message">
          {clicked
            ? "Thank you for being here"
            : "You have not clicked this BUTTON yet. Please Click me and check the tooltip"}
        </div>

      </div>
    </div>
      </DashboardLayout>
  );
}

export default Tooltip;
