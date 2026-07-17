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
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-4">
      <div className="signin-card shadow-lg w-100">
        <div className="row g-0">

          {/* Left panel */}
          <div className="col-md-5 signin-left d-none d-md-flex flex-column justify-content-between p-5">
            <div className="deco-ring-1" />
            <div className="deco-ring-2" />

            <div className="position-relative z-1">
              <span className="brand-name">Work<span>Sphere</span></span>
            </div>

            <div className="position-relative z-1">
              <p className="left-tag mb-2">Welcome back</p>
              <h2 className="left-heading mb-3">
                Your work.<br />Your <em>dashboard.</em>
              </h2>
              <p className="left-body-text mb-0">
                Pick up right where you left off. Your projects,
                bids, and messages are all waiting for you.
              </p>
            </div>

            <div className="position-relative z-1">
              <div className="trust-badge">
                <div className="trust-icon">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <p className="trust-title">Secure platform</p>
                  <p className="trust-sub">Your data is always protected</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div className="col-md-7 bg-white p-5 d-flex flex-column justify-content-center">

            <div className="mb-5">
              <h3 className="signin-form-title mb-1">Sign in</h3>
              <p className="signin-form-subtitle mb-0">Access your dashboard</p>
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
                <input type="email" name='email' value={user.email} onChange={handleChange} placeholder="you@example.com" />
              </div>
            </div>

            {/* Password */}
            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <label className="field-label mb-0">Password</label>
                <Link to="#" className="forgot-link">Forgot password?</Link>
              </div>
              <div className="input-wrap">
                <span className="input-icon">
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <rect x="3" y="11" width="18" height="11" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                </span>
                <input type={showPassword ? 'text' : 'password'} value={user.password} onChange={handleChange} name='password' placeholder="••••••••" />
                <button
                  type="button"
                  className="toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? (
                    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z" />
                      <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="mb-4 d-flex align-items-center gap-2">
              <input type="checkbox" className="remember-check" id="rememberMe" />
              <label className="remember-label" htmlFor="rememberMe">
                Remember me for 30 days
              </label>
            </div>

            {/* Submit */}
            <button type="button" className="submit-btn" onClick={handleSignin}>
              Sign in →
            </button>

            {/* Divider */}
            <div className="d-flex align-items-center gap-2 my-3">
              <hr className="flex-grow-1 m-0" />
              <span className="text-muted" style={{ fontSize: '13px' }}>or</span>
              <hr className="flex-grow-1 m-0" />
            </div>

            {/* Google signin */}
            <div className="d-flex justify-content-center">
              <GoogleLogin
                onSuccess={handleGoogleLogin}
                onError={() => toast.error("Google signin failed")}
              />
            </div>

            {/* Sign up link */}
            <p className="text-center mt-4 mb-0 signup-link">
              Don't have an account?{' '}
              <Link to="/signup">Create one</Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;