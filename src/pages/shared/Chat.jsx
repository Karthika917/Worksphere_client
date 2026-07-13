import React from 'react';

const Chat = () => {
  return (
    <div className="container py-4" style={{ height: 'calc(100vh - 80px)' }}>
      <div className="row g-0 h-100 shadow-sm rounded-4 overflow-hidden border bg-white">
        
        {/* Left Column: Conversation List */}
        <div className="col-md-4 col-lg-3 border-end h-100 d-flex flex-column">
          <div className="p-3 border-bottom">
            <h5 className="fw-bold mb-3">Messages</h5>
            <input type="text" className="form-control rounded-pill bg-light border-0" placeholder="Search chats..." />
          </div>
          <div className="flex-grow-1 overflow-auto">
            {/* Conversation Item 1 */}
            <div className="d-flex align-items-center p-3 border-bottom bg-light" style={{ cursor: 'pointer' }}>
              <div className="position-relative me-3">
                <img src="https://via.placeholder.com/45" className="rounded-circle" alt="User" width="45" height="45" />
                <span className="position-absolute bottom-0 end-0 p-1 bg-success border border-white rounded-circle"></span>
              </div>
              <div className="flex-grow-1 overflow-hidden">
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0 fw-bold text-truncate">John Smith</h6>
                  <small className="text-primary fw-bold">10:30 AM</small>
                </div>
                <p className="mb-0 text-muted small text-truncate">Are you available for a call?</p>
              </div>
            </div>
            {/* Conversation Item 2 */}
            <div className="d-flex align-items-center p-3 border-bottom" style={{ cursor: 'pointer' }}>
              <img src="https://via.placeholder.com/45" className="rounded-circle me-3" alt="User" width="45" height="45" />
              <div className="flex-grow-1 overflow-hidden">
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0 fw-bold text-truncate">Acme Corp</h6>
                  <small className="text-muted">Yesterday</small>
                </div>
                <p className="mb-0 text-muted small text-truncate">We loved your proposal!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Chat Window */}
        <div className="col-md-8 col-lg-9 h-100 d-flex flex-column" style={{ backgroundColor: '#f8f9fa' }}>
          {/* Chat Header */}
          <div className="p-3 bg-white border-bottom d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
              <img src="https://via.placeholder.com/40" className="rounded-circle me-3" alt="User" width="40" height="40" />
              <div>
                <h6 className="mb-0 fw-bold">John Smith</h6>
                <small className="text-success">Online</small>
              </div>
            </div>
            <div>
              <button className="btn btn-light btn-sm rounded-circle me-2"><i className="bi bi-telephone"></i></button>
              <button className="btn btn-light btn-sm rounded-circle"><i className="bi bi-three-dots-vertical"></i></button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-grow-1 p-4 overflow-auto d-flex flex-column gap-3">
            {/* Received Message */}
            <div className="d-flex">
              <img src="https://via.placeholder.com/32" className="rounded-circle me-2 align-self-end" alt="User" width="32" height="32" />
              <div className="bg-white p-3 rounded-3 shadow-sm border" style={{ maxWidth: '75%', borderBottomLeftRadius: '4px' }}>
                <p className="mb-1 text-dark">Hi there! I saw your profile and I'm interested in working with you on my next project.</p>
                <small className="text-muted" style={{ fontSize: '0.75rem' }}>10:28 AM</small>
              </div>
            </div>
            
            {/* Sent Message */}
            <div className="d-flex justify-content-end">
              <div className="bg-primary text-white p-3 rounded-3 shadow-sm" style={{ maxWidth: '75%', borderBottomRightRadius: '4px' }}>
                <p className="mb-1">Hello John! Thanks for reaching out. I'd love to hear more about your project requirements.</p>
                <small className="text-white-50" style={{ fontSize: '0.75rem' }}>10:30 AM</small>
              </div>
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-3 bg-white border-top">
            <div className="input-group">
              <button className="btn btn-light text-secondary border bg-white"><i className="bi bi-paperclip"></i></button>
              <input type="text" className="form-control border-start-0 border-end-0 bg-white" placeholder="Type a message..." />
              <button className="btn btn-primary px-4 fw-bold">Send</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Chat;
