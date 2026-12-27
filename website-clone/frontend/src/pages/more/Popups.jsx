import DashboardLayout from "../../components/DashboardLayout";
import React, { useState } from "react";

function Popup() {
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const openPopup1 = (width, height) => {
    window.open(
      "https://www.google.com/",
      "_blank",
      `width=${width},height=${height},left=30,top=10`
    );
  };
  const openPopup2 = (width, height) => {
    window.open(
      "https://www.tutorialspoint.com/",
      "_blank",
      `width=${width},height=${height},left=110,top=10`
    );
  };
  const openPopup3 = (width, height) => {
    window.open(
      "https://www.youtube.com/",
      "_blank",
      `width=${width},height=${height},left=220,top=10`
    );
  };

  const alertBox = () => {
    alert("This is an Alert Box!");
  };

  const confirmBox = () => {
    const result = window.confirm("Confirm message box");
  };

  const promptBox = () => {
    const name = window.prompt("Please enter your name:");
    if (name !== null) {
      alert("Hello " + name + "!");
    }
  };

  const duplicateTab = () => {
    window.open(window.location.href, "_blank");
  };

  return (
    <DashboardLayout>
    <div className="popup-page">
      <h2>Popup</h2>

      <div className="popup-container">

        <button onClick={() => openPopup1(100, 400)}>
          Popup One
        </button>

        <button onClick={() => openPopup2(100, 400)}>
          Popup Two
        </button>

        <button onClick={() => openPopup3(100, 500)}>
          Popup Three
        </button>

        <button onClick={() => openPopup2(400, 400)}>
          Popup Duplicate
        </button>

        <button onClick={duplicateTab}>
          Duplicate Tab
        </button>

        <button onClick={() => setShowPopup(true)}>
          In Window Popup
        </button>

        <button onClick={alertBox}>
          Alert Box
        </button>

        <button onClick={confirmBox}>
          Confirm Box
        </button>

        <button onClick={promptBox}>
          Prompt Box
        </button>

      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-modal">
            <h3>In Window Popup</h3>
            <p>Popup One body..
Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
            <button onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}

    </div>
    </DashboardLayout>
  );
}

export default Popup;
