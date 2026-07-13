import React, { useState, useEffect } from 'react'
import Profile from '../pages/shared/Profile'


function EditProfileModal({ show, onClose, profile, onSave, loading }) {

    const [formData, setFormData] = useState(profile)

    useEffect(() => {
        setFormData(profile)
    }, [profile])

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
                setFormData({
                    ...formData, skills: [...formData.skills, newSkill]
                })
            }
            e.target.value = ""
        }
    }
    const removeSkill = (skill) => {
        setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) })
    }

    const handleSubmit = () => {

    // Name validation
    if (!formData.name || formData.name.trim().length < 3) {
        alert("Name must be at least 3 characters")
        return
    }

    // Tagline validation
    if (formData.tagline && formData.tagline.length > 60) {
        alert("Tagline too long (max 60 chars)")
        return
    }

    // Bio validation
    if (formData.bio && formData.bio.length > 300) {
        alert("Bio too long (max 300 chars)")
        return
    }

    // Freelancer validation
    if (profile.role === "freelancer") {
        if (!formData.hourlyRate || formData.hourlyRate <= 0) {
            alert("Hourly rate must be greater than 0")
            return
        }
    }

    // Client validation
    if (profile.role === "client") {
        if (!formData.companyName || formData.companyName.trim() === "") {
            alert("Company name is required")
            return
        }
    }

    // Skills validation
    if (profile.role === "freelancer" && formData.skills.length === 0) {
        alert("Add at least one skill")
        return
    }

    onSave(formData)
}

    const handleImage = (e) => {
        const file = e.target.files[0]

        if (!file) return

        setFormData({
            ...formData,
            avatar: file
        })
    }

    return (
        <>
            <div className='modal-overlay'>
                <div className='modal-box'>
                    <h4 className='mb-3'>Edit Profile</h4>

                    <label style={{ cursor: "pointer" }}>
                        <img
                            className="mb-2"
                            src={
                                formData?.avatar instanceof File
                                    ? URL.createObjectURL(formData.avatar)
                                    : formData?.avatar || "https://placehold.co/100"
                            }
                            alt="Profile"
                            style={{
                                width: "90px",
                                height: "90px",
                                borderRadius: "50%",
                                objectFit: "cover",
                                border: "2px solid #ddd"
                            }}
                        />

                        <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={handleImage}
                        />
                    </label>

                    <input type="text" name='name' value={formData?.name} onChange={handleChange} placeholder='Name' className='form-control mb-2' />
                    <input type="text" name='tagline' value={formData?.tagline || ""} onChange={handleChange} placeholder='Tagline' className='form-control mb-2' />
                    <input type="text" name='location' value={formData?.location || ""} onChange={handleChange} placeholder='Location' className='form-control mb-2' />
                    <textarea type="text" name='bio' value={formData?.bio || ""} onChange={handleChange} placeholder='Bio' className='form-control mb-2' />


                    {/* Role based fields */}
                    {profile.role === "freelancer" && (
                        <>
                            <input type="text" name='hourlyRate' value={formData?.hourlyRate} onChange={handleChange} placeholder='Hourly Rate' className='form-control mb-2' />

                        </>
                    )}

                    {profile.role === "client" && (
                        <input type="text" name='companyName' value={formData?.companyName} onChange={handleChange} placeholder='Company Name' className='form-control mb-2' />
                    )}

                    {profile.role === "freelancer" && (
                        <>
                            <input type="text" placeholder='Type Skill and press Enter' onKeyDown={addSkill} className='form-control mb-2' />
                            <div className='d-flex flex-wrap gap-2' >
                                {formData?.skills?.map((skill, idx) => (
                                    <span key={idx} className="badge bg-secondary">
                                        {skill}
                                        <button onClick={() => removeSkill(skill)} className='btn-close btn-close-white ms-2'></button>
                                    </span>
                                ))}


                            </div>
                        </>
                    )}

                    <div className="d-flex justify-content-end gap-2">
                        <button className="btn btn-secondary" onClick={onClose} >
                            Cancel
                        </button>

                        <button
                            className="btn btn-primary" onClick={handleSubmit} disabled={loading}

                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EditProfileModal
