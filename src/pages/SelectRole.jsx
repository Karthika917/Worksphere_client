import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { updateRoleApi } from '../services/allApi'

const SelectRole = () => {
  const [selectedRole, setSelectedRole] = useState(null)
  const navigate = useNavigate()

  const handleContinue = async () => {
    if (!selectedRole) return

    const token = sessionStorage.getItem('token')
    const response = await updateRoleApi({ role: selectedRole }, token)

    if (response.status === 200) {
      sessionStorage.setItem('role', selectedRole)
      toast.success('Welcome aboard!')
      navigate('/')
    } else {
      toast.error('Something went wrong. Try again.')
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div style={{ maxWidth: '480px', width: '100%' }} className="px-3">
        <h4 className="fw-semibold mb-1">How will you use this platform?</h4>
        <p className="text-muted mb-4" style={{ fontSize: '14px' }}>
          Pick a role to continue. You can't change this later.
        </p>

        <div className="d-flex gap-3 mb-3">
          {['client', 'freelancer'].map((role) => (
            <div
              key={role}
              onClick={() => setSelectedRole(role)}
              className="p-4 rounded-3 text-center w-50"
              style={{
                cursor: 'pointer',
                border: selectedRole === role
                  ? '2px solid #1D9E75'
                  : '1.5px solid #dee2e6',
                background: selectedRole === role ? '#E1F5EE' : '#fff',
                transition: '0.15s'
              }}
            >
              <i
                className={`bi ${role === 'client' ? 'bi-briefcase' : 'bi-tools'}`}
                style={{ fontSize: '2rem', color: selectedRole === role ? '#0F6E56' : '#888' }}
              ></i>
              <p className="fw-500 mt-2 mb-1 text-capitalize">{role}</p>
              <p className="text-muted mb-0" style={{ fontSize: '13px' }}>
                {role === 'client'
                  ? 'I want to hire freelancers and get work done.'
                  : 'I want to offer my skills and find projects.'}
              </p>
            </div>
          ))}
        </div>

        <button
          className="btn w-100 text-white"
          style={{ background: '#1D9E75' }}
          disabled={!selectedRole}
          onClick={handleContinue}
        >
          Continue
        </button>
      </div>
    </div>
  )
}

export default SelectRole