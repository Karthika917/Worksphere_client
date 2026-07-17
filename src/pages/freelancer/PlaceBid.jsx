import React, { useEffect,useState } from 'react';
import { getjobPostByIdApi, createBidApi } from '../../services/allApi';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import FreelancerSidebar from '../../components/FreelancerSidebar';

const PlaceBid = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const [job, setJob] = useState(null)
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const fetchJob = async () => {
    try {
      const res = await getjobPostByIdApi(id)
      console.log(res)
      if(res.status===200){
         setJob(res.data)
    
      }
      
    }
    catch (err) {
      console.error("Failed to fetch job:", err);
    }
    finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    fetchJob()
  }, [id])

  const handleSubmit = async () => {
    if (!amount) return toast.error('Bid amount is required')
    try {
      setSubmitting(true)
      const res = await createBidApi(id, { amount: Number(amount), message })
      console.log(res)
      if (res.status === 201) {
        toast.success('Proposal submitted successfully!')
        navigate('/my-bids')
      } else {
        toast.error(res.data?.message || 'Something went wrong')
      }
    } catch (err) {
      console.error(err)
      toast.error('Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
  if (!job) return <p className="text-center py-5 text-muted">Project not found.</p>

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f7ff' }}>
      <FreelancerSidebar />
      <div className="flex-grow-1 overflow-auto pb-5 pb-md-0">
         <div className="container py-4 py-md-5 px-3" style={{ maxWidth: '800px' }}>
      <div className="mb-4 text-center">
        <h2 className="fw-bold mb-2">Submit a Proposal</h2>
        <p className="text-muted">You are bidding on: <span className="fw-bold text-dark">{job.title}</span></p>
      </div>

      <div className="card shadow-sm border-0 mb-4 rounded-4" style={{ backgroundColor: '#f8faff' }}>
        <div className="card-body p-3 p-md-4 d-flex justify-content-between align-items-center border border-primary border-opacity-25 rounded-4 flex-wrap gap-2">
          <div>
            <h6 className="fw-bold mb-1">Client's Budget Range</h6>
            <p className="text-muted small mb-0">{job.projectType === 'hourly' ? 'Hourly Rate Project' : 'Fixed Price Project'}</p>
          </div>
          <p className="text-primary fw-bold mb-0 fs-4">
            {job.budgetMax ? `$${job.budgetMin} - $${job.budgetMax}` : `$${job.budgetMin}`}
          </p>
        </div>
      </div>

      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-3 p-md-5">
          <form>
            <div className="mb-5 border-bottom pb-4">
              <h5 className="fw-bold mb-3">Terms</h5>
              <label className="form-label fw-bold">Your Proposed Bid ($)</label>
              <div className="input-group mb-2 w-100" style={{ maxWidth: '300px' }}>
                <span className="input-group-text bg-light border-0 fw-bold">$</span>
                <input
                  type="number"
                  className="form-control bg-light border-0"
                  placeholder="e.g. 4000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              <small className="text-muted d-block">Includes a 10% platform fee. You will receive 90% of the bid amount.</small>
            </div>

            <div className="mb-4">
              <h5 className="fw-bold mb-3">Cover Letter</h5>
              <label className="form-label text-muted">Why are you the best fit for this project?</label>
              <textarea
                className="form-control bg-light border-0"
                rows="8"
                placeholder="Introduce yourself, explain why you're a good fit, and outline your approach to the project..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold">Attachments (Optional)</label>
              <div className="border border-2 border-dashed rounded-3 p-4 text-center bg-light cursor-pointer">
                <i className="bi bi-cloud-arrow-up fs-2 text-primary mb-2"></i>
                <p className="mb-0 text-muted">Drag and drop files here, or <span className="text-primary fw-bold">browse</span></p>
              </div>
            </div>

            <div className="d-grid mt-5">
              <button
                type="button"
                className="btn btn-primary rounded-pill fw-bold shadow-sm py-2"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Submit Proposal'}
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
export default PlaceBid;
