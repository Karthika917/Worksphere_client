import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ title, description, skills = [], projectId, onDelete }) => {
  return (
    <div className="card shadow-sm h-100 border-0 rounded-4 transition-hover">
      <div className="card-body p-4 d-flex flex-column">
        <h5 className="card-title fw-bold text-dark mb-3 lh-base">{title || "Project Title"}</h5>
        <p className="text-muted mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
          {description || "Project Description"}
        </p>
        <div className="d-flex flex-wrap gap-2 mb-4">
          {skills.map((skill, index) => (
            <span key={index} className="badge bg-light text-secondary border px-3 py-1 fw-medium rounded-pill">{skill}</span>
          ))}
          {skills.length === 0 && <span className="text-muted small">No skills specified</span>}
        </div>
        <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center gap-2">
          <Link to={`/project/${projectId || '1'}`} className="btn btn-outline-primary rounded-pill fw-bold px-4 py-2 flex-grow-1">
            View Details
          </Link>
          <button className="btn btn-danger rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: "40px", height: "40px" }}
            onClick={() => onDelete(projectId)}
          >
            <i className="bi bi-trash3-fill"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
