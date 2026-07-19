import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyJobPostsApi } from '../../services/allApi'
import ClientSidebar from '../../components/ClientSidebar'
const statusConfig = {
  open: { bg: 'warning', label: 'Open' },
  active: { bg: 'success', label: 'Active' },
  completed: { bg: 'secondary', label: 'Completed' },
  closed: { bg: 'danger', label: 'Closed' }
}

const MyProjects = () => {
  const [jobPosts, setJobPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMyJobs = async () => {
      try {
        const res = await getMyJobPostsApi()
        console.log(res)
        if (res.status === 200) {
          setJobPosts(res.data)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchMyJobs()
  }, [])

  const formatBudget = (min, max) => max ? `$${min} - $${max}` : `$${min}`

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" /></div>

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f7ff' }}>
      <ClientSidebar />
      <div className="flex-grow-1 overflow-auto pb-5 pb-md-0">
        <div className="container-fluid px-4 px-lg-5 py-5">
          <div className="d-flex justify-content-between align-items-center mb-5">
            <h2 className="fw-bold mb-0">My Posted Projects</h2>
            <Link to="/post-project" className="btn btn-primary rounded-pill px-4 fw-bold">Post New</Link>
          </div>

          {jobPosts.length === 0 ? (
            <p className="text-muted text-center py-5">You haven't posted any projects yet.</p>
          ) : (
            <div className="row g-4">
              {jobPosts.map((job) => {
                const config = statusConfig[job.status]
                const isCompleted = job.status === 'completed'
                return (
                  <div className="col-12 col-md-6 col-lg-4" key={job._id}>
                    <div className={`card shadow-sm border-0 h-100 rounded-4 ${isCompleted ? 'opacity-75' : ''}`}>
                      <div className="card-body p-4 d-flex flex-column">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <span className={`badge bg-${config.bg} bg-opacity-10 text-${config.bg} border border-${config.bg}`}>
                            {config.label}
                          </span>
                          <span className="text-muted small">
                            {new Date(job.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h5 className="fw-bold mb-2">{job.title}</h5>
                        <p className="text-muted small mb-4">{job.description.slice(0, 100)}...</p>

                        <div className="mt-auto">
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="text-muted small">{isCompleted ? 'Spent:' : 'Budget:'}</span>
                            <span className={`fw-bold fs-5 ${isCompleted ? 'text-dark' : 'text-primary'}`}>
                              {isCompleted ? `$${job.spentAmount}` : formatBudget(job.budgetMin, job.budgetMax)}
                            </span>
                          </div>
                          {isCompleted ? (
                            <button className="btn btn-light w-100 rounded-pill fw-bold text-muted border">View Details</button>
                          ) : (
                            <Link to={`/manage-bids/${job._id}`} className="btn btn-outline-primary w-100 rounded-pill fw-bold">
                              Manage Bids ({job.bidCount})
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MyProjects