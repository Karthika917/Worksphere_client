import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoutes({allowedRoles}) {

    const token = sessionStorage.getItem('token')
    const role = sessionStorage.getItem('role')

    if(!token){
        return <Navigate to={'/signin'}/>
    }

    if(allowedRoles && !allowedRoles.includes(role)){
        return <Navigate to={'/'}/>
    }

    return <Outlet/>
  return (
    <>
    
    </>
  )
}

export default ProtectedRoutes
