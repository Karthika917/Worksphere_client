import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ClientSidebar from '../../components/ClientSidebar'
import { getMyJobPostsApi } from '../../services/allApi'

const ClientDashboard = () => {
  const [jobPosts, setJobPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await getMyJobPostsApi()
        console.log(res)
        setJobPosts(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchJobs()
  }, [])

  const totalProjects = jobPosts.length
  const activeProjects = jobPosts.filter(j => j.status === 'active').length
  const completedProjects = jobPosts.filter(j => j.status === 'completed').length

  const statusConfig = {
    open: { bg: 'warning', label: 'Open' },
    active: { bg: 'success', label: 'Active' },
    completed: { bg: 'secondary', label: 'Completed' },
    closed: { bg: 'danger', label: 'Closed' }
  }

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" /></div>

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f7ff' }}>
      <ClientSidebar />

      <div className="flex-grow-1 overflow-auto pb-5 pb-md-0">
        <div className="container-fluid py-5 px-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
            <h2 className="fw-bold mb-0">Client Dashboard</h2>
            <Link
              to="/post-project"
              className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm"
              style={{ backgroundColor: '#4f46e5', borderColor: '#4f46e5' }}
            >
              Post a Project
            </Link>
          </div>

          {/* Summary Cards */}
          <div className="row g-4 mb-5">
            <div className="col-12 col-md-4 col-lg-4">
              <div className="card shadow-sm border-0 h-100 text-white" style={{ backgroundColor: '#4f46e5' }}>
                <div className="card-body p-4 d-flex flex-column justify-content-center position-relative overflow-hidden">
                  <i className="bi bi-briefcase-fill position-absolute opacity-25" style={{ fontSize: '100px', right: '-20px', bottom: '-20px' }}></i>
                  <h5 className="card-title fw-normal opacity-75 mb-1 position-relative" style={{ color: 'black' }}>Total Projects</h5>
                  <h2 className="display-5 fw-bold mb-0 position-relative" style={{ color: 'black' }}>{totalProjects}</h2>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4 col-lg-4">
              <div className="card shadow-sm border-0 h-100 text-white" style={{ backgroundColor: '#10b981' }}>
                <div className="card-body p-4 d-flex flex-column justify-content-center position-relative overflow-hidden">
                  <i className="bi bi-play-circle-fill position-absolute opacity-25" style={{ fontSize: '100px', right: '-20px', bottom: '-20px' }}></i>
                  <h5 className="card-title fw-normal opacity-75 mb-1 position-relative" style={{ color: 'black' }}>Active Projects</h5>
                  <h2 className="display-5 fw-bold mb-0 position-relative" style={{ color: 'black' }}>{activeProjects}</h2>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4 col-lg-4">
              <div className="card shadow-sm border-0 h-100 text-white" style={{ backgroundColor: '#0ea5e9' }}>
                <div className="card-body p-4 d-flex flex-column justify-content-center position-relative overflow-hidden">
                  <i className="bi bi-check-circle-fill position-absolute opacity-25" style={{ fontSize: '100px', right: '-20px', bottom: '-20px' }}></i>
                  <h5 className="card-title fw-normal opacity-75 mb-1 position-relative" style={{ color: 'black' }}>Completed Projects</h5>
                  <h2 className="display-5 fw-bold mb-0 position-relative" style={{ color: 'black' }}>{completedProjects}</h2>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Projects */}
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white p-4 border-bottom">
              <h5 className="fw-bold mb-0">Recent Projects</h5>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="px-4 py-3 border-0">Project Title</th>
                      <th className="py-3 border-0">Status</th>
                      <th className="py-3 border-0">Bids</th>
                      <th className="py-3 border-0">Budget</th>
                      <th className="px-4 py-3 border-0 text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobPosts.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center text-muted py-4">No projects posted yet</td>
                      </tr>
                    ) : (
                      jobPosts.slice(0, 5).map((job) => {
                        const config = statusConfig[job.status]
                        return (
                          <tr key={job._id}>
                            <td className="px-4 py-4 fw-bold text-dark">
                              {job.title}
                              <p className="text-muted small fw-normal mb-0 mt-1">
                                Posted {new Date(job.createdAt).toLocaleDateString()}
                              </p>
                            </td>
                            <td className="py-4">
                              <span className={`badge bg-${config.bg} bg-opacity-10 text-${config.bg} border border-${config.bg}`}>
                                {config.label}
                              </span>
                            </td>
                            <td className="py-4 fw-bold text-secondary">{job.bidCount}</td>
                            <td className="py-4 fw-bold">
                              {job.budgetMax ? `$${job.budgetMin} - $${job.budgetMax}` : `$${job.budgetMin}`}
                            </td>
                            <td className="px-4 py-4 text-end">
                              {job.status === 'completed' ? (
                                <button className="btn btn-sm btn-light rounded-pill px-3 text-muted border" disabled>View</button>
                              ) : (
                                <Link
                                  to={`/manage-bids/${job._id}`}
                                  className="btn btn-sm btn-outline-primary rounded-pill px-3"
                                  style={{ color: '#4f46e5', borderColor: '#4f46e5' }}
                                >
                                  Manage
                                </Link>
                              )}
                            </td>
                          </tr>
                        )
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClientDashboard