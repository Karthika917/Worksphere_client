import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FreelancerSidebar from '../../components/FreelancerSidebar'
import { getMyBidsApi } from '../../services/allApi'

const FreelancerDashboard = () => {
  const [bids, setBids] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBids = async () => {
      try {
        const res = await getMyBidsApi()
        console.log(res)
        setBids(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchBids()
  }, [])

  const totalBids = bids.length
  const acceptedBids = bids.filter(b => b.status === 'accepted').length
  const totalEarnings = bids
    .filter(b => b.status === 'accepted')
    .reduce((sum, b) => sum + (b.amount || 0), 0)

  const recentBids = bids.slice(0, 5)

  const activityConfig = {
    accepted: { bg: 'bg-success bg-opacity-10', color: 'text-success', icon: 'bi-check-lg', label: 'Bid Accepted!' },
    rejected: { bg: 'bg-danger bg-opacity-10', color: 'text-danger', icon: 'bi-x-lg', label: 'Bid Rejected' },
    pending:  { bg: 'bg-warning bg-opacity-10', color: 'text-warning', icon: 'bi-send-fill', label: 'Proposal Submitted' }
  }

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" /></div>

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f7ff' }}>
      <FreelancerSidebar />

      <div className="flex-grow-1 overflow-auto pb-5 pb-md-0">
        <div className="container-fluid py-5 px-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
            <h2 className="fw-bold mb-0">Freelancer Dashboard</h2>
            <Link
              to="/browse-projects"
              className="btn rounded-pill px-4 fw-bold shadow-sm text-white"
              style={{ backgroundColor: '#6366f1', borderColor: '#6366f1' }}
            >
              Find Work
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="row g-4 mb-5">
            <div className="col-12 col-md-4 col-lg-4">
              <div className="card shadow-sm border-0 h-100 text-white colored-card" style={{ backgroundColor: '#6366f1' }}>
                <div className="card-body p-4 d-flex flex-column justify-content-center position-relative overflow-hidden">
                  <i className="bi bi-file-earmark-text-fill position-absolute opacity-25" style={{ fontSize: '100px', right: '-20px', bottom: '-20px' }}></i>
                  <h5 className="card-title fw-normal opacity-75 mb-1 position-relative" style={{ color: 'black' }}>Applied Jobs</h5>
                  <h2 className="display-5 fw-bold mb-0 position-relative" style={{ color: 'black' }}>{totalBids}</h2>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4 col-lg-4">
              <div className="card shadow-sm border-0 h-100 text-white colored-card" style={{ backgroundColor: '#10b981' }}>
                <div className="card-body p-4 d-flex flex-column justify-content-center position-relative overflow-hidden">
                  <i className="bi bi-award-fill position-absolute opacity-25" style={{ fontSize: '100px', right: '-20px', bottom: '-20px' }}></i>
                  <h5 className="card-title fw-normal opacity-75 mb-1 position-relative" style={{ color: 'black' }}>Accepted Bids</h5>
                  <h2 className="display-5 fw-bold mb-0 position-relative" style={{ color: 'black' }}>{acceptedBids}</h2>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4 col-lg-4">
              <div className="card shadow-sm border-0 h-100 text-white colored-card" style={{ backgroundColor: '#0f172a' }}>
                <div className="card-body p-4 d-flex flex-column justify-content-center position-relative overflow-hidden">
                  <i className="bi bi-wallet2 position-absolute opacity-25" style={{ fontSize: '100px', right: '-20px', bottom: '-20px' }}></i>
                  <h5 className="card-title fw-normal opacity-75 mb-1 position-relative" style={{ color: 'black' }}>Total Earnings</h5>
                  <h2 className="display-5 fw-bold mb-0 position-relative" style={{ color: 'black' }}>${totalEarnings}</h2>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
            <div className="card-header bg-white p-4 border-bottom">
              <h5 className="fw-bold mb-0">Recent Activity</h5>
            </div>
            <div className="card-body p-0">
              {recentBids.length === 0 ? (
                <p className="text-muted text-center py-4">No activity yet</p>
              ) : (
                <div className="list-group list-group-flush">
                  {recentBids.map((bid) => {
                    const config = activityConfig[bid.status]
                    return (
                      <div key={bid._id} className="list-group-item p-4 d-flex align-items-center border-bottom bg-transparent">
                        <div
                          className={`${config.bg} rounded-circle p-3 me-3 ${config.color} d-flex align-items-center justify-content-center`}
                          style={{ width: '50px', height: '50px', flexShrink: 0 }}
                        >
                          <i className={`bi ${config.icon} fs-4`}></i>
                        </div>
                        <div>
                          <h6 className="fw-bold mb-1">{config.label}</h6>
                          <p className="text-muted mb-0 small">
                            {bid.status === 'accepted'
                              ? `Your bid for "${bid.jobPost?.title}" was accepted.`
                              : bid.status === 'rejected'
                              ? `Your bid for "${bid.jobPost?.title}" was rejected.`
                              : `You submitted a proposal for "${bid.jobPost?.title}".`}
                          </p>
                        </div>
                        <span className="ms-auto text-muted small">
                          {new Date(bid.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default FreelancerDashboard