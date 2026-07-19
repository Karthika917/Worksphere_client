import React from 'react';
import BidCard from '../../components/shared/BidCard';
import ClientSidebar from '../../components/ClientSidebar';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getBidsApi, updateBidApi, addReviewApi, updateJobStatusApi, unlockChatApi } from '../../services/allApi';
import { toast } from 'react-toastify';
import Chat from '../shared/Chat';

const ManageBids = () => {

  const { id } = useParams()
  console.log("id from params:", id)
  const [bids, setBids] = useState([])
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submittingReview, setSubmittingReview] = useState(false)

  const [activeChatBid, setActiveChatBid] = useState(null)

  useEffect(() => {
    fetchBids()
  }, [id])

  const fetchBids = async () => {
    try {
      const res = await getBidsApi(id)
      console.log(res)
      setBids(res.data.bids)
      setJob(res.data.jobPost)
    }
    catch (err) {
      console.error(err)
    }
    finally {
      setLoading(false)
    }
  }

  const handleAccept = async (bidId) => {
    try {
      const res = await updateBidApi(bidId, { status: 'accepted' })
      console.log(res)
      toast.success("Bid accepted")
      setBids(prev => prev.map(b => b._id === bidId ? { ...b, status: 'accepted' } : b))

    }
    catch (err) {
      toast.error("Somethimg went wrong!")

    }
  }

  const handleReject = async (bidId) => {
    try {
      const res = await updateBidApi(bidId, { status: 'rejected' })
      console.log(res)
      toast.success("Bid rejected")
      setBids(prev => prev.map(b => b._id === bidId ? { ...b, status: 'rejected' } : b))
    }

    catch (err) {
      toast.error("Something went wrong")
    }

  }

  const handleReply = async (bid) => {
    if (!bid.chatUnlocked) {
      try {
        await unlockChatApi(bid._id)
        setBids(prev => prev.map(b => b._id === bid._id ? { ...b, chatUnlocked: true } : b))
        setActiveChatBid({ ...bid, chatUnlocked: true })
      } catch (err) {
        toast.error('Could not unlock chat')
      }
    } else {
      setActiveChatBid(bid)
    }
  }

  const handleMarkComplete = async () => {
    try {
      setSubmittingReview(true)
      const acceptedBid = bids.find(b => b.status === 'accepted')
      if (!acceptedBid) return toast.error('No accepted bid found')

      await addReviewApi({
        jobPostId: id,
        freelancerId: acceptedBid?.freelancer?._id,
        rating,
        comment
      })

      await updateJobStatusApi(id, 'completed') // ✅ completed not closed

      toast.success('Review submitted & project marked complete!')
      setShowReviewModal(false)
      setJob(prev => ({ ...prev, status: 'completed' }))
    } catch (err) {
      toast.error(err?.message || 'Something went wrong')
    } finally {
      setSubmittingReview(false)
    }
  }

  const handleCloseProject = async () => {
    const confirm = window.confirm("Are you sure you want to close this project?")
    if (!confirm) return
    try {
      await updateJobStatusApi(id, 'closed')
      toast.success('Project closed')
      setJob(prev => ({ ...prev, status: 'closed' }))
    } catch (err) {
      toast.error('Something went wrong')
    }
  }

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f7ff' }}>
      <ClientSidebar />
      <div className="flex-grow-1 overflow-auto pb-5 pb-md-0">
        <div className="container-fluid px-4 px-lg-5 py-5">
          <div className="mb-4">
            <h2 className="fw-bold mb-1">Manage Bids</h2>
            <p className="text-muted">Project: <span className="fw-bold text-dark">{job?.title}</span></p>
          </div>

          <div className="row g-4">
            <div className="col-lg-8">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0">{bids.length} Proposals Received</h5>
                <select className="form-select w-auto bg-light border-0 rounded-pill">
                  <option>Sort by: Newest</option>
                  <option>Sort by: Lowest Price</option>
                  <option>Sort by: Highest Rating</option>
                </select>
              </div>

              {bids.length === 0 ? (
                <p className="text-muted">No proposals received yet.</p>
              ) : (
                bids.map((bid) => (
                  <BidCard
                    key={bid._id}
                    bid={bid}
                    onAccept={handleAccept}
                    onReject={handleReject}
                    onReply={handleReply}
                  />
                ))
              )}
            </div>

            <div className="col-lg-4">
              <div className="card shadow-sm border-0 rounded-4 sticky-top" style={{ top: '20px' }}>
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-4">Project Summary</h5>
                  <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                    <span className="text-muted">Budget</span>
                    <span className="fw-bold fs-5 text-primary">
                      {job?.budgetMax ? `$${job.budgetMin} - $${job.budgetMax}` : `$${job?.budgetMin}`}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                    <span className="text-muted">Total Bids</span>
                    <span className="fw-bold fs-5">{bids.length}</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <span className="text-muted">Status</span>
                    <span className={`badge bg-${job?.status === 'open' ? 'warning' : job?.status === 'active' ? 'success' : 'secondary'}`}>
                      {job?.status?.charAt(0).toUpperCase() + job?.status?.slice(1)}
                    </span>
                  </div>
                  {job?.status === 'active' && (
                    <button
                      className="btn btn-success w-100 rounded-pill fw-bold mb-2"
                      onClick={() => setShowReviewModal(true)}
                    >
                      Mark Complete & Review
                    </button>
                  )}
                  {job?.status !== 'completed' && job?.status !== 'closed' && (
                    <button
                      className="btn btn-outline-danger w-100 rounded-pill fw-bold"
                      onClick={handleCloseProject}
                    >
                      Close Project
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showReviewModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 p-2">
              <div className="modal-header border-0">
                <h5 className="modal-title fw-bold">Leave a Review</h5>
                <button className="btn-close" onClick={() => setShowReviewModal(false)} />
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-bold">Rating</label>
                  <div className="d-flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        style={{ fontSize: '1.8rem', cursor: 'pointer', color: star <= rating ? '#ffc107' : '#dee2e6' }}
                        onClick={() => setRating(star)}
                      >★</span>
                    ))}
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-bold">Comment</label>
                  <textarea
                    className="form-control bg-light border-0"
                    rows={4}
                    placeholder="Share your experience working with this freelancer..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>
              </div>
              <div className="modal-footer border-0">
                <button className="btn btn-light rounded-pill px-4" onClick={() => setShowReviewModal(false)}>Cancel</button>
                <button
                  className="btn btn-primary rounded-pill px-4 fw-bold"
                  onClick={handleMarkComplete}
                  disabled={submittingReview}
                >
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {activeChatBid && (
        <Chat
          bid={activeChatBid}
          onClose={() => setActiveChatBid(null)}
        />
      )}
    </div>
  );
};

export default ManageBids;
