import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const token = sessionStorage.getItem('token');
  const role = sessionStorage.getItem('role');

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/');
  };

  const getLinkClass = (path) => {
    return location.pathname === path
      ? 'nav-link text-primary px-3 fw-bold'
      : 'nav-link text-dark px-3';
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4 text-primary" to="/">
          <i className="bi bi-globe-americas me-2"></i>WorkSphere
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#sharedNavbarNav"
          aria-controls="sharedNavbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="sharedNavbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-medium">
            {!token && (
              <>
                <li className="nav-item">
                  <Link className={getLinkClass('/')} to="/">
                    Home
                  </Link>
                </li>
              </>
            )}

            {token && role === 'client' && (
              <>
                <li className="nav-item">
                  <Link className={getLinkClass('/client-dashboard')} to="/client-dashboard">
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={getLinkClass('/my-projects')} to="/my-projects">
                    My Projects
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={getLinkClass('/profile')} to="/profile">
                    Profile
                  </Link>
                </li>
              </>
            )}

            {token && role === 'freelancer' && (
              <>
                <li className="nav-item">
                  <Link className={getLinkClass('/freelancer-dashboard')} to="/freelancer-dashboard">
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={getLinkClass('/browse-projects')} to="/browse-projects">
                    Browse Projects
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={getLinkClass('/my-bids')} to="/my-bids">
                    My Bids
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={getLinkClass('/profile')} to="/profile">
                    Profile
                  </Link>
                </li>
              </>
            )}
          </ul>

          <div className="d-flex gap-3">
            {!token ? (
              <>
                <button
                  className="btn btn-link text-dark text-decoration-none fw-medium"
                  onClick={() => navigate('/signin')}
                >
                  Log in
                </button>
                <button
                  className="btn btn-primary px-4 fw-medium rounded-pill"
                  onClick={() => navigate('/signup')}
                >
                  Sign Up
                </button>
              </>
            ) : (
              <button
                className="btn btn-outline-danger px-4 fw-medium rounded-pill"
                onClick={handleLogout}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
