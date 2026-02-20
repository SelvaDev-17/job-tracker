import { useEffect, useState } from "react";

export default function Jobs() {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs ? JSON.parse(savedJobs) : [
      {
        id: 1,
        company: "Google",
        role: "Frontend Developer",
        status: "Applied",
        location: "Remote",
      },
      {
        id: 2,
        company: "Amazon",
        role: "React Developer",
        status: "Interview",
        location: "Chennai",
      },
      {
        id: 3,
        company: "Microsoft",
        role: "UI Engineer",
        status: "Rejected",
        location: "Bangalore",
      },
    ];
  });

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("Applied");

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  function handleAddOrUpdateJob(e) {
    e.preventDefault();

    if (!company.trim() || !role.trim()) {
      alert("Company and Role are required!");
      return;
    }

    if (editId) {
      const updatedJobs = jobs.map((job) =>
        job.id === editId
          ? { ...job, company, role, location, status }
          : job
      );

      setJobs(updatedJobs);
      setEditId(null);
    } else {
      const newJob = {
        id: Date.now(),
        company,
        role,
        location,
        status,
      };

      setJobs([...jobs, newJob]);
    }

    setCompany("");
    setRole("");
    setLocation("");
    setStatus("Applied");
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this job?");
    if (!confirmDelete) return;

    setJobs(jobs.filter((job) => job.id !== id));
  }

  function handleEdit(job) {
    setEditId(job.id);
    setCompany(job.company);
    setRole(job.role);
    setLocation(job.location);
    setStatus(job.status);
  }

  function handleCancelEdit() {
    setEditId(null);
    setCompany("");
    setRole("");
    setLocation("");
    setStatus("Applied");
  }

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" ? true : job.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="page-container">
      <h1>Jobs</h1>

      {/* Add / Edit Job Form */}
      <form onSubmit={handleAddOrUpdateJob} style={formStyle}>
        <h3>{editId ? "Edit Job Application" : "Add Job Application"}</h3>

        <input
          style={inputStyle}
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          style={inputStyle}
          type="text"
          placeholder="Job Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <input
          style={inputStyle}
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <select
          style={inputStyle}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <button style={btnStyle}>
          {editId ? "Update Job" : "Add Job"}
        </button>

        {editId && (
          <button type="button" style={cancelBtn} onClick={handleCancelEdit}>
            Cancel Edit
          </button>
        )}
      </form>

      {/* Search + Filter */}
      <div style={filterBox}>
        <input
          style={inputStyle}
          type="text"
          placeholder="Search by company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          style={inputStyle}
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Job List */}
      <h2>Job Applications</h2>

      {filteredJobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        filteredJobs.map((job) => (
          <div key={job.id} style={cardStyle}>
            <h3>{job.company}</h3>

            <p>
              <b>Role:</b> {job.role}
            </p>

            <p>
              <b>Status:</b> {job.status}
            </p>

            <p>
              <b>Location:</b> {job.location || "Not specified"}
            </p>

            <div style={{ marginTop: "10px" }}>
              <button style={editBtn} onClick={() => handleEdit(job)}>
                Edit
              </button>

              <button style={deleteBtn} onClick={() => handleDelete(job.id)}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

/* STYLES */
const formStyle = {
  background: "#f2f2f2",
  padding: "20px",
  borderRadius: "10px",
  maxWidth: "500px",
  marginBottom: "30px",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "5px",
  border: "1px solid gray",
};

const btnStyle = {
  width: "100%",
  padding: "10px",
  background: "#222",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const cancelBtn = {
  width: "100%",
  padding: "10px",
  background: "gray",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  marginTop: "10px",
};

const filterBox = {
  maxWidth: "500px",
  marginBottom: "20px",
};

const cardStyle = {
  background: "#f2f2f2",
  padding: "15px",
  borderRadius: "10px",
  marginBottom: "15px",
  maxWidth: "500px",
};

const editBtn = {
  padding: "8px 15px",
  background: "blue",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  marginRight: "10px",
};

const deleteBtn = {
  padding: "8px 15px",
  background: "red",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};
