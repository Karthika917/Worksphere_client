import React from 'react';

const ReviewCard = ({ reviewerName, rating, comment }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i < rating ? '★' : '☆');
  
  return (
    <div className="card shadow-sm mb-3 border-0">
      <div className="card-body">
        <h6 className="card-title fw-bold mb-1">{reviewerName || "Client Name"}</h6>
        <div className="text-warning mb-2">{stars.join('')}</div>
        <p className="card-text text-muted mb-0">{comment || "Great work! Delivered on time and exceeded expectations."}</p>
      </div>
    </div>
  );
};

export default ReviewCard;
