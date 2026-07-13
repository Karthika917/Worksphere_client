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
          <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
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
      <section className="py-5 bg-light" id="home">
        <div className="container py-5 mt-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 text-center text-lg-start">
              <h1 className="display-4 fw-bold lh-sm mb-4 text-dark">
                Hire Skilled Freelancers or <span className="text-primary">Get Hired Faster</span>
              </h1>
              <p className="lead text-secondary mb-4 fs-5">
              A skill-based marketplace for building real projects with verified talent.
              </p>
              <div className="d-flex gap-3 justify-content-center justify-content-lg-start mt-4">
                <button className="btn btn-primary btn-lg px-5 py-3 rounded-pill fw-semibold shadow-sm">Get Started</button>
                <button className="btn btn-outline-dark btn-lg px-5 py-3 rounded-pill fw-semibold">Browse Projects</button>
              </div>
              
            </div>
           
          </div>
        </div>
      </section>

      {/* 3. STATS SECTION */}
      <section className="py-5 bg-white border-bottom">
        <div className="container py-4">
          <div className="row g-4 text-center justify-content-center">
            <div className="col-12 col-md-4">
              <div className="card h-100 border-0 bg-transparent">
                <div className="card-body">
                  <h2 className="display-6 fw-bold text-dark mb-2">1000+</h2>
                  <p className="text-muted fw-medium mb-0">Projects Completed</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4">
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
          <div className="row g-4">
            <div className="col-md-4">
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
            <div className="col-md-4">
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
            <div className="col-md-4">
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
          <div className="row g-4">
            <div className="col-md-4">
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
            
            <div className="col-md-4">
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
            
            <div className="col-md-4">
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
          <div className="row g-4">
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
            <div className="col-md-6 col-lg-4 d-none d-lg-block">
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
