import React from 'react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { signUpApi } from '../services/allApi';
import { useNavigate } from 'react-router-dom';

function SignUp(){

  const navigate = useNavigate()

  const [formData,setFormData] = useState({
    name:'',email:'',password:'',role:'client'
  })

  const handleChange=(e)=>{
    setFormData({
      ...formData,
      [e.target.name] : e.target.value
    })
  }

  const handleSignup = async()=>{
    const {name,email,password,role} = formData
    if(!name || !email || !password || !role){
      toast.warning("Enter valid inputs!")
    }
    else{
      const response = await signUpApi(formData) 
      if(response.status===200){
         toast.success("Signup successfull")
         setFormData({name:"",email:"",password:"",role:"client"})
         navigate('/signin')
      }
    }
  }

  
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-4">
      <div className="signup-card shadow-lg w-75 ">
        <div className="row g-0">

          {/* Left panel */}
          <div className="col-md-5 signup-left d-none d-md-flex flex-column justify-content-between p-5">
            <div className="deco-ring-1" />
            <div className="deco-ring-2" />

            <div className="position-relative z-1">
              <span className="brand-name">Work<span>Sphere</span></span>
            </div>

            <div className="position-relative z-1">
              <p className="left-tag mb-2">The pro marketplace</p>
              <h2 className="left-heading mb-3">
                Where talent<br />meets <em>opportunity.</em>
              </h2>
              <p className="left-body-text mb-0">
                Post projects, place bids, and collaborate in real-time.
                Built for the way professionals actually work.
              </p>
            </div>

            <div className="position-relative d-flex gap-4 z-1">
              {[
                { n: '2.4', unit: 'k', l: 'Freelancers' },
                { n: '840', unit: '+', l: 'Projects done' },
                { n: '98', unit: '%', l: 'Satisfaction' },
              ].map(({ n, unit, l }) => (
                <div key={l}>
                  <div className="stat-number">{n}<span>{unit}</span></div>
                  <div className="stat-label">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel */}
          <div className="col-md-7 bg-white p-5 d-flex flex-column justify-content-center">

            <div className="mb-4">
              <h3 className="signup-form-title mb-1">Create your account</h3>
              <p className="signup-form-subtitle mb-0">
                Start your journey — it takes less than a minute
              </p>
            </div>

            {/* Role selector */}
            <p className="form-section-label mb-2">I want to</p>
            <div className="row g-2 mb-4">
              <div className="col-6">
                <button type="button" className={`role-btn ${formData.role==="client"? "active": ""}`} 
                 onClick={()=>setFormData({...formData,role:"client"})}>
                  <div className="role-icon-box">
                    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <rect x="2" y="7" width="20" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
                    </svg>
                  </div>
                  <div>
                    <span className="role-label-text">Hire talent</span>
                    <span className="role-sub-text">Post projects</span>
                  </div>
                </button>
              </div>
              <div className="col-6">
                <button type="button" className={`role-btn ${formData.role==="freelancer"? "active" : ""}`}
                  onClick={()=>setFormData({...formData,role:"freelancer"})} >
                  <div className="role-icon-box">
                    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <rect x="2" y="3" width="20" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8M12 17v4" />
                    </svg>
                  </div>
                  <div>
                    <span className="role-label-text">Find work</span>
                    <span className="role-sub-text">Browse & bid</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Full name */}
            <div className="mb-3">
              <label className="field-label">Full name</label>
              <div className="input-wrap">
                <span className="input-icon">
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <input type="text" name='name' value={formData.name} onChange={handleChange} placeholder="Your full name" />
              </div>
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="field-label">Email address</label>
              <div className="input-wrap">
                <span className="input-icon">
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <input type="email" name='email' value={formData.email} onChange={handleChange} placeholder="you@example.com" />
              </div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="field-label">Password</label>
              <div className="input-wrap">
                <span className="input-icon">
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <rect x="3" y="11" width="18" height="11" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                </span>
                <input type="password" name='password' value={formData.password} onChange={handleChange} placeholder="Min. 8 characters" />
                <button type="button" className="toggle-btn" aria-label="Show password">
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z" />
                    <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
              <p className="hint-text">Use letters, numbers, and symbols for a strong password</p>
            </div>

            {/* Submit */}
            <button type="button" className="submit-btn" onClick={handleSignup}>
              Create account →
            </button>

            {/* Sign in link */}
            <p className="text-center mt-4 mb-0 signin-link">
              Already have an account?{' '}
              <Link to="/signin">Sign in</Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;