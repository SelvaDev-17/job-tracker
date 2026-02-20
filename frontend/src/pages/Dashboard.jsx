import { useEffect, useState } from "react";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const savedJobs = localStorage.getItem("jobs");
    setJobs(savedJobs ? JSON.parse(savedJobs) : []);
  }, []);

  const total = jobs.length;
  const applied = jobs.filter((job) => job.status === "Applied").length;
  const interview = jobs.filter((job) => job.status === "Interview").length;
  const offer = jobs.filter((job) => job.status === "Offer").length;
  const rejected = jobs.filter((job) => job.status === "Rejected").length;

  return (
    <div className="page-container">
      <h1>Dashboard</h1>
      <p>Track and analyze your job applications here.</p>

      <div style={statsContainer}>
        <div style={statBox}>
          <h2>{total}</h2>
          <p>Total Jobs</p>
        </div>

        <div style={statBox}>
          <h2>{applied}</h2>
          <p>Applied</p>
        </div>

        <div style={statBox}>
          <h2>{interview}</h2>
          <p>Interview</p>
        </div>

        <div style={statBox}>
          <h2>{offer}</h2>
          <p>Offers</p>
        </div>

        <div style={statBox}>
          <h2>{rejected}</h2>
          <p>Rejected</p>
        </div>
      </div>

      <h2 style={{ marginTop: "40px" }}>Recent Applications</h2>

      {jobs.length === 0 ? (
        <p>No job applications found. Add jobs in Jobs page.</p>
      ) : (
        jobs
          .slice(-5)
          .reverse()
          .map((job) => (
            <div key={job.id} style={jobCard}>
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
            </div>
          ))
      )}
    </div>
  );
}

/* STYLES */
const statsContainer = {
  display: "flex",
  flexWrap: "wrap",
  gap: "15px",
  marginTop: "20px",
};

const statBox = {
  background: "#f2f2f2",
  padding: "20px",
  borderRadius: "10px",
  minWidth: "150px",
  textAlign: "center",
  fontWeight: "bold",
};

const jobCard = {
  background: "#f2f2f2",
  padding: "15px",
  borderRadius: "10px",
  marginBottom: "15px",
  maxWidth: "500px",
};
