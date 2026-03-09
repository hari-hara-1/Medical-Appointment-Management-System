import * as React from "react"
import { Outlet } from "react-router-dom"
import DoctorSidebar from "./DoctorSidebar"
import Topbar from "./Topbar"

const DoctorLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <DoctorSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DoctorLayout

