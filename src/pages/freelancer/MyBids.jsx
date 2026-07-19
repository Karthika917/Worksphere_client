import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getMyBidsApi } from '../../services/allApi'
import FreelancerSidebar from '../../components/FreelancerSidebar'
import Chat from '../shared/Chat'

const statusConfig = {
  pending: { bg: 'warning', label: 'Pending' },
  accepted: { bg: 'success', label: 'Accepted' },
  rejected: { bg: 'danger', label: 'Rejected' }
}

const MyBids = () => {
  const [bids, setBids] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeChatBid, setActiveChatBid] = useState(null)

  const fetchMyBids = async () => {
    try {
      const res = await getMyBidsApi()
      console.log(res)
      setBids(res.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchMyBids() }, [])

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" /></div>

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f7ff' }}>
      <FreelancerSidebar />
      <div className="flex-grow-1 overflow-auto pb-5 pb-md-0">
        <div className="container-fluid px-4 px-lg-5 py-5">
          <h2 className="fw-bold mb-4">My Submitted Proposals</h2>

          {bids.length === 0 ? (
            <p className="text-muted">You haven't submitted any proposals yet.</p>
          ) : (
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th className="px-4 py-3 border-0">Project Details</th>
                        <th className="py-3 border-0">Proposed Budget</th>
                        <th className="py-3 border-0">Status</th>
                        <th className="px-4 py-3 border-0 text-end">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bids.map((bid) => {
                        const config = statusConfig[bid.status]
                        return (
                          <tr key={bid._id}>
                            <td className="px-4 py-4 fw-bold text-dark">
                              {bid.jobPost?.title}
                              <p className="text-muted small fw-normal mb-0 mt-1">
                                Submitted on {new Date(bid.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                              </p>
                            </td>
                            <td className="py-4 fw-bold">${bid.amount}</td>
                            <td className="py-4">
                              <span className={`badge bg-${config.bg} bg-opacity-10 text-${config.bg} border border-${config.bg} rounded-pill px-3 py-2`}>
                                {config.label}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-end d-flex gap-2 justify-content-end">
                              {/* Chat button — show if chatUnlocked regardless of status */}
                              {bid.chatUnlocked && (
                                <button
                                  className="btn btn-sm btn-primary rounded-pill px-3 shadow-sm"
                                  onClick={() => setActiveChatBid(bid)}
                                >
                                  <i className="bi bi-chat-dots me-1"></i>
                                  {bid.status === 'rejected' ? 'View Chat' : 'Chat'}
                                </button>
                              )}

                              {/* Secondary action based on status */}
                              {bid.status === 'rejected' ? (
                                <button className="btn btn-sm btn-light rounded-pill px-3 text-muted" disabled>Archived</button>
                              ) : bid.status === 'pending' ? (
                                <Link to={`/project-details/${bid.jobPost?._id}`} className="btn btn-sm btn-outline-secondary rounded-pill px-3">View Project</Link>
                              ) : null}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Chat popup */}
      {activeChatBid && (
        <Chat
          bid={activeChatBid}
          onClose={() => setActiveChatBid(null)}
        />
      )}
    </div>
  )
}

export default MyBids