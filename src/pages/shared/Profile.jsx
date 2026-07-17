import React from 'react'
import ReviewCard from '../../components/shared/ReviewCard'
import ProjectCard from '../../components/shared/ProjectCard'
import { getProfileApi, updateProfileApi, getProjectsApi, createProjectApi, deleteProjectApi, getFreelancerReviewsApi } from '../../services/allApi'
import { useState, useEffect } from 'react'
import EditProfileModal from '../../components/EditProfileModal'
import AddProjectModal from '../../components/AddProjectModal'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar'

const Profile = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    bio: "",
    tagline: "",
    location: "",
    skills: [],
    avatar: "",
    hourlyRate: "",
    companyName: ""
  })

  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [projects, setProjects] = useState([])
  const [showProjectModal, setShowProjectModal] = useState(false)
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    getProfile()
    getProjects()
  }, [])

  useEffect(() => {
    if (profile._id && profile.role === 'freelancer') {
      getReviews(profile._id)
    }
  }, [profile._id])

  const getProfile = async () => {
    try {
      const res = await getProfileApi()
      setProfile(res.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const getProjects = async () => {
    try {
      const res = await getProjectsApi()
      setProjects(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  const getReviews = async (freelancerId) => {
    try {
      const res = await getFreelancerReviewsApi(freelancerId)
      setReviews(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  const handleCreateProject = async (data) => {
    try {
      const res = await createProjectApi(data)
      setProjects([res.data])
      setShowProjectModal(false)
      toast.success("Project added")
    } catch (err) {
      console.log(err)
    }
  }

  const handleDelete = async (id) => {
    try {
      const confirmDelete = window.confirm("Delete this project?")
      if (!confirmDelete) return
      await deleteProjectApi(id)
      setProjects(prev => prev.filter(p => p._id !== id))
      toast.success("Project deleted")
    } catch (err) {
      console.log(err)
      toast.error("Delete failed")
    }
  }

  const handleUpdate = async (data) => {
    try {
      setSaving(true)
      const formData = new FormData()
      Object.keys(data).forEach((key) => {
        const value = data[key]
        if (key === "avatar") {
          if (typeof value === 'object' && value !== null && value.name) {
            formData.append("avatar", value)
          }
        } else if (Array.isArray(value)) {
          formData.append(key, JSON.stringify(value))
        } else if (value !== undefined && value !== null) {
          formData.append(key, value)
        }
      })
      const res = await updateProfileApi(formData)
      setProfile(res.data)
      setShowModal(false)
      toast.success("Profile updated successfully")
    } catch (err) {
      console.log(err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className='text-center mt-5'>Loading Profile...</div>

  return (
    <>
      <Navbar />
      <div className="container py-5">
        {/* Profile Header */}
        <div className="card shadow-sm border-0 mb-4 overflow-hidden">
          <div className="bg-primary" style={{ height: '120px' }}></div>
          <div className="card-body position-relative px-4 pb-4">
            <div className="position-absolute" style={{ top: '-50px' }}>
              <img
                src={profile.avatar || "https://via.placeholder.com/100"}
                alt="Profile"
                className="rounded-circle border border-4 border-white shadow-sm"
                style={{ width: '100px', height: '100px', objectFit: 'cover' }}
              />
            </div>
            <div className="mt-5 d-flex flex-column flex-md-row justify-content-between align-items-md-start">
              <div className="mb-3 mb-md-0">
                <h3 className="fw-bold mb-0">{profile.name}</h3>
                <p className="text-muted mb-1">{profile.tagline || "Add a professional tagline"}</p>
                {profile.role === "client" && (
                  <p className="text-primary fw-semibold mb-1">
                    {profile.companyName || "Add your company name"}
                  </p>
                )}
                <p className="small text-secondary">{profile.location} • {profile.role}</p>
              </div>

              {/* Role-based action buttons */}
              <div className="d-flex flex-wrap gap-2">
                <button
                  className="btn btn-light rounded-pill px-4 border"
                  onClick={() => setShowModal(true)}
                >
                  Edit Profile
                </button>
                {profile.role === 'freelancer' && (
                  <Link to="/browse-projects" className="btn btn-primary rounded-pill px-4">
                    Find Work
                  </Link>
                )}
                {profile.role === 'client' && (
                  <Link to="/post-project" className="btn btn-primary rounded-pill px-4">
                    Post a Project
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* Left Column */}
          <div className="col-lg-8">
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">About Me</h5>
                <p className="text-muted">{profile.bio || "No bio added yet"}</p>
              </div>
            </div>

            {profile.role === 'freelancer' && (
              <div className="card shadow-sm border-0 mb-4">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">Portfolio Projects</h5>
                  <button
                    className="btn btn-sm btn-primary mb-2"
                    onClick={() => setShowProjectModal(true)}
                  >
                    + Add Project
                  </button>
                  <div className="row g-3">
                    {projects.length > 0 ? (
                      projects.map((project, index) => (
                        <div className="col-md-6" key={index}>
                          <ProjectCard
                            title={project.title}
                            description={project.description}
                            skills={project.skills}
                            projectId={project._id}
                            onDelete={handleDelete}
                          />
                        </div>
                      ))
                    ) : (
                      <p className="text-muted">No projects added yet</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {profile.role === 'freelancer' && (
              <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">Reviews</h5>
                  {reviews.length > 0 ? (
                    reviews.map((review) => (
                      <ReviewCard
                        key={review._id}
                        reviewerName={review.client?.name}
                        rating={review.rating}
                        comment={review.comment}
                      />
                    ))
                  ) : (
                    <p className="text-muted">No reviews yet</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="col-lg-4">
            {profile.role === "freelancer" && (
              <div className="card shadow-sm border-0 mb-4">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">Skills</h5>
                  {profile.skills?.length > 0 ? (
                    <div className="d-flex flex-wrap gap-2">
                      {profile.skills.map((skill, index) => (
                        <span key={index} className="badge bg-light text-dark border">
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted">No skills added</p>
                  )}
                </div>
              </div>
            )}

            {profile.role === "freelancer" && (
              <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">Stats</h5>
                  <ul className="list-group list-group-flush text-muted">
                    <li className="list-group-item px-0 d-flex justify-content-between align-items-center bg-transparent">
                      Hourly Rate
                      <span className="fw-bold text-dark">${profile.hourlyRate}</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <EditProfileModal
        show={showModal}
        onClose={() => setShowModal(false)}
        profile={profile}
        onSave={handleUpdate}
        loading={saving}
      />
      <AddProjectModal
        show={showProjectModal}
        onClose={() => setShowProjectModal(false)}
        onCreate={handleCreateProject}
      />
    </>
  )
}

export default Profile