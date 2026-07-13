import React from 'react';
import { Link } from 'react-router-dom';
import FreelancerSidebar from '../../components/FreelancerSidebar';

const FreelancerDashboard = () => {
  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f7ff' }}>
      <FreelancerSidebar />

      {/* Main content */}
      <div className="flex-grow-1 overflow-auto">
        <div className="container-fluid py-5 px-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
            <h2 className="fw-bold mb-0">Freelancer Dashboard</h2>
            <Link
              to="/freelancer/browse-projects"
              className="btn rounded-pill px-4 fw-bold shadow-sm text-white"
              style={{ backgroundColor: '#6366f1', borderColor: '#6366f1' }}
            >
              Find Work
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 text-white" style={{ backgroundColor: '#6366f1' }}>
                <div className="card-body p-4 d-flex flex-column justify-content-center position-relative overflow-hidden">
                  <i className="bi bi-file-earmark-text-fill position-absolute opacity-25" style={{ fontSize: '100px', right: '-20px', bottom: '-20px' }}></i>
                  <h5 className="card-title fw-normal opacity-75 mb-1 position-relative">Applied Jobs</h5>
                  <h2 className="display-5 fw-bold mb-0 position-relative">15</h2>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 text-white" style={{ backgroundColor: '#10b981' }}>
                <div className="card-body p-4 d-flex flex-column justify-content-center position-relative overflow-hidden">
                  <i className="bi bi-award-fill position-absolute opacity-25" style={{ fontSize: '100px', right: '-20px', bottom: '-20px' }}></i>
                  <h5 className="card-title fw-normal opacity-75 mb-1 position-relative">Accepted Bids</h5>
                  <h2 className="display-5 fw-bold mb-0 position-relative">4</h2>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 text-white" style={{ backgroundColor: '#0f172a' }}>
                <div className="card-body p-4 d-flex flex-column justify-content-center position-relative overflow-hidden">
                  <i className="bi bi-wallet2 position-absolute opacity-25" style={{ fontSize: '100px', right: '-20px', bottom: '-20px' }}></i>
                  <h5 className="card-title fw-normal opacity-75 mb-1 position-relative">Total Earnings</h5>
                  <h2 className="display-5 fw-bold mb-0 position-relative">$3,250</h2>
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
              <div className="list-group list-group-flush">
                <div className="list-group-item p-4 d-flex align-items-center border-bottom bg-transparent">
                  <div
                    className="bg-success bg-opacity-10 rounded-circle p-3 me-3 text-success d-flex align-items-center justify-content-center"
                    style={{ width: '50px', height: '50px', flexShrink: 0 }}
                  >
                    <i className="bi bi-check-lg fs-4"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Bid Accepted!</h6>
                    <p className="text-muted mb-0 small">Your bid for "E-commerce Website Re-design" was accepted.</p>
                  </div>
                  <span className="ms-auto text-muted small">2 hrs ago</span>
                </div>

                <div className="list-group-item p-4 d-flex align-items-center border-bottom bg-transparent">
                  <div
                    className="rounded-circle p-3 me-3 d-flex align-items-center justify-content-center"
                    style={{ width: '50px', height: '50px', flexShrink: 0, backgroundColor: '#eef2ff', color: '#6366f1' }}
                  >
                    <i className="bi bi-send-fill fs-4"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Proposal Submitted</h6>
                    <p className="text-muted mb-0 small">You submitted a proposal for "React Native App Bug Fixes".</p>
                  </div>
                  <span className="ms-auto text-muted small">1 day ago</span>
                </div>

                <div className="list-group-item p-4 d-flex align-items-center bg-transparent">
                  <div
                    className="bg-dark bg-opacity-10 rounded-circle p-3 me-3 text-dark d-flex align-items-center justify-content-center"
                    style={{ width: '50px', height: '50px', flexShrink: 0 }}
                  >
                    <i className="bi bi-currency-dollar fs-4"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Payment Received</h6>
                    <p className="text-muted mb-0 small">Received $500 for "SEO Optimization" project.</p>
                  </div>
                  <span className="ms-auto text-muted small">3 days ago</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FreelancerDashboard;