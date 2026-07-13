import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createJobPostApi } from '../../services/allApi'
import { toast } from 'react-toastify'
import ClientSidebar from '../../components/ClientSidebar'

const PostProject = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [budget, setBudget] = useState('')
  const [budgetMax, setBudgetMax] = useState('')
  const [timeline, setTimeline] = useState('')
  const [projectType, setProjectType] = useState('fixed')
  const [skills, setSkills] = useState([])
  const [skillInput, setSkillInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSkillKeyDown = (e) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault()
      if (!skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()])
      }
      setSkillInput('')
    }
  }

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index))
  }

  const handleSubmit = async () => {
    setError('')
    if (!title || !description || !budget) {
      return setError('Title, description and budget are required')
    }
    try {
      setLoading(true)
      const res = await createJobPostApi({ title, description, budgetMin: Number(budget),budgetMax: budgetMax ? Number(budgetMax) : null, skills, timeline, projectType })
      if (res.status === 200) {
        toast.success("Project added successfully!")
        navigate('/my-projects')
        
      } else {
        setError(res.data?.message || 'Something went wrong')
      }
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f7ff' }}>
      <ClientSidebar />
      <div className="flex-grow-1 overflow-auto">
        <div className="container py-5" style={{ maxWidth: '800px' }}>
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-2">Post a New Project</h2>
            <p className="text-muted">Fill out the details below to attract the best talent.</p>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <form>
            <div className="mb-4">
              <label className="form-label fw-bold">Project Title</label>
              <input
                type="text"
                className="form-control form-control-lg bg-light border-0"
                placeholder="e.g. Build a React Dashboard"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold">Description</label>
              <textarea
                className="form-control bg-light border-0"
                rows="5"
                placeholder="Describe the project requirements, scope, and deliverables..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="row mb-4 g-4">
              <div className="col-md-6">
                <label className="form-label fw-bold">Budget ($)</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0 border-end-0 fw-bold">$</span>
                  <input
                    type="number"
                    className="form-control form-control-lg bg-light border-0 border-start-0 ps-0"
                    placeholder="e.g. 500"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">Budget Max ($) <span className="text-muted fw-normal">(optional)</span></label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0 border-end-0 fw-bold">$</span>
                  <input
                    type="number"
                    className="form-control form-control-lg bg-light border-0 border-start-0 ps-0"
                    placeholder="e.g. 1000"
                    value={budgetMax}
                    onChange={(e) => setBudgetMax(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">Project Timeline</label>
                <select
                  className="form-select form-select-lg bg-light border-0"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                >
                  <option value="">Select duration</option>
                  <option>Less than 1 month</option>
                  <option>1 to 3 months</option>
                  <option>3 to 6 months</option>
                  <option>More than 6 months</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">Project Type</label>
                <select
                  className="form-select form-select-lg bg-light border-0"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                >
                  <option value="fixed">Fixed</option>
                  <option value="hourly">Hourly</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold">Skills Required</label>
              <input
                type="text"
                className="form-control form-control-lg bg-light border-0 mb-3"
                placeholder="Press enter to add tags (e.g. React, Node.js)"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleSkillKeyDown}
              />
              <div className="d-flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <span key={i} className="badge bg-primary bg-opacity-10 text-primary border border-primary rounded-pill px-3 py-2 d-flex align-items-center">
                    {skill}
                    <i
                      className="bi bi-x ms-2"
                      style={{ cursor: 'pointer', fontSize: '1rem' }}
                      onClick={() => removeSkill(i)}
                    ></i>
                  </span>
                ))}
              </div>
            </div>

            <div className="d-grid mt-5">
              <button
                type="button"
                className="btn btn-primary btn-lg rounded-pill fw-bold shadow-sm"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? 'Posting...' : 'Post Project Now'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
      </div>
    </div>
  )
}

export default PostProject