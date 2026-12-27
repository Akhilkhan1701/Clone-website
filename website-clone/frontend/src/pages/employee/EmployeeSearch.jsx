import { useState } from "react";
import api from "../../api";
import DashboardLayout from "../../components/DashboardLayout";

function EmployeeSearch() {
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setHasSearched(true);

    try {
      const res = await api.get("/api/employees/search", {
        params: { name: search.trim() }
      });
      setEmployees(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setEmployees([]);
      setError(err.response?.data?.message || "Search failed");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSearch("");
    setEmployees([]);
    setHasSearched(false);
    setError("");
  };

  return (
    <DashboardLayout>

      <div className="page-heading">
        <h2>Employee</h2>
        <span>Search</span>

        <div className="breadcrumb">
          Home &gt; Employee &gt; Search
        </div>
      </div>

      <div className="employee-card">

        <div className="card-heading">
          Employee Search
        </div>

        <form className="search-form" onSubmit={handleSearch}>

          <div className="form-group">
            <label>Employee Name</label>

            <input
              type="text"
              placeholder="Enter name, email, mobile, or city"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button type="submit" className="save-button" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>

          <button
            type="button"
            className="cancel-button"
            onClick={handleClear}
            disabled={loading}
            style={{ marginLeft: "8px" }}
          >
            Clear
          </button>

        </form>

        {error && (
          <p style={{ marginTop: "16px", color: "red" }}>{error}</p>
        )}

        {employees.length > 0 && (
          <div style={{ marginTop: "24px", overflowX: "auto" }}>
            <p style={{ marginBottom: "8px" }}>
              {employees.length} employee{employees.length === 1 ? "" : "s"} found
            </p>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Name</th>
                  <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Email</th>
                  <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Mobile</th>
                  <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>City</th>
                  <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>Skills</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp._id}>
                    <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>
                      {emp.firstName} {emp.lastName}
                    </td>
                    <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>{emp.email}</td>
                    <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>{emp.mobile || "-"}</td>
                    <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>{emp.city || "-"}</td>
                    <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>
                      {(emp.skills || []).length ? emp.skills.join(", ") : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && hasSearched && !error && employees.length === 0 && (
          <p style={{ marginTop: "16px" }}>No employees found.</p>
        )}

      </div>

    </DashboardLayout>
  );
}

export default EmployeeSearch;
