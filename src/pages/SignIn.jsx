import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { googleSigninApi, signInApi } from '../services/allApi';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from 'jwt-decode'


function SignIn(){
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate()

  const [user,setUser] = useState({
    email:"",password:""
  })

  const handleChange=(e)=>{
     setUser({
      ...user,
      [e.target.name]:e.target.value
     })
  }

  const handleSignin = async () => {
    try {
        const { email, password } = user
        if (!email || !password) {
            return toast.warning("Enter valid inputs")
        }
        const response = await signInApi(user)
        console.log(response)
        if (response.status === 200) {
            const { token, role, user: loggedInUser, userId } = response.data
            sessionStorage.setItem("token", token)
            sessionStorage.setItem("name", loggedInUser)
            sessionStorage.setItem("role", role)
            sessionStorage.setItem("userId", userId) 
            toast.success("Login successful")
            setUser({ email: "", password: "" })

            if (role === 'client') {
                navigate('/client-dashboard')
            } else if (role === 'freelancer') {
                navigate('/freelancer-dashboard')
            }
        }
    } catch (err) {
        console.log(err)
        toast.error("Login failed")
    }
}

  const handleGoogleLogin=async(credential)=>{
    const decode_value = jwtDecode(credential?.credential)
    const data = {name:decode_value.given_name, email:decode_value.email, avatar:decode_value.picture}
    const response = await googleSigninApi(data)
    if(response.status===200){
      toast.success("Signin successfull")
      sessionStorage.setItem("token", response?.data.token)
      sessionStorage.setItem("name", response?.data.user)
      sessionStorage.setItem("avatar", response?.data.avatar)
      sessionStorage.setItem("role", response?.data.role)
      sessionStorage.setItem("userId", response?.data.userId)  
      if(response?.data.isNewUser){
        navigate('/select-role')
      } else {
        if(response?.data.role === 'client'){
          navigate('/client-dashboard')
        } else if(response?.data.role === 'freelancer'){
          navigate('/freelancer-dashboard')
        } 
      }
    } else {
      toast.error("Google signin failed")
    }
  }


  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-4" style={{ fontFamily: "'Inter', 'Poppins', sans-serif" }}>
      <div className="card shadow-sm border-0 rounded-4 w-100" style={{ maxWidth: '450px' }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <div className="d-flex justify-content-center mb-3">
              <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                <i className="bi bi-globe-americas fs-4" style={{ color: '#4F46E5' }}></i>
              </div>
            </div>
            <h3 className="fw-bolder mb-1" style={{ color: '#0f172a' }}>Welcome back</h3>
            <p className="text-muted small">Please enter your details to sign in.</p>
          </div>
          
          {/* Email */}
          <div className="mb-3">
            <label className="form-label small fw-bold text-muted mb-1">Email address</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-0 rounded-start-4 ps-3 pe-2 text-muted">
                <i className="bi bi-envelope"></i>
              </span>
              <input type="email" name="email" value={user.email} onChange={handleChange} className="form-control form-control-lg rounded-end-4 bg-light border-0 shadow-none" style={{ fontSize: '0.95rem' }} placeholder="you@example.com" />
            </div>
          </div>

          {/* Password */}
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <label className="form-label small fw-bold text-muted mb-0">Password</label>
              <Link to="#" className="text-decoration-none small fw-bold" style={{ color: '#4F46E5' }}>Forgot password?</Link>
            </div>
            <div className="input-group">
              <span className="input-group-text bg-light border-0 rounded-start-4 ps-3 pe-2 text-muted">
                <i className="bi bi-lock"></i>
              </span>
              <input type={showPassword ? 'text' : 'password'} name="password" value={user.password} onChange={handleChange} className="form-control form-control-lg bg-light border-0 shadow-none" style={{ fontSize: '0.95rem' }} placeholder="••••••••" />
              <button type="button" className="btn bg-light border-0 rounded-end-4 text-muted pe-3" onClick={() => setShowPassword(!showPassword)}>
                <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
              </button>
            </div>
          </div>

          {/* Submit */}
          <button type="button" className="btn w-100 rounded-pill fw-bold text-white mb-3 py-2 shadow-sm" style={{ backgroundColor: '#4F46E5', border: 'none' }} onClick={handleSignin}>
            Sign in
          </button>

          {/* Demo Button */}
          <button type="button" className="btn btn-light border w-100 rounded-pill fw-bold text-dark mb-4 py-2 shadow-sm" style={{ transition: 'all 0.2s' }}>
            <i className="bi bi-person-badge me-2"></i>Continue as Demo User
          </button>

          {/* Divider */}
          <div className="d-flex align-items-center gap-2 mb-4">
            <hr className="flex-grow-1 m-0" style={{ borderColor: '#e2e8f0' }} />
            <span className="text-muted small fw-medium">or continue with</span>
            <hr className="flex-grow-1 m-0" style={{ borderColor: '#e2e8f0' }} />
          </div>

          {/* Google Signin */}
          <div className="d-flex justify-content-center mb-4">
            <GoogleLogin onSuccess={handleGoogleLogin} onError={() => toast.error("Google signin failed")} />
          </div>

          {/* Signup Link */}
          <p className="text-center mb-0 small text-muted">
            Don't have an account? <Link to="/signup" className="text-decoration-none fw-bold" style={{ color: '#4F46E5' }}>Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;