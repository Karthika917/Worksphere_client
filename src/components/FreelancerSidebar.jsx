import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const FreelancerSidebar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    {
      section: 'Overview',
      items: [
        { to: '/freelancer-dashboard', label: 'Dashboard', icon: 'bi-layout-dashboard' },
      ],
    },
    {
      section: 'Work',
      items: [
        { to: '/browse-projects', label: 'Browse Projects', icon: 'bi-search', badge: 24 },
        { to: '/my-bids', label: 'My Bids', icon: 'bi-file-earmark-text', badge: 15 },

      ],
    },
    {
      section: 'Account',
      items: [
        { to: '/profile', label: 'Profile', icon: 'bi-person' }
      
      ],
    },
  ];

  const activeLinkStyle = {
    backgroundColor: '#eef2ff',
    color: '#6366f1',
    fontWeight: '600',
  };

  const badgeStyle = (variant) =>
    variant === 'pink'
      ? { backgroundColor: '#fce7f3', color: '#9d174d' }
      : { backgroundColor: '#e0e7ff', color: '#6366f1' };

  return (
    <>
      {/* Toggle button — visible when sidebar is closed (Desktop only) */}
      {!isOpen && !isMobile && (
        <button
          onClick={() => setIsOpen(true)}
          className="btn btn-light border shadow-sm d-flex align-items-center justify-content-center"
          style={{
            position: 'fixed',
            top: '14px',
            left: '12px',
            zIndex: 1050,
            width: '38px',
            height: '38px',
            borderRadius: '8px',
            padding: 0,
          }}
          aria-label="Open sidebar"
        >
          <i className="bi bi-layout-sidebar" style={{ fontSize: '18px', color: '#6366f1' }}></i>
        </button>
      )}

      {/* Sidebar (Desktop only) */}
      <div
        className="flex-column bg-white border-end"
        style={{
          display: isMobile ? 'none' : 'flex',
          width: isOpen ? '240px' : '0px',
          minHeight: '100vh',
          overflow: 'hidden',
          transition: 'width 0.25s ease',
          flexShrink: 0,
        }}
      >
        {/* Inner wrapper */}
        <div style={{ width: '240px', padding: '16px 12px', display: 'flex', flexDirection: 'column', height: '100%' }}>

          {/* Header: brand + close toggle */}
          <div className="d-flex align-items-center justify-content-between mb-4 px-1">
            <span className="fw-bolder" style={{ color: '#1e1b4b', fontSize: '1.2rem' }}>WorkSphere</span>
            <button
              onClick={() => setIsOpen(false)}
              className="btn btn-sm p-0 d-flex align-items-center justify-content-center border-0"
              style={{ width: '28px', height: '28px', borderRadius: '6px', color: '#9ca3af' }}
              aria-label="Close sidebar"
            >
              <i className="bi bi-x-lg" style={{ fontSize: '14px' }}></i>
            </button>
          </div>

          {/* User Info (Top) */}
          <div className="d-flex align-items-center gap-2 p-2 mb-3 rounded-3" style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <div
              className="d-flex align-items-center justify-content-center rounded-circle text-white fw-bold flex-shrink-0"
              style={{ width: '36px', height: '36px', backgroundColor: '#4F46E5', fontSize: '13px' }}
            >
              {(sessionStorage.getItem('name') || 'Freelancer').substring(0, 2).toUpperCase()}
            </div>
            <div className="text-truncate">
              <p className="mb-0 fw-bold text-dark text-truncate" style={{ fontSize: '14px' }}>
                {sessionStorage.getItem('name') || 'Freelancer'}
              </p>
              <p className="mb-0 text-muted" style={{ fontSize: '11px' }}>Freelancer Account</p>
            </div>
          </div>

          {/* Find Work CTA */}
          <button
            onClick={() => navigate('/freelancer/browse-projects')}
            className="btn w-100 fw-semibold d-flex align-items-center justify-content-center gap-2 mb-3"
            style={{
              backgroundColor: '#4F46E5',
              color: '#fff',
              borderRadius: '8px',
              padding: '10px',
              fontSize: '14px',
              border: 'none',
            }}
          >
            <i className="bi bi-search"></i>
            Find Work
          </button>

          {/* Nav sections */}
          <div className="flex-grow-1">
          {navLinks.map(({ section, items }) => (
            <div key={section} className="mb-3">
              <p
                className="mb-1 text-uppercase"
                style={{
                  fontSize: '10px',
                  fontWeight: '700',
                  color: '#9CA3AF',
                  letterSpacing: '0.08em',
                  padding: '4px 10px',
                }}
              >
                {section}
              </p>
              {items.map(({ to, label, icon, badge, badgeVariant }) => (
                <NavLink
                  key={to}
                  to={to}
                  className="d-flex align-items-center gap-2 text-decoration-none rounded-3 mb-1 transition-hover"
                  style={({ isActive }) => ({
                    padding: '9px 10px',
                    fontSize: '14px',
                    color: isActive ? '#4F46E5' : '#4B5563',
                    whiteSpace: 'nowrap',
                    ...(isActive ? activeLinkStyle : {}),
                  })}
                >
                  <i className={`bi ${icon}`} style={{ fontSize: '17px', flexShrink: 0 }}></i>
                  <span className="fw-medium">{label}</span>
                  {badge !== undefined && (
                    <span
                      className="ms-auto rounded-pill px-2"
                      style={{ fontSize: '11px', fontWeight: '600', ...badgeStyle(badgeVariant) }}
                    >
                      {badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
          </div>

        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <div className="d-flex fixed-bottom bg-white border-top justify-content-around py-2 shadow-sm" style={{ zIndex: 1050 }}>
        <NavLink to="/freelancer-dashboard" className="text-decoration-none text-center d-flex flex-column align-items-center" style={({isActive}) => ({ color: isActive ? '#6366f1' : '#6b7280' })}>
          <i className="bi bi-layout-dashboard fs-5"></i>
          <span style={{ fontSize: '10px' }}>Dashboard</span>
        </NavLink>
        <NavLink to="/browse-projects" className="text-decoration-none text-center d-flex flex-column align-items-center" style={({isActive}) => ({ color: isActive ? '#6366f1' : '#6b7280' })}>
          <i className="bi bi-search fs-5"></i>
          <span style={{ fontSize: '10px' }}>Browse</span>
        </NavLink>
        <NavLink to="/my-bids" className="text-decoration-none text-center d-flex flex-column align-items-center" style={({isActive}) => ({ color: isActive ? '#6366f1' : '#6b7280' })}>
          <i className="bi bi-file-earmark-text fs-5"></i>
          <span style={{ fontSize: '10px' }}>My Bids</span>
        </NavLink>
        <NavLink to="/profile" className="text-decoration-none text-center d-flex flex-column align-items-center" style={({isActive}) => ({ color: isActive ? '#6366f1' : '#6b7280' })}>
          <i className="bi bi-person fs-5"></i>
          <span style={{ fontSize: '10px' }}>Profile</span>
        </NavLink>
      </div>
      )}
    </>
  );
};

export default FreelancerSidebar;