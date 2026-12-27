
import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function CollapsibleContent() {
  const [activeTab, setActiveTab] = useState("single");
  const [singleOpen, setSingleOpen] = useState(0);
  const [multipleOpen, setMultipleOpen] = useState([0]);

  const singleItems = [
    {
      title: "Know your goals and Prioritize Wisely",
      content: [
        "Set clear and achievable goals",
        "Identify what is most important",
        "Plan your daily activities",
        "Focus on long-term success"
      ]
    },
    {
      title: "Be focused and Eliminate Distractions",
      content: [
        "Avoid unnecessary distractions",
        "Manage your time effectively",
        "Stay consistent with your work",
        "Take regular breaks"
      ]
    },
    {
      title: "Chose the right mentor to Succeed in career",
      content: [
        "Learn from experienced people",
        "Accept suggestions and feedback",
        "Improve your skills regularly",
        "Work towards your career goals"
      ]
    }
  ];

  const multipleItems = [
    {
      title: "Collaborate with Colleagues",
      content: [
        "Teach and learn from each other",
        "Collaborate on lesson plans-Two minds are better than one.",
        "Build your own social network",
        "Get feedback regularly",
        "Work together to solve problems",
        "Become a teacher-leader",
        "Adopt a team mentality",
        "Ask for help",
        "Find a mentor",
        "Be open to new ideas"
      ]
    },
    {
      title: "Learn Anything Quickly",
      content: [
                  "Learn by doing. Always play with the code while learning1.",

                  "Ask for help. You’ll need it",

                  "TEACH SOMEONE ELSE",

                  "FOCUS ON THE 20%",

                  "Identifying the problem that needs solving",

                  "Seek out more online resources. There’s a wealth of content",

                  "Don’t just read the sample code. Tinker with it!",

                  "Take breaks when debugging",

                  "Keep Calm and Keep On Coding"
                        ]
    },
    {
      title: "Reasons People Give Up on Their Goals Too Early",
      content: [
            "They want the outcome more than they want to obtain a skill",

            "They do not have the discipline to stick with their idea long enough to see it live",

            "They get distracted by what someone else is doing",

            "They don't believe in themselves enough.",

            "They fail once--and never try again",

            "They don't learn how to discipline themselves",

            "They care more about the end result, not the process",

            "They surround themselves with people who are a negative influence.",

            "They would rather settle for short-term rewards",

            "They don't have a guaranteed path to achieve success",

            "They don’t have the discipline to work hard enough",

            "They become distracted by other aspects of their life",

            "They don't know that failure is normal"  
      ]
    },
    {
      title: "Signs of Settling For Less In Life",
      content: [
            "You are always tired",

            "You keep saying after",

            "You don’t think you can",

            "You think a lot, but do little",

            "You are playing small and you think it’s OK",

            "WhatsApp, Facebook, and TV are the highlight of your day",

            "You are not ready to break comfort",

            "You rely on escapism",

            "You have the exact same friends",

            "You have no idea what you want",

            "You don't think you deserve better"
      ]
    }
  ];

  const toggleMultiple = (index) => {
    setMultipleOpen((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  const renderItems = (items, isMultiple) =>
    items.map((item, index) => {
      const isOpen = isMultiple
        ? multipleOpen.includes(index)
        : singleOpen === index;

      return (
        <div className="collapse-item" key={index}>
          <div
            className="collapse-heading"
            onClick={() =>
              isMultiple
                ? toggleMultiple(index)
                : setSingleOpen(isOpen ? -1 : index)
            }
          >
            {item.title}
            <span>{isOpen ? "−" : "+"}</span>
          </div>

          {isOpen && (
            <div className="collapse-content">
              {item.content.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          )}
        </div>
      );
    });

  return (
    <DashboardLayout>
    <div className="collapse-page">
      <h2>Collapsible Content</h2>

      <div className="collapse-tabs">
        <button id="single"
          className={activeTab === "single" ? "active" : ""} 
          onClick={() => setActiveTab("single")}
        >
          Single Collapse
        </button>

        <button id="multiple"
          className={activeTab === "multiple" ? "active" : ""}
          onClick={() => setActiveTab("multiple")}
        >
          Multiple Collapse
        </button>
      </div>

      <div className="collapse-container">
        {activeTab === "single"
          ? renderItems(singleItems, false)
          : renderItems(multipleItems, true)}
      </div>
    </div>
    </DashboardLayout>
  );
}

export default CollapsibleContent;
