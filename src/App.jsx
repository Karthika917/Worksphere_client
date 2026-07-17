import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import SignIn from '../src/pages/SignIn'
import SignUp from '../src/pages/SignUp'
import SelectRole from './pages/SelectRole'
import ClientDashboard from '../src/pages/client/ClientDashboard'
import ManageBids from '../src/pages/client/ManageBids'
import MyProjects from '../src/pages/client/MyProjects'
import PostProject from '../src/pages/client/PostProject'
import BrowseProjects from '../src/pages/freelancer/BrowseProjects'
import FreelancerDashboard from '../src/pages/freelancer/FreelancerDashboard'
import MyBids from '../src/pages/freelancer/MyBids'
import PlaceBid from '../src/pages/freelancer/PlaceBid'
import Chat from '../src/pages/shared/Chat'
import Profile from '../src/pages/shared/Profile'
import ProjectDetail from '../src/pages/shared/ProjectDetail'
import './App.css'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoutes from './components/ProtectedRoutes'

function App() {
  return (
    <>
    <ToastContainer/>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp/>} />
      {/* client */}
    <Route element={<ProtectedRoutes allowedRoles={["client"]} />}>
    <Route path="/client-dashboard" element={<ClientDashboard />} />
    <Route path="/manage-bids/:id" element={<ManageBids />} />
    <Route path="/my-projects" element={<MyProjects />} />
    <Route path="/post-project" element={<PostProject />} />
  </Route>

      {/* freelancer */}
      <Route element={<ProtectedRoutes allowedRoles={["freelancer"]}/>}>
      <Route path='/browse-projects' element={<BrowseProjects/>}/>
      <Route path='/freelancer-dashboard' element={<FreelancerDashboard/>}/>
      <Route path='/my-bids' element={<MyBids/>}/>
      <Route path='/place-bid/:id' element={<PlaceBid/>}/>
      </Route>

      {/* shared */}
       {/* <Route path='/chat' element={<Chat/>}/> */}
       <Route path='/profile' element={<Profile/>}/>
       <Route path='/project-details/:id' element={<ProjectDetail/>}/>
       <Route path='/select-role' element={<SelectRole/>}/>
    </Routes>
     </>
  )
}

export default App
