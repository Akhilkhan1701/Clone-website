import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function Slider() {
  const [value, setValue] = useState(3);

  return (
        <DashboardLayout>
    <div style={{ padding: "30px", background: "white" }}>
      <h2>Slider</h2>

      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ width: "100%" }}
      />

      <p>Current Slider Value: {value}</p>
    </div>
        </DashboardLayout>
  );
}

export default Slider;