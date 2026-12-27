import { useState } from "react";
import api from "../../api";
import DashboardLayout from "../../components/DashboardLayout";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  dob: "",
  gender: "Male",
  address: "",
  country: "",
  city: "",
  otherCity: false,
  skills: []
};

function EmployeeCreate() {
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const skillsList = [
    "AWS",
    "DevOps",
    "Full Stack Developer",
    "Middleware",
    "QA-Automation",
    "WebServices"
  ];

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => {
      if (name === "otherCity") {
        return {
          ...prev,
          otherCity: checked,
          city: checked ? "" : prev.city
        };
      }

      return {
        ...prev,
        [name]: type === "checkbox" ? checked : value
      };
    });
  };

  const handleSkillChange = (skill) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((item) => item !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim()) {
      alert("First name, last name, and email are required");
      return;
    }

    setSaving(true);

    try {
      await api.post("/api/employees", {
        ...formData,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
        city: formData.city.trim()
      });
      alert("Employee details saved successfully!");
      setFormData(emptyForm);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save employee");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(emptyForm);
  };

  return (
    <DashboardLayout>

      <div className="page-heading">
        <h2>Employee</h2>
        <span>Create</span>

        <div className="breadcrumb">
          Home &gt; Employee &gt; Create
        </div>
      </div>

      <div className="employee-card">

        <div className="card-heading">
          Employee Details
        </div>

        <form onSubmit={handleSubmit} className="employee-form">

          <div className="form-grid">

            <div className="form-group">
              <label>First Name</label>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
                required
              />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Id"
                required
              />
            </div>

            <div className="form-group">
              <label>Mobile Number</label>
              <input
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Mobile No"
              />
            </div>

            <div className="form-group">
              <label>Date Of Birth</label>
              <input
                type="text"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                placeholder="dd/mm/yyyy"
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => {
                  if (!e.target.value) e.target.type = "text";
                }}
              />
            </div>

            <div className="form-group gender-group">
              <label>Gender :</label>

              <label className="radio-label">
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                />
                Male
              </label>

              <label className="radio-label">
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                />
                Female
              </label>
            </div>

            <div className="form-group full-width">
              <label>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Address"
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Country</label>
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
              >
                <option value="">--Select Country--</option>
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
              </select>
            </div>

            <div className="form-group">
              <label>City</label>
              {formData.otherCity ? (
                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter City"
                />
              ) : (
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                >
                  <option value="">--Select City--</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Bangalore">Bangalore</option>
                </select>
              )}
            </div>

            <div className="other-city">
              <input
                type="checkbox"
                name="otherCity"
                checked={formData.otherCity}
                onChange={handleChange}
              />
              Other City
            </div>

          </div>

          <div className="skills-section">

            <h3>Skills</h3>

            <div className="skills-grid">
              {skillsList.map((skill) => (
                <label key={skill}>
                  <input
                    type="checkbox"
                    checked={formData.skills.includes(skill)}
                    onChange={() => handleSkillChange(skill)}
                  />
                  {skill}
                </label>
              ))}
            </div>

          </div>

          <div className="form-actions">
            <button type="submit" className="save-button" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={handleCancel}
              disabled={saving}
            >
              Cancel
            </button>
          </div>

        </form>

      </div>

    </DashboardLayout>
  );
}

export default EmployeeCreate;
