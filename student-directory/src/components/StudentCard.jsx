
import { useState } from "react";

function Avatar() {
  return (
    <div
      className="d-flex justify-content-center align-items-end w-100"
      style={{ background: "#f7f7f7", height: "102px" }}
    >
      <svg
        width="220"
        height="102"
        viewBox="0 0 220 102"
        fill="#202222"
        className="w-100 h-100"
      >
        <circle cx="110" cy="45" r="30" />
        <path d="M67 102 C67 84 85 76 110 76 C135 76 153 84 153 102 Z" />
      </svg>
    </div>
  );
}

export default function StudentCard({
  id,
  name,
  major,
  year,
  gpa,
  onDelete,
}) {
  const [showDetails, setShowDetails] = useState(false);
  const [count, setCount] = useState(0);

  const handleViewProfile = () => {
    if (!showDetails) {
      setCount(count + 1);
    }

    setShowDetails(count => !count);
  };

  return (
    <div
      className="card student-card-item"
      style={{ maxWidth: "220px" }}
    >
      
      <Avatar />

      <div className="card-body p-3">
        
        <div className="d-flex justify-content-between align-items-center gap-2 mb-2">
          <h4 className="fs-5 fw-bold mb-0">{name}</h4>

         
        </div>
 <span className="badge bg-primary rounded-pill">
            Views: {count}
          </span>
        <p className="small mb-3">
          ID: {id}
          <br />
          Major: {major}
          <br />
          Year: {year}
          <br />
          GPA: {gpa}
        </p>

        <div className="d-flex gap-2 mb-2">
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={handleViewProfile}
          >
            {showDetails ? "Hide Details" : "View Profile"}
          </button>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => onDelete(id)}
          >
            Delete
          </button>
        </div>

        {showDetails && (
          <div className="border rounded p-2 small">
            <h6>Student Details</h6>
            <p>Name: {name}</p>
            <p>ID: {id}</p>
            <p>Major: {major}</p>
            <p>Year: {year}</p>
            <p className="mb-0">GPA: {gpa}</p>
          </div>
        )}
      </div>
    </div>
  );
}
