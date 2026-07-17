import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const ClientSidebar = () => {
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
        { to: '/client-dashboard', label: 'Dashboard', icon: 'bi-layout-dashboard' },
      ],
    },
    {
      section: 'Projects',
      items: [
        { to: '/my-projects', label: 'My Projects', icon: 'bi-briefcase', badge: 12 },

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
    backgroundColor: '#ede9fe',
    color: '#4f46e5',
    fontWeight: '600',
  };

  const badgeStyle = (variant) =>
    variant === 'pink'
      ? { backgroundColor: '#fce7f3', color: '#9d174d' }
      : { backgroundColor: '#ede9fe', color: '#4f46e5' };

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
          <i className="bi bi-layout-sidebar" style={{ fontSize: '18px', color: '#4f46e5' }}></i>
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
        {/* Inner wrapper — keeps content from reflowing while animating */}
        <div style={{ width: '240px', padding: '16px 12px', display: 'flex', flexDirection: 'column', height: '100%' }}>

          {/* Header: brand + close toggle */}
          <div className="d-flex align-items-center justify-content-between mb-2 px-1">
           
            <button
              onClick={() => setIsOpen(false)}
              className="btn btn-sm p-0 d-flex align-items-center justify-content-center border-0"
              style={{ width: '28px', height: '28px', borderRadius: '6px', color: '#9ca3af' }}
              aria-label="Close sidebar"
            >
              <i className="bi bi-x-lg" style={{ fontSize: '14px' }}></i>
            </button>
          </div>

          {/* Post a Project CTA */}
          <button
            onClick={() => navigate('/post-project')}
            className="btn w-100 fw-semibold d-flex align-items-center justify-content-center gap-2 mt-1 mb-2"
            style={{
              backgroundColor: '#4f46e5',
              color: '#fff',
              borderRadius: '8px',
              padding: '10px',
              fontSize: '14px',
              border: 'none',
            }}
          >
            <i className="bi bi-plus-lg"></i>
            Post a Project
          </button>

          <hr className="my-2" />

          {/* Nav sections */}
          {navLinks.map(({ section, items }) => (
            <div key={section}>
              <p
                className="mb-1 text-uppercase"
                style={{
                  fontSize: '10px',
                  fontWeight: '600',
                  color: '#a5b4fc',
                  letterSpacing: '0.08em',
                  padding: '10px 10px 4px',
                  whiteSpace: 'nowrap',
                }}
              >
                {section}
              </p>
              {items.map(({ to, label, icon, badge, badgeVariant }) => (
                <NavLink
                  key={to}
                  to={to}
                  className="d-flex align-items-center gap-2 text-decoration-none rounded-2 mb-1"
                  style={({ isActive }) => ({
                    padding: '9px 10px',
                    fontSize: '14px',
                    color: isActive ? '#4f46e5' : '#6b7280',
                    whiteSpace: 'nowrap',
                    ...(isActive ? activeLinkStyle : {}),
                  })}
                >
                  <i className={`bi ${icon}`} style={{ fontSize: '17px', flexShrink: 0 }}></i>
                  <span>{label}</span>
                  {badge !== undefined && (
                    <span
                      className="ms-auto rounded-pill px-2"
                      style={{ fontSize: '11px', fontWeight: '500', ...badgeStyle(badgeVariant) }}
                    >
                      {badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}

          {/* Bottom user card */}
          <div className="mt-auto">
            <hr className="mb-2" />
            <div
              className="d-flex align-items-center gap-2 p-2 rounded-2"
              style={{ border: '1px solid #ede9fe', backgroundColor: '#faf9ff' }}
            >
              <div
                className="d-flex align-items-center justify-content-center rounded-circle text-white fw-semibold flex-shrink-0"
                style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: '#4f46e5',
                  fontSize: '12px',
                }}
              >
                JD
              </div>
              <div>
                <p className="mb-0 fw-semibold" style={{ fontSize: '13px', color: '#1e1b4b' }}>John Doe</p>
                <p className="mb-0" style={{ fontSize: '11px', color: '#a5b4fc' }}>Client</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <div className="d-flex fixed-bottom bg-white border-top justify-content-around py-2 shadow-sm" style={{ zIndex: 1050 }}>
        <NavLink to="/client-dashboard" className="text-decoration-none text-center d-flex flex-column align-items-center" style={({isActive}) => ({ color: isActive ? '#4f46e5' : '#6b7280' })}>
          <i className="bi bi-layout-dashboard fs-5"></i>
          <span style={{ fontSize: '10px' }}>Dashboard</span>
        </NavLink>
        <NavLink to="/my-projects" className="text-decoration-none text-center d-flex flex-column align-items-center" style={({isActive}) => ({ color: isActive ? '#4f46e5' : '#6b7280' })}>
          <i className="bi bi-briefcase fs-5"></i>
          <span style={{ fontSize: '10px' }}>Projects</span>
        </NavLink>
        <NavLink to="/post-project" className="text-decoration-none text-center d-flex flex-column align-items-center" style={({isActive}) => ({ color: isActive ? '#4f46e5' : '#6b7280' })}>
          <i className="bi bi-plus-circle fs-5"></i>
          <span style={{ fontSize: '10px' }}>Post</span>
        </NavLink>
        <NavLink to="/profile" className="text-decoration-none text-center d-flex flex-column align-items-center" style={({isActive}) => ({ color: isActive ? '#4f46e5' : '#6b7280' })}>
          <i className="bi bi-person fs-5"></i>
          <span style={{ fontSize: '10px' }}>Profile</span>
        </NavLink>
      </div>
      )}
    </>
  );
};

export default ClientSidebar;