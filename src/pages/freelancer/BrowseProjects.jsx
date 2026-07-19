import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getJobPostsApi } from '../../services/allApi'
import FreelancerSidebar from '../../components/FreelancerSidebar'
const BrowseProjects = () => {
  const [jobPosts, setJobPosts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await getJobPostsApi()
        setJobPosts(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchJobs()
  }, [])

  const formatBudget = (min, max) => max ? `$${min} - $${max}` : `$${min}`

  const filtered = Array.isArray(jobPosts) ? jobPosts.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
) : []
  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f7ff' }}>
      <FreelancerSidebar />
      <div className="flex-grow-1 overflow-auto pb-5 pb-md-0">
        <div className="container-fluid px-4 px-lg-5 py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-4">
        <div>
          <h2 className="fw-bold mb-1">Find Work</h2>
          <p className="text-muted mb-0">Browse through thousands of projects suited for you.</p>
        </div>
        <div className="d-flex gap-2 w-100" style={{ maxWidth: '500px' }}>
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0 text-muted">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control border-start-0"
              placeholder="Search skills, titles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="btn btn-primary px-4 fw-bold rounded-end">Search</button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
      ) : filtered.length === 0 ? (
        <div className="empty-state my-5">
          <i className="bi bi-search empty-state-icon"></i>
          <h4 className="fw-bold text-dark mb-2">No projects found</h4>
          <p className="mb-0">Try adjusting your search criteria.</p>
        </div>
      ) : (
        <>
          <div className="row g-4">
            {filtered.map((job) => (
              <div className="col-12 col-md-6 col-lg-4" key={job._id}>
                <div className="card shadow-sm border-0 h-100 rounded-4 transition-hover">
                  <div className="card-body p-4 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-3 gap-2">
                      <h5 className="fw-bold text-dark mb-0 lh-base">{job.title}</h5>
                      <span className="badge bg-success bg-opacity-10 text-success fw-bold px-3 py-2 rounded-pill flex-shrink-0">
                        {formatBudget(job.budgetMin, job.budgetMax)}
                      </span>
                    </div>
                    <p className="text-muted mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                      {job.description.length > 100 ? job.description.slice(0, 100) + '...' : job.description}
                    </p>
                    <div className="d-flex flex-wrap gap-2 mb-4">
                      {job.skills.map((skill, i) => (
                        <span key={i} className="badge bg-light text-secondary border px-3 py-1 fw-medium rounded-pill">{skill}</span>
                      ))}
                    </div>
                    <div className="mt-auto pt-3 border-top">
                      <button
                        className="btn btn-primary w-100 rounded-pill fw-bold text-white shadow-sm py-2"
                        onClick={() => navigate(`/place-bid/${job._id}`)}
                      >
                        Bid Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <button className="btn btn-outline-primary rounded-pill px-5 fw-bold">Load More Projects</button>
          </div>
        </>
      )}
    </div>
      </div>
    </div>
  )
}

export default BrowseProjects