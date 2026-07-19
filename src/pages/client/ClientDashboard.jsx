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
          <div className="row g-4 mb-4">
            <div className="col-12 col-sm-6 col-lg-4">
              <div className="card shadow-sm border-0 rounded-4 h-100 bg-white">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6 className="text-muted fw-bold mb-0">Total Projects</h6>
                    <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px', backgroundColor: 'rgba(79, 70, 229, 0.1)' }}>
                      <i className="bi bi-briefcase-fill" style={{ color: '#4F46E5', fontSize: '1.2rem' }}></i>
                    </div>
                  </div>
                  <h2 className="fw-bold mb-2 text-dark">{totalProjects}</h2>
                  <small className="text-success fw-bold"><i className="bi bi-arrow-up-short fs-6"></i> 12% from last month</small>
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-6 col-lg-4">
              <div className="card shadow-sm border-0 rounded-4 h-100 bg-white">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6 className="text-muted fw-bold mb-0">Active Projects</h6>
                    <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px', backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
                      <i className="bi bi-play-circle-fill" style={{ color: '#10b981', fontSize: '1.2rem' }}></i>
                    </div>
                  </div>
                  <h2 className="fw-bold mb-2 text-dark">{activeProjects}</h2>
                  <small className="text-success fw-bold"><i className="bi bi-arrow-up-short fs-6"></i> 8% from last month</small>
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-6 col-lg-4">
              <div className="card shadow-sm border-0 rounded-4 h-100 bg-white">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6 className="text-muted fw-bold mb-0">Completed Projects</h6>
                    <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px', backgroundColor: 'rgba(14, 165, 233, 0.1)' }}>
                      <i className="bi bi-check-circle-fill" style={{ color: '#0ea5e9', fontSize: '1.2rem' }}></i>
                    </div>
                  </div>
                  <h2 className="fw-bold mb-2 text-dark">{completedProjects}</h2>
                  <small className="text-muted fw-bold"><i className="bi bi-dash-short fs-6"></i> Same as last month</small>
                </div>
              </div>
            </div>
          </div>

          {/* Chart Mockup */}
          <div className="card shadow-sm border-0 rounded-4 mb-5">
            <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
              <h5 className="fw-bold mb-0">Project Analytics</h5>
            </div>
            <div className="card-body p-4">
              <div className="d-flex align-items-end" style={{ height: '200px', gap: '12px' }}>
                {[30, 45, 20, 60, 40, 80, 50, 75, 35, 90, 65, 55].map((h, i) => (
                  <div key={i} className="flex-grow-1 rounded-top" style={{ height: `${h}%`, backgroundColor: i === 9 ? '#4F46E5' : '#e0e7ff', transition: 'height 0.3s' }}></div>
                ))}
              </div>
              <div className="d-flex justify-content-between mt-3 text-muted small fw-bold">
                <span className="d-none d-sm-block">Jan</span>
                <span>Feb</span>
                <span className="d-none d-sm-block">Mar</span>
                <span>Apr</span>
                <span className="d-none d-sm-block">May</span>
                <span>Jun</span>
                <span className="d-none d-sm-block">Jul</span>
                <span>Aug</span>
                <span className="d-none d-sm-block">Sep</span>
                <span>Oct</span>
                <span className="d-none d-sm-block">Nov</span>
                <span>Dec</span>
              </div>
            </div>
          </div>

          {/* Recent Projects */}
          <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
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