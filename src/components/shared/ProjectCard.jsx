import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ title, description, skills = [], projectId, onDelete }) => {
  return (
    <div className="card shadow-sm h-100 border-0">

      <div className="card-body d-flex flex-column">

        <h5 className="card-title fw-bold text-dark mb-2">{title || "Project Title"}</h5>
        <h6 className="mb-2">{description || "Project Description"}</h6>
        <div className="mb-3">
          {skills.map((skill, index) => (
            <span key={index} className="badge bg-light text-dark border me-1 mb-1">{skill}</span>
          ))}
          {skills.length === 0 && <span className="text-muted small">No skills specified</span>}
        </div>
        <div className="mt-auto">
          <Link to={`/project/${projectId || '1'}`} className="btn btn-outline-primary w-100 rounded-pill">View Details</Link>
        </div>
        <button className="btn btn-sm btn-danger mt-2" style={{ width: "70px" }}
          onClick={() => onDelete(projectId)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
