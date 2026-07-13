import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getjobPostByIdApi } from '../../services/allApi'

const ProjectDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await getjobPostByIdApi(id)
        console.log(res)
        setJob(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchJob()
  }, [id])

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
  if (!job) return <p className="text-center py-5 text-muted">Project not found.</p>

  return (
    <div className="container py-5">
      <div className="row g-4">
        {/* Main Content */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h2 className="fw-bold mb-0">{job.title}</h2>
                <span className={`badge bg-${job.status === 'open' ? 'success' : job.status === 'active' ? 'primary' : 'secondary'}`}>
                  {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                </span>
              </div>
              <p className="text-muted mb-4">
                Posted {new Date(job.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
              </p>

              <h5 className="fw-bold">Description</h5>
              <p className="text-muted">{job.description}</p>

              <h5 className="fw-bold mt-4 mb-3">Skills Required</h5>
              <div className="d-flex flex-wrap gap-2 mb-4">
                {job.skills.map((skill, i) => (
                  <span key={i} className="badge bg-light text-dark border p-2">{skill}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="card shadow-sm border-0">
            <div className="card-body text-center py-5 text-muted">
              <i className="bi bi-chat-dots fs-1 mb-3 d-block"></i>
              <h5>Chat UI Section Placeholder</h5>
              <p className="small">Project discussion will appear here. Note: Actual chat UI is in a separate component.</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Budget</h5>
              <h3 className="text-primary fw-bold mb-1">
                {job.budgetMax ? `$${job.budgetMin} - $${job.budgetMax}` : `$${job.budgetMin}`}
              </h3>
              <p className="text-muted small mb-4">
                {job.projectType === 'hourly' ? 'Hourly Rate' : 'Fixed Price'}
              </p>

              <button
                className="btn btn-primary w-100 rounded-pill py-2 fw-bold mb-2"
                onClick={() => navigate(`/place-bid/${job._id}`)}
              >
                Apply Now
              </button>
              <button className="btn btn-outline-secondary w-100 rounded-pill py-2 fw-bold">Save Project</button>
            </div>
          </div>

          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">About the Client</h5>
              <div className="d-flex align-items-center mb-3">
                <div className="bg-light rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                  <span className="fw-bold text-secondary">
                    {job.postedBy?.name?.charAt(0).toUpperCase() || 'C'}
                  </span>
                </div>
                <div>
                  <h6 className="fw-bold mb-0">{job.postedBy?.name || 'Client'}</h6>
                  <p className="small text-muted mb-0">{job.postedBy?.email}</p>
                </div>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Timeline</span>
                <span className="fw-bold">{job.timeline || 'Not specified'}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Project Type</span>
                <span className="fw-bold text-capitalize">{job.projectType}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail