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
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-4" style={{ fontFamily: "'Inter', 'Poppins', sans-serif" }}>
      <div className="card shadow-sm border-0 rounded-4 w-100" style={{ maxWidth: '450px' }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <div className="d-flex justify-content-center mb-3">
              <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                <i className="bi bi-person-plus fs-4" style={{ color: '#4F46E5' }}></i>
              </div>
            </div>
            <h3 className="fw-bolder mb-1" style={{ color: '#0f172a' }}>Create an account</h3>
            <p className="text-muted small">Join us and start your journey today.</p>
          </div>

          {/* Role selector */}
          <div className="mb-4">
            <label className="form-label small fw-bold text-muted mb-2">I want to</label>
            <div className="d-flex bg-light p-1 rounded-pill w-100 text-center border">
              <div 
                className={`flex-grow-1 py-2 rounded-pill fw-bold small ${formData.role === 'client' ? 'bg-white shadow-sm' : 'text-muted'}`} 
                style={{ cursor: 'pointer', transition: 'all 0.3s ease', color: formData.role === 'client' ? '#4F46E5' : 'inherit' }}
                onClick={() => setFormData({...formData, role: 'client'})}>
                Hire talent
              </div>
              <div 
                className={`flex-grow-1 py-2 rounded-pill fw-bold small ${formData.role === 'freelancer' ? 'bg-white shadow-sm' : 'text-muted'}`} 
                style={{ cursor: 'pointer', transition: 'all 0.3s ease', color: formData.role === 'freelancer' ? '#4F46E5' : 'inherit' }}
                onClick={() => setFormData({...formData, role: 'freelancer'})}>
                Find work
              </div>
            </div>
          </div>
          
          {/* Full name */}
          <div className="mb-3">
            <label className="form-label small fw-bold text-muted mb-1">Full name</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-0 rounded-start-4 ps-3 pe-2 text-muted">
                <i className="bi bi-person"></i>
              </span>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-control form-control-lg rounded-end-4 bg-light border-0 shadow-none" style={{ fontSize: '0.95rem' }} placeholder="Your full name" />
            </div>
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label small fw-bold text-muted mb-1">Email address</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-0 rounded-start-4 ps-3 pe-2 text-muted">
                <i className="bi bi-envelope"></i>
              </span>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control form-control-lg rounded-end-4 bg-light border-0 shadow-none" style={{ fontSize: '0.95rem' }} placeholder="you@example.com" />
            </div>
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="form-label small fw-bold text-muted mb-1">Password</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-0 rounded-start-4 ps-3 pe-2 text-muted">
                <i className="bi bi-lock"></i>
              </span>
              <input type="password" name="password" value={formData.password} onChange={handleChange} className="form-control form-control-lg rounded-end-4 bg-light border-0 shadow-none" style={{ fontSize: '0.95rem' }} placeholder="Min. 8 characters" />
            </div>
          </div>

          {/* Submit */}
          <button type="button" className="btn w-100 rounded-pill fw-bold text-white mb-3 py-2 shadow-sm" style={{ backgroundColor: '#4F46E5', border: 'none' }} onClick={handleSignup}>
            Create account
          </button>

          {/* Signin Link */}
          <p className="text-center mb-0 small text-muted">
            Already have an account? <Link to="/signin" className="text-decoration-none fw-bold" style={{ color: '#4F46E5' }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;