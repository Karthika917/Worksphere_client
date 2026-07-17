import base_url from "./base_url";
import commonApi from "./commonApi";

//signUp Api
export const signUpApi = async(data)=>{
   return await commonApi(`${base_url}/signup`,'POST',data,'')
}

//signIn Api
export const signInApi = async(data)=>{
    return await commonApi(`${base_url}/signin`,'POST',data,'')
}

//googleSignin Api
export const googleSigninApi = async(data)=>{
    return await commonApi(`${base_url}/google-login`,'POST',data,'')
}

//updateRole Api
export const updateRoleApi = async (data) => {
const header={
        "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
  return await commonApi(`${base_url}/update-role`, 'PATCH', data, header)
}

//getProfile Api
export const getProfileApi = async()=>{
    const header={
         "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/get-profile`,'GET',{},header)
}

//update Profile Api
export const updateProfileApi = async(data)=>{
    const header={
         "Authorization":`Token ${sessionStorage.getItem('token')}`
         
    }
    return await commonApi(`${base_url}/update-profile`,'PUT',data,header)
}

// create portfolio project api
export const createProjectApi = async(data)=>{
    const header={
         "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/create`,'POST',data,header)
}

//get portfolio projects API
export const getProjectsApi = async()=>{
    const header={
         "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/get-projects`,'GET',{},header)
}

//delete portfolio project api
export const deleteProjectApi = async (id) => {
  const header = {
    Authorization: `Token ${sessionStorage.getItem('token')}`
  }

  return await commonApi(`${base_url}/delete-project/${id}`, 'DELETE', {}, header)
}

//create jobPost api
export const createJobPostApi = async(data)=>{
      const header = {
    Authorization: `Token ${sessionStorage.getItem('token')}`
  }
  return await commonApi(`${base_url}/create-jobPost`,'POST',data,header)
}

//get jobPosts Api
export const getJobPostsApi = async()=>{
    return await commonApi(`${base_url}/get-jobPosts`,'GET',{})
}

//get myJobPosts Api
export const getMyJobPostsApi = async()=>{
    const header = {
    Authorization: `Token ${sessionStorage.getItem('token')}`
  }
  return await commonApi(`${base_url}/get-myJobPosts`,'GET',null,header)
}

//get a single jobPost Api
export const getjobPostByIdApi = async(id)=>{
    return await commonApi(`${base_url}/get-jobPost/${id}`,'GET')
}

//create bid Api
export const createBidApi = async(id,data)=>{
    const header = {
    Authorization: `Token ${sessionStorage.getItem('token')}`
  }
  return await commonApi(`${base_url}/create-bid/${id}`,'POST',data,header)
}

//get bids Api
export const getBidsApi = async(id)=>{
     const header = {
    Authorization: `Token ${sessionStorage.getItem('token')}`
  }
  return await commonApi(`${base_url}/get-bids/${id}`,'GET',null,header)
}

//my bids Api
export const getMyBidsApi = async()=>{
     const header = {
    Authorization: `Token ${sessionStorage.getItem('token')}`
  }
  return await commonApi(`${base_url}/get-myBids`,'GET',{},header)
}

//update bid Api
export const updateBidApi = async(id,data)=>{
    const header = {
    Authorization: `Token ${sessionStorage.getItem('token')}`
  }
  return await commonApi(`${base_url}/update-bid/${id}`,'PATCH', data, header)
}

//add review Api
export const addReviewApi = async(data)=>{
  const header = {
    Authorization: `Token ${sessionStorage.getItem('token')}`
  }
  return await commonApi(`${base_url}/add-review`,'POST',data,header)
}

//get reviews Api
export const getFreelancerReviewsApi = async(freelancerId)=>{
  return await commonApi(`${base_url}/get-reviews/${freelancerId}`,'GET',null)
}


export const updateJobStatusApi = async (id, status) => {
    const header = {
        Authorization: `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/update-job-status/${id}`, 'PATCH', { status }, header)
}

//unlock chat Api
export const unlockChatApi = async (bidId) => {
    const header = {
        Authorization: `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/unlock-chat/${bidId}`, 'PATCH', null, header)
}

//getMessage Api
export const getMessagesApi = async (bidId) => {
    const header = {
        Authorization: `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/get-messages/${bidId}`, 'GET', null, header)
}