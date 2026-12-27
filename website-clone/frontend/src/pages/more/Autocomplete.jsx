
import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function Autocomplete() {
  const [activeTab, setActiveTab] = useState("single");

  const [singleInput, setSingleInput] = useState("");
  const [singleSelected, setSingleSelected] = useState("");

  const [multipleInput, setMultipleInput] = useState("");
  const [selectedValues, setSelectedValues] = useState([]);

  const suggestions = [
    "Java",
    "JavaScript",
    "Python",
    "React",
    "Angular",
    "Node.js",
    "MongoDB",
    "MySQL",
    "Selenium",
    "HTML",
    "CSS",
    "Bootstrap",
    "Express",
    "Cypress",
    "Manual Testing",
    "Automation Testing"
  ];

  const getSuggestions = (input, selected = []) => {
    if (!input.trim()) return [];

    return suggestions.filter(
      (item) =>
        item.toLowerCase().includes(input.toLowerCase()) &&
        !selected.includes(item)
    );
  };

  const singleSuggestions = getSuggestions(singleInput);

  const multipleSuggestions = getSuggestions(
    multipleInput,
    selectedValues
  );

  const selectSingle = (value) => {
    setSingleInput(value);
    setSingleSelected(value);
  };

  const selectMultiple = (value) => {
    setSelectedValues((previous) => [...previous, value]);
    setMultipleInput("");
  };

  const removeValue = (value) => {
    setSelectedValues((previous) =>
      previous.filter((item) => item !== value)
    );
  };

  return (
    <DashboardLayout>

      <div className="page-heading">
        <h2>Autocomplete</h2>

        <div className="breadcrumb">
          <span>◉</span> Home &gt; More &gt; Autocomplete
        </div>
      </div>

      <div className="autocomplete-card">

        {/* Tabs */}
        <div className="autocomplete-tabs">

          <button
            className={`autocomplete-tab ${
              activeTab === "single" ? "active" : ""
            }`}
            onClick={() => setActiveTab("single")}
          >
            Single Values
          </button>

          <button
            className={`autocomplete-tab ${
              activeTab === "multiple" ? "active" : ""
            }`}
            onClick={() => setActiveTab("multiple")}
          >
            Multiple Values
          </button>

        </div>

        <div className="autocomplete-content">

          {/* SINGLE VALUE */}
          {activeTab === "single" && (
            <div className="autocomplete-field">

              <label>Tags :</label>

              <div className="autocomplete-wrapper">

                <input
                  type="text"
                  value={singleInput}
                  onChange={(e) => {
                    setSingleInput(e.target.value);
                    setSingleSelected("");
                  }}
                  placeholder=""
                  autoComplete="off"
                />

                {singleSuggestions.length > 0 && (
                  <ul className="autocomplete-suggestions">

                    {singleSuggestions.map((item) => (
                      <li
                        key={item}
                        onClick={() => selectSingle(item)}
                      >
                        {item}
                      </li>
                    ))}

                  </ul>
                )}

              </div>

            </div>
          )}

          {/* MULTIPLE VALUES */}
          {activeTab === "multiple" && (
            <div className="autocomplete-field">

              <label>Tags :</label>

              <div className="autocomplete-wrapper">

                <div className="multi-input-container">

                  {selectedValues.map((item) => (
                    <span className="selected-tag" key={item}>
                      {item}

                      <button
                        type="button"
                        onClick={() => removeValue(item)}
                      >
                        ×
                      </button>
                    </span>
                  ))}

                  <input
                    type="text"
                    value={multipleInput}
                    onChange={(e) =>
                      setMultipleInput(e.target.value)
                    }
                    autoComplete="off"
                  />

                </div>

                {multipleSuggestions.length > 0 && (
                  <ul className="autocomplete-suggestions">

                    {multipleSuggestions.map((item) => (
                      <li
                        key={item}
                        onClick={() => selectMultiple(item)}
                      >
                        {item}
                      </li>
                    ))}

                  </ul>
                )}

              </div>

            </div>
          )}

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Autocomplete;
