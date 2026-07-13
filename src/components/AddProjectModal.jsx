import React, { useState } from "react"

function AddProjectModal({ show, onClose, onCreate, loading }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    skills: []
  })

  if (!show) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const addSkill = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      e.preventDefault()
      const newSkill = e.target.value.trim()

      if (!formData.skills.includes(newSkill)) {
        setFormData({ ...formData, skills: [...formData.skills, newSkill] })
      }
      e.target.value = ""
    }
  }

  const removeSkill = (skill) => {
    setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) })
  }

  const handleSubmit = () => {
    if (!formData.title.trim()) return alert("Title required")

    onCreate(formData)
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h4>Add Project</h4>

        <input name="title" placeholder="Project Title" className="form-control mb-2" onChange={handleChange} />

        <textarea name="description" placeholder="Description" className="form-control mb-2" onChange={handleChange}/>

        <input placeholder="Add skill + Enter" className="form-control mb-2" onKeyDown={addSkill} />

        <div className="d-flex flex-wrap gap-2 mb-3">
          {formData.skills.map((skill, idx) => (
            <span key={idx} className="badge bg-secondary">
              {skill}
              <button
                onClick={() => removeSkill(skill)}
                className="btn-close btn-close-white ms-2" />
            </span>
          ))}
        </div>

        <div className="d-flex justify-content-end gap-2">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>

          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? "Creating..." : "Create"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddProjectModal