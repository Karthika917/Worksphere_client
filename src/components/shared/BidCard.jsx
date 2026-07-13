import React from 'react'

const BidCard = ({ bid, onAccept, onReject, onReply }) => {
  const { freelancer, message, amount, status, chatUnlocked } = bid

  const displayStatus = status?.charAt(0).toUpperCase() + status?.slice(1) || ""

  return (
    <div className="card shadow-sm mb-3 border-0">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <h5 className="card-title fw-bold text-dark mb-0">{freelancer?.name || 'Freelancer'}</h5>
            <span className="text-muted small">{freelancer?.email}</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <span className="fw-bold text-primary">${amount}</span>
            {status && (
              <span className={`badge ${status === 'accepted' ? 'bg-success' : status === 'rejected' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                {displayStatus}
              </span>
            )}
          </div>
        </div>
        <p className="card-text text-muted mb-3">{message || 'No cover letter provided.'}</p>
        <div className="d-flex gap-2 flex-wrap">
          {status === 'pending' && (
            <>
              <button className="btn btn-primary rounded-pill px-4" onClick={() => onAccept(bid._id)}>Accept</button>
              <button className="btn btn-outline-danger rounded-pill px-4" onClick={() => onReject(bid._id)}>Reject</button>
            </>
          )}
          {chatUnlocked ? (
            <button className="btn btn-outline-primary rounded-pill px-4" onClick={() => onReply(bid)}>
              <i className="bi bi-chat-dots me-2"></i>Open Chat
            </button>
          ) : (
            <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => onReply(bid)}>
              <i className="bi bi-reply me-2"></i>Reply
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default BidCard