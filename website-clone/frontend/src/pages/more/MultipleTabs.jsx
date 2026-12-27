
import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

function MultipleTabs() {
  const [activeTab, setActiveTab] = useState("plan");

  const tabs = [
    { id: "plan", label: "Plan to Succeed" },
    { id: "unlearning", label: "UnLearning" },
    { id: "ways", label: "Ways of Unlearning" }
  ];

  return (
    <DashboardLayout>

      <div className="page-heading">
        <h2>Tabs</h2>

        <div className="breadcrumb">
          <span>◉</span> Home &gt; More &gt; Tabs
        </div>
      </div>

      <div className="multiple-tabs-card">

        {/* Tab Headers */}
        <div className="multiple-tabs-header">

          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`multiple-tab ${
                activeTab === tab.id ? "active" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}

        </div>

        {/* Tab Content */}
        <div className="multiple-tabs-content">

          {activeTab === "plan" && (
            <div>
              <p>
                Congratulations, You are in the best place to
                learn the technologies for JOB. Please strictly
                follow the plan for the first 45 days to see the
                unbelievable results.
              </p>

              <p>
                You must UNLEARN to LEARN new things every day
                as technologies are changing faster than ever
                and Because the old rules will no longer apply...
                and so your old knowledge is. It's time for us
                to think beyond.
              </p>

              <p>
                It's not just learning technologies, Also You
                learn how to use your knowledge and experience
                to get a job in less than 100 days.
              </p>

              <div className="tabs-input-row">
                <input type="text" />
                <input type="text" />
              </div>
            </div>
          )}

          {activeTab === "unlearning" && (
            <div>
              <h3>UnLearning</h3>

              <p>
                Unlearning is the process of realizing that something which we learned earlier is incorrect, ineffective, or obsolete, admitting it and deciding to erase such bad conditioning and misconceptions from our mind for good. It is the process of exploring what we have stored in our system and deleting all the unnecessary data. It is the process of saying bye to an old, obsolete, and outdated paradigm and embracing a new paradigm and willingly undergoing a paradigm shift.
              </p>

              <p>
                Unfortunately, we are controlled by myths which do not allow us to open our eyes to reality
              </p>
            <div className="tabs-input-row">
                <input type="text" />
                <input type="text" />
              </div>

              
            </div>
          )}

          {activeTab === "ways" && (
            <div>
              <h3>Ways of Unlearning</h3>

              <p>
                The first step towards becoming an “unlearned” is not just to have a thirst for knowledge but to question our knowledge. Discussing our knowledge with those who are competent in a particular field, being challenged constantly, and being ready to be proved wrong will help us understand whether what we have learned is still relevant or obsolete. It is also important to question one’s belief system and check whether we are treating myths as scientific facts.
              </p>

              <p>
                The next important step is to take steps to develop creative and critical thinking.
              </p>

             <div className="tabs-input-row">
                <input type="text" />
                <input type="text" />
              </div>
            </div>
          )}

        </div>

      </div>

    </DashboardLayout>
  );
}

export default MultipleTabs;
