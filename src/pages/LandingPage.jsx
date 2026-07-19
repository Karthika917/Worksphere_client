import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {

  const navigate = useNavigate()

  return (
    <div className="font-sans">
      {/* 1. NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm py-3">
        <div className="container">
          <Link className="navbar-brand fw-bold fs-4 text-primary" to="/">
            <i className="bi bi-globe-americas me-2"></i>WorkSphere
          </Link>
          <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-medium">
              <li className="nav-item">
                <a className="nav-link text-dark px-3" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-dark px-3" href="#how-it-works">How it Works</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-dark px-3" href="#projects">Browse Projects</a>
              </li>

            </ul>
            <div className="d-flex gap-3">
              <button className="btn btn-link text-dark text-decoration-none fw-medium" onClick={()=>navigate('/signup')}>Log in</button>
              <button className="btn btn-primary px-4 fw-medium rounded-pill">Get Started</button>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="py-5" id="home" style={{ backgroundColor: '#f8fafc', fontFamily: "'Inter', 'Poppins', sans-serif" }}>
        <div className="container" style={{ padding: '4rem 1rem', maxWidth: '1280px' }}>
          <div className="row align-items-center g-4 g-md-5">
            {/* Left Column */}
            <div className="col-12 col-md-6 text-center text-md-start">
              <div className="badge rounded-pill mb-3 px-2 px-md-3 py-1 py-md-2 d-inline-block" style={{ backgroundColor: 'rgba(79, 70, 229, 0.1)', color: '#4F46E5', fontWeight: '600', fontSize: 'clamp(0.6rem, 1.8vw, 0.9rem)' }}>
                <span className="me-2 badge rounded-pill py-1 text-white" style={{ backgroundColor: '#4F46E5' }}>New</span> Real-time Collaboration
              </div>
              <h1 className="fw-bolder lh-sm mb-3" style={{ fontSize: 'clamp(1.4rem, 4vw, 3.5rem)', color: '#0f172a', letterSpacing: '-1px' }}>
                Hire freelancers. Chat in real-time. <span style={{ color: '#4F46E5' }}>Get work done faster.</span>
              </h1>
              <p className="lead mb-4 mb-md-5" style={{ color: '#64748b', fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)', lineHeight: '1.6' }}>
                A modern, skill-based marketplace for building real projects. Connect instantly, track milestones, and release secure payments all in one workspace.
              </p>
              <div className="d-flex flex-column flex-sm-row gap-2 gap-md-3 justify-content-start">
                <button className="btn px-3 px-md-4 py-2 py-md-3 rounded-3 fw-bold text-white shadow-sm" style={{ backgroundColor: '#4F46E5', border: 'none', fontSize: 'clamp(0.75rem, 1.6vw, 1.1rem)' }} onClick={() => navigate('/signup')}>
                  Get Started
                </button>
                <button className="btn btn-light px-3 px-md-4 py-2 py-md-3 rounded-3 fw-bold text-dark border shadow-sm" style={{ fontSize: 'clamp(0.75rem, 1.6vw, 1.1rem)' }}>
                  <i className="bi bi-play-circle me-2"></i>View Demo
                </button>
              </div>
            </div>

            {/* Right Column: UI Mockup */}
            <div className="col-12 col-md-6 mt-4 mt-md-0">
              <div className="position-relative shadow-lg rounded-4 overflow-hidden" style={{ border: '1px solid #e2e8f0', backgroundColor: '#ffffff' }}>
                {/* Mockup Header */}
                <div className="d-flex align-items-center px-2 px-md-3 py-2 border-bottom" style={{ backgroundColor: '#f8fafc' }}>
                  <div className="d-none d-sm-flex gap-1 me-2 me-md-3">
                    <div className="rounded-circle bg-danger" style={{ width: '10px', height: '10px' }}></div>
                    <div className="rounded-circle bg-warning" style={{ width: '10px', height: '10px' }}></div>
                    <div className="rounded-circle bg-success" style={{ width: '10px', height: '10px' }}></div>
                  </div>
                  <div className="bg-white border rounded px-2 px-md-3 py-1 text-muted flex-grow-1 text-center mx-1 mx-md-2 text-truncate" style={{ fontSize: 'clamp(0.55rem, 1.3vw, 0.8rem)' }}>
                    <i className="bi bi-lock-fill me-1 d-none d-md-inline"></i> worksphere.com/dashboard
                  </div>
                </div>
                {/* Mockup Body: Dashboard & Chat */}
                <div className="d-flex" style={{ height: 'clamp(220px, 40vw, 400px)' }}>
                  {/* Sidebar */}
                  <div className="d-none d-md-flex border-end flex-column p-3" style={{ width: '80px', backgroundColor: '#f8fafc' }}>
                    <div className="rounded mb-4 mx-auto" style={{ width: '32px', height: '32px', backgroundColor: 'rgba(79, 70, 229, 0.2)' }}></div>
                    <div className="d-flex flex-column gap-3 align-items-center" style={{ color: '#94a3b8' }}>
                      <i className="bi bi-grid-fill fs-5"></i>
                      <i className="bi bi-chat-dots-fill fs-5" style={{ color: '#4F46E5' }}></i>
                      <i className="bi bi-wallet2 fs-5"></i>
                      <i className="bi bi-gear-fill fs-5 mt-auto"></i>
                    </div>
                  </div>
                  {/* Main Chat Area */}
                  <div className="flex-grow-1 d-flex flex-column bg-white" style={{ minWidth: 0 }}>
                    <div className="p-2 p-md-3 border-bottom d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center gap-2">
                        <div className="rounded-circle text-white d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '24px', height: '24px', backgroundColor: '#4F46E5', fontSize: '0.7rem' }}>E</div>
                        <span className="fw-bold text-dark text-truncate" style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.9rem)' }}>Elena Frontend Dev</span>
                      </div>
                      <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-2 border border-success border-opacity-25 d-none d-sm-inline-block" style={{ fontSize: 'clamp(0.55rem, 1.2vw, 0.75rem)' }}>Online</span>
                    </div>
                    <div className="flex-grow-1 p-2 p-md-3 d-flex flex-column gap-2 gap-md-3" style={{ backgroundColor: '#f9fafb', overflow: 'hidden' }}>
                      <div className="align-self-end text-white p-2 px-3 rounded-3 shadow-sm" style={{ maxWidth: '85%', fontSize: 'clamp(0.55rem, 1.4vw, 0.85rem)', backgroundColor: '#4F46E5', borderRadius: '12px 12px 0 12px' }}>
                        Hi Elena, the new API integration is ready for testing!
                      </div>
                      <div className="align-self-start bg-white text-dark border p-2 px-3 rounded-3 shadow-sm" style={{ maxWidth: '85%', fontSize: 'clamp(0.55rem, 1.4vw, 0.85rem)', borderRadius: '12px 12px 12px 0' }}>
                        Awesome, checking it out now. The response times look incredibly fast. Great job! 🚀
                      </div>
                      <div className="align-self-end text-white p-2 px-3 rounded-3 shadow-sm" style={{ maxWidth: '85%', fontSize: 'clamp(0.7rem, 1.4vw, 0.85rem)', backgroundColor: '#4F46E5', borderRadius: '12px 12px 0 12px' }}>
                        Thanks! Let me know if you need any changes.
                      </div>
                    </div>
                    <div className="p-2 p-md-3 border-top bg-white">
                      <div className="bg-light border rounded-pill px-2 px-md-3 py-1 py-md-2 d-flex align-items-center">
                        <span className="text-muted flex-grow-1 text-truncate" style={{ fontSize: 'clamp(0.55rem, 1.3vw, 0.85rem)' }}>Type a message...</span>
                        <i className="bi bi-send-fill text-muted flex-shrink-0"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. STATS SECTION */}
      <section className="py-5 bg-white border-bottom">
        <div className="container py-4">
          <div className="row g-4 text-center justify-content-center">
            <div className="col-6 col-md-4">
              <div className="card h-100 border-0 bg-transparent">
                <div className="card-body">
                  <h2 className="display-6 fw-bold text-dark mb-2">1000+</h2>
                  <p className="text-muted fw-medium mb-0">Projects Completed</p>
                </div>
              </div>
            </div>
            <div className="col-6 col-md-4">
              <div className="card h-100 border-0 bg-transparent">
                <div className="card-body">
                  <h2 className="display-6 fw-bold text-dark mb-2">500+</h2>
                  <p className="text-muted fw-medium mb-0">Active Freelancers</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="card h-100 border-0 bg-transparent">
                <div className="card-body">
                  <h2 className="display-6 fw-bold text-dark mb-2">95%</h2>
                  <p className="text-muted fw-medium mb-0">Success Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS SECTION */}
      <section className="py-5 bg-light" id="how-it-works">
        <div className="container py-5">
          <div className="text-center mb-5 pb-3">
            <h2 className="fw-bold mb-3">How WorkSphere Works</h2>
            <p className="text-muted fs-5">Get your project done in three simple steps.</p>
          </div>
          <div className="row g-4 justify-content-center">
            <div className="col-sm-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 text-center p-4 p-lg-5 transition-hover">
                <div className="card-body">
                  <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{width: '80px', height: '80px'}}>
                    <i className="bi bi-file-earmark-text fs-1"></i>
                  </div>
                  <h4 className="fw-bold mb-3">1. Post a Project</h4>
                  <p className="text-muted mb-0">Outline your project requirements, budget, and timeline to attract the right talent instantly.</p>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 text-center p-4 p-lg-5 transition-hover">
                <div className="card-body">
                  <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{width: '80px', height: '80px'}}>
                    <i className="bi bi-person-check fs-1"></i>
                  </div>
                  <h4 className="fw-bold mb-3">2. Hire Freelancer</h4>
                  <p className="text-muted mb-0">Review portfolios, proposals, and verified reviews to choose the perfect fit for your job.</p>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 text-center p-4 p-lg-5 transition-hover">
                <div className="card-body">
                  <div className="bg-warning bg-opacity-10 text-warning rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{width: '80px', height: '80px'}}>
                    <i className="bi bi-credit-card fs-1"></i>
                  </div>
                  <h4 className="fw-bold mb-3">3. Complete & Pay</h4>
                  <p className="text-muted mb-0">Approve the milestones and securely release payments once you are 100% satisfied.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURES SECTION */}
      <section className="py-5 bg-white">
        <div className="container py-5">
          <div className="row mb-5 pb-3">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-3">Powerful features to help you manage work seamlessly</h2>
              <p className="text-muted fs-5">Everything you need from job matching to secure payments, built into one professional platform.</p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="p-4 border rounded-4 bg-light bg-gradient h-100">
                <i className="bi bi-cpu fs-3 text-primary mb-3 d-block"></i>
                <h5 className="fw-bold">Smart Job Matching</h5>
                <p className="text-muted mb-0">Get connected with professionals who have the exact skills you need.</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-4 border rounded-4 bg-light bg-gradient h-100">
                <i className="bi bi-chat-dots fs-3 text-primary mb-3 d-block"></i>
                <h5 className="fw-bold">Real-time Chat</h5>
                <p className="text-muted mb-0">Communicate directly and clearly without leaving the platform.</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-4 border rounded-4 bg-light bg-gradient h-100">
                <i className="bi bi-wallet2 fs-3 text-primary mb-3 d-block"></i>
                <h5 className="fw-bold">Milestone-based Payments</h5>
                <p className="text-muted mb-0">Fund projects in stages to ensure steady progress and quality.</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-4 border rounded-4 bg-light bg-gradient h-100">
                <i className="bi bi-patch-check fs-3 text-primary mb-3 d-block"></i>
                <h5 className="fw-bold">Verified Profiles</h5>
                <p className="text-muted mb-0">Hire with confidence knowing every freelancer is fully vetted.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MARKETPLACE PREVIEW SECTION */}
      <section className="py-5 bg-light border-top border-bottom" id="projects">
        <div className="container py-5">
          <h2 className="fw-bold mb-4 text-dark">Featured Opportunities</h2>
          <div className="row g-4 justify-content-center">
            <div className="col-sm-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm rounded-3 p-4">
                <h5 className="fw-bold text-dark mb-2">Senior React Native Developer for MVP App</h5>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <span className="fw-semibold text-success">$3,000 Budget</span>
                  <span className="text-muted small">Est. 4 weeks</span>
                </div>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <span className="badge bg-light text-dark border px-2 py-1">React Native</span>
                  <span className="badge bg-light text-dark border px-2 py-1">Firebase</span>
                </div>
                <button className="btn btn-outline-secondary fw-medium px-4 py-2 w-100 rounded-3 mt-auto">View Details</button>
              </div>
            </div>

            <div className="col-sm-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm rounded-3 p-4">
                <h5 className="fw-bold text-dark mb-2">Technical Writer for API Docs</h5>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <span className="fw-semibold text-success">$500 Budget</span>
                  <span className="text-muted small">Fixed Price</span>
                </div>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <span className="badge bg-light text-dark border px-2 py-1">Documentation</span>
                  <span className="badge bg-light text-dark border px-2 py-1">REST API</span>
                </div>
                <button className="btn btn-outline-secondary fw-medium px-4 py-2 w-100 rounded-3 mt-auto">View Details</button>
              </div>
            </div>

            <div className="col-sm-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm rounded-3 p-4">
                <h5 className="fw-bold text-dark mb-2">UI Designer for Web Dashboard</h5>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <span className="fw-semibold text-success">$1,200 Budget</span>
                  <span className="text-muted small">Est. 2 weeks</span>
                </div>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <span className="badge bg-light text-dark border px-2 py-1">Figma</span>
                  <span className="badge bg-light text-dark border px-2 py-1">UI/UX</span>
                </div>
                <button className="btn btn-outline-secondary fw-medium px-4 py-2 w-100 rounded-3 mt-auto">View Details</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIAL SECTION */}
      <section className="py-5 bg-white">
        <div className="container py-5">
          <div className="text-center mb-5 pb-3">
            <h2 className="fw-bold mb-3">Loved by Clients & Freelancers</h2>
            <p className="text-muted fs-5">Don't just take our word for it. Read what our community says.</p>
          </div>
          <div className="row g-4 justify-content-center">
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border shadow-sm rounded-4 p-4">
                <div className="card-body">
                  <div className="d-flex gap-1 text-warning mb-3">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                  <h5 className="fw-bold mb-3">"Changed how we hire!"</h5>
                  <p className="text-muted mb-4">"WorkSphere provided us with top-tier talent in less than 24 hours. The interface is incredibly intuitive, and the escrow system gave us total peace of mind."</p>
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-secondary rounded-circle" style={{width: '50px', height: '50px', background: 'url(https://via.placeholder.com/50) center/cover'}}></div>
                    <div>
                      <h6 className="mb-0 fw-bold">Sarah Jenkins</h6>
                      <p className="text-muted small mb-0">Founder, StartupX</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border shadow-sm rounded-4 p-4">
                <div className="card-body">
                  <div className="d-flex gap-1 text-warning mb-3">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                  <h5 className="fw-bold mb-3">"Consistent, high-quality leads"</h5>
                  <p className="text-muted mb-4">"As a freelancer, I struggled with finding reliable clients. WorkSphere matches me with relevant projects instantly. My income has doubled since joining."</p>
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-secondary rounded-circle" style={{width: '50px', height: '50px', background: 'url(https://via.placeholder.com/50) center/cover'}}></div>
                    <div>
                      <h6 className="mb-0 fw-bold">David Chen</h6>
                      <p className="text-muted small mb-0">Senior UI Designer</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border shadow-sm rounded-4 p-4">
                <div className="card-body">
                  <div className="d-flex gap-1 text-warning mb-3">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                  <h5 className="fw-bold mb-3">"The best marketplace out there"</h5>
                  <p className="text-muted mb-4">"We've tried them all, but the talent pool on WorkSphere is simply unparalleled. The smart matching algorithm saves us weeks of interviewing."</p>
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-secondary rounded-circle" style={{width: '50px', height: '50px', background: 'url(https://via.placeholder.com/50) center/cover'}}></div>
                    <div>
                      <h6 className="mb-0 fw-bold">Emily Rodriguez</h6>
                      <p className="text-muted small mb-0">Product Manager, TechCorp</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION SECTION */}
      <section className="py-5 bg-dark text-white">
        <div className="container py-5 text-center">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h2 className="display-5 fw-bold mb-4">Start hiring top freelancers today</h2>
              <p className="lead text-white-50 mb-5">Join thousands of companies and freelancers building the future of work together. No credit card required to sign up.</p>
              <button className="btn btn-primary btn-lg px-5 py-3 rounded-pill fw-bold shadow">Get Started Free</button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-light pt-5 pb-4 border-top">
        <div className="container pt-3">
          <div className="row g-4 mb-4">
            <div className="col-lg-4 pe-lg-5">
              <Link className="d-inline-flex align-items-center fw-bold fs-4 text-primary text-decoration-none mb-3" to="/">
                <i className="bi bi-globe-americas me-2"></i>WorkSphere
              </Link>
              <p className="text-muted mb-4">The smartest way to hire freelance talent and manage your remote projects securely and efficiently.</p>
              <div className="d-flex gap-3">
                <a href="#" className="text-secondary fs-5 hover-primary"><i className="bi bi-twitter-x"></i></a>
                <a href="#" className="text-secondary fs-5 hover-primary"><i className="bi bi-linkedin"></i></a>
                <a href="#" className="text-secondary fs-5 hover-primary"><i className="bi bi-facebook"></i></a>
                <a href="#" className="text-secondary fs-5 hover-primary"><i className="bi bi-instagram"></i></a>
              </div>
            </div>
            <div className="col-6 col-lg-2 offset-lg-1">
              <h6 className="fw-bold mb-4 text-dark">Platform</h6>
              <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                <li><a href="#" className="text-muted text-decoration-none">How it Works</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Browse Jobs</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Find Freelancers</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Pricing</a></li>
              </ul>
            </div>
            <div className="col-6 col-lg-2">
              <h6 className="fw-bold mb-4 text-dark">Company</h6>
              <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                <li><a href="#" className="text-muted text-decoration-none">About Us</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Careers</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Blog</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Contact</a></li>
              </ul>
            </div>
            <div className="col-lg-3">
              <h6 className="fw-bold mb-4 text-dark">Subscribe</h6>
              <p className="text-muted mb-3">Get the latest tips on hiring and remote work.</p>
              <div className="input-group mb-3">
                <input type="email" className="form-control rounded-start-pill border-end-0" placeholder="Email address" aria-label="Email address" />
                <button className="btn btn-primary rounded-end-pill px-3" type="button"><i className="bi bi-send"></i></button>
              </div>
            </div>
          </div>
          <div className="border-top pt-4 mt-4 d-flex flex-column flex-md-row justify-content-between align-items-center">
            <p className="text-muted small mb-2 mb-md-0">&copy; {new Date().getFullYear()} WorkSphere. All rights reserved.</p>
            <div className="d-flex gap-3 small">
              <a href="#" className="text-muted text-decoration-none">Privacy Policy</a>
              <a href="#" className="text-muted text-decoration-none">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;